import Image from "next/image";
import { featureCards } from "@/constants/featureCards";
import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./HomeFeatures.module.scss";

export function HomeFeatures() {
  return (
    <section className={styles.features} aria-labelledby="home-features">
      <div className={styles.features__inner}>
        <h2 id="home-features" className={styles.features__heading}>
          Dlaczego Soft-Data
        </h2>
        <ul className={styles.features__list}>
          {featureCards.map((card) => (
            <li key={card.title} className={styles.feature}>
              <PointerLight />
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
        </ul>
      </div>
    </section>
  );
}
