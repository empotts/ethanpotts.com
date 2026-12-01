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
		in: [{ tag: "tokens", tokens: ["The", " cat", " sat", " on", " the"] }],
		out: [{ tag: "next token", tokens: [" mat"] }],
		can: "Text in, text out. It writes one token at a time and can't take one back. It draws on its training and can't look anything up to check its answer.",
	},
	{
		button: "+ Harness",
		label: "Harness",
		parts: "loop · context · permissions",
		in: [{ tag: "you", text: "Fix the failing login test" }],
		out: [
			{ tag: "tool call", text: 'read_file("login.test.ts")' },
			{ tag: "reply", text: "The test expects a 200, but login now redirects." },
		],
		can: "A loop around the model. It tracks the conversation, manages how much the model sees, and controls which actions are allowed.",
	},
	{
		button: "+ Tools",
		label: "Tools and environment",
		parts: "files · shell · browser · APIs · sandbox",
		in: [
			{ tag: "file", text: "expect(res.status).toBe(200)" },
			{ tag: "shell", text: "1 failed, 41 passed" },
		],
		out: [
			{ tag: "edit", text: "- toBe(200)\n+ toBe(302)" },
			{ tag: "run", text: "$ pnpm test" },
		],
		can: "The agent can look up information, edit files and run the code it writes.",
	},
	{
		button: "+ Signals",
		label: "Signals",
		parts: "tests · checks · logs · evals · a person",
		in: [
			{ tag: "tests", text: "✓ 42 passed" },
			{ tag: "review", text: "Looks good. Ship it." },
		],
		out: [
			{ tag: "result", text: "PR ready, with the test run attached" },
			{ tag: "question", text: "OK to change the redirect for everyone?" },
		],
		can: "Checks show whether the work turned out as expected. A person can step in for decisions that need their judgment.",
	},
];

type Sample = { tag: string; text?: string; tokens?: string[] };

/** Example traffic across the system's edge at this layer: a login test being fixed. */
function Flow({ level, side }: { level: number; side: "in" | "out" }) {
	const samples: Sample[] = LAYERS[level][side];
	return (
		<div className="hs-flow" data-side={side}>
			<p className="hs-flow-title">{side === "in" ? "In" : "Out"}</p>
			<ul className="hs-samples !list-none !p-0" key={level}>
				{samples.map((x, i) => {
					const body = (
						<>
							<span className="hs-tag">{x.tag}</span>
							{x.tokens ? (
								<span className="hs-toks">
									{x.tokens.map((t, j) => (
										<span key={j} className="hs-tok">
											{t.replace(/^ /, "␣")}
										</span>
									))}
								</span>
							) : (
								<code className="hs-text">{x.text}</code>
							)}
						</>
					);
					return (
						<li key={i} className="hs-sample" style={{ animationDelay: `${i * 0.12}s` }}>
							{body}
							{/* On the way in, a copy travels into the box while the original stays readable. */}
							{side === "in" && (
								<span className="hs-sample hs-ghost" aria-hidden style={{ animationDelay: `${i * 0.12}s` }}>
									{body}
								</span>
							)}
						</li>
					);
				})}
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
			aria-label="Interactive: starts with a model alone, tokens in and one next token out. Add a harness, then tools and environment, then signals. Each layer shows example inputs and outputs from fixing a failing login test."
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
