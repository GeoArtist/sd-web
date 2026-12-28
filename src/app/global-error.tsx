"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

const page: React.CSSProperties = {
  display: "grid",
  placeContent: "center",
  justifyItems: "center",
  gap: "1.5em",
  minHeight: "100vh",
  margin: 0,
  padding: "2em 1.25em",
  background: "#050b18",
  color: "#eaf3ff",
  fontFamily: "Arial, sans-serif",
  textAlign: "center",
};

const button: React.CSSProperties = {
  padding: "0.75em 1.5em",
  border: "2px solid #3fe1ff",
  borderRadius: "999px",
  background: "none",
  color: "inherit",
  font: "inherit",
  fontWeight: 700,
  cursor: "pointer",
};

const TEXT = {
  pl: {
    title: "Wystąpił błąd",
    text: "Strona nie mogła się wczytać. Spróbuj ponownie za chwilę.",
    retry: "Spróbuj ponownie",
  },
  en: {
    title: "Something went wrong",
    text: "The page could not be loaded. Try again in a moment.",
    retry: "Try again",
  },
};

/**
 * Shown when the root layout itself fails: it replaces the whole document, so it
 * brings its own `<html>` and plain inline styles (the styles of the site do not
 * reach it). The messages of the site do not either: the address tells the language.
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const locale = /^\/en(\/|$)/.test(usePathname() ?? "") ? "en" : "pl";
  const text = TEXT[locale];

  return (
    <html lang={locale}>
      <body style={page}>
        <title>{`${text.title} | Soft-Data`}</title>
        <h1>{text.title}</h1>
        <p>{text.text}</p>
        <button type="button" style={button} onClick={retry}>
          {text.retry}
        </button>
      </body>
    </html>
  );
}
