import { getLocale, getTranslations } from "next-intl/server";
import { getBlogPage } from "@/utils/blog";
import { BlogView } from "@/views/BlogView/BlogView";
import { notFound } from "next/navigation";
import { Metadata } from "next/types";
import { GenerateMetatags } from "@/constants/metatags";
import { blogPageHref } from "@/constants/blog";

// Pages 1..n are prerendered. A number past the last one is redirected to it in
// next.config.ts; anything else gets the prerendered 404 page.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { totalPages } = (await getBlogPage(1, await getLocale()))!;
  return Array.from({ length: totalPages }, (_, index) => ({
    page: String(index + 1),
  }));
}

export async function generateMetadata(
  props: PageProps<"/[locale]/blog/strona/[page]">,
): Promise<Metadata> {
  const { page } = await props.params;
  const t = await getTranslations("blog");
  const description = t("description");

  return GenerateMetatags(
    page === "1" ? "Blog | Soft-Data" : t("pageTitle", { page }),
    page === "1" ? description : t("pageDescription", { description, page }),
    blogPageHref(Number(page)),
    await getLocale(),
  );
}

export default async function BlogListPage(
  props: PageProps<"/[locale]/blog/strona/[page]">,
) {
  const { page } = await props.params;
  const blogPage = await getBlogPage(Number(page), await getLocale());
  if (!blogPage) notFound();

  return (
    <BlogView
      posts={blogPage.posts}
      currentPage={blogPage.currentPage}
      totalPages={blogPage.totalPages}
    />
  );
}
