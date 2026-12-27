import type { Metadata } from "next";
import "./styles/theme.scss";
import "./styles/reset.scss";
import "./styles/transitions.scss";
import { archivo, roboto } from "./fonts/fonts";
import { Layout } from "@/components/Layout/Layout";
import { Toasts } from "@/components/Toasts/Toasts";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { pageMetadata } from "@/constants/metatags";
import { BASE_URL } from "@/constants/site";
import { organizationJsonLd } from "@/utils/structuredData";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  ...pageMetadata("home"),
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    // Font variables sit on <html>: the tokens in theme.scss (:root) read them.
    <html lang="pl" className={`${roboto.variable} ${archivo.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <Layout>{props.children}</Layout>
        {/* not on the contact page alone: the answer to a message may come after the
            visitor has moved on */}
        <Toasts />
      </body>
    </html>
  );
}
