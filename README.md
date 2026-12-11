# VITRAGROW — Advanced Greenhouse Engineering (portfolio concept)

VITRAGROW is a website design and development concept for a **fictional** greenhouse engineering company, designed and built by Nour. The company, its three systems (VITRA 01 Venlo, 02 Clearspan, 03 Control), its four case studies and all specifications are illustrative. The photographs are licensed stock images of real, unrelated facilities; see [ASSETS.md](ASSETS.md).

## Stack

| | |
|---|---|
| Build | Vite 8, TypeScript (strict) |
| UI | React 19, react-router-dom 7 (lazy routes, browser history) |
| Motion | GSAP 3 + ScrollTrigger, wrapped in `gsap.matchMedia` so all motion is off under `prefers-reduced-motion` |
| Styling | Plain CSS with design tokens (`src/styles/tokens.css`), no CSS framework |
| Type | Manrope (display), Inter (body), JetBrains Mono (annotations), self-hosted through Fontsource |
| Icons | lucide-react (tree-shaken) |
| Lint | oxlint |

## Run

Requires Node 22.18 or newer (the build's prerender step loads TypeScript data files directly).

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # type-check, Vite build, then scripts/prerender.mjs
npm run preview    # serve dist/
```

## Build output

`npm run build` runs `scripts/prerender.mjs` after Vite. That step:

- writes `dist/<route>/index.html` for all 16 routes, each with its own `<title>`, description and Open Graph tags, so deep links return 200 on static hosts;
- writes `dist/404.html` (SPA fallback for unknown URLs, `noindex`);
- writes `robots.txt`, plus `sitemap.xml`, canonical links and absolute `og:url` / `og:image` **only when `VITE_SITE_URL` is set**. No URL is guessed.

Page content is still rendered client-side; only the head metadata is prerendered.

### Environment variables (build time)

| Variable | Purpose |
|---|---|
| `BASE_PATH` | Public base path, e.g. `/vitragrow/` for a GitHub project site. Default `/`. |
| `VITE_SITE_URL` | Absolute site URL including the base path, without a trailing slash, e.g. `https://user.github.io/vitragrow`. Enables canonical URLs and the sitemap. |
| `VITE_INQUIRY_ENDPOINT` | HTTPS endpoint for the quote and contact forms. Without it, both forms run in demo mode. |

## Deploy to GitHub Pages

1. Push the repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually). `.github/workflows/deploy.yml` lints, builds with `BASE_PATH=/<repo>/` and `VITE_SITE_URL=https://<owner>.github.io/<repo>`, and publishes `dist/`.

For a custom domain or a `<user>.github.io` repository, change `BASE_PATH` to `/` and `VITE_SITE_URL` to the domain in the workflow, and add `public/CNAME` if you use a custom domain.

The same `dist/` folder works on any static host (Netlify, Vercel, Cloudflare Pages, S3). Use that host's 404 page or SPA fallback for unknown URLs.

## Forms: demo mode and connecting a backend

The four-step project configurator (`/quote`) and the general contact form (`/contact`) validate input in the browser, manage focus and announce errors.

- **Demo mode (default):** nothing leaves the browser. Submissions are not stored, logged or sent to any third party. The confirmation screen shows a locally generated reference and states that it is a demo. Both pages show a "Demo mode" label.
- **Live mode:** set `VITE_INQUIRY_ENDPOINT` (in the workflow, as the repository variable `VITE_INQUIRY_ENDPOINT`). The forms then `POST` JSON to it:

  ```json
  { "kind": "project", "submittedAt": "2026-12-11T10:00:00.000Z", "fields": { "type": "new", "crops": ["Tomatoes"], "email": "…" } }
  ```

  The endpoint may return `{ "reference": "…" }`. Server-side validation, spam protection, storage, retention and a real privacy policy are the backend's responsibility; update `/privacy` before going live. See `src/lib/inquiry.ts`.

## Project structure

```
index.html                 default head, hero preload, noscript note
public/                    favicon, og-image, images/*.webp (800/1600/2400 widths)
scripts/prerender.mjs      per-route HTML, 404, robots, sitemap
src/
  main.tsx                 fonts and global CSS
  App.tsx                  router (lazy pages, basename from BASE_PATH)
  data/                    all content: systems, projects, technology, process, regions, images, page meta
  lib/                     gsap setup, page meta hook, header tone context, inquiry transport, asset URLs
  hooks/                   useGsap (matchMedia wrapper), useReveal (data-attribute scroll reveals)
  components/              layout, header, menu, footer, comparison tool, tech explorer, timeline, map, quote form
  components/home/         homepage sections
  pages/                   one file per route
  styles/                  tokens, base, controls, shared sections, page styles
ASSETS.md                  image manifest and licences
```

### Routes

`/`, `/solutions`, `/solutions/venlo|clearspan|control`, `/technology`, `/projects`, `/projects/desert-horizon|northern-light|delta-glass|pacific-greens`, `/process`, `/about`, `/contact`, `/quote` (accepts `?system=`), `/privacy`, plus a custom 404.

### Editing content

Copy and data live in `src/data/`. Adding a system or project there adds its page, navigation entries and prerendered HTML automatically. Image keys are typed (`ImageKey` in `src/data/images.ts`), so a missing image is a type error.

## Accessibility and motion

- Skip link, visible focus styles, landmarks, one `h1` per page, and route changes announced through a live region, with focus moved to the main content.
- The mobile menu is a modal dialog with a focus trap, closes on Escape, and is `inert` when closed.
- Interactive tools (comparison, hotspots, filters, FAQ) use native buttons, inputs and `details` elements with ARIA state.
- Under `prefers-reduced-motion: reduce`, GSAP animations are skipped and all content renders in its final state. There is no scroll hijacking or smooth-scroll library: native scrolling throughout.

## Limitations

- Fictional brand. All specifications, ratings, regions and case studies are illustrative and not engineering data. The site says so wherever it matters.
- Photographs show unrelated real facilities (credited on `/privacy` and in `ASSETS.md`). Replace them before any commercial use.
- Content renders client-side, so crawlers that do not execute JavaScript see only the prerendered metadata and the noscript note.
- No real contact details exist, by design.
