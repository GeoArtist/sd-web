import { describe, expect, test } from "vite-plus/test";
import { groupDescriptionLines, parseDescriptionLine } from "./offerText";

describe("parseDescriptionLine", () => {
  test("a plain line is one paragraph part", () => {
    expect(parseDescriptionLine("Zwykły tekst.")).toEqual({
      isListItem: false,
      parts: [{ text: "Zwykły tekst.", bold: false }],
    });
  });

  test("a leading dash marks a list item and is removed", () => {
    expect(parseDescriptionLine("-   punkt listy")).toEqual({
      isListItem: true,
      parts: [{ text: "punkt listy", bold: false }],
    });
  });

  test("text between double asterisks is bold", () => {
    expect(parseDescriptionLine("- **Nazwa** — opis **ważny**.").parts).toEqual(
      [
        { text: "Nazwa", bold: true },
        { text: " — opis ", bold: false },
        { text: "ważny", bold: true },
        { text: ".", bold: false },
      ],
    );
  });

  test("a dash inside the text does not make a list item", () => {
    expect(parseDescriptionLine("od A - do B").isListItem).toBe(false);
  });
});

describe("groupDescriptionLines", () => {
  test("joins consecutive list items into one list", () => {
    const blocks = groupDescriptionLines([
      "Wstęp.",
      "- pierwszy,",
      "- drugi.",
      "Zakończenie.",
      "- osobna lista.",
    ]);
    expect(blocks.map((block) => block.type)).toEqual([
      "paragraph",
      "list",
      "paragraph",
      "list",
    ]);
    expect(blocks[1]).toEqual({
      type: "list",
      items: [
        [{ text: "pierwszy,", bold: false }],
        [{ text: "drugi.", bold: false }],
      ],
    });
  });

  test("returns nothing for an empty description", () => {
    expect(groupDescriptionLines([])).toEqual([]);
  });
});
