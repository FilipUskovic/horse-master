export type RevealOptions = number | { delay?: number };

/** Fades an element in when it scrolls into view. */
export function reveal(node: HTMLElement, options: RevealOptions = 0) {
	const delay = typeof options === 'number' ? options : (options.delay ?? 0);

	// Already on screen: the server rendered it visible, hiding it now would flicker.
	if (
		node.getBoundingClientRect().top < window.innerHeight ||
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return {};
	}

	node.classList.add('reveal');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			timer = setTimeout(() => {
				node.classList.add('is-visible');
				// Drop both classes once done, otherwise they override the element's own hover styles.
				timer = setTimeout(() => node.classList.remove('reveal', 'is-visible'), 800);
			}, delay);
		},
		{ rootMargin: '0px 0px 120px 0px' }
	);
	observer.observe(node);

	return {
		destroy() {
			clearTimeout(timer);
			observer.disconnect();
		}
	};
}
