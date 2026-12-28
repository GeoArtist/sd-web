import { remark } from "remark";
import { describe, expect, test } from "vite-plus/test";
import { locales } from "@/i18n/routing";
import { getAllPostsMeta, getPost } from "./blog";
import { isSamePicture, leadPicture, withoutPicture } from "./postCover";

describe("leadPicture", () => {
  test("is the first picture above the first section", () => {
    expect(leadPicture('Wstęp\n\n![opis](/a.jpg "full")\n\n### Dalej')).toEqual(
      {
        markdown: '![opis](/a.jpg "full")',
        alt: "opis",
        src: "/a.jpg",
      },
    );
    expect(
      leadPicture("Wstęp\n\n### Dalej\n\n![opis](/a.jpg)"),
    ).toBeUndefined();
  });
});

describe("withoutPicture", () => {
  const picture = "![a](/a.jpg)";

  test("of two rules around the picture one stays", () => {
    const text = `Wstęp\n\n---\n\n${picture}\n\n____\n\n### Dalej`;
    expect(withoutPicture(text, picture)).toMatch(/^Wstęp\n\n---\s+### Dalej$/);
  });

  test("also in a file saved with Windows line ends", () => {
    const text = `Wstęp\r\n\r\n---\r\n\r\n${picture}\r\n\r\n---\r\n\r\nDalej`;
    expect(withoutPicture(text, picture).match(/---/g)).toHaveLength(1);
  });

  test("a single rule stays where it is", () => {
    const after = withoutPicture(
      `Wstęp\n\n${picture}\n\n---\n\nTekst`,
      picture,
    );
    expect(after).toMatch(/^Wstęp\s+---\s+Tekst$/);
    const before = withoutPicture(
      `Wstęp\n\n---\n\n${picture}\n\nTekst`,
      picture,
    );
    expect(before).toMatch(/^Wstęp\s+---\s+Tekst$/);
  });
});

test.each(locales)("no post (%s) has two rules in a row", async (locale) => {
  for (const { slug } of await getAllPostsMeta(locale)) {
    const { children } = remark().parse((await getPost(slug, locale))!.content);
    const twice = children.some(
      (node, index) =>
        node.type === "thematicBreak" &&
        children[index + 1]?.type === "thematicBreak",
    );
    expect(twice, slug).toBe(false);
  }
});

test("the same picture is recognised in another size", async () => {
  const thumbnails = "/images/blog/thumbnails";
  const pictures = "/images/blog/images";
  expect(
    await isSamePicture(
      `${thumbnails}/ai-context-memory-thumbnail.jpg`,
      `${pictures}/21/ai-context-memory-hero.jpg`,
    ),
  ).toBe(true);
  expect(
    await isSamePicture(
      `${thumbnails}/dtm-dsm-ndsm-thumbnail.jpg`,
      `${pictures}/3/compare_terrain_models.jpg`,
    ),
  ).toBe(false);
});

test.each(locales)("no post (%s) shows its cover again", async (locale) => {
  for (const { slug, thumbnail } of await getAllPostsMeta(locale)) {
    const post = (await getPost(slug, locale))!;
    const lead = leadPicture(post.content);
    if (!lead || !thumbnail) continue;
    expect(await isSamePicture(thumbnail.src, lead.src), slug).toBe(false);
  }
});
