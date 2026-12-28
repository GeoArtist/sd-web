"use client";
import { Link } from "@/i18n/Link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import {
  ariaCurrent,
  COOKIE_BANNER_ID,
  SKIP_LINK_ID,
  isCurrent,
  mainMenuLinks,
  MOBILE_MENU_ID,
  MENU_TOGGLE_ID,
} from "@/constants/mainMenu";
import { opensAtTop, useCurrentPath } from "@/contexts/CurrentPathContext";
import { useMenu } from "@/contexts/MenuContext";
import { OfferDropdown } from "@/components/OfferDropdown/OfferDropdown";

import styles from "./MainMenu.module.scss";

// keep in step with ui.$nav-compact (styles/ui/_layout.scss)
const WIDE_VIEWPORT = "(width >= 68.75em)";

type MenuItemsProps = {
  /** Called after a link is chosen (the mobile menu closes itself). */
  onNavigate?: () => void;
  /** Categories of the offer under its link: a dropdown, or a plain list. */
  offer?: "dropdown" | "list";
};

/** The class of the menu item that holds the offer categories, per variant. */
const groupClass = {
  dropdown: styles.dropDown,
  list: "",
};

function MenuItems({ onNavigate, offer }: MenuItemsProps) {
  const t = useTranslations("nav");
  const currentPath = useCurrentPath();
  // Escape closes the dropdown, which CSS opens; it opens again once it has been left
  const [dismissed, setDismissed] = useState(false);
  const group = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (offer !== "dropdown") return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // the focus must not stay on a link that is no longer seen
      const list = group.current?.querySelector("ul");
      if (list?.contains(document.activeElement)) {
        group.current?.querySelector("a")?.focus();
      }
      setDismissed(true);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [offer]);

  // the pointer or the focus comes to the item from somewhere else
  const reopen = {
    onPointerEnter: () => setDismissed(false),
    onFocus: (event: React.FocusEvent) =>
      event.currentTarget.contains(event.relatedTarget) || setDismissed(false),
  };

  return (
    <ul>
      {mainMenuLinks.map((link) => {
        const variant = link.hasOfferDropdown ? offer : undefined;
        return (
          <li
            key={link.href}
            className={variant ? groupClass[variant] : ""}
            data-dismissed={(variant === "dropdown" && dismissed) || undefined}
            {...(variant === "dropdown" ? { ref: group, ...reopen } : {})}
          >
            <Link
              href={link.href}
              {...opensAtTop(link.href)}
              // the links of the closed panel are not loaded in advance
              prefetch={offer === "list" ? false : undefined}
              className={isCurrent(link, currentPath) ? styles.active : ""}
              aria-current={ariaCurrent(link, currentPath)}
              onClick={onNavigate}
            >
              {t(link.label)}
            </Link>
            {variant && (
              <OfferDropdown
                variant={variant}
                onNavigate={onNavigate}
                inert={variant === "dropdown" && dismissed}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The row of links in the top bar (wide screens). */
export function DesktopMenu() {
  const t = useTranslations("nav");
  return (
    <nav className={styles.desktopMenu} aria-label={t("label")}>
      <MenuItems offer="dropdown" />
    </nav>
  );
}

/** The panel that slides in from the right (narrow screens), opened by the hamburger. */
export function MobileMenu() {
  const t = useTranslations("nav");
  const { open, close } = useMenu();

  // The panel is hidden by CSS on wide viewports: close it there,
  // or it would come back open when the window narrows again.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia(WIDE_VIEWPORT);
    const closeWhenWide = () => wide.matches && close();
    wide.addEventListener("change", closeWhenWide);
    return () => wide.removeEventListener("change", closeWhenWide);
  }, [open, close]);

  // While the panel is open the page under the dim is out of reach, for the
  // pointer and for Tab alike; Escape closes the panel and gives the focus back
  // to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const covered = document.querySelectorAll<HTMLElement>(
      `main, footer, #${COOKIE_BANNER_ID}, #${SKIP_LINK_ID}`,
    );
    covered.forEach((element) => (element.inert = true));

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      document.getElementById(MENU_TOGGLE_ID)?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      covered.forEach((element) => (element.inert = false));
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, close]);

  return (
    <nav
      id={MOBILE_MENU_ID}
      className={`${styles.mobileMenu} ${open ? styles.open : ""}`}
      aria-label={t("label")}
      inert={!open}
    >
      {/* dims the page; a click on it closes the menu */}
      {open && <div className={styles.backdrop} onClick={close} />}
      <MenuItems onNavigate={close} offer="list" />
    </nav>
  );
}
