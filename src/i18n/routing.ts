import { defineRouting } from "next-intl/routing";

export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";

/** Set when the visitor picks a language in the switcher; read by src/proxy.ts. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Category and service of the offer: Polish segment -> English segment. */
const OFFER_SLUGS = {
  geodezja: {
    slug: "surveying",
    services: {
      "mapa-do-celow-projektowych": "maps-for-design-purposes",
      "tyczenia-obiektow-budowlanych": "construction-setting-out",
      "pomiary-inwentaryzacyjne": "as-built-surveys",
      "wznowienia-granic": "boundary-restoration",
      "podzialy-nieruchomosci": "property-subdivision",
      "rozgraniczenie-nieruchomosci": "boundary-delimitation",
      "mapa-do-celow-prawnych": "maps-for-legal-purposes",
      "inne-opracowania": "other-surveys",
      "obiektowanie-map": "object-based-maps",
    },
  },
  gis: {
    slug: "gis",
    services: {
      "opracowania-rastrowe": "raster-data",
      "opracowania-wektorowe": "vector-data",
      "analizy-przestrzenne": "spatial-analysis",
      "przestrzenne-bazy-danych": "spatial-databases",
      geoportale: "geoportals",
      "ai-w-gis": "ai-in-gis",
    },
  },
  "analiza-danych": {
    slug: "data-analysis",
    services: {
      "przetwarzanie-danych": "data-processing",
      "harmonizacja-danych": "data-harmonization",
      "wizualizacje-danych": "data-visualization",
      "prognozy-i-decyzje": "forecasting-and-decisions",
      "duze-zbiory-i-czujniki": "big-data-and-sensors",
    },
  },
  programowanie: {
    slug: "software",
    services: {
      "strony-i-aplikacje": "websites-and-apps",
      "integracje-ai": "ai-integrations",
    },
  },
  "uslugi-ai": {
    slug: "ai-services",
    services: {
      "agenci-i-automatyzacja": "agents-and-automation",
      "dokumenty-i-baza-wiedzy": "documents-and-knowledge-base",
      "doradztwo-i-szkolenia": "consulting-and-training",
    },
  },
} as const;

type Pathnames = Record<`/${string}`, { en: `/${string}` }>;

const offerPathnames: Pathnames = Object.fromEntries(
  Object.entries(OFFER_SLUGS).flatMap(([category, { slug, services }]) =>
    Object.entries(services).map(([service, english]) => [
      `/oferta/${category}/${service}`,
      { en: `/services/${slug}/${english}` },
    ]),
  ),
);

/**
 * The code knows a page by its Polish path; this is its address in English (after
 * `/en`). A path that is not here is the same in both languages: `/`, blog posts.
 */
export const pathnames: Pathnames = {
  "/o-nas": { en: "/about" },
  "/kontakt": { en: "/contact" },
  "/technologie": { en: "/technologies" },
  "/regulaminy/polityka-prywatnosci": { en: "/legal/privacy-policy" },
  "/regulaminy/polityka-cookies": { en: "/legal/cookie-policy" },
  "/blog/strona/[page]": { en: "/blog/page/[page]" },
  ...offerPathnames,
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Polish addresses have no prefix: they are the ones the site has always had
  localePrefix: "as-needed",
  pathnames,
  // The address alone decides about the language. The one exception, the first visit to
  // the home page, is in src/proxy.ts.
  localeDetection: false,
  localeCookie: false,
  // hreflang links are in the metadata of the pages and in the sitemap
  alternateLinks: false,
});
