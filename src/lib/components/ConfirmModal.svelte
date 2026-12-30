<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { modal } from '$lib/actions/modal';
	import { t } from 'svelte-i18n';

	let {
		show = $bindable(false),
		title = undefined,
		message = undefined,
		onConfirm,
		onCancel = () => {}
	} = $props();

	function handleConfirm() {
		onConfirm();
		show = false;
	}

	function handleCancel() {
		onCancel();
		show = false;
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && show) {
			handleCancel();
		}
	}}
/>

{#if show}
	<div
		use:modal
		data-modal="fullscreen"
		class="fixed inset-0 z-[1100] flex items-center justify-center p-6 bg-brandDark/90 backdrop-blur-xl"
		transition:fade={{ duration: 250 }}
		role="dialog"
		aria-modal="true"
		aria-labelledby="confirm-modal-title"
	>
		<button
			type="button"
			tabindex="-1"
			class="absolute inset-0 w-full h-full cursor-default bg-transparent border-none outline-none"
			onclick={handleCancel}
			aria-label={$t('modal.close')}
		></button>

		<div
			class="relative surface-glass rounded-[2.5rem] p-8 md:p-12 max-w-md w-full text-center pointer-events-auto overflow-hidden z-10"
			transition:scale={{ duration: 350, start: 0.94, easing: quintOut }}
		>
			<div
				class="absolute -top-20 -left-20 w-40 h-40 bg-red-500/10 blur-[80px] rounded-full pointer-events-none"
				aria-hidden="true"
			></div>

			<div
				class="relative w-16 h-16 bg-red-500/10 border border-red-500/25 text-red-400 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-black"
			>
				!
			</div>

			<h3 id="confirm-modal-title" class="font-display text-3xl font-semibold italic text-brandLight mb-3">
				{title ?? $t('modal.title')}
			</h3>

			<p class="text-brandMuted text-sm leading-relaxed mb-8">
				{message ?? $t('modal.message')}
			</p>

			<div class="flex flex-col gap-3">
				<button
					type="button"
					onclick={handleConfirm}
					class="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl transition-all duration-300 ease-quint hover:-translate-y-0.5 active:scale-[0.98] uppercase tracking-[0.2em] text-xs shadow-lg shadow-red-950/30"
				>
					{$t('modal.confirm')}
				</button>

				<button
					type="button"
					onclick={handleCancel}
					class="w-full py-4 bg-white/[0.05] text-brandMuted hover:bg-white/[0.1] hover:text-brandLight font-bold rounded-2xl transition-all duration-300 ease-quint uppercase tracking-[0.2em] text-xs border border-white/[0.08]"
				>
					{$t('modal.cancel')}
				</button>
			</div>
		</div>
	</div>
{/if}
