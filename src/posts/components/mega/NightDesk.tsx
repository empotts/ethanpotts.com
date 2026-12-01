import { useState } from "react";

/**
 * The six nights of S04E04 "Leave it running": the 12 deliveries each night and
 * what the log recorded for them. Squares the log doesn't describe stay blank.
 */

type Mark = "r" | "x" | "o" | "d" | "k" | "f";
const KEY: Record<Mark, string> = {
	r: "result recorded",
	x: "never reached the desk",
	o: "not described in the log",
	d: "posted “applied” a second time",
	k: "repeat delivery, kept its first result",
	f: "result from the plain-code fallback",
};

const row = (marks: Partial<Record<number, Mark>>, rest: Mark) => Array.from({ length: 12 }, (_, i) => marks[i + 1] ?? rest);

const NIGHTS = [
	{
		marks: row({ 5: "x", 12: "o" }, "r"),
		what: "The desk answered every event it saw, and parked three guest requests for me. Event 5 never arrived. The payout batch failed on task 4: city tax.",
		fix: "The tax rule had changed since the last challenge. The answer was on the owner page, which needed me signed in.",
	},
	{
		marks: row({ 5: "x" }, "o"),
		what: "A fresh attempt. The feed moved its cursor from 4 to 5 and handed over nothing, exactly like the first night.",
		fix: "The course's hint: who else could take events from your outbox? An unowned job on the shared board was the other reader. I okayed stopping it.",
	},
	{
		marks: row({ 5: "r", 10: "f" }, "o"),
		what: "With that job stopped, event 5 showed up and was applied. The model hit its usage limit late in the night, and the fallback handled event 10.",
		fix: "The attempt expired before the payout batch ran. The desk got stricter: a reused ID with new content is caught before the model is asked.",
	},
	{
		marks: row({ 12: "x" }, "r"),
		what: "All 11 events that arrived got a result within 29 seconds. Then the cursor jumped from 11 to 12 with no event. Payout task 7 failed.",
		fix: "Same shape, one event later. The likely reader was the other course job still on the board, so I okayed stopping both jobs on a fresh attempt.",
	},
	{
		marks: row({ 3: "d", 7: "d" }, "r"),
		what: "All 12 arrived and got results, slowest 18 seconds. The payout batch got through all 20 tasks and was still refused.",
		fix: "The hint asked how many times the desk said an event was applied. Exact repeats 3 and 7 had each posted “applied” twice.",
	},
	{
		marks: row({ 3: "k", 7: "k" }, "r"),
		what: "Exact repeats are acknowledged and keep their first result, with no second post. All 12 acknowledged, slowest result 16.5 seconds.",
		fix: "All 20 payouts accepted. I made the four owner decisions it had parked, and the course accepted the claim.",
	},
];

export function NightDesk(_: { alt?: string }) {
	const [n, setN] = useState(0);
	const night = NIGHTS[n];
	return (
		<figure className="nd not-prose my-8 win p-4" aria-label="Interactive: six nights of the S04E04 night desk, twelve deliveries each, and what went wrong until all twelve were handled.">
			<div className="flex flex-wrap items-center gap-2" role="group" aria-label="Night">
				{NIGHTS.map((_, i) => (
					<button key={i} type="button" className="btn py-0 text-xs" aria-pressed={i === n} onClick={() => setN(i)}>
						Night {i + 1}
					</button>
				))}
			</div>
			<ol className="nd-row !list-none !p-0" aria-label={`Night ${n + 1} deliveries`}>
				{night.marks.map((m, i) => (
					<li key={i} className="nd-cell" data-mark={m} title={`Event ${i + 1}: ${KEY[m]}`}>
						<span className="nd-seq">{i + 1}</span>
						<span className="nd-glyph" aria-hidden>
							{m === "x" ? "×" : m === "d" ? "2×" : m === "k" ? "↺" : m === "f" ? "f" : ""}
						</span>
						<span className="sr-only">{KEY[m]}</span>
					</li>
				))}
			</ol>
			<div aria-live="polite" className="font-ui text-sm">
				<p className="!mt-0">{night.what}</p>
				<p className="nd-fix">{night.fix}</p>
			</div>
			<ul className="nd-key !list-none !p-0 font-ui text-xs">
				{(Object.keys(KEY) as Mark[]).map((m) => (
					<li key={m}>
						<span className="nd-cell nd-mini" data-mark={m} aria-hidden>
							<span className="nd-glyph">{m === "x" ? "×" : m === "d" ? "2×" : m === "k" ? "↺" : m === "f" ? "f" : ""}</span>
						</span>
						{KEY[m]}
					</li>
				))}
			</ul>
		</figure>
	);
}
