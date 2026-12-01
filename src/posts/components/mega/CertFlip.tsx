import { useState } from "react";
import { DitherImage } from "../DitherImage";

/**
 * The MEGA certificate as one card: tap to turn it over. Each side "develops"
 * from dither to colour, the same as every other figure in a post.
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

export function CertFlip(_: { alt?: string }) {
	const [side, setSide] = useState(0);
	const s = SIDES[side];
	return (
		<figure className="cert-flip not-prose my-8">
			<button
				type="button"
				onClick={() => setSide(side ? 0 : 1)}
				className="cert-flip-card block w-full cursor-pointer text-left"
				aria-label={side ? "Show the front of the certificate" : "Show the back of the certificate"}
			>
				{/* A new key remounts the image, so the other side develops in. */}
				<DitherImage key={s.src} src={s.src} alt={s.alt} />
			</button>
			<figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2 font-ui text-xs">
				<span>{s.caption}</span>
				<span className="cert-flip-hint">Tap to flip ↻</span>
			</figcaption>
		</figure>
	);
}
