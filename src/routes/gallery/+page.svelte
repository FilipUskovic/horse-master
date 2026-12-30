<script lang="ts">
	import { scale } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { modal } from '$lib/actions/modal';
	import { reveal } from '$lib/actions/reveal';
	import Img from '$lib/components/Img.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import type { GalleryImage } from '$lib/types';
	import { locale, t } from 'svelte-i18n';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const localImages: GalleryImage[] = [
		{ image_url: '/images/image00001.jpeg', title: 'Snimanje 1', title_en: 'Shooting 1', size: 'large' },
		{ image_url: '/images/image00003.jpeg', title: 'Naš tim', title_en: 'Our Team', size: 'normal' },
		{ image_url: '/images/image00005.jpeg', title: 'Veličanstveni konj', title_en: 'Majestic Horse', size: 'tall' },
		{ image_url: '/images/image00006.jpeg', title: 'Trenutak u galopu', title_en: 'Gallop Moment', size: 'normal' },
		{ image_url: '/images/image00007.jpeg', title: 'Transport Prestige', title_en: 'Prestige Transport', size: 'wide-lg' },
		{ image_url: '/images/image00008.jpeg', title: 'Zadovoljni Klijenti', title_en: 'Satisfied Clients', size: 'wide' }
	];

	let selectedIndex = $state<number | null>(null);

	let allImages = $derived<GalleryImage[]>([
		...localImages,
		...((data.supabasePhotos as GalleryImage[]) || [])
	]);

	let currentImage = $derived(selectedIndex !== null ? allImages[selectedIndex] : null);

	function getDisplayTitle(img: GalleryImage) {
		if ($locale === 'en' && img.title_en) {
			return img.title_en;
		}
		return img.title || 'Untitled';
	}

	function getDisplayDesc(img: GalleryImage) {
		if ($locale === 'en' && img.description_en) return img.description_en;
		return img.description || '';
	}

	const openImage = (index: number) => (selectedIndex = index);
	const closeImage = () => (selectedIndex = null);

	const nextImage = () => {
		if (selectedIndex !== null && allImages.length > 0) {
			selectedIndex = (selectedIndex + 1) % allImages.length;
		}
	};

	const prevImage = () => {
		if (selectedIndex !== null && allImages.length > 0) {
			selectedIndex = (selectedIndex - 1 + allImages.length) % allImages.length;
		}
	};

	// Preload adjacent prev/next images for instant lightbox stepping
	$effect(() => {
		if (selectedIndex === null || typeof Image === 'undefined' || allImages.length < 2) return;
		const nextIdx = (selectedIndex + 1) % allImages.length;
		const prevIdx = (selectedIndex - 1 + allImages.length) % allImages.length;
		for (const idx of [nextIdx, prevIdx]) {
			const preload = new Image();
			preload.src = allImages[idx].image_url;
		}
	});

	let touchStartX = 0;
	let touchStartY = 0;

	function onStageTouchStart(e: TouchEvent) {
		if (e.changedTouches.length === 0) return;
		touchStartX = e.changedTouches[0].screenX;
		touchStartY = e.changedTouches[0].screenY;
	}

	function onStageTouchEnd(e: TouchEvent) {
		if (e.changedTouches.length === 0) return;
		const dx = e.changedTouches[0].screenX - touchStartX;
		const dy = e.changedTouches[0].screenY - touchStartY;
		if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 45) {
			if (dx < 0) nextImage();
			else prevImage();
		}
	}
</script>

<SEO
	title="{$t('nav.gallery')} | HorseMaster Prestige"
	description="Pogledajte ekskluzivne trenutke s naših snimanja, evenata i transporta."
/>

<svelte:window
	onkeydown={(e) => {
		if (selectedIndex === null) return;
		if (e.key === 'ArrowRight') nextImage();
		else if (e.key === 'ArrowLeft') prevImage();
		else if (e.key === 'Escape') closeImage();
	}}
/>

<section class="relative z-10 bg-brandDark pt-36 sm:pt-44 pb-24 min-h-screen text-brandLight">
	<div class="max-w-7xl mx-auto px-6">
		<!-- Editorial Header -->
		<div class="mb-16 sm:mb-20 flex flex-col lg:flex-row justify-between lg:items-end gap-8 pb-12 border-b border-white/[0.08]">
			<div>
				<div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full surface-card mb-5">
					<span class="w-1.5 h-1.5 rounded-full bg-brandAccent"></span>
					<span class="font-mono text-[10px] uppercase tracking-[0.25em] text-brandMuted">
						{$t('gallery_page.photo_count', { values: { count: allImages.length } })}
					</span>
				</div>

				<h1 class="font-display text-6xl sm:text-8xl leading-[0.88] font-semibold tracking-tight uppercase">
					{$t('gallery_page.title_1')}
					<span class="block italic text-brandAccent blue-glow lowercase">
						{$t('gallery_page.title_2')}
					</span>
				</h1>
				<p class="text-brandMuted font-mono text-xs uppercase tracking-[0.3em] mt-4">
					{$t('gallery_page.subtitle')}
				</p>
			</div>

			<div class="max-w-sm lg:text-right">
				<p class="text-brandMuted text-sm sm:text-base italic font-light leading-relaxed border-l-2 lg:border-l-0 lg:border-r-2 border-brandBlue/50 pl-5 lg:pl-0 lg:pr-5">
					{$t('gallery_page.quote')}
				</p>
			</div>
		</div>

		<!-- Asymmetric Editorial Bento Grid -->
		{#if allImages.length > 0}
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-4 sm:gap-5 auto-rows-[260px] sm:auto-rows-[280px]">
				{#each allImages as img, i (img.id ?? img.image_url)}
					<button
						type="button"
						onclick={() => openImage(i)}
						use:reveal={(i % 6) * 50}
						class="group relative overflow-hidden rounded-[1.75rem] surface-card transition-all duration-500 ease-quint hover:border-brandBlue/45 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent {img.size ===
						'large'
							? 'sm:col-span-2 sm:row-span-2'
							: ''} {img.size === 'tall' ? 'lg:row-span-2' : ''} {img.size === 'wide-lg'
							? 'lg:col-span-2'
							: ''} {img.size === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''}"
						aria-label={getDisplayTitle(img)}
					>
						<Img
							src={img.image_url}
							sizes={img.size === 'large' ? '(min-width: 640px) 800px, 100vw' : '(min-width: 640px) 620px, 100vw'}
							alt={getDisplayTitle(img)}
							loading={i < 6 ? 'eager' : 'lazy'}
							decoding="async"
							class="h-full w-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-quint"
						/>
						<div class="absolute inset-0 bg-gradient-to-t from-brandDark/90 via-brandDark/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-left">
							<span class="text-brandAccent font-mono text-[10px] mb-1.5 tracking-widest">
								/ {(i + 1).toString().padStart(2, '0')}
							</span>
							<h3 class="font-display text-2xl font-semibold italic text-brandLight leading-tight">
								{getDisplayTitle(img)}
							</h3>
						</div>
					</button>
				{/each}
			</div>
		{:else}
			<div class="py-28 flex flex-col items-center justify-center surface-card rounded-[2rem]">
				<svg class="w-12 h-12 text-brandMuted/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
					/>
				</svg>
				<p class="text-brandMuted uppercase tracking-[0.2em] font-semibold text-sm">
					{$t('gallery_page.empty')}
				</p>
			</div>
		{/if}
	</div>
</section>

<!-- 2027 Lightbox -->
{#if currentImage && selectedIndex !== null}
	<div
		use:modal
		data-modal="fullscreen"
		class="fixed inset-0 z-[1100] bg-[#050608] flex flex-col justify-between"
		role="dialog"
		aria-modal="true"
		aria-label={getDisplayTitle(currentImage)}
	>
		<!-- Safe in-viewport top header bar -->
		<div class="relative z-20 flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-white/[0.08] bg-brandDark/60">
			<div class="min-w-0">
				<div class="flex items-center gap-3">
					<span class="font-mono text-xs text-brandAccent">
						{(selectedIndex + 1).toString().padStart(2, '0')} / {allImages.length
							.toString()
							.padStart(2, '0')}
					</span>
					<h2 class="font-display text-xl sm:text-2xl font-semibold italic text-brandLight truncate">
						{getDisplayTitle(currentImage)}
					</h2>
				</div>
				{#if getDisplayDesc(currentImage)}
					<p class="text-xs text-brandMuted truncate mt-0.5">{getDisplayDesc(currentImage)}</p>
				{/if}
			</div>

			<button
				type="button"
				onclick={closeImage}
				class="w-11 h-11 rounded-full bg-white/[0.08] border border-white/10 text-brandLight hover:bg-brandLight hover:text-brandDark transition-colors flex items-center justify-center shrink-0"
				aria-label={$t('gallery_page.close')}
			>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>

		<!-- Stage -->
		<div
			role="region"
			aria-label={getDisplayTitle(currentImage)}
			class="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-16 py-4 select-none"
			ontouchstart={onStageTouchStart}
			ontouchend={onStageTouchEnd}
		>
			<button
				type="button"
				tabindex="-1"
				class="absolute inset-0 w-full h-full bg-transparent border-none cursor-zoom-out"
				onclick={closeImage}
				aria-label={$t('gallery_page.close')}
			></button>

			{#key currentImage.image_url}
				<img
					src={currentImage.image_url}
					alt={getDisplayTitle(currentImage)}
					class="relative z-10 max-w-full max-h-full object-contain rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
					in:scale={{ duration: 200, start: 0.97, easing: quintOut }}
				/>
			{/key}

			{#if allImages.length > 1}
				<button
					type="button"
					onclick={prevImage}
					class="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brandSurface/80 border border-white/15 text-brandLight hover:bg-brandBlue hover:border-brandBlue transition-all flex items-center justify-center active:scale-95"
					aria-label={$t('gallery_page.prev')}
				>
					<svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
					</svg>
				</button>

				<button
					type="button"
					onclick={nextImage}
					class="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brandSurface/80 border border-white/15 text-brandLight hover:bg-brandBlue hover:border-brandBlue transition-all flex items-center justify-center active:scale-95"
					aria-label={$t('gallery_page.next')}
				>
					<svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
					</svg>
				</button>
			{/if}
		</div>

		<!-- Bottom Thumbnail Strip -->
		{#if allImages.length > 1}
			<div class="relative z-20 border-t border-white/[0.08] bg-brandDark/70 px-4 py-3">
				<div class="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto no-scrollbar">
					{#each allImages as thumb, idx (thumb.id ?? thumb.image_url)}
						<button
							type="button"
							onclick={() => openImage(idx)}
							class="relative shrink-0 w-14 h-14 sm:w-16 sm:h-12 rounded-xl overflow-hidden transition-all duration-200 {idx ===
							selectedIndex
								? 'ring-2 ring-brandAccent opacity-100 scale-105'
								: 'opacity-45 hover:opacity-80'}"
							aria-label={getDisplayTitle(thumb)}
						>
							<Img src={thumb.image_url} alt="" sizes="96px" class="w-full h-full object-cover" loading="lazy" />
						</button>
					{/each}
				</div>
			</div>
		{/if}
	</div>
{/if}
