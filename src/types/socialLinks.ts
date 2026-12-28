import type { Localized } from "@/types/localized";
export type SocialLinks = {
  url: string;
  alt: Localized;
  icon: string;
  /** Outline of the icon: the ring around it follows it. */
  shape: "circle" | "square";
};
