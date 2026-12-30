<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import NewsModal from '$lib/components/NewsModal.svelte';
	import Img from '$lib/components/Img.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { SERVICES } from '$lib/data/services';
	import type { NewsPost } from '$lib/types';
	import { locale, t } from 'svelte-i18n';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let selectedNews = $state<NewsPost | null>(null);

	const openNews = (post: NewsPost) => (selectedNews = post);
	const closeNews = () => (selectedNews = null);

	function getNewsTitle(post: NewsPost) {
		if ($locale === 'en' && post.title_en) return post.title_en;
		return post.title;
	}

	const stats = [
		{ value: '10+', labelKey: 'home.stats_years' },
		{ value: 'HNK', labelKey: 'home.stats_partner' },
		{ value: '100%', labelKey: 'home.stats_security' },
		{ value: 'HRT', labelKey: 'home.stats_reference' }
	];
</script>

<SEO title={$t('home.seo_title')} description={$t('home.seo_desc')} />

<!-- Hero: the emblem from Prva.PNG, faded out where its own wordmark starts so the h1 takes over -->
<section class="hero relative min-h-[100svh] w-full flex flex-col justify-center overflow-hidden">
	<div
		class="hero-content relative z-10 max-w-7xl mx-auto w-full px-6 pt-20 sm:pt-24 pb-28 lg:pb-16 text-center flex flex-col items-center"
	>
		<div class="hero-emblem relative">
			<Img
				src="/images/Prva.PNG"
				alt="HorseMaster Hero"
				width="1024"
				height="1024"
				sizes="(min-width: 768px) 800px, 125vw"
				class="absolute max-w-none"
				fetchpriority="high"
			/>
		</div>

		<div class="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full surface-glass mt-2 mb-5">
			<span class="w-1.5 h-1.5 rounded-full bg-brandAccent"></span>
			<span class="font-mono text-[10px] sm:text-xs uppercase tracking-[0.35em] text-brandLight/90">
				{$t('home.hero_est')}
			</span>
		</div>

		<h1 class="relative font-display whitespace-nowrap text-[14vw] sm:text-8xl font-semibold tracking-tight leading-[0.95] text-brandLight mb-6 sm:mb-8">
			Horse <span class="italic text-brandAccent blue-glow">Master</span>
		</h1>

		<div class="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
			<a href="/contact" class="btn-primary w-full sm:w-auto">
				<span>{$t('home.hero_btn_collab')}</span>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
			<a href="/gallery" class="btn-secondary w-full sm:w-auto">
				<span>{$t('home.hero_btn_gallery')}</span>
			</a>
		</div>
	</div>
</section>

<!-- Architectural Stats Strip -->
<section class="relative z-20 border-y border-white/[0.08] bg-brandSurface/70 backdrop-blur-md">
	<div class="max-w-7xl mx-auto px-6 py-12 sm:py-16">
		<div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.08] text-center">
			{#each stats as stat, i (stat.labelKey)}
				<div use:reveal={i * 75} class="px-4">
					<p class="font-display text-4xl sm:text-5xl font-semibold italic text-brandLight tracking-tight">
						{stat.value}
					</p>
					<p class="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-brandAccent mt-2.5">
						{$t(stat.labelKey)}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 2027 Bento Services Showcase -->
<section class="relative z-10 py-24 sm:py-32">
	<div class="max-w-7xl mx-auto px-6">
		<div use:reveal class="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
			<span class="font-mono text-xs uppercase tracking-[0.35em] text-brandAccent block mb-4">
				{$t('home.services_tag')}
			</span>
			<h2 class="font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-none text-brandLight">
				{$t('home.services_title_1')}
				<span class="italic text-stroke-white">{$t('home.services_title_2')}</span>
			</h2>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each SERVICES as service, i (service.id)}
				<a
					href="/usluge#{service.id}"
					use:reveal={i * 80}
					class="group relative surface-card rounded-[2rem] p-8 sm:p-10 min-h-[290px] flex flex-col justify-between overflow-hidden transition-all duration-500 ease-quint hover:-translate-y-1.5 hover:border-brandBlue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
				>
					<!-- Real service image atmospheric backdrop -->
					<div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
						<Img
							src={service.img}
							alt=""
							sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
							loading="lazy"
							decoding="async"
							class="w-full h-full object-cover opacity-20 grayscale group-hover:opacity-40 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-quint"
						/>
						<div class="absolute inset-0 bg-gradient-to-t from-brandDark via-brandDark/85 to-brandDark/60"></div>
					</div>

					<div class="relative z-10 flex items-center justify-between">
						<div class="w-12 h-12 rounded-2xl bg-brandBlue/15 border border-brandBlue/30 text-brandAccent flex items-center justify-center group-hover:bg-brandBlue group-hover:text-white transition-colors duration-300">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d={service.iconPath} />
							</svg>
						</div>
						<span class="font-mono text-xs text-brandMuted/70">0{i + 1}</span>
					</div>

					<div class="relative z-10 mt-10">
						<h3 class="font-display text-3xl font-semibold italic text-brandLight group-hover:text-brandAccent transition-colors leading-tight mb-3">
							{$locale === 'en' ? service.homeTitle_en : service.homeTitle}
						</h3>
						<p class="text-sm text-brandMuted group-hover:text-brandLight/90 transition-colors leading-relaxed">
							{$locale === 'en' ? service.shortDesc_en : service.shortDesc}
						</p>

						<div class="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between">
							<span class="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brandAccent">
								{$t('home.services_more')}
							</span>
							<svg
								class="w-4 h-4 text-brandAccent transition-transform duration-300 group-hover:translate-x-1.5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
							</svg>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Latest News Section -->
{#if data.news && data.news.length > 0}
	<section class="relative z-10 py-24 sm:py-32 border-t border-white/[0.08]">
		<div class="max-w-7xl mx-auto px-6">
			<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
				<div>
					<span class="font-mono text-xs uppercase tracking-[0.35em] text-brandAccent block mb-3">
						{$t('home.news_tag')}
					</span>
					<h2 class="font-display text-4xl sm:text-6xl font-semibold italic text-brandLight leading-none">
						{$t('news_page.title_1')} {$t('news_page.title_2')}
					</h2>
				</div>
				<a
					href="/news"
					class="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-brandAccent hover:text-brandLight transition-colors"
				>
					<span>{$t('home.news_archive')}</span>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
					</svg>
				</a>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				{#each data.news as post, i (post.id)}
					<button
						type="button"
						use:reveal={i * 100}
						onclick={() => openNews(post)}
						class="group w-full text-left surface-card rounded-[2rem] overflow-hidden hover:border-brandBlue/40 hover:-translate-y-1.5 transition-all duration-500 ease-quint flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
					>
						{#if post.image_url}
							<div class="aspect-[16/10] w-full overflow-hidden">
								<img
									src={post.image_url}
									alt={getNewsTitle(post)}
									loading="lazy"
									decoding="async"
									class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-quint"
								/>
							</div>
						{/if}
						<div class="p-8 flex-grow flex flex-col">
							<time class="block font-mono text-[11px] text-brandAccent uppercase tracking-widest mb-3">
								{new Date(post.created_at).toLocaleDateString($locale === 'en' ? 'en-US' : 'hr-HR')}
							</time>
							<h3 class="font-display text-2xl sm:text-3xl font-semibold italic leading-snug text-brandLight mb-6 line-clamp-2 group-hover:text-brandAccent transition-colors">
								{getNewsTitle(post)}
							</h3>
							<div class="mt-auto flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brandMuted group-hover:text-brandLight transition-colors">
								<span>{$t('home.news_more')}</span>
								<svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
								</svg>
							</div>
						</div>
					</button>
				{/each}
			</div>
		</div>
	</section>
{:else}
	<section class="relative z-10 py-24 sm:py-32 border-t border-white/[0.08]">
		<div class="max-w-7xl mx-auto px-6">
			<div use:reveal class="text-center">
				<span class="font-mono text-xs uppercase tracking-[0.35em] text-brandAccent block mb-4">
					{$t('home.news_tag')}
				</span>
				<h2 class="font-display text-4xl sm:text-6xl font-semibold italic text-brandLight leading-none mb-12">
					{$t('home.news_title_empty_1')}
					<span class="text-stroke-white">{$t('home.news_title_empty_2')}</span>
				</h2>

				<div class="py-20 px-6 flex flex-col items-center justify-center surface-card rounded-[2rem]">
					<svg class="w-10 h-10 text-brandMuted/60 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5L18.5 7H20"
						/>
					</svg>
					<p class="text-brandMuted text-sm font-medium uppercase tracking-[0.2em]">
						{$t('home.news_empty_desc')}
					</p>
				</div>
			</div>
		</div>
	</section>
{/if}

<NewsModal post={selectedNews} onClose={closeNews} modalTagKey="home.news_modal_tag" />

<style>
	.hero {
		background: radial-gradient(ellipse 75% 60% at 50% 34%, #0d1f4f 0%, #0a1430 45%, #06070a 100%);
	}

	/* Crop box around the emblem: x 14-88%, y 10-57.5% of the square picture */
	.hero-emblem {
		width: min(92vw, 72svh, 44rem);
		aspect-ratio: 74 / 47.5;
	}
	.hero-emblem :global(img) {
		width: 135.14%;
		height: auto;
		left: -18.92%;
		top: -21.05%;
		-webkit-mask:
			linear-gradient(to bottom, transparent 1%, #000 11%, #000 56%, transparent 59%),
			linear-gradient(to right, transparent 2%, #000 17%, #000 83%, transparent 98%);
		-webkit-mask-composite: source-in;
		mask:
			linear-gradient(to bottom, transparent 1%, #000 11%, #000 56%, transparent 59%),
			linear-gradient(to right, transparent 2%, #000 17%, #000 83%, transparent 98%);
		mask-composite: intersect;
	}

	/* Slide the buttons out of the way while the cookie notice is open */
	.hero-content {
		transition: padding-bottom 0.45s cubic-bezier(0.22, 1, 0.36, 1);
	}
	@media (max-width: 1023px) {
		:global(body:has([data-cookie-banner])) .hero-content {
			padding-bottom: 12.5rem;
		}
	}
</style>
