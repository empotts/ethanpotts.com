import { createFileRoute } from "@tanstack/react-router";
import { jsonLd, PERSON_ID, SITE_URL, seo, WEBSITE_ID } from "@/lib/seo";

// The desktop lives in the root layout; this route opens its window.
export const Route = createFileRoute("/")({
	head: () => ({
		...seo({ path: "/" }),
		scripts: [
			jsonLd({
				"@type": "ProfilePage",
				"@id": `${SITE_URL}/#profile`,
				url: `${SITE_URL}/`,
				name: "Ethan Potts · Software engineer",
				isPartOf: { "@id": WEBSITE_ID },
				mainEntity: { "@id": PERSON_ID },
			}),
		],
	}),
	component: () => null,
});
