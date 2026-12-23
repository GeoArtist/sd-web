import type { Metadata } from "next";
import "../styles/theme.scss";
import "../styles/reset.scss";
import { archivo, roboto } from "../fonts/fonts";
import { Toaster } from "sonner";
import { Layout } from "@/components/Layout/Layout";
import { pagesMetadata } from "@/constants/metatags";

export const metadata: Metadata = pagesMetadata["home"];

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    // Font variables sit on <html>: the tokens in theme.scss (:root) read them.
    <html lang="pl" className={`${roboto.variable} ${archivo.variable}`}>
      <body>
        <Layout>{props.children}</Layout>
        <Toaster
          richColors
          position={"top-right"}
          closeButton
          expand={false}
          duration={10000}
          className="custom-toaster"
        />
      </body>
    </html>
  );
}
