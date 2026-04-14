/**
 * Registers an Intersection Observer that adds the `visible` class
 * to elements matching `selector` when they enter the viewport.
 *
 * Call this in `onMount` inside a Svelte component.
 *
 * @param selector - CSS selector for elements to observe (default: `.fade-up, .fade-in`)
 * @param threshold - Intersection threshold 0–1 (default: 0.15)
 * @returns Cleanup function to disconnect the observer
 */
export function registerScrollAnimations(
	selector = '.fade-up, .fade-in',
	threshold = 0.15
): () => void {
	const elements = document.querySelectorAll<HTMLElement>(selector);

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold }
	);

	elements.forEach((el) => observer.observe(el));

	return () => observer.disconnect();
}

/**
 * Svelte action that applies a fade-up animation to any element.
 * Usage: <div use:fadeUp={{ delay: 200 }}>
 */
export function fadeUp(
	node: HTMLElement,
	options: { delay?: number; duration?: number } = {}
): { destroy(): void } {
	const { delay = 0, duration = 600 } = options;

	node.style.opacity = '0';
	node.style.transform = 'translateY(32px)';
	node.style.transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.style.opacity = '1';
				node.style.transform = 'translateY(0)';
				observer.disconnect();
			}
		},
		{ threshold: 0.15 }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
