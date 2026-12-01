/** Who decides what in the S04E04 night desk: plain code, the model, or me. From the challenge log. */

const LANES = [
	{
		title: "Code decides",
		note: "Same input, same answer, every time.",
		items: [
			"Acknowledge each delivery the moment it arrives",
			"Name each event by its ID plus a hash of its content",
			"A repeat delivery keeps its first result and never wakes the model",
			"Same ID, different content: post a conflict",
			"Handle one booking's events in order, different bookings in parallel",
			"Refuse a change the event doesn't name, or any change asked for in a guest message",
			"After 75 seconds, fall back to a plain-code result",
		],
	},
	{
		title: "The model decides",
		note: "Reading what a messy event actually means.",
		items: ["Read each booking event and turn it into a result", "Follow the park and conflict rules in its role file", "Park what it can't settle for the owner"],
	},
	{
		title: "I decide",
		note: "Calls that are mine, made on my own channel.",
		items: ["Parked payouts: as booked, add the night, or take the new amount", "Whether to stop other jobs on the shared board"],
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
			<figcaption className="mt-2 font-ui text-xs">The night desk from S04E04, sorted by who makes each call. Most of the list is code.</figcaption>
		</figure>
	);
}
