import fs from 'fs';
import csv from 'csv-parser';

const FILE = String.raw`C:\Users\Owner\Downloads\Real_Property_Master_v2_20251231.csv`;
const types = new Set<string>();

fs.createReadStream(FILE)
    .pipe(csv())
    .on('data', (row: any) => {
        if (row['DOC. TYPE']) types.add(row['DOC. TYPE']);
    })
    .on('end', () => {
        console.log('Unique Doc Types:', Array.from(types).sort());
    });
