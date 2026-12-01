import { useReveal } from "./useReveal";

/** How a MEGA challenge runs: the course sets the task, I set up the agent, the agent works, the course checks. */

const STEPS = [
	{ who: "Course", text: "Hands over the task and its files" },
	{ who: "Me", text: "Give the agent access, tools and instructions" },
	{ who: "Agent", text: "Does the work, asking me only for my calls" },
	{ who: "Course", text: "Checks the result" },
];

export function ChallengeLoop(_: { alt?: string }) {
	const ref = useReveal<HTMLElement>();
	return (
		<figure ref={ref} className="cl not-prose my-8">
			<div className="cl-row" role="list">
				{STEPS.map((s, i) => (
					<div key={i} className="cl-item" role="listitem" style={{ "--i": i } as React.CSSProperties}>
						{i > 0 && (
							<span className="cl-arrow" aria-hidden>
								<span className="cl-arrow-down">↓</span>
								<span className="cl-arrow-right">→</span>
							</span>
						)}
						<div className="cl-step win" data-who={s.who}>
							<span className="cl-who">{s.who}</span>
							<span className="cl-text">{s.text}</span>
						</div>
					</div>
				))}
			</div>
			<div className="cl-ends font-ui text-xs">
				<span className="cl-retry">↺ Not right: a hint, and the agent tries again</span>
				<span className="cl-pass">✓ Right: a debrief on what happened</span>
			</div>
		</figure>
	);
}
