import styles from "./Wordmark.module.scss";

/**
 * The logo: feather + name, painted with one gradient that travels through both
 * while the link around it is hovered or focused.
 * Needs the shared flow clock on an ancestor (see ui.flow-clock).
 */
export function Wordmark({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span className={`${styles.wordmark} ${styles[size]}`}>
      <span className={styles.wordmark__icon} />
      <span className={styles.wordmark__text}>SOFT-DATA</span>
    </span>
  );
}
