import styles from "./Prose.module.scss";

type ProseProps = {
  /** HTML rendered from Markdown by the site (trusted content of the repository). */
  html?: string;
  children?: React.ReactNode;
  className?: string;
};

/** Long-form text: headings, paragraphs, lists and links in the reading style of the site. */
export function Prose({ html, children, className = "" }: ProseProps) {
  const classes = `${styles.prose} ${className}`;

  if (html !== undefined) {
    return (
      <div className={classes} dangerouslySetInnerHTML={{ __html: html }} />
    );
  }
  return <div className={classes}>{children}</div>;
}
