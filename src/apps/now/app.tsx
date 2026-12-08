import { Link } from "@tanstack/react-router";
import { useDesktopData } from "@/components/desktop/data";
import { Window } from "@/components/Window";
import { now } from "@/data/profile";
import { formatDay } from "@/lib/dates";
import { defineApp } from "../define";

function Now() {
	const latest = useDesktopData().posts[0];
	return (
		<Window>
			<div className="p-5 text-sm">
				{now.items.map((c) => (
					<div key={c.label} className="flex gap-3 py-0.5">
						<span className="w-32 shrink-0">{c.label}</span>
						<span>{c.value}</span>
					</div>
				))}
				{latest && (
					<div className="flex gap-3 py-0.5">
						<span className="w-32 shrink-0">Latest post</span>
						<Link to="/blog/$slug" params={{ slug: latest.slug }} className="underline underline-offset-2">
							{latest.data.title}
						</Link>
					</div>
				)}
				<p className="mt-4 border-t border-dashed border-black pt-2 font-ui text-xs">Updated {formatDay(now.updated)}</p>
			</div>
		</Window>
	);
}

export default defineApp({
	id: "now",
	title: "Now",
	icon: "note",
	place: "main",
	order: 1.5,
	description: "What Ethan Potts is building, learning and photographing lately.",
	route: "/now",
	window: { x: 580, y: 300, width: 400 },
	info: () => [["Kind", "Note"], ["Updated", formatDay(now.updated)]],
	component: Now,
});
