"use client";
import Link from "next/link";
import { isCurrent, mainMenuLinks } from "@/constants/mainMenu";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { useMenu, useMenuUpdate } from "@/contexts/MenuContext";
import { OfferDropdown } from "@/components/OfferDropdown/OfferDropdown";

import styles from "./MainMenu.module.scss";

type MenuItemsProps = {
  /** Called after a link is chosen (the mobile menu closes itself). */
  onNavigate?: () => void;
  withDropdown?: boolean;
};

function MenuItems({ onNavigate, withDropdown = false }: MenuItemsProps) {
  const currentPath = useCurrentPath();

  return (
    <ul>
      {mainMenuLinks.map((link) => {
        const current = isCurrent(link, currentPath);
        const dropdown = withDropdown && link.hasOfferDropdown;
        return (
          <li key={link.href} className={dropdown ? styles.dropDown : ""}>
            <Link
              href={link.href}
              className={current ? styles.active : ""}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              prefetch={false}
            >
              {link.label}
            </Link>
            {dropdown && <OfferDropdown />}
          </li>
        );
      })}
    </ul>
  );
}

/** The row of links in the top bar (wide screens). */
export function DesktopMenu() {
  return (
    <nav className={styles.desktopMenu} aria-label="Menu główne">
      <MenuItems withDropdown />
    </nav>
  );
}

/** The panel that slides in from the right (narrow screens), opened by the hamburger. */
export function MobileMenu() {
  const open = useMenu();
  const toggle = useMenuUpdate();

  return (
    <nav
      className={`${styles.mobileMenu} ${open ? styles.open : ""}`}
      aria-label="Menu główne"
      inert={!open}
    >
      {/* dims the page; a click on it closes the menu */}
      {open && <div className={styles.backdrop} onClick={toggle} />}
      <MenuItems onNavigate={toggle} />
    </nav>
  );
}
