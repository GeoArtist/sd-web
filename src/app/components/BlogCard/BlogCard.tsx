import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/Link";
import { ViewTransition } from "react";
import { postTitleTransition, postTransition } from "@/constants/transitions";
import { BlogPostMeta } from "@/types/blogPost";
import { formatDate } from "@/utils/formatDate";
import { ButtonLink } from "@/components/Button/Button";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./BlogCard.module.scss";

type BlogCardProps = {
  post: BlogPostMeta;
  /** Position in the list: cards enter one after another. */
  index: number;
};

export function BlogCard({ post, index }: BlogCardProps) {
  const t = useTranslations("blog");
  const locale = useLocale();
  const href = `/blog/${post.slug}`;

  return (
    <GlassCard
      as="li"
      className={styles.blogCard}
      style={{ "--i": index } as React.CSSProperties}
    >
      <ViewTransition
        name={postTitleTransition(locale, post.slug)}
        share="title"
        default="none"
      >
        <h2 className={styles.blogCard__title}>
          <Link href={href}>{post.title}</Link>
        </h2>
      </ViewTransition>
      <p className={styles.blogCard__date}>
        {formatDate(post.addDate, locale)}
      </p>
      {/* the image repeats the link of the title: skipped by Tab and by assistive tech */}
      {post.thumbnail && (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <ViewTransition
            name={postTransition(locale, post.slug)}
            share="morph"
            default="none"
          >
            <Image
              data-shared={postTransition(locale, post.slug)}
              src={post.thumbnail.src}
              alt={post.thumbnail.alt}
              width={post.thumbnail.width}
              height={post.thumbnail.height}
              sizes="(max-width: 44em) 100vw, (max-width: 66em) 50vw, 480px"
              // the first row is in the first view
              loading={index < 3 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
              className={styles.blogCard__image}
            />
          </ViewTransition>
        </Link>
      )}
      <p className={styles.blogCard__summary}>{post.summary}</p>
      <ButtonLink
        href={href}
        size="sm"
        className={styles.blogCard__more}
        aria-label={t("moreAbout", { title: post.title })}
      >
        {t("more")}
      </ButtonLink>
    </GlassCard>
  );
}
