export type RevealOptions = number | { delay?: number; threshold?: number };

export function reveal(node: HTMLElement, options: RevealOptions = 0) {
	const delay = typeof options === 'number' ? options : (options.delay ?? 0);
	const threshold = typeof options === 'number' ? 0.01 : (options.threshold ?? 0.01);

	node.classList.add('reveal');

	if (
		typeof window === 'undefined' ||
		window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
		typeof IntersectionObserver === 'undefined'
	) {
		node.classList.add('is-visible');
		return {};
	}

	let timer: ReturnType<typeof setTimeout> | undefined;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					timer = setTimeout(() => {
						node.classList.add('is-visible');
					}, delay);
					observer.unobserve(node);
				}
			}
		},
		{ threshold, rootMargin: '0px 0px 120px 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			if (timer !== undefined) clearTimeout(timer);
			observer.disconnect();
		}
	};
}
