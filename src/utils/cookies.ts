/** Names of the Google Analytics cookies present in a `document.cookie` string. */
export function analyticsCookieNames(cookieString: string): string[] {
  return cookieString
    .split(";")
    .map((pair) => pair.split("=")[0].trim())
    .filter((name) => /^_(ga|gid|gat|gcl)(_|$)/.test(name));
}

/**
 * The host and every parent domain a cookie may have been set for:
 * `www.example.pl` gives `www.example.pl`, `.www.example.pl`, `.example.pl`.
 */
export function cookieDomains(hostname: string): string[] {
  const parts = hostname.split(".");
  const domains = [hostname];
  for (let index = 0; index < parts.length - 1; index++) {
    domains.push(`.${parts.slice(index).join(".")}`);
  }
  return domains;
}
