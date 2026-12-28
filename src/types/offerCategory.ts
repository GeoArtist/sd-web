import { StaticImageData } from "next/image";
import type { CategorySlug } from "@/constants/offerNav";
import type { Localized } from "@/types/localized";

export type OfferSubCategory = {
  path: string;
  mdFileName: string;
  navName: Localized;
  category: CategorySlug;
  /** Picture under the title; a service may have none. */
  imgUrl?: Localized<StaticImageData>;
  imgAlt?: Localized;
};

/** What the menu of the offer needs of a category. */
export type OfferMenuCategory = {
  name: string;
  path: string;
  subcategories: { path: string; navName: string }[];
};

export type OfferCategory = {
  slug: CategorySlug;
  path: string;
  mainCategoryPage: string;
  subcategories: OfferSubCategory[];
};
