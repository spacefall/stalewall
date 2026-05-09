import * as apod from "../providers/apod";
import * as bing from "../providers/bing";
import * as chrcast from "../providers/chromecast";
import * as earth from "../providers/earthview";
import * as ftv from "../providers/firetv";
import * as spot from "../providers/spotlight";
import * as unspl from "../providers/unsplash";
import * as pex from "../providers/pexels";
import type {Provider, ProviderSpec} from "./types";

// Single source of truth for provider metadata. The derived lists below stay in sync automatically.
const providerSpecs: ProviderSpec[] = [
	{ name: "bing", provide: bing.provide, enabledByDefault: true },
	{ name: "chromecast", provide: chrcast.provide, enabledByDefault: true },
	{ name: "earthview", provide: earth.provide, enabledByDefault: true },
	{ name: "firetv", provide: ftv.provide, enabledByDefault: true },
	{ name: "spotlight", provide: spot.provide, enabledByDefault: true },
	{ name: "apod", provide: apod.provide, apiKey: true },
	{ name: "unsplash", provide: unspl.provide, apiKey: true },
	{ name: "pexels", provide: pex.provide, apiKey: true },
];

// Static map of enabled providers, this is for Cloudflare Workers as it can't use the fs module.
// For bun devLoadProviders should be used as that enables quick testing of new providers (api keys still have to be declared here though)
export const providers: Map<string, Provider> = new Map<string, Provider>(providerSpecs.map(({ name, provide }) => [name, provide]));

// Providers to use by default, any provider not in the list won't appear automatically but can be used with the ?prov query
export const defaultProviders: Array<string> = providerSpecs.filter(({ enabledByDefault }) => enabledByDefault).map(({ name }) => name);

// Providers that have an api key (duh), when a provider in the list is encountered while parsing queries,
// the function will check if the key is present and throw an error if the key is non-existent
export const providersWithApiKeys: Array<string> = providerSpecs.filter(({ apiKey }) => apiKey).map(({ name }) => name);
