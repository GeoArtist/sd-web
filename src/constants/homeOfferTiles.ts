import type { StaticImageData } from "next/image";
import advice from "@/public/icons/offer/advice.svg";
import agent from "@/public/icons/offer/agent.svg";
import dashboard from "@/public/icons/offer/dashboard.svg";
import data from "@/public/icons/offer/data.svg";
import earth from "@/public/icons/offer/earth.svg";
import gnss from "@/public/icons/offer/gnss.svg";
import knowledge from "@/public/icons/offer/knowledge.svg";
import map from "@/public/icons/offer/roadmap.svg";
import { categoryHref, serviceHref } from "@/constants/offerNav";

export type OfferTile = {
  title: string;
  icon: StaticImageData;
  text: string;
  href: string;
};

/** Tiles of "Czym się zajmujemy" on the home page: each leads into the offer. */
export const offerTiles: OfferTile[] = [
  {
    title: "Geodezja",
    icon: gnss,
    text: "Mapy do celów projektowych, tyczenie budynków, inwentaryzacje powykonawcze, podziały i rozgraniczenia nieruchomości.",
    href: categoryHref("geodezja"),
  },
  {
    title: "GIS",
    icon: earth,
    text: "Analizy przestrzenne, geoportale, bazy danych, wykrywanie obiektów i zmian z AI.",
    href: categoryHref("gis"),
  },
  {
    title: "Analiza danych",
    icon: dashboard,
    text: "Przetwarzanie i porządkowanie danych, prognozy, modele decyzyjne, duże zbiory.",
    href: categoryHref("analiza-danych"),
  },
  {
    title: "Wizualizacje",
    icon: map,
    text: "Dashboardy i raporty z komentarzem AI, interaktywne mapy i wykresy.",
    href: serviceHref("analiza-danych", "wizualizacje-danych"),
  },
  {
    title: "Programowanie",
    icon: data,
    text: "Strony, aplikacje webowe i desktopowe, skrypty, integracje z AI.",
    href: categoryHref("programowanie"),
  },
  {
    title: "Agenci AI",
    icon: agent,
    text: "Agenci do konkretnych procesów, automatyzacja biura, monitoring przetargów.",
    href: categoryHref("uslugi-ai"),
  },
  {
    title: "Baza wiedzy",
    icon: knowledge,
    text: "Wiedza firmy w jednym miejscu: wyszukiwanie i odpowiedzi ze wskazaniem źródła.",
    href: serviceHref("uslugi-ai", "dokumenty-i-baza-wiedzy"),
  },
  {
    title: "Doradztwo AI",
    icon: advice,
    text: "Gdzie AI się opłaci, a gdzie nie: przegląd procesów, warsztaty, szkolenia zespołu.",
    href: serviceHref("uslugi-ai", "doradztwo-i-szkolenia"),
  },
];
