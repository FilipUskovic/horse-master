import { supabase } from '$lib/supabase';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const { data, error } = await supabase
		.from('gallery')
		.select('id, image_url, title, title_en, description, description_en, display_order, created_at')
		.order('display_order', { ascending: true, nullsFirst: false })
		.order('created_at', { ascending: false });

	if (error) {
		console.error('Greška pri učitavanju iz baze:', error);
		return { supabasePhotos: [] };
	}

	return {
		supabasePhotos: data ?? []
	};
};
