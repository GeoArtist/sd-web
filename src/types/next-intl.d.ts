import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/pl.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    // a key that is not in the Polish messages is a type error
    Messages: typeof messages;
  }
}
