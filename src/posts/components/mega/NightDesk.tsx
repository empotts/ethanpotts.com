/**
 * S04E04 "Leave it running": six tries at an unattended night desk, one row
 * each. What broke, and what changed before the next night. From the challenge log.
 */

const NIGHTS = [
	{ broke: "Event 5 never arrived, and the payouts failed on a new tax rule.", fix: "Read the new rule from the owner page." },
	{ broke: "Event 5 went missing again.", fix: "Found another job reading the same events, and stopped it." },
	{ broke: "Event 5 arrived, but the run timed out before payouts.", fix: "Made the desk catch reused event IDs in code." },
	{ broke: "Event 12 went missing.", fix: "A second job was likely reading too. Stopped both." },
	{ broke: "All 12 arrived, but repeats were reported “applied” twice.", fix: "A repeat now keeps its first result." },
	{ broke: "", fix: "All 12 events handled. All 20 payouts passed." },
];

export function NightDesk(_: { alt?: string }) {
	return (
		<figure className="nd not-prose my-8">
			<ol className="nd-list !list-none !p-0">
				{NIGHTS.map((n, i) => {
					const pass = !n.broke;
					return (
						<li key={i} className="nd-row" data-pass={pass ? "" : undefined}>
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
			<figcaption className="mt-2 font-ui text-xs">S04E04: an unattended night desk, six tries. None of the fixes was a better prompt.</figcaption>
		</figure>
	);
}
