import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchMicrocms } from "./microcms";

vi.mock("server-only", () => ({}));
vi.mock("@/env.server", () => ({
	getMicrocmsEnv: () => ({
		apiUrl: "https://example.microcms.io/api/v1",
		apiKey: "key",
	}),
}));

const respond = (body: unknown, status = 200) =>
	vi
		.spyOn(globalThis, "fetch")
		.mockResolvedValue(new Response(JSON.stringify(body), { status }));

afterEach(() => {
	vi.restoreAllMocks();
});

describe("fetchMicrocms", () => {
	it("requests the path with the key and returns the body", async () => {
		const fetch = respond({ id: "first" });

		await expect(fetchMicrocms("blogs/first")).resolves.toEqual({
			id: "first",
		});

		const [url, init] = fetch.mock.calls[0] ?? [];
		expect(String(url)).toBe("https://example.microcms.io/api/v1/blogs/first");
		expect(init?.headers).toEqual({ "X-MICROCMS-API-KEY": "key" });
	});

	it("joins a list query with commas", async () => {
		const fetch = respond({});

		await fetchMicrocms("blogs", { limit: 4, fields: ["id", "title"] });

		const url = new URL(String(fetch.mock.calls[0]?.[0]));
		expect(Object.fromEntries(url.searchParams)).toEqual({
			limit: "4",
			fields: "id,title",
		});
	});

	it("throws the status of a failed response", async () => {
		respond({ message: "Not Found" }, 404);

		await expect(fetchMicrocms("blogs/missing")).rejects.toEqual(
			expect.objectContaining({
				name: "MicrocmsRequestError",
				status: 404,
			}),
		);
	});
});
