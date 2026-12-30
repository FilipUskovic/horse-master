<script lang="ts">
	let { class: className = 'h-[300px]' } = $props();
</script>

<div class="{className} w-full surface-card rounded-3xl relative overflow-hidden">
	<div
		class="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
	></div>
</div>
