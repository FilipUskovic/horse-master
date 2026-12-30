<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { t } from 'svelte-i18n';

	let statusDigits = $derived(String(page.status || 404).split(''));
</script>

<svelte:head>
	<title>{$t('error_page.seo_title')}</title>
</svelte:head>

<div class="min-h-screen bg-brandDark text-brandLight flex items-center justify-center px-6 py-28 relative z-10 overflow-hidden">
	<div class="text-center max-w-3xl w-full">
		<div class="overflow-hidden mb-4">
			<span
				in:fly={{ y: 20, duration: 500, easing: quintOut }}
				class="block text-brandAccent font-mono text-xs uppercase tracking-[0.4em]"
			>
				{$t('error_page.tag')}
			</span>
		</div>

		<h1
			in:fly={{ y: 36, duration: 600, easing: quintOut }}
			class="font-display text-[22vw] sm:text-[12rem] font-semibold leading-none tracking-tight italic"
		>
			{#each statusDigits as digit, idx (idx)}
				<span class={idx === 1 ? 'text-stroke-white blue-glow' : 'text-brandLight'}>{digit}</span>
			{/each}
		</h1>

		<div in:fade={{ delay: 150, duration: 400 }} class="mt-6 space-y-4">
			<h2 class="font-display text-3xl sm:text-5xl font-semibold italic">
				{$t('error_page.title_1')}
				<span class="text-brandAccent">{$t('error_page.title_2')}</span>
			</h2>
			<p class="text-brandMuted text-sm sm:text-base max-w-md mx-auto leading-relaxed">
				{$t('error_page.desc')}
			</p>
		</div>

		<div in:fade={{ delay: 250, duration: 400 }} class="mt-10">
			<a href="/" class="btn-primary">
				{$t('error_page.btn_home')}
			</a>
		</div>
	</div>
</div>
