export interface EnergyDataRow {
    'Property Id': string;
    'Property Name': string;
    'NYC Borough, Block and Lot (BBL)': string;
    'Site EUI (kBtu/ft²)'?: string; // Standard name
    'Site EUI (kBtu/ftA)'?: string; // Corrupted encoding seen in headers
    'Occupancy': string; // Standard
    'Occupancy %'?: string; // Variation
    'Address 1 (Self-Reported)': string; // Fallback for address
    [key: string]: any;
}

export interface AcrisMasterRow {
    'DOCUMENT ID': string; // from Real_Property_Master
    'DOC. TYPE': string;
    'DOC. DATE': string;
    'RECORD TYPE': string;
    'BOROUGH'?: string;
    'BLOCK'?: string;
    'LOT'?: string;
    [key: string]: any;
}

export interface AcrisLegalsRow {
    'DOCUMENT ID': string;
    'BOROUGH': string;
    'BLOCK': string;
    'LOT': string;
    [key: string]: any;
}

export interface AcrisPartiesRow {
    'DOCUMENT ID': string;
    'PARTY TYPE': string; // '1' = Seller, '2' = Buyer
    'NAME': string;
    [key: string]: any;
}

export interface DistressProperty {
    bbl: string;
    address: string;
    owner_name?: string;
    distress_score: number;
    signals: string[];
    // Energy Forensics
    site_eui: number;
    reported_occupancy: number;
    energy_star_score?: number;
    // Debt Forensics
    last_risky_doc_type?: string;
    last_risky_doc_date?: string;
    debt_amount?: number;
    // Computed Flags
    is_phantom: boolean;
    is_zombie: boolean;
}
