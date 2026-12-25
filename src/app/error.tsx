"use client";
import { useEffect } from "react";
import { StatusScreen } from "@/components/StatusScreen/StatusScreen";

type ErrorProps = {
  error: unknown;
  /** Renders the failed part of the page again. */
  retry: () => void;
};

export default function Error({ error, retry }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      title="Wystąpił błąd"
      retry={{ label: "Spróbuj ponownie", onClick: retry }}
      action={{ href: "/", label: "Powrót do strony głównej" }}
    />
  );
}
