// A stand-in for the microCMS content API that answers from fixed contents, so
// a client can be developed and built without a microCMS service or its key.
// biome-ignore lint/correctness/noNodejsModules: this server runs on Node.js
import { createServer } from "node:http";
import { blogs, type Content } from "./blogs.ts";

const PORT = 8788;
const BASE_PATH = "/api/v1/";
const DEFAULT_LIMIT = 10;

const endpoints: Record<string, Content[]> = { blogs };

const pick = (content: Content, fields: string | null): Content =>
	fields === null
		? content
		: (Object.fromEntries(
				fields
					.split(",")
					.filter((field) => field in content)
					.map((field) => [field, content[field]]),
			) as Content);

const compare = (a: unknown, b: unknown): number =>
	String(a).localeCompare(String(b));

/** Sorts by the first key of `orders`; a leading `-` means descending. */
const sorted = (contents: Content[], orders: string | null): Content[] => {
	const [order] = orders?.split(",") ?? [];
	if (order === undefined) return contents;

	const descending = order.startsWith("-");
	const field = descending ? order.slice(1) : order;

	return [...contents].sort((a, b) =>
		descending ? compare(b[field], a[field]) : compare(a[field], b[field]),
	);
};

const NOT_FOUND = { status: 404, body: { message: "Not Found" } };

const answer = (url: URL): { status: number; body: unknown } => {
	if (!url.pathname.startsWith(BASE_PATH)) return NOT_FOUND;

	const [endpoint, contentId] = url.pathname
		.slice(BASE_PATH.length)
		.split("/")
		.map(decodeURIComponent);
	const contents = endpoints[endpoint ?? ""];
	if (contents === undefined) return NOT_FOUND;

	const queries = url.searchParams;
	const fields = queries.get("fields");

	if (contentId !== undefined) {
		const content = contents.find(({ id }) => id === contentId);

		return content === undefined
			? NOT_FOUND
			: { status: 200, body: pick(content, fields) };
	}

	const offset = Number(queries.get("offset") ?? 0);
	const limit = Number(queries.get("limit") ?? DEFAULT_LIMIT);

	return {
		status: 200,
		body: {
			contents: sorted(contents, queries.get("orders"))
				.slice(offset, offset + limit)
				.map((content) => pick(content, fields)),
			totalCount: contents.length,
			offset,
			limit,
		},
	};
};

createServer((request, response) => {
	// Any key is accepted, but a client that sends none would fail against microCMS.
	const { status, body } =
		request.headers["x-microcms-api-key"] === undefined
			? { status: 401, body: { message: "X-MICROCMS-API-KEY is required" } }
			: answer(new URL(request.url ?? "/", `http://${request.headers.host}`));

	response.writeHead(status, { "content-type": "application/json" });
	response.end(JSON.stringify(body));
}).listen(PORT, () => {
	console.log(`microCMS stand-in: http://localhost:${PORT}${BASE_PATH}`);
});
