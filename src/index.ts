import fs from 'fs';
import { CONFIG } from './config';
import { readCsv, getColumnValue } from './utils';
import { EnergyDataRow, AcrisMasterRow, AcrisLegalsRow, AcrisPartiesRow, DistressProperty } from './types';
import csv from 'csv-parser';

// Helper for streaming to save memory
const streamCsv = (filePath: string, onRow: (row: any) => void): Promise<void> => {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(filePath)) {
            console.warn(`File not found: ${filePath}`);
            resolve();
            return;
        }
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', onRow) // Note: Default csv-parser might have issues with some chars, but usually fine
            .on('end', () => resolve())
            .on('error', reject);
    });
};

async function main() {
    console.log('Starting Distress Seeding Script (Full 3-Way Join + Owner Skip Trace)...');

    // --- Step 1: Energy Data (The Filter) ---
    console.log(`\n1. Reading Energy Data: ${CONFIG.ENERGY_DATA_PATH}`);
    const phantomBBLs = new Set<string>();
    const phantomData = new Map<string, {
        address: string,
        eui: number,
        occupancy: number,
        energyStarScore?: number
    }>();

    await streamCsv(CONFIG.ENERGY_DATA_PATH, (row: EnergyDataRow) => {
        const bbl = getColumnValue(row, 'NYC Borough, Block and Lot (BBL)', 'BBL');
        const euiStr = getColumnValue(row, 'Site EUI (kBtu/ft²)', 'Site EUI');
        const occupancyStr = getColumnValue(row, 'Occupancy', 'Occupancy %');
        const address = getColumnValue(row, 'Address 1', 'Property Name') || 'Unknown Address';
        const esScoreStr = getColumnValue(row, 'ENERGY STAR Score');

        if (!bbl || !euiStr || !occupancyStr) return;

        const eui = parseFloat(euiStr);
        const occupancy = parseFloat(occupancyStr);
        const energyStarScore = esScoreStr ? parseFloat(esScoreStr) : undefined;

        if (!isNaN(eui) && !isNaN(occupancy)) {
            if (eui < CONFIG.THRESHOLDS.MAX_EUI && occupancy > CONFIG.THRESHOLDS.MIN_OCCUPANCY) {
                phantomBBLs.add(bbl);
                phantomData.set(bbl, { address, eui, occupancy, energyStarScore });
            }
        }
    });

    console.log(`> Found ${phantomBBLs.size} Phantom candidates.`);

    // --- Step 2: ACRIS Legals (The Bridge) ---
    console.log(`\n2. Reading ACRIS Legals (Stream): ${CONFIG.ACRIS_LEGALS_PATH}`);
    // Map CRFN -> Set of BBLs (One doc can apply to multiple lots)
    const relevantCrfns = new Map<string, Set<string>>();

    await streamCsv(CONFIG.ACRIS_LEGALS_PATH, (row: AcrisLegalsRow) => {
        const docId = row['DOCUMENT ID'];
        const borough = row['BOROUGH'];
        const block = row['BLOCK'];
        const lot = row['LOT'];

        if (docId && borough && block && lot) {
            // Construct BBL: B + Block(5) + Lot(4)
            const bbl = `${borough}${block.padStart(5, '0')}${lot.padStart(4, '0')}`;

            if (phantomBBLs.has(bbl)) {
                if (!relevantCrfns.has(docId)) {
                    relevantCrfns.set(docId, new Set());
                }
                relevantCrfns.get(docId)?.add(bbl);
            }
        }
    });

    console.log(`> Found ${relevantCrfns.size} relevant documents linking to our candidates.`);

    // --- Step 3: ACRIS Master (The Distress Check & Deed Tracking) ---
    console.log(`\n3. Reading ACRIS Master Full (Stream): ${CONFIG.ACRIS_MASTER_PATH}`);

    // Track distress signals per BBL
    const distressResults = new Map<string, { score: number, signals: Set<string> }>();

    // Track Latest Deed: BBL -> { date: number, crfn: string }
    const latestDeeds = new Map<string, { date: number, crfn: string }>();

    // Track Debt Forensics: BBL -> { docType, docDate, amount }
    const debtForensics = new Map<string, { docType: string, docDate: string, amount?: number }>();

    // Initialize results
    for (const bbl of phantomBBLs) {
        const data = phantomData.get(bbl)!;
        distressResults.set(bbl, {
            score: 50,
            signals: new Set([`Low EUI (${data.eui})`, `High Occupancy (${data.occupancy})`])
        });
    }

    await streamCsv(CONFIG.ACRIS_MASTER_PATH, (row: AcrisMasterRow) => {
        const docId = row['DOCUMENT ID'];
        const linkedBBLs = relevantCrfns.get(docId);

        if (linkedBBLs) {
            const docType = row['DOC. TYPE'];
            const docDateStr = row['DOC. DATE'];
            const docDate = new Date(docDateStr);
            const docTime = docDate.getTime();
            const docAmountStr = row['DOC. AMOUNT'];
            const docAmount = docAmountStr ? parseFloat(docAmountStr) : undefined;

            // --- Logic A: Distress Signals ---
            let signalType: 'ZOMBIE' | 'REFI_RISK' | null = null;
            let signalMsg = '';

            if (CONFIG.THRESHOLDS.DOC_TYPES.ZOMBIE.some(t => docType === t || docType.startsWith(t))) {
                signalType = 'ZOMBIE';
                signalMsg = `Critical: ${docType} (${docDateStr})`;
            } else if (CONFIG.THRESHOLDS.DOC_TYPES.REFI_RISK.some(t => docType === t || docType.startsWith(t))) {
                const year = docDate.getFullYear();
                if (year < CONFIG.THRESHOLDS.OLD_MORTGAGE_YEAR) {
                    signalType = 'REFI_RISK';
                    signalMsg = `Stale Debt: ${docType} (${year})`;
                }
            }

            if (signalType) {
                for (const bbl of linkedBBLs) {
                    const result = distressResults.get(bbl);
                    if (result) {
                        result.signals.add(signalMsg);
                        if (signalType === 'ZOMBIE') result.score = 95;
                        else if (signalType === 'REFI_RISK' && result.score < 95) result.score = Math.max(result.score, 75);

                        // Track the most recent risky doc for debt forensics
                        const current = debtForensics.get(bbl);
                        if (!current || docTime > new Date(current.docDate).getTime()) {
                            debtForensics.set(bbl, { docType, docDate: docDateStr, amount: docAmount });
                        }
                    }
                }
            }

            // --- Logic B: Track Latest Deed ---
            if (['DEED', 'DEEDO', 'RDEED'].includes(docType)) {
                for (const bbl of linkedBBLs) {
                    const current = latestDeeds.get(bbl);
                    if (!current || docTime > current.date) {
                        latestDeeds.set(bbl, { date: docTime, crfn: docId });
                    }
                }
            }
        }
    });

    // --- Step 4: ACRIS Parties (The Owner Name) ---
    console.log(`\n4. Reading ACRIS Parties (Stream): ${CONFIG.ACRIS_PARTIES_PATH}`);
    // Invert deed map for fast lookup: CRFN -> Set<BBL> (one deed could theoretically be for multiple BBLs we track)
    const deedToBBL = new Map<string, Set<string>>();
    for (const [bbl, info] of latestDeeds) {
        if (!deedToBBL.has(info.crfn)) deedToBBL.set(info.crfn, new Set());
        deedToBBL.get(info.crfn)?.add(bbl);
    }

    const bblOwners = new Map<string, string>();

    await streamCsv(CONFIG.ACRIS_PARTIES_PATH, (row: AcrisPartiesRow) => {
        const docId = row['DOCUMENT ID'];
        // Only care if it's one of our "Latest Deeds"
        if (deedToBBL.has(docId)) {
            // We want the BUYER (Party Type 2)
            if (row['PARTY TYPE'] === '2') {
                const name = row['NAME'];
                const targetBBLs = deedToBBL.get(docId);
                if (targetBBLs) {
                    for (const bbl of targetBBLs) {
                        // Store name. Be simpler if we just take the first one we see per BBL?
                        // Or should we append multiple owners?
                        // User request just "owner_name" (implied singular/string).
                        // Let's take the first valid one or comma separate.
                        const current = bblOwners.get(bbl);
                        if (!current) {
                            bblOwners.set(bbl, name);
                        } else if (!current.includes(name)) {
                            // bblOwners.set(bbl, current + ', ' + name); // Optional: List all owners
                            // Stick to one for "skip trace" usually means finding one responsible party.
                            // Actually, often LLCs. Let's keep it simple for now, maybe comma join if not huge.
                            bblOwners.set(bbl, current + ' & ' + name);
                        }
                    }
                }
            }
        }
    });

    // --- Output Generation ---
    let doubleDistressCount = 0;
    const outputRecords: DistressProperty[] = [];

    for (const [bbl, res] of distressResults) {
        if (res.score > 50) {
            doubleDistressCount++;
        }
        const data = phantomData.get(bbl)!;
        const debt = debtForensics.get(bbl);

        // Computed flags
        const isPhantom = data.occupancy > 80 && data.eui < 25;
        const isZombie = debt ? (
            CONFIG.THRESHOLDS.DOC_TYPES.ZOMBIE.some(t => debt.docType.startsWith(t)) ||
            (CONFIG.THRESHOLDS.DOC_TYPES.REFI_RISK.some(t => debt.docType.startsWith(t)) &&
                new Date(debt.docDate).getFullYear() < CONFIG.THRESHOLDS.OLD_MORTGAGE_YEAR)
        ) : false;

        outputRecords.push({
            bbl,
            address: data.address,
            owner_name: bblOwners.get(bbl) || 'Unknown',
            distress_score: res.score,
            signals: Array.from(res.signals),
            // Energy Forensics
            site_eui: data.eui,
            reported_occupancy: data.occupancy,
            energy_star_score: data.energyStarScore,
            // Debt Forensics
            last_risky_doc_type: debt?.docType,
            last_risky_doc_date: debt?.docDate,
            debt_amount: debt?.amount,
            // Computed Flags
            is_phantom: isPhantom,
            is_zombie: isZombie
        });
    }

    // Sort by score desc
    outputRecords.sort((a, b) => b.distress_score - a.distress_score);

    console.log(`\n> Analysis Complete.`);
    console.log(`  - Total Phantoms: ${phantomBBLs.size}`);
    console.log(`  - High Distress (Score > 50): ${doubleDistressCount}`);
    console.log(`  - Owners Found for: ${bblOwners.size} properties`);

    const outputContent = `
import { createClient } from '@supabase/supabase-js';

// Generated at ${new Date().toISOString()}
// Total Records: ${outputRecords.length}
// Owners Found: ${bblOwners.size}

export const records = ${JSON.stringify(outputRecords, null, 2)};

export async function seedProperties(supabase: any) {
  const { error } = await supabase.from('properties').insert(records);
  if (error) console.error('Error seeding properties:', error);
  else console.log('Successfully seeded properties');
}
`;

    fs.writeFileSync('seed_distress.ts', outputContent);
    console.log(`\nGenerated 'seed_distress.ts' output.`);
}

main().catch(console.error);
