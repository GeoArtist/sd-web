// Puts the effect of a page change on <html>, for the time of its animation:
// `data-page-change`, `data-page-back` and the measures styles/transitions.scss needs.
import { OFFER_MENU_ID } from "@/constants/offerNav";
import { internalPath } from "@/i18n/paths";
import { pageChange } from "@/utils/pageChange";

type Point = { x: number; y: number };

/** Where the last click was. */
let clicked: Point | null = null;
/** Where the circle of the contact page started: it closes there too. */
let pingFrom: Point | null = null;

const shownPage = () => document.querySelector<HTMLElement>("[data-page]");
const shownHeader = () =>
  document.querySelector<HTMLElement>("[data-page-header]");
const shownFooter = () =>
  document.querySelector<HTMLElement>("[data-page-footer]");
const animates = () => "startViewTransition" in document;

/** How far beyond the window a page is still drawn during a change, in window heights. */
const BEYOND = 0.5;

const far = (start: number, end: number, size: number) =>
  end < -size * BEYOND || start > size * (1 + BEYOND);

function showAll() {
  for (const part of document.querySelectorAll("[data-beyond]")) {
    part.removeAttribute("data-beyond");
  }
  for (const row of document.querySelectorAll<HTMLElement>("[data-wide-row]")) {
    row.style.marginInlineStart = "";
  }
}

/** The parts far above and below the window. */
function farParts(page: Element): Element[] {
  return [...page.children].flatMap((part) => {
    const { top, bottom, height } = part.getBoundingClientRect();
    if (far(top, bottom, window.innerHeight)) return [part];
    return height > window.innerHeight * 2 ? farParts(part) : [];
  });
}

/**
 * Hides these parts; they keep their place. All are measured before the first one is
 * hidden: in turns, each measure made the browser lay out the whole page again, and a list
 * of a hundred tiles stopped Safari for four seconds.
 */
function hideFarParts(page: Element) {
  for (const part of farParts(page)) part.setAttribute("data-beyond", "hidden");
}

/** Takes the far items out of a row many windows wide; the near ones stay where they are. */
function shortenRow(row: HTMLElement) {
  const items = [...row.children] as HTMLElement[];
  const isFar = items.map((item) => {
    const { left, right } = item.getBoundingClientRect();
    return far(left, right, window.innerWidth);
  });
  const firstNear = isFar.indexOf(false);
  if (firstNear < 0) return;
  const taken = items[firstNear].offsetLeft - items[0].offsetLeft;
  items.forEach((item, index) => {
    if (isFar[index]) item.setAttribute("data-beyond", "gone");
  });
  row.style.marginInlineStart = `${taken}px`;
}

/**
 * Leaves of a page what is in the window and near it (`data-beyond` in
 * styles/transitions.scss); nothing in the window moves. The browser takes a snapshot of
 * the whole element: of the home page, on a phone with three pixels per point, over a
 * hundred megabytes, and the tab of WebKit crashed. Cutting with `overflow` does not help
 * there: what is cut off is counted all the same.
 */
function hideBeyond(page: Element) {
  page.querySelectorAll<HTMLElement>("[data-wide-row]").forEach(shortenRow);
  hideFarParts(page);
}

type Measures = {
  /** Top edges in the window. */
  pageTop: number;
  headerTop: number;
  footerTop: number;
  hasHeader: boolean;
  /** Pictures in the window that may stand on the other page as well. */
  shared: Set<string>;
};

function measure(): Measures {
  const header = shownHeader();
  const pictures = [...document.querySelectorAll<HTMLElement>("[data-shared]")];
  return {
    pageTop: shownPage()?.getBoundingClientRect().top ?? 0,
    headerTop: header?.getBoundingClientRect().top ?? 0,
    footerTop: shownFooter()?.getBoundingClientRect().top ?? 0,
    hasHeader: !!header,
    shared: new Set(
      pictures
        .filter((picture) => {
          const { top, bottom } = picture.getBoundingClientRect();
          return bottom > 0 && top < window.innerHeight;
        })
        .map((picture) => picture.dataset.shared!),
    ),
  };
}

let left: Measures | null = null;

/** To call just before a page is replaced, while it is still in the document. */
export function leavePage(replaced: boolean) {
  const page = shownPage();
  if (replaced && page && animates()) {
    showAll();
    hideBeyond(page);
  }
  left = measure();
}

function onClick(event: MouseEvent) {
  if (event.detail > 0) {
    clicked = { x: event.clientX, y: event.clientY };
    return;
  }
  // Enter on a link: a click without a place of its own
  const box = (event.target as Element).getBoundingClientRect();
  clicked = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

export function watchClicks() {
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}

const servicesInMenu = () =>
  [...document.querySelectorAll<HTMLAnchorElement>(`#${OFFER_MENU_ID} a`)].map(
    ({ pathname }) => internalPath(pathname),
  );

const px = (value: number) => `${Math.round(value)}px`;

function clearEffect() {
  const root = document.documentElement;
  delete root.dataset.pageChange;
  delete root.dataset.pageBack;
  delete root.dataset.moved;
  showAll();
  for (const name of [
    "--page-top",
    "--header-top",
    "--header-shift",
    "--footer-top",
    "--footer-shift",
    "--ping-x",
    "--ping-y",
    "--ping-r",
  ]) {
    root.style.removeProperty(name);
  }
}

let latest = 0;

/** Longest time, in milliseconds, an effect may stay where its end cannot be heard. */
const EFFECT_TIME = 1500;

/**
 * Takes the effect away only when the browser has removed the snapshots. A moment
 * earlier, between the end of the animation and that, the default one would start over
 * them again.
 */
function clearAfter(transition: ViewTransition | null | undefined) {
  const run = ++latest;
  const clear = () => {
    if (run === latest) clearEffect();
  };
  if (transition) void transition.finished.then(clear, clear);
  // the page has changed at once
  else if (transition === null) clear();
  // a browser older than a year does not tell
  else setTimeout(clear, EFFECT_TIME);
}

/** The entrances of the content do not run (`arrived` in styles/ui/_motion.scss). */
function markArrived() {
  shownPage()?.setAttribute("data-arrived", "");
  for (const part of shownHeader()?.children ?? []) {
    part.setAttribute("data-arrived", "");
  }
}

function setTops({ pageTop, headerTop, footerTop }: Measures) {
  const { style } = document.documentElement;
  style.setProperty("--page-top", px(pageTop));
  style.setProperty("--header-top", px(headerTop));
  style.setProperty("--footer-top", px(footerTop));
}

/**
 * The header and the footer stand on both pages, but at another scroll: how far from its
 * new place each of them was.
 */
function setShifts(before: Measures, after: Measures) {
  const root = document.documentElement;
  const header =
    before.hasHeader && after.hasHeader
      ? before.headerTop - after.headerTop
      : 0;
  const footer = before.footerTop - after.footerTop;
  root.style.setProperty("--header-shift", px(header));
  root.style.setProperty("--footer-shift", px(footer));
  root.dataset.moved = [
    Math.round(header) && "header",
    Math.round(footer) && "footer",
  ]
    .filter(Boolean)
    .join(" ");
}

/** To call when the new page is in the document, at its scroll, and not yet painted. */
export function startEffect(from: string, to: string, wentBack: boolean) {
  if (!animates()) return;
  const root = document.documentElement;
  clearEffect();
  const change = pageChange(from, to, wentBack, servicesInMenu());
  const { back } = change;
  let { effect } = change;

  const page = shownPage();
  if (page && effect !== "service") hideBeyond(page);
  const opened = measure();
  markArrived();

  // the picture of the post is out of view, here or there: nothing to grow out of
  const travels = [...opened.shared].some((name) => left?.shared.has(name));
  if (effect === "post" && !travels) effect = "scan";

  root.dataset.pageChange = effect;
  if (back) root.dataset.pageBack = "";
  if (left) setShifts(left, opened);

  // of the page that is cut by the effect: the new one, or on the way back the old one
  setTops((back && left) || opened);

  if (effect === "ping") {
    const { innerWidth: width, innerHeight: height } = window;
    if (!back) pingFrom = clicked;
    const { x, y } = pingFrom ?? { x: width / 2, y: 0 };
    root.style.setProperty("--ping-x", px(x));
    root.style.setProperty("--ping-y", px(y));
    // as far as the farthest corner of the window
    const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    root.style.setProperty("--ping-r", px(reach));
  }

  // the one React has started
  clearAfter(document.activeViewTransition);
}
