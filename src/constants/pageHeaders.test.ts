import { describe, expect, test } from "vite-plus/test";
import { pageHeaderFor } from "./pageHeaders";

describe("pageHeaderFor", () => {
  test("a page of its own is headed by its title", () => {
    for (const path of ["/kontakt", "/regulaminy/polityka-cookies"]) {
      expect(pageHeaderFor(path)?.isHeading, path).toBe(true);
    }
    expect(pageHeaderFor("/blog/strona/2")).toMatchObject({
      title: "nav.blog",
      isHeading: true,
    });
  });

  test("where the content has a heading, the title is none", () => {
    expect(pageHeaderFor("/oferta/gis/geoportale")).toMatchObject({
      title: "nav.offer",
      art: "oferta-gis",
      isHeading: false,
    });
    expect(pageHeaderFor("/blog/jakis-wpis")?.isHeading).toBe(false);
  });

  test("the home page and an unknown category have none", () => {
    for (const path of [
      "/",
      "/oferta/nie-ma/x",
      "/oferta",
      "/oferta/constructor/x",
    ]) {
      expect(pageHeaderFor(path), path).toBeUndefined();
    }
  });
});
