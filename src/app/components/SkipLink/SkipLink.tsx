"use client";
import { useTranslations } from "next-intl";

import styles from "./SkipLink.module.scss";

/** Id of `<main>`. */
export const CONTENT_ID = "content";

/** The first stop of the Tab key: past the menu, straight to the page. */
export function SkipLink() {
  const t = useTranslations("nav");
  return (
    <a href={`#${CONTENT_ID}`} className={styles.skip}>
      {t("skip")}
    </a>
  );
}
