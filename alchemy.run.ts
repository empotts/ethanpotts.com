import * as Alchemy from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";

export const Database = Cloudflare.D1.Database(
	"Database",
	Alchemy.Stack.useSync((stack) => ({
		name: stack.stage === "prod" ? "ethanpotts-db" : undefined,
		migrations: "./drizzle/migrations",
	})),
);

// Per-request traffic events (page kind, path, client type), queried with SQL.
export const Traffic = Cloudflare.AnalyticsEngine.Dataset("Traffic", {
	dataset: "ethanpotts_traffic",
});

export class Website extends Cloudflare.Website.Vite<Website>()(
	"Website",
	Alchemy.Stack.useSync((stack) => ({
		name: stack.stage === "prod" ? "ethanpotts" : undefined,
		domain: stack.stage === "prod" ? "ethanpotts.com" : undefined,
		compatibility: {
			date: "2025-09-02",
			flags: ["nodejs_compat"],
		},
		assets: {
			runWorkerFirst: false,
		},
		observability: {
			enabled: true,
			logs: { enabled: true, invocationLogs: true, headSamplingRate: 1 },
			traces: { enabled: true, headSamplingRate: 1 },
		},
		env: {
			DB: Database,
			TRAFFIC: Traffic,
			BETTER_AUTH_URL: Config.String("BETTER_AUTH_URL"),
			BETTER_AUTH_SECRET: Config.Redacted("BETTER_AUTH_SECRET"),
			ADMIN_OWNER_EMAIL: Config.Redacted("ADMIN_OWNER_EMAIL"),
		},
	})),
) {}

export type WebsiteEnv = Cloudflare.InferEnv<typeof Website>;

export default Alchemy.Stack(
	"ethanpotts",
	{
		providers: Cloudflare.providers(),
		state: Cloudflare.state(),
	},
	Effect.gen(function* () {
		const database = yield* Database;
		const website = yield* Website;

		return {
			databaseId: database.databaseId.as<string>(),
			url: website.url.as<string>(),
		};
	}),
);
