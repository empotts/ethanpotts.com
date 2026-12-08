import { env } from "@/env";

/** Which view a request got. Static assets never reach the Worker, so they're not counted here. */
export type TrafficKind = "html" | "markdown" | "terminal" | "llms" | "sitemap" | "feed";

const BOTS: [RegExp, string][] = [
	[/ClaudeBot|Claude-User|Claude-SearchBot|anthropic/i, "claude"],
	[/GPTBot|ChatGPT|OAI-SearchBot/i, "openai"],
	[/PerplexityBot|Perplexity-User/i, "perplexity"],
	[/Google-Extended|Googlebot|GoogleOther/i, "google"],
	[/bingbot/i, "bing"],
	[/Applebot/i, "apple"],
	[/Bytespider/i, "bytedance"],
	[/meta-externalagent|facebookexternalhit/i, "meta"],
	[/curl\//i, "curl"],
	[/Wget\//i, "wget"],
	[/HTTPie\//i, "httpie"],
	[/bot|crawl|spider|slurp|fetch|python-requests|node-fetch|axios|Go-http-client/i, "other-bot"],
];

/** Coarse client label: a named crawler/agent, a CLI tool, or "browser". */
export function clientType(userAgent: string) {
	if (!userAgent) return "unknown";
	for (const [pattern, name] of BOTS) if (pattern.test(userAgent)) return name;
	return "browser";
}

/**
 * Record one page view in Analytics Engine. Never throws: analytics must not break a page.
 * blobs: kind, path, client, country, referrer host, user agent · doubles: status · index: kind
 */
export function recordTraffic(request: Request, kind: TrafficKind, status: number) {
	try {
		const url = new URL(request.url);
		const userAgent = request.headers.get("user-agent") ?? "";
		let referrer = "";
		try {
			const ref = request.headers.get("referer");
			if (ref) referrer = new URL(ref).hostname;
		} catch {}
		const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? "";
		env.TRAFFIC?.writeDataPoint({
			indexes: [kind],
			blobs: [kind, url.pathname, clientType(userAgent), country, referrer, userAgent.slice(0, 256)],
			doubles: [status],
		});
	} catch {}
}
