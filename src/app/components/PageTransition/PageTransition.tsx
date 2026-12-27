"use client";
import { ViewTransition } from "react";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

/**
 * The old page fades out and the new one in; the top bar and the page header stay.
 * All services of the offer count as one page here: between them only the text of the
 * service changes (see the page of a service).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = useCurrentPath();
  const page = path.startsWith("/oferta/") ? "/oferta" : path;

  return (
    <ViewTransition key={page} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
