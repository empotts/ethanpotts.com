import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

// The desktop lives in the root layout; this route opens its window.
export const Route = createFileRoute("/now")({
	head: () => seo({ title: "Now", description: "What Ethan Potts is building, learning and photographing lately.", path: "/now" }),
	component: () => null,
});
