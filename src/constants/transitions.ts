// Names of the elements that turn into one another when a page opens (view
// transitions): the same name must stand on the page that is left and on the new one.
// With the language in it: the other language of a page comes at once, and React must not
// animate the parts that both have.

/** The picture of a blog post: thumbnail in a list, cover on its page. */
export const postTransition = (locale: string, slug: string) =>
  `post-${locale}-${slug}`;

/** The title of a blog post: in a list and on its page. */
export const postTitleTransition = (locale: string, slug: string) =>
  `post-title-${locale}-${slug}`;

/** The logo of a tool: in the strip of the home page and in the list of tools. */
export const toolTransition = (locale: string, name: string) =>
  `tool-${locale}-${name}`;

/** The picture of a service: on the home page and on its page of the offer. */
export const serviceTransition = (locale: string, path: string) =>
  `service-${locale}-${path}`;

// Parts of the layout that stay in place while the page changes (see
// styles/transitions.scss). Set as inline styles: CSS modules would rename them.
export const TOP_BAR_TRANSITION = "top-bar";
export const PAGE_HEADER_TRANSITION = "page-header";
export const PAGE_FOOTER_TRANSITION = "page-footer";
export const COOKIE_BANNER_TRANSITION = "cookie-banner";
/** Nothing to see at rest: the scan line and the ring of a page change. */
export const PAGE_MARK_TRANSITION = "page-mark";
