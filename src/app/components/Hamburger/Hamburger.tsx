"use client";
import { useTranslations } from "next-intl";
import styles from "./Hamburger.module.scss";
import { MENU_TOGGLE_ID, MOBILE_MENU_ID } from "@/constants/mainMenu";
import { useMenu } from "@/contexts/MenuContext";

/** Opens and closes the menu on narrow screens: a word and two lines that cross. */
export function Hamburger() {
  const t = useTranslations("nav");
  const { open, toggle } = useMenu();

  return (
    <button
      type="button"
      id={MENU_TOGGLE_ID}
      className={`${styles.toggle} ${open ? styles.open : ""}`}
      onClick={toggle}
      aria-label={t(open ? "closeMenu" : "openMenu")}
      aria-expanded={open}
      aria-controls={MOBILE_MENU_ID}
    >
      <span className={styles.toggle__word}>{t(open ? "close" : "menu")}</span>
      <span className={styles.toggle__lines} />
    </button>
  );
}
