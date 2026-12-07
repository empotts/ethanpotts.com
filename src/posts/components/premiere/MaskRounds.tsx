import { useState } from "react";

/**
 * One round of fixing a multi-mask shot, as the agent ran it. Step through
 * it; flip on "tracking times out" to see the branch it took instead of
 * retrying. Each finished round starts the next from my next screenshot.
 */

type Step = { who: "Me" | "Agent"; name: string; text: string; warn?: boolean };

const BASE: Step[] = [
	{ who: "Me", name: "Screenshot", text: "I send a frame of what still looks wrong." },
	{ who: "Agent", name: "Locate", text: "Pulls frames from the export and reads each mask's parameters to find the leaking layer." },
	{ who: "Agent", name: "Isolate", text: "Hides the background plate and checks the masked layers alone, on a layers-only proxy stepped through with ffmpeg." },
	{ who: "Agent", name: "Fix one layer", text: "Adds a subtract mask to a single copy and measures the stray pixels before and after." },
	{ who: "Agent", name: "Carry it over", text: "Only once that copy is clean does it track the fix across the other layers." },
	{ who: "Agent", name: "Save and re-export", text: "Saves the project and exports again." },
	{ who: "Agent", name: "Check changed frames", text: "Looks only at the frames the fix touched, so nothing that was right gets worse." },
];

const TIMEOUT: Step[] = [
	{ who: "Agent", name: "Timed out", text: "The tracking call doesn't come back in time. It may still be running in Premiere.", warn: true },
	{ who: "Agent", name: "Re-read, don't retry", text: "Re-reads the project first, since the call might still land. Retrying blind could apply the tracking twice." },
];

export function MaskRounds(_: { alt?: string }) {
	const [timeout, setTimeoutOn] = useState(false);
	const [i, setI] = useState(0);
	const [round, setRound] = useState(1);
	const steps = timeout ? [...BASE.slice(0, 5), ...TIMEOUT, ...BASE.slice(5)] : BASE;
	const last = i === steps.length - 1;

	const next = () => {
		if (last) {
			setRound((r) => r + 1);
			setI(0);
		} else setI(i + 1);
	};

	return (
		<figure className="mr not-prose my-8">
			<div className="mr-head font-ui text-xs">
				<span className="mr-round">Round {round}</span>
				<label className="mr-toggle">
					<input
						type="checkbox"
						checked={timeout}
						onChange={(e) => {
							setTimeoutOn(e.target.checked);
							setI(0);
						}}
					/>{" "}
					Tracking call times out
				</label>
			</div>
			<ol className="mr-list !list-none">
				{steps.map((s, j) => (
					<li key={s.name} className="mr-step" data-who={s.who} data-state={j < i ? "done" : j === i ? "now" : "next"} data-warn={s.warn || undefined}>
						<button type="button" onClick={() => setI(j)} aria-current={j === i ? "step" : undefined}>
							<span className="mr-who">{s.who}</span>
							<strong>{s.name}</strong>
							{j === i && <span className="mr-text">{s.text}</span>}
						</button>
					</li>
				))}
			</ol>
			<figcaption className="flex flex-wrap items-center gap-2 font-ui text-xs">
				<button type="button" className="btn py-0 text-xs" onClick={next}>
					{last ? "Next round" : "Next step"}
				</button>
				<span className="ml-auto">One round of fixing the shot. The next screenshot starts the next round.</span>
			</figcaption>
		</figure>
	);
}
