import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/Link";
import { ViewTransition } from "react";
import { blogPageHref } from "@/constants/blog";
import { postTitleTransition, postTransition } from "@/constants/transitions";
import type { BlogPostMeta } from "@/types/blogPost";
import { formatDate } from "@/utils/formatDate";
import { ButtonLink } from "@/components/Button/Button";

import styles from "./HomeBlog.module.scss";

/** Number of posts the bento grid holds. */
export const HOME_POSTS = 5;

/** The newest posts of the blog as a bento grid: the first one is the largest. */
export function HomeBlog({ posts }: { posts: BlogPostMeta[] }) {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className={styles.blog} aria-labelledby="home-blog">
      <div className={styles.blog__inner}>
        <div className={styles.blog__header}>
          <h2 id="home-blog" className={styles.blog__heading}>
            {t("blog")}
          </h2>
          <ButtonLink href={blogPageHref(1)}>{t("allPosts")}</ButtonLink>
        </div>
        <ul className={styles.bento}>
          {posts.map(({ slug, title, summary, addDate, thumbnail }) => (
            <li key={slug} className={styles.tile}>
              {thumbnail && (
                <ViewTransition
                  name={postTransition(locale, slug)}
                  share="morph"
                  default="none"
                >
                  <Image
                    data-shared={postTransition(locale, slug)}
                    src={thumbnail.src}
                    alt=""
                    width={thumbnail.width}
                    height={thumbnail.height}
                    sizes="(max-width: 48em) 92vw, 50vw"
                    className={styles.tile__image}
                  />
                </ViewTransition>
              )}
              <div className={styles.tile__text}>
                <p className={styles.tile__date}>
                  {formatDate(addDate, locale)}
                </p>
                <ViewTransition
                  name={postTitleTransition(locale, slug)}
                  share="title"
                  default="none"
                >
                  <h3 className={styles.tile__title}>
                    <Link href={`/blog/${slug}`} className={styles.tile__link}>
                      {title}
                    </Link>
                  </h3>
                </ViewTransition>
                <p className={styles.tile__summary}>{summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
