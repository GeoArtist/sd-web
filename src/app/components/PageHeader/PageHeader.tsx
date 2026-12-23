import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  /** One or two sentences under the title. */
  lead?: string;
  /** For titles of several words: a smaller size, so they fit in two lines. */
  long?: boolean;
};

/** Header of a subpage: the page title on the contour background of the home hero. */
export function PageHeader({ title, lead, long }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <h1
          className={`${styles.header__title} ${long ? styles["header__title--long"] : ""}`}
        >
          {title}
        </h1>
        {lead && <p className={styles.header__lead}>{lead}</p>}
      </div>
    </header>
  );
}
