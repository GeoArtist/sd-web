import styles from "./PageSection.module.scss";

type PageSectionProps = {
  children: React.ReactNode;
  /** Decorative background pattern. */
  pattern?: "dots" | "grid" | "lines" | "diamonds" | "crosses";
  /** raised = one step lighter than the page, to set a section apart. */
  tone?: "base" | "raised";
  /** post and compact = narrower than the page column; text = narrower still, for long reading. */
  width?: "wide" | "post" | "compact" | "text";
  className?: string;
};

/** A band of a subpage: full-width background, content in the page column. */
export function PageSection({
  children,
  pattern,
  tone = "base",
  width = "wide",
  className = "",
}: PageSectionProps) {
  const classes = [styles.section, styles[tone], pattern && styles[pattern]]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <div className={`${styles.inner} ${styles[width]} ${className}`}>
        {children}
      </div>
    </section>
  );
}
