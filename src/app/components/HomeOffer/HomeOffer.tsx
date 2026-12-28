import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { offerTiles } from "@/constants/homeOfferTiles";
import { offerServices } from "@/constants/offerCategories";
import { serviceHref } from "@/constants/offerNav";
import { OfferIndex, type OfferRow } from "@/components/OfferIndex/OfferIndex";

import styles from "./HomeOffer.module.scss";

/** Each row shows the picture of the service it leads to. */
const rowsIn = (locale: Locale): OfferRow[] =>
  offerTiles.map(({ title, text, href }) => {
    const service = offerServices.find(
      (offer) => serviceHref(offer.category, offer.path) === href,
    )!;
    return {
      title: title[locale],
      text: text[locale],
      href,
      image: service.imgUrl![locale],
      path: service.path,
    };
  });

export function HomeOffer() {
  const t = useTranslations("home");
  const rows = rowsIn(useLocale());

  return (
    <section
      id={t("offerId")}
      className={styles.offer}
      aria-labelledby="home-offer"
    >
      <div className={styles.offer__inner}>
        <h2 id="home-offer" className={styles.offer__heading}>
          {t("offer")}
        </h2>
        <OfferIndex rows={rows} />
      </div>
    </section>
  );
}
