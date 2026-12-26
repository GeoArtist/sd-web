"use client";
import { createContext, useContext, useEffect } from "react";
import { usePathname } from "next/navigation";

const CurrentPath = createContext("/");

export function useCurrentPath() {
  return useContext(CurrentPath);
}

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

// set by a link made with `opensAtTop`, until the page it leads to is shown
let topRequested = false;

/**
 * Props of a `<Link>` whose page must open at its very top. Next scrolls to the
 * content of the new page when that is out of view, and on a phone the text of
 * an offer page lies below its header and its menu: the page would open scrolled
 * past both. With these props Next leaves the scroll alone and the provider below
 * moves to the top once the new page is shown.
 */
export function opensAtTop(href: string) {
  return {
    scroll: false,
    onNavigate: () => {
      // the page already open does not change the path: nothing to wait for
      if (window.location.pathname === href) scrollToTop();
      else topRequested = true;
    },
  };
}

export const CurrentPathProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const currentPath = usePathname();

  useEffect(() => {
    if (!topRequested) return;
    topRequested = false;
    scrollToTop();
  }, [currentPath]);

  return <CurrentPath value={currentPath}>{children}</CurrentPath>;
};
