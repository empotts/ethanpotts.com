import { useState } from "react";

/**
 * Everyday editing jobs and what covers each one: Premiere's own MCP tools,
 * a kit tool, a helper script, or (last resort) computer use. Filter by layer
 * and click a job for the details.
 */

const LAYERS = [
	{ id: "mcp", label: "Built-in MCP" },
	{ id: "kit", label: "Kit tool" },
	{ id: "script", label: "Helper script" },
	{ id: "probe", label: "Script, if the build allows" },
] as const;

type Layer = (typeof LAYERS)[number]["id"];

const JOBS: { job: string; layer: Layer; how: string }[] = [
	{ job: "Trim and ripple", layer: "mcp", how: "trimTrackItems, checked against the original timeline." },
	{ job: "Read transcripts", layer: "mcp", how: "Word-level timecodes, filler words and universalSearch." },
	{ job: "Effects and transitions", layer: "mcp", how: "Built-in tools. Read the clip's settings before changing them." },
	{ job: "Color", layer: "mcp", how: "Built-in tools, across a clip or a whole sequence." },
	{ job: "Object masks", layer: "mcp", how: "Built-in. Ellipse and pen masks are not." },
	{ job: "Export", layer: "mcp", how: "Built-in. Poll the job with getProgress." },
	{ job: "Save", layer: "kit", how: "kit_saveProject. The MCP has no save." },
	{ job: "Move the playhead", layer: "kit", how: "kit_setPlayhead. The MCP can only read it." },
	{ job: "Clip markers", layer: "kit", how: "kit_addClipMarkers. The built-in tool only writes sequence markers." },
	{ job: "Undo a bad batch", layer: "script", how: "premiere_key.sh sends the undo keystroke." },
	{ job: "Captions", layer: "script", how: "transcript_to_srt.py turns word timings into an SRT." },
	{ job: "Cut fillers and pauses", layer: "script", how: "cut_list.py writes one razor-plus-ripple-delete script. Dry run unless --apply." },
	{ job: "Speed changes", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
	{ job: "Nesting", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
	{ job: "Keyframes", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
	{ job: "Ellipse and pen masks", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
	{ job: "MOGRTs", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
	{ job: "Essential Sound", layer: "probe", how: "kit_runUxpScript if kit_probeApi finds the API. Otherwise suggest computer use." },
];

export function GapMap(_: { alt?: string }) {
	const [on, setOn] = useState<Set<Layer>>(new Set(LAYERS.map((l) => l.id)));
	const [pick, setPick] = useState(JOBS[6].job);
	const toggle = (id: Layer) => {
		const next = new Set(on);
		next.has(id) ? next.delete(id) : next.add(id);
		setOn(next);
	};
	const picked = JOBS.find((j) => j.job === pick);

	return (
		<figure className="gm not-prose my-8">
			<div className="gm-filters">
				{LAYERS.map((l) => (
					<button key={l.id} type="button" className="btn gm-filter py-0 text-xs" data-layer={l.id} aria-pressed={on.has(l.id)} onClick={() => toggle(l.id)}>
						<span className="gm-swatch" aria-hidden />
						{l.label}
					</button>
				))}
			</div>
			<div className="gm-grid">
				{JOBS.map((j) => (
					<button
						key={j.job}
						type="button"
						className="gm-job"
						data-layer={j.layer}
						data-dim={!on.has(j.layer) || undefined}
						aria-pressed={j.job === pick}
						onClick={() => setPick(j.job)}
					>
						{j.job}
					</button>
				))}
			</div>
			<p className="gm-detail" aria-live="polite">
				{picked && (
					<>
						<strong>{picked.job}:</strong> {picked.how}
					</>
				)}
			</p>
			<figcaption className="font-ui text-xs">What covers each editing job. Click a job; toggle layers to see what each one adds.</figcaption>
		</figure>
	);
}
