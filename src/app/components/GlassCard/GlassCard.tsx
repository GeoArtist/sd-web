import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./GlassCard.module.scss";

type GlassCardProps = React.HTMLAttributes<HTMLElement> & {
  /** Element to render. */
  as?: "div" | "article" | "section" | "li" | "aside";
  /** Light that follows the pointer; off for cards that are not interactive. */
  light?: boolean;
  /**
   * An opaque surface instead of the blurred pane: for long documents,
   * where blurring a backdrop many screens tall would only cost performance.
   */
  solid?: boolean;
};

/**
 * The card of the design system: a glass pane with a ring, a colour beam that
 * runs around it on hover, and a light under the pointer.
 */
export function GlassCard({
  as: Tag = "div",
  light = true,
  solid = false,
  className = "",
  children,
  ...rest
}: GlassCardProps) {
  return (
    <Tag
      className={`${styles.card} ${solid ? styles.solid : ""} ${className}`}
      {...rest}
    >
      {light && <PointerLight />}
      {children}
    </Tag>
  );
}
