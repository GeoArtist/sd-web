import { OfferCategories } from "@/constants/offerCategories";
import { SubCategoryMenu } from "@/components/SubCategoryMenu/SubCategoryMenu";

import styles from "./OfferMenu.module.scss";

/** Side menu of the offer pages: every category with its services. */
export function OfferMenu() {
  return (
    <nav aria-label="Oferta" className={styles.menu}>
      <ul className={styles.menu__list}>
        {OfferCategories.map((category) => (
          <SubCategoryMenu category={category} key={category.path} />
        ))}
      </ul>
    </nav>
  );
}
