import { describe, expect, test } from "vite-plus/test";
import { pageHeaderFor } from "./pageHeaders";

const services = ["/oferta/gis/geoportale"];
const header = (path: string) => pageHeaderFor(path, services);

describe("pageHeaderFor", () => {
  test("a page of its own is headed by its title", () => {
    expect(header("/kontakt")).toMatchObject({
      title: "Kontakt",
      isHeading: true,
    });
    expect(header("/regulaminy/polityka-cookies")?.isHeading).toBe(true);
    expect(header("/blog/strona/2")).toMatchObject({
      title: "Blog",
      isHeading: true,
    });
  });

  test("where the content has a heading, the title is none", () => {
    expect(header("/oferta/gis/geoportale")).toMatchObject({
      title: "Oferta",
      art: "oferta-gis",
      isHeading: false,
    });
    expect(header("/blog/jakis-wpis")?.isHeading).toBe(false);
  });

  // the 404 page of the blog has its own h1
  test.each(["/blog/strona/abc", "/blog/strona/0", "/blog/strona/04"])(
    "%s is not headed by the title of the list",
    (path) => expect(header(path)?.isHeading).toBe(false),
  );

  // the 404 page of the site is built without a header: one must not appear in the browser
  test.each([
    "/",
    "/nie-ma",
    "/oferta/gis/nie-ma",
    "/blog/a/b",
    "/blog/strona/1/x",
  ])("%s has no header", (path) => expect(header(path)).toBeUndefined());
});
