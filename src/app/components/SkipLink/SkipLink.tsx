"use client";
import { useTranslations } from "next-intl";
import { SKIP_LINK_ID } from "@/constants/mainMenu";

import styles from "./SkipLink.module.scss";

const CONTENT_ID = "content";

/** The first stop of the Tab key: past the menu, straight to the page. */
export function SkipLink() {
  const t = useTranslations("nav");
  return (
    <a id={SKIP_LINK_ID} href={`#${CONTENT_ID}`} className={styles.skip}>
      {t("skip")}
    </a>
  );
}

/**
 * Where the link leads: an empty place at the start of `<main>`. Not `<main>` itself: a
 * press on any text would then move the focus to it, and Tab would start from the top.
 */
export function ContentStart() {
  return <span id={CONTENT_ID} tabIndex={-1} className={styles.start} />;
}
