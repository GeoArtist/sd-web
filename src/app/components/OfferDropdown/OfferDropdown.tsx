"use client";
import Link from "next/link";
import { OfferCategories } from "@/constants/offerCategories";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

import styles from "./OfferDropdown.module.scss";

/** Dropdown of the top bar: the categories of the offer. */
export function OfferDropdown() {
  const currentPath = useCurrentPath();

  return (
    <ul className={styles.dropdown}>
      {OfferCategories.map((category) => (
        <li key={category.path}>
          <Link
            href={`${category.path}/${category.mainCategoryPage}`}
            className={currentPath.includes(category.path) ? styles.active : ""}
          >
            {category.name.replace("-", " ")}
          </Link>
        </li>
      ))}
    </ul>
  );
}
