import { describe, expect, test } from "vite-plus/test";
import { analyticsCookieNames, cookieDomains } from "./cookies";

describe("analyticsCookieNames", () => {
  test("finds the Google Analytics cookies and nothing else", () => {
    const cookies =
      "_ga=GA1.1.1; theme=dark; _ga_ABC123=GS1.1; _gid=GA1.2; _gat_gtag_UA_1=1; _gcl_au=1.1; _gallery=1";
    expect(analyticsCookieNames(cookies)).toEqual([
      "_ga",
      "_ga_ABC123",
      "_gid",
      "_gat_gtag_UA_1",
      "_gcl_au",
    ]);
  });

  test("returns nothing for an empty cookie string", () => {
    expect(analyticsCookieNames("")).toEqual([]);
  });
});

describe("cookieDomains", () => {
  test("lists the host and its parent domains", () => {
    expect(cookieDomains("www.soft-data.pl")).toEqual([
      "www.soft-data.pl",
      ".www.soft-data.pl",
      ".soft-data.pl",
    ]);
  });

  test("a host without dots has no parent domain", () => {
    expect(cookieDomains("localhost")).toEqual(["localhost"]);
  });
});
