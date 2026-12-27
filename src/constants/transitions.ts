// Names of the elements that turn into one another when a page opens (view
// transitions): the same name must stand on the page that is left and on the new one.

/** The picture of a blog post: thumbnail in a list, cover on its page. */
export const postTransition = (slug: string) => `post-${slug}`;

/** The picture of a service: on the home page and on its page of the offer. */
export const serviceTransition = (path: string) => `service-${path}`;

// Parts of the layout that stay in place while the page changes (see
// styles/transitions.scss). Set as inline styles: CSS modules would rename them.
export const TOP_BAR_TRANSITION = "top-bar";
export const PAGE_HEADER_TRANSITION = "page-header";
export const COOKIE_BANNER_TRANSITION = "cookie-banner";
