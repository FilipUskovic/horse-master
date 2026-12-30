<script lang="ts">
	import { toast } from '$lib/toast.svelte';
	import { flip } from 'svelte/animate';
	import { fade, fly } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { t } from 'svelte-i18n';
</script>

<div
	class="fixed top-20 sm:top-24 right-4 sm:right-6 z-[1000] flex flex-col gap-3 w-[calc(100%-2rem)] max-w-xs pointer-events-none"
	aria-live="polite"
>
	{#each toast.list as item (item.id)}
		<div
			animate:flip={{ duration: 300 }}
			in:fly={{ x: 40, duration: 400, easing: quintOut }}
			out:fade={{ duration: 200 }}
			class="pointer-events-auto surface-glass p-4 rounded-2xl flex items-center gap-3.5 relative overflow-hidden"
		>
			<div
				class="absolute left-0 top-0 bottom-0 w-1 {item.type === 'success'
					? 'bg-emerald-500'
					: item.type === 'error'
						? 'bg-red-500'
						: 'bg-brandBlue'}"
			></div>

			<div class="shrink-0 pl-1">
				{#if item.type === 'success'}
					<svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
				{:else if item.type === 'error'}
					<svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
				{:else}
					<svg class="w-5 h-5 text-brandAccent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
				{/if}
			</div>

			<div class="flex-grow text-xs font-medium leading-snug text-brandLight">
				{$t(item.message)}
			</div>

			<button
				type="button"
				onclick={() => toast.remove(item.id)}
				class="p-1.5 text-brandMuted hover:text-brandLight transition-colors rounded-lg"
				aria-label={$t('toast.close')}
			>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>
	{/each}
</div>
