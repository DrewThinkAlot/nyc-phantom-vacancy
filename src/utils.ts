import fs from 'fs';
import csv from 'csv-parser';

export const readCsv = <T>(filePath: string): Promise<T[]> => {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(filePath)) {
            console.warn(`File not found: ${filePath}`);
            resolve([]);
            return;
        }
        const results: T[] = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', (err) => reject(err));
    });
};

export const getColumnValue = (row: any, ...possibleKeys: string[]): string | undefined => {
    for (const key of possibleKeys) {
        if (row[key] !== undefined) return row[key];
        // fuzzy match for messy headers
        const found = Object.keys(row).find(k => k.includes(key));
        if (found) return row[found];
    }
    return undefined;
};
