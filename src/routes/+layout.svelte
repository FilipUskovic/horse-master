<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';
	import CookieConsent from '$lib/components/CookieConsent.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import Toaster from '$lib/components/Toaster.svelte';
	import { getSavedLocale } from '$lib/i18n';
	import { locale } from 'svelte-i18n';

	let { children } = $props();

	const hideLayout = $derived(page.url.pathname.startsWith('/admin'));

	$effect(() => {
		document.documentElement.lang = $locale === 'en' ? 'en' : 'hr';
	});

	onMount(() => {
		if (getSavedLocale() === 'en') locale.set('en');
	});

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Horse Master</title>
</svelte:head>

<!-- Ambient background glow + subtle inline grain -->
<div class="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
	<div class="absolute -top-32 -left-32 w-[45vw] h-[45vw] bg-brandBlue/[0.06] blur-[140px] rounded-full"></div>
	<div class="absolute -bottom-32 -right-32 w-[45vw] h-[45vw] bg-brandDeep/30 blur-[140px] rounded-full"></div>
</div>
<div
	class="fixed inset-0 pointer-events-none z-[900] opacity-[0.025] grain-overlay"
	aria-hidden="true"
></div>

<div class="relative z-10 flex flex-col min-h-screen font-sans text-brandLight antialiased">
	{#if !hideLayout}
		<Navbar />
	{/if}

	<Toaster />
	<CookieConsent />

	<main class="flex-grow">
		{@render children()}
	</main>

	{#if !hideLayout}
		<Footer />
	{/if}
</div>
