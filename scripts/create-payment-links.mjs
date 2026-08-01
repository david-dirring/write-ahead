#!/usr/bin/env node
/**
 * Provision one Stripe Payment Link per class section.
 *
 *   STRIPE_SECRET_KEY=sk_test_... node scripts/create-payment-links.mjs
 *   STRIPE_SECRET_KEY=sk_test_... node scripts/create-payment-links.mjs --apply
 *
 * Without --apply it prints what it would create and exits (dry run).
 *
 * WHOSE ACCOUNT
 * -------------
 * For the demo, run this with a TEST key on David's account. For production it
 * must be re-run with Hillary's own key — taking live tuition into a third
 * party's Stripe account breaks Stripe's terms and misplaces her tax and
 * chargeback liability. The only thing that changes is the key.
 *
 * WHAT EACH LINK GETS
 * -------------------
 *   · A Product + one-time Price for the section, tagged with metadata so
 *     Stripe reporting can be sliced by grade, day and program.
 *   · restrictions.completed_sessions.limit = 6 — Stripe closes the link on
 *     the sixth purchase, which is exactly Write Ahead's cap. The seat limit
 *     enforces itself.
 *   · Custom fields for student name and current grade, so the roster is
 *     captured at the moment of payment rather than in a separate form.
 *   · Affirm/Klarna left to Stripe Dashboard payment-method settings, so
 *     instalments can be toggled without redeploying anything.
 */

import { readFileSync } from 'node:fs';

const KEY = process.env.STRIPE_SECRET_KEY;
const APPLY = process.argv.includes('--apply');

if (!KEY) {
  console.error('STRIPE_SECRET_KEY is not set. Refusing to run.');
  process.exit(1);
}
if (KEY.startsWith('sk_live_') && !process.argv.includes('--i-know-this-is-live')) {
  console.error(
    'That is a LIVE key. Re-run with --i-know-this-is-live only if you intend to\n' +
      'create real, chargeable links on this account.'
  );
  process.exit(1);
}

// Read the section list straight out of the typed dataset so the two can
// never disagree about price, grade or time.
const src = readFileSync(new URL('../src/data/classes.ts', import.meta.url), 'utf8');
const sections = [...src.matchAll(/\{\s*id: '([^']+)'.*?price:\s*(\d+).*?\}/gs)]
  .map((m) => ({ id: m[1], price: Number(m[2]) }))
  .filter((s) => s.id.startsWith('sy-'));

const detail = Object.fromEntries(
  [...src.matchAll(/id: '([^']+)', program: '([^']+)', grade: '([^']+)'.*?day: '([^']+)', start: '([^']+)', end: '([^']+)', price: (\d+)/g)].map(
    (m) => [m[1], { program: m[2], grade: m[3], day: m[4], start: m[5], end: m[6], price: Number(m[7]) }]
  )
);

const api = async (path, body) => {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${path}: ${json.error?.message ?? res.status}`);
  return json;
};

const MAX_SEATS = 6;
const links = {};

console.log(`${sections.length} sections found. ${APPLY ? 'CREATING' : 'DRY RUN — pass --apply to create'}\n`);

for (const { id } of sections) {
  const d = detail[id];
  if (!d) continue;

  const name = `Write Ahead — ${d.grade} grade analytic writing (${d.day}s)`;
  const label = `${name} · $${d.price} · cap ${MAX_SEATS}`;

  if (!APPLY) {
    console.log(`  would create  ${label}`);
    continue;
  }

  const product = await api('products', {
    name,
    description: `34 weekly classes, ${d.start}–${d.end} ET. Maximum ${MAX_SEATS} students per instructor.`,
    'metadata[section_id]': id,
    'metadata[grade]': d.grade,
    'metadata[day]': d.day,
    'metadata[program]': d.program,
  });

  const price = await api('prices', {
    product: product.id,
    currency: 'usd',
    unit_amount: String(d.price * 100),
  });

  const link = await api('payment_links', {
    'line_items[0][price]': price.id,
    'line_items[0][quantity]': '1',
    // The seat cap, enforced by Stripe rather than by a human.
    'restrictions[completed_sessions][limit]': String(MAX_SEATS),
    'custom_fields[0][key]': 'student_name',
    'custom_fields[0][label][type]': 'custom',
    'custom_fields[0][label][custom]': "Student's full name",
    'custom_fields[0][type]': 'text',
    'custom_fields[1][key]': 'student_grade',
    'custom_fields[1][label][type]': 'custom',
    'custom_fields[1][label][custom]': 'Grade this fall',
    'custom_fields[1][type]': 'text',
    'metadata[section_id]': id,
    'after_completion[type]': 'redirect',
    'after_completion[redirect][url]': 'https://writeahead.pentupinnovation.com/enroll/confirmed/',
  });

  links[id] = link.url;
  console.log(`  ✓ ${label}\n    ${link.url}`);
}

if (APPLY) {
  console.log('\nPaste into PAYMENT_LINKS in src/lib/stripe.ts:\n');
  console.log(JSON.stringify(links, null, 2));
}
