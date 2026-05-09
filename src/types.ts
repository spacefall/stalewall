// Provider type is based on the provide functions
export type Provider = (arg0: Settings) => Promise<StalewallResponse>;

export type ProviderSpec = {
	name: string;
	provide: Provider;
	enabledByDefault?: boolean;
	apiKey?: boolean;
};

// Settings used in the api, some are parameters, some are environment variables
export interface Settings {
	proxy: boolean;
	proxyUrl: string;
	quality: number;
	providers: Provider[];
	height?: number;
	width?: number;
	keys?: Map<string, string>;
}

// Environment variables for Cloudflare Workers
export type EnvVars = {
	PROXY_URL: string;
	PROVIDER_LIST: string | undefined;
	APOD_API_KEY: string | undefined;
	UNSPLASH_API_KEY: string | undefined;
	PEXELS_API_KEY: string | undefined;
};

// JSON that gets returned by the api
export interface StalewallResponse {
	provider: string;
	url: string;
	info: {
		desc?: {
			title?: string;
			short?: string;
			long?: string;
		};
		credits: {
			copyright: string;
			urls?: {
				author?: string;
				image?: string;
			};
		};
	};
}
