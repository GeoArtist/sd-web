"use client";
import { useEffect } from "react";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

const page: React.CSSProperties = {
  display: "grid",
  placeContent: "center",
  justifyItems: "center",
  gap: "1.5rem",
  minHeight: "100vh",
  margin: 0,
  padding: "2rem 1.25rem",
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

/**
 * Shown when the root layout itself fails: it replaces the whole document, so it
 * brings its own `<html>` and plain inline styles (the styles of the site do not
 * reach it).
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="pl">
      <body style={page}>
        <title>Wystąpił błąd | Soft-Data</title>
        <h1>Wystąpił błąd</h1>
        <p>Strona nie mogła się wczytać. Spróbuj ponownie za chwilę.</p>
        <button type="button" style={button} onClick={retry}>
          Spróbuj ponownie
        </button>
      </body>
    </html>
  );
}
