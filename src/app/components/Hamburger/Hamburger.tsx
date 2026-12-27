"use client";
import styles from "./Hamburger.module.scss";
import { MENU_TOGGLE_ID, MOBILE_MENU_ID } from "@/constants/mainMenu";
import { useMenu } from "@/contexts/MenuContext";

/** Opens and closes the menu on narrow screens: a word and two lines that cross. */
export function Hamburger() {
  const { open, toggle } = useMenu();

  return (
    <button
      type="button"
      id={MENU_TOGGLE_ID}
      className={`${styles.toggle} ${open ? styles.open : ""}`}
      onClick={toggle}
      aria-label={open ? "Zamknij menu" : "Otwórz menu"}
      aria-expanded={open}
      aria-controls={MOBILE_MENU_ID}
    >
      {open ? "Zamknij" : "Menu"}
      <span className={styles.toggle__lines} />
    </button>
  );
}
