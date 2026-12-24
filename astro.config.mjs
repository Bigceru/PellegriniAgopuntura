// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// Keystatic's admin UI and API are on-demand routes (prerender: false).
// Astro therefore needs an adapter to build them. Public pages stay
// prerendered, so the public site is fully static on Cloudflare's edge.
// The adapter is only enabled for production builds: `astro dev` keeps
// running on Node so Keystatic's local filesystem storage works unchanged.
const isProductionBuild = process.env.NODE_ENV === 'production';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL ?? 'http://localhost:4321',
  session: false,
  // The dev toolbar overlays the page and would pollute design screenshots.
  devToolbar: { enabled: false },
  ...(isProductionBuild
    ? { adapter: cloudflare({ imageService: 'passthrough' }) }
    : {}),
  integrations: [react(), markdoc(), keystatic()],
  vite: {
    plugins: [tailwindcss()],
  },
});
