/**
 * Server-only: machine-readable views of the site for crawlers and AI agents.
 *
 * - `Accept: text/markdown` on any page returns that page as markdown.
 * - /sitemap.xml and /llms.txt are generated from the same data as the desktop.
 * - HTML pages carry a `Link` header pointing at those resources.
 *
 * Cloudflare's own Markdown for Agents does the markdown part at the edge, but it
 * needs a Pro zone; this keeps it working on the Free plan and reads cleaner than
 * a conversion of the desktop's HTML would.
 */
import { appsIn } from "@/apps/index";
import { awards, education, experience, currently, gallery, photoUrl, profile, publicProjects, skills, uses } from "@/data/profile";
import { formatDay } from "@/lib/dates";
import { SITE_URL } from "@/lib/seo";
import { posts } from "@/posts/content";

const abs = (path: string) => new URL(path, SITE_URL).toString();

/** The site's pages, for the markdown home page, llms.txt and the sitemap. */
const pages: [label: string, path: string, about: string][] = [
	["Projects", "/projects", "apps, games and tools I've built"],
	["Work", "/resume", "experience, education, skills and awards"],
	["Writing", "/blog", "posts"],
	["Photos", "/photos", "marching arts and sports photography"],
	["Uses", "/uses", "camera gear, software and computers"],
];

function home() {
	return [
		`# ${profile.name}`,
		"",
		`> ${profile.intro}`,
		"",
		profile.shortBio.join("\n\n"),
		"",
		...currently.map((c) => `- ${c.label}: ${c.value}`),
		...(posts[0] ? [`- Latest post: [${posts[0].data.title}](${abs(`/blog/${posts[0].slug}`)})`] : []),
		"",
		"## Pages",
		"",
		...pages.map(([label, path, about]) => `- [${label}](${abs(path)}): ${about}`),
		"",
		"## Contact",
		"",
		`- Email: ${profile.email}`,
		`- GitHub: ${profile.github}`,
		`- LinkedIn: ${profile.linkedin}`,
		`- Location: ${profile.location}`,
	].join("\n");
}

function projectsPage() {
	return [
		"# Projects",
		"",
		...publicProjects.flatMap((p) => [
			`## ${p.name} (${p.year})`,
			"",
			p.description,
			"",
			`- Stack: ${p.stack.join(", ")}`,
			...(p.href ? [`- Site: ${abs(p.href)}`] : []),
			...(p.repo ? [`- Source: ${p.repo}`] : []),
			"",
		]),
	].join("\n");
}

function workPage() {
	return [
		`# Work: ${profile.name}`,
		"",
		`${profile.role}, ${profile.team} at ${profile.company}. ${profile.location}.`,
		"",
		"## Experience",
		"",
		...experience.flatMap((e) => [
			`### ${e.role}, ${e.org}`,
			"",
			`${e.start} – ${e.end === "Now" ? "Present" : e.end} · ${e.place}`,
			"",
			...e.bullets.map((b) => `- ${b}`),
			"",
		]),
		"## Education",
		"",
		`### ${education.degree}, ${education.minor}`,
		"",
		`${education.school}, ${education.years} · ${education.honors}`,
		"",
		`- ${education.thesis}`,
		`- ${education.grad}`,
		...education.activities.map((a) => `- ${a}`),
		"",
		"## Skills",
		"",
		`- Daily: ${skills.daily.join(", ")}`,
		`- Infrastructure: ${skills.infra.join(", ")}`,
		`- Also: ${skills.also.join(", ")}`,
		"",
		"## Honors and awards",
		"",
		...awards.map((a) => `- ${a.name}, ${a.from} (${a.year}). ${a.note}`),
	].join("\n");
}

function usesPage() {
	return ["# Uses", "", ...uses.flatMap((g) => [`## ${g.group}`, "", ...g.items.map(([name, note]) => `- ${name}${note ? `: ${note}` : ""}`), ""])].join("\n").trimEnd();
}

function photosPage() {
	return [
		`# Photos: ${gallery.title}`,
		"",
		`Marching arts and sports photography from PottsShotts Photography. The full album (${gallery.albumCount} photos) is at ${gallery.album}; more galleries at ${gallery.site}.`,
		"",
		...gallery.photos.map((path, i) => `- [Photo ${i + 1}](${photoUrl(path, "XL")})`),
	].join("\n");
}

function postLine(p: (typeof posts)[number]) {
	const date = p.data.date ? ` (${formatDay(p.data.date)})` : "";
	return `- [${p.data.title}](${abs(`/blog/${p.slug}`)})${date}${p.data.description ? `: ${p.data.description}` : ""}`;
}

/** Posts per page in the markdown and terminal views of /blog. */
export const POSTS_PER_PAGE = 10;
export const blogPageCount = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
export const blogPagePosts = (page: number) => posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

function blogIndex(page: number) {
	const pages = blogPageCount();
	if (page < 1 || page > pages) return null;
	const nav = [
		...(page > 1 ? [`- Newer: ${abs(page === 2 ? "/blog" : `/blog?page=${page - 1}`)}`] : []),
		...(page < pages ? [`- Older: ${abs(`/blog?page=${page + 1}`)}`] : []),
	];
	return [
		"# Writing",
		"",
		...(pages > 1 ? [`Page ${page} of ${pages}`, ""] : []),
		...blogPagePosts(page).map(postLine),
		...(nav.length ? ["", ...nav] : []),
	].join("\n");
}

function postPage(slug: string) {
	const post = posts.find((p) => p.slug === slug);
	if (!post) return null;
	const { data } = post;
	const front = [
		"---",
		`title: ${JSON.stringify(data.title)}`,
		...(data.description ? [`description: ${JSON.stringify(data.description)}`] : []),
		`author: ${JSON.stringify(data.author)}`,
		...(data.date ? [`date: ${data.date}`] : []),
		...(data.updated ? [`updated: ${data.updated}`] : []),
		...(data.tags.length ? [`tags: [${data.tags.map((t) => JSON.stringify(t)).join(", ")}]`] : []),
		`url: ${abs(`/blog/${slug}`)}`,
		"---",
	];
	return [...front, "", `# ${data.title}`, "", post.markdown].join("\n");
}

/** Games have their own URLs; agents get a short description of each. */
const games = () => appsIn("games");
function gameLine(g: ReturnType<typeof games>[number]) {
	return `- [${g.title}](${abs(`/apps/${g.id}`)})${g.description ? `: ${g.description}` : ""}`;
}
function appPage(id: string) {
	const g = games().find((a) => a.id === id);
	if (!g) return null;
	return [`# ${g.title}`, "", ...(g.description ? [g.description, ""] : []), `A game that runs in a window on the desktop at ${abs(`/apps/${g.id}`)}. It needs a browser with JavaScript.`].join("\n");
}

/** Markdown for a page path, or null when the path has no markdown view. */
export function pageMarkdown(pathname: string, page = 1): string | null {
	const path = pathname.replace(/\/+$/, "") || "/";
	if (path === "/") return home();
	if (path === "/uses") return usesPage();
	if (path === "/photos") return photosPage();
	if (path === "/projects") return projectsPage();
	if (path === "/resume") return workPage();
	if (path === "/blog") return blogIndex(page);
	const post = path.match(/^\/blog\/([^/]+)$/);
	if (post) return postPage(decodeURIComponent(post[1]));
	const app = path.match(/^\/apps\/([^/]+)$/);
	if (app) return appPage(decodeURIComponent(app[1]));
	return null;
}

/** https://llmstxt.org */
function llmsTxt() {
	return [
		`# ${profile.name}`,
		"",
		`> ${profile.intro}`,
		"",
		"Every page below is also available as markdown: request it with `Accept: text/markdown`.",
		`The whole site, every post included, is one file at ${abs("/llms-full.txt")}.`,
		"",
		"## Pages",
		"",
		`- [About](${abs("/")}): who I am and how to reach me`,
		...pages.map(([label, path, about]) => `- [${label}](${abs(path)}): ${about}`),
		`- [Feed](${abs("/feed.xml")}): Atom feed of posts`,
		"",
		"## Posts",
		"",
		...posts.map(postLine),
		...(games().length ? ["", "## Games", "", ...games().map(gameLine)] : []),
	].join("\n");
}

/** Every page and post as one markdown file, for agents that want it all in one request. */
function llmsFullTxt() {
	const sections = [home(), workPage(), projectsPage(), usesPage(), photosPage(), ...games().map((g) => appPage(g.id) ?? ""), ...posts.map((p) => postPage(p.slug) ?? "")];
	return [`<!-- ${profile.name} (${abs("/")}): the full site as markdown. Index: ${abs("/llms.txt")} -->`, "", sections.join("\n\n---\n\n"), ""].join("\n");
}

function sitemap() {
	const latest = posts.map((p) => p.data.updated ?? p.data.date).filter(Boolean).sort().at(-1);
	const urls: { loc: string; lastmod?: string }[] = [
		{ loc: abs("/") },
		...pages.map(([, path]) => ({ loc: abs(path), lastmod: path === "/blog" ? latest : undefined })),
		...posts.map((p) => ({ loc: abs(`/blog/${p.slug}`), lastmod: p.data.updated ?? p.data.date })),
		...games().map((g) => ({ loc: abs(`/apps/${g.id}`) })),
	];
	const body = urls
		.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
		.join("\n");
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Atom wants full timestamps; posts carry days. */
const stamp = (day: string) => `${day}T12:00:00Z`;

/** https://www.rfc-editor.org/rfc/rfc4287: every published post, newest first. */
function atomFeed() {
	const dated = posts.filter((p) => p.data.date);
	const updated = dated.map((p) => p.data.updated ?? p.data.date ?? "").sort().at(-1) ?? "2026-01-01";
	const entries = dated.map((p) => {
		const url = abs(`/blog/${p.slug}`);
		return [
			"  <entry>",
			`    <title>${xml(p.data.title)}</title>`,
			`    <link href="${url}"/>`,
			`    <id>${url}</id>`,
			`    <published>${stamp(p.data.date ?? "")}</published>`,
			`    <updated>${stamp(p.data.updated ?? p.data.date ?? "")}</updated>`,
			...(p.data.description ? [`    <summary>${xml(p.data.description)}</summary>`] : []),
			...p.data.tags.map((t) => `    <category term="${xml(t)}"/>`),
			"  </entry>",
		].join("\n");
	});
	return [
		`<?xml version="1.0" encoding="utf-8"?>`,
		`<feed xmlns="http://www.w3.org/2005/Atom">`,
		`  <title>${xml(profile.name)}</title>`,
		`  <subtitle>${xml(profile.intro)}</subtitle>`,
		`  <link href="${abs("/feed.xml")}" rel="self"/>`,
		`  <link href="${abs("/blog")}"/>`,
		`  <id>${abs("/")}</id>`,
		`  <updated>${stamp(updated)}</updated>`,
		`  <author><name>${xml(profile.name)}</name><uri>${abs("/")}</uri></author>`,
		...entries,
		"</feed>",
		"",
	].join("\n");
}

const CACHE = "public, max-age=300";

function markdownResponse(markdown: string, method: string) {
	return new Response(method === "HEAD" ? null : markdown, {
		headers: {
			"content-type": "text/markdown; charset=utf-8",
			// Rough count, the same ~4 characters per token Cloudflare's header estimates.
			"x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
			vary: "Accept",
			"cache-control": CACHE,
		},
	});
}

/** `?page=N` as a whole number, defaulting to 1. */
export function pageParam(request: Request) {
	const n = Number(new URL(request.url).searchParams.get("page") ?? "1");
	return Number.isInteger(n) ? n : 0;
}

/** True when the client prefers markdown over HTML. */
export function wantsMarkdown(request: Request) {
	const accept = request.headers.get("accept") ?? "";
	return /\btext\/markdown\b/i.test(accept);
}

/** Responses for agent-facing URLs, or null to let the app handle the request. */
export function agentResponse(request: Request): Response | null {
	if (request.method !== "GET" && request.method !== "HEAD") return null;
	const { pathname } = new URL(request.url);

	if (pathname === "/sitemap.xml") {
		return new Response(request.method === "HEAD" ? null : sitemap(), {
			headers: { "content-type": "application/xml; charset=utf-8", "cache-control": CACHE },
		});
	}
	if (pathname === "/feed.xml") {
		return new Response(request.method === "HEAD" ? null : atomFeed(), {
			headers: { "content-type": "application/atom+xml; charset=utf-8", "cache-control": CACHE },
		});
	}
	if (pathname === "/llms.txt") {
		return new Response(request.method === "HEAD" ? null : llmsTxt(), {
			headers: { "content-type": "text/plain; charset=utf-8", "cache-control": CACHE },
		});
	}
	if (pathname === "/llms-full.txt") {
		return new Response(request.method === "HEAD" ? null : llmsFullTxt(), {
			headers: { "content-type": "text/plain; charset=utf-8", "cache-control": CACHE },
		});
	}
	if (wantsMarkdown(request)) {
		const markdown = pageMarkdown(pathname, pageParam(request));
		if (markdown) return markdownResponse(markdown, request.method);
	}
	return null;
}

/** Link header (RFC 8288) for HTML pages: the llms.txt index, the sitemap and the page's markdown twin. */
export function linkHeader(pathname: string) {
	const links = [
		`</llms.txt>; rel="describedby"; type="text/plain"`,
		`</sitemap.xml>; rel="sitemap"; type="application/xml"`,
		`</feed.xml>; rel="alternate"; type="application/atom+xml"; title="Ethan Potts"`,
	];
	if (pageMarkdown(pathname)) links.push(`<${pathname}>; rel="alternate"; type="text/markdown"`);
	return links.join(", ");
}
