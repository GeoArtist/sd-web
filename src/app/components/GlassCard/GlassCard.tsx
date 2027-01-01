import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./GlassCard.module.scss";

type GlassCardProps = React.HTMLAttributes<HTMLElement> & {
  /** Element to render. */
  as?: "div" | "article" | "li";
  /** An opaque surface for long documents and forms: no blurred backdrop. */
  solid?: boolean;
  /** Light that follows the pointer: for a card that leads somewhere, not for one to read. */
  light?: boolean;
};

/**
 * The card of the design system: a glass pane with a ring that turns
 * cyan under the pointer.
 */
export function GlassCard({
  as: Tag = "div",
  solid = false,
  light = false,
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
