import { StatusScreen } from "@/components/StatusScreen/StatusScreen";

export default function NotFound() {
  return (
    <StatusScreen
      title="Strony nie znaleziono"
      action={{ href: "/", label: "Powrót do strony głównej" }}
    />
  );
}
