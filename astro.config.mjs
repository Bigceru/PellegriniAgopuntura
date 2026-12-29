// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// Vite only exposes `.env` to bundled modules (`import.meta.env`), and this
// config runs before that happens, so read the values straight from the file.
// A real shell environment variable still takes precedence.
// shortcut: unquoted values only; switch to Vite's loadEnv if .env ever needs quoting.
function dotenvValue(name) {
  try {
    const match = readFileSync(new URL('./.env', import.meta.url), 'utf8').match(
      new RegExp(`^\\s*${name}\\s*=\\s*(.*)$`, 'm'),
    );
    return match?.[1].trim() || undefined;
  } catch {
    return undefined;
  }
}

// Keystatic's admin UI and API are on-demand routes (prerender: false).
// Astro therefore needs an adapter to build them. Public pages stay
// prerendered, so the public site is fully static on Cloudflare's edge.
// The adapter is only enabled for production builds: `astro dev` keeps
// running on Node so Keystatic's local filesystem storage works unchanged.
const isProductionBuild = process.env.NODE_ENV === 'production';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL ?? dotenvValue('PUBLIC_SITE_URL') ?? 'http://localhost:4321',
  session: false,
  // The dev toolbar overlays the page and would pollute design screenshots.
  devToolbar: { enabled: false },
  ...(isProductionBuild
    ? { adapter: cloudflare({ imageService: 'passthrough' }) }
    : {}),
  integrations: [react(),
    markdoc(),
    keystatic(),
    sitemap({
      // Keystatic routes are on-demand and /404 shouldn't be indexed
    filter: (page) => !page.includes('/keystatic') && !page.includes('/api/keystatic') && !page.endsWith('/404/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});