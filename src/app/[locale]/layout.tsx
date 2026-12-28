import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import "../styles/theme.scss";
import "../styles/reset.scss";
import "../styles/transitions.scss";
import { archivo, roboto } from "../fonts/fonts";
import { Layout } from "@/components/Layout/Layout";
import { Toasts } from "@/components/Toasts/Toasts";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { pageMetadata } from "@/constants/metatags";
import { BASE_URL } from "@/constants/site";
import { locales } from "@/i18n/routing";
import { organizationJsonLd } from "@/utils/structuredData";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  ...pageMetadata("home"),
};

// any other first segment is an address without a page
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout(props: LayoutProps<"/[locale]">) {
  return (
    // Font variables sit on <html>: the tokens in theme.scss (:root) read them.
    <html
      lang={await getLocale()}
      className={`${roboto.variable} ${archivo.variable}`}
    >
      <body>
        <JsonLd data={organizationJsonLd()} />
        <NextIntlClientProvider>
          <Layout>{props.children}</Layout>
        </NextIntlClientProvider>
        {/* not on the contact page alone: the answer to a message may come after the
            visitor has moved on */}
        <Toasts />
      </body>
    </html>
  );
}
