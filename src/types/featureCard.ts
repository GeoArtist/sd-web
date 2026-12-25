import type { StaticImageData } from "next/image";

export type FeatureCard = {
  title: string;
  /** An imported SVG: used as a mask, so only its shape counts. */
  icon: StaticImageData;
  description: string;
};
