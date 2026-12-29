/** How a page comes in; the animations are in styles/transitions.scss. */
export type PageEffect = "scan" | "ping" | "post" | "turn" | "service";

export type PageChange = {
  effect: PageEffect;
  /** The effect runs the other way: the page that is left goes the way it came. */
  back: boolean;
};

const LIST = /^\/blog\/strona\/(\d+)$/;

/**
 * The effect with which a page opens, by its Polish path. One for the whole site, the
 * scan; the contact is the only accent, and a post grows out of its card.
 */
function effectOf(path: string): PageEffect {
  if (path === "/kontakt") return "ping";
  if (path.startsWith("/blog/") && !LIST.test(path)) return "post";
  return "scan";
}

/**
 * The animation between two pages. Going back plays the one of the page that is left,
 * reversed. Neighbours (pages of the blog list, services) move by their order instead,
 * whichever way they are reached.
 * @param services paths of the services in the order of the offer menu
 */
export function pageChange(
  from: string,
  to: string,
  wentBack: boolean,
  services: string[] = [],
): PageChange {
  const [fromPage, toPage] = [LIST.exec(from), LIST.exec(to)];
  if (fromPage && toPage) {
    return { effect: "turn", back: Number(toPage[1]) < Number(fromPage[1]) };
  }
  if (from.startsWith("/oferta/") && to.startsWith("/oferta/")) {
    return {
      effect: "service",
      back: services.indexOf(to) < services.indexOf(from),
    };
  }
  // a post closes into its list, also by the button under it
  const back = wentBack || (effectOf(from) === "post" && toPage !== null);
  return { effect: effectOf(back ? from : to), back };
}
