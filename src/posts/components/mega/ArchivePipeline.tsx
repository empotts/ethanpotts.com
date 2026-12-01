/**
 * The course archive: what runs each morning, in order, and the rule that
 * keeps each step from doing damage. Facts come from the archive's README.
 */

const STEPS = [
	{ who: "T3 schedule", title: "Morning check", does: "09:00 Central, opens the signed-in Lessons index.", guard: "A login page is a failed run, never proof there are no lessons." },
	{ who: "browser", title: "Markdown capture", does: "Fetches each lesson.md and transcript.md from the site's own download links, in chunks.", guard: "No cookies or credentials copied out of the browser." },
	{ who: "archive.py", title: "Save versions", does: "Checks the capture is complete, writes it atomically, keeps every distinct version with a SHA-256.", guard: "Locks against overlapping runs. A failed capture leaves the old file alone." },
	{ who: "offline.py", title: "Offline diagrams", does: "Turns the course's figures into HTML that opens with no server, fonts embedded.", guard: "Skips unchanged bytes by hash. 20 MB and 15 minute caps. Gaps get reported." },
	{ who: "sync-github", title: "Example repos", does: "Mirrors linked repos as verified Git bundles and snapshots.", guard: "Never runs the downloaded code." },
	{ who: "reading_list.py", title: "Reading checklist", does: "Pulls the external links into one deduplicated list.", guard: "Keeps the boxes I've already checked." },
	{ who: "publish.py", title: "Private push", does: "Uploads the archive files to a private repo.", guard: "Checks the destination is private first." },
	{ who: "me, later", title: "Kindle", does: "Lessons and readings became EPUBs, sent to my Kindle to read away from a screen.", guard: "" },
];

export function ArchivePipeline(_: { alt?: string }) {
	return (
		<figure className="ap not-prose my-8">
			<ol className="ap-list !list-none !p-0">
				{STEPS.map((s, i) => (
					<li key={s.title} className="ap-step win">
						<p className="ap-head">
							<span className="ap-num">{i + 1}</span>
							<span className="ap-title">{s.title}</span>
							<span className="ap-who">{s.who}</span>
						</p>
						<p className="ap-does">{s.does}</p>
						{s.guard && <p className="ap-guard">{s.guard}</p>}
					</li>
				))}
			</ol>
			<figcaption className="mt-2 font-ui text-xs">Each step does one job. The line under it is the rule that keeps it from making things worse.</figcaption>
		</figure>
	);
}
