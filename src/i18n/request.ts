import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locales } from "@/i18n/routing";

export default getRequestConfig(async ({ locale: asked }) => {
  // a server action has no root params: it passes the locale itself
  const locale = asked ?? (await rootParams.locale());
  if (!hasLocale(locales, locale)) notFound();
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
    timeZone: "Europe/Warsaw",
    // a missing message stops the build instead of showing its key on the page
    onError(error) {
      throw error;
    },
  };
});
