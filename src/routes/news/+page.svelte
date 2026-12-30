<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import NewsModal from '$lib/components/NewsModal.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import type { NewsPost } from '$lib/types';
	import { locale, t } from 'svelte-i18n';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let selectedNews = $state<NewsPost | null>(null);

	const openNews = (post: NewsPost) => (selectedNews = post);
	const closeNews = () => (selectedNews = null);

	function getTitle(post: NewsPost) {
		if ($locale === 'en' && post.title_en) return post.title_en;
		return post.title;
	}
</script>

<SEO title={$t('news_page.seo_title')} description={$t('news_page.seo_desc')} />

<section class="relative z-10 bg-brandDark pt-36 sm:pt-44 pb-24 min-h-screen text-brandLight">
	<div class="max-w-7xl mx-auto px-6">
		<div class="mb-16 sm:mb-20 text-center">
			<span class="text-brandAccent font-mono text-xs uppercase tracking-[0.35em] block mb-4">
				{$t('news_page.tag')}
			</span>
			<h1 class="font-display text-6xl sm:text-8xl font-semibold uppercase tracking-tight leading-none">
				{$t('news_page.title_1')}
				<span class="italic text-stroke-white">{$t('news_page.title_2')}</span>
			</h1>
		</div>

		{#if data.news.length > 0}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each data.news as post, i (post.id)}
					<button
						type="button"
						use:reveal={(i % 6) * 60}
						onclick={() => openNews(post)}
						class="group w-full text-left surface-card rounded-[2rem] overflow-hidden hover:border-brandBlue/40 hover:-translate-y-1.5 transition-all duration-500 ease-quint flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
						aria-label={`Otvori vijest: ${getTitle(post)}`}
					>
						{#if post.image_url}
							<div class="aspect-[16/10] w-full overflow-hidden">
								<img
									src={post.image_url}
									alt={getTitle(post)}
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

							<h2 class="font-display text-2xl sm:text-3xl font-semibold italic leading-snug text-brandLight mb-6 line-clamp-2 group-hover:text-brandAccent transition-colors">
								{getTitle(post)}
							</h2>

							<div class="mt-auto flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brandMuted group-hover:text-brandLight transition-colors">
								<span>{$t('news_page.read_more')}</span>
								<svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
								</svg>
							</div>
						</div>
					</button>
				{/each}
			</div>
		{:else}
			<div use:reveal class="py-28 flex flex-col items-center justify-center surface-card rounded-[2rem]">
				<svg class="w-12 h-12 text-brandMuted/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5L18.5 7H20"
					/>
				</svg>
				<p class="text-brandMuted uppercase tracking-[0.2em] font-semibold text-sm">
					{$t('news_page.empty')}
				</p>
			</div>
		{/if}
	</div>
</section>

<NewsModal post={selectedNews} onClose={closeNews} modalTagKey="news_page.modal_tag" />
