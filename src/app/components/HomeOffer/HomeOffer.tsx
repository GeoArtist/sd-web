import Image from "next/image";
import Link from "next/link";
import advice from "@/public/icons/offer/advice.svg";
import agent from "@/public/icons/offer/agent.svg";
import dashboard from "@/public/icons/offer/dashboard.svg";
import data from "@/public/icons/offer/data.svg";
import earth from "@/public/icons/offer/earth.svg";
import gnss from "@/public/icons/offer/gnss.svg";
import knowledge from "@/public/icons/offer/knowledge.svg";
import map from "@/public/icons/offer/roadmap.svg";
import { GlassCard } from "@/components/GlassCard/GlassCard";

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
    text: "Analizy przestrzenne, geoportale, bazy danych, wykrywanie obiektów i zmian z AI.",
    href: "/oferta/gis/opracowania-rastrowe",
  },
  {
    title: "Analiza danych",
    icon: dashboard,
    text: "Przetwarzanie i porządkowanie danych, prognozy, modele decyzyjne, duże zbiory.",
    href: "/oferta/analiza-danych/przetwarzanie-danych",
  },
  {
    title: "Wizualizacje",
    icon: map,
    text: "Dashboardy i raporty z komentarzem AI, interaktywne mapy i wykresy.",
    href: "/oferta/analiza-danych/wizualizacje-danych",
  },
  {
    title: "Programowanie",
    icon: data,
    text: "Strony, aplikacje webowe i desktopowe, skrypty, integracje z AI.",
    href: "/oferta/programowanie/strony-i-aplikacje",
  },
  {
    title: "Agenci AI",
    icon: agent,
    text: "Agenci do konkretnych procesów, automatyzacja biura, monitoring przetargów.",
    href: "/oferta/uslugi-ai/agenci-i-automatyzacja",
  },
  {
    title: "Baza wiedzy",
    icon: knowledge,
    text: "Wiedza firmy w jednym miejscu: wyszukiwanie oraz błyskawiczne odpowiedzi ze wskazaniem źródła.",
    href: "/oferta/uslugi-ai/dokumenty-i-baza-wiedzy",
  },
  {
    title: "Doradztwo AI",
    icon: advice,
    text: "Gdzie AI się opłaci, a gdzie nie: przegląd procesów, warsztaty, szkolenia zespołu.",
    href: "/oferta/uslugi-ai/doradztwo-i-szkolenia",
  },
];

export function HomeOffer() {
  return (
    <section id="oferta" className={styles.offer} aria-labelledby="home-offer">
      <div className={styles.offer__inner}>
        <h2 id="home-offer" className={styles.offer__heading}>
          Czym się zajmujemy
        </h2>
        <ul className={styles.offer__grid}>
          {tiles.map((tile, index) => (
            <li
              key={tile.title}
              className={styles.offer__item}
              style={{ "--i": index } as React.CSSProperties}
            >
              <GlassCard as="article" className={styles.tile}>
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
              </GlassCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
