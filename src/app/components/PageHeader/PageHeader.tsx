import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  /** One or two sentences under the title. */
  lead?: string;
};

/** Header of a subpage: the page title on the contour background of the home hero. */
export function PageHeader({ title, lead }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <h1 className={styles.header__title}>{title}</h1>
        {lead && <p className={styles.header__lead}>{lead}</p>}
      </div>
    </header>
  );
}
