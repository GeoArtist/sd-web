"use client";
import { Link } from "@/i18n/Link";
import { useTranslations } from "next-intl";
import {
  categoryHref,
  categoryPath,
  offerCategoryNav,
} from "@/constants/offerNav";
import { opensAtTop, useCurrentPath } from "@/contexts/CurrentPathContext";

import styles from "./OfferDropdown.module.scss";

type OfferDropdownProps = {
  /** dropdown = opens under the link of the wide bar; list = always shown (mobile panel). */
  variant?: "dropdown" | "list";
  /** Called when a category is chosen, also the one already open (the mobile menu closes). */
  onNavigate?: () => void;
  /** Closed by the visitor: its links are out of reach. */
  inert?: boolean;
};

/** The categories of the offer, under the "Oferta" link of the main menu. */
export function OfferDropdown({
  variant = "dropdown",
  onNavigate,
  inert,
}: OfferDropdownProps) {
  const t = useTranslations("offerCategories");
  const currentPath = useCurrentPath();

  return (
    <ul className={styles[variant]} inert={inert}>
      {offerCategoryNav.map(({ slug }) => {
        const href = categoryHref(slug);
        const inCategory = currentPath.startsWith(`${categoryPath(slug)}/`);
        return (
          <li key={slug}>
            <Link
              href={href}
              {...opensAtTop(href)}
              prefetch={variant === "list" ? false : undefined}
              className={inCategory ? styles.active : ""}
              onClick={onNavigate}
              aria-current={
                currentPath === href ? "page" : inCategory ? "true" : undefined
              }
            >
              {t(slug)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
