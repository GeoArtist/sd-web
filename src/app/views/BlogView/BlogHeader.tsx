"use client";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

/**
 * Header of the blog. On the list it is the heading of the page; on a post the
 * heading of the page is the title of the post, so the header is plain text there.
 */
export function BlogHeader() {
  const isList = useCurrentPath().startsWith("/blog/strona");
  return <PageHeader title="Blog" art="blog" as={isList ? "h1" : "p"} />;
}
