"use client";
import NextLink from "next/link";
import { useLocale } from "next-intl";
import { localizePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

type LinkProps = Omit<React.ComponentProps<typeof NextLink>, "href"> & {
  /** Polish path of a page (`/kontakt`), whatever the language, or any other address. */
  href: string;
  /** Language of the page the link leads to; the current one when omitted. */
  locale?: Locale;
};

/** `next/link` that leads to the page in the language of the visitor. */
export function Link({ href, locale, ...rest }: LinkProps) {
  const current = useLocale();
  return <NextLink href={localizePath(href, locale ?? current)} {...rest} />;
}
