import { preload } from "react-dom";
import { BrandName } from "@/components/BrandName/BrandName";
import { ButtonLink } from "@/components/Button/Button";
import { HeroScene } from "@/components/HeroScene/HeroScene";

import styles from "./HomeHero.module.scss";

export function HomeHero() {
  // The background is set in CSS, where the browser finds it only after the stylesheet
  preload("/images/backgrounds/bg-home.webp", { as: "image" });

  return (
    <section className={styles.hero}>
      <div className={styles.hero__art} aria-hidden="true" />
      <div className={styles.hero__contours} aria-hidden="true" />
      <div className={styles.hero__orb} aria-hidden="true" />
      <div className={styles.hero__inner}>
        <div className={styles.hero__copy}>
          <h1 className={styles.hero__title}>
            <BrandName />
          </h1>
          <p className={styles.hero__slogan}>więcej niż dane</p>
          <p className={styles.hero__lead}>
            <span>Geodezja, GIS, analiza danych i oprogramowanie.</span>
            <span>Od pomiaru w terenie po działającą aplikację.</span>
          </p>
          <div className={styles.hero__actions}>
            <ButtonLink href="#oferta" variant="primary" size="lg">
              Zobacz ofertę
            </ButtonLink>
            <ButtonLink href="/kontakt" size="lg">
              Napisz do nas
            </ButtonLink>
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}
