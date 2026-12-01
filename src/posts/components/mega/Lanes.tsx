import { useReveal } from "./useReveal";

/** Who decides what in the S04E04 night desk: plain code, the model, or me. From the challenge log. */

const LANES = [
	{
		title: "Code decides",
		note: "Same input, same answer, every time.",
		items: ["Confirm receipt of each update", "Spot repeats and conflicts", "Handle updates in order for each booking", "Refuse risky changes", "Fall back if the model is slow"],
	},
	{
		title: "The model decides",
		note: "Interpret requests in the updates.",
		items: ["Identify the requested action", "Set unclear requests aside"],
	},
	{
		title: "I decide",
		note: "Decisions I handle myself.",
		items: ["What to do with payouts held for review", "Whether to stop other jobs"],
	},
];

export function Lanes(_: { alt?: string }) {
	const ref = useReveal<HTMLElement>();
	return (
		<figure ref={ref} className="lanes not-prose my-8">
			<div className="lanes-grid">
				{LANES.map((l, i) => (
					<section key={l.title} className="win lanes-col" data-lane={i} aria-label={l.title} style={{ "--i": i } as React.CSSProperties}>
						<header className="titlebar flex h-7 items-center border-b-2 border-black px-1.5">
							<span className="mx-auto bg-white px-2 font-ui text-sm leading-none">{l.title}</span>
						</header>
						<p className="lanes-note">{l.note}</p>
						<ul>
							{l.items.map((t, j) => (
								<li key={t} style={{ "--j": j } as React.CSSProperties}>
									{t}
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
			<figcaption className="mt-2 font-ui text-xs">Who makes each decision in the S04E04 booking and payout job.</figcaption>
		</figure>
	);
}
