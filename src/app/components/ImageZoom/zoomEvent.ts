import type { StaticImageData } from "next/image";

/** Picture shown in the lightbox; without dimensions it is a plain `<img>`. */
export type ZoomSource = {
  src: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
  /** A dark-on-light diagram: shown with inverted lightness, in the page and enlarged. */
  invert?: boolean;
};

const ZOOM_EVENT = "sd:image-zoom";

/** Asks the lightbox (one per page, see Lightbox) to show a picture. */
export function requestZoom(source: ZoomSource) {
  window.dispatchEvent(new CustomEvent(ZOOM_EVENT, { detail: source }));
}

/** Calls `onZoom` for every request; returns the function that stops listening. */
export function onZoomRequest(onZoom: (source: ZoomSource) => void) {
  const listener = (event: Event) =>
    onZoom((event as CustomEvent<ZoomSource>).detail);
  window.addEventListener(ZOOM_EVENT, listener);
  return () => window.removeEventListener(ZOOM_EVENT, listener);
}
