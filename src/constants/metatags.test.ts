import { expect, test } from "vite-plus/test";
import { notFoundMetadata, pageMetadata, withSocialImage } from "./metatags";

test("a 404 page takes nothing over from the home page", () => {
  expect(notFoundMetadata("Strony nie znaleziono")).toEqual({
    title: "Strony nie znaleziono | Soft-Data",
    description: null,
    alternates: null,
    openGraph: null,
    twitter: null,
    robots: { index: false },
  });
});

test("a picture of the page replaces the logo on the social cards only", () => {
  const plain = pageMetadata("gis/geoportale");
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
