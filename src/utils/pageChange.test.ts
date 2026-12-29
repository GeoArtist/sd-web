import { describe, expect, test } from "vite-plus/test";
import { pageChange } from "./pageChange";

const SERVICES = ["/oferta/gis/a", "/oferta/gis/b", "/oferta/uslugi-ai/c"];

describe("pageChange", () => {
  test("pages open with the scan, but for the contact and a post", () => {
    for (const path of [
      "/oferta/gis/a",
      "/technologie",
      "/o-nas",
      "/blog/strona/1",
      "/regulaminy/polityka-cookies",
    ]) {
      const scan = { effect: "scan", back: false };
      expect(pageChange("/", path, false), path).toEqual(scan);
    }
    expect(pageChange("/kontakt", "/", false).effect).toBe("scan");
    expect(pageChange("/", "/kontakt", false).effect).toBe("ping");
    expect(pageChange("/", "/blog/1-wpis", false).effect).toBe("post");
  });

  test("going back reverses the effect of the page that is left", () => {
    expect(pageChange("/kontakt", "/", true)).toEqual({
      effect: "ping",
      back: true,
    });
    expect(pageChange("/", "/technologie", true)).toEqual({
      effect: "scan",
      back: true,
    });
  });

  test("a post closes into its list, by a link too", () => {
    const closed = { effect: "post", back: true };
    expect(pageChange("/blog/1-wpis", "/blog/strona/1", false)).toEqual(closed);
    expect(pageChange("/blog/1-wpis", "/blog/strona/2", true)).toEqual(closed);
  });

  test("pages of the list turn by their number, also through the history", () => {
    const [first, second, tenth] = [1, 2, 10].map((n) => `/blog/strona/${n}`);
    for (const back of [false, true]) {
      expect(pageChange(second, tenth, back)).toEqual({
        effect: "turn",
        back: false,
      });
      expect(pageChange(second, first, back)).toEqual({
        effect: "turn",
        back: true,
      });
    }
  });

  test("services move by the order of the menu", () => {
    const [a, b, c] = SERVICES;
    expect(pageChange(a, c, true, SERVICES)).toEqual({
      effect: "service",
      back: false,
    });
    expect(pageChange(c, b, false, SERVICES)).toEqual({
      effect: "service",
      back: true,
    });
  });
});
