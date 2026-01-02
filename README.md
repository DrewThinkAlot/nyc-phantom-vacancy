# NYC Phantom Vacancy & Distress Seeder

A robust, memory-efficient tool for identifying "Phantom Vacancies" in NYC properties by cross-referencing Local Law 84 Energy data with ACRIS financial records.

## Features
- **3-Way Data Join**: Links NYC Energy Disclosure, ACRIS Real Property Master, and ACRIS Real Property Legals.
- **Phantom Vacancy Detection**: Identifies buildings with suspicious combinations of low energy usage (EUI < 25) and high reported occupancy (> 85%).
- **Financial Distress Scoring**:
    - **Score 95 (Critical)**: Active Lis Pendens or Foreclosure filings.
    - **Score 75 (Refi Risk)**: Stale debt (Mortgages older than 2019).
- **Owner Skip-Trace Preparation**: Joins with ACRIS Parties dataset to extract current owner names (Buyers/Grantees).

## Tech Stack
- **TypeScript** / Node.js
- **CSV Streaming**: Uses `csv-parser` and `fs.createReadStream` to handle 15M+ row datasets with minimal memory footprint.

## Logic Pipeline
1. **Filter Energy**: Identify buildings with high occupancy but extremely low energy footprints.
2. **Bridge Legals**: Map Document IDs (CRFN) to target BBLs.
3. **Analyze Master**: Evaluate financial health based on document types and filing dates.
4. **Enrich Parties**: Lookup the most recent deed to find the current responsible entity.

## Output
Generates a professional forensic CSV (`distress_leads.csv`) containing:
- BBL & Address
- Owner Name
- Distress Score & Signals
- Raw Energy Forensics (EUI, Occupancy, Energy Star Score)
- Debt Forensics (Doc Type, Date, Amount)
- Computed Indicators (is_phantom, is_zombie)

---
## 🔓 Access the Verified Dataset

This repository contains the **detection logic** used to identify phantom buildings.

However, the raw data inputs (Local Law 84, ACRIS Master, ACRIS Parties) require significant cleaning, and the output requires manual verification to filter out false positives.

**If you are an investor or broker and want the clean, verified list of 580+ distressed assets (including Owner Names, Debt Maturity Dates, and specific Distress Scores), you can download the full dataset here:**
