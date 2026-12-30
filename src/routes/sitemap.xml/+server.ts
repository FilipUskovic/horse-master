import { SITE_URL } from '$lib/site';

const pages = ['/', '/about', '/usluge', '/portfolio', '/gallery', '/news', '/contact'];

export function GET() {
	// The namespace is an identifier, not a link: it must be exactly this http:// string.
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `	<url><loc>${SITE_URL}${page}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
