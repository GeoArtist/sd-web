// Back and Forward with a view transition.
//
// React shows a page in one synchronous step, without the animation, when the change
// begins inside a `popstate` event. So the event is held back and sent again a moment
// later, from a timer. The browser would by then have moved the scroll of the old page
// already: the Navigation API lets the site say when to restore it instead.
//
// This leans on how React and Next.js work inside (checked with React 19.3, Next.js
// 16.5). To give it up, remove `watchHistory` from CurrentPathContext: Back and Forward
// then change the page at once. Guarded by e2e/transitions.spec.ts.
import { internalPath } from "@/i18n/paths";

type Traversal = {
  back: boolean;
  /** Scroll of the page that is left. */
  scroll: number;
  destination: NavigationDestination;
};

let traversal: Traversal | null = null;

/** Where every entry of the history was scrolled to when it was left, by its key. */
const scrolls = new Map<string, number>();

/** To call just before a page is replaced, while it is still in the document. */
export function rememberScroll() {
  // on the way through the history the current entry is already the new one
  if (traversal || !("navigation" in window)) return;
  const { currentEntry } = window.navigation;
  if (currentEntry) scrolls.set(currentEntry.key, window.scrollY);
}

function onNavigate(event: NavigateEvent) {
  const { destination } = event;
  // Next.js writes its state into the entry while it shows a page: not a new navigation.
  // When Back was pressed again before that, the entry is already the one of the next
  // page, and the address of this one must not be written over it.
  if (event.navigationType === "replace" && traversal) {
    if (destination.url !== traversal.destination.url) event.preventDefault();
    return;
  }
  const { currentEntry } = window.navigation;
  // for a link `rememberScroll` has done it: by now the old page may be gone, and a
  // shorter one has moved the scroll
  const { key } = currentEntry ?? {};
  if (key && (event.navigationType === "traverse" || !scrolls.has(key))) {
    scrolls.set(key, window.scrollY);
  }

  // this navigation may come before the last one was shown
  traversal = null;

  const animated =
    event.navigationType === "traverse" &&
    event.canIntercept &&
    destination.sameDocument &&
    // the browser has shown an animation of its own (a swipe on a phone)
    !event.hasUAVisualTransition &&
    internalPath(new URL(destination.url).pathname) !==
      internalPath(window.location.pathname) &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animated) return;

  traversal = {
    back: destination.index < (currentEntry?.index ?? 0),
    scroll: window.scrollY,
    destination,
  };
  // Only to keep the browser from scrolling. No handler that waits for the page: Safari
  // drops a second Back that comes while the first one is still going on.
  event.intercept({ scroll: "manual", focusReset: "manual" });
}

function onPopState(event: PopStateEvent) {
  // the one sent again below goes through to Next.js
  if (!event.isTrusted || !traversal) return;
  const { scroll, destination } = traversal;
  event.stopImmediatePropagation();
  setTimeout(() => {
    // Back was pressed again meanwhile: Next.js would show this page at the new address
    if (window.navigation.currentEntry?.key !== destination.key) return;
    // Firefox restores the scroll at once all the same
    if (window.scrollY !== scroll) {
      window.scrollTo({ top: scroll, behavior: "instant" });
    }
    window.dispatchEvent(new PopStateEvent("popstate", { state: event.state }));
  });
}

/** Starts to hold back `popstate`; returns the function that stops it. */
export function watchHistory() {
  if (!("navigation" in window) || !("startViewTransition" in document)) return;
  const { navigation } = window;
  navigation.addEventListener("navigate", onNavigate);
  window.addEventListener("popstate", onPopState, true);
  return () => {
    navigation.removeEventListener("navigate", onNavigate);
    window.removeEventListener("popstate", onPopState, true);
  };
}

/**
 * To call when the new page is in the document and not yet painted: restores its
 * scroll. Returns whether the visitor went back.
 * @param path the Polish path of the page that is shown
 */
export function finishTraversal(path: string): boolean {
  if (!traversal) return false;
  const { destination, back } = traversal;
  // the page before the one that is awaited
  if (internalPath(new URL(destination.url).pathname) !== path) return false;
  traversal = null;
  // not `event.scroll()`: in Firefox it comes too late for the animation
  const top = scrolls.get(destination.key) ?? 0;
  window.scrollTo({ top, behavior: "instant" });
  return back;
}
