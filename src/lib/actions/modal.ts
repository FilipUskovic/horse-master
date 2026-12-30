const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), textarea, select';

/** Keeps keyboard focus inside an open dialog and gives it back on close. */
export function modal(node: HTMLElement) {
	const previous = document.activeElement as HTMLElement | null;

	node.tabIndex = -1;
	node.style.outline = 'none';
	node.focus({ preventScroll: true });

	function onKeydown(e: KeyboardEvent) {
		if (e.key !== 'Tab') return;
		const items = [...node.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
			(el) => el.tabIndex >= 0 && el.offsetParent !== null
		);
		if (items.length === 0) return;
		const first = items[0];
		const last = items[items.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && (active === first || active === node)) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}

	node.addEventListener('keydown', onKeydown);
	return {
		destroy() {
			node.removeEventListener('keydown', onKeydown);
			previous?.focus({ preventScroll: true });
		}
	};
}
