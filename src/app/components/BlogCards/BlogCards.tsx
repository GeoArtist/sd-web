import BlogCard from "@/components/BlogCard/BlogCard";
import { BlogPostMeta } from "@/types/blogPost";

import styles from "./BlogCards.module.scss";

export default function BlogCards({
  currentPosts,
}: {
  currentPosts: BlogPostMeta[];
}) {
  return (
    <ul className={styles.blogList}>
      {currentPosts.map((post, index) => (
        <BlogCard key={post.slug} post={post} index={index} />
      ))}
    </ul>
  );
}
