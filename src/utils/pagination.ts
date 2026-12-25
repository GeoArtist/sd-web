/** A page number, or a gap between two runs of page numbers. */
export type PaginationItem = number | "gap";

/** Up to this many pages every page number is shown. */
const SHOW_ALL = 7;

/**
 * Page numbers to show in a pagination: all of them when there are few, otherwise
 * the first, the last and the neighbours of the current page, with gaps between.
 */
export function paginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= SHOW_ALL) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const shown = [1, currentPage - 1, currentPage, currentPage + 1, totalPages]
    .filter((page) => page >= 1 && page <= totalPages)
    .filter((page, index, pages) => pages.indexOf(page) === index)
    .sort((a, b) => a - b);

  return shown.flatMap((page, index) => {
    const previous = shown[index - 1];
    if (previous === undefined || page - previous === 1) return [page];
    // a gap of one page is that page: "1 … 3" would hide nothing but "2"
    return page - previous === 2 ? [page - 1, page] : ["gap", page];
  });
}
