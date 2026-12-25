import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  /** For titles of several words: a smaller size, so they fit in two lines. */
  long?: boolean;
  /** Picture on the right side of the header, behind the title. */
  art?:
    | "oferta"
    | "oferta-gis"
    | "oferta-analiza-danych"
    | "oferta-programowanie"
    | "oferta-uslugi-ai"
    | "o-nas"
    | "technologie"
    | "kontakt"
    | "blog";
};

/** Header of a subpage: the page title on the contour background of the home hero. */
export function PageHeader({ title, long, art }: PageHeaderProps) {
  return (
    <header className={styles.header} data-page-header="">
      {art && (
        <div
          className={`${styles.header__art} ${styles[`art--${art}`]}`}
          aria-hidden="true"
        />
      )}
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
