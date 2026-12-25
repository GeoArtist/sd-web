"use client";
import { useState } from "react";
import { OfferCategories } from "@/constants/offerCategories";
import { SubCategoryMenu } from "@/components/SubCategoryMenu/SubCategoryMenu";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

import styles from "./OfferMenu.module.scss";

/** Side menu of the offer pages: every category with its services, one open at a time. */
export function OfferMenu() {
  const currentPath = useCurrentPath();
  const currentCategory =
    OfferCategories.find((category) =>
      currentPath.startsWith(`${category.path}/`),
    )?.path ?? null;

  // The category of the current page is open; a click overrides that until the path changes
  const [toggled, setToggled] = useState<{
    path: string;
    category: string | null;
  } | null>(null);
  const openCategory =
    toggled?.path === currentPath ? toggled.category : currentCategory;

  return (
    <nav aria-label="Oferta" className={styles.menu}>
      <ul className={styles.menu__list}>
        {OfferCategories.map((category) => {
          const open = category.path === openCategory;
          return (
            <SubCategoryMenu
              category={category}
              key={category.path}
              isCurrent={category.path === currentCategory}
              open={open}
              onToggle={() =>
                setToggled({
                  path: currentPath,
                  category: open ? null : category.path,
                })
              }
            />
          );
        })}
      </ul>
    </nav>
  );
}
