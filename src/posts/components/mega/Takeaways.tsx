/** What I took away from MEGA, one card each. From Ethan's notes after the course. */

const ITEMS = [
	{ title: "How models actually work", text: "What a model can do on its own, and how harnesses and tools let it do real work." },
	{ title: "Setup is the job", text: "Clear the way so agents can gather context, act on their own, and get the right signals that their work is good." },
	{ title: "Judgment vs. plain code", text: "When to call a model and when a tool or deterministic call does it better. Code mode is my favorite example." },
	{ title: "Test the outcome", text: "Let agents verify their own work, then check the result, not just that it ran. Evals, run by a harness, for agent systems." },
	{ title: "Not a ticket taker", text: "Agents handle more of the code, so my job is knowing the product and its users well enough to point them at the right work." },
	{ title: "Still own it", text: "Responsibility, accountability and care for intent, especially at one-way doors." },
];

export function Takeaways(_: { alt?: string }) {
	return (
		<figure className="tk not-prose my-8">
			<ol className="tk-grid !list-none !p-0">
				{ITEMS.map((t, i) => (
					<li key={t.title} className="tk-card win">
						<p className="tk-head">
							<span className="tk-num">{i + 1}</span>
							{t.title}
						</p>
						<p className="tk-text">{t.text}</p>
					</li>
				))}
			</ol>
		</figure>
	);
}
