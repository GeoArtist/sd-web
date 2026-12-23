import Image from "next/image";
import Link from "next/link";
import dashboard from "@/public/icons/offer/dashboard.svg";
import data from "@/public/icons/offer/data.svg";
import drone from "@/public/icons/offer/drone.svg";
import earth from "@/public/icons/offer/earth.svg";
import gnss from "@/public/icons/offer/gnss.svg";
import map from "@/public/icons/offer/roadmap.svg";
import { Spotlight } from "./Spotlight";

import styles from "./HomeOffer.module.scss";

type OfferTile = {
  title: string;
  icon: string;
  text: string;
  href?: string;
};

const tiles: OfferTile[] = [
  {
    title: "Geodezja",
    icon: gnss,
    text: "Mapy do celów projektowych, tyczenia, inwentaryzacje, podziały i rozgraniczenia nieruchomości.",
    href: "/oferta/geodezja/mapa-do-celow-projektowych",
  },
  {
    title: "GIS",
    icon: earth,
    text: "Opracowania rastrowe i wektorowe, analizy przestrzenne, bazy danych, geoportale.",
    href: "/oferta/gis/opracowania-rastrowe",
  },
  {
    title: "Drony",
    icon: drone,
    text: "Zdjęcia i pomiary z powietrza.",
  },
  {
    title: "Analiza danych",
    icon: dashboard,
    text: "Przetwarzanie i harmonizacja danych z różnych źródeł.",
    href: "/oferta/analiza-danych/przetwarzanie-danych",
  },
  {
    title: "Wizualizacje",
    icon: map,
    text: "Mapy, wykresy i dashboardy, które da się zrozumieć od razu.",
    href: "/oferta/analiza-danych/wizualizacje-danych",
  },
  {
    title: "Programowanie",
    icon: data,
    text: "Aplikacje webowe, automatyzacja pracy z danymi i narzędzia oparte na AI.",
    href: "/technologie",
  },
];

export function HomeOffer() {
  return (
    <section id="oferta" className={styles.offer} aria-labelledby="home-offer">
      <div className={styles.offer__inner}>
        <h2 id="home-offer" className={styles.offer__heading}>
          Czym się zajmujemy
        </h2>
        <Spotlight className={styles.offer__grid}>
          {tiles.map((tile, index) => (
            <li
              key={tile.title}
              className={styles.offer__item}
              style={{ "--i": index } as React.CSSProperties}
            >
              <article className={styles.tile} data-spot>
                <span className={styles.tile__clip} aria-hidden="true">
                  <span className={styles.tile__light} data-spot-light />
                </span>
                <Image
                  src={tile.icon}
                  alt=""
                  className={styles.tile__icon}
                  width={60}
                  height={60}
                />
                <h3 className={styles.tile__title}>
                  {tile.href ? (
                    <Link href={tile.href} className={styles.tile__link}>
                      {tile.title}
                    </Link>
                  ) : (
                    tile.title
                  )}
                </h3>
                <p className={styles.tile__text}>{tile.text}</p>
              </article>
            </li>
          ))}
        </Spotlight>
      </div>
    </section>
  );
}
