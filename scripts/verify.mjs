#!/usr/bin/env node
/**
 * Build-output audit.
 *
 * Every check here corresponds to a specific defect found on the live Wix
 * site during the 2026-07-31 audit. Shipping any of them ourselves would
 * undercut the pitch, so the build fails instead.
 *
 *   npm run verify
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

/** Matches the PAGES_BASE used at build time, so link checks follow suit. */
const BASE = (process.env.PAGES_BASE ?? '').replace(/\/$/, '');

/** Their homepage, measured 2026-07-31. The number we are beating. */
const THEIR_HOMEPAGE_BYTES = 981_678;

const failures = [];
const warnings = [];
const rows = [];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const hrefs = new Set();
const targets = new Set();

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const route = '/' + relative(DIST, file).replace(/index\.html$/, '');
  targets.add(route);

  const bytes = Buffer.byteLength(html);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';

  // --- The exact defects found on write-ahead.com ---------------------------

  // She has 0 <h1> on /methodology, /faq and /testimonials; 11 on /about-us.
  if (h1s !== 1) failures.push(`${route} has ${h1s} <h1> (must be exactly 1)`);

  // Her titles are keyword-stuffed sentences, one of them ungrammatical.
  if (!title) failures.push(`${route} has no <title>`);
  else if (title.length > 60) failures.push(`${route} title is ${title.length} chars (max 60)`);

  if (!desc) failures.push(`${route} has no meta description`);
  else if (desc.length > 155) failures.push(`${route} description is ${desc.length} chars (max 155)`);

  // Demo guardrail — this must never be indexable.
  if (!/name="robots" content="noindex/.test(html))
    failures.push(`${route} is missing the noindex guardrail`);

  // Every JSON-LD block must actually parse.
  for (const [, block] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
  )) {
    try {
      JSON.parse(block);
    } catch (e) {
      failures.push(`${route} has malformed JSON-LD: ${e.message}`);
    }
  }

  // Her grade range is stated four contradictory ways across the site.
  for (const bad of ['grades 4-11', 'Grade 3-10', 'grades 3-8']) {
    if (html.includes(bad)) failures.push(`${route} repeats the stale grade range "${bad}"`);
  }

  if (bytes > 120_000) warnings.push(`${route} is ${(bytes / 1024).toFixed(0)}KB — investigate`);

  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    // Strip the deploy base before resolving against built routes.
    hrefs.add(BASE && href.startsWith(BASE + '/') ? href.slice(BASE.length) : href);
  }

  rows.push({
    route,
    kb: +(bytes / 1024).toFixed(1),
    h1s,
    title: title.length,
    desc: desc.length,
    jsonld: (html.match(/application\/ld\+json/g) ?? []).length,
  });
}

// --- Internal links must resolve ----------------------------------------------
const assets = new Set(walk(DIST).map((f) => '/' + relative(DIST, f)));
for (const href of hrefs) {
  if (targets.has(href) || assets.has(href.replace(/^\//, '/'))) continue;
  if (assets.has(href.slice(1)) || href === '/') continue;
  failures.push(`broken internal link: ${href}`);
}

// --- Report --------------------------------------------------------------------
console.table(rows.sort((a, b) => a.route.localeCompare(b.route)));

const home = rows.find((r) => r.route === '/');
const homeBytes = home.kb * 1024;
console.log(
  `\nHomepage: ${(homeBytes / 1024).toFixed(1)}KB vs write-ahead.com at ` +
    `${(THEIR_HOMEPAGE_BYTES / 1024).toFixed(1)}KB — ` +
    `${(THEIR_HOMEPAGE_BYTES / homeBytes).toFixed(0)}× smaller`
);
console.log(`Pages: ${pages.length} · JSON-LD blocks: ${rows.reduce((n, r) => n + r.jsonld, 0)}`);

if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log(`  ! ${w}`));
}

if (failures.length) {
  console.log(`\n${failures.length} FAILURE(S):`);
  failures.forEach((f) => console.log(`  ✗ ${f}`));
  process.exit(1);
}

console.log('\n✓ All checks passed.');
