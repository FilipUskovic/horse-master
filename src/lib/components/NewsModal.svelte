<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { modal } from '$lib/actions/modal';
	import { hasText } from '$lib/html';
	import type { NewsPost } from '$lib/types';
	import { locale, t } from 'svelte-i18n';

	let {
		post = null,
		onClose,
		modalTagKey = 'news_page.modal_tag'
	}: {
		post: NewsPost | null;
		onClose: () => void;
		modalTagKey?: string;
	} = $props();

	function getTitle(item: NewsPost) {
		if ($locale === 'en' && item.title_en) return item.title_en;
		return item.title;
	}

	function getContent(item: NewsPost) {
		// The editor stores an empty field as '<p></p>', so check for real text.
		if ($locale === 'en' && item.content_en && hasText(item.content_en)) return item.content_en;
		return item.content;
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && post) {
			onClose();
		}
	}}
/>

{#if post}
	<div
		use:modal
		data-modal="fullscreen"
		class="fixed inset-0 z-[1100] bg-brandDark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
		transition:fade={{ duration: 250 }}
		role="dialog"
		aria-modal="true"
		aria-labelledby="news-modal-title"
	>
		<button
			type="button"
			tabindex="-1"
			class="absolute inset-0 w-full h-full cursor-zoom-out appearance-none bg-transparent border-none"
			onclick={onClose}
			aria-label={$t('news_page.close')}
		></button>

		<div
			class="relative surface-glass w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] md:rounded-[2.5rem] no-scrollbar z-10"
			in:fly={{ y: 32, duration: 400 }}
		>
			<div class="sticky top-4 z-30 flex justify-end px-4 md:px-6 pt-4 pointer-events-none">
				<button
					type="button"
					onclick={onClose}
					class="w-11 h-11 rounded-full bg-brandDark/70 backdrop-blur-md border border-white/15 text-brandLight flex items-center justify-center hover:bg-brandLight hover:text-brandDark transition-all pointer-events-auto"
					aria-label={$t('news_page.close')}
				>
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			</div>

			{#if post.image_url}
				<div class="-mt-14 h-[34vh] md:h-[44vh] w-full relative overflow-hidden">
					<img src={post.image_url} alt={getTitle(post)} class="w-full h-full object-cover" />
					<div class="absolute inset-x-0 top-0 -bottom-px bg-gradient-to-t from-brandSurface via-brandSurface/30 to-transparent"></div>
				</div>
			{/if}

			<div class="p-7 sm:p-10 md:p-14 {post.image_url ? 'pt-6' : 'pt-2'} relative z-10">
				<div class="flex flex-wrap items-center gap-4 mb-5">
					<span class="px-3 py-1 rounded-full bg-brandBlue/15 border border-brandBlue/30 text-brandAccent font-mono text-[10px] font-medium uppercase tracking-[0.25em]">
						{$t(modalTagKey)}
					</span>
					<time class="text-xs font-mono text-brandMuted">
						{new Date(post.created_at).toLocaleDateString($locale === 'en' ? 'en-US' : 'hr-HR')}
					</time>
				</div>

				<h2
					id="news-modal-title"
					class="font-display text-3xl sm:text-5xl md:text-6xl font-semibold italic text-brandLight mb-8 leading-[1.05]"
				>
					{getTitle(post)}
				</h2>

				<div class="prose prose-invert prose-lg text-brandLight/85 max-w-none">
					{@html getContent(post)}
				</div>
			</div>
		</div>
	</div>
{/if}
