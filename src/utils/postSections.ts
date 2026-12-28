import { remark } from "remark";
import remarkGfm from "remark-gfm";

/** A part of a post that starts with a `###` heading. */
export type PostSection = { id: string; title: string };

type Node = {
  type: string;
  depth?: number;
  value?: string;
  children?: Node[];
  data?: { hProperties?: Record<string, unknown> };
};

const WORDS_PER_MINUTE = 200;

const textOf = (node: Node): string =>
  node.value ?? (node.children ?? []).map(textOf).join("");

/** The heading without the emoji most of them carry. */
const titleOf = (heading: Node) =>
  textOf(heading)
    .replace(
      /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}]/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();

/** "Bazy danych: ściąga" -> "bazy-danych-sciaga" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, (match) => (/^\p{M}+$/u.test(match) ? "" : "-"))
    .replace(/^-+|-+$/g, "");
}

/** Every `###` heading of a parsed post with its title and an id unique in the post. */
function findSections(tree: Node): (PostSection & { heading: Node })[] {
  const taken = new Set<string>();
  return (tree.children ?? [])
    .filter((node) => node.type === "heading" && node.depth === 3)
    .map((heading) => {
      const title = titleOf(heading);
      const slug = slugify(title) || "rozdzial";
      let id = slug;
      for (let count = 2; taken.has(id); count++) id = `${slug}-${count}`;
      taken.add(id);
      return { heading, title, id };
    });
}

/**
 * Remark plugin: gives the headings the ids that the table of contents links to. The
 * posts start their sections with `###`; on the page they follow its `h1` as `h2`, and
 * the headings inside them move up with them.
 */
export function remarkSectionIds() {
  return (tree: Node) => {
    const sections = findSections(tree);
    for (const node of tree.children ?? []) {
      if (node.type === "heading" && node.depth! > 3) node.depth! -= 1;
    }
    for (const { heading, id } of sections) {
      heading.depth = 2;
      heading.data = {
        ...heading.data,
        // focusable: a link of the table of contents moves the focus there
        hProperties: { ...heading.data?.hProperties, id, tabIndex: -1 },
      };
    }
  };
}

/** The table of contents of a post and the time its text takes to read. */
export function outlinePost(content: string): {
  sections: PostSection[];
  minutes: number;
} {
  const tree = remark().use(remarkGfm).parse(content) as Node;
  const words = textOf({
    type: "root",
    children: (tree.children ?? []).flatMap((node) => [
      node,
      { type: "text", value: " " },
    ]),
  })
    .split(/\s+/)
    .filter(Boolean).length;
  return {
    sections: findSections(tree).map(({ id, title }) => ({ id, title })),
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  };
}
