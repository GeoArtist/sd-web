import Image from "next/image";
import { preload } from "react-dom";
import { BrandName } from "@/components/BrandName/BrandName";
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
  // The background of the hero is set in CSS, where the browser finds it only
  // after the stylesheet: ask for it early.
  preload("/images/backgrounds/bg-home.webp", { as: "image" });

  return (
    <section className={styles.hero} data-hero="">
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

        {/* Decorative: the stages are named again, as text, in HomePipeline */}
        <div className={styles.hero__stage} aria-hidden="true">
          <div className={styles.hero__stack}>
            {layers.map((layer, index) => {
              // The bottom layer shows the most of its picture (the others cover
              // one another): on a wide screen it is the largest picture of the
              // first view, so it loads first. The top layer is in view at once too.
              const isLargest = index === 0;
              const isTop = index === layers.length - 1;
              return (
                <div
                  key={layer.label}
                  className={styles.hero__layer}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <Image
                    src={layer.img}
                    alt=""
                    sizes="(max-width: 640px) 75vw, 440px"
                    loading={isLargest || isTop ? "eager" : "lazy"}
                    fetchPriority={isLargest ? "high" : undefined}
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
