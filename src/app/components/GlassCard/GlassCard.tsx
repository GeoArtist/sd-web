import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./GlassCard.module.scss";

type GlassCardProps = React.HTMLAttributes<HTMLElement> & {
  /** Element to render. */
  as?: "div" | "article" | "li";
  /** An opaque surface for long documents and forms: no blurred backdrop. */
  solid?: boolean;
};

/**
 * The card of the design system: a glass pane with a ring that turns
 * cyan under the pointer, and a light that follows it.
 */
export function GlassCard({
  as: Tag = "div",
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
      <PointerLight />
      {children}
    </Tag>
  );
}
