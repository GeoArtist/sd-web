import fs from "node:fs";
import type { NextConfig } from "next";
import { POSTS_PER_PAGE } from "./src/constants/blog";

const POSTS_DIR = "src/content/blogPosts";

/** The last page of the blog list: drafts are not published (see src/utils/blog.ts). */
function lastBlogPage() {
  const published = fs
    .readdirSync(POSTS_DIR)
    .filter((name) => /\.mdx?$/.test(name))
    .filter((name) => {
      const text = fs.readFileSync(`${POSTS_DIR}/${name}`, "utf8");
      return !/^draft:\s*true\s*$/m.test(text.split(/^---\s*$/m)[1] ?? "");
    });
  return Math.max(1, Math.ceil(published.length / POSTS_PER_PAGE));
}

// 'unsafe-eval' is needed only by the development tooling of Next.js
const scriptEval =
  process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const cspHeader = `
              default-src 'self';
              script-src 'self'${scriptEval} 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com;
              style-src 'self' 'unsafe-inline';
              img-src 'self' blob: data: *.tile.openstreetmap.org https://www.google-analytics.com https://www.googletagmanager.com https://www.google.pl https://www.google.com https://www.gstatic.com https://stats.g.doubleclick.net;
              font-src 'self';
              connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net;
              object-src 'none';
              base-uri 'self';
              form-action 'self';
              frame-ancestors 'none';
              upgrade-insecure-requests;
            `.replace(/\s{2,}/g, " "); // remove newlines and extra spaces

const nextConfig: NextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  images: {
    qualities: [60, 75],
    // AVIF first: WebP keeps the transparency of the drawings of the hero without loss,
    // which makes them several times heavier
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    const lastPage = lastBlogPage();
    const pages = Array.from({ length: lastPage }, (_, index) => index + 1);
    return [
      // The offer has no index pages: /oferta and a category open its first service.
      // Temporary, so these addresses stay free for future landing pages.
      ...[
        ["/oferta", "geodezja/mapa-do-celow-projektowych"],
        ["/oferta/geodezja", "geodezja/mapa-do-celow-projektowych"],
        ["/oferta/gis", "gis/opracowania-rastrowe"],
        ["/oferta/analiza-danych", "analiza-danych/przetwarzanie-danych"],
        ["/oferta/programowanie", "programowanie/strony-i-aplikacje"],
        ["/oferta/uslugi-ai", "uslugi-ai/agenci-i-automatyzacja"],
      ].map(([source, service]) => ({
        source,
        destination: `/oferta/${service}`,
        permanent: false,
      })),
      // Old client-side pagination (/blog?page=N) -> prerendered pages; must precede the rule below
      {
        source: "/blog",
        has: [{ type: "query", key: "page", value: "(?<page>[1-9][0-9]*)" }],
        destination: "/blog/strona/:page",
        permanent: true,
      },
      // A page past the last one existed when a page held fewer posts and may still be
      // linked. Temporary: it comes back when there are enough posts.
      {
        source: `/blog/strona/:page((?!(?:${pages.join("|")})$)[1-9]\\d*)`,
        destination: `/blog/strona/${lastPage}`,
        permanent: false,
      },
      // The list itself lives at /blog/strona/<n>; temporary, so /blog stays free for a future landing page
      { source: "/blog", destination: "/blog/strona/1", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader.replace(/\n/g, ""),
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // the tiles of OpenStreetMap need a referrer, so not "no-referrer"
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
