import Image from "next/image";
import { featureCards } from "@/constants/featureCards";
import { Spotlight } from "@/components/HomeOffer/Spotlight";

import styles from "./HomeFeatures.module.scss";

export function HomeFeatures() {
  return (
    <section className={styles.features} aria-labelledby="home-features">
      <div className={styles.features__inner}>
        <h2 id="home-features" className={styles.features__heading}>
          Dlaczego Soft-Data
        </h2>
        <Spotlight className={styles.features__list}>
          {featureCards.map((card) => (
            <li key={card.title} className={styles.feature} data-spot>
              <span className={styles.feature__clip} aria-hidden="true">
                <span className={styles.feature__light} data-spot-light />
              </span>
              <Image
                src={card.icon}
                alt=""
                className={styles.feature__icon}
                width={44}
                height={44}
              />
              <h3 className={styles.feature__title}>{card.title}</h3>
              <p className={styles.feature__text}>{card.description}</p>
            </li>
          ))}
        </Spotlight>
      </div>
    </section>
  );
}
