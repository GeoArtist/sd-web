"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { blogPageHref } from "@/constants/blog";
import { internalPath, localizePath } from "@/i18n/paths";

type HistoryEntry = { index: number; url: string | null };
type NavigationHistory = {
  currentEntry: HistoryEntry | null;
  entries: () => HistoryEntry[];
};

/**
 * Whether the page the visitor came from is a page of the blog list. Read from the
 * Navigation API, which lists only the entries of this site: `document.referrer`
 * would not do, it names the page the site was entered from and does not change
 * while the visitor moves between pages.
 */
function cameFromBlogList(): boolean {
  const history = (window as { navigation?: NavigationHistory }).navigation;
  const index = history?.currentEntry?.index ?? 0;
  const previous = index > 0 ? history?.entries()[index - 1]?.url : null;
  return previous
    ? internalPath(new URL(previous).pathname).startsWith(
        blogPageHref(1).replace(/1$/, ""),
      )
    : false;
}

/**
 * Back to the list of posts: to the page of the list the visitor came from (the
 * browser restores its scroll position), or to its first page when the post was
 * opened from elsewhere, e.g. from a search engine.
 */
export function BlogBackButton() {
  const t = useTranslations("blog");
  const router = useRouter();
  const list = localizePath(blogPageHref(1), useLocale());

  return (
    <Button
      onClick={() => (cameFromBlogList() ? router.back() : router.push(list))}
    >
      {t("back")}
    </Button>
  );
}
