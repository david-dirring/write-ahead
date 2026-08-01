#!/usr/bin/env node
/**
 * WCAG 2.2 AA audit across every built page, using axe-core in a real browser.
 *
 *   npm run build && npx astro preview & && npm run a11y
 *
 * This matters more than usual here: Write Ahead markets explicitly to
 * dyslexic, ADHD and dysgraphic learners. An inaccessible site would
 * contradict the product.
 */

import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.argv[2] ?? 'http://localhost:4330';
const ROUTES = [
  '/',
  '/classes/',
  '/classes/school-year/',
  '/classes/summer/',
  '/classes/ap/',
  '/classes/college-essay/',
  '/classes/ssat-isee/',
  '/enroll/',
  '/method/',
  '/method/research/',
  '/student-work/',
  '/results/',
  '/faq/',
  '/about/',
  '/for-schools/',
  '/careers/',
  '/calendar/',
  '/contact/',
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

let total = 0;
const rows = [];

for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  await page.addScriptTag({ content: AXE });

  const { violations } = await page.evaluate(async () =>
    // @ts-ignore — axe is injected above
    await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    })
  );

  total += violations.length;
  rows.push({
    route,
    violations: violations.length,
    worst: violations[0]?.impact ?? '—',
  });

  for (const v of violations) {
    console.log(`\n✗ ${route} — [${v.impact}] ${v.id}: ${v.help}`);
    v.nodes.slice(0, 3).forEach((n) => console.log(`    ${n.target.join(' ')}`));
  }
}

console.table(rows);
await browser.close();

if (total > 0) {
  console.log(`\n${total} accessibility violation(s).`);
  process.exit(1);
}
console.log('\n✓ No WCAG 2.2 AA violations across ' + ROUTES.length + ' pages.');
