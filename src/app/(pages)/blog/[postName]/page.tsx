import { BlogPostView } from "@/views/BlogPostView/BlogPostView";
import { getAllPostsMeta, getPost } from "@/utils/blog";
import { notFound } from "next/navigation";
import { Metadata } from "next/types";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { BLOG_DESCRIPTION, blogPageHref } from "@/constants/blog";
import { GenerateMetatags } from "@/constants/metatags";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/utils/structuredData";

// Every post is prerendered. Any other slug is rendered on request and ends in
// `notFound()`: that shows the 404 page of the blog (not-found.tsx beside the
// layout), which `dynamicParams = false` would skip for the 404 page of the site.

export async function generateStaticParams() {
  const posts = await getAllPostsMeta();
  return posts.map((post) => ({
    postName: post.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[postName]">,
): Promise<Metadata> {
  const { postName } = await props.params;
  const post = await getPost(postName);
  if (!post) notFound();

  return GenerateMetatags(
    `${post.title} | Blog Soft-Data`,
    post.summary || BLOG_DESCRIPTION,
    `/blog/${postName}`,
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
}

export default async function BlogPost(props: PageProps<"/blog/[postName]">) {
  const { postName } = await props.params;
  const post = await getPost(postName);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: "/" },
          { name: "Blog", path: blogPageHref(1) },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <BlogPostView post={post} />
    </>
  );
}
