<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { t } from 'svelte-i18n';

	let show = $state(false);

	onMount(() => {
		let timer: ReturnType<typeof setTimeout> | undefined;
		try {
			if (!localStorage.getItem('horse_master_consent')) {
				timer = setTimeout(() => (show = true), 900);
			}
		} catch {
			// ignore storage access errors
		}
		return () => {
			if (timer !== undefined) clearTimeout(timer);
		};
	});

	function accept() {
		try {
			localStorage.setItem('horse_master_consent', 'true');
		} catch {
			// ignore storage access errors
		}
		show = false;
	}
</script>

{#if show}
	<div
		data-cookie-banner
		transition:fly={{ y: 36, duration: 450, easing: quintOut }}
		class="fixed bottom-24 lg:bottom-5 right-4 left-4 lg:left-auto lg:max-w-xl z-40 pointer-events-none"
	>
		<div
			class="pointer-events-auto surface-glass p-4 sm:px-5 sm:py-4 rounded-2xl sm:rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
			role="region"
			aria-label={$t('cookies.title')}
		>
			<div class="flex items-start sm:items-center gap-3.5 min-w-0">
				<div
					class="p-2.5 bg-brandBlue/15 rounded-xl text-brandAccent border border-brandBlue/25 shrink-0"
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.7"
							d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
						/>
					</svg>
				</div>

				<div class="text-left min-w-0">
					<h3 class="text-brandLight font-bold uppercase tracking-[0.16em] text-[10px] mb-0.5">
						{$t('cookies.title')}
					</h3>
					<p class="text-brandMuted text-xs leading-snug">
						{$t('cookies.message')}
					</p>
				</div>
			</div>

			<button
				type="button"
				onclick={accept}
				class="w-full sm:w-auto shrink-0 py-2.5 px-5 bg-brandLight text-brandDark hover:bg-brandBlue hover:text-white font-bold rounded-full transition-all duration-300 ease-quint uppercase tracking-[0.18em] text-[10px] active:scale-[0.98]"
				aria-label={$t('cookies.aria_accept')}
			>
				{$t('cookies.btn_accept')}
			</button>
		</div>
	</div>
{/if}
