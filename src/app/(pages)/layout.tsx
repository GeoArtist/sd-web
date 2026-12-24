import type { Metadata } from "next";
import "../styles/theme.scss";
import "../styles/reset.scss";
import { archivo, roboto } from "../fonts/fonts";
import { Layout } from "@/components/Layout/Layout";
import { Toasts } from "@/components/Toasts/Toasts";
import { pagesMetadata } from "@/constants/metatags";

export const metadata: Metadata = pagesMetadata["home"];

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    // Font variables sit on <html>: the tokens in theme.scss (:root) read them.
    <html lang="pl" className={`${roboto.variable} ${archivo.variable}`}>
      <body>
        <Layout>{props.children}</Layout>
        <Toasts />
      </body>
    </html>
  );
}
