import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, routing } from "@/i18n/routing";
import { visitorLocale } from "@/i18n/visitorLocale";

const handleLocales = createMiddleware(routing);

/**
 * Whether the visitor has just come to the site. Not when a link of the site is followed:
 * the logo on a Polish page leads to the Polish home page. Browsers send these headers;
 * without them it counts as a visit.
 */
function isArrival({ headers }: NextRequest): boolean {
  return (
    (headers.get("sec-fetch-dest") ?? "document") === "document" &&
    headers.get("sec-fetch-site") !== "same-origin"
  );
}

export function proxy(request: NextRequest) {
  // Only the home page picks the language: a link to any other page opens that very page.
  if (request.nextUrl.pathname === "/" && isArrival(request)) {
    const locale = visitorLocale(
      request.cookies.get(LOCALE_COOKIE)?.value,
      request.headers.get("accept-language"),
    );
    if (locale === "en") {
      const url = request.nextUrl.clone();
      url.pathname = "/en";
      return NextResponse.redirect(url, {
        headers: {
          "Cache-Control": "private, no-store",
          Vary: "Accept-Language, Cookie",
        },
      });
    }
  }
  return handleLocales(request);
}

export const config = {
  // everything but the files of Next.js and of public/ (they have a dot)
  matcher: "/((?!_next|_vercel|.*\\..*).*)",
};
