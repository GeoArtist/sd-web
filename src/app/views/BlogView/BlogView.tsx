import { BlogPostMeta } from "@/types/blogPost";
import { BlogCards } from "@/components/BlogCards/BlogCards";
import { PageSection } from "@/components/PageSection/PageSection";
import { Pagination } from "@/components/Pagination/Pagination";

export function BlogView({
  posts,
  currentPage,
  totalPages,
}: {
  posts: BlogPostMeta[]; // posts of the current page only
  currentPage: number;
  totalPages: number;
}) {
  return (
    <PageSection pattern="lines">
      <BlogCards posts={posts} />
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </PageSection>
  );
}
