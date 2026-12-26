import type { MDXComponents } from "next-mdx-remote-client/rsc";
import { BlogImage } from "@/components/BlogMarkdown/BlogImage";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";

import styles from "./BlogImage.module.scss";
import { BlogImageSizes } from "@/types/blogPost";

/**
 * Components available to blog posts.
 * - Overrides of Markdown elements (img) apply to both .md and .mdx posts.
 * - Any other component added here can be used as JSX in .mdx posts,
 *   e.g. `<MyChart data="..." />`, without importing it in the post.
 */
export function createBlogMdxComponents(images: BlogImageSizes): MDXComponents {
  return {
    // Local images go through next/image with build-time dimensions
    // The Markdown title holds display hints, separated by spaces:
    // `![alt](src "full")` lifts the height cap, `"invert"` shows a light diagram
    // or table in dark colours (see BlogImage)
    img: ({ src, alt, ...props }) => {
      const size = typeof src === "string" ? images[src] : undefined;
      if (!size) {
        // External image: no known dimensions, keep a plain lazy <img>
        if (typeof src !== "string") return null;
        return (
          <ImageZoom src={src} alt={alt ?? ""} className={styles.external}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt ?? ""} loading="lazy" {...props} />
          </ImageZoom>
        );
      }
      const hints = String(props.title ?? "").split(/\s+/);
      return (
        <BlogImage
          src={src as string}
          alt={alt ?? ""}
          full={hints.includes("full")}
          invert={hints.includes("invert")}
          {...size}
        />
      );
    },
  };
}
