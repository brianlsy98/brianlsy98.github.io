import { type CollectionEntry, getCollection } from "astro:content";

type Post = CollectionEntry<"post">;

/** Drafts have direct preview URLs in development only. */
export function hasPostPage({ data }: Post) {
	return data.showOnSite && (!data.draft || import.meta.env.DEV);
}

/** Listings and feeds always exclude drafts. */
export function getAllPosts() {
	return getCollection("post", ({ data }) => data.showOnSite && !data.draft);
}

export function groupPostsByYear(posts: Post[]) {
	return Object.groupBy(posts, ({ data }) => String(data.publishDate.getUTCFullYear()));
}

function getAllTags(posts: Post[]) {
	return posts.flatMap(({ data }) => data.tags);
}

export function getUniqueTags(posts: Post[]) {
	return [...new Set(getAllTags(posts))];
}

export function getUniqueTagsWithCount(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const tag of getAllTags(posts)) {
		counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts].sort((a, b) => b[1] - a[1]);
}
