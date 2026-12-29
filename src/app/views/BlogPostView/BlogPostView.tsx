import { useLocale, useTranslations } from "next-intl";
import { ViewTransition } from "react";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import Image from "next/image";
import remarkGfm from "remark-gfm";
import { postTitleTransition, postTransition } from "@/constants/transitions";
import { BlogPost } from "@/types/blogPost";
import { formatDate } from "@/utils/formatDate";
import { outlinePost, remarkSectionIds } from "@/utils/postSections";
import { createBlogMdxComponents } from "@/components/BlogMarkdown/BlogMdxComponents";
import { BlogBackButton } from "@/components/BlogBackButton/BlogBackButton";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";
import { PageSection } from "@/components/PageSection/PageSection";
import { Prose } from "@/components/Prose/Prose";
import { TableOfContents } from "@/components/TableOfContents/TableOfContents";

import styles from "./BlogPostView.module.scss";

// Server component: the post is compiled and rendered to HTML at build time.
// No onError: a broken .mdx post fails the build instead of shipping an error box.
export function BlogPostView({ post }: { post: BlogPost }) {
  const t = useTranslations("blog");
  const locale = useLocale();
  const { title, addDate, cover, slug } = post;
  const { sections, minutes } = outlinePost(post.content);

  return (
    <PageSection className={styles.layout}>
      {/* first in the document: it is read and reached by Tab before the text */}
      <aside className={styles.contents}>
        <TableOfContents sections={sections} />
      </aside>
      <article className={styles.blogPost}>
        <ViewTransition
          name={postTitleTransition(locale, slug)}
          share="title"
          default="none"
        >
          <h1 className={styles.blogPost__title}>{title}</h1>
        </ViewTransition>
        <p className={styles.blogPost__meta}>
          <time dateTime={addDate.toISOString().slice(0, 10)}>
            {formatDate(addDate, locale)}
          </time>
          <span>{t("minutes", { minutes })}</span>
        </p>
        {cover && (
          <ImageZoom {...cover} className={styles.blogPost__cover}>
            <ViewTransition
              name={postTransition(locale, slug)}
              share="morph"
              default="none"
            >
              <Image
                data-shared={postTransition(locale, slug)}
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(max-width: 62em) 92vw, 64em"
                loading="eager"
                fetchPriority="high"
              />
            </ViewTransition>
          </ImageZoom>
        )}
        <Prose className={styles.blogPost__content}>
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                format: post.format,
                remarkPlugins: [remarkGfm, remarkSectionIds],
              },
            }}
            components={createBlogMdxComponents(post.images, locale)}
          />
        </Prose>
        <BlogBackButton />
      </article>
    </PageSection>
  );
}
