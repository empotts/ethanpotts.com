/**
 * Single source of truth for site content. Every design reads from here.
 *
 * Career and education come from Ethan's LinkedIn (linkedin.com/in/ethanmpotts).
 */

export const profile = {
	name: "Ethan Potts",
	first: "Ethan",
	last: "Potts",
	initials: "EP",
	pronouns: "He/Him",
	role: "Software Engineer",
	team: "Revenue Recovery",
	company: "SPS Commerce",
	headline: "Software Engineer | Revenue Recovery @ SPS Commerce",
	location: "Rogers, Arkansas",
	timezone: "America/Chicago",
	email: "ethanmpotts@gmail.com",
	github: "https://github.com/empotts",
	githubHandle: "empotts",
	linkedin: "https://www.linkedin.com/in/ethanmpotts",
	/** One sentence. Used under the name. */
	intro: "Software engineer at SPS Commerce. I build tools that help suppliers get paid.",
	tagline: "Software engineer at SPS Commerce. I build tools that help suppliers get paid.",
	shortBio: [
		"I work on revenue recovery at SPS Commerce: retailer data in, disputes out, money back to suppliers.",
		"Before software I studied biomedical engineering. On weekends I photograph marching bands and build my own apps and games. I recently earned the MEGA Developer certificate for building with AI agents.",
	],
} as const;

export type Experience = {
	org: string;
	role: string;
	start: string;
	end: string;
	place: string;
	blurb: string;
	bullets: string[];
	tags: string[];
};

export const experience: Experience[] = [
	{
		org: "SPS Commerce",
		role: "Software Engineer",
		start: "Mar 2026",
		end: "Now",
		place: "Rogers, AR",
		blurb: "Revenue recovery for multiple retailers.",
		bullets: [
			"Built a shared AI workflow on Amazon Bedrock that reads retailer dispute responses and routes the ones it can't match to a person.",
			"Built an end-to-end test suite that covers 32 production contracts across the web app, worker, queue processor and gateway.",
			"Build retailer integrations and automated workflows with TypeScript, Temporal, PostgreSQL, RabbitMQ and AWS.",
			"Made submissions safer with idempotency checks, OpenTelemetry tracing and mutation testing.",
		],
		tags: ["TypeScript", "Temporal", "AWS"],
	},
	{
		org: "SupplyPike / SPS Commerce",
		role: "Associate Software Engineer",
		start: "Dec 2024",
		end: "Mar 2026",
		place: "Rogers, AR",
		blurb: "Helped build Navigator, the multi-retailer app.",
		bullets: [
			"Started Navigator on TanStack Start, with search, filters and streaming exports.",
			"Built dispute and repayment workflows on Temporal and Mailgun, including inbound email.",
			"Built a RabbitMQ-to-Temporal queue processor for onboarding events.",
			"Automated disputing with readiness checks, supplier settings and daily limits.",
			"Cut a payment sync step from over 30 minutes to about two.",
		],
		tags: ["TanStack Start", "Temporal"],
	},
	{
		org: "SupplyPike",
		role: "Software Engineer Intern",
		start: "May 2024",
		end: "Dec 2024",
		place: "Rogers, AR",
		blurb: "Built features for the revenue recovery products and helped lay the groundwork for the Walgreens app.",
		bullets: [
			"Built the Walgreens data pipeline: retailer files to S3, then to deductions, with duplicate detection.",
			"Built the Walgreens deduction list and API with search, filters and shareable URLs.",
			"Helped split a single-retailer codebase into shared and per-retailer packages.",
			"Shipped CVS dashboards, exports, bulk disputes and payment reconciliation.",
		],
		tags: ["React", "PostgreSQL", "AWS S3"],
	},
	{
		org: "University of Arkansas Bands",
		role: "Social Media Manager",
		start: "Jan 2024",
		end: "Now",
		place: "Fayetteville, AR",
		blurb: "Photo and video for the Razorback Marching Band.",
		bullets: [
			"2M+ Instagram impressions and 15% follower growth in the 2025 marching season.",
			"Photo and video for the Razorback Marching Band, Hogwild and the Concert Bands.",
			"Made content for the band's 2027 Macy's Thanksgiving Day Parade application.",
		],
		tags: ["Photo", "Video"],
	},
	{
		org: "PottsShotts Photography",
		role: "Owner",
		start: "Apr 2023",
		end: "Now",
		place: "Rogers, AR",
		blurb: "Sports and marching arts photography.",
		bullets: [
			"Covers AMAA and WGI marching arts events across Arkansas.",
			"Former intern photographer for the Winston-Salem Dash (MiLB).",
		],
		tags: ["Photography"],
	},
];

export const education = {
	school: "University of Arkansas",
	degree: "B.S. Biomedical Engineering",
	minor: "Minor in Computer Science",
	years: "2020 – 2024",
	year: "2024",
	honors: "Summa Cum Laude",
	thesis:
		"Honors thesis: Transcriptomic Profiling of Engineered Human Gene Integration in the Mouse Genome Following In Vitro Gene Editing (Dr. Christopher Nelson).",
	activities: ["President, Kappa Kappa Psi", "Section leader, Razorback Marching Band"],
	grad: "Graduate coursework in Computer Science, 2024: algorithms, databases, mobile full-stack",
};

export const awards = [
	{
		name: "MEGA Developer",
		from: "MEGA.dev",
		year: "2026",
		note: "Certificate for a 4-week cohort on agentic systems and product engineering: all 20 challenges solved, all 12 skill cards collected.",
	},
	{
		name: "J. Lee Burke Student Achievement Award",
		from: "Kappa Kappa Psi",
		year: "2024",
		note: "The fraternity's highest honor for an active member.",
	},
	{ name: "Summa Cum Laude", from: "University of Arkansas", year: "2024", note: "First Ranked Senior Scholar." },
	{ name: "Responsive Web Design", from: "freeCodeCamp", year: "2024", note: "Certification." },
	{ name: "National AP Scholar", from: "College Board", year: "2020", note: "Rogers High School." },
];

export type Project = {
	slug: string;
	name: string;
	kind: "game" | "app" | "tool" | "library" | "starter" | "data";
	year: string;
	oneLiner: string;
	description: string;
	stack: string[];
	href?: string;
	repo?: string;
	color: string;
	featured?: boolean;
};

export const projects: Project[] = [
	{
		slug: "lucky-seven",
		name: "Lucky Seven",
		kind: "game",
		year: "2026",
		oneLiner: "Push-your-luck card game, realtime with friends.",
		description: "A push-your-luck card game. Share a link and play with friends in real time.",
		stack: ["TanStack Start", "Durable Objects", "WebSockets", "Alchemy"],
		href: "https://flip-7.ethanmpotts.workers.dev",
		repo: "https://github.com/empotts/flip-7",
		color: "#ff4d2e",
		featured: true,
	},
	{
		slug: "cryptic-conditioning",
		name: "Cryptic Conditioning",
		kind: "game",
		year: "2026",
		oneLiner: "A daily cryptic crossword trainer.",
		description: "One cryptic crossword clue a day, plus an endless mode.",
		stack: ["TanStack Start", "Cloudflare Workers"],
		href: "https://cryptic-conditioning.ethanmpotts.workers.dev",
		repo: "https://github.com/empotts/cryptic-conditioning",
		color: "#7c5cff",
		featured: true,
	},
	{
		slug: "crossword-archipelago",
		name: "Crossword Archipelago",
		kind: "game",
		year: "2026",
		oneLiner: "Multiplayer crosswords where clues link across boards.",
		description: "Each player gets a different grid. Shared letters show up on everyone's board.",
		stack: ["Durable Objects", "Puzzle generation", "React"],
		href: "https://crossword-archipelago.ethanmpotts.workers.dev",
		color: "#00b3a4",
		featured: true,
	},
	{
		slug: "drill-sim",
		name: "Drill Sim",
		kind: "app",
		year: "2026",
		oneLiner: "Practice marching drill in first person.",
		description: "Load a marching show and walk your own spot on the field in 3D.",
		stack: ["Three.js", "TypeScript", "File formats"],
		href: "https://drill-sim.ethanmpotts.workers.dev",
		color: "#2fbf4a",
		featured: true,
	},
	{
		slug: "velorank",
		name: "Velorank",
		kind: "data",
		year: "2026",
		oneLiner: "Pro cycling rankings from scraped race history.",
		description: "Rankings for pro cyclists, built from scraped race results.",
		stack: ["TanStack Start", "D1", "R2", "Playwright"],
		href: "https://velorank.ethanmpotts.workers.dev",
		color: "#ffd400",
		featured: true,
	},
	{
		slug: "pottsshotts",
		name: "PottsShotts",
		kind: "app",
		year: "2026",
		oneLiner: "The platform behind my photography business.",
		description: "Galleries, events and booking for my photography business.",
		stack: ["TanStack Start", "D1", "Better Auth", "Passkeys"],
		href: "https://pottsshotts.com",
		color: "#ff8fb1",
		featured: true,
	},
	{
		slug: "mobile-slop",
		name: "Mobile Slop",
		kind: "game",
		year: "2026",
		oneLiner: "The games from the ads, minus the download.",
		description: "Touch-friendly browser games based on mobile game ads, with original names and art. Play Bead Loop, a conveyor color sort, or Merge Pals, a merge-and-defend lane game.",
		stack: ["JavaScript", "HTML Canvas", "Cloudflare Workers", "Alchemy"],
		href: "https://mobile-slop.ethanmpotts.workers.dev",
		color: "#ff9f1c",
	},
	{
		slug: "swatchboard",
		name: "Swatchboard",
		kind: "app",
		year: "2026",
		oneLiner: "Pantone colors and the teams, schools and brands that wear them.",
		description: "324 Pantone colors from 420 teams, schools and brands. Flip a chip to see who uses it, search and filter the board, or try two color guessing games.",
		stack: ["TypeScript", "JavaScript", "Cloudflare Workers", "Alchemy"],
		href: "https://swatchboard.ethanmpotts.workers.dev",
		color: "#d64a72",
	},
	{
		slug: "inspo-board",
		name: "Inspo Board",
		kind: "app",
		year: "2026",
		oneLiner: "Shared mood boards for video, photo and graphic references that agents can add to.",
		description: "A mosaic of saved links for shoots and edits, sorted into long-form, short-form, photo, graphic, post and trend. Share boards with friends, search everything, or hand an agent a link: it saves it with a thumbnail through the REST API, remote MCP server or a one-line skill.",
		stack: ["TypeScript", "Cloudflare Workers", "D1", "R2", "MCP", "Alchemy"],
		href: "https://board.pottsshotts.com",
		repo: "https://github.com/empotts/inspo-board",
		color: "#e8b04a",
	},
	{
		slug: "cullmonster",
		name: "CullMonster",
		kind: "app",
		year: "2026",
		oneLiner: "Fast, keyboard-first photo culling for macOS.",
		description: "Ingest a card, cull with the keyboard, tag and deliver. Works on plain folders with no catalog. SwiftUI app with a Rust backend.",
		stack: ["SwiftUI", "Rust", "macOS"],
		href: "https://cullmonster.ethanmpotts.workers.dev",
		color: "#9b5cff",
	},
	{
		slug: "agent-box",
		name: "Agent Box",
		kind: "tool",
		year: "2026",
		oneLiner: "An old laptop that runs my AI agents around the clock.",
		description: "Ubuntu on a spare laptop. T3 Code runs coding agents and scheduled jobs, and I reach it over SSH through a Cloudflare Tunnel.",
		stack: ["Ubuntu", "T3 Code", "Cloudflare Tunnel"],
		href: "/blog/Linux-Agent-Box",
		color: "#4a4a4a",
	},
	{
		slug: "premiere-mcp-kit",
		name: "Premiere MCP Kit",
		kind: "tool",
		year: "2026",
		oneLiner: "Let my own agent drive Premiere Pro Beta's built-in MCP server.",
		description: "A bridge that relays MCP calls through Premiere Beta's Test Host, a skill that replaces Adobe's encrypted ones, extra tools for saving, playhead and clip markers, and a reference for all 68 tools.",
		stack: ["MCP", "TypeScript", "Python", "UXP"],
		href: "/blog/premiere-mcp-kit",
		repo: "https://github.com/empotts/premiere-mcp-kit",
		color: "#9a6bff",
	},
	{
		slug: "om-mcp",
		name: "OpenMarch MCP",
		kind: "tool",
		year: "2026",
		oneLiner: "Let an AI agent write marching drill.",
		description: "A fork of OpenMarch that lets an AI agent write drill.",
		stack: ["MCP", "Electron", "TypeScript"],
		color: "#3d7bff",
	},
	{
		slug: "smugmug-sdk",
		name: "SmugMug SDK",
		kind: "library",
		year: "2026",
		oneLiner: "Type-safe TypeScript SDK for SmugMug API v2.",
		description: "A typed TypeScript client for the SmugMug API.",
		stack: ["TypeScript", "Codegen"],
		color: "#9ad62a",
	},
	{
		slug: "every-catan-board",
		name: "Every Catan Board",
		kind: "tool",
		year: "2026",
		oneLiner: "Browse every possible Catan board, deterministically.",
		description: "Every possible Catan board, each with its own address.",
		stack: ["JavaScript", "Combinatorics"],
		repo: "https://github.com/empotts/every-catan-board",
		href: "https://every-catan-board.ethanmpotts.workers.dev",
		color: "#d9822b",
	},
	{
		slug: "safety-car",
		name: "safety-car",
		kind: "starter",
		year: "2026",
		oneLiner: "Private-app starter with passkeys and owner approval.",
		description: "A starter for private apps with passkeys and owner approval.",
		stack: ["TanStack Start", "D1", "Better Auth"],
		repo: "https://github.com/empotts/safety-car",
		color: "#ff5a5a",
	},
];

/**
 * Projects with something public to show: a live site or a public repo.
 * Private repos are never linked; private projects without a site are hidden.
 */
export const publicProjects = projects.filter((p) => p.href || p.repo);

export const skills = {
	daily: ["TypeScript", "React", "TanStack Start", "Temporal", "PostgreSQL", "RabbitMQ"],
	infra: ["AWS", "Amazon Bedrock", "Kubernetes", "OpenTelemetry", "Cloudflare Workers", "Durable Objects"],
	also: ["Python", "C++", "Swift", "MATLAB", "R", "Three.js"],
};

/** Frames photographed this marching season. Shown only in the Paper theme; hidden while null. */
export const seasonFrames: number | null = null;

export const currently = [
	{ label: "Building", value: "Evals for agent systems" },
	{ label: "Learning", value: "AI engineering" },
	{ label: "Photographing", value: "Razorback game days" },
	{ label: "Reading", value: "Project Hail Mary" },
];

/**
 * 20 photos picked at random from the Best of 2025 album, served from SmugMug.
 * Each path has `{s}` where SmugMug's size code goes (M, L, XL, X2, X3).
 */
export const gallery = {
	title: "Best of 2025",
	site: "https://pottsshotts.com",
	/** The whole album on SmugMug. */
	album: "https://photos.pottsshotts.com/Best-of-2025",
	albumCount: 294,
	base: "https://photos.smugmug.com/Best-of-2025",
	photos: [
		"i-tnTZzXr/0/L2xLs7CXJfZnWW9BnLwbbsXFW7k96t4KBPShBhWHQ/{s}/EMP_2344-{s}.jpg",
		"i-xDF6zTN/0/NPP2mZCLHCZ935tNMz2DLdNcdKwnv584JGpmxx5qq/{s}/EMP_2339-{s}.jpg",
		"i-JZPmxxM/0/MM9GztnhKJ8bshsM3QRXt5WzMBZjtx5ZpwK3Q9VTw/{s}/EMP_0495-{s}.jpg",
		"i-HdZW4tz/0/Knw7gTMbvtZVC2sW7MzqdjpW9F9GzPK5vb24Tvv3B/{s}/EMP_0469-{s}.jpg",
		"i-mkZFkf5/0/MNhfmvrJG3pCwJnF36jXSvxnvmxV2XVpMGM3qJNqn/{s}/EMP_1965-{s}.jpg",
		"i-TjCXZBH/0/LnxBj3WG26gpZpVzK5P64z5rM4Dtk99rCm8CvJ2M7/{s}/EMP_1645-{s}.jpg",
		"i-zD7CdxC/0/NVh5KpPd3HQg2rsrzsCksN2trXt7rQTtQdTnLH98m/{s}/EMP_0433-{s}.jpg",
		"i-qnF392S/0/KWLSW8FfW53d6xWWqgWQr5drbRSVDDwHSMWVjZ7wf/{s}/EMP_4296-{s}.jpg",
		"i-v8xR8zK/0/KRCcL9H3nw6sMNRk7LhKdpPNxJGgKQw9Cv8fgFsng/{s}/EMP_6182-{s}.jpg",
		"i-PfWBkC3/0/MWvLDL89GPPtQ53HhfkbZ8vJh93mB6KntJKCVBwk5/{s}/EMP_0186-{s}.jpg",
		"i-Lt6xdFx/0/MQBjnsv8QrJ8x9TWkF9G6SGnT3G7NVCfKfHwwWk5Q/{s}/EMP_0927-{s}.jpg",
		"i-bw57V6t/0/KfnVx9vgqCv996QFCDHtpBtHnJwJQGTw33jhbnt8h/{s}/EMP_1900-{s}.jpg",
		"i-qbn8SCV/0/L43QbspsFVBL632qQJh8QT8rJrgN2PhnbTbrsZpT3/{s}/EMP_0145-{s}.jpg",
		"i-zVbcDC4/0/K66QRLp7KVxv2XP4JG5V43tM7PxX6dqBh7PVdn8xV/{s}/EMP_0142-{s}.jpg",
		"i-Gc2Vh35/0/M8L3Gqmfmm55hFZ9MnGrdtbjwPZS2tfBNj8SzvdpZ/{s}/EMP_1806-{s}.jpg",
		"i-QkQ8Rwm/0/LpTmW9mmTLzXFxQVkcX3Rr4TvXnN9Z4bsW43fgZLk/{s}/EMP_1406-2-{s}.jpg",
		"i-8sd67JF/0/LHWHqg3V9LwWF36tnpdnHCP3RCLfBB7MPsqgM4sFb/{s}/EMP_2086-{s}.jpg",
		"i-Z2SZfFV/0/Lr4qJFnD3jpw5ZVvKjmS6HWrsbJtMGdQ4FhfJJ8kL/{s}/EMP_1546-4-{s}.jpg",
		"i-j2VzgN6/0/KQ29vCtBt457MkzMW969s6PJppcVDPBRzgqFJGvHH/{s}/EMP_0930-{s}.jpg",
		"i-NKR5Npv/0/NhTdDz7q6qrVWzkSMQ45KXXNWdKLptBsnM9VGfhRx/{s}/EMP_5983-{s}.jpg",
	] as string[],
};

/** The Uses window (/uses): gear and software. */
export const uses: { group: string; items: [name: string, note?: string][] }[] = [
	{
		group: "Camera",
		items: [
			["Canon EOS R6 Mark II"],
			["Canon RF 70-200mm f/2.8L"],
			["Canon RF 24-70mm f/2.8L"],
			["Sigma 85mm f/1.4 Art"],
		],
	},
	{
		group: "Editing",
		items: [
			["CullMonster", "Culling, my own app"],
			["Lightroom Classic", "Edits"],
			["Premiere Pro", "Video"],
			["SmugMug", "Client galleries"],
		],
	},
	{
		group: "Computers",
		items: [
			["Mac", "Daily driver"],
			["ASUS Vivobook Pro 16X", "Linux box for my agents"],
		],
	},
	{
		group: "Software",
		items: [
			["T3 Code", "Runs my coding agents"],
			["Claude Code and Codex", "The agents"],
			["Cloudflare Workers and Alchemy", "Hosting and deploys"],
			["TanStack Start", "Most of my web apps"],
		],
	},
];

export const funFacts = [
	"Studied biomedical engineering.",
	"Photographs marching bands.",
	"Watches every Grand Tour stage.",
];

/** A gallery photo's SmugMug URL at one size code. */
export const photoUrl = (path: string, size: "M" | "L" | "XL" | "X2") => `${gallery.base}/${path.replaceAll("{s}", size)}`;
