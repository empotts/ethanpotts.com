import { createFileRoute } from "@tanstack/react-router";
import { publicProjects } from "@/data/profile";
import { abs, jsonLd, PERSON_ID, seo, WEBSITE_ID } from "@/lib/seo";

const description = "Small apps, games and tools by Ethan Potts: multiplayer card games, crossword puzzles, a marching drill simulator and more.";

const kinds: Record<string, string> = { game: "VideoGame", app: "WebApplication", data: "WebApplication", library: "SoftwareSourceCode", starter: "SoftwareSourceCode" };

// The desktop lives in the root layout; this route opens its window.
export const Route = createFileRoute("/projects")({
	head: () => ({
		...seo({ title: "Projects", description, path: "/projects" }),
		scripts: [
			jsonLd({
				"@type": "CollectionPage",
				url: abs("/projects"),
				name: "Projects",
				description,
				isPartOf: { "@id": WEBSITE_ID },
				author: { "@id": PERSON_ID },
				mainEntity: {
					"@type": "ItemList",
					itemListElement: publicProjects.map((p, i) => ({
						"@type": "ListItem",
						position: i + 1,
						item: {
							"@type": kinds[p.kind] ?? "CreativeWork",
							name: p.name,
							description: p.description,
							url: p.href ? abs(p.href) : p.repo,
							...(p.repo ? { codeRepository: p.repo } : {}),
							...(p.kind === "game" || p.kind === "app" || p.kind === "data" ? { applicationCategory: p.kind === "game" ? "GameApplication" : "WebApplication", operatingSystem: "Web" } : {}),
							keywords: p.stack.join(", "),
							dateCreated: p.year,
							author: { "@id": PERSON_ID },
						},
					})),
				},
			}),
		],
	}),
	component: () => null,
});
