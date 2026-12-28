import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, test, vi } from "vite-plus/test";
import nextConfig from "../../next.config";
import { featureCards } from "@/constants/featureCards";
import { offerTiles } from "@/constants/homeOfferTiles";
import { ariaCurrent, isCurrent, mainMenuLinks } from "@/constants/mainMenu";
import { offerServices } from "@/constants/offerCategories";
import {
  categoryHref,
  offerCategoryNav,
  serviceHref,
} from "@/constants/offerNav";
import { getBlogPage } from "@/utils/blog";
import { countBlogPages } from "@/utils/publishedPosts";

const servicePages = new Set(
  offerServices.map((offer) => serviceHref(offer.category, offer.path)),
);

describe("links into the offer", () => {
  test("every category opens at one of its services", () => {
    for (const { slug } of offerCategoryNav) {
      expect(servicePages, slug).toContain(categoryHref(slug));
    }
  });

  test.each(offerTiles.map((tile) => [tile.title.pl, tile.href]))(
    "the home tile %s leads to a service",
    (_title, href) => {
      expect(servicePages).toContain(href);
    },
  );

  test("the redirects of /oferta lead to services", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const offerRedirects = redirects.filter((redirect) =>
      redirect.source.startsWith("/oferta"),
    );
    // /oferta itself and one per category
    expect(offerRedirects).toHaveLength(offerCategoryNav.length + 1);
    for (const { source, destination } of offerRedirects) {
      expect(servicePages, source).toContain(destination);
    }
    for (const { slug } of offerCategoryNav) {
      expect(
        offerRedirects.find((item) => item.source === `/oferta/${slug}`)
          ?.destination,
      ).toBe(categoryHref(slug));
    }
  });
});

describe("pages of the blog list", () => {
  test("only those past the last one are redirected, to the last one", async () => {
    const { totalPages } = (await getBlogPage(1, "pl"))!;
    const redirect = (await nextConfig.redirects!()).find(({ source }) =>
      source.startsWith("/blog/strona/:page"),
    )!;
    expect(redirect.destination).toBe(`/blog/strona/${totalPages}`);
    const number = new RegExp(`^${/\((.*)\)$/.exec(redirect.source)![1]}$`);
    for (let page = 1; page <= totalPages; page++) {
      expect(String(page)).not.toMatch(number);
    }
    for (const page of [totalPages + 1, totalPages * 10 + 1, 99]) {
      expect(String(page)).toMatch(number);
    }
    for (const page of ["0", "04", "abc", "2x"]) {
      expect(page).not.toMatch(number);
    }
  });

  test("a draft is recognised however YAML writes it", () => {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
    const posts = ["true", "True", "true # szkic", ...Array(9).fill("false")];
    posts.forEach((draft, index) =>
      fs.writeFileSync(
        path.join(folder, `${index}.md`),
        `---\ntitle: x\ndraft: ${draft}\n---\ndraft: true\n`,
      ),
    );
    try {
      vi.stubEnv("NODE_ENV", "production");
      expect(countBlogPages(folder)).toBe(1);
      vi.stubEnv("NODE_ENV", "development");
      expect(countBlogPages(folder)).toBe(2);
    } finally {
      vi.unstubAllEnvs();
      fs.rmSync(folder, { recursive: true });
    }
  });
});

describe("main menu", () => {
  const offer = mainMenuLinks.find((link) => link.hasOfferDropdown)!;
  const about = mainMenuLinks.find((link) => link.href === "/o-nas")!;

  test("a link without a section is current only on its own page", () => {
    expect(isCurrent(about, "/o-nas")).toBe(true);
    expect(isCurrent(about, "/o-nas/x")).toBe(false);
    expect(ariaCurrent(about, "/o-nas")).toBe("page");
    expect(ariaCurrent(about, "/")).toBeUndefined();
  });

  test("a section link is the page only at its own address", () => {
    expect(ariaCurrent(offer, offer.href)).toBe("page");
    expect(ariaCurrent(offer, "/oferta/gis/geoportale")).toBe("true");
    expect(ariaCurrent(offer, "/kontakt")).toBeUndefined();
  });
});

// The gliding highlight of a list gets one anchor per item from a Sass loop: an item
// beyond the count would have no highlight, without any error.
describe("counts shared with the styles", () => {
  const sassNumber = (file: string, name: string) =>
    Number(
      new RegExp(`\\$${name}:\\s*(\\d+)`).exec(
        fs.readFileSync(file, "utf8"),
      )?.[1],
    );

  test("the feature cards of the home page", () => {
    expect(
      sassNumber(
        "src/app/components/HomeFeatures/HomeFeatures.module.scss",
        "count",
      ),
    ).toBe(featureCards.length);
  });
});
