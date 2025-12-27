# Kargil International School Website (Next.js)

Static Next.js App Router site exported for GitHub Pages. Content lives in `src/config.json` and `public/assets` (logos, hero image, PDFs).

## Development
- Install deps: `npm install`
- Run locally: `npm run dev` (http://localhost:3000)
- Lint: `npm run lint`
- Static build/export: `npm run build` (outputs to `out/`)

## Environment
- `NEXT_PUBLIC_SITE_URL` – full production origin (e.g., `https://<user>.github.io`). Used for canonical URLs, sitemap, and social tags.
- `NEXT_PUBLIC_BASE_PATH` – optional subpath (e.g., `/repo-name`). Defaults to the repo name or `GITHUB_REPOSITORY` when unset; also applied as `assetPrefix` for GitHub Pages.

## Deployment
- GitHub Actions workflow: `.github/workflows/deploy.yml`
  - Installs, builds (static export), uploads `out/`, and deploys to GitHub Pages.
  - Set repository variables/secrets for `NEXT_PUBLIC_SITE_URL` and, if needed, `NEXT_PUBLIC_BASE_PATH`.
- Manual: run `npm run build` and deploy the `out/` directory to your static host.

## Project Structure
- `app/` – App Router pages with per-route metadata.
- `components/` – Shared UI (layout, hero, gallery, calendar widget).
- `lib/` – URL helpers and metadata builder.
- `public/assets/` – logos, hero image, and compliance PDFs.
- `app/robots.ts` / `app/sitemap.ts` – generated robots.txt and sitemap including all primary routes.

## SEO
- Per-page metadata (title, description, canonical, OG/Twitter) via the Metadata API.
- JSON-LD for the educational organization on the home page.
- Calendar page renders static event summaries plus a client-only calendar widget for SSR safety.
