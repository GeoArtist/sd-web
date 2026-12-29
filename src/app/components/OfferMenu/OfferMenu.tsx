"use client";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { OfferMenuCategory } from "@/types/offerCategory";
import { SubCategoryMenu } from "@/components/SubCategoryMenu/SubCategoryMenu";
import { OFFER_MENU_ID } from "@/constants/offerNav";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

import styles from "./OfferMenu.module.scss";

/**
 * Side menu of the offer pages: every category with its services, one open at a time.
 * On a narrow screen it folds into one button that names the open service.
 */
export function OfferMenu({
  categories,
}: {
  /** Names and addresses only: the pictures of the services stay on the server. */
  categories: OfferMenuCategory[];
}) {
  const t = useTranslations("nav");
  const currentPath = useCurrentPath();
  const current = categories.find((category) =>
    currentPath.startsWith(`${category.path}/`),
  );
  const service = current?.subcategories.find(
    ({ path }) => currentPath === `${current.path}/${path}`,
  );

  // The category of the current page is open; a click overrides that until the path changes
  const [toggled, setToggled] = useState<{
    path: string;
    category: string | null;
  } | null>(null);
  const openCategory =
    toggled?.path === currentPath ? toggled.category : (current?.path ?? null);

  // unfolded on this page only: a chosen service folds the menu again
  const [unfoldedOn, setUnfoldedOn] = useState<string | null>(null);
  const unfolded = unfoldedOn === currentPath;
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  // it lies over the text of the service: a press beside it folds it
  useEffect(() => {
    if (!unfolded) return;
    const onPress = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setUnfoldedOn(null);
    };
    document.addEventListener("pointerdown", onPress);
    return () => document.removeEventListener("pointerdown", onPress);
  }, [unfolded]);

  return (
    <nav
      ref={menu}
      aria-label={t("offer")}
      className={styles.menu}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !unfolded) return;
        setUnfoldedOn(null);
        button.current?.focus();
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        // without a target the focus went nowhere: Safari does not focus a pressed button
        if (relatedTarget && !currentTarget.contains(relatedTarget)) {
          setUnfoldedOn(null);
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className={styles.menu__button}
        aria-expanded={unfolded}
        aria-controls={OFFER_MENU_ID}
        onClick={() => setUnfoldedOn(unfolded ? null : currentPath)}
      >
        <span>
          <small>{current?.name ?? t("offer")}</small>
          {service?.navName ?? t("chooseService")}
        </span>
      </button>
      <ul
        id={OFFER_MENU_ID}
        className={`${styles.menu__list} ${unfolded ? styles.unfolded : ""}`}
      >
        {categories.map((category) => {
          const open = category.path === openCategory;
          return (
            <SubCategoryMenu
              category={category}
              key={category.path}
              open={open}
              onToggle={() =>
                setToggled({
                  path: currentPath,
                  category: open ? null : category.path,
                })
              }
              onChoose={() => setUnfoldedOn(null)}
            />
          );
        })}
      </ul>
    </nav>
  );
}
