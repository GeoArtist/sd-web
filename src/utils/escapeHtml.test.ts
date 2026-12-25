import { describe, expect, test } from "vite-plus/test";
import { escapeHtml } from "./escapeHtml";

describe("escapeHtml", () => {
  test("escapes every character that is special in HTML", () => {
    expect(escapeHtml(`<b title="x" data-y='z'>Tom & Jerry</b>`)).toBe(
      "&lt;b title=&quot;x&quot; data-y=&#39;z&#39;&gt;Tom &amp; Jerry&lt;/b&gt;",
    );
  });

  test("escapes an ampersand once, also in an existing entity", () => {
    expect(escapeHtml("&lt;")).toBe("&amp;lt;");
  });

  test("leaves plain text, Polish letters and line breaks unchanged", () => {
    const text = "Zażółć gęślą jaźń\nlinia 2";
    expect(escapeHtml(text)).toBe(text);
  });

  test("returns an empty string for an empty string", () => {
    expect(escapeHtml("")).toBe("");
  });
});
