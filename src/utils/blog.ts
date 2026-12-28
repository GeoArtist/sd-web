import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";
import sharp from "sharp";
import { z } from "zod";
import { defaultLocale, type Locale } from "@/i18n/routing";
import { getContentPath } from "@/utils/paths";
import { isPublished, pagesFor, POST_FILE } from "@/utils/publishedPosts";
import {
  BlogImageSizes,
  BlogPost,
  BlogPostMeta,
  BlogPostThumbnail,
} from "@/types/blogPost";
import { isSamePicture, leadPicture, withoutPicture } from "@/utils/postCover";
import {
  MAX_PAGE_TITLE,
  POST_TITLE_SUFFIX,
  MAX_PAGE_DESCRIPTION,
  POSTS_PER_PAGE,
} from "@/constants/blog";

const postsDir = (locale: Locale) => getContentPath("blogPosts", locale);
const PUBLIC_DIR = path.join(process.cwd(), "public");

// A broken frontmatter fails the build instead of rendering "undefined" or "Invalid Date"
// YAML gives a Date for a bare date and a string for a quoted one. An empty value
// (`addDate:`) is null: coerced, it would silently become 1 January 1970.
const dateField = z
  .union([z.date(), z.string().min(1)], {
    error: "expected a date (YYYY-MM-DD)",
  })
  .pipe(z.coerce.date({ error: "expected a date (YYYY-MM-DD)" }));

export const frontmatterSchema = z.object({
  id: z.number().int().optional(),
  title: z.string().min(1),
  // for a long title: a shorter one, shown by search engines and in the browser tab
  seoTitle: z
    .string()
    .min(1)
    .max(MAX_PAGE_TITLE - POST_TITLE_SUFFIX.length)
    .optional(),
  // for a long summary: a shorter one for search engines
  seoDescription: z.string().min(1).max(MAX_PAGE_DESCRIPTION).optional(),
  addDate: dateField,
  // empty or absent: the post was not changed since it was added
  modifyDate: dateField.nullish(),
  keywords: z.array(z.string()).default([]),
  summary: z.string().default(""),
  thumbnail: z.string().startsWith("/").optional(),
  thumbnailAlt: z.string().optional(),
  draft: z.boolean().default(false),
});

type Frontmatter = z.infer<typeof frontmatterSchema>;

type PostFile = { fileName: string; format: BlogPost["format"] };

// slug -> file; `.md` is plain Markdown, `.mdx` may also use JSX components
function listPostFiles(locale: Locale): Map<string, PostFile> {
  const files = new Map<string, PostFile>();
  for (const fileName of fs.readdirSync(postsDir(locale))) {
    const match = fileName.match(POST_FILE);
    if (!match) continue;
    const [, slug, format] = match;
    if (files.has(slug)) {
      throw new Error(`Blog post "${slug}" exists as both .md and .mdx`);
    }
    files.set(slug, { fileName, format: format as PostFile["format"] });
  }
  return files;
}

/**
 * The picture in the language of the page. One with Polish words may have an English copy
 * under `public/images/en/`, at the same path; the posts name the Polish one in both languages.
 */
function pictureIn(locale: Locale, src: string): string {
  if (locale === defaultLocale) return src;
  const translated = src.replace(/^\/images\//, `/images/${locale}/`);
  return fs.existsSync(path.join(PUBLIC_DIR, translated)) ? translated : src;
}

async function readImageSize(slug: string, src: string) {
  const filePath = path.join(PUBLIC_DIR, src);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Blog post "${slug}": image not found: public${src}`);
  }
  const { width, height } = await sharp(filePath).metadata();
  return { width: width ?? 0, height: height ?? 0 };
}

// Local images referenced as ![alt](/path.jpg "optional title") in the body
async function readBodyImages(
  slug: string,
  content: string,
  locale: Locale,
): Promise<BlogImageSizes> {
  const srcs = new Set(
    [...content.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g)].map((match) => match[1]),
  );
  const entries = await Promise.all(
    [...srcs].map(async (src) => {
      const shown = pictureIn(locale, src);
      return [
        src,
        { src: shown, ...(await readImageSize(slug, shown)) },
      ] as const;
    }),
  );
  return Object.fromEntries(entries);
}

async function readThumbnail(
  slug: string,
  frontmatter: Frontmatter,
  locale: Locale,
): Promise<BlogPostThumbnail | undefined> {
  if (!frontmatter.thumbnail) return undefined;

  const src = pictureIn(locale, frontmatter.thumbnail);
  return {
    src,
    alt: frontmatter.thumbnailAlt ?? frontmatter.title,
    ...(await readImageSize(slug, src)),
  };
}

/**
 * The picture under the title and the text without it. Many posts open with the same
 * picture as their thumbnail: that one, larger and better described, becomes the cover
 * and leaves the text, or the reader would see it twice.
 */
async function readCover(
  slug: string,
  content: string,
  thumbnail: BlogPostThumbnail | undefined,
  locale: Locale,
): Promise<Pick<BlogPost, "content" | "cover">> {
  const lead = leadPicture(content);
  const src = lead && pictureIn(locale, lead.src);
  if (
    !lead ||
    !src ||
    !thumbnail ||
    !(await isSamePicture(thumbnail.src, src))
  ) {
    return { content, cover: thumbnail };
  }
  const size = await readImageSize(slug, src);
  return {
    content: withoutPicture(content, lead.markdown),
    cover: { src, alt: lead.alt || thumbnail.alt, ...size },
  };
}

type Draft = { draft: boolean };
type ReadMeta = BlogPostMeta & Draft;

// The list needs no more than this: the pictures of the text are measured and compared
// only for the post that is shown.
const readPostMeta = cache(
  async (
    slug: string,
    locale: Locale,
  ): Promise<{
    meta: ReadMeta;
    content: string;
    format: BlogPost["format"];
  } | null> => {
    // Only known file names: the slug comes from the URL and must not become an arbitrary path
    const file = listPostFiles(locale).get(slug);
    if (!file) return null;

    const filePath = path.join(postsDir(locale), file.fileName);
    const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
    const parsed = frontmatterSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(
        `Blog post "${slug}": invalid frontmatter\n${z.prettifyError(parsed.error)}`,
      );
    }
    const frontmatter = parsed.data;
    const thumbnail = await readThumbnail(slug, frontmatter, locale);

    const meta = {
      slug,
      id: frontmatter.id,
      title: frontmatter.title,
      seoTitle: frontmatter.seoTitle,
      seoDescription: frontmatter.seoDescription,
      addDate: frontmatter.addDate,
      modifyDate: frontmatter.modifyDate ?? frontmatter.addDate,
      keywords: frontmatter.keywords,
      summary: frontmatter.summary,
      thumbnail,
      draft: frontmatter.draft,
    };
    return { meta, content, format: file.format };
  },
);

const readPost = cache(
  async (slug: string, locale: Locale): Promise<(BlogPost & Draft) | null> => {
    const file = await readPostMeta(slug, locale);
    if (!file) return null;
    const { meta, content, format } = file;
    return {
      ...meta,
      ...(await readCover(slug, content, meta.thumbnail, locale)),
      format,
      images: await readBodyImages(slug, content, locale),
    };
  },
);

/**
 * Published posts without their body, newest first.
 */
export const getAllPostsMeta = cache(
  async (locale: Locale): Promise<BlogPostMeta[]> => {
    const posts = await Promise.all(
      [...listPostFiles(locale).keys()].map(
        async (slug) => (await readPostMeta(slug, locale))!.meta,
      ),
    );
    return posts
      .filter(isPublished)
      .sort(
        (a, b) =>
          b.addDate.getTime() - a.addDate.getTime() ||
          (b.id ?? 0) - (a.id ?? 0),
      )
      .map(({ draft: _draft, ...meta }) => meta);
  },
);

/**
 * A single published post, or null when the slug does not exist.
 */
export async function getPost(
  slug: string,
  locale: Locale,
): Promise<BlogPost | null> {
  const post = await readPost(slug, locale);
  if (!post || !isPublished(post)) return null;
  const { draft: _draft, ...rest } = post;
  return rest;
}

/**
 * One page of the post list (1-based), or null when the page does not exist.
 */
export async function getBlogPage(page: number, locale: Locale) {
  const posts = await getAllPostsMeta(locale);
  const totalPages = pagesFor(posts.length);
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;

  const start = (page - 1) * POSTS_PER_PAGE;
  return {
    posts: posts.slice(start, start + POSTS_PER_PAGE),
    currentPage: page,
    totalPages,
  };
}
