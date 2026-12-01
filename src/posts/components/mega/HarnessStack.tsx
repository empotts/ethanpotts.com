import { useState } from "react";

/**
 * What a model can do on its own, and what each layer around it adds.
 * Starts with the model alone; each layer wraps the last and changes what
 * flows into and out of the system.
 */

const LAYERS = [
	{
		button: "Model alone",
		label: "Model",
		parts: "predicts the next token",
		in: ["Prompt text"],
		out: ["The next token, one at a time"],
		can: "Text in, text out. It writes one token at a time and can't take one back. It draws on its training and can't look anything up to check its answer.",
	},
	{
		button: "+ Harness",
		label: "Harness",
		parts: "loop · context · permissions",
		in: ["Your request", "The conversation so far"],
		out: ["A reply", "A tool call"],
		can: "A loop around the model. It tracks the conversation, manages how much the model sees, and controls which actions are allowed.",
	},
	{
		button: "+ Tools",
		label: "Tools and environment",
		parts: "files · shell · browser · APIs · sandbox",
		in: ["Files and command output", "Web pages and API data"],
		out: ["Edited files", "Commands run"],
		can: "The agent can look up information, edit files and run the code it writes.",
	},
	{
		button: "+ Signals",
		label: "Signals",
		parts: "tests · checks · logs · evals · a person",
		in: ["Test results and logs", "A person's review"],
		out: ["Checked work", "Questions for a person"],
		can: "Checks show whether the work turned out as expected. A person can step in for decisions that need their judgment.",
	},
];

/** What crosses the system's edge at a level. Once there's a harness, the raw prompt is built inside it. */
function flows(level: number, side: "in" | "out") {
	const from = level === 0 ? 0 : 1;
	return LAYERS.slice(from, level + 1).flatMap((l, i) => l[side].map((text) => ({ text, fresh: from + i === level })));
}

function Flow({ level, side }: { level: number; side: "in" | "out" }) {
	return (
		<div className="hs-flow" data-side={side}>
			<p className="hs-flow-title">{side === "in" ? "In" : "Out"}</p>
			<ul className="hs-chips !list-none !p-0">
				{flows(level, side).map((c) => (
					<li key={`${level}-${c.text}`} className="hs-chip" data-fresh={c.fresh ? "" : undefined}>
						{c.text}
					</li>
				))}
			</ul>
		</div>
	);
}

export function HarnessStack(_: { alt?: string }) {
	const [level, setLevel] = useState(0);
	// Render from the outside in; layer 0 is the model at the centre.
	const ring = (i: number): React.ReactNode => {
		const l = LAYERS[i];
		return (
			<div key={i} className={`hs-ring ${i === 0 ? "hs-core" : ""}`} data-new={i === level && i > 0 ? "" : undefined}>
				<p className="hs-label">
					<strong>{l.label}</strong> <span>{l.parts}</span>
				</p>
				{i > 0 && ring(i - 1)}
			</div>
		);
	};
	const next = level < LAYERS.length - 1 ? level + 1 : 0;
	return (
		<figure
			className="hs not-prose my-8"
			aria-label="Interactive: starts with a model alone, text in and text out. Add a harness, then tools and environment, then signals. Each layer changes what goes into the system and what comes out."
		>
			<div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Layers to show">
				{LAYERS.map((l, i) => (
					<button key={l.button} type="button" className="btn py-0 text-xs" aria-pressed={i === level} onClick={() => setLevel(i)}>
						{l.button}
					</button>
				))}
				<button type="button" className="hs-next font-ui text-xs" onClick={() => setLevel(next)}>
					{next ? `Add ${LAYERS[next].label.toLowerCase()} →` : "Start over ↺"}
				</button>
			</div>
			<div className="hs-system">
				<Flow level={level} side="in" />
				<span className="hs-pipe" aria-hidden />
				<div className="hs-rings">{ring(level)}</div>
				<span className="hs-pipe" aria-hidden />
				<Flow level={level} side="out" />
			</div>
			<figcaption className="mt-3 font-ui text-sm" aria-live="polite">
				{LAYERS[level].can}
			</figcaption>
		</figure>
	);
}
