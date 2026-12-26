// a multiple of three: the list has three columns on a wide screen
export const POSTS_PER_PAGE = 9;

// Every list page, including the first, is prerendered under /blog/strona/<n>; /blog redirects to page 1
export function blogPageHref(page: number): string {
  return `/blog/strona/${page}`;
}

/** Meta description of the blog list, and of a post without a summary. */
export const BLOG_DESCRIPTION =
  "Artykuły o geodezji, GIS, analizie danych i AI: poradniki, porównania narzędzi i przykłady z praktyki.";
