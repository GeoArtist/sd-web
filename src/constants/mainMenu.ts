import { blogPageHref } from "@/constants/blog";
import { categoryHref } from "@/constants/offerNav";

/** Ids that tie the hamburger button to the panel it opens. */
export const MENU_TOGGLE_ID = "menu-toggle";
export const MOBILE_MENU_ID = "mobile-menu";
/** The consent banner: covered by the open menu, like the page. */
export const COOKIE_BANNER_ID = "cookie-banner";
/** The button of the footer that brings the banner back. */
export const COOKIE_SETTINGS_ID = "cookie-settings";

type MainMenuLink = {
  /** Key of the label in the messages (`nav`). */
  label: "home" | "offer" | "about" | "technologies" | "contact" | "blog";
  href: string;
  /** Start of the paths that belong to this item; the item itself matches exactly when omitted. */
  section?: string;
  /** The item opens the dropdown with the categories of the offer. */
  hasOfferDropdown?: boolean;
};

export const mainMenuLinks: MainMenuLink[] = [
  { label: "home", href: "/" },
  {
    label: "offer",
    href: categoryHref("geodezja"),
    section: "/oferta",
    hasOfferDropdown: true,
  },
  { label: "about", href: "/o-nas" },
  { label: "technologies", href: "/technologie" },
  { label: "contact", href: "/kontakt" },
  { label: "blog", href: blogPageHref(1), section: "/blog" },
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

/** Id of the link past the menu; out of reach while the menu covers the page. */
export const SKIP_LINK_ID = "skip-link";
