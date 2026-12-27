This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deployment

The site runs on Vercel.

- **`NEXT_PUBLIC_BASE_URL`** must hold the public address of the site (for example `https://example.pl`), set in the project's environment variables. A production build without it fails: canonical links, the sitemap and structured data are built from it.
- **Sender address of the contact form.** The form limits messages per sender address, read from the last entry of the `X-Forwarded-For` header. Vercel overwrites this header with the public address of the client and does not forward a value sent by the client ([request headers](https://vercel.com/docs/headers/request-headers)), so it cannot be forged there. On another host, run the app behind exactly one reverse proxy that sets the header (nginx: `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`).
- **The limits live in the memory of one function instance.** Vercel starts and stops instances as it needs, and each counts on its own, so the limits in `src/api/send_email.ts` are a first line only. For a limit that holds across instances add a rate limiting rule in the project's Firewall (Hobby plan: one rule): request path equals the page of the form, method `POST`, action Rate Limit, fixed window, key IP.
- **Dependencies.** `.npmrc` refuses versions younger than 7 days and does not run install scripts; after a fresh clone run `npm run prepare` once to set up the git hooks.

## Releases

The version lives in `package.json` and is shown in the footer. When the changes on `main` are committed and ready to go live, run one command instead of `git push`:

```bash
npm run release:minor     # or release:patch, release:major
```

- It raises the version, commits it as `release: vX.Y.Z`, puts the tag `vX.Y.Z` on that commit and pushes the current branch with the tag. It refuses to run with uncommitted changes.
- **patch**: a fix or a blog post, **minor**: a new feature or page, **major**: a redesign.
- If only the push fails, the release already exists locally: run `git push --follow-tags`, not the release again.
- A plain `git push` without a release is fine: the site then keeps the last version number.

## Tests

- **`npm test`**: unit tests of the plain functions (Vitest through Vite+), no browser.
- **`npm run test:coverage`**: the same tests with a coverage table of the plain modules (`src/**/*.ts`); the HTML report is in `coverage/`. Components and pages are not counted here: they are covered by the end-to-end tests.
- **`npm run e2e`**: end-to-end tests in real browsers (Playwright: Chromium, Firefox, WebKit and a phone-sized Chromium). Playwright builds the site, serves it on port 3100 and stops it afterwards; a run takes about four minutes. Before the first run install the browsers once: `npx playwright install chromium firefox webkit`.
  - The tests never send an e-mail (`MAIL_TRANSPORT=json` makes the server only build the message), never reach Google (the analytics script is answered with an empty file) and never load map tiles.
  - Every test fails when the page logs an error, throws, or gets a 4xx/5xx answer from the site.
  - `npm run e2e -- --project=chromium` runs one browser, `npm run e2e:ui` opens the interactive runner, and the report of the last run is in `playwright-report/`.
  - `E2E_BASE_URL=http://localhost:3100 npm run e2e` uses a server that is already running (start it with `MAIL_TRANSPORT=json`).
- **`npm run brand:assets`**: redraws the logos and covers in `brand/` from the running dev server (`npm run dev` first).
