"use client";
import Link from "next/link";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { OfferCategory } from "@/types/offerCategory";

import styles from "./SubCategoryMenu.module.scss";

/** One category of the offer menu: a button that opens the list of its services. */
export function SubCategoryMenu({
  category,
  isCurrent,
  open,
  onToggle,
}: {
  category: OfferCategory;
  isCurrent: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const currentPath = useCurrentPath();
  const listId = `offer-menu-${category.path.split("/").pop()}`;

  return (
    <li>
      <button
        type="button"
        className={`${styles.category__button} ${isCurrent ? styles.current : ""}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={onToggle}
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
