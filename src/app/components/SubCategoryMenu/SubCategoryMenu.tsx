"use client";
import Link from "next/link";
import { useState } from "react";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { OfferCategory } from "@/types/offerCategory";

import styles from "./SubCategoryMenu.module.scss";

/** One category of the offer menu: a button that opens the list of its services. */
export function SubCategoryMenu({ category }: { category: OfferCategory }) {
  const currentPath = useCurrentPath();
  const isCurrent = currentPath.includes(category.path);

  // The menu of the current category is open; a click overrides that until the path changes
  const [toggled, setToggled] = useState<{
    path: string;
    open: boolean;
  } | null>(null);
  const open = toggled?.path === currentPath ? toggled.open : isCurrent;
  const listId = `offer-menu-${category.path.split("/").pop()}`;

  return (
    <li className={styles.category}>
      <button
        type="button"
        className={`${styles.category__button} ${isCurrent ? styles.current : ""}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setToggled({ path: currentPath, open: !open })}
      >
        {category.name.replace("-", " ")}
      </button>
      <ul id={listId} className={styles.services} inert={!open}>
        {category.subcategories.map((service) => {
          const href = `${category.path}/${service.path}`;
          const active = currentPath === href;
          return (
            <li key={service.path}>
              <Link
                href={href}
                className={active ? styles.active : ""}
                aria-current={active ? "page" : undefined}
              >
                {service.navName}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}
