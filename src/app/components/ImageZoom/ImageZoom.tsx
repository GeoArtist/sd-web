"use client";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { requestZoom, ZoomSource } from "./zoomEvent";

import styles from "./ImageZoom.module.scss";

type ImageZoomProps = ZoomSource & {
  /** The picture as it stands in the page. */
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /**
   * Marks the button with `data-arrived` when the picture scrolls into view, for an
   * effect that should play once. A picture that is in view when the page opens
   * is not marked: nothing arrived.
   */
  watchArrival?: boolean;
};

/**
 * A picture that opens enlarged in the lightbox when clicked.
 * A button, not a dialog of its own: pictures of blog posts stand inside `<p>`,
 * where a `<dialog>` is not allowed.
 */
export function ImageZoom({
  children,
  className = "",
  style,
  watchArrival = false,
  ...source
}: ImageZoomProps) {
  const t = useTranslations("zoom");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = button.current;
    if (!watchArrival || !element) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        // the first report describes the page as it opened
        if (inView && !first) element.dataset.arrived = "";
        if (inView) observer.disconnect();
        first = false;
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [watchArrival]);

  return (
    <button
      ref={button}
      type="button"
      className={`${styles.trigger} ${className}`}
      style={style}
      data-invert={source.invert ? "" : undefined}
      aria-label={source.alt ? t("openNamed", { alt: source.alt }) : t("open")}
      onClick={() => requestZoom(source)}
    >
      {children}
    </button>
  );
}
