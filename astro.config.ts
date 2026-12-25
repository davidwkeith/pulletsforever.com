/**
 * Astro configuration. Site identity comes from `.site-config`. Output is
 * fully static. The Keystatic CMS is wired dev-only — the `keystatic()`
 * integration is added only under `astro dev`, so the production build stays
 * static with no adapter; edits are made locally and committed as `.md` files.
 *
 * @see https://docs.astro.build/en/reference/configuration-reference/
 * @module
 */

import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import remarkPosts from "./src/utils/remark-posts.ts";

/** True when running `astro dev`, false during `astro build`. */
const isDev =
  process.argv[1]?.includes("astro") && process.argv.includes("dev");

/**
 * Read a value from `.site-config` (KEY=value format, one per line).
 *
 * @param key - The config key to look up (e.g. `"SITE_DOMAIN"`)
 * @returns The trimmed value, or `undefined` if the file or key is missing
 */
function readConfig(key: string): string | undefined {
  const configPath = resolve(process.cwd(), ".site-config");
  if (!existsSync(configPath)) return undefined;
  const content = readFileSync(configPath, "utf-8");
  const match = content.match(new RegExp(`^${key}=(.+)$`, "m"));
  return match?.[1]?.trim();
}

/**
 * Load mkcert TLS certificates for local HTTPS.
 *
 * Looks for `cert.pem` and `key.pem` in the `.certs/` directory
 * (created by `scripts/setup.sh`). Returns `undefined` if either
 * file is missing, which disables HTTPS in the dev server.
 *
 * @returns Vite HTTPS config object, or `undefined`
 */
function getHttpsConfig() {
  const dir = resolve(process.cwd(), ".certs");
  const cert = resolve(dir, "cert.pem");
  const key = resolve(dir, "key.pem");
  if (existsSync(cert) && existsSync(key)) {
    return { cert: readFileSync(cert), key: readFileSync(key) };
  }
  return undefined;
}

const siteDomain = readConfig("SITE_DOMAIN");
const devHostname = readConfig("DEV_HOSTNAME") ?? "localhost";
const siteUrl = siteDomain
  ? `https://${siteDomain}`
  : isDev
    ? `https://${devHostname}`
    : "http://localhost:4321"; // fallback for build without domain

export default defineConfig({
  site: siteUrl,
  devToolbar: { enabled: false },
  build: {
    // Always emit external CSS so the strict CSP can drop 'unsafe-inline'
    // for style-src.
    inlineStylesheets: "never",
  },
  integrations: [react(), ...(isDev ? [keystatic()] : []), sitemap()],
  markdown: {
    // Shiki writes inline styles, which the CSP blocks.
    syntaxHighlight: false,
    processor: unified({ smartypants: false, remarkPlugins: [remarkPosts] }),
  },
  vite: isDev
    ? {
        server: {
          https: getHttpsConfig(),
        },
      }
    : {
        // Always emit scripts as files. Astro inlines small ones, and the CSP
        // blocks inline scripts (the image comparison slider did not work).
        build: { assetsInlineLimit: 0 },
      },
});
