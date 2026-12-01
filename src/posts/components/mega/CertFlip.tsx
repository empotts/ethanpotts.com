import { useEffect, useRef, useState } from "react";
import { onPaletteChange } from "@/components/theme";
import { reducedMotion } from "@/components/motion";
import { ditherInto } from "../dither";

/**
 * The MEGA certificate as one card: tap to turn it over. The shown side
 * "un-develops" back to one-bit dither, blurs across to the other side, and
 * that side develops to full colour. Both sides are drawn up front, so a flip
 * never shows an undithered or empty frame.
 */

const SIDES = [
	{
		src: "/posts/what-i-learned-from-mega/certificate.jpg",
		alt: "MEGA Developer certificate granted to Ethan Potts by MEGA.dev for completing the 4-week cohort program: twenty lessons, 20 hands-on challenges with 12 skill cards, 4 live workshops. Signed by Theo Browne, Angie Jones, Kent C. Dodds and John Lindquist. Program completed 20.11.2026, certificate ID 3d3d4920e6ca46.",
		caption: "Front: MEGA Developer, completed November 20, 2026.",
	},
	{
		src: "/posts/what-i-learned-from-mega/certificate-skills.jpg",
		alt: "Back of the certificate, Acquired MEGA skills, in four modules. Core: building an agent loop, writing skills and AGENTS.md files, fixing agent mistakes in code and CI, portable skills, composing skills into PR workflows. Agents: memory and cache-friendly context, business rules in code, MCP servers, delegating to subagents, catching regressions with evals and traces. Product: primitives, agent briefs with clear proof, agentic labs, gating merges on evidence, closing feedback loops. Takeoff: running agents unattended with recovery paths, a portable control plane, supervising parallel teams, event triggers, distilling feedback into improvements.",
		caption: "Back: the skills, across four modules.",
	},
];

// Each stage fades over 0.6s (.dither-layer); the cross-blur takes 0.5s.
const STEP = 380;
const BLUR = 520;

type Stage = 0 | 1 | 2; // 0 one-bit · 1 palette · 2 colour

export function CertFlip(_: { alt?: string }) {
	const stack = useRef<HTMLSpanElement>(null);
	const imgs = useRef<(HTMLImageElement | null)[]>([]);
	const ones = useRef<(HTMLCanvasElement | null)[]>([]);
	const twos = useRef<(HTMLCanvasElement | null)[]>([]);
	const timers = useRef<number[]>([]);
	const busy = useRef(false);
	const io = useRef<IntersectionObserver | null>(null);
	const [ready, setReady] = useState([false, false]);
	const [side, setSide] = useState(0);
	const [stages, setStages] = useState<Stage[]>([0, 0]);

	const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
	const stageOf = (i: number, s: Stage) => setStages((prev) => prev.map((v, j) => (j === i ? s : v)) as Stage[]);

	// Dither both sides as soon as each image arrives, and again when the theme changes.
	useEffect(() => {
		const draw = (i: number) => {
			const el = imgs.current[i];
			const one = ones.current[i];
			const two = twos.current[i];
			if (!el?.naturalWidth || !stack.current || !one || !two) return;
			ditherInto(one, el, stack.current, 1);
			ditherInto(two, el, stack.current, 2);
			setReady((prev) => prev.map((v, j) => v || j === i));
		};
		const offs = SIDES.map((_, i) => {
			const el = imgs.current[i];
			if (!el) return () => {};
			const on = () => draw(i);
			if (el.complete) on();
			el.addEventListener("load", on);
			return () => el.removeEventListener("load", on);
		});
		const offPalette = onPaletteChange(() => SIDES.forEach((_, i) => draw(i)));
		return () => {
			for (const off of offs) off();
			offPalette();
			for (const t of timers.current) clearTimeout(t);
		};
	}, []);

	// First develop: when the front is drawn and scrolled into view.
	useEffect(() => {
		if (!ready[0]) return;
		if (reducedMotion()) {
			setStages([2, 2]);
			return;
		}
		const el = stack.current;
		if (!el) return;
		const obs = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting || busy.current) return;
				obs.disconnect();
				busy.current = true;
				later(350, () => stageOf(0, 1));
				later(850, () => {
					stageOf(0, 2);
					busy.current = false;
				});
			},
			{ threshold: 0.45 },
		);
		io.current = obs;
		obs.observe(el);
		return () => obs.disconnect();
	}, [ready[0]]);

	const flip = () => {
		const next = side ? 0 : 1;
		if (busy.current || !ready[next]) return;
		if (reducedMotion()) {
			setSide(next);
			return;
		}
		busy.current = true;
		io.current?.disconnect(); // a flip before the first develop replaces it
		const from = side;
		// Reverse from wherever this side is: colour → palette → one-bit.
		const back = stages[from];
		if (back === 2) stageOf(from, 1);
		if (back >= 1) later(back === 2 ? STEP : 0, () => stageOf(from, 0));
		const t = back * STEP;
		// Blur across to the other side, still in one-bit.
		later(t, () => {
			stageOf(next, 0);
			setSide(next);
		});
		later(t + BLUR, () => stageOf(next, 1));
		later(t + BLUR + STEP, () => {
			stageOf(next, 2);
			busy.current = false;
		});
	};

	const s = SIDES[side];
	return (
		<figure className="cert-flip not-prose my-8">
			<button
				type="button"
				onClick={flip}
				className="cert-flip-card block w-full cursor-pointer text-left"
				aria-label={side ? "Show the front of the certificate" : "Show the back of the certificate"}
			>
				<span ref={stack} className="cert-stack relative block overflow-hidden border-2 border-black">
					{SIDES.map((x, i) => (
						<span key={x.src} className="cert-face" data-on={i === side ? "" : undefined} data-ready={ready[i] ? "" : undefined} data-stage={stages[i]}>
							<img
								ref={(el) => {
									imgs.current[i] = el;
								}}
								src={x.src}
								alt={i === side ? x.alt : ""}
								aria-hidden={i === side ? undefined : true}
								decoding="async"
								className="block h-full w-full"
							/>
							<canvas
								ref={(el) => {
									twos.current[i] = el;
								}}
								aria-hidden
								className="dither-layer dither-two"
							/>
							<canvas
								ref={(el) => {
									ones.current[i] = el;
								}}
								aria-hidden
								className="dither-layer dither-one"
							/>
						</span>
					))}
				</span>
			</button>
			<figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2 font-ui text-xs">
				<span>{s.caption}</span>
				<span className="cert-flip-hint">Tap to flip ↻</span>
			</figcaption>
		</figure>
	);
}
