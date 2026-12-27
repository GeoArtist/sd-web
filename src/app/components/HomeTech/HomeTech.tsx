import { technologiesMixed } from "@/constants/technologies";
import { ButtonLink } from "@/components/Button/Button";
import { LogoStrip } from "@/components/LogoStrip/LogoStrip";

import styles from "./HomeTech.module.scss";

// without the blurred previews: the strip shows none, and they would double its data
const logos = technologiesMixed.map(({ name, href, logo }) => ({
  name,
  href,
  logo: logo.src,
}));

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
        <LogoStrip items={logos}>
          <ButtonLink href="/technologie" size="lg">
            Wszystkie technologie
          </ButtonLink>
        </LogoStrip>
      </div>
    </section>
  );
}
