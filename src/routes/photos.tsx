import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

// The desktop lives in the root layout; this route opens its window.
export const Route = createFileRoute("/photos")({
	head: () => seo({ title: "Photos", description: "Marching arts and sports photography by Ethan Potts, from PottsShotts Photography.", path: "/photos" }),
	component: () => null,
});
