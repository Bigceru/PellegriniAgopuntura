# Deployment

## Hosting target: Cloudflare Workers Static Assets

The brief asked for Cloudflare Pages. The current `@astrojs/cloudflare` adapter
(v13+, required by Astro 6/7) **removed Pages support**; Cloudflare Workers with
static assets is its supported replacement. The trade-off is small and the free
plan still applies:

- All public pages are **prerendered at build time** and served as static files
  from Cloudflare's edge (`dist/`).
- Only `/keystatic` and `/api/keystatic/*` are on-demand routes. They exist
  because Keystatic's admin UI and GitHub OAuth API require a server; there is
  no way to have a working deployed admin UI in a 100% static export.
- If the deployed admin UI is not required, removing `@keystatic/astro` from
  `astro.config.mjs` (and the adapter) produces a pure static export — but then
  `/keystatic` only works during local development.

Using Cloudflare Pages instead would require pinning Astro 5 and
`@astrojs/cloudflare` 12, which is not recommended for a new project.

## Environment variables

Create a GitHub App first: deploy the site once (or run it locally with the
`github` storage kind), open `/keystatic`, and follow the "Create GitHub App"
flow. Keystatic prints the generated values, or you can create the app manually
under **GitHub → Settings → Developer settings → GitHub Apps**.

| Variable                             | When it is read | Purpose                                                        |
| ------------------------------------ | --------------- | -------------------------------------------------------------- |
| `PUBLIC_KEYSTATIC_GITHUB_REPO`       | Build           | `owner/repo` that Keystatic commits content to.                |
| `KEYSTATIC_GITHUB_CLIENT_ID`         | Runtime         | GitHub App client ID.                                          |
| `KEYSTATIC_GITHUB_CLIENT_SECRET`     | Runtime         | GitHub App client secret.                                      |
| `KEYSTATIC_SECRET`                   | Runtime         | Random string ≥ 32 chars used to sign Keystatic sessions.      |
| `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`   | Build + runtime | GitHub App slug, used to build the OAuth URL.                  |
| `PUBLIC_SITE_URL`                    | Build           | Canonical origin, e.g. `https://your-site.workers.dev`.        |

Local development:

```sh
cp .env.example .env
# edit .env
npm run dev
```

Production secrets (runtime):

```sh
npx wrangler secret put KEYSTATIC_GITHUB_CLIENT_ID
npx wrangler secret put KEYSTATIC_GITHUB_CLIENT_SECRET
npx wrangler secret put KEYSTATIC_SECRET
```

In the Cloudflare dashboard, add `PUBLIC_KEYSTATIC_GITHUB_REPO`,
`PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`, and `PUBLIC_SITE_URL` as **build**
variables too, so Vite can inline the public values and
`keystatic.config.ts` can resolve the repo at build time.

The GitHub App callback URL must include:

```
https://<your-domain>/api/keystatic/github/oauth/callback
```

## Deploy with Wrangler

```sh
npm install
npm run build
npx wrangler deploy
```

`wrangler.jsonc` contains the Worker name and the `nodejs_compat` flag. Astro
generates the Worker entry point, asset binding, and routing configuration at
build time; no manual `main` or `assets` field is required.

## Deploy with Cloudflare Workers Builds (Git integration)

1. Push the repository to GitHub.
2. In Cloudflare, create a **Worker** and connect the repository.
3. Build command: `npm run build`
4. Deploy command: `npx wrangler deploy`
5. Add the build variables and runtime secrets listed above.

Every content commit Keystatic makes to `main` triggers a new build, so the
published site updates automatically.

## Custom domain and caching

Set `PUBLIC_SITE_URL` to the final origin before building so canonical and Open
Graph tags are correct. Hashed assets under `/_astro/` are cached immutably by
the adapter; HTML is revalidated on each deploy.

## Verification

```sh
# 1. Local admin + local filesystem storage
npm run dev
# open http://127.0.0.1:4321/keystatic
# create a page, save, confirm the JSON file appears in src/content/pages/

# 2. Static pages and production build
npm run build
# inspect dist/ for prerendered HTML (index.html, about/index.html, ...)

# 3. Production runtime preview (Cloudflare workerd)
npm run preview
# open http://127.0.0.1:4321/ and /keystatic
```

If `/keystatic` loads but GitHub login fails in production, check that the
callback URL matches the deployed origin exactly and that `KEYSTATIC_SECRET` is
at least 32 characters.
