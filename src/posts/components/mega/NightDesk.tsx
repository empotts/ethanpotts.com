/**
 * S04E04 "Leave it running": six tries at an unattended night desk, one row
 * each. What broke, and what changed before the next night. From the challenge log.
 */

import { useReveal } from "./useReveal";

const NIGHTS = [
	{ broke: "Update 5 never arrived, and payouts failed because of a new tax rule.", fix: "Read the new rule from the owner page." },
	{ broke: "Update 5 went missing again.", fix: "Stopped another job that was reading the same updates." },
	{ broke: "Update 5 arrived, but the run timed out before payouts.", fix: "Added a code check for a reused update ID with new content." },
	{ broke: "Update 12 went missing.", fix: "A second job was probably reading the updates too. Stopped both." },
	{ broke: "All 12 updates arrived, but the job reported applying repeats twice.", fix: "Return the original result when an update repeats." },
	{ broke: "", fix: "All 12 updates handled. All 20 payouts passed." },
];

export function NightDesk(_: { alt?: string }) {
	const ref = useReveal<HTMLElement>();
	return (
		<figure ref={ref} className="nd not-prose my-8">
			<ol className="nd-list !list-none !p-0">
				{NIGHTS.map((n, i) => {
					const pass = !n.broke;
					return (
						<li key={i} className="nd-row" data-pass={pass ? "" : undefined} style={{ "--i": i } as React.CSSProperties}>
							<span className="nd-badge" aria-label={pass ? "passed" : "failed"}>
								{pass ? "✓" : "×"}
							</span>
							<span className="nd-night">Night {i + 1}</span>
							<span className="nd-body">
								{n.broke && <span className="nd-broke">{n.broke}</span>}
								<span className="nd-fix">{n.fix}</span>
							</span>
						</li>
					);
				})}
			</ol>
			<figcaption className="mt-2 font-ui text-xs">Six attempts at the unattended S04E04 job. The fixes changed what the job read and how it handled updates.</figcaption>
		</figure>
	);
}
