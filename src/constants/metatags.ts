import type { Metadata } from "next";
import { company } from "@/constants/company";
import { absoluteUrl } from "@/constants/site";
import { MetaTagsCollection } from "@/types/metatags";

type ArticleMetadata = {
  publishedTime: Date;
  modifiedTime: Date;
  keywords?: string[];
  image?: { url: string; width: number; height: number; alt: string };
};

const DEFAULT_SOCIAL_IMAGE = {
  url: company.logoPath,
  width: 1200,
  height: 630,
  alt: company.name,
};

/**
 * Page metadata with OpenGraph/Twitter. `path` is the path of the page on the site
 * (`/kontakt`; empty for the home page): it becomes the absolute canonical URL.
 * Pass `article` for blog posts: OG type article, dates, keywords and the post image.
 */
export const GenerateMetatags = (
  title: string,
  description: string,
  path: string,
  article?: ArticleMetadata,
): Metadata => {
  const url = absoluteUrl(path);
  const image = article?.image ?? DEFAULT_SOCIAL_IMAGE;
  const imageUrl = absoluteUrl(image.url);

  return {
    title: title,
    description: description,
    keywords: article?.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: title,
      description: description,
      siteName: company.name,
      url: url,
      images: [
        {
          url: imageUrl,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
      locale: "pl_PL",
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.publishedTime.toISOString(),
            modifiedTime: article.modifiedTime.toISOString(),
            tags: article.keywords,
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: article?.image ? "summary_large_image" : "summary",
      title: title,
      description: description,
      images: [imageUrl],
      site: "@softdatageo",
      creator: "@softdatageo",
    },
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  };
};

/**
 * Metadata of a 404 page. It replaces what the page would inherit from the root
 * layout: the title, the canonical address and the cards of the home page.
 */
export function notFoundMetadata(title: string): Metadata {
  return {
    title: `${title} | ${company.name}`,
    description: null,
    alternates: null,
    openGraph: null,
    twitter: null,
    robots: { index: false },
  };
}

type SocialImage = { src: string; width: number; height: number };

/** The same metadata with a picture of its own on the cards of social media. */
export function withSocialImage(
  metadata: Metadata,
  { src, width, height }: SocialImage,
  alt: string,
): Metadata {
  const url = absoluteUrl(src);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [{ url, width, height, alt }] },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      images: [url],
    },
  };
}

/** What follows the name of a service in the page title, by category of the offer. */
const OFFER_TITLE_SUFFIX: Record<string, string> = {
  geodezja: "geodeta Olsztyn",
  gis: "usługi GIS",
  "analiza-danych": "analiza danych",
  programowanie: "programowanie",
  "uslugi-ai": "usługi AI",
};

/** [category/path of the service, name in the title, description] */
const OFFER_PAGES: [string, string, string][] = [
  [
    "geodezja/mapa-do-celow-projektowych",
    "Mapa do celów projektowych",
    "Mapa do celów projektowych do projektu budowlanego i pozwolenia na budowę. Wersja papierowa i cyfrowa: DXF, DWG, DGN, SHP.",
  ],
  [
    "geodezja/tyczenia-obiektow-budowlanych",
    "Tyczenie obiektów budowlanych",
    "Tyczenie budynków, budowli, sieci i przyłączy. Wyznaczenie obiektu w terenie, szkic tyczenia i wpis w dzienniku budowy.",
  ],
  [
    "geodezja/pomiary-inwentaryzacyjne",
    "Pomiary inwentaryzacyjne",
    "Geodezyjna inwentaryzacja powykonawcza budynków, budowli, sieci i przyłączy. Dokumentacja potrzebna do odbioru obiektu.",
  ],
  [
    "geodezja/wznowienia-granic",
    "Wznowienie i wyznaczenie granic",
    "Odszukanie lub odtworzenie punktów granicznych na podstawie dokumentacji, stabilizacja znaków w terenie i protokół.",
  ],
  [
    "geodezja/podzialy-nieruchomosci",
    "Podziały nieruchomości",
    "Podział nieruchomości z decyzją lub podział rolny. Dokumentacja do ewidencji gruntów i ksiąg wieczystych, nowe punkty graniczne.",
  ],
  [
    "geodezja/rozgraniczenie-nieruchomosci",
    "Rozgraniczenie nieruchomości",
    "Ustalenie spornych granic nieruchomości przez geodetę uprawnionego: czynności na gruncie, protokół graniczny lub akt ugody.",
  ],
  [
    "geodezja/mapa-do-celow-prawnych",
    "Mapa do celów prawnych",
    "Mapy do podziału, scalenia i połączenia działek, zasiedzenia i służebności gruntowej oraz rejestry i wykazy.",
  ],
  [
    "geodezja/inne-opracowania",
    "Inne opracowania geodezyjne",
    "Pomiary sytuacyjno-wysokościowe, objętości mas ziemnych, inwentaryzacje zieleni, modele terenu i pomiary dronem.",
  ],
  [
    "geodezja/obiektowanie-map",
    "Obiektowanie map",
    "Mapy obiektowe w EWMAPA, TurboMap i C-GML. Pliki GML, DXF, DWG, DGN, SHP i PDF, także gotowe do wydruku.",
  ],

  [
    "gis/opracowania-rastrowe",
    "Opracowania rastrowe",
    "Numeryczne modele terenu, mapy roślinności, ciepła i hałasu, analizy spektralne oraz analizy zmian w czasie.",
  ],
  [
    "gis/opracowania-wektorowe",
    "Opracowania wektorowe",
    "Pozyskiwanie, przetwarzanie i analiza danych wektorowych: infrastruktura, granice, transport, środowisko, planowanie.",
  ],
  [
    "gis/analizy-przestrzenne",
    "Analizy przestrzenne",
    "Analizy lokalizacyjne, sieciowe, środowiskowe i wielokryterialne. Mapy spadków, stref buforowych i terenów zalewowych.",
  ],
  [
    "gis/przestrzenne-bazy-danych",
    "Przestrzenne bazy danych",
    "Budowa i optymalizacja przestrzennych baz danych, np. PostGIS. Szybkie wyszukiwanie i analiza danych według położenia.",
  ],
  [
    "gis/geoportale",
    "Geoportale",
    "Geoportale na zamówienie: warstwy tematyczne, analizy na mapie, role i uprawnienia, szyfrowane połączenie.",
  ],
  [
    "gis/ai-w-gis",
    "AI w GIS",
    "Wykrywanie obiektów i zmian na ortofotomapach i danych LiDAR, wybór lokalizacji, asystent AI w geoportalu.",
  ],

  [
    "analiza-danych/przetwarzanie-danych",
    "Przetwarzanie danych",
    "Czyszczenie, transformacja i łączenie danych, nowe atrybuty i eksport. Przygotowanie danych do analiz i AI.",
  ],
  [
    "analiza-danych/harmonizacja-danych",
    "Harmonizacja danych",
    "Dane z różnych źródeł i formatów w jednej spójnej strukturze. Standaryzacja, integracja i kontrola jakości z pomocą AI.",
  ],
  [
    "analiza-danych/wizualizacje-danych",
    "Wizualizacje danych",
    "Dashboardy, wykresy oraz mapy 2D, 3D i interaktywne. Wizualizacje do raportów i na stronę, także z komentarzem AI.",
  ],
  [
    "analiza-danych/prognozy-i-decyzje",
    "Prognozy i decyzje",
    "Analiza danych z pomocą AI, prognozy, wykrywanie anomalii, modele decyzyjne i optymalizacja.",
  ],
  [
    "analiza-danych/duze-zbiory-i-czujniki",
    "Duże zbiory i dane z czujników",
    "Duże zbiory danych bez drogiej hurtowni, szybsze i tańsze zapytania, bazy szeregów czasowych dla danych z czujników.",
  ],

  [
    "programowanie/strony-i-aplikacje",
    "Strony internetowe i aplikacje",
    "Strony firmowe, aplikacje webowe i desktopowe, skrypty, aplikacje z mapą, asystent i wyszukiwarka AI na stronie.",
  ],
  [
    "programowanie/integracje-ai",
    "Integracje AI",
    "Połączenie AI z systemami firmy: serwery MCP, integracje API, funkcje AI w istniejącej aplikacji, prywatny asystent.",
  ],

  [
    "uslugi-ai/agenci-i-automatyzacja",
    "Agenci AI i automatyzacja",
    "Agenci AI do konkretnych procesów, automatyzacja biura, monitoring przetargów, raporty i oferty przygotowywane przez AI.",
  ],
  [
    "uslugi-ai/dokumenty-i-baza-wiedzy",
    "Dokumenty i baza wiedzy",
    "Automatyczne odczytywanie dokumentów, firmowa baza wiedzy z asystentem, analiza planów miejscowych i decyzji.",
  ],
  [
    "uslugi-ai/doradztwo-i-szkolenia",
    "Doradztwo i szkolenia AI",
    "Przegląd możliwości AI w firmie, prototyp w dwa tygodnie, warsztaty i wdrażanie agentów kodujących w zespołach.",
  ],
];

const offerMetadata: MetaTagsCollection = Object.fromEntries(
  OFFER_PAGES.map(([key, name, description]) => {
    const suffix = OFFER_TITLE_SUFFIX[key.split("/")[0]];
    return [
      key,
      GenerateMetatags(
        `${name} – ${suffix} | ${company.name}`,
        description,
        `/oferta/${key}`,
      ),
    ];
  }),
);

export const pagesMetadata: MetaTagsCollection = {
  home: GenerateMetatags(
    "Soft-Data – geodezja, GIS, analiza danych, programowanie i AI",
    "Usługi geodezyjne, GIS, analiza danych, oprogramowanie i wdrożenia AI. Od pomiaru w terenie po działającą aplikację.",
    "",
  ),
  "o-nas": GenerateMetatags(
    "O nas | Soft-Data",
    "Łączymy geodezję z programowaniem: prace geodezyjno-kartograficzne, analizy, bazy danych, mapy, aplikacje i rozwiązania AI.",
    "/o-nas",
  ),
  kontakt: GenerateMetatags(
    "Kontakt | Soft-Data",
    `Napisz lub zadzwoń: ${company.email}, ${company.phoneLabel}. ${company.name}, ${company.street}, ${company.city}.`,
    "/kontakt",
  ),
  technologie: GenerateMetatags(
    "Technologie, z których korzystamy | Soft-Data",
    "Zobacz, z jakich narzędzi i technologii korzystamy na co dzień: AI, bazy danych, analiza danych, aplikacje webowe i oprogramowanie geodezyjne.",
    "/technologie",
  ),
  "polityka-prywatnosci": GenerateMetatags(
    "Polityka prywatności | Soft-Data",
    "Zapoznaj się z naszą polityką prywatności, aby dowiedzieć się, jakie dane zbieramy i w jaki sposób je przetwarzamy.",
    "/regulaminy/polityka-prywatnosci",
  ),
  "polityka-cookies": GenerateMetatags(
    "Polityka cookies | Soft-Data",
    "Zapoznaj się z naszą polityką cookies, aby dowiedzieć się, jakich plików cookies używamy i w jakim celu.",
    "/regulaminy/polityka-cookies",
  ),
  ...offerMetadata,
};

/** Metadata of a page by its key; a key that is not there is a mistake in the code. */
export function pageMetadata(key: string): Metadata {
  const metadata = pagesMetadata[key];
  if (!metadata) throw new Error(`No metadata for the page "${key}"`);
  return metadata;
}
