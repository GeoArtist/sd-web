// Categories of the offer (their names are in the messages, `offerCategories`) and the addresses of its pages. No images here, so the
// menus of the top bar can use it without pulling the whole offer into the browser.

export const offerCategoryNav = [
  {
    slug: "geodezja",
    firstService: "mapa-do-celow-projektowych",
  },
  { slug: "gis", firstService: "opracowania-rastrowe" },
  {
    slug: "analiza-danych",
    firstService: "przetwarzanie-danych",
  },
  {
    slug: "programowanie",
    firstService: "strony-i-aplikacje",
  },
  {
    slug: "uslugi-ai",
    firstService: "agenci-i-automatyzacja",
  },
] as const;

/** Id of the list of the offer menu: its links give the order of the services. */
export const OFFER_MENU_ID = "offer-menu";

/** Id of the block that holds the text of a service: the offer menu scrolls to it. */
export const OFFER_CONTENT_ID = "offer-content";

export type CategorySlug = (typeof offerCategoryNav)[number]["slug"];

/** Address of the section of a category: its pages start with it. */
export function categoryPath(category: CategorySlug): string {
  return `/oferta/${category}`;
}

/** Address of the page of a service. */
export function serviceHref(category: CategorySlug, service: string): string {
  return `${categoryPath(category)}/${service}`;
}

/** Address a category opens at: the page of its first service. */
export function categoryHref(category: CategorySlug): string {
  const { firstService } = offerCategoryNav.find(
    (item) => item.slug === category,
  )!;
  return serviceHref(category, firstService);
}
