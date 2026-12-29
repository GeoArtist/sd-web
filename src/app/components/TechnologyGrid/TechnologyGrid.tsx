"use client";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { startTransition, useState, ViewTransition } from "react";
import { toolTransition } from "@/constants/transitions";

import styles from "./TechnologyGrid.module.scss";

const ALL = "wszystkie";

/** A group of tools in the language of the page; `logo` is the address of the picture. */
export type ToolGroup = {
  id: string;
  title: string;
  text: string;
  items: { name: string; text: string; href: string; logo: string }[];
};

/** The tools as tiles; a filter leaves one group and the tiles glide to new places. */
export function TechnologyGrid({ groups }: { groups: ToolGroup[] }) {
  const t = useTranslations("technologies");
  const locale = useLocale();
  const [filter, setFilter] = useState(ALL);
  const group = groups.find(({ id }) => id === filter);
  const shown = groups.filter(({ id }) => filter === ALL || id === filter);

  const filters = [
    {
      id: ALL,
      title: t("all"),
      count: groups.flatMap(({ items }) => items).length,
    },
    ...groups.map(({ id, title, items }) => ({
      id,
      title,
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
        {group?.text ?? t("choose")}
      </p>
      <ul className={styles.grid}>
        {shown.flatMap(({ title, items }) =>
          items.map(({ name, text, href, logo }) => (
            <ViewTransition
              key={name}
              enter="tile"
              exit="tile"
              update="tile"
              default="none"
            >
              <li className={styles.tile}>
                <span className={styles.tile__logo}>
                  <ViewTransition
                    name={toolTransition(locale, name)}
                    share="fly"
                    default="none"
                  >
                    <Image src={logo} alt="" width={64} height={64} />
                  </ViewTransition>
                </span>
                <span className={styles.tile__group}>{title}</span>
                <h3 className={styles.tile__name}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </h3>
                <p className={styles.tile__text}>{text}</p>
              </li>
            </ViewTransition>
          )),
        )}
      </ul>
    </section>
  );
}
