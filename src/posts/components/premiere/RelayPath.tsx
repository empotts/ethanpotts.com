import { useEffect, useState } from "react";
import { reducedMotion } from "@/components/motion";

/**
 * One MCP call through premiere-mcp-kit, hop by hop. Pick a scenario, then
 * step or play it. The last two nodes sit inside Premiere, where the token is.
 */

const NODES = [
	{ name: "Your agent", sub: "any MCP client" },
	{ name: "premiere_mcp.py", sub: "stdio MCP server" },
	{ name: "Queue folder", sub: "request and reply files" },
	{ name: "Relay", sub: "runs in the Test Host" },
	{ name: "Premiere MCP", sub: "the Assistant's server" },
];

type Step = { at: number; dir: "in" | "out" | "stay"; text: string; warn?: boolean };

const SCENARIOS: Record<string, { label: string; steps: Step[] }> = {
	call: {
		label: "Normal call",
		steps: [
			{ at: 0, dir: "in", text: "The agent calls a tool over stdio, like any local MCP server." },
			{ at: 1, dir: "in", text: "The bridge writes the JSON-RPC request into the queue folder." },
			{ at: 2, dir: "in", text: "The request waits as a file. No token anywhere on disk." },
			{ at: 3, dir: "in", text: "The relay picks it up and reads the bearer token from Premiere's preferences, in memory." },
			{ at: 4, dir: "stay", text: "Premiere's MCP server runs the tool, the same way it would for the Assistant." },
			{ at: 3, dir: "out", text: "The relay writes the response back as a reply file." },
			{ at: 1, dir: "out", text: "The bridge sees the reply and answers on stdio." },
			{ at: 0, dir: "out", text: "The agent gets a normal tool result." },
		],
	},
	restart: {
		label: "Relay restarts",
		steps: [
			{ at: 3, dir: "stay", text: "The relay is relaunched in the Test Host. Its old MCP session is gone.", warn: true },
			{ at: 1, dir: "in", text: "The bridge sets up a new session on its own, sending initialize again through the queue." },
			{ at: 4, dir: "stay", text: "Premiere hands out a fresh session." },
			{ at: 0, dir: "stay", text: "The agent never sees it. Its next call just works." },
		],
	},
	timeout: {
		label: "Call times out",
		steps: [
			{ at: 0, dir: "in", text: "The agent asks for a long edit, like tracking a mask." },
			{ at: 4, dir: "stay", text: "Premiere is still working when the bridge's timeout runs out." },
			{ at: 0, dir: "out", text: "The agent gets a timeout, not a result.", warn: true },
			{ at: 4, dir: "stay", text: "Inside Premiere the edit may still finish." },
			{ at: 0, dir: "in", text: "So the agent re-reads the project before deciding to retry. No double edits." },
		],
	},
};

export function RelayPath(_: { alt?: string }) {
	const [key, setKey] = useState("call");
	const [i, setI] = useState(0);
	const [playing, setPlaying] = useState(false);
	const steps = SCENARIOS[key].steps;
	const step = steps[i];

	useEffect(() => {
		if (!playing) return;
		if (i >= steps.length - 1) {
			setPlaying(false);
			return;
		}
		const t = window.setTimeout(() => setI((n) => n + 1), reducedMotion() ? 2600 : 1700);
		return () => clearTimeout(t);
	}, [playing, i, steps.length]);

	const pick = (k: string) => {
		setKey(k);
		setI(0);
		setPlaying(false);
	};

	const node = (n: (typeof NODES)[number], j: number) => (
		<div key={n.name} className="rp-node" data-on={j === step.at || undefined} data-warn={(j === step.at && step.warn) || undefined}>
			<strong>{n.name}</strong>
			<span>{n.sub}</span>
			{j === step.at && (
				<em className="rp-dir" aria-hidden>
					{step.dir === "in" ? "request →" : step.dir === "out" ? "← reply" : "working"}
				</em>
			)}
		</div>
	);

	return (
		<figure className="rp not-prose my-8">
			<div className="rp-tabs" role="tablist" aria-label="Scenario">
				{Object.entries(SCENARIOS).map(([k, s]) => (
					<button key={k} type="button" role="tab" aria-selected={k === key} className="btn py-0 text-xs" onClick={() => pick(k)}>
						{s.label}
					</button>
				))}
			</div>
			<div className="rp-track">
				{NODES.slice(0, 3).map((n, j) => node(n, j))}
				<div className="rp-inside">
					<span className="rp-inside-label">Inside Premiere · the token stays here</span>
					{NODES.slice(3).map((n, j) => node(n, j + 3))}
				</div>
			</div>
			<p className="rp-text" aria-live="polite">
				<span className="rp-count">
					{i + 1}/{steps.length}
				</span>{" "}
				{step.text}
			</p>
			<figcaption className="flex flex-wrap items-center gap-2 font-ui text-xs">
				<button type="button" className="btn py-0 text-xs" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}>
					Back
				</button>
				<button type="button" className="btn py-0 text-xs" onClick={() => setI((n) => Math.min(steps.length - 1, n + 1))} disabled={i === steps.length - 1}>
					Next
				</button>
				<button
					type="button"
					className="btn py-0 text-xs"
					onClick={() => {
						if (i === steps.length - 1) setI(0);
						setPlaying(!playing);
					}}
				>
					{playing ? "Pause" : "Play"}
				</button>
				<span className="ml-auto">One MCP call through the bridge</span>
			</figcaption>
		</figure>
	);
}
