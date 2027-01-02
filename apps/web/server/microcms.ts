import "server-only";

import { getMicrocmsEnv } from "@/env.server";

export type MicrocmsQueries = Record<string, string | number | string[]>;

export class MicrocmsRequestError extends Error {
	readonly status: number;

	constructor(status: number, path: string) {
		super(`microCMS answered ${status} for ${path}`);
		this.name = "MicrocmsRequestError";
		this.status = status;
	}
}

/** Reads one content API resource; the caller owns the shape of the body. */
export const fetchMicrocms = async (
	path: string,
	queries: MicrocmsQueries = {},
): Promise<unknown> => {
	const env = getMicrocmsEnv();
	const url = new URL(`${env.apiUrl}/${path}`);
	for (const [key, value] of Object.entries(queries)) {
		url.searchParams.set(key, [value].flat().join(","));
	}

	const response = await fetch(url, {
		headers: { "X-MICROCMS-API-KEY": env.apiKey },
	});
	if (!response.ok) throw new MicrocmsRequestError(response.status, path);

	return response.json();
};
