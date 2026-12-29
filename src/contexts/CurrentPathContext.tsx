"use client";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import { internalPath } from "@/i18n/paths";
import { finishTraversal, watchHistory } from "@/utils/historyTransition";
import { startEffect, watchClicks } from "@/utils/pageEffect";

const CurrentPath = createContext("/");

/** The Polish path of the open page, whatever its language (see i18n/paths.ts). */
export function useCurrentPath() {
  return useContext(CurrentPath);
}

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

// The scroll asked for by the link that was followed, until its page is shown
let afterNavigation: { href: string; scroll: () => void } | null = null;

/**
 * Props of a `<Link>` that decides itself where its page opens. Next scrolls to
 * the content of the new page only when that is out of view, and on a phone the
 * text of an offer page lies below its header and its menu: the page would open
 * scrolled past both, or not, depending on the height of the window. With these
 * props Next leaves the scroll alone and the provider below runs `scroll` once
 * the new page is shown.
 */
function scrollsAfterNavigation(href: string, scroll: () => void) {
  return {
    scroll: false,
    onNavigate: () => {
      // the page already open does not change the path: nothing to wait for
      if (internalPath(window.location.pathname) === href) scroll();
      else afterNavigation = { href, scroll };
    },
  };
}

/** Props of a `<Link>` whose page opens at its very top. */
export function opensAtTop(href: string) {
  return scrollsAfterNavigation(href, scrollToTop);
}

/**
 * Props of a `<Link>` whose page opens at the element with this id (its
 * `scroll-margin` keeps it clear of the top bar). Where that element stands
 * beside the one before it (a menu beside the text, on a wide screen) and its
 * start has not been scrolled past, it is in view already and nothing moves.
 */
export function opensAt(href: string, id: string) {
  return scrollsAfterNavigation(href, () => {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const previous = target.previousElementSibling?.getBoundingClientRect();
    const beside = !previous || previous.bottom > top;
    if (beside && top >= margin - 1) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      block: "start",
      behavior: still ? "instant" : "smooth",
    });
  });
}

export const CurrentPathProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const currentPath = internalPath(usePathname());

  useEffect(() => watchHistory(), []);
  useEffect(() => watchClicks(), []);

  const shownPath = useRef(currentPath);

  // before the first frame of the new page: the change of pages is animated from the
  // place the page opens at, not from where the old one was
  useLayoutEffect(() => {
    // a navigation that was given up must not scroll the page opened after it
    if (afterNavigation?.href === currentPath) afterNavigation.scroll();
    afterNavigation = null;
    const wentBack = finishTraversal(currentPath);
    if (shownPath.current !== currentPath) {
      startEffect(shownPath.current, currentPath, wentBack);
    }
    shownPath.current = currentPath;
  }, [currentPath]);

  return <CurrentPath value={currentPath}>{children}</CurrentPath>;
};
