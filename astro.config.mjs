// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, statSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * Two ways to publish this, chosen by env var — no source changes either way.
 *
 *   (default)                 → https://writeahead.pentupinnovation.com
 *                               Needs one CNAME record. Branded URL, served at
 *                               root. This is the one to put in front of a
 *                               prospect.
 *
 *   PAGES_BASE=/write-ahead   → https://david-dirring.github.io/write-ahead/
 *                               Zero DNS, works the moment it deploys.
 *
 * Astro's `base` handles assets but does NOT rewrite links written in markup,
 * and every link here is absolute. The integration below closes that gap at
 * build time so the source stays clean and the choice stays reversible.
 */
const BASE = (process.env.PAGES_BASE ?? '').replace(/\/$/, '');
const SITE = BASE
  ? 'https://david-dirring.github.io'
  : 'https://writeahead.pentupinnovation.com';

/** Prefix root-relative href/src/action attributes in the built HTML. */
function prefixLinks() {
  return {
    name: 'prefix-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = dir.pathname;

        // A CNAME file tells GitHub to serve on the custom domain. Publishing
        // to the github.io subpath instead must not ship one, or Pages will
        // redirect to a hostname that does not resolve.
        if (BASE) {
          try {
            rmSync(join(root, 'CNAME'));
            logger.info('removed CNAME — publishing to the github.io subpath');
          } catch {
            /* not present, fine */
          }
        }

        if (!BASE) return;

        const walk = (d) =>
          readdirSync(d).flatMap((e) => {
            const full = join(d, e);
            return statSync(full).isDirectory() ? walk(full) : [full];
          });

        let touched = 0;
        for (const file of walk(root)) {
          if (!/\.(html|xml)$/.test(file)) continue;
          const before = readFileSync(file, 'utf8');
          // Root-relative only. Leaves //cdn, /write-ahead/… and full URLs alone.
          const after = before.replace(
            /(href|src|action)="\/(?!\/)(?!write-ahead\/)/g,
            `$1="${BASE}/`
          );
          if (after !== before) {
            writeFileSync(file, after);
            touched += 1;
          }
        }
        logger.info(`prefixed root-relative links with "${BASE}" in ${touched} file(s)`);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE || undefined,
  output: 'static',
  trailingSlash: 'always',

  build: {
    // GitHub Pages serves /path/index.html for /path/ — matches trailingSlash.
    format: 'directory',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap(), prefixLinks()],
});
