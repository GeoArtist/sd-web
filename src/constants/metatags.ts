import type { Metadata } from "next";
import { localizePath } from "@/i18n/paths";
import { type Locale, locales } from "@/i18n/routing";
import type { Localized } from "@/types/localized";
import { company } from "@/constants/company";
import { absoluteUrl } from "@/constants/site";

type ArticleMetadata = {
  publishedTime: Date;
  modifiedTime: Date;
  keywords?: string[];
  image?: { url: string; width: number; height: number; alt: string };
};

/** Picture of link previews for pages without one of their own. */
const defaultSocialImage = (locale: Locale) => ({
  url: locale === "pl" ? company.logoPath : "/logos/social_logo_en.png",
  width: 1200,
  height: 630,
  alt: company.name,
});

const OG_LOCALE: Localized = { pl: "pl_PL", en: "en_GB" };

/**
 * Addresses of a page by language (`hreflang`). Visitors with any other language get
 * the English version, as on the home page (see src/proxy.ts).
 */
export function languageVersions(path: string): Record<string, string> {
  const versions = Object.fromEntries(
    locales.map((locale) => [locale, absoluteUrl(localizePath(path, locale))]),
  );
  return { ...versions, "x-default": versions.en };
}

/**
 * Page metadata with OpenGraph/Twitter in one language. `path` is the Polish path of the
 * page (`/kontakt`; `/` for the home page), whatever the language: the canonical URL is
 * that of the page in `locale`, and every language version names all the others.
 * Pass `article` for blog posts: OG type article, dates, keywords and the post image.
 */
export const GenerateMetatags = (
  title: string,
  description: string,
  path: string,
  locale: Locale,
  article?: ArticleMetadata,
): Metadata => {
  const url = absoluteUrl(localizePath(path, locale));
  const image = article?.image ?? defaultSocialImage(locale);
  const imageUrl = absoluteUrl(image.url);

  return {
    title: title,
    description: description,
    keywords: article?.keywords,
    alternates: { canonical: url, languages: languageVersions(path) },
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
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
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
      card: "summary_large_image",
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
    twitter: { ...metadata.twitter, images: [url] },
  };
}

/** What follows the name of a service in the page title, by category of the offer. */
const OFFER_TITLE_SUFFIX: Record<string, Localized> = {
  geodezja: { pl: "geodeta Olsztyn", en: "surveyor in Olsztyn, Poland" },
  gis: { pl: "usługi GIS", en: "GIS services" },
  "analiza-danych": { pl: "analiza danych", en: "data analysis" },
  programowanie: { pl: "programowanie", en: "software" },
  "uslugi-ai": { pl: "usługi AI", en: "AI services" },
};

/** [category/path of the service, name in the title, description] */
const OFFER_PAGES: [string, Localized, Localized][] = [
  [
    "geodezja/mapa-do-celow-projektowych",
    { pl: "Mapa do celów projektowych", en: "Maps for design purposes" },
    {
      pl: "Mapa do celów projektowych do projektu budowlanego i pozwolenia na budowę. Wersja papierowa i cyfrowa: DXF, DWG, DGN, SHP.",
      en: "Maps for building designs and permits in Poland. Paper and digital versions: DXF, DWG, DGN, SHP.",
    },
  ],
  [
    "geodezja/tyczenia-obiektow-budowlanych",
    { pl: "Tyczenie obiektów budowlanych", en: "Construction setting out" },
    {
      pl: "Tyczenie budynków, budowli, sieci i przyłączy. Wyznaczenie obiektu w terenie, szkic tyczenia i wpis w dzienniku budowy.",
      en: "Setting out of buildings, structures, networks and service connections in Poland: marking on the ground, a setting-out sketch and a construction log entry.",
    },
  ],
  [
    "geodezja/pomiary-inwentaryzacyjne",
    { pl: "Pomiary inwentaryzacyjne", en: "As-built surveys" },
    {
      pl: "Geodezyjna inwentaryzacja powykonawcza budynków, budowli, sieci i przyłączy. Dokumentacja potrzebna do odbioru obiektu.",
      en: "As-built surveys of buildings, structures, networks and service connections. Documentation needed for final acceptance.",
    },
  ],
  [
    "geodezja/wznowienia-granic",
    {
      pl: "Wznowienie i wyznaczenie granic",
      en: "Boundary restoration and marking",
    },
    {
      pl: "Odszukanie lub odtworzenie punktów granicznych na podstawie dokumentacji, stabilizacja znaków w terenie i protokół.",
      en: "Finding or restoring boundary points from documentation, permanent markers on the ground and a report.",
    },
  ],
  [
    "geodezja/podzialy-nieruchomosci",
    { pl: "Podziały nieruchomości", en: "Property subdivision" },
    {
      pl: "Podział nieruchomości z decyzją lub podział rolny. Dokumentacja do ewidencji gruntów i ksiąg wieczystych, nowe punkty graniczne.",
      en: "Property subdivision in Poland, by decision or agricultural. Documents for the land and building register and land and mortgage registers, new boundary points.",
    },
  ],
  [
    "geodezja/rozgraniczenie-nieruchomosci",
    { pl: "Rozgraniczenie nieruchomości", en: "Boundary delimitation" },
    {
      pl: "Ustalenie spornych granic nieruchomości przez geodetę uprawnionego: czynności na gruncie, protokół graniczny lub akt ugody.",
      en: "Establishing disputed property boundaries by a licensed surveyor: work on the ground, a boundary report or a settlement deed.",
    },
  ],
  [
    "geodezja/mapa-do-celow-prawnych",
    { pl: "Mapa do celów prawnych", en: "Maps for legal purposes" },
    {
      pl: "Mapy do podziału, scalenia i połączenia działek, zasiedzenia i służebności gruntowej oraz rejestry i wykazy.",
      en: "Maps for subdividing, consolidating and merging parcels, for adverse possession and land easements, plus registers and lists.",
    },
  ],
  [
    "geodezja/inne-opracowania",
    { pl: "Inne opracowania geodezyjne", en: "Other surveys" },
    {
      pl: "Pomiary sytuacyjno-wysokościowe, objętości mas ziemnych, inwentaryzacje zieleni, modele terenu i pomiary dronem.",
      en: "Topographic surveys, earthwork volumes, green space inventories, terrain models and drone surveys.",
    },
  ],
  [
    "geodezja/obiektowanie-map",
    { pl: "Obiektowanie map", en: "Object-based maps" },
    {
      pl: "Mapy obiektowe w EWMAPA, TurboMap i C-GML. Pliki GML, DXF, DWG, DGN, SHP i PDF, także gotowe do wydruku.",
      en: "Object-based maps in EWMAPA, TurboMap and C-GML. GML, DXF, DWG, DGN, SHP and PDF files, also ready to print.",
    },
  ],
  [
    "gis/opracowania-rastrowe",
    { pl: "Opracowania rastrowe", en: "Raster data" },
    {
      pl: "Numeryczne modele terenu, mapy roślinności, ciepła i hałasu, analizy spektralne oraz analizy zmian w czasie.",
      en: "Digital terrain models, vegetation, heat and noise maps, spectral analysis and analysis of changes over time.",
    },
  ],
  [
    "gis/opracowania-wektorowe",
    { pl: "Opracowania wektorowe", en: "Vector data" },
    {
      pl: "Pozyskiwanie, przetwarzanie i analiza danych wektorowych: infrastruktura, granice, transport, środowisko, planowanie.",
      en: "Acquiring, processing and analysing vector data: infrastructure, boundaries, transport, environment, planning.",
    },
  ],
  [
    "gis/analizy-przestrzenne",
    { pl: "Analizy przestrzenne", en: "Spatial analysis" },
    {
      pl: "Analizy lokalizacyjne, sieciowe, środowiskowe i wielokryterialne. Mapy spadków, stref buforowych i terenów zalewowych.",
      en: "Location, network, environmental and multi-criteria analysis. Maps of slopes, buffer zones and flood-prone areas.",
    },
  ],
  [
    "gis/przestrzenne-bazy-danych",
    { pl: "Przestrzenne bazy danych", en: "Spatial databases" },
    {
      pl: "Budowa i optymalizacja przestrzennych baz danych, np. PostGIS. Szybkie wyszukiwanie i analiza danych według położenia.",
      en: "Building and optimizing spatial databases, e.g. PostGIS. Fast search and analysis of data by location.",
    },
  ],
  [
    "gis/geoportale",
    { pl: "Geoportale", en: "Geoportals" },
    {
      pl: "Geoportale na zamówienie: warstwy tematyczne, analizy na mapie, role i uprawnienia, szyfrowane połączenie.",
      en: "Custom geoportals: thematic layers, analysis on the map, roles and permissions, an encrypted connection.",
    },
  ],
  [
    "gis/ai-w-gis",
    { pl: "AI w GIS", en: "AI in GIS" },
    {
      pl: "Wykrywanie obiektów i zmian na ortofotomapach i danych LiDAR, wybór lokalizacji, asystent AI w geoportalu.",
      en: "Detecting objects and changes in orthophotos and LiDAR data, site selection, an AI assistant in a geoportal.",
    },
  ],
  [
    "analiza-danych/przetwarzanie-danych",
    { pl: "Przetwarzanie danych", en: "Data processing" },
    {
      pl: "Czyszczenie, transformacja i łączenie danych, nowe atrybuty i eksport. Przygotowanie danych do analiz i AI.",
      en: "Cleaning, transforming and combining data, new attributes and export. Preparing data for analysis and AI.",
    },
  ],
  [
    "analiza-danych/harmonizacja-danych",
    { pl: "Harmonizacja danych", en: "Data harmonization" },
    {
      pl: "Dane z różnych źródeł i formatów w jednej spójnej strukturze. Standaryzacja, integracja i kontrola jakości z pomocą AI.",
      en: "Data from different sources and formats in one consistent structure. Standardization, integration and AI-assisted quality control.",
    },
  ],
  [
    "analiza-danych/wizualizacje-danych",
    { pl: "Wizualizacje danych", en: "Data visualization" },
    {
      pl: "Dashboardy, wykresy oraz mapy 2D, 3D i interaktywne. Wizualizacje do raportów i na stronę, także z komentarzem AI.",
      en: "Dashboards, charts and 2D, 3D and interactive maps. Visualizations for reports and websites, also with an AI commentary.",
    },
  ],
  [
    "analiza-danych/prognozy-i-decyzje",
    { pl: "Prognozy i decyzje", en: "Forecasting and decisions" },
    {
      pl: "Analiza danych z pomocą AI, prognozy, wykrywanie anomalii, modele decyzyjne i optymalizacja.",
      en: "AI-assisted data analysis, forecasts, anomaly detection, decision models and optimization.",
    },
  ],
  [
    "analiza-danych/duze-zbiory-i-czujniki",
    { pl: "Duże zbiory i dane z czujników", en: "Big data and sensor data" },
    {
      pl: "Duże zbiory danych bez drogiej hurtowni, szybsze i tańsze zapytania, bazy szeregów czasowych dla danych z czujników.",
      en: "Large datasets without an expensive warehouse, faster and cheaper queries, time series databases for sensor data.",
    },
  ],
  [
    "programowanie/strony-i-aplikacje",
    { pl: "Strony internetowe i aplikacje", en: "Websites and applications" },
    {
      pl: "Strony firmowe, aplikacje webowe i desktopowe, skrypty, aplikacje z mapą, asystent i wyszukiwarka AI na stronie.",
      en: "Company websites, web and desktop applications, scripts, map applications, an AI assistant and search on your website.",
    },
  ],
  [
    "programowanie/integracje-ai",
    { pl: "Integracje AI", en: "AI integrations" },
    {
      pl: "Połączenie AI z systemami firmy: serwery MCP, integracje API, funkcje AI w istniejącej aplikacji, prywatny asystent.",
      en: "Connecting AI with company systems: MCP servers, API integrations, AI features in an existing application, a private assistant.",
    },
  ],
  [
    "uslugi-ai/agenci-i-automatyzacja",
    { pl: "Agenci AI i automatyzacja", en: "AI agents and automation" },
    {
      pl: "Agenci AI do konkretnych procesów, automatyzacja biura, monitoring przetargów, raporty i oferty przygotowywane przez AI.",
      en: "AI agents for specific processes, office automation, tender monitoring, reports and quotes prepared by AI.",
    },
  ],
  [
    "uslugi-ai/dokumenty-i-baza-wiedzy",
    { pl: "Dokumenty i baza wiedzy", en: "Documents and knowledge base" },
    {
      pl: "Automatyczne odczytywanie dokumentów, firmowa baza wiedzy z asystentem, analiza planów miejscowych i decyzji.",
      en: "Automatic document reading, a company knowledge base with an assistant, analysis of local spatial development plans and decisions.",
    },
  ],
  [
    "uslugi-ai/doradztwo-i-szkolenia",
    { pl: "Doradztwo i szkolenia AI", en: "AI consulting and training" },
    {
      pl: "Przegląd możliwości AI w firmie, prototyp w dwa tygodnie, warsztaty i wdrażanie agentów kodujących w zespołach.",
      en: "A review of AI opportunities in your company, a prototype in two weeks, workshops and coding agents for development teams.",
    },
  ],
];

type PageTexts = { title: Localized; description: Localized; path: string };

const pages: Record<string, PageTexts> = {
  home: {
    title: {
      pl: "Soft-Data – geodezja, GIS, analiza danych, programowanie i AI",
      en: "Soft-Data – surveying, GIS, data analysis, software and AI",
    },
    description: {
      pl: "Usługi geodezyjne, GIS, analiza danych, oprogramowanie i wdrożenia AI. Od pomiaru w terenie po działającą aplikację.",
      en: "Land surveying, GIS, data analysis, software and AI deployments. From a field survey to a working application.",
    },
    path: "/",
  },
  "o-nas": {
    title: { pl: "O nas | Soft-Data", en: "About us | Soft-Data" },
    description: {
      pl: "Łączymy geodezję z programowaniem: prace geodezyjno-kartograficzne, analizy, bazy danych, mapy, aplikacje i rozwiązania AI.",
      en: "We combine land surveying with programming: surveying and mapping, analysis, databases, maps, applications and AI solutions.",
    },
    path: "/o-nas",
  },
  kontakt: {
    title: { pl: "Kontakt | Soft-Data", en: "Contact | Soft-Data" },
    description: {
      pl: `Napisz lub zadzwoń: ${company.email}, ${company.phoneLabel}. ${company.name}, ${company.street}, ${company.city}.`,
      en: `Write or call: ${company.email}, ${company.phoneLabel}. ${company.name}, ${company.street}, ${company.city}, Poland.`,
    },
    path: "/kontakt",
  },
  technologie: {
    title: {
      pl: "Technologie, z których korzystamy | Soft-Data",
      en: "Technologies we use | Soft-Data",
    },
    description: {
      pl: "Zobacz, z jakich narzędzi i technologii korzystamy na co dzień: AI, bazy danych, analiza danych, aplikacje webowe i oprogramowanie geodezyjne.",
      en: "See the tools and technologies we use every day: AI, databases, data analysis, web applications and surveying software.",
    },
    path: "/technologie",
  },
  "polityka-prywatnosci": {
    title: {
      pl: "Polityka prywatności | Soft-Data",
      en: "Privacy policy | Soft-Data",
    },
    description: {
      pl: "Zapoznaj się z naszą polityką prywatności, aby dowiedzieć się, jakie dane zbieramy i w jaki sposób je przetwarzamy.",
      en: "Read our privacy policy to find out what data we collect and how we process it.",
    },
    path: "/regulaminy/polityka-prywatnosci",
  },
  "polityka-cookies": {
    title: {
      pl: "Polityka cookies | Soft-Data",
      en: "Cookie policy | Soft-Data",
    },
    description: {
      pl: "Zapoznaj się z naszą polityką cookies, aby dowiedzieć się, jakich plików cookies używamy i w jakim celu.",
      en: "Read our cookie policy to find out which cookies we use and for what purpose.",
    },
    path: "/regulaminy/polityka-cookies",
  },
  ...Object.fromEntries(
    OFFER_PAGES.map(([key, name, description]) => {
      const suffix = OFFER_TITLE_SUFFIX[key.split("/")[0]];
      const title = (locale: Locale) =>
        `${name[locale]} – ${suffix[locale]} | ${company.name}`;
      return [
        key,
        {
          title: { pl: title("pl"), en: title("en") },
          description,
          path: `/oferta/${key}`,
        },
      ];
    }),
  ),
};

/** Keys of the pages that have metadata here. */
export const pageKeys = Object.keys(pages);

/** Metadata of a page by its key; a key that is not there is a mistake in the code. */
export function pageMetadata(key: string, locale: Locale): Metadata {
  const page = pages[key];
  if (!page) throw new Error(`No metadata for the page "${key}"`);
  return GenerateMetatags(
    page.title[locale],
    page.description[locale],
    page.path,
    locale,
  );
}
