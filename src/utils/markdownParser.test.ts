import { describe, expect, test } from "vite-plus/test";
import { regulations } from "@/constants/regulations";
import { locales } from "@/i18n/routing";
import {
  getSelectedContentHTML,
  localizeLinks,
  markdownToHtml,
} from "./markdownParser";

describe("getSelectedContentHTML", () => {
  test.each(
    regulations.flatMap((item) =>
      locales.map((locale) => [item.mdFileName, locale] as const),
    ),
  )(
    "renders the document %s (%s) to HTML that starts with its title",
    async (fileName, locale) => {
      const html = await getSelectedContentHTML(
        fileName,
        "regulations",
        locale,
      );
      expect(html).toMatch(/^<h1>[^<]+<\/h1>/);
      // no template placeholders left in the published text
      expect(html).not.toMatch(/\[adres [^\]]*\]/);
    },
  );

  test("returns an empty string for a file that does not exist", async () => {
    expect(await getSelectedContentHTML("nie-ma", "regulations", "pl")).toBe(
      "",
    );
  });
});

test("no script or inline handler gets through", async () => {
  const html = await markdownToHtml(
    "a <script>alert(1)</script> <img src=x onerror=alert(1)> [x](javascript:alert(1))",
  );
  expect(html).toContain("a ");
  expect(html).not.toMatch(/<script|onerror=|javascript:/i);
});

test("links lead to the language of the text, unless Polish is asked for", () => {
  const html = '<a href="/technologie">a</a><a href="/pl/kontakt">b</a>';
  expect(localizeLinks(html, "en")).toBe(
    '<a href="/en/technologies">a</a><a href="/kontakt" hreflang="pl">b</a>',
  );
  expect(localizeLinks('<a href="/pl">', "en")).toBe(
    '<a href="/" hreflang="pl">',
  );
  expect(localizeLinks('<a href="/technologie">', "pl")).toBe(
    '<a href="/technologie">',
  );
});
