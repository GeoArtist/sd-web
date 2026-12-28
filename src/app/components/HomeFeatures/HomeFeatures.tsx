import { useLocale, useTranslations } from "next-intl";
import { featureCards } from "@/constants/featureCards";
import { MaskIcon } from "@/components/MaskIcon/MaskIcon";
import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./HomeFeatures.module.scss";

export function HomeFeatures() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className={styles.features} aria-labelledby="home-features">
      <div className={styles.features__inner}>
        <h2 id="home-features" className={styles.features__heading}>
          {t("features")}
        </h2>
        <ul className={styles.features__list}>
          {featureCards.map((card) => (
            <li key={card.icon.src} className={styles.feature}>
              <PointerLight />
              <MaskIcon icon={card.icon} />
              <h3 className={styles.feature__title}>{card.title[locale]}</h3>
              <p className={styles.feature__text}>{card.description[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
