"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onZoomRequest, ZoomSource } from "./zoomEvent";

import styles from "./ImageZoom.module.scss";

/** `closedby` is not in the React types yet. */
const lightDismiss = { closedby: "any" } as object;

/**
 * The enlarged picture: one modal dialog for the whole site, opened by ImageZoom.
 * It holds nothing but the picture, so a click anywhere closes it. That also covers
 * browsers without `closedby`; Esc and the back gesture come with the native dialog.
 */
export function Lightbox() {
  const t = useTranslations("zoom");
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState<ZoomSource | null>(null);

  useEffect(
    () =>
      onZoomRequest((next) => {
        setSource(next);
        dialog.current?.showModal();
        // not the close button: focused by script it would show its focus ring
        dialog.current?.focus();
      }),
    [],
  );

  // The dialog lives in the root layout: without this, the Back button would change
  // the page under a picture that stays open.
  const pathname = usePathname();
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const src =
    source && (typeof source.src === "string" ? source.src : source.src.src);

  return (
    <dialog
      ref={dialog}
      className={styles.lightbox}
      tabIndex={-1}
      aria-label={source?.alt || t("enlarged")}
      onClick={() => dialog.current?.close()}
      {...lightDismiss}
    >
      <button
        type="button"
        className={styles.lightbox__close}
        aria-label={t("close")}
      />
      {source &&
        (source.width && source.height ? (
          <Image
            key={src}
            src={source.src}
            alt={source.alt}
            width={source.width}
            height={source.height}
            sizes="96vw"
            className={`${styles.lightbox__image} ${source.invert ? styles.inverted : ""}`}
            // An explicit size, as large as the viewport allows. The natural size
            // would not do: the optimizer never upscales, so on a HiDPI screen the
            // largest srcset candidate is smaller than declared and the picture shrinks.
            style={{
              width: `min(96vw, calc(92dvh * ${source.width / source.height}))`,
              height: "auto",
            }}
          />
        ) : (
          // No known dimensions (a picture from another site): a plain <img>
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src as string}
            alt={source.alt}
            className={styles.lightbox__image}
          />
        ))}
    </dialog>
  );
}
