<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import type { Session } from '@supabase/supabase-js';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { modal } from '$lib/actions/modal';
	import { setAppLocale } from '$lib/i18n';
	import { supabase } from '$lib/supabase';
	import { locale, t } from 'svelte-i18n';

	let session = $state<Session | null>(null);
	let isLoggingOut = $state(false);
	let mobileMenuOpen = $state(false);
	let scrollProgress = $state(0);

	let activePath = $derived(page.url.pathname);
	let currentLocale = $derived<'hr' | 'en'>($locale === 'en' ? 'en' : 'hr');

	onMount(() => {
		supabase.auth.getSession().then(({ data }) => {
			session = data.session;
		});

		const { data: authListener } = supabase.auth.onAuthStateChange((_event, _session) => {
			session = _session;
		});

		const updateScroll = () => {
			const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
			scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
		};

		updateScroll();
		window.addEventListener('scroll', updateScroll, { passive: true });
		window.addEventListener('resize', updateScroll, { passive: true });

		return () => {
			authListener.subscription.unsubscribe();
			window.removeEventListener('scroll', updateScroll);
			window.removeEventListener('resize', updateScroll);
		};
	});

	$effect(() => {
		// Close mobile drawer when route changes
		void activePath;
		mobileMenuOpen = false;
	});

	async function handleSignOut() {
		isLoggingOut = true;
		await supabase.auth.signOut();
		isLoggingOut = false;
		mobileMenuOpen = false;
		goto('/');
	}

	const isActive = (path: string) =>
		path === '/' ? activePath === '/' : activePath === path || activePath.startsWith(`${path}/`);

	const desktopNavItems = [
		{ href: '/about', labelKey: 'nav.about' },
		{ href: '/usluge', labelKey: 'nav.services' },
		{ href: '/portfolio', labelKey: 'nav.portfolio' },
		{ href: '/gallery', labelKey: 'nav.gallery' },
		{ href: '/news', labelKey: 'nav.news' },
		{ href: '/contact', labelKey: 'nav.contact' }
	];
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && mobileMenuOpen) {
			mobileMenuOpen = false;
		}
	}}
/>

<!-- Top 2px scroll indicator -->
<div
	class="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-white/[0.04] pointer-events-none"
	aria-hidden="true"
>
	<div
		class="h-full bg-gradient-to-r from-brandBlue via-brandAccent to-brandLight transition-[width] duration-150 ease-out"
		style="width: {scrollProgress * 100}%"
	></div>
</div>

<!-- Desktop & Mobile Top Header -->
<header
	data-site-nav
	class="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none"
>
	<!-- Fades page content out before it reaches the menu -->
	<div
		class="absolute inset-x-0 top-0 h-24 sm:h-28 bg-gradient-to-b from-brandDark via-brandDark/70 to-transparent"
		aria-hidden="true"
	></div>
	<div class="relative max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
		<a
			href="/"
			class="pointer-events-auto surface-glass group inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 rounded-full transition-all duration-300 ease-quint hover:border-brandBlue/40 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
			aria-label="HorseMaster Početna"
		>
			<span class="w-2 h-2 rounded-full bg-brandBlue shadow-[0_0_12px_rgba(59,130,246,0.9)]"></span>
			<span class="text-[11px] font-extrabold tracking-[0.14em] sm:tracking-[0.26em] text-brandLight uppercase">
				HORSE<span class="text-brandAccent">MASTER</span>
			</span>
		</a>

		<nav
			class="hidden lg:flex pointer-events-auto surface-glass items-center gap-1 p-1.5 rounded-full"
			aria-label={$t('footer.nav_title')}
		>
			{#each desktopNavItems as item (item.href)}
				<a
					href={item.href}
					class="whitespace-nowrap px-2.5 xl:px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] xl:tracking-[0.16em] rounded-full transition-all duration-300 ease-quint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent {isActive(
						item.href
					)
						? 'bg-brandBlue/15 text-brandLight border border-brandBlue/40 shadow-[0_0_24px_-6px_rgba(37,99,235,0.65)]'
						: 'text-brandMuted hover:text-brandLight hover:bg-white/[0.04] border border-transparent'}"
				>
					{$t(item.labelKey)}
				</a>
			{/each}
		</nav>

		<div class="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5">
			<!-- Segmented HR / EN Toggle -->
			<div
				class="surface-glass inline-flex items-center p-1 rounded-full"
				role="group"
				aria-label={$t('nav.switch_lang')}
			>
				<button
					type="button"
					onclick={() => setAppLocale('hr')}
					class="px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 {currentLocale ===
					'hr'
						? 'bg-brandBlue text-white shadow-[0_0_16px_rgba(37,99,235,0.45)]'
						: 'text-brandMuted hover:text-brandLight'}"
					aria-pressed={currentLocale === 'hr'}
				>
					HR
				</button>
				<button
					type="button"
					onclick={() => setAppLocale('en')}
					class="px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 {currentLocale ===
					'en'
						? 'bg-brandBlue text-white shadow-[0_0_16px_rgba(37,99,235,0.45)]'
						: 'text-brandMuted hover:text-brandLight'}"
					aria-pressed={currentLocale === 'en'}
				>
					EN
				</button>
			</div>

			{#if session}
				<div class="hidden sm:flex surface-glass items-center gap-1.5 p-1 rounded-full">
					<a
						href="/admin"
						class="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors {isActive(
							'/admin'
						)
							? 'text-brandAccent bg-brandBlue/10'
							: 'text-brandMuted hover:text-brandLight'}"
					>
						Admin
					</a>
					<button
						type="button"
						onclick={handleSignOut}
						disabled={isLoggingOut}
						class="p-2 rounded-full text-brandMuted hover:bg-red-500/15 hover:text-red-400 transition-colors"
						aria-label={$t('admin.nav_logout')}
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
							/>
						</svg>
					</button>
				</div>
			{:else}
				<a
					href="/login"
					class="hidden sm:inline-flex surface-glass p-2.5 rounded-full text-brandMuted hover:text-brandAccent hover:border-brandBlue/30 transition-all duration-300"
					aria-label="Admin Login"
				>
					<svg
						class="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						stroke-width="2"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
						/>
					</svg>
				</a>
			{/if}

			<!-- Mobile Drawer Trigger -->
			<button
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				class="lg:hidden surface-glass p-2.5 rounded-full text-brandLight hover:border-brandBlue/40 transition-colors"
				aria-label={mobileMenuOpen ? $t('nav.close_menu') : $t('nav.menu')}
				aria-expanded={mobileMenuOpen}
			>
				{#if mobileMenuOpen}
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				{:else}
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h10" />
					</svg>
				{/if}
			</button>
		</div>
	</div>
</header>

<!-- Mobile Slide-over Menu Sheet -->
{#if mobileMenuOpen}
	<div
		use:modal
		class="fixed inset-0 z-[60] lg:hidden flex justify-end bg-brandDark/75 backdrop-blur-md"
		transition:fade={{ duration: 220 }}
		role="dialog"
		aria-modal="true"
		aria-label={$t('nav.menu')}
	>
		<button
			type="button"
			tabindex="-1"
			class="flex-1 h-full bg-transparent border-none cursor-default"
			onclick={() => (mobileMenuOpen = false)}
			aria-label={$t('nav.close_menu')}
		></button>

		<div
			class="w-[82vw] max-w-sm h-full bg-brandSurface/95 backdrop-blur-2xl border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl"
			transition:fly={{ x: 320, duration: 320 }}
		>
			<div>
				<div class="flex items-center justify-between pb-6 border-b border-white/[0.08]">
					<span class="text-xs font-extrabold tracking-[0.26em] text-brandLight uppercase">
						HORSE<span class="text-brandAccent">MASTER</span>
					</span>
					<button
						type="button"
						onclick={() => (mobileMenuOpen = false)}
						class="p-2 rounded-full bg-white/[0.05] text-brandMuted hover:text-brandLight transition-colors"
						aria-label={$t('nav.close_menu')}
					>
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				<nav
					class="mt-6 flex flex-col gap-2"
					aria-label={$t('footer.nav_title')}
				>
					<a
						href="/"
						onclick={() => (mobileMenuOpen = false)}
						class="px-4 py-3.5 rounded-2xl text-sm font-semibold uppercase tracking-[0.14em] transition-colors {isActive(
							'/'
						)
							? 'bg-brandBlue/15 text-brandLight border border-brandBlue/30'
							: 'text-brandMuted hover:text-brandLight hover:bg-white/[0.04]'}"
					>
						{$t('nav.start')}
					</a>
					{#each desktopNavItems as item (item.href)}
						<a
							href={item.href}
							onclick={() => (mobileMenuOpen = false)}
							class="px-4 py-3.5 rounded-2xl text-sm font-semibold uppercase tracking-[0.14em] transition-colors {isActive(
								item.href
							)
								? 'bg-brandBlue/15 text-brandLight border border-brandBlue/30'
								: 'text-brandMuted hover:text-brandLight hover:bg-white/[0.04]'}"
						>
							{$t(item.labelKey)}
						</a>
					{/each}
				</nav>
			</div>

			<div class="pt-6 border-t border-white/[0.08] space-y-3">
				{#if session}
					<a
						href="/admin"
						onclick={() => (mobileMenuOpen = false)}
						class="block w-full text-center py-3.5 rounded-2xl bg-brandBlue/15 border border-brandBlue/30 text-brandLight text-xs font-bold uppercase tracking-widest"
					>
						Admin
					</a>
					<button
						type="button"
						onclick={handleSignOut}
						disabled={isLoggingOut}
						class="w-full py-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest"
					>
						{$t('admin.nav_logout')}
					</button>
				{:else}
					<a
						href="/login"
						onclick={() => (mobileMenuOpen = false)}
						class="block w-full text-center py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-brandMuted hover:text-brandLight text-xs font-bold uppercase tracking-widest"
					>
						{$t('footer.admin')}
					</a>
				{/if}
			</div>
		</div>
	</div>
{/if}

<!-- Mobile Bottom Floating Dock (clean, no overflowing center bubble) -->
<div
	data-site-nav
	class="lg:hidden fixed bottom-0 inset-x-0 z-50 px-3 pt-2 pointer-events-none"
	style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom));"
>
	<nav
		class="pointer-events-auto surface-glass max-w-md mx-auto rounded-3xl grid grid-cols-5 items-center h-16 px-1.5"
		aria-label={$t('footer.nav_title')}
	>
		<a
			href="/"
			class="flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-colors {isActive(
				'/'
			)
				? 'text-brandAccent bg-brandBlue/10'
				: 'text-brandMuted hover:text-brandLight'}"
			aria-label={$t('nav.start')}
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
				/>
			</svg>
			<span class="text-[9px] font-bold uppercase tracking-wider">{$t('nav.start')}</span>
		</a>

		<a
			href="/usluge"
			class="flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-colors {isActive(
				'/usluge'
			)
				? 'text-brandAccent bg-brandBlue/10'
				: 'text-brandMuted hover:text-brandLight'}"
			aria-label={$t('nav.services')}
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
				/>
			</svg>
			<span class="text-[9px] font-bold uppercase tracking-wider">{$t('nav.services')}</span>
		</a>

		<a
			href="/gallery"
			class="flex flex-col items-center justify-center gap-1 py-2 rounded-2xl transition-all {isActive(
				'/gallery'
			)
				? 'bg-brandBlue text-white shadow-[0_6px_20px_rgba(37,99,235,0.5)]'
				: 'bg-white/[0.06] text-brandLight hover:bg-brandBlue/80'}"
			aria-label={$t('nav.gallery')}
		>
			<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
				/>
			</svg>
			<span class="text-[9px] font-bold uppercase tracking-wider">{$t('nav.gallery')}</span>
		</a>

		<a
			href="/portfolio"
			class="flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-colors {isActive(
				'/portfolio'
			)
				? 'text-brandAccent bg-brandBlue/10'
				: 'text-brandMuted hover:text-brandLight'}"
			aria-label={$t('nav.portfolio')}
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
				/>
			</svg>
			<span class="text-[9px] font-bold uppercase tracking-wider">{$t('nav.portfolio')}</span>
		</a>

		<a
			href="/contact"
			class="flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-colors {isActive(
				'/contact'
			)
				? 'text-brandAccent bg-brandBlue/10'
				: 'text-brandMuted hover:text-brandLight'}"
			aria-label={$t('nav.contact')}
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
				/>
			</svg>
			<span class="text-[9px] font-bold uppercase tracking-wider">{$t('nav.contact')}</span>
		</a>
	</nav>
</div>
