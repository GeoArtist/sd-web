import { useTranslations } from "next-intl";
import Image from "next/image";
import { BrandName } from "@/components/BrandName/BrandName";
import { ButtonLink } from "@/components/Button/Button";
import { HeroScene } from "@/components/HeroScene/HeroScene";

import styles from "./HomeHero.module.scss";

export function HomeHero() {
  const t = useTranslations("home");

  return (
    <section className={styles.hero}>
      <div className={styles.hero__art} aria-hidden="true" />
      {/* the largest picture of the first view: an <img>, which the browser finds in the
          HTML, and not a background, which it finds only after the stylesheet. An
          <img> written here would also be loaded in advance on the subpages. */}
      <Image
        src="/images/home/contours.svg"
        alt=""
        width={1600}
        height={900}
        loading="eager"
        fetchPriority="high"
        className={styles.hero__contours}
      />
      <div className={styles.hero__orb} aria-hidden="true" />
      <div className={styles.hero__inner}>
        <div className={styles.hero__copy}>
          <h1 className={styles.hero__title}>
            <BrandName />
          </h1>
          <p className={styles.hero__slogan}>{t("slogan")}</p>
          <p className={styles.hero__lead}>
            <span>{t("lead1")}</span>
            <span>{t("lead2")}</span>
          </p>
          <div className={styles.hero__actions}>
            <ButtonLink href={`#${t("offerId")}`} variant="primary" size="lg">
              {t("seeOffer")}
            </ButtonLink>
            <ButtonLink href="/kontakt" size="lg">
              {t("write")}
            </ButtonLink>
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}
