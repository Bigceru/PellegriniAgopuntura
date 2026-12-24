/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** GitHub repository Keystatic commits to in production: "owner/repo". */
  readonly PUBLIC_KEYSTATIC_GITHUB_REPO?: string;
  /** Public slug of the Keystatic GitHub App. */
  readonly PUBLIC_KEYSTATIC_GITHUB_APP_SLUG?: string;
  /** Canonical site origin used for SEO tags. */
  readonly PUBLIC_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
