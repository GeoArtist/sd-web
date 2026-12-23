"use client";
import { StatusScreen } from "@/components/StatusScreen/StatusScreen";

export default function Error() {
  return (
    <StatusScreen
      title="Wystąpił błąd"
      action={{ href: "/", label: "Powrót do strony głównej" }}
    />
  );
}
