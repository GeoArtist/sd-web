export type TextPart = { text: string; bold: boolean };

export type DescriptionLine = {
  /** A line that starts with a dash is an item of a list. */
  isListItem: boolean;
  parts: TextPart[];
};

/**
 * One line of a service description (frontmatter of content/offer): an optional
 * leading dash marks a list item, `**text**` is set in bold. Nothing else of
 * Markdown is supported there.
 */
export function parseDescriptionLine(line: string): DescriptionLine {
  const isListItem = line.startsWith("-");
  const text = isListItem ? line.replace(/^-\s*/, "") : line;
  const parts = text
    .split("**")
    .map((part, index) => ({ text: part, bold: index % 2 === 1 }))
    .filter((part) => part.text !== "");
  return { isListItem, parts };
}

export type DescriptionBlock =
  | { type: "paragraph"; parts: TextPart[] }
  | { type: "list"; items: TextPart[][] };

/** The lines of a description as blocks: consecutive list items make one list. */
export function groupDescriptionLines(lines: string[]): DescriptionBlock[] {
  const blocks: DescriptionBlock[] = [];
  for (const line of lines) {
    const { isListItem, parts } = parseDescriptionLine(line);
    const last = blocks.at(-1);
    if (!isListItem) blocks.push({ type: "paragraph", parts });
    else if (last?.type === "list") last.items.push(parts);
    else blocks.push({ type: "list", items: [parts] });
  }
  return blocks;
}
