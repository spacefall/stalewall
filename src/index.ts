import { getWall } from "./getWall";
import { providers } from "./providerList";
import {EnvVars} from "./types";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		// Stop unwanted requests
		if (url.pathname !== "/") {
			return new Response("Requested api endpoint does not exist", { status: 404 });
		}

		// Returns a StalewallResponse Json
		// TODO: remove EnvVars
		return getWall(url, providers, env as EnvVars);
	},
} satisfies ExportedHandler<Env>;
