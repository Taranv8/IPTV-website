# Cricfy tv — App Download Site

A simple, SEO-friendly Next.js (App Router) landing page for downloading an Android
APK. Built with plain CSS (no UI framework needed), fully static/prerendered pages,
and semantic HTML throughout.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

## Where things live

- `app/page.js` — all page content and sections (header, hero, red banner, about,
  features, install steps, compatibility, conclusion, FAQ, footer).
- `app/layout.js` — SEO metadata (title, description, Open Graph, Twitter card) and
  JSON-LD structured data (`SoftwareApplication` + `FAQPage` schemas).
- `app/globals.css` — all styling, colors, and the design token system (see the
  `:root` block at the top).
- `app/sitemap.js` / `app/robots.js` — auto-generated `sitemap.xml` and `robots.txt`.
- `public/logo.svg` — the app icon/logo (also reused as the browser favicon via
  `app/icon.svg`).
- `public/screen-mock.svg` — the hero illustration (phone casting to a TV).

## Customize it

1. **App name** — search for `Cricfy tv` across `app/page.js` and `app/layout.js`
   and replace with your real app name.
2. **Logo** — replace `public/logo.svg` (and `app/icon.svg`) with your own logo.
   If you'd rather use a PNG/JPG, swap the `<Image src="/logo.svg" .../>` references
   in `app/page.js` to your file name.
3. **Download link** — the APK link is stored once, at the top of `app/page.js`:
   ```js
   const DOWNLOAD_URL = "https://www.dropbox.com/...&dl=1";
   ```
   Update it there and every download button on the page updates automatically.
4. **Domain / SEO fields** — update `siteUrl` in `app/layout.js` and
   `app/sitemap.js`/`app/robots.js` to your real domain once you have one, and
   fill in real values for version/size/update date in the hero (`hero-meta`).
5. **Colors** — all colors are CSS variables at the top of `app/globals.css`
   (`--navy-deep`, `--red-signal`, `--green-go`, etc.).

## Deploy

This is a standard Next.js app, so it deploys to Vercel, Netlify, or any Node
host. On Vercel: push to a Git repo, import the project, and deploy — no config
needed.
