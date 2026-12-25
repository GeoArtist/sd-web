import fs from "node:fs";
import { describe, expect, test } from "vite-plus/test";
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

const servicePages = new Set(
  offerServices.map((offer) => serviceHref(offer.category, offer.path)),
);

describe("links into the offer", () => {
  test("every category opens at one of its services", () => {
    for (const { slug } of offerCategoryNav) {
      expect(servicePages, slug).toContain(categoryHref(slug));
    }
  });

  test.each(offerTiles.map((tile) => [tile.title, tile.href]))(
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

  test("the top bar menu", () => {
    expect(
      sassNumber("src/app/components/MainMenu/MainMenu.module.scss", "items"),
    ).toBe(mainMenuLinks.length);
  });

  test("the feature cards of the home page", () => {
    expect(
      sassNumber(
        "src/app/components/HomeFeatures/HomeFeatures.module.scss",
        "count",
      ),
    ).toBe(featureCards.length);
  });
});
