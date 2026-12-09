import { createFileRoute, notFound } from "@tanstack/react-router";
import { getApp, hasWindow } from "@/apps/index";
import { abs, jsonLd, PERSON_ID, seo, WEBSITE_ID } from "@/lib/seo";

// The desktop lives in the root layout; this route opens one app's window, so any app can be linked.
export const Route = createFileRoute("/apps/$id")({
	loader: ({ params }) => {
		const app = getApp(params.id);
		if (!app || !hasWindow(app)) throw notFound();
		return { title: app.title, description: app.description, game: app.place === "games" };
	},
	head: ({ loaderData, params }) => {
		const path = `/apps/${params.id}`;
		const meta = seo({ title: loaderData?.title ?? "App", description: loaderData?.description, path });
		if (!loaderData) return meta;
		return {
			...meta,
			scripts: [
				jsonLd({
					"@type": loaderData.game ? ["VideoGame", "WebApplication"] : "WebApplication",
					name: loaderData.title,
					description: loaderData.description,
					url: abs(path),
					applicationCategory: loaderData.game ? "GameApplication" : "WebApplication",
					operatingSystem: "Web browser",
					offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
					author: { "@id": PERSON_ID },
					isPartOf: { "@id": WEBSITE_ID },
				}),
			],
		};
	},
	component: () => null,
});
