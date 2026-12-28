"use client";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { PostSection } from "@/utils/postSections";

import styles from "./TableOfContents.module.scss";

/** A section is being read once its heading has passed this share of the window. */
const READING_LINE = 0.35;

/** The section that is being read, by the position of the headings. */
function useCurrentSection(sections: PostSection[]) {
  const [current, setCurrent] = useState(sections[0]?.id);

  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element) => element !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      const passed = headings.findLast(
        (heading) => heading.getBoundingClientRect().top < line,
      );
      setCurrent((passed ?? headings[0])?.id);
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [sections]);

  return current;
}

/**
 * The sections of a post. The line beside the list moves to the one being read; a
 * chosen section is scrolled to smoothly and its heading lights up for a moment.
 */
export function TableOfContents({ sections }: { sections: PostSection[] }) {
  const t = useTranslations("blog");
  const current = useCurrentSection(sections);
  const folded = useRef<HTMLDetailsElement>(null);

  function openSection(event: React.MouseEvent, id: string) {
    const heading = document.getElementById(id);
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey;
    if (!heading || newTab) return;
    event.preventDefault();
    if (folded.current) folded.current.open = false;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.scrollIntoView({
      behavior: still ? "instant" : "smooth",
      block: "start",
    });
    heading.focus({ preventScroll: true });
    history.replaceState(history.state, "", `#${id}`);
    // removed first, so the same section can light up again
    delete heading.dataset.chosen;
    requestAnimationFrame(() => (heading.dataset.chosen = ""));
  }

  const list = (
    <ol className={styles.list}>
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === current ? "true" : undefined}
            onClick={(event) => openSection(event, id)}
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className={styles.beside} aria-labelledby="post-contents">
        {/* not a heading: it stands before the title of the post */}
        <p id="post-contents" className={styles.heading}>
          {t("contents")}
        </p>
        {list}
      </nav>
      <details ref={folded} className={styles.folded}>
        <summary>{t("contents")}</summary>
        <nav aria-label={t("contents")}>{list}</nav>
      </details>
    </>
  );
}
