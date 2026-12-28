import { describe, expect, test } from "vite-plus/test";
import { company } from "@/constants/company";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "./structuredData";

// NEXT_PUBLIC_BASE_URL is https://example.test in the tests (vite.config.ts)
const BASE = "https://example.test";

describe("organizationJsonLd", () => {
  test("describes the company with absolute URLs and its address", () => {
    const data = organizationJsonLd("pl");
    expect(data["@type"]).toBe("LocalBusiness");
    expect(data["@id"]).toBe(`${BASE}/#organization`);
    expect(data.url).toBe(BASE);
    expect(data.logo).toBe(`${BASE}${company.logoPath}`);
    expect(data.telephone).toBe(company.phone);
    expect(data.address.addressLocality).toBe(company.city);
    expect(data.sameAs.every((url) => url.startsWith("https://"))).toBe(true);
  });
});

describe("breadcrumbJsonLd", () => {
  test("numbers the items from 1 and makes their URLs absolute", () => {
    const { itemListElement } = breadcrumbJsonLd("pl", [
      { name: "Strona główna", path: "/" },
      { name: "Blog", path: "/blog/strona/1" },
    ]);
    expect(itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Strona główna", item: BASE },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${BASE}/blog/strona/1`,
      },
    ]);
  });
});

describe("serviceJsonLd", () => {
  test("points to the company instead of repeating it", () => {
    const data = serviceJsonLd("pl", {
      name: "Geoportale",
      category: "GIS",
      path: "/oferta/gis/geoportale",
    });
    expect(data.provider).toEqual({ "@id": `${BASE}/#organization` });
    expect(data.url).toBe(`${BASE}/oferta/gis/geoportale`);
    expect(data.image).toBeUndefined();
  });
});

describe("blogPostingJsonLd", () => {
  const post = {
    slug: "1-test",
    title: "Tytuł",
    addDate: new Date("2026-01-02T00:00:00Z"),
    modifyDate: new Date("2026-02-03T00:00:00Z"),
    keywords: ["gis", "ai"],
    summary: "",
  };

  test("a headline of over 110 characters gives way to the short title", () => {
    const headline = (length: number, seoTitle?: string) =>
      blogPostingJsonLd({ ...post, title: "x".repeat(length), seoTitle }, "pl")
        .headline;
    expect(headline(110, "Krótki")).toBe("x".repeat(110));
    expect(headline(111, "Krótki")).toBe("Krótki");
    expect(headline(111)).toBe("x".repeat(111));
  });

  test("fills the dates, keywords and URL of the post", () => {
    const data = blogPostingJsonLd(post, "pl");
    expect(data.url).toBe(`${BASE}/blog/1-test`);
    expect(data.datePublished).toBe("2026-01-02T00:00:00.000Z");
    expect(data.dateModified).toBe("2026-02-03T00:00:00.000Z");
    expect(data.keywords).toBe("gis, ai");
  });

  test("leaves out what the post does not have", () => {
    const cover = { src: "/images/cover.jpg", alt: "", width: 1, height: 1 };
    expect(blogPostingJsonLd({ ...post, cover }, "pl").image).toBe(
      "https://example.test/images/cover.jpg",
    );
    const data = blogPostingJsonLd({ ...post, keywords: [] }, "pl");
    expect(data.description).toBeUndefined();
    expect(data.image).toBeUndefined();
    expect(data.keywords).toBeUndefined();
  });
});

test("English pages give English addresses and their language", () => {
  expect(
    breadcrumbJsonLd("en", [{ name: "Contact", path: "/kontakt" }])
      .itemListElement[0].item,
  ).toBe(`${BASE}/en/contact`);
  const service = {
    name: "x",
    category: "GIS",
    path: "/oferta/gis/geoportale",
  };
  expect(serviceJsonLd("en", service)).toMatchObject({
    url: `${BASE}/en/services/gis/geoportals`,
    areaServed: { name: "Poland" },
  });
});
