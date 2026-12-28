import { describe, expect, test } from "vite-plus/test";
import { locales } from "@/i18n/routing";
import {
  MAX_PAGE_DESCRIPTION,
  MAX_PAGE_TITLE,
  POST_TITLE_SUFFIX,
  POSTS_PER_PAGE,
} from "@/constants/blog";
import {
  frontmatterSchema,
  getAllPostsMeta,
  getBlogPage,
  getPost,
} from "./blog";

describe("blog frontmatter", () => {
  const valid = { title: "Tytuł", addDate: new Date("2026-01-02") };

  test("accepts a date as YAML gives it: a Date or a quoted string", () => {
    expect(frontmatterSchema.parse(valid).addDate).toEqual(
      new Date("2026-01-02"),
    );
    expect(
      frontmatterSchema.parse({ ...valid, addDate: "2026-01-02" }).addDate,
    ).toEqual(new Date("2026-01-02"));
  });

  test("refuses an empty or malformed date instead of dating the post 1970", () => {
    for (const addDate of [null, undefined, "", "wczoraj"]) {
      expect(
        frontmatterSchema.safeParse({ ...valid, addDate }).success,
        String(addDate),
      ).toBe(false);
    }
  });

  test("an empty modification date counts as absent", () => {
    expect(
      frontmatterSchema.parse({ ...valid, modifyDate: null }).modifyDate,
    ).toBeNull();
    expect(frontmatterSchema.parse(valid).modifyDate).toBeUndefined();
  });

  test("fills the defaults of the optional fields", () => {
    expect(frontmatterSchema.parse(valid)).toMatchObject({
      keywords: [],
      summary: "",
      draft: false,
    });
  });

  test("a title for search engines is neither empty nor too long", () => {
    const fits = (length: number) =>
      frontmatterSchema.safeParse({ ...valid, seoTitle: "x".repeat(length) })
        .success;
    const longest = MAX_PAGE_TITLE - POST_TITLE_SUFFIX.length;
    expect([0, 1, longest, longest + 1].map(fits)).toEqual([
      false,
      true,
      true,
      false,
    ]);
  });

  test("requires a title", () => {
    expect(frontmatterSchema.safeParse({ ...valid, title: "" }).success).toBe(
      false,
    );
  });
});

describe("blog posts of the repository", () => {
  test("have a title that a search engine shows whole", async () => {
    for (const { slug, title, seoTitle } of await getAllPostsMeta("pl")) {
      const shown = (seoTitle ?? title) + POST_TITLE_SUFFIX;
      expect(
        shown.length,
        `${slug}: add a shorter seoTitle`,
      ).toBeLessThanOrEqual(MAX_PAGE_TITLE);
    }
  });

  test("are listed newest first, each with a real date", async () => {
    const posts = await getAllPostsMeta("pl");
    expect(posts.length).toBeGreaterThan(0);
    for (const [index, post] of posts.entries()) {
      expect(post.addDate.getFullYear(), post.slug).toBeGreaterThan(2000);
      expect(post.modifyDate.getFullYear(), post.slug).toBeGreaterThan(2000);
      if (index > 0) {
        expect(
          posts[index - 1].addDate.getTime(),
          post.slug,
        ).toBeGreaterThanOrEqual(post.addDate.getTime());
      }
    }
  });

  test("are split into pages of a fixed size", async () => {
    const posts = await getAllPostsMeta("pl");
    const first = await getBlogPage(1, "pl");
    expect(first?.totalPages).toBe(Math.ceil(posts.length / POSTS_PER_PAGE));
    expect(first?.posts).toHaveLength(Math.min(posts.length, POSTS_PER_PAGE));

    const last = await getBlogPage(first!.totalPages, "pl");
    expect(last?.posts.at(-1)?.slug).toBe(posts.at(-1)?.slug);
  });

  test("a page outside the range does not exist", async () => {
    const { totalPages } = (await getBlogPage(1, "pl"))!;
    for (const page of [0, -1, 1.5, totalPages + 1, Number.NaN]) {
      expect(await getBlogPage(page, "pl"), String(page)).toBeNull();
    }
  });

  test("a slug is looked up among the post files, never used as a path", async () => {
    expect(await getPost("../regulations/rodo", "pl")).toBeNull();
    expect(await getPost("nie-ma-takiego-wpisu", "pl")).toBeNull();
  });
});

test.each(locales)(
  "posts (%s) have a description that a search engine shows whole",
  async (locale) => {
    for (const { slug, summary, seoDescription } of await getAllPostsMeta(
      locale,
    )) {
      expect(
        (seoDescription ?? summary).length,
        `${slug}: add a shorter seoDescription`,
      ).toBeLessThanOrEqual(MAX_PAGE_DESCRIPTION);
    }
  },
);

describe("the English version of the blog", () => {
  const count = (text: string, pattern: RegExp) =>
    (text.match(pattern) ?? []).length;

  test("has the same posts, with the same dates and pictures", async () => {
    const shared = async (locale: "pl" | "en") =>
      (await getAllPostsMeta(locale)).map((post) => ({
        slug: post.slug,
        id: post.id,
        addDate: post.addDate,
        modifyDate: post.modifyDate,
        thumbnail: post.thumbnail?.src.replace("/images/en/", "/images/"),
      }));
    expect(await shared("en")).toEqual(await shared("pl"));
  });

  test("leaves out no section, picture or table row", async () => {
    for (const { slug } of await getAllPostsMeta("pl")) {
      const [polish, english] = await Promise.all([
        getPost(slug, "pl"),
        getPost(slug, "en"),
      ]);
      const shape = (post: typeof polish) => ({
        headings: count(post!.content, /^#{2,6} /gm),
        rows: count(post!.content, /^\|/gm),
        code: count(post!.content, /^```/gm),
        images: Object.keys(post!.images),
      });
      expect(shape(english), slug).toEqual(shape(polish));
    }
  });

  test("has titles that a search engine shows whole", async () => {
    for (const { slug, title, seoTitle } of await getAllPostsMeta("en")) {
      const shown = (seoTitle ?? title) + POST_TITLE_SUFFIX;
      expect(shown.length, slug).toBeLessThanOrEqual(MAX_PAGE_TITLE);
    }
  });
});
