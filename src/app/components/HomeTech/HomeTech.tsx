import {
  imgsTechAi,
  imgsTechData,
  imgsTechDb,
  imgsTechWeb,
} from "@/constants/InfiniteScrollImgs";
import { ButtonLink } from "@/components/Button/Button";
import { LogoMarquee } from "@/components/LogoMarquee/LogoMarquee";

import styles from "./HomeTech.module.scss";

const rows = [
  [...imgsTechWeb, ...imgsTechDb],
  [...imgsTechAi, ...imgsTechData],
];

export function HomeTech() {
  return (
    <section className={styles.tech} aria-labelledby="home-tech">
      <div className={styles.tech__inner}>
        <div className={styles.tech__header}>
          <h2 id="home-tech" className={styles.tech__heading}>
            Technologie, z którymi pracujemy
          </h2>
          <p className={styles.tech__lead}>
            Aplikacje webowe, bazy danych, analiza danych i narzędzia AI.
          </p>
        </div>
        <div className={styles.tech__panel}>
          {rows.map((logos, index) => (
            <LogoMarquee key={index} logos={logos} reverse={index % 2 === 1} />
          ))}
        </div>
        <ButtonLink href="/technologie" size="lg">
          Wszystkie technologie
        </ButtonLink>
      </div>
    </section>
  );
}
