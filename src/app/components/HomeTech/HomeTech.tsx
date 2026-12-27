import { technologiesMixed } from "@/constants/technologies";
import { ButtonLink } from "@/components/Button/Button";
import { LogoStrip } from "@/components/LogoStrip/LogoStrip";

import styles from "./HomeTech.module.scss";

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
        <LogoStrip items={technologiesMixed}>
          <ButtonLink href="/technologie" size="lg">
            Wszystkie technologie
          </ButtonLink>
        </LogoStrip>
      </div>
    </section>
  );
}
