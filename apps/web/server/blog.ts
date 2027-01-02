import "server-only";

import { cache } from "react";
// biome-ignore lint/performance/noNamespaceImport: valibot exports generic names like object and string
import * as v from "valibot";
import { fetchMicrocms, MicrocmsRequestError } from "./microcms";

const ENDPOINT = "blogs";

const PostSummarySchema = v.object({
	id: v.pipe(v.string(), v.nonEmpty()),
	title: v.string(),
	date: v.pipe(v.string(), v.isoTimestamp()),
	eyecatch: v.optional(
		v.object({
			url: v.pipe(v.string(), v.url()),
		}),
	),
});

const PostSchema = v.object({
	...PostSummarySchema.entries,
	/** Rich editor HTML, authored by the group in microCMS. */
	content: v.string(),
});

const PostListSchema = v.object({
	contents: v.array(PostSummarySchema),
	totalCount: v.number(),
});

export type PostSummary = v.InferOutput<typeof PostSummarySchema>;
export type Post = v.InferOutput<typeof PostSchema>;

export interface PostPage {
	posts: PostSummary[];
	totalCount: number;
}

const SUMMARY_FIELDS = Object.keys(PostSummarySchema.entries);
const POST_FIELDS = Object.keys(PostSchema.entries);

export const getPostPage = async ({
	offset,
	limit,
}: {
	offset: number;
	limit: number;
}): Promise<PostPage> => {
	const { contents, totalCount } = v.parse(
		PostListSchema,
		await fetchMicrocms(ENDPOINT, {
			offset,
			limit,
			fields: SUMMARY_FIELDS,
			orders: "-date",
		}),
	);

	return { posts: contents, totalCount };
};

export const getLatestPosts = async (limit: number): Promise<PostSummary[]> =>
	(await getPostPage({ offset: 0, limit })).posts;

/** Cached per request, since the metadata and the page both ask for it. */
export const getPost = cache(async (id: string): Promise<Post | undefined> => {
	try {
		const post = await fetchMicrocms(`${ENDPOINT}/${encodeURIComponent(id)}`, {
			fields: POST_FIELDS,
		});

		return v.parse(PostSchema, post);
	} catch (error) {
		if (error instanceof MicrocmsRequestError && error.status === 404) {
			return undefined;
		}
		throw error;
	}
});
