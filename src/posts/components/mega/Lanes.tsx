/** Who decides what in the S04E04 night desk: plain code, the model, or me. From the challenge log. */

const LANES = [
	{
		title: "Code decides",
		note: "Same input, same answer, every time.",
		items: ["Acknowledge every event", "Spot repeats and conflicts", "Keep each booking in order", "Refuse risky changes", "Fall back if the model is slow"],
	},
	{
		title: "The model decides",
		note: "Reading what a messy event means.",
		items: ["Work out what each event asks for", "Park anything unclear"],
	},
	{
		title: "I decide",
		note: "Calls that are mine.",
		items: ["Parked payouts", "Stopping other jobs"],
	},
];

export function Lanes(_: { alt?: string }) {
	return (
		<figure className="lanes not-prose my-8">
			<div className="lanes-grid">
				{LANES.map((l, i) => (
					<section key={l.title} className="win lanes-col" data-lane={i} aria-label={l.title}>
						<header className="titlebar flex h-7 items-center border-b-2 border-black px-1.5">
							<span className="mx-auto bg-white px-2 font-ui text-sm leading-none">{l.title}</span>
						</header>
						<p className="lanes-note">{l.note}</p>
						<ul>
							{l.items.map((t) => (
								<li key={t}>{t}</li>
							))}
						</ul>
					</section>
				))}
			</div>
			<figcaption className="mt-2 font-ui text-xs">The S04E04 night desk, sorted by who makes each call.</figcaption>
		</figure>
	);
}
