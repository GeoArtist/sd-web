import { categoryHref, serviceHref } from "@/constants/offerNav";

type OfferTile = {
  title: string;
  text: string;
  href: string;
};

/** Tiles of "Czym się zajmujemy" on the home page: each leads into the offer. */
export const offerTiles: OfferTile[] = [
  {
    title: "Geodezja",
    text: "Mapy do celów projektowych, tyczenie budynków, inwentaryzacje powykonawcze, podziały i rozgraniczenia nieruchomości.",
    href: categoryHref("geodezja"),
  },
  {
    title: "GIS",
    text: "Analizy przestrzenne, geoportale, bazy danych, wykrywanie obiektów i zmian z AI.",
    href: categoryHref("gis"),
  },
  {
    title: "Analiza danych",
    text: "Przetwarzanie i porządkowanie danych, prognozy, modele decyzyjne, duże zbiory.",
    href: categoryHref("analiza-danych"),
  },
  {
    title: "Wizualizacje",
    text: "Dashboardy i raporty z komentarzem AI, interaktywne mapy i wykresy.",
    href: serviceHref("analiza-danych", "wizualizacje-danych"),
  },
  {
    title: "Programowanie",
    text: "Strony, aplikacje webowe i desktopowe, skrypty, integracje z AI.",
    href: categoryHref("programowanie"),
  },
  {
    title: "Agenci AI",
    text: "Agenci do konkretnych procesów, automatyzacja biura, monitoring przetargów.",
    href: categoryHref("uslugi-ai"),
  },
  {
    title: "Baza wiedzy",
    text: "Wiedza firmy w jednym miejscu: wyszukiwanie i odpowiedzi ze wskazaniem źródła.",
    href: serviceHref("uslugi-ai", "dokumenty-i-baza-wiedzy"),
  },
  {
    title: "Doradztwo AI",
    text: "Gdzie AI się opłaci, a gdzie nie: przegląd procesów, warsztaty, szkolenia zespołu.",
    href: serviceHref("uslugi-ai", "doradztwo-i-szkolenia"),
  },
];
