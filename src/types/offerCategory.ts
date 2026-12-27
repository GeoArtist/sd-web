import { StaticImageData } from "next/image";
import type { CategorySlug } from "@/constants/offerNav";
import { MarkdownPaths } from "@/types/markdown";

export type OfferSubCategory = MarkdownPaths & {
  category: CategorySlug;
  /** Picture under the title; a service may have none. */
  imgUrl?: StaticImageData;
  imgAlt?: string;
};

/** What the menu of the offer needs of a category. */
export type OfferMenuCategory = {
  name: string;
  path: string;
  subcategories: { path: string; navName: string }[];
};

export type OfferCategory = {
  name: string;
  path: string;
  mainCategoryPage: string;
  subcategories: OfferSubCategory[];
};
