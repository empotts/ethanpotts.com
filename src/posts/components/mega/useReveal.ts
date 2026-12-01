import { useEffect, useRef } from "react";
import { reducedMotion } from "@/components/motion";

/**
 * Marks a figure `data-reveal` once JS runs, then `data-in` when it scrolls
 * into view, so CSS can stagger its parts in. Without JS, or with reduced
 * motion, everything simply shows.
 */
export function useReveal<T extends HTMLElement>() {
	const ref = useRef<T>(null);
	useEffect(() => {
		const el = ref.current;
		if (!el || reducedMotion()) return;
		el.dataset.reveal = "";
		const io = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				io.disconnect();
				el.dataset.in = "";
			},
			{ threshold: 0.3 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return ref;
}
