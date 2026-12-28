import { useTranslations } from "next-intl";
import detection from "@/public/images/home/ai-gis-detection.jpg";
import orthophoto from "@/public/images/home/ai-gis-orthophoto.jpg";
import { serviceHref } from "@/constants/offerNav";
import { ButtonLink } from "@/components/Button/Button";
import { ImageCompare } from "@/components/ImageCompare/ImageCompare";

import styles from "./HomeAiGis.module.scss";

/** One service of the offer, shown on an example: objects detected on an aerial photo. */
export function HomeAiGis() {
  const t = useTranslations("aiGis");

  return (
    <section className={styles.aiGis} aria-labelledby="home-ai-gis">
      <div className={styles.aiGis__inner}>
        <div className={styles.aiGis__header}>
          <p className={styles.aiGis__label}>{t("label")}</p>
          <h2 id="home-ai-gis" className={styles.aiGis__heading}>
            {t("heading")}
          </h2>
          <p className={styles.aiGis__lead}>{t("lead")}</p>
          <ButtonLink href={serviceHref("gis", "ai-w-gis")} variant="primary">
            {t("action")}
          </ButtonLink>
        </div>
        <ImageCompare
          label={t("slider")}
          source={{
            image: orthophoto,
            label: t("photo"),
            alt: t("photoAlt"),
          }}
          result={{
            image: detection,
            label: t("result"),
            alt: t("resultAlt"),
          }}
        />
      </div>
    </section>
  );
}
