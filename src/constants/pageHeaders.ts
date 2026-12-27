import type { CategorySlug } from "@/constants/offerNav";
import { regulations } from "@/constants/regulations";

type HeaderArt =
  | "oferta"
  | "oferta-gis"
  | "oferta-analiza-danych"
  | "oferta-programowanie"
  | "oferta-uslugi-ai"
  | "o-nas"
  | "technologie"
  | "kontakt"
  | "blog";

type PageHeaderContent = {
  title: string;
  /** One line under the title. */
  tagline?: string;
  /** For titles of several words: a smaller size. */
  long?: boolean;
  /** Picture on the right side of the header, behind the title. */
  art?: HeaderArt;
  /**
   * The title is the heading (`h1`) of the page. Not on pages whose heading is the
   * title of their content (a service, a blog post): a page has one `h1`.
   */
  isHeading: boolean;
  /** The place of the page on the map behind the headers, 0..1 from its top left corner. */
  place: [x: number, y: number];
};

const offerHeaders: Record<
  CategorySlug,
  Pick<PageHeaderContent, "art" | "place">
> = {
  geodezja: { art: "oferta", place: [0.7, 0.5] },
  gis: { art: "oferta-gis", place: [0.6, 0.4] },
  "analiza-danych": { art: "oferta-analiza-danych", place: [0.79, 0.62] },
  programowanie: { art: "oferta-programowanie", place: [0.56, 0.6] },
  "uslugi-ai": { art: "oferta-uslugi-ai", place: [0.82, 0.36] },
};

const pages: Record<string, PageHeaderContent> = {
  "/o-nas": {
    title: "O nas",
    tagline: "Geodezja | GIS | Geoinformatyka | Programowanie | AI",
    art: "o-nas",
    isHeading: true,
    place: [0.42, 0.78],
  },
  "/technologie": {
    title: "Technologie",
    art: "technologie",
    isHeading: true,
    place: [0.74, 0.16],
  },
  "/kontakt": {
    title: "Kontakt",
    art: "kontakt",
    isHeading: true,
    place: [0.62, 0.74],
  },
  ...Object.fromEntries(
    regulations.map(({ path, navName }, index) => [
      `/regulaminy/${path}`,
      {
        title: navName,
        long: true,
        isHeading: true,
        place: [0.3 + index * 0.06, 0.55] as [number, number],
      },
    ]),
  ),
};

/** A page of the blog list, or a post; anything deeper does not exist. */
const BLOG_PAGE = /^\/blog\/(?:(strona\/[1-9]\d*)|strona\/[^/]+|[^/]+)$/;

/**
 * The header of a subpage; none on the home page and on unknown addresses. The 404 page
 * of the offer is built once for all addresses, without a header: showing one in the
 * browser would not match it, so `servicePages` lists the addresses that exist.
 */
export function pageHeaderFor(
  path: string,
  servicePages: string[],
): PageHeaderContent | undefined {
  if (servicePages.includes(path)) {
    const category = path.split("/")[2] as CategorySlug;
    return { title: "Oferta", isHeading: false, ...offerHeaders[category] };
  }
  const blogPage = BLOG_PAGE.exec(path);
  if (blogPage) {
    return {
      title: "Blog",
      art: "blog",
      isHeading: blogPage[1] !== undefined,
      place: [0.44, 0.27],
    };
  }
  return pages[path];
}
