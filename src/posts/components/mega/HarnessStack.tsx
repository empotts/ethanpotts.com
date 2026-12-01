import { useState } from "react";

/**
 * What a model can do on its own, and what each layer around it adds.
 * Nested boxes: switch layers on one at a time.
 */

const LAYERS = [
	{
		button: "Model alone",
		label: "Model",
		parts: "predicts the next token",
		can: "Text in, text out. It writes one token at a time and can't take one back. It knows the world up to its training date and has no way to check anything.",
	},
	{
		button: "+ Harness",
		label: "Harness",
		parts: "loop · context · compaction · permissions",
		can: "A loop around the model. It keeps the thread, decides what goes into the context, trims it when it gets long, and decides which actions are allowed.",
	},
	{
		button: "+ Tools",
		label: "Tools and environment",
		parts: "files · shell · browser · APIs · sandbox",
		can: "Now it can look things up, change things and run the code it writes. This is where an agent starts doing real work.",
	},
	{
		button: "+ Signals",
		label: "Signals",
		parts: "tests · checks · logs · evals · a person",
		can: "Now it can tell whether the work is good, not just whether it ran. The last signal is a person, for the calls that are theirs.",
	},
];

export function HarnessStack(_: { alt?: string }) {
	const [level, setLevel] = useState(LAYERS.length - 1);
	// Render from the outside in; layer 0 is the model at the centre.
	const ring = (i: number): React.ReactNode => {
		const l = LAYERS[i];
		const on = i <= level;
		return (
			<div className={`hs-ring ${i === 0 ? "hs-core" : ""}`} data-on={on ? "" : undefined}>
				<p className="hs-label">
					<strong>{l.label}</strong> <span>{l.parts}</span>
				</p>
				{i > 0 && ring(i - 1)}
			</div>
		);
	};
	return (
		<figure className="hs not-prose my-8" aria-label="Interactive: a model in the centre, wrapped by a harness, then tools and environment, then signals. Each layer adds what the agent can do.">
			<div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Layers to show">
				{LAYERS.map((l, i) => (
					<button key={l.button} type="button" className="btn py-0 text-xs" aria-pressed={i === level} onClick={() => setLevel(i)}>
						{l.button}
					</button>
				))}
			</div>
			{ring(LAYERS.length - 1)}
			<figcaption className="mt-3 font-ui text-sm" aria-live="polite">
				{LAYERS[level].can}
			</figcaption>
		</figure>
	);
}
