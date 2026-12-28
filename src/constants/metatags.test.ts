import { expect, test } from "vite-plus/test";
import { pageMetadata, withSocialImage } from "./metatags";

test("a picture of the page replaces the logo on the social cards only", () => {
  const plain = pageMetadata("gis/geoportale", "pl");
  const image = { src: "/images/x.jpg", width: 1200, height: 800 };
  const metadata = withSocialImage(plain, image, "opis");
  const url = "https://example.test/images/x.jpg";
  expect(metadata.openGraph?.images).toEqual([
    { url, width: 1200, height: 800, alt: "opis" },
  ]);
  expect(metadata.twitter).toMatchObject({
    card: "summary_large_image",
    images: [url],
  });
  expect(metadata.title).toBe(plain.title);
  expect(metadata.alternates).toEqual(plain.alternates);
});

test("every language version names both versions and points to itself", () => {
  const base = "https://example.test";
  const languages = {
    pl: `${base}/kontakt`,
    en: `${base}/en/contact`,
    "x-default": `${base}/en/contact`,
  };
  const polish = pageMetadata("kontakt", "pl");
  const english = pageMetadata("kontakt", "en");
  expect(polish.alternates).toEqual({ canonical: languages.pl, languages });
  expect(english.alternates).toEqual({ canonical: languages.en, languages });
  expect(english.openGraph).toMatchObject({
    url: languages.en,
    locale: "en_GB",
    alternateLocale: ["pl_PL"],
  });
});
