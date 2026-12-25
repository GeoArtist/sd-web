import { describe, expect, test } from "vite-plus/test";
import { regulations } from "@/constants/regulations";
import { getSelectedContentHTML } from "./markdownParser";

describe("getSelectedContentHTML", () => {
  test.each(regulations.map((item) => item.mdFileName))(
    "renders the document %s to HTML that starts with its title",
    async (fileName) => {
      const html = await getSelectedContentHTML(fileName, "regulations");
      expect(html).toMatch(/^<h1>[^<]+<\/h1>/);
      // remark-html sanitises: no scripts or inline handlers reach the page
      expect(html).not.toMatch(/<script|onerror=|javascript:/i);
      // no template placeholders left in the published text
      expect(html).not.toMatch(/\[adres [^\]]*\]/);
    },
  );

  test("returns an empty string for a file that does not exist", async () => {
    expect(await getSelectedContentHTML("nie-ma", "regulations")).toBe("");
  });
});
