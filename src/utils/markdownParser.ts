import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { getContentPath } from "@/utils/paths";
import { MarkdownOfferContent } from "@/types/markdown";
import remarkGfm from "remark-gfm";
import { localizePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

/**
 * Links between pages are written with their Polish paths in every language and lead to
 * the page in the language of the text. `/pl/...` leads to the Polish page on purpose.
 */
export function localizeLinks(html: string, locale: Locale): string {
  return html.replace(/href="(\/[^"]*)"/g, (_match, href: string) =>
    /^\/pl(\/|$)/.test(href)
      ? `href="${href.slice(3) || "/"}" hreflang="pl"`
      : `href="${localizePath(href, locale)}"`,
  );
}

/** Sanitised: scripts and inline handlers do not get through. */
export async function markdownToHtml(markdown: string): Promise<string> {
  return String(await remark().use(remarkGfm).use(html).process(markdown));
}

/**
 * Universal function to get Markdown file content
 */
async function getMarkdownFile({
  subfolder,
  slug,
  toHtml = false,
  locale,
}: {
  subfolder?: string;
  slug: string;
  toHtml?: boolean;
  locale: Locale;
}) {
  const dir = getContentPath(subfolder, locale);

  // Get  Markdown file name
  const fileNames = fs.readdirSync(dir);
  const contentFileName = fileNames.find(
    (file) => file.replace(/\.md$/, "") === slug,
  );

  if (!contentFileName) {
    return null;
  }
  // Read file content elements
  const fullPath = path.join(dir, contentFileName);
  const fileContent = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContent);

  let processedContent = content;
  if (toHtml) {
    processedContent = localizeLinks(await markdownToHtml(content), locale);
  }

  return { data, content: processedContent };
}

/**
 * Offer Content (Markdown)
 */
export async function getOfferContent(
  fileName: string,
  subfolder: string,
  locale: Locale,
): Promise<MarkdownOfferContent | null> {
  const result = await getMarkdownFile({
    subfolder,
    slug: fileName,
    locale,
    toHtml: false,
  });

  if (!result) {
    return null;
  }

  return {
    fileName,
    title: result.data.title,
    description: result.data.description,
    time: result.data.time,
    legalBasis: result.data.legalBasis,
    content: result.content,
  };
}

/**
 * Read as HTML only
 */
export async function getSelectedContentHTML(
  fileName: string,
  subfolder: string,
  locale: Locale,
): Promise<string> {
  const result = await getMarkdownFile({
    subfolder,
    slug: fileName,
    locale,
    toHtml: true,
  });

  return result ? (result.content as string) : "";
}
