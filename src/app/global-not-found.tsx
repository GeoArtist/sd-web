import "./styles/theme.scss";
import "./styles/reset.scss";
import "./styles/transitions.scss";
import { archivo, roboto } from "./fonts/fonts";
import { Layout } from "@/components/Layout/Layout";
import {
  NotFoundLanguage,
  NotFoundScreen,
} from "@/components/NotFoundScreen/NotFoundScreen";
import en from "@/messages/en.json";
import pl from "@/messages/pl.json";

// Only what the top bar, the footer and the screen itself say: it travels with the page.
const shellMessages = ({
  nav,
  offerCategories,
  regulations,
  headers,
  cookies,
  status,
  zoom,
}: typeof pl) => ({
  nav,
  offerCategories,
  regulations,
  headers,
  cookies,
  status,
  zoom,
});

// An English address waits for its language instead of showing Polish for a moment.
// Without JavaScript nothing is hidden, and when the scripts of the page do not come, it
// shows up in Polish after a while. The attribute: PENDING_ATTRIBUTE.
const HIDE_UNTIL_TRANSLATED = `if (/^\\/en(\\/|$)/.test(location.pathname)) {
  document.documentElement.lang = "en";
  document.documentElement.setAttribute("data-language-pending", "");
}`;

const SHOW_ANYWAY = `[data-language-pending] body {
  visibility: hidden;
  animation: show-anyway 0s 3s forwards;
}
@keyframes show-anyway { to { visibility: visible } }`;

/**
 * The 404 page of every address. Prerendered, so it is a whole page without JavaScript
 * too; `not-found.tsx` under `[locale]` would send an empty document that only a script
 * fills. It replaces the root layout and brings a document of its own.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang="pl"
      className={`${roboto.variable} ${archivo.variable}`}
      // the script below changes its attributes
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HIDE_UNTIL_TRANSLATED }} />
        <style>{SHOW_ANYWAY}</style>
      </head>
      <body>
        <NotFoundLanguage
          messages={{ pl: shellMessages(pl), en: shellMessages(en) }}
        >
          <Layout missing>
            <NotFoundScreen />
          </Layout>
        </NotFoundLanguage>
      </body>
    </html>
  );
}
