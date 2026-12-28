export type BlogPostThumbnail = {
  src: string; // absolute public path, e.g. /images/blog/thumbnails/x.jpg
  alt: string;
  width: number;
  height: number;
};

// Everything the list needs; no post body, so the list payload stays small
export type BlogPostMeta = {
  slug: string; // file name without .md, used as the URL segment
  id?: number;
  title: string;
  /** Shorter title for search engines and the browser tab, when `title` is long. */
  seoTitle?: string;
  /** Shorter summary for search engines, when `summary` is long. */
  seoDescription?: string;
  addDate: Date;
  modifyDate: Date;
  keywords: string[];
  summary: string;
  thumbnail?: BlogPostThumbnail;
};

// Intrinsic size of each local image used in a post body, keyed by its Markdown src
export type BlogImageSizes = Record<
  string,
  { src: string; width: number; height: number }
>;

export type BlogPost = BlogPostMeta & {
  content: string; // raw Markdown/MDX body
  format: "md" | "mdx"; // from the file extension
  images: BlogImageSizes;
  /** Picture under the title. */
  cover?: BlogPostThumbnail;
};
