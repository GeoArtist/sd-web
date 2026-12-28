"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { StatusScreen } from "@/components/StatusScreen/StatusScreen";

type ErrorProps = {
  error: unknown;
  /** Renders the failed part of the page again. */
  retry: () => void;
};

export default function Error({ error, retry }: ErrorProps) {
  const t = useTranslations("status");
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      title={t("error")}
      retry={{ label: t("retry"), onClick: retry }}
      action={{ href: "/", label: t("home") }}
    />
  );
}
