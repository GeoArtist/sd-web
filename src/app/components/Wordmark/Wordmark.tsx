import { BrandName } from "@/components/BrandName/BrandName";

import styles from "./Wordmark.module.scss";

/**
 * The logo in a row: feather + name. The feather stands at the start of the
 * name and has its colour (see BrandName for the colours of the name).
 */
export function Wordmark({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span className={`${styles.wordmark} ${styles[size]}`}>
      <span className={styles.wordmark__icon} />
      <span className={styles.wordmark__text}>
        <BrandName />
      </span>
    </span>
  );
}
