import path from 'path';

export const CONFIG = {
    // Energy Data (Phantoms)
    ENERGY_DATA_PATH: String.raw`C:\Users\Owner\Downloads\Energy_and_Water_Data_Disclosure_for_Local_Law_84_2022_(Data_for_Calendar_Year_2021)_20251231.csv`,

    // ACRIS Data
    ACRIS_MASTER_PATH: String.raw`C:\Users\Owner\Downloads\ACRIS_-_Real_Property_Master_20251231.csv`,
    ACRIS_LEGALS_PATH: String.raw`C:\Users\Owner\Downloads\ACRIS_-_Real_Property_Legals_20251231.csv`,
    ACRIS_PARTIES_PATH: String.raw`C:\Users\Owner\Downloads\ACRIS_-_Real_Property_Parties_20260101.csv`,

    THRESHOLDS: {
        MAX_EUI: 25, // Updated from 30
        MIN_OCCUPANCY: 85,
        OLD_MORTGAGE_YEAR: 2019,
        DOC_TYPES: {
            ZOMBIE: ['LIS', 'LP', 'FOR', 'REF', 'BCL'],
            REFI_RISK: ['MTGE', 'AGMT']
        }
    },
};
