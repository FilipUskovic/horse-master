import { supabase } from '$lib/supabase';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const { data, error } = await supabase
		.from('updates')
		.select('id, title, title_en, content, content_en, image_url, created_at')
		.order('created_at', { ascending: false });

	if (error) {
		console.error('Greška pri učitavanju novosti:', error);
		return {
			news: []
		};
	}

	return {
		news: data ?? []
	};
};
