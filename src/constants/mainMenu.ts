import { blogPageHref } from "@/constants/blog";
import { categoryHref } from "@/constants/offerNav";

/** Ids that tie the hamburger button to the panel it opens. */
export const MENU_TOGGLE_ID = "menu-toggle";
export const MOBILE_MENU_ID = "mobile-menu";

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
    href: categoryHref("geodezja"),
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

/**
 * Value of `aria-current` for a menu link: "page" only on the page the link leads
 * to; "true" on the other pages of its section (the link is current, but it is
 * not this page).
 */
export function ariaCurrent(
  link: MainMenuLink,
  path: string,
): "page" | "true" | undefined {
  if (path === link.href) return "page";
  return isCurrent(link, path) ? "true" : undefined;
}
