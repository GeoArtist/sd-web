"use client";
import { Link } from "@/i18n/Link";
import { OFFER_CONTENT_ID } from "@/constants/offerNav";
import { opensAt, useCurrentPath } from "@/contexts/CurrentPathContext";
import type { OfferMenuCategory } from "@/types/offerCategory";

import styles from "./SubCategoryMenu.module.scss";

/** One category of the offer menu: a button that opens the list of its services. */
export function SubCategoryMenu({
  category,
  open,
  onToggle,
  onChoose,
}: {
  category: OfferMenuCategory;
  open: boolean;
  onToggle: () => void;
  /** Called when a service is chosen. */
  onChoose: () => void;
}) {
  const currentPath = useCurrentPath();
  const listId = `offer-menu-${category.path.split("/").pop()}`;

  return (
    <li className={styles.category}>
      <button
        type="button"
        className={styles.category__button}
        aria-expanded={open}
        aria-controls={listId}
        onClick={onToggle}
      >
        {category.name}
      </button>
      <ul id={listId} className={styles.services} inert={!open}>
        {category.subcategories.map((service) => {
          const href = `${category.path}/${service.path}`;
          const active = currentPath === href;
          return (
            <li key={service.path}>
              <Link
                href={href}
                // A chosen service is there to be read: where its text is out of
                // view (on a phone it lies below this menu) the page moves to it.
                {...opensAt(href, OFFER_CONTENT_ID)}
                onClick={onChoose}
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
