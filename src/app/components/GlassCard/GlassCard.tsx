import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./GlassCard.module.scss";

type GlassCardProps = React.HTMLAttributes<HTMLElement> & {
  /** Element to render. */
  as?: "div" | "article" | "li";
  /** Light that follows the pointer; off for cards that are not interactive. */
  light?: boolean;
  /**
   * A static, opaque surface for long documents and forms: no blurred backdrop and no
   * colour beam, which would repaint for as long as the reader rests the pointer
   * on the text or types in a field.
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
