import { describe, expect, test } from "vite-plus/test";
import { getAllPostsMeta, getPost } from "./blog";
import { isSamePicture, leadPicture } from "./postCover";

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

test("no post shows its cover again in the text", async () => {
  for (const { slug, thumbnail } of await getAllPostsMeta()) {
    const post = (await getPost(slug))!;
    const lead = leadPicture(post.content);
    if (!lead || !thumbnail) continue;
    expect(await isSamePicture(thumbnail.src, lead.src), slug).toBe(false);
  }
});
