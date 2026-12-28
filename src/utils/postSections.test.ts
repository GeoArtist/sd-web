import { remark } from "remark";
import { describe, expect, test } from "vite-plus/test";
import { locales } from "@/i18n/routing";
import { getAllPostsMeta, getPost } from "./blog";
import { outlinePost, remarkSectionIds, slugify } from "./postSections";

describe("outlinePost", () => {
  test("lists the headings without emoji, with ids that are safe in an address", () => {
    const { sections } = outlinePost(
      "### 🇵🇱 W jakich formatach: `GML`\n\ntekst\n\n### Źródła 📚\n\n#### Niższy\n",
    );
    expect(sections).toEqual([
      { id: "w-jakich-formatach-gml", title: "W jakich formatach: GML" },
      { id: "zrodla", title: "Źródła" },
    ]);
  });

  test("the same heading twice gets two ids", () => {
    const { sections } = outlinePost("### Test\n\n### Test\n");
    expect(sections.map(({ id }) => id)).toEqual(["test", "test-2"]);
    // also when a heading already reads like a numbered one
    expect(
      outlinePost("### Test 2\n\n### Test\n\n### Test\n").sections.map(
        ({ id }) => id,
      ),
    ).toEqual(["test-2", "test", "test-3"]);
  });

  test("a heading inside a code block is not a section", () => {
    expect(outlinePost("```md\n### Nie\n```\n").sections).toEqual([]);
  });

  test("counts the time of reading, never less than a minute", () => {
    expect(outlinePost("słowo").minutes).toBe(1);
    expect(outlinePost("słowo ".repeat(1000)).minutes).toBe(5);
  });
});

test("slugify keeps Polish words readable", () => {
  expect(slugify("Żółta łódź – ściąga!")).toBe("zolta-lodz-sciaga");
});

test("the plugin puts the same ids on the headings of the text", async () => {
  const tree = remark().parse("### Pierwszy\n\n### Drugi\n\n#### Niższy\n");
  remarkSectionIds()(
    tree as Parameters<ReturnType<typeof remarkSectionIds>>[0],
  );
  expect(
    tree.children
      .slice(0, 2)
      .map(
        (node) => (node.data as { hProperties: { id: string } }).hProperties.id,
      ),
  ).toEqual(["pierwszy", "drugi"]);
  // sections of the page: right under its h1
  expect(tree.children.map((node) => "depth" in node && node.depth)).toEqual([
    2, 2, 3,
  ]);
});

test.each(locales)(
  "every post (%s) has sections with unique ids",
  async (locale) => {
    for (const { slug } of await getAllPostsMeta(locale)) {
      const { sections } = outlinePost((await getPost(slug, locale))!.content);
      expect(sections.length, slug).toBeGreaterThan(1);
      expect(new Set(sections.map(({ id }) => id)).size, slug).toBe(
        sections.length,
      );
      for (const { id, title } of sections) {
        expect(id, slug).toMatch(/^[a-z0-9-]+$/);
        expect(title, slug).not.toBe("");
      }
    }
  },
);
