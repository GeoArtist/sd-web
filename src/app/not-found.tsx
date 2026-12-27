import { StatusScreen } from "@/components/StatusScreen/StatusScreen";
import { blogPageHref } from "@/constants/blog";
import { notFoundMetadata } from "@/constants/metatags";

export const metadata = notFoundMetadata("Strony nie znaleziono");

export default function NotFound() {
  return (
    <StatusScreen
      title="Strony nie znaleziono"
      action={{ href: "/", label: "Powrót do strony głównej" }}
      second={{ href: blogPageHref(1), label: "Wpisy na blogu" }}
    />
  );
}
