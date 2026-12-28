import { useTranslations } from "next-intl";
import { Toaster } from "sonner";

import styles from "./Toasts.module.scss";

/** Messages that pop up under the top bar (sonner), in the look of the site. */
export function Toasts() {
  const t = useTranslations("toasts");

  return (
    <Toaster
      theme="dark"
      position="top-right"
      closeButton
      containerAriaLabel={t("label")}
      expand={false}
      duration={8000}
      offset={{ top: 76, right: 16 }}
      mobileOffset={{ top: 72 }}
      className={styles.toaster}
      toastOptions={{
        closeButtonAriaLabel: t("close"),
        classNames: {
          toast: styles.toast,
          title: styles.toast__title,
          icon: styles.toast__icon,
          closeButton: styles.toast__close,
          success: styles.success,
          error: styles.error,
        },
      }}
    />
  );
}
