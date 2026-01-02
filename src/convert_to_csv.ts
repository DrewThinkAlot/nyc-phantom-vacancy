import fs from 'fs';
import path from 'path';

const SEED_FILE = path.join(__dirname, '../seed_distress.ts');
const OUTPUT_FILE = path.join(__dirname, '../distress_leads.csv');

try {
    console.log('Reading seed file...');
    const fileContent = fs.readFileSync(SEED_FILE, 'utf-8');

    // Regex to extract the JSON array assigned to 'records'
    const match = fileContent.match(/export const records = (\[[\s\S]*?\]);/);

    if (!match) {
        console.error('ERROR: Could not find "records" array in seed_distress.ts');
        process.exit(1);
    }

    console.log('Parsing records...');
    // Parse the JSON array
    const records = JSON.parse(match[1]);

    // Filter for Score 75 (and 95 if any exist)
    const highValue = records.filter((r: any) => r.distress_score >= 75);

    console.log(`Found ${highValue.length} high-value records.`);

    // Convert to CSV with ALL forensic fields
    const header = [
        'BBL',
        'Address',
        'Owner Name',
        'Distress Score',
        'Site EUI',
        'Reported Occupancy',
        'Energy Star Score',
        'Last Risky Doc Type',
        'Last Risky Doc Date',
        'Debt Amount',
        'Is Phantom',
        'Is Zombie',
        'Signals'
    ].join(',');

    // Rows
    const csvRows = highValue.map((r: any) => {
        const bbl = `"${r.bbl}"`;
        const address = `"${r.address}"`;
        const owner = `"${r.owner_name || 'Unknown'}"`;
        const score = r.distress_score;
        const siteEui = r.site_eui || '';
        const occupancy = r.reported_occupancy || '';
        const energyStar = r.energy_star_score || '';
        const docType = `"${r.last_risky_doc_type || ''}"`;
        const docDate = r.last_risky_doc_date || '';
        const debtAmount = r.debt_amount || '';
        const isPhantom = r.is_phantom ? 'TRUE' : 'FALSE';
        const isZombie = r.is_zombie ? 'TRUE' : 'FALSE';
        const signals = `"${r.signals.join(' | ').replace(/"/g, '""')}"`;

        return [
            bbl,
            address,
            owner,
            score,
            siteEui,
            occupancy,
            energyStar,
            docType,
            docDate,
            debtAmount,
            isPhantom,
            isZombie,
            signals
        ].join(',');
    });

    const finalCsv = [header, ...csvRows].join('\n');

    fs.writeFileSync(OUTPUT_FILE, finalCsv);
    console.log(`\nSuccess! CSV generated at: ${OUTPUT_FILE}`);
    console.log(`Total rows: ${highValue.length}`);

} catch (e) {
    console.error('Failed to convert to CSV:', e);
}
