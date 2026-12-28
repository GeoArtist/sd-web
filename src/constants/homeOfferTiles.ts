import type { Localized } from "@/types/localized";
import { categoryHref, serviceHref } from "@/constants/offerNav";

type OfferTile = {
  title: Localized;
  text: Localized;
  href: string;
};

/** Tiles of "Czym się zajmujemy" on the home page: each leads into the offer. */
export const offerTiles: OfferTile[] = [
  {
    title: { pl: "Geodezja", en: "Land surveying" },
    text: {
      pl: "Mapy do celów projektowych, tyczenie budynków, inwentaryzacje powykonawcze, podziały i rozgraniczenia nieruchomości.",
      en: "Maps for design purposes, setting out of buildings, as-built surveys, property subdivision and boundary delimitation.",
    },
    href: categoryHref("geodezja"),
  },
  {
    title: { pl: "GIS", en: "GIS" },
    text: {
      pl: "Analizy przestrzenne, geoportale, bazy danych, wykrywanie obiektów i zmian z AI.",
      en: "Spatial analysis, geoportals, databases, detection of objects and changes with AI.",
    },
    href: categoryHref("gis"),
  },
  {
    title: { pl: "Analiza danych", en: "Data analysis" },
    text: {
      pl: "Przetwarzanie i porządkowanie danych, prognozy, modele decyzyjne, duże zbiory.",
      en: "Data processing and cleaning, forecasts, decision models, big data.",
    },
    href: categoryHref("analiza-danych"),
  },
  {
    title: { pl: "Wizualizacje", en: "Visualizations" },
    text: {
      pl: "Dashboardy i raporty z komentarzem AI, interaktywne mapy i wykresy.",
      en: "Dashboards and reports with an AI commentary, interactive maps and charts.",
    },
    href: serviceHref("analiza-danych", "wizualizacje-danych"),
  },
  {
    title: { pl: "Programowanie", en: "Software" },
    text: {
      pl: "Strony, aplikacje webowe i desktopowe, skrypty, integracje z AI.",
      en: "Websites, web and desktop applications, scripts, AI integrations.",
    },
    href: categoryHref("programowanie"),
  },
  {
    title: { pl: "Agenci AI", en: "AI agents" },
    text: {
      pl: "Agenci do konkretnych procesów, automatyzacja biura, monitoring przetargów.",
      en: "Agents for specific processes, office automation, tender monitoring.",
    },
    href: categoryHref("uslugi-ai"),
  },
  {
    title: { pl: "Baza wiedzy", en: "Knowledge base" },
    text: {
      pl: "Wiedza firmy w jednym miejscu: wyszukiwanie i odpowiedzi ze wskazaniem źródła.",
      en: "Company knowledge in one place: search and answers with the source indicated.",
    },
    href: serviceHref("uslugi-ai", "dokumenty-i-baza-wiedzy"),
  },
  {
    title: { pl: "Doradztwo AI", en: "AI consulting" },
    text: {
      pl: "Gdzie AI się opłaci, a gdzie nie: przegląd procesów, warsztaty, szkolenia zespołu.",
      en: "Where AI pays off and where it does not: process review, workshops, team training.",
    },
    href: serviceHref("uslugi-ai", "doradztwo-i-szkolenia"),
  },
];
