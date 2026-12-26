import Image from "next/image";
import Link from "next/link";
import { BlogPostMeta } from "@/types/blogPost";
import { ButtonLink } from "@/components/Button/Button";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./BlogCard.module.scss";

type BlogCardProps = {
  post: BlogPostMeta;
  /** Position in the list: cards enter one after another. */
  index: number;
};

export function BlogCard({ post, index }: BlogCardProps) {
  const href = `/blog/${post.slug}`;

  return (
    <GlassCard
      as="li"
      className={styles.blogCard}
      style={{ "--i": index } as React.CSSProperties}
    >
      <h2 className={styles.blogCard__title}>
        <Link href={href}>{post.title}</Link>
      </h2>
      <p className={styles.blogCard__date}>
        {/* Frontmatter dates are UTC midnight; UTC keeps the day the same everywhere */}
        {post.addDate.toLocaleDateString("pl-PL", { timeZone: "UTC" })}
      </p>
      {/* the image repeats the link of the title: skipped by Tab and by assistive tech */}
      {post.thumbnail && (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Image
            src={post.thumbnail.src}
            alt={post.thumbnail.alt}
            width={post.thumbnail.width}
            height={post.thumbnail.height}
            sizes="(max-width: 44em) 100vw, (max-width: 66em) 50vw, 480px"
            className={styles.blogCard__image}
          />
        </Link>
      )}
      <p className={styles.blogCard__summary}>{post.summary}</p>
      <ButtonLink href={href} size="sm" className={styles.blogCard__more}>
        Czytaj więcej
      </ButtonLink>
    </GlassCard>
  );
}
