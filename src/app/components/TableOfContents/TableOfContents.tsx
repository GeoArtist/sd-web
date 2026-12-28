"use client";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { PostSection } from "@/utils/postSections";

import styles from "./TableOfContents.module.scss";

/** A section is being read once its heading has passed this share of the window. */
const READING_LINE = 0.35;

/**
 * Where that line is now, from the top of the window. Near the end of the page the last
 * headings cannot rise as far as the line, so it comes down to meet them: over the last
 * stretch of the scroll it travels to the bottom of the window.
 */
function readingLine() {
  const page = document.documentElement;
  const line = window.innerHeight * READING_LINE;
  const below = page.scrollHeight - window.innerHeight - window.scrollY;
  return line + Math.max(0, window.innerHeight - line - below);
}

/** What a visitor does to scroll on their own. */
const OWN_SCROLL = ["wheel", "touchmove", "keydown", "pointerdown"] as const;

/**
 * The section that is being read, by the position of the headings. A section chosen in
 * the list stays the current one until the visitor scrolls on: two short sections at the
 * end of a page are in view together, and their position does not tell which was meant.
 */
function useCurrentSection(sections: PostSection[]) {
  const [current, setCurrent] = useState(sections[0]?.id);
  const chosen = useRef<string | null>(null);

  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element) => element !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (chosen.current) return;
      const line = readingLine();
      const passed = headings.findLast(
        (heading) => heading.getBoundingClientRect().top < line,
      );
      setCurrent((passed ?? headings[0])?.id);
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };

    const release = () => {
      chosen.current = null;
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    // in the capture phase: a press on a link of the list comes before its click
    const early = { passive: true, capture: true };
    OWN_SCROLL.forEach((type) => window.addEventListener(type, release, early));
    return () => {
      cancelAnimationFrame(frame);
      OWN_SCROLL.forEach((type) =>
        window.removeEventListener(type, release, early),
      );
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [sections]);

  const choose = (id: string) => {
    chosen.current = id;
    setCurrent(id);
  };
  return { current, choose };
}

/**
 * The sections of a post. The line beside the list moves to the one being read; a
 * chosen section is scrolled to smoothly and its heading lights up for a moment.
 */
export function TableOfContents({ sections }: { sections: PostSection[] }) {
  const t = useTranslations("blog");
  const { current, choose } = useCurrentSection(sections);
  const folded = useRef<HTMLDetailsElement>(null);

  function openSection(event: React.MouseEvent, id: string) {
    const heading = document.getElementById(id);
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey;
    if (!heading || newTab) return;
    event.preventDefault();
    choose(id);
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
