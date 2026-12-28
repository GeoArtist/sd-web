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
  /** Key of the title in the messages. */
  title:
    | "nav.offer"
    | "nav.about"
    | "nav.technologies"
    | "nav.contact"
    | "nav.blog"
    | `regulations.${(typeof regulations)[number]["path"]}`;
  /** Key of one line under the title. */
  tagline?: "headers.aboutTagline";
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
    title: "nav.about",
    tagline: "headers.aboutTagline",
    art: "o-nas",
    isHeading: true,
    place: [0.42, 0.78],
  },
  "/technologie": {
    title: "nav.technologies",
    art: "technologie",
    isHeading: true,
    place: [0.74, 0.16],
  },
  "/kontakt": {
    title: "nav.contact",
    art: "kontakt",
    isHeading: true,
    place: [0.62, 0.74],
  },
  ...Object.fromEntries(
    regulations.map(({ path }, index) => [
      `/regulaminy/${path}`,
      {
        title: `regulations.${path}` as const,
        long: true,
        isHeading: true,
        place: [0.3 + index * 0.06, 0.55] as [number, number],
      },
    ]),
  ),
};

/** The header of a subpage; none on the home page. Only for addresses that exist. */
export function pageHeaderFor(path: string): PageHeaderContent | undefined {
  const [, section, part] = path.split("/");
  if (section === "oferta") {
    if (!Object.hasOwn(offerHeaders, part ?? "")) return undefined;
    const look = offerHeaders[part as CategorySlug];
    return { title: "nav.offer", isHeading: false, ...look };
  }
  if (section === "blog") {
    return {
      title: "nav.blog",
      art: "blog",
      isHeading: part === "strona",
      place: [0.44, 0.27],
    };
  }
  return pages[path];
}
