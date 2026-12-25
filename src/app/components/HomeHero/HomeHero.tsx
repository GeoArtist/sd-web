import Image from "next/image";
import { ButtonLink } from "@/components/Button/Button";
import acquisition from "@/public/images/home/layer-pozyskanie.jpg";
import processing from "@/public/images/home/layer-przetwarzanie.jpg";
import analysis from "@/public/images/home/layer-analiza.jpg";
import visualisation from "@/public/images/home/layer-wizualizacja.jpg";

import styles from "./HomeHero.module.scss";

// Bottom to top: the same four stages as in HomePipeline.
const layers = [
  { img: acquisition, label: "Pozyskanie" },
  { img: processing, label: "Przetwarzanie" },
  { img: analysis, label: "Analiza" },
  { img: visualisation, label: "Wizualizacja" },
];

export function HomeHero() {
  return (
    <section className={styles.hero} data-hero="">
      <div className={styles.hero__art} aria-hidden="true" />
      <div className={styles.hero__contours} aria-hidden="true" />
      <div className={styles.hero__orb} aria-hidden="true" />
      <div className={styles.hero__inner}>
        <div className={styles.hero__copy}>
          <h1 className={styles.hero__title}>SOFT-DATA</h1>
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

        {/* Decorative: the stages are named again, as text, in HomePipeline */}
        <div className={styles.hero__stage} aria-hidden="true">
          <div className={styles.hero__stack}>
            {layers.map((layer, index) => {
              const isTop = index === layers.length - 1;
              return (
                <div
                  key={layer.label}
                  className={styles.hero__layer}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  {/* The top layer covers the most pixels: it is the LCP candidate.
                      The layers under it are mostly hidden, so they must not compete with it. */}
                  <Image
                    src={layer.img}
                    alt=""
                    sizes="(max-width: 640px) 75vw, 440px"
                    loading={isTop ? "eager" : "lazy"}
                    preload={isTop}
                    fetchPriority={isTop ? "high" : undefined}
                  />
                  <span className={styles.hero__label}>{layer.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
