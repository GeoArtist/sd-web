import Image from "next/image";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";

import styles from "./BlogImage.module.scss";

type BlogImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Skip the 50vh height cap. */
  full?: boolean;
  /** A dark-on-light diagram or table: shown with inverted lightness, to suit the dark page. */
  invert?: boolean;
};

/**
 * Display size must not depend on which srcset candidate loads (the optimizer never
 * upscales, so a small original would shrink on HiDPI screens): fill the column, but
 * never exceed the original width or 50vh of height (unless `full`).
 */
function displayWidth({ width, height, full }: BlogImageProps) {
  return full
    ? `min(100%, ${width}px)`
    : `min(100%, ${width}px, calc(50vh * ${width / height}))`;
}

export function BlogImage(props: BlogImageProps) {
  const { src, alt, width, height, full = false, invert = false } = props;

  return (
    <ImageZoom
      src={src}
      alt={alt}
      width={width}
      height={height}
      invert={invert}
      className={styles.zoom}
      watchArrival
      style={{ width: displayWidth(props) }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 900px) 100vw, 900px"
        data-full={full ? "" : undefined}
        className={styles.image}
      />
    </ImageZoom>
  );
}
