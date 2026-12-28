import { useTranslations } from "next-intl";
import { Link } from "@/i18n/Link";
import { blogPageHref } from "@/constants/blog";
import { paginationItems } from "@/utils/pagination";

import styles from "./Pagination.module.scss";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

type StepProps = {
  /** Page the arrow leads to; none at the end of the list. */
  page: number | null;
  rel: "prev" | "next";
  label: string;
  children: React.ReactNode;
};

/** Arrow to the previous or the next page; without a target it is shown faded. */
function Step({ page, rel, label, children }: StepProps) {
  if (page === null) {
    return (
      <li className={styles.pagination__disabled}>
        <a role="link" aria-disabled="true" aria-label={label}>
          {children}
        </a>
      </li>
    );
  }
  return (
    <li>
      <Link href={blogPageHref(page)} rel={rel} aria-label={label}>
        {children}
      </Link>
    </li>
  );
}

/** Pages of the blog list: plain links, so crawlers reach every page and no script is needed. */
export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const t = useTranslations("blog");
  if (totalPages < 2) return null;

  return (
    <nav className={styles.pagination} aria-label={t("pages")}>
      <ul className={styles.pagination__container}>
        <Step
          page={currentPage > 1 ? currentPage - 1 : null}
          rel="prev"
          label={t("previous")}
        >
          «
        </Step>
        {paginationItems(currentPage, totalPages).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} className={styles.pagination__gap}>
              …
            </li>
          ) : (
            <li
              key={item}
              className={
                item === currentPage ? styles.pagination__active : undefined
              }
            >
              <Link
                href={blogPageHref(item)}
                aria-label={t("page", { page: item })}
                aria-current={item === currentPage ? "page" : undefined}
              >
                {item}
              </Link>
            </li>
          ),
        )}
        <Step
          page={currentPage < totalPages ? currentPage + 1 : null}
          rel="next"
          label={t("next")}
        >
          »
        </Step>
      </ul>
    </nav>
  );
}
