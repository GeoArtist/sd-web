import { getBlogPage } from "@/utils/blog";
import { BlogView } from "@/views/BlogView/BlogView";
import { notFound, redirect } from "next/navigation";
import { Metadata } from "next/types";
import { GenerateMetatags } from "@/constants/metatags";
import { BLOG_DESCRIPTION, blogPageHref } from "@/constants/blog";

// Pages 1..n are prerendered. A page past the last one existed when a page held
// fewer posts and may still be linked: it goes to the last page. Anything else is a 404.

export async function generateStaticParams() {
  const { totalPages } = (await getBlogPage(1))!;
  return Array.from({ length: totalPages }, (_, index) => ({
    page: String(index + 1),
  }));
}

export async function generateMetadata(
  props: PageProps<"/blog/strona/[page]">,
): Promise<Metadata> {
  const { page } = await props.params;

  return GenerateMetatags(
    page === "1" ? "Blog | Soft-Data" : `Blog – strona ${page} | Soft-Data`,
    BLOG_DESCRIPTION,
    blogPageHref(Number(page)),
  );
}

export default async function BlogListPage(
  props: PageProps<"/blog/strona/[page]">,
) {
  const { page } = await props.params;
  const blogPage = await getBlogPage(Number(page));
  if (!blogPage) {
    const { totalPages } = (await getBlogPage(1))!;
    // only a plain number: "04" or "4x" stay a 404
    if (/^[1-9]\d*$/.test(page) && Number(page) > totalPages) {
      // temporary: the page comes back when there are enough posts
      redirect(blogPageHref(totalPages));
    }
    notFound();
  }
  if (page !== String(blogPage.currentPage)) notFound();

  return (
    <BlogView
      posts={blogPage.posts}
      currentPage={blogPage.currentPage}
      totalPages={blogPage.totalPages}
    />
  );
}
