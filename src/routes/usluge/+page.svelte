<script lang="ts">
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal';
	import SEO from '$lib/components/SEO.svelte';
	import { SERVICES } from '$lib/data/services';
	import type { ServiceItem } from '$lib/types';
	import { locale, t } from 'svelte-i18n';

	let activeServiceId = $state<string>(SERVICES[0].id);

	onMount(() => {
		const hash = window.location.hash;
		if (hash) {
			const target = document.querySelector(hash);
			if (target) {
				setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 250);
			}
		}

		const sections = SERVICES.map((s) => document.getElementById(s.id)).filter(
			(el): el is HTMLElement => Boolean(el)
		);

		if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeServiceId = entry.target.id;
					}
				}
			},
			{ rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
		);

		sections.forEach((sec) => observer.observe(sec));
		return () => observer.disconnect();
	});

	function getTitle(u: ServiceItem) {
		return $locale === 'en' ? u.title_en : u.title;
	}

	function getText(u: ServiceItem) {
		return $locale === 'en' ? u.fullText_en : u.fullText;
	}

	function splitTitleParts(u: ServiceItem): { before: string; highlight: string; after: string } {
		const title = getTitle(u);
		const keyword = $locale === 'en' ? 'Horses' : 'Konji';
		const idx = title.indexOf(keyword);
		if (idx === -1) {
			return { before: title, highlight: '', after: '' };
		}
		return {
			before: title.slice(0, idx),
			highlight: keyword,
			after: title.slice(idx + keyword.length)
		};
	}
</script>

<SEO
	title="{$t('services_page.seo_title')} | HorseMaster Prestige"
	description={$t('services_page.seo_desc')}
/>

<div class="relative z-10 bg-brandDark text-brandLight">
	<!-- Editorial Page Header -->
	<section class="pt-32 sm:pt-40 pb-10 sm:pb-14 px-6 max-w-7xl mx-auto">
		<span class="font-mono text-xs uppercase tracking-[0.35em] text-brandAccent block mb-4">
			{$t('services_page.expertise_tag')}
		</span>
		<h1 class="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] text-brandLight mb-5">
			{$t('services_page.seo_title')}
		</h1>
		<p class="text-brandMuted text-base sm:text-lg max-w-2xl leading-relaxed">
			{$t('services_page.seo_desc')}
		</p>
	</section>

	<!-- Sticky Quick-Nav Bar -->
	<div class="sticky top-[4.5rem] sm:top-[5.25rem] z-30 border-y border-white/[0.08] bg-brandDark/85 backdrop-blur-xl">
		<div class="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
			{#each SERVICES as service, i (service.id)}
				<a
					href="#{service.id}"
					class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 {activeServiceId ===
					service.id
						? 'bg-brandBlue text-white shadow-[0_4px_16px_rgba(37,99,235,0.4)]'
						: 'bg-white/[0.04] text-brandMuted hover:text-brandLight hover:bg-white/[0.08] border border-white/[0.06]'}"
				>
					<span class="font-mono text-[10px] opacity-75">0{i + 1}</span>
					<span>{$locale === 'en' ? service.homeTitle_en : service.homeTitle}</span>
				</a>
			{/each}
		</div>
	</div>

	<!-- Alternating Service Showcase Sections -->
	<div class="max-w-7xl mx-auto px-6 divide-y divide-white/[0.07]">
		{#each SERVICES as usluga, i (usluga.id)}
			{@const titleParts = splitTitleParts(usluga)}
			<section id={usluga.id} class="py-16 sm:py-24 scroll-mt-36">
				<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
					<!-- Photo frame -->
					<div
						use:reveal
						class="lg:col-span-6 {i % 2 === 1 ? 'lg:order-2' : ''}"
					>
						<div class="group relative aspect-[4/3] sm:aspect-[16/11] rounded-[2rem] overflow-hidden surface-card">
							<img
								src={usluga.img}
								alt={getTitle(usluga)}
								loading={i === 0 ? 'eager' : 'lazy'}
								decoding="async"
								class="w-full h-full object-cover object-center transition-transform duration-700 ease-quint group-hover:scale-105"
							/>
							<div class="absolute inset-0 bg-gradient-to-t from-brandDark/70 via-transparent to-transparent"></div>
							<div class="absolute bottom-5 left-5 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full surface-glass">
								<span class="font-mono text-[10px] text-brandAccent font-semibold">0{i + 1}</span>
								<span class="text-[11px] font-medium text-brandLight/90">
									{$t('services_page.expertise_tag')}
								</span>
							</div>
						</div>
					</div>

					<!-- Content block -->
					<div
						use:reveal={100}
						class="lg:col-span-6 {i % 2 === 1 ? 'lg:order-1' : ''}"
					>
						<div class="flex items-center gap-3 mb-5">
							<div class="w-10 h-10 rounded-xl bg-brandBlue/15 border border-brandBlue/30 text-brandAccent flex items-center justify-center">
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.7" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" d={usluga.iconPath} />
								</svg>
							</div>
							<span class="font-mono text-xs uppercase tracking-[0.28em] text-brandAccent">
								0{i + 1} // {$t('services_page.expertise_tag')}
							</span>
						</div>

						<h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.02] text-brandLight mb-6">
							{titleParts.before}{#if titleParts.highlight}<span class="italic text-brandAccent">{titleParts.highlight}</span>{/if}{titleParts.after}
						</h2>

						<div class="h-0.5 w-16 bg-brandBlue mb-6"></div>

						<p class="text-brandMuted text-base sm:text-lg leading-relaxed mb-8">
							{getText(usluga)}
						</p>

						<a
							href="/contact?service={usluga.id}"
							class="btn-secondary group"
						>
							<span>{$t('services_page.btn_request')}</span>
							<svg
								class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
							</svg>
						</a>
					</div>
				</div>
			</section>
		{/each}
	</div>

	<!-- Refined Obsidian-Sapphire CTA Band -->
	<section class="relative overflow-hidden border-t border-white/[0.08] py-24 sm:py-32 px-6">
		<div
			class="absolute inset-0 bg-gradient-to-br from-brandDeep/70 via-brandDark to-brandBlue/20 pointer-events-none"
			aria-hidden="true"
		></div>
		<div use:reveal class="relative z-10 max-w-4xl mx-auto text-center">
			<h3 class="font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-[0.95] text-brandLight mb-10">
				{$t('services_page.cta_title')}
				<span class="block italic text-brandAccent blue-glow mt-2">
					{$t('services_page.cta_highlight')}
				</span>
			</h3>
			<a href="/contact" class="btn-primary">
				<span>{$t('services_page.cta_btn')}</span>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
		</div>
	</section>
</div>
