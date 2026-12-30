import { supabase } from '$lib/supabase';
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const ssr = false;

export const load: PageLoad = async () => {
	const {
		data: { session }
	} = await supabase.auth.getSession();

	if (!session) {
		throw redirect(303, '/login');
	}

	const { data: photos, error: photosError } = await supabase
		.from('gallery')
		.select('id, image_url, title, title_en, description, description_en, display_order, created_at')
		.order('display_order', { ascending: true, nullsFirst: false })
		.order('created_at', { ascending: false });

	const { data: newsPosts, error: newsError } = await supabase
		.from('updates')
		.select('id, title, content, title_en, content_en, image_url, created_at')
		.order('created_at', { ascending: false });

	if (photosError || newsError) {
		console.error('Supabase Error:', photosError || newsError);
	}

	return {
		session,
		photos: photos || [],
		newsPosts: newsPosts || []
	};
};
