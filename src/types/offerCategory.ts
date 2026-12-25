import { StaticImageData } from "next/image";
import { MarkdownPaths } from "@/types/markdown";

export type OfferSubCategory = MarkdownPaths & {
  category: string;
  /** Picture under the title; a service may have none. */
  imgUrl?: StaticImageData;
  imgAlt?: string;
};

export type OfferCategory = {
  name: string;
  path: string;
  mainCategoryPage: string;
  subcategories: OfferSubCategory[];
};
