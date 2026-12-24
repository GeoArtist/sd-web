import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  /** For titles of several words: a smaller size, so they fit in two lines. */
  long?: boolean;
};

/** Header of a subpage: the page title on the contour background of the home hero. */
export function PageHeader({ title, long }: PageHeaderProps) {
  return (
    <header className={styles.header} data-page-header="">
      <div className={styles.header__inner}>
        <h1
          className={`${styles.header__title} ${long ? styles["header__title--long"] : ""}`}
        >
          {title}
        </h1>
      </div>
    </header>
  );
}
