import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vite-plus/test";
import { regulations } from "@/constants/regulations";
import { stages } from "@/components/TerrainInspector/stages";
import { offerTiles } from "@/constants/homeOfferTiles";
import { legalBasisLinks } from "@/constants/legalBasisLinks";
import { featureCards } from "@/constants/featureCards";
import { offerServices } from "@/constants/offerCategories";
import { pageKeys, pageMetadata } from "@/constants/metatags";
import { technologyGroups } from "@/constants/technologies";
import { serviceHref } from "@/constants/offerNav";
import { internalPath, localizePath } from "@/i18n/paths";
import { pathnames } from "@/i18n/routing";
import { isArrival, visitorLocale } from "@/i18n/visitorLocale";
import en from "@/messages/en.json";
import pl from "@/messages/pl.json";

describe("addresses", () => {
  test("Polish ones stay as they are", () => {
    for (const path of ["/", "/kontakt", "/blog/strona/2", "/blog/x?a=1#b"]) {
      expect(localizePath(path, "pl")).toBe(path);
    }
  });

  test.each([
    ["/", "/en"],
    ["/?a=1", "/en?a=1"],
    ["/kontakt#form", "/en/contact#form"],
    ["/blog/strona/2", "/en/blog/page/2"],
    ["/blog/3-dtm-dsm-ndsm", "/en/blog/3-dtm-dsm-ndsm"],
    ["/oferta/gis/ai-w-gis", "/en/services/gis/ai-in-gis"],
  ])("%s is %s in English", (polish, english) => {
    expect(localizePath(polish, "en")).toBe(english);
  });

  test("anything but a path of the site is left alone", () => {
    for (const href of [
      "#oferta",
      "mailto:a@b.pl",
      "https://x.pl/kontakt",
      "//x.pl",
    ]) {
      expect(localizePath(href, "en")).toBe(href);
    }
  });

  test("the public and the inner address give the same Polish path", () => {
    for (const path of ["/", ...Object.keys(pathnames)]) {
      const page = path.replace("[page]", "3");
      expect(internalPath(localizePath(page, "en"))).toBe(page);
      expect(internalPath(page)).toBe(page);
      for (const locale of ["pl", "en"]) {
        expect(internalPath(`/${locale}${page === "/" ? "" : page}`)).toBe(
          page,
        );
      }
    }
    expect(internalPath("/english")).toBe("/english");
  });

  test("every service and document has an English address of its own", () => {
    const paths = [
      ...offerServices.map(({ category, path }) => serviceHref(category, path)),
      ...regulations.map(({ path }) => `/regulaminy/${path}`),
    ];
    for (const path of paths) expect(pathnames, path).toHaveProperty([path]);
    const english = Object.values(pathnames).map((item) => item.en);
    expect(new Set(english).size).toBe(english.length);
  });
});

describe("language of the home page on a first visit", () => {
  test.each([
    [undefined, "pl-PL,pl;q=0.9,en;q=0.8", "pl"],
    [undefined, "en-GB,en;q=0.9,pl;q=0.5", "pl"],
    [undefined, "de-DE,de;q=0.9,en;q=0.8", "en"],
    [undefined, "en,pl;q=0", "en"],
    [undefined, "*", "pl"],
    [undefined, null, "pl"],
    ["pl", "en-US", "pl"],
    ["en", "pl-PL", "en"],
    ["xx", "en-US", "en"],
  ])("picked %s, browser %s: %s", (picked, header, expected) => {
    expect(visitorLocale(picked, header)).toBe(expected);
  });
});

test.each([
  [{}, true],
  [{ "sec-fetch-site": "none", "sec-fetch-dest": "document" }, true],
  [{ "sec-fetch-site": "cross-site", "sec-fetch-dest": "document" }, true],
  [{ "sec-fetch-site": "same-origin", "sec-fetch-dest": "document" }, false],
  [{ "sec-fetch-site": "same-origin", "sec-fetch-dest": "empty" }, false],
  // browsers without the headers above
  [{ referer: "https://www.google.com/" }, true],
  [{ referer: "https://soft-data.pl/kontakt" }, false],
])("headers %o: the visitor has just come: %s", (headers, expected) => {
  expect(isArrival(new Headers({ host: "soft-data.pl", ...headers }))).toBe(
    expected,
  );
});

test("both languages have the same messages with the same placeholders", () => {
  const flat = (value: unknown, key = ""): [string, string][] =>
    typeof value === "string"
      ? [
          [
            key,
            [...value.matchAll(/(?<!(?:one|other) )\{\w+|<\w+>/g)]
              .map(String)
              .sort()
              .join(),
          ],
        ]
      : Object.entries(value as object).flatMap(([name, item]) =>
          flat(item, `${key}.${name}`),
        );
  expect(Object.fromEntries(flat(en))).toEqual(Object.fromEntries(flat(pl)));
});

/** Polish names that stay as they are in English texts. */
const POLISH_NAMES = /Dąbrowskiej|Puławy|Łódź/g;
const POLISH_LETTERS = /[ąćęłńóśźż]/i;

/** Every `en` value anywhere in the data. */
function englishIn(value: unknown): string[] {
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, item]) =>
    key === "en" && typeof item === "string" ? [item] : englishIn(item),
  );
}

test("no Polish is left in the English messages and content", () => {
  const folder = "src/content/en";
  const texts: [string, string][] = [
    ["messages", JSON.stringify(en)],
    [
      "constants",
      englishIn([
        offerServices,
        featureCards,
        offerTiles,
        legalBasisLinks,
        stages,
        technologyGroups,
      ]).join("\n"),
    ],
    ...pageKeys.map((key): [string, string] => [
      key,
      JSON.stringify(pageMetadata(key, "en")),
    ]),
    ...fs
      .readdirSync(folder, { recursive: true, encoding: "utf8" })
      .filter((file) => /\.mdx?$/.test(file))
      .map((file): [string, string] => [
        file,
        fs.readFileSync(path.join(folder, file), "utf8"),
      ]),
  ];
  for (const [name, text] of texts) {
    const polish = text
      .replace(POLISH_NAMES, "")
      .split("\n")
      .filter((line) => POLISH_LETTERS.test(line));
    expect(polish, name).toEqual([]);
  }
});
