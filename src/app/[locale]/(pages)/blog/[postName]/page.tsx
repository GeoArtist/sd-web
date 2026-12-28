import { getLocale, getTranslations } from "next-intl/server";
import { BlogPostView } from "@/views/BlogPostView/BlogPostView";
import { getAllPostsMeta, getPost } from "@/utils/blog";
import { notFound } from "next/navigation";
import { Metadata } from "next/types";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { blogPageHref, POST_TITLE_SUFFIX } from "@/constants/blog";
import { GenerateMetatags } from "@/constants/metatags";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/utils/structuredData";

// Every post is prerendered; any other slug gets the prerendered 404 page of the site.
// Rendered on request it would be an empty document that only JavaScript fills.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPostsMeta(await getLocale());
  return posts.map((post) => ({
    postName: post.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/[locale]/blog/[postName]">,
): Promise<Metadata> {
  const { postName } = await props.params;
  const locale = await getLocale();
  const post = await getPost(postName, locale);
  if (!post) notFound();

  const metadata = GenerateMetatags(
    post.title + POST_TITLE_SUFFIX,
    post.seoDescription ||
      post.summary ||
      (await getTranslations("blog"))("description"),
    `/blog/${postName}`,
    locale,
    {
      publishedTime: post.addDate,
      modifiedTime: post.modifyDate,
      keywords: post.keywords,
      image: post.thumbnail && {
        url: post.thumbnail.src,
        width: post.thumbnail.width,
        height: post.thumbnail.height,
        alt: post.thumbnail.alt,
      },
    },
  );
  // cards of social media have room for the full title
  return {
    ...metadata,
    title: (post.seoTitle ?? post.title) + POST_TITLE_SUFFIX,
  };
}

export default async function BlogPost(
  props: PageProps<"/[locale]/blog/[postName]">,
) {
  const { postName } = await props.params;
  const locale = await getLocale();
  const post = await getPost(postName, locale);
  if (!post) notFound();

  const t = await getTranslations("nav");
  return (
    <>
      <JsonLd data={blogPostingJsonLd(post, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("blog"), path: blogPageHref(1) },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <BlogPostView post={post} />
    </>
  );
}
