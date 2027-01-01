# Soft-Data

The website of Soft-Data: Next.js (App Router), React, TypeScript, SCSS modules.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deployment

The site runs on Vercel.

- **`NEXT_PUBLIC_BASE_URL`** must hold the public address of the site (for example `https://example.pl`), set in the project's environment variables. A production build without it fails: canonical links, the sitemap and structured data are built from it.
- **Sender address of the contact form.** The form limits messages per sender address, read from the last entry of the `X-Forwarded-For` header. Vercel overwrites this header with the public address of the client and does not forward a value sent by the client ([request headers](https://vercel.com/docs/headers/request-headers)), so it cannot be forged there. On another host, run the app behind exactly one reverse proxy that sets the header (nginx: `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`).
- **The limits live in the memory of one function instance.** Vercel starts and stops instances as it needs, and each counts on its own, so the limits in `src/api/send_email.ts` are a first line only. For a limit that holds across instances add a rate limiting rule in the project's Firewall (Hobby plan: one rule): request path equals the page of the form, method `POST`, action Rate Limit, fixed window, key IP.
- **Dependencies.** `.npmrc` refuses versions younger than 7 days and does not run install scripts; after a fresh clone run `npm run prepare` once to set up the git hooks.

## Releases

The version lives in `package.json` and is shown in the footer. When the changes on `main` are committed and ready to go live, run one command instead of `git push`:

```bash
npm run release -- --dry-run   # only says which version it would be
npm run release                # counts the version from the commits
npm run release:major          # or :minor, :patch: chosen by hand
```

- It raises the version, commits it as `release: vX.Y.Z`, puts the tag `vX.Y.Z` on that commit and pushes `main` with that tag. It refuses to run with uncommitted changes, on another branch, or when `origin/main` is ahead.
- **Every commit message starts with a type** (`feat: new-page`, `fix(map): popup`); a git hook refuses one without it. The types since the last tag decide the version:

  | Type                                                          | Version   |
  | ------------------------------------------------------------- | --------- |
  | `feat`                                                        | minor     |
  | `fix`, `perf`, `revert`                                       | patch     |
  | `!` before the colon (`feat!: redesign`)                      | major     |
  | `blog`, `docs`, `style`, `refactor`, `test`, `build`, `chore` | unchanged |

- **A blog post is no release**: commit it as `blog: ...` and run `git push origin main`. The site keeps its version number.
- If only the push fails, the release already exists locally: run `git push --atomic origin main vX.Y.Z`, not the release again.

## Tests

- **`npm test`**: unit tests of the plain functions (Vitest through Vite+), no browser.
- **`npm run test:coverage`**: the same tests with a coverage table of the plain modules (`src/**/*.ts`); the HTML report is in `coverage/`. Components and pages are not counted here: they are covered by the end-to-end tests.
- **`npm run e2e`**: end-to-end tests in real browsers (Playwright: Chromium, Firefox, WebKit, and Chromium and WebKit at the size of a phone). Playwright builds the site, serves it on port 3100 and stops it afterwards; a run takes about four minutes. Before the first run install the browsers once: `npx playwright install chromium firefox webkit`.
  - The tests never send an e-mail (`MAIL_TRANSPORT=json` makes the server only build the message), never reach Google (the analytics script is answered with an empty file) and never load map tiles.
  - Every test fails when the page logs an error, throws, or gets a 4xx/5xx answer from the site.
  - `npm run e2e -- --project=chromium` runs one browser, `npm run e2e:ui` opens the interactive runner, and the report of the last run is in `playwright-report/`.
  - `E2E_BASE_URL=http://localhost:3100 npm run e2e` uses a server that is already running (start it with `MAIL_TRANSPORT=json`).
- **`npm run brand:assets`**: redraws the logos and covers in `brand/` from the running dev server (`npm run dev` first).
