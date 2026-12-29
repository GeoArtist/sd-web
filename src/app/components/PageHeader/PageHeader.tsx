"use client";
import { useTranslations } from "next-intl";
import { preload } from "react-dom";
import { pageHeaderFor } from "@/constants/pageHeaders";
import { PAGE_HEADER_TRANSITION } from "@/constants/transitions";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

import styles from "./PageHeader.module.scss";

/**
 * Header of the subpages. It stands in the layout and stays when the page changes:
 * behind every title lies one map, and each page is another place on it, so opening
 * a page moves the map there.
 */
export function PageHeader() {
  const t = useTranslations();
  const header = pageHeaderFor(useCurrentPath());
  if (!header) return null;

  // the map is set in CSS, where the browser finds it only after the stylesheet
  preload("/images/home/terrain-map.svg", {
    as: "image",
    fetchPriority: "high",
  });

  const { title, tagline, long, art, isHeading, place } = header;
  const Title = isHeading ? "h1" : "p";

  return (
    <header
      className={styles.header}
      data-page-header
      style={{ viewTransitionName: PAGE_HEADER_TRANSITION }}
    >
      <div
        className={styles.header__map}
        style={{ "--x": place[0], "--y": place[1] } as React.CSSProperties}
        aria-hidden="true"
      />
      {art && (
        <div
          key={art}
          className={`${styles.header__art} ${styles[`art--${art}`]}`}
          aria-hidden="true"
        />
      )}
      <div key={title} className={styles.header__inner}>
        <Title
          className={`${styles.header__title} ${long ? styles["header__title--long"] : ""}`}
        >
          {t(title)}
        </Title>
        {tagline && <p className={styles.header__tagline}>{t(tagline)}</p>}
      </div>
    </header>
  );
}
