"use client";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { startTransition, useState, ViewTransition } from "react";
import { inLocale } from "@/types/localized";
import { technologies, technologyGroups } from "@/constants/technologies";

import styles from "./TechnologyGrid.module.scss";

const ALL = "wszystkie";

/** The tools as tiles; a filter leaves one group and the tiles glide to new places. */
export function TechnologyGrid() {
  const t = useTranslations("technologies");
  const locale = useLocale();
  const [filter, setFilter] = useState(ALL);
  const group = technologyGroups.find(({ id }) => id === filter);
  const shown = technologyGroups.filter(
    ({ id }) => filter === ALL || id === filter,
  );

  const filters = [
    { id: ALL, title: t("all"), count: technologies.length },
    ...technologyGroups.map(({ id, title, items }) => ({
      id,
      title: title[locale],
      count: items.length,
    })),
  ];

  return (
    <section aria-labelledby="technology-grid">
      <h2 id="technology-grid" className={styles.heading}>
        {t("heading")}
      </h2>
      <p className={styles.lead}>{t("lead")}</p>
      <div className={styles.filters} role="group" aria-label={t("filters")}>
        {filters.map(({ id, title, count }) => (
          <button
            key={id}
            type="button"
            className={styles.filter}
            aria-pressed={id === filter}
            onClick={() => startTransition(() => setFilter(id))}
          >
            {title} <span className={styles.filter__count}>{count}</span>
          </button>
        ))}
      </div>
      <p className={styles.about} aria-live="polite">
        {group?.text[locale] ?? t("choose")}
      </p>
      <ul className={styles.grid}>
        {shown.flatMap(({ title, items }) =>
          items.map(({ name, text, href, logo }) => (
            <ViewTransition
              key={inLocale(name, "pl")}
              enter="tile"
              exit="tile"
              update="tile"
              default="none"
            >
              <li className={styles.tile}>
                <span className={styles.tile__logo}>
                  <Image src={logo} alt="" width={64} height={64} />
                </span>
                <span className={styles.tile__group}>{title[locale]}</span>
                <h3 className={styles.tile__name}>
                  <a
                    href={inLocale(href, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {inLocale(name, locale)}
                  </a>
                </h3>
                <p className={styles.tile__text}>{text[locale]}</p>
              </li>
            </ViewTransition>
          )),
        )}
      </ul>
    </section>
  );
}
