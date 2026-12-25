import { BlogCard } from "@/components/BlogCard/BlogCard";
import { BlogPostMeta } from "@/types/blogPost";

import styles from "./BlogCards.module.scss";

/** The posts of one page of the blog list. */
export function BlogCards({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <ul className={styles.blogList}>
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post} index={index} />
      ))}
    </ul>
  );
}
