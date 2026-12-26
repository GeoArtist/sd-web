import styles from "./BrandName.module.scss";

/**
 * The name of the company in the colours of the logo: it starts in cyan and ends in
 * pink, and the two meet in a long gradient across most of the name. While
 * the name (or the link around it) is pointed at, the colours travel through it.
 * The same resting look is drawn by `scripts/brand-assets.mjs` for `brand/`.
 */
export function BrandName() {
  return <span className={styles.name}>SOFT-DATA</span>;
}
