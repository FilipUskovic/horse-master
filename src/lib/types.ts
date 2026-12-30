export interface NewsPost {
	id: string;
	title: string;
	title_en?: string | null;
	content: string;
	content_en?: string | null;
	image_url: string | null;
	created_at: string;
}

export interface GalleryImage {
	id?: string;
	image_url: string;
	title: string;
	title_en?: string | null;
	description?: string | null;
	description_en?: string | null;
	size?: 'large' | 'tall' | 'wide' | 'wide-lg' | 'normal';
	display_order?: number | null;
	created_at?: string;
}

export interface ServiceItem {
	id: string;
	title: string;
	title_en: string;
	homeTitle: string;
	homeTitle_en: string;
	shortDesc: string;
	shortDesc_en: string;
	fullText: string;
	fullText_en: string;
	img: string;
	iconPath: string;
}
