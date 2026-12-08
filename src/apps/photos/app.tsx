import { useEffect, useState } from "react";
import { useAppFrame, Window } from "@/components/Window";
import { gallery, photoUrl } from "@/data/profile";
import { defineApp } from "../define";

const count = gallery.shown;

/** `n` different photos from the album, in random order. */
function pick(n: number) {
	const all = [...gallery.photos];
	for (let i = all.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[all[i], all[j]] = [all[j], all[i]];
	}
	return all.slice(0, n);
}

function Photos() {
	const [index, setIndex] = useState<number | null>(null);
	// Picked after mount, so the server render and hydration agree; each open gets a new set.
	const [photos, setPhotos] = useState<string[]>([]);
	useEffect(() => setPhotos(pick(count)), []);
	const active = useAppFrame()?.active ?? true;

	// Arrow keys flip through the open photo; Escape goes back to the grid.
	useEffect(() => {
		if (index === null || !active) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "ArrowRight") setIndex((i) => ((i ?? 0) + 1) % count);
			else if (e.key === "ArrowLeft") setIndex((i) => ((i ?? 0) + count - 1) % count);
			else if (e.key === "Escape") setIndex(null);
			else return;
			e.preventDefault();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [index, active]);

	const footer = (
		<div className="flex items-center justify-between gap-3 px-3 py-1 text-xs">
			{index === null ? (
				<span>{gallery.title} · {count} photos</span>
			) : (
				<span className="flex items-center gap-2">
					<button type="button" className="btn" onClick={() => setIndex(null)}>All</button>
					<button type="button" className="btn" aria-label="Previous photo" onClick={() => setIndex((index + count - 1) % count)}>‹</button>
					<button type="button" className="btn" aria-label="Next photo" onClick={() => setIndex((index + 1) % count)}>›</button>
					<span className="tabular-nums">{index + 1} / {count}</span>
				</span>
			)}
			<a href={gallery.album} target="_blank" rel="noreferrer" className="underline underline-offset-2">All {gallery.albumCount} photos</a>
		</div>
	);

	return (
		<Window footer={footer}>
			{index === null ? (
				<div className="columns-2 gap-2 p-2 min-[521px]:columns-3">
					{photos.map((path, i) => (
						<button key={path} type="button" onClick={() => setIndex(i)} className="mb-2 block w-full break-inside-avoid border-2 border-black" aria-label={`Open photo ${i + 1}`}>
							<img src={photoUrl(path, "M")} srcSet={`${photoUrl(path, "M")} 600w, ${photoUrl(path, "L")} 800w`} sizes="200px" alt="" loading="lazy" decoding="async" className="block w-full" />
						</button>
					))}
				</div>
			) : photos[index] ? (
				<div className="flex h-full items-center justify-center bg-black p-2">
					<img
						key={index}
						src={photoUrl(photos[index], "XL")}
						alt={`Photo ${index + 1} of ${count}, ${gallery.title}`}
						className="block max-h-full max-w-full object-contain"
					/>
				</div>
			) : null}
		</Window>
	);
}

export default defineApp({
	id: "photos",
	title: "Photos",
	icon: "photos",
	place: "main",
	order: 4.5,
	description: "Marching arts and sports photography by Ethan Potts, from PottsShotts Photography.",
	route: "/photos",
	window: { x: 420, y: 60, width: 640, height: 520 },
	info: () => [["Kind", "Album"], ["Items", `${count} photos`], ["From", "pottsshotts.com"]],
	component: Photos,
});
