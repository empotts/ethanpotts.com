import { createFileRoute } from "@tanstack/react-router";
import { abs, jsonLd, PERSON_ID, seo, WEBSITE_ID } from "@/lib/seo";

const description = "Posts by Ethan Potts on AI agents, MCP, building small apps on Cloudflare, and professional cycling.";

// The desktop lives in the root layout; this route opens the Writing window.
export const Route = createFileRoute("/blog/")({
	head: () => ({
		...seo({ title: "Writing", description, path: "/blog" }),
		scripts: [jsonLd({ "@type": "Blog", "@id": `${abs("/blog")}#blog`, url: abs("/blog"), name: "Ethan Potts · Writing", description, inLanguage: "en-US", isPartOf: { "@id": WEBSITE_ID }, author: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID } })],
	}),
	component: () => null,
});
