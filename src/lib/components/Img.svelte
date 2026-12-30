<script lang="ts" module>
	// Widths of the webp copies in /images/opt. Originals in /images stay as the fallback.
	const VARIANTS: Record<string, number[]> = {
		'/images/Prva.PNG': [480, 1024],
		'/images/djeca.jpg': [480, 960, 1200],
		'/images/foto.jpg': [480, 960, 1125],
		'/images/image00001.jpeg': [480, 960, 1456],
		'/images/image00003.jpeg': [480, 960, 1600],
		'/images/image00005.jpeg': [480, 960, 1200],
		'/images/image00006.jpeg': [480, 960, 1600],
		'/images/image00007.jpeg': [480, 960, 1600],
		'/images/image00008.jpeg': [480, 960, 1600],
		'/images/konjfilm.jpg': [480, 1024],
		'/images/odlspace.webp': [480, 960, 1200],
		'/images/prijevoz.jpg': [480, 770],
		'/images/wedding.jpg': [480, 960, 1200]
	};

	function srcset(src: string): string | undefined {
		const stem = src.slice(src.lastIndexOf('/') + 1, src.lastIndexOf('.'));
		return VARIANTS[src]?.map((w) => `/images/opt/${stem}-${w}.webp ${w}w`).join(', ');
	}
</script>

<script lang="ts">
	import type { HTMLImgAttributes } from 'svelte/elements';

	let {
		src,
		alt,
		sizes = '100vw',
		...rest
	}: HTMLImgAttributes & { src: string; alt: string } = $props();
</script>

<!-- sizes and srcset come before src so the browser never starts loading the original first -->
<img {...rest} {sizes} srcset={srcset(src)} {src} {alt} />
