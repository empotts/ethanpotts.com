import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

// The desktop lives in the root layout; this route opens its window.
export const Route = createFileRoute("/uses")({
	head: () => seo({ title: "Uses", description: "The camera gear, software and computers Ethan Potts uses.", path: "/uses" }),
	component: () => null,
});
