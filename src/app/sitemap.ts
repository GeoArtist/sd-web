import type { MetadataRoute } from "next";
import { offerServices } from "@/constants/offerCategories";
import { serviceHref } from "@/constants/offerNav";
import { regulations } from "@/constants/regulations";
import { blogPageHref } from "@/constants/blog";
import { languageVersions } from "@/constants/metatags";
import { absoluteUrl } from "@/constants/site";
import { localizePath } from "@/i18n/paths";
import { type Locale, locales } from "@/i18n/routing";
import { getAllPostsMeta, getBlogPage } from "@/utils/blog";

/** Pages of one language, by their Polish paths. */
async function pagesIn(locale: Locale) {
  const posts = await getAllPostsMeta(locale);
  const { totalPages } = (await getBlogPage(1, locale))!;
  const lastPostChange = posts.reduce<Date | undefined>(
    (latest, post) =>
      !latest || post.modifyDate > latest ? post.modifyDate : latest,
    undefined,
  );
  const pages: { path: string; lastModified?: Date }[] = [
    ...["/", "/o-nas", "/kontakt", "/technologie"].map((path) => ({ path })),
    ...offerServices.map(({ category, path }) => ({
      path: serviceHref(category, path),
    })),
    ...regulations.map(({ path }) => ({ path: `/regulaminy/${path}` })),
    ...Array.from({ length: totalPages }, (_, index) => ({
      path: blogPageHref(index + 1),
      lastModified: lastPostChange,
    })),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: post.modifyDate,
    })),
  ];
  return pages.map(({ path, lastModified }) => ({
    url: absoluteUrl(localizePath(path, locale)),
    lastModified,
    // every version names all versions, itself included
    alternates: { languages: languageVersions(path) },
  }));
}

// Served at /sitemap.xml; regenerated on every build
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await Promise.all(locales.map(pagesIn))).flat();
}
