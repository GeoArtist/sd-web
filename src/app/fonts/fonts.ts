import { Archivo, Roboto } from "next/font/google";

export const roboto = Roboto({
  weight: ["400", "700"],
  // latin-ext carries the Polish letters: without it they arrive in a second request
  subsets: ["latin", "latin-ext"],
  style: ["normal"],
  display: "swap",
  variable: "--font-roboto",
  preload: true,
});

// Display face (headings); `wdth` lets headings run wider than body text.
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-display",
});
