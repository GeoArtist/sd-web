"use client";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { StatusScreen } from "@/components/StatusScreen/StatusScreen";
import { blogPageHref } from "@/constants/blog";
import { defaultLocale, type Locale } from "@/i18n/routing";

/** Marks the document as not yet in the language of its address (see global-not-found.tsx). */
export const PENDING_ATTRIBUTE = "data-language-pending";

const addressLocale = (): Locale =>
  /^\/en(\/|$)/.test(window.location.pathname) ? "en" : "pl";

type Messages = React.ComponentProps<typeof NextIntlClientProvider>["messages"];

/**
 * There is one 404 page for all addresses, built in Polish: the browser puts it in the
 * language of the address.
 */
export function NotFoundLanguage({
  messages,
  children,
}: {
  messages: Record<Locale, Messages>;
  children: React.ReactNode;
}) {
  // drawn again when a link leads to another address without a page
  usePathname();
  const locale = useSyncExternalStore(
    () => () => {},
    addressLocale,
    () => defaultLocale,
  );

  // before the first frame in the right language
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    if (locale === addressLocale()) {
      document.documentElement.removeAttribute(PENDING_ATTRIBUTE);
    }
  }, [locale]);

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages[locale]}
      timeZone="Europe/Warsaw"
    >
      {children}
    </NextIntlClientProvider>
  );
}

export function NotFoundScreen() {
  const t = useTranslations("status");
  return (
    <>
      <title>{`${t("notFound")} | Soft-Data`}</title>
      <StatusScreen
        title={t("notFound")}
        action={{ href: "/", label: t("home") }}
        second={{ href: blogPageHref(1), label: t("blog") }}
      />
    </>
  );
}
