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
		can: "Text in, text out. It writes one token at a time and can't take one back. It draws on its training and can't look anything up to check its answer.",
	},
	{
		button: "+ Harness",
		label: "Harness",
		parts: "loop · context · permissions",
		can: "A loop around the model. It tracks the conversation, manages how much the model sees, and controls which actions are allowed.",
	},
	{
		button: "+ Tools",
		label: "Tools and environment",
		parts: "files · shell · browser · APIs · sandbox",
		can: "The agent can look up information, edit files and run the code it writes.",
	},
	{
		button: "+ Signals",
		label: "Signals",
		parts: "tests · checks · logs · evals · a person",
		can: "Checks show whether the work turned out as expected. A person can step in for decisions that need their judgment.",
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
