import { blogPageHref } from "@/constants/blog";

export type MainMenuLink = {
  label: string;
  href: string;
  /** Start of the paths that belong to this item; the item itself matches exactly when omitted. */
  section?: string;
  /** The item opens the dropdown with the categories of the offer. */
  hasOfferDropdown?: boolean;
};

export const mainMenuLinks: MainMenuLink[] = [
  { label: "STRONA GŁÓWNA", href: "/" },
  {
    label: "OFERTA",
    href: "/oferta/geodezja/mapa-do-celow-projektowych",
    section: "/oferta",
    hasOfferDropdown: true,
  },
  { label: "O NAS", href: "/o-nas" },
  { label: "TECHNOLOGIE", href: "/technologie" },
  { label: "KONTAKT", href: "/kontakt" },
  { label: "BLOG", href: blogPageHref(1), section: "/blog" },
];

export function isCurrent(link: MainMenuLink, path: string) {
  return link.section ? path.startsWith(link.section) : path === link.href;
}
