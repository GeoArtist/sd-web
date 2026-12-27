import { StatusScreen } from "@/components/StatusScreen/StatusScreen";
import { blogPageHref } from "@/constants/blog";
import { notFoundMetadata } from "@/constants/metatags";

export const metadata = notFoundMetadata("Wpisu nie znaleziono");

export default function NotFound() {
  return (
    <StatusScreen
      title="Wpisu nie znaleziono"
      action={{ href: blogPageHref(1), label: "Powrót do bloga" }}
    />
  );
}
