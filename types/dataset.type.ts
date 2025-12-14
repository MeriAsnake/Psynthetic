interface IDataset {
 id: number;
 title: string;
 description: string;
 longDescription?: string;
 price: string;
 priceValue: number;
 rating: number;
 downloads: number;
 category: string;
 difficulty: string;
 size: string;
 number_of_files: number;
 zip_file_path: string;
 lastUpdated: string;
 tags: string[];
 sampleProblems?: string[];
}

enum DatasetSortByEnum {
 MOST_POPULAR = "Most Popular",
 NEWEST = "Newest",
 HIGHEST_RATED = "Highest Rated",
 PRIVE_LOW_TO_HIGH = "Price: Low to High",
}

export { DatasetSortByEnum };
export type { IDataset };

export interface Dataset {
 id: number;
 title: string;
 description: string;
 price_cents: number;
 category: string;
 difficulty: string;
 size_gb: number;
 file_count: number;
 download_filename: string;
 is_active: boolean;
 sample_1_url: string;
 sample_2_url: string;
 created_at: string;
 updated_at: string;
}

export interface DatasetFormData {
 title: string;
 description: string;
 price_cents: number;
 category: string;
 difficulty: string;
 size_gb: number;
 file_count: number;
 download_filename: string;
 is_active: boolean;
 sample_1_url: string;
 sample_2_url: string;
}
