import detection from "@/public/images/home/ai-gis-detection.jpg";
import orthophoto from "@/public/images/home/ai-gis-orthophoto.jpg";
import { serviceHref } from "@/constants/offerNav";
import { ButtonLink } from "@/components/Button/Button";
import { ImageCompare } from "@/components/ImageCompare/ImageCompare";

import styles from "./HomeAiGis.module.scss";

/** One service of the offer, shown on an example: objects detected on an aerial photo. */
export function HomeAiGis() {
  return (
    <section className={styles.aiGis} aria-labelledby="home-ai-gis">
      <div className={styles.aiGis__inner}>
        <div className={styles.aiGis__header}>
          <p className={styles.aiGis__label}>Przykład usługi</p>
          <h2 id="home-ai-gis" className={styles.aiGis__heading}>
            AI w GIS: ze zdjęcia lotniczego do gotowej mapy
          </h2>
          <p className={styles.aiGis__lead}>
            Model AI znajduje na ortofotomapie budynki, drogi, drzewa i panele
            fotowoltaiczne, a my sprawdzamy wynik i oddajemy go jako warstwę
            GIS. To jedna z naszych usług: zakres prac i sposób kontroli
            opisujemy w ofercie.
          </p>
          <ButtonLink href={serviceHref("gis", "ai-w-gis")} variant="primary">
            Zobacz usługę AI w GIS
          </ButtonLink>
        </div>
        <ImageCompare
          label="Podział między wynikiem a zdjęciem lotniczym"
          source={{
            image: orthophoto,
            label: "Zdjęcie lotnicze",
            alt: "Zdjęcie lotnicze osiedla domów jednorodzinnych z drogą, lasem i stawem",
          }}
          result={{
            image: detection,
            label: "Wynik z AI",
            alt: "To samo miejsce z obrysami wykrytych budynków, dróg, drzew, paneli fotowoltaicznych i stawu",
          }}
        />
      </div>
    </section>
  );
}
