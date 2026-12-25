import { describe, expect, test } from "vite-plus/test";
import { serializeJsonLd } from "./jsonLd";

describe("serializeJsonLd", () => {
  const hostile = {
    headline: "x</script><script>alert(1)</script>",
    nested: { text: "a < b", list: ["<!--", "<img>"] },
  };

  test("leaves no `<` in the output, so a script element cannot be closed", () => {
    const output = serializeJsonLd(hostile);
    expect(output).not.toContain("<");
    expect(output).toContain("\\u003c/script>");
  });

  test("parses back to the same data", () => {
    expect(JSON.parse(serializeJsonLd(hostile))).toEqual(hostile);
  });

  test("drops undefined fields, as JSON does", () => {
    expect(serializeJsonLd({ a: 1, b: undefined })).toBe('{"a":1}');
  });
});
