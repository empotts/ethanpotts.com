import { Window } from "@/components/Window";
import { uses } from "@/data/profile";
import { defineApp } from "../define";

function Uses() {
	return (
		<Window>
			<div className="space-y-4 p-5 text-sm">
				{uses.map((g) => (
					<section key={g.group}>
						<h3 className="mb-1 border-b border-black font-ui">{g.group}</h3>
						<ul>
							{g.items.map(([name, note]) => (
								<li key={name} className="flex gap-3 py-0.5">
									<span className="flex-1">{name}</span>
									{note && <span className="text-right text-xs">{note}</span>}
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</Window>
	);
}

export default defineApp({
	id: "uses",
	title: "Uses",
	icon: "wrench",
	place: "extras",
	order: 1,
	description: "The camera gear, software and computers Ethan Potts uses.",
	route: "/uses",
	window: { x: 560, y: 120, width: 420 },
	info: () => [["Kind", "List"], ["Items", String(uses.reduce((n, g) => n + g.items.length, 0))]],
	component: Uses,
});
