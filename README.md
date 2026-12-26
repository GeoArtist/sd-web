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
