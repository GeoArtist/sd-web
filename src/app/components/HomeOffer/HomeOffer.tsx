import { offerTiles } from "@/constants/homeOfferTiles";
import { offerServices } from "@/constants/offerCategories";
import { serviceHref } from "@/constants/offerNav";
import { OfferIndex, type OfferRow } from "@/components/OfferIndex/OfferIndex";

import styles from "./HomeOffer.module.scss";

/** Each row shows the picture of the service it leads to. */
const rows: OfferRow[] = offerTiles.map(({ title, text, href }) => {
  const service = offerServices.find(
    (offer) => serviceHref(offer.category, offer.path) === href,
  )!;
  return { title, text, href, image: service.imgUrl!, path: service.path };
});

export function HomeOffer() {
  return (
    <section id="oferta" className={styles.offer} aria-labelledby="home-offer">
      <div className={styles.offer__inner}>
        <h2 id="home-offer" className={styles.offer__heading}>
          Czym się zajmujemy
        </h2>
        <OfferIndex rows={rows} />
      </div>
    </section>
  );
}
