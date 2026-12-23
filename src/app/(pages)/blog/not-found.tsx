import { StatusScreen } from "@/components/StatusScreen/StatusScreen";
import { blogPageHref } from "@/constants/blog";

export default function NotFound() {
  return (
    <StatusScreen
      title="Wpisu nie znaleziono"
      action={{ href: blogPageHref(1), label: "Powrót do bloga" }}
    />
  );
}
