// Which posts are published. Apart from blog.ts and without the aliases of the project,
// because next.config.ts reads it too (the redirect of pages past the last one).
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { POSTS_PER_PAGE } from "../constants/blog";

export const POST_FILE = /^(.+)\.(mdx?)$/;

/** Drafts are visible in `next dev` only. */
export function isPublished(post: { draft: boolean }): boolean {
  return !post.draft || process.env.NODE_ENV !== "production";
}

/** How many pages of the list this many posts take. */
export const pagesFor = (posts: number) =>
  Math.max(1, Math.ceil(posts / POSTS_PER_PAGE));

/** Number of pages of the blog list, from the files of the posts alone. */
export function countBlogPages(folder: string): number {
  const published = fs
    .readdirSync(folder)
    .filter((name) => POST_FILE.test(name))
    .map(
      (name) => matter(fs.readFileSync(path.join(folder, name), "utf8")).data,
    )
    .filter(({ draft }) => isPublished({ draft: draft === true }));
  return pagesFor(published.length);
}
