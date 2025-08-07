export interface NasaImage {
	nasa_id: string;
	title: string;
	description: string;
	date_created: string;
	keywords: string[];
	image_url: string;       
	thumbnail_url: string;
}

export interface SearchResult extends NasaImage {
	score: number;
}

export interface SearchHistoryItem {
	query: string;
	timestamp: number;
	results: SearchResult[];
}
