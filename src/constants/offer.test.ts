import { describe, expect, test } from "vite-plus/test";
import { legalBasisLinks } from "@/constants/legalBasisLinks";
import { pagesMetadata } from "@/constants/metatags";
import { OfferCategories, offerServices } from "@/constants/offerCategories";
import { getOfferContent } from "@/utils/markdownParser";

// The offer is spread over a list of services, content files, metadata and a list
// of legal acts. A service missing from one of them breaks its page at build time
// or, worse, at request time: these tests name the gap.

describe("offer data", () => {
  test("paths of the services are unique", () => {
    const paths = offerServices.map((offer) => offer.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  test("every service belongs to a category of the menu", () => {
    const listed = OfferCategories.flatMap(
      (category) => category.subcategories,
    );
    expect(listed).toHaveLength(offerServices.length);
  });

  test("the first page of every category is one of its services", () => {
    for (const category of OfferCategories) {
      expect(
        category.subcategories.map((offer) => offer.path),
        category.name,
      ).toContain(category.mainCategoryPage);
    }
  });

  test.each(offerServices.map((offer) => [offer.path, offer] as const))(
    "%s has metadata, a picture with a description and a content file",
    async (_path, offer) => {
      const metadata = pagesMetadata[`${offer.category}/${offer.path}`];
      expect(metadata?.title).toBeTruthy();
      expect(metadata?.description).toBeTruthy();
      expect(offer.imgAlt).toBeTruthy();

      const content = await getOfferContent(
        offer.mdFileName,
        `offer/${offer.category}`,
      );
      expect(content?.title).toBeTruthy();
      expect(Array.isArray(content?.description)).toBe(true);
      expect(content?.description.length).toBeGreaterThan(0);

      // every legal act named in the file needs a link
      const known = legalBasisLinks.map((basis) => basis.name);
      for (const act of content?.legalBasis ?? []) {
        expect(known, `${offer.mdFileName}: ${act}`).toContain(act);
      }
      // bold markers come in pairs
      for (const line of content?.description ?? []) {
        expect(line.split("**").length % 2, line).toBe(1);
      }
    },
  );

  test("a service that does not exist has no content", async () => {
    expect(await getOfferContent("nie-ma", "offer/gis")).toBeNull();
  });
});

describe("page metadata", () => {
  test.each(Object.entries(pagesMetadata))(
    "%s: the description fits a search result",
    (_key, metadata) => {
      const description = String(metadata.description);
      expect(description.length).toBeGreaterThanOrEqual(50);
      expect(description.length).toBeLessThanOrEqual(160);
    },
  );

  test("titles are unique", () => {
    const titles = Object.values(pagesMetadata).map((item) => item.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
