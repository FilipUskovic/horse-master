<script lang="ts">
	import { page } from '$app/state';
	import { locale, t } from 'svelte-i18n';

	let {
		title = undefined,
		description = undefined,
		image = '/images/image00001.jpeg',
		type = 'website'
	} = $props();

	const siteUrl = 'https://horsemaster.hr';

	let seoTitle = $derived(title ?? $t('seo.default_title'));
	let fullTitle = $derived(
		seoTitle.toLowerCase().includes('horse master') ||
			seoTitle.toLowerCase().includes('horsemaster')
			? seoTitle
			: `${seoTitle} | Horse Master`
	);
	let seoDesc = $derived(description ?? $t('seo.default_description'));
	let canonicalUrl = $derived(`${siteUrl}${page.url.pathname === '/' ? '' : page.url.pathname}`);
	let fullImageUrl = $derived(image.startsWith('http') ? image : `${siteUrl}${image}`);
	let locationName = $derived($locale === 'en' ? 'Croatia' : 'Hrvatska');
	let ogLocale = $derived($locale === 'en' ? 'en_US' : 'hr_HR');

	let businessSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'SportsActivityLocation',
		name: 'Horse Master',
		description: seoDesc,
		image: fullImageUrl,
		'@id': siteUrl,
		url: siteUrl,
		telephone: '+385 91 135 5169',
		email: 'info@horsemaster.hr',
		priceRange: '$$',
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Gregurić breg 48a',
			addressLocality: 'Samobor',
			postalCode: '10430',
			addressCountry: 'HR',
			description: locationName
		},
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: '08:00',
				closes: '20:00'
			},
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Saturday', 'Sunday'],
				opens: '09:00',
				closes: '18:00'
			}
		]
	});

	let jsonLdString = $derived(
		`<script type="application/ld+json">${JSON.stringify(businessSchema)}<\/script>`
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={seoDesc} />
	<meta name="keywords" content={$t('seo.keywords')} />
	<meta name="author" content="Horse Master Team" />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content={ogLocale} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={seoDesc} />
	<meta property="og:image" content={fullImageUrl} />
	<meta property="og:site_name" content="Horse Master" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={seoDesc} />
	<meta name="twitter:image" content={fullImageUrl} />

	{@html jsonLdString}
</svelte:head>
