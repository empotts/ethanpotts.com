import { useReveal } from "./useReveal";

/**
 * S04E04 "Leave it running": how the night desk was wired, from the course's
 * booking updates through code, the model and back, to the morning payouts.
 * From the challenge log.
 */

const STEPS = [
	{ who: "Course", name: "Booking updates", text: "Arrive through the night, some of them repeats." },
	{ who: "Code", name: "Poller", text: "A background service, outside any chat. Confirms each update, spots repeats and keeps each booking in order." },
	{ who: "Model", name: "Night-desk role", text: "Reads the update and works out what it asks for. Unclear requests get set aside.", aside: "Over 75 seconds? Plain code answers instead." },
	{ who: "Code", name: "Change check", text: "Refuses any change the update didn't ask for, and any change from a guest message." },
	{ who: "Course", name: "Result", text: "Every update gets an answer within two minutes." },
	{ who: "Code", name: "Payout batch", text: "In the morning, pays out the booked nights minus refunds, and flags bookings with updates set aside." },
	{ who: "Me", name: "Owner decisions", text: "I make the call on the flagged payouts." },
];

export function DeskWiring(_: { alt?: string }) {
	const ref = useReveal<HTMLElement>();
	return (
		<figure ref={ref} className="dw not-prose my-8">
			<ol className="dw-list !list-none">
				{STEPS.map((s, i) => (
					<li key={s.name} className="dw-step" data-who={s.who} style={{ "--i": i } as React.CSSProperties}>
						<span className="dw-who">{s.who}</span>
						<span className="dw-body">
							<strong>{s.name}</strong> {s.text}
							{s.aside && <span className="dw-aside">↳ {s.aside}</span>}
						</span>
					</li>
				))}
			</ol>
			<figcaption className="mt-2 font-ui text-xs">How the S04E04 night desk was wired, from each booking update to the morning payouts.</figcaption>
		</figure>
	);
}
