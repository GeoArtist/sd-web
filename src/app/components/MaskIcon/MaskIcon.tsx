import type { StaticImageData } from "next/image";

import styles from "./MaskIcon.module.scss";

type MaskIconProps = {
  /** An imported SVG: used as a mask, so only its shape counts. */
  icon: StaticImageData;
  className?: string;
};

/**
 * Decorative icon painted with the brand gradient. At rest only the cyan start of the
 * gradient shows; the parent brings the pink in by setting `--icon-spread: 100%`
 * (on hover or keyboard focus).
 */
export function MaskIcon({ icon, className = "" }: MaskIconProps) {
  return (
    <span
      className={`${styles.icon} ${className}`}
      style={{ "--icon": `url(${icon.src})` } as React.CSSProperties}
      aria-hidden="true"
    />
  );
}
