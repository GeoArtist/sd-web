import { Archivo, Roboto } from "next/font/google";

export const roboto = Roboto({
  weight: ["100", "400", "700"],
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-roboto",
  preload: true,
});

// Display face of the home page; `wdth` lets headings run wider than body text.
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-display",
});
