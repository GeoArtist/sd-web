import { preload } from "react-dom";

import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  /**
   * Element of the title. `p` on pages whose heading is the title of their content
   * (a service, a blog post): a page has one `h1`.
   */
  as?: "h1" | "p";
  /** One line under the title. */
  tagline?: string;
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
export function PageHeader({
  title,
  as: Title = "h1",
  tagline,
  long,
  art,
}: PageHeaderProps) {
  // The contour background is the largest picture of the first screen and is set in
  // CSS, where the browser finds it only after the stylesheet: ask for it early.
  preload("/images/home/contours.svg", { as: "image", fetchPriority: "high" });

  return (
    <header className={styles.header} data-page-header="">
      {art && (
        <div
          className={`${styles.header__art} ${styles[`art--${art}`]}`}
          aria-hidden="true"
        />
      )}
      <div className={styles.header__inner}>
        <Title
          className={`${styles.header__title} ${long ? styles["header__title--long"] : ""}`}
        >
          {title}
        </Title>
        {tagline && <p className={styles.header__tagline}>{tagline}</p>}
      </div>
    </header>
  );
}
