# Write Ahead — concept rebuild

An unsolicited redesign of [write-ahead.com](https://www.write-ahead.com), built by
Pent Up Innovation as spec work.

**This is not the Write Ahead website.** It is served `noindex, nofollow`,
disallowed in `robots.txt`, and carries a permanent disclosure banner on every
page. It must never be indexed, shared publicly, or mistaken for the live site.

The audit that prompted this build is kept out of version control (see `.gitignore`) — it is sales material, not source.

---

## Stack

| | |
|---|---|
| Framework | Astro 7 (`output: 'static'`) |
| Styling | Tailwind CSS v4, CSS-first tokens |
| Fonts | Fraunces + Inter, self-hosted Latin subsets, `font-display: optional` |
| Payments | Stripe Payment Links (no backend) |
| Deploy | GitHub Actions → GitHub Pages → `writeahead.pentupinnovation.com` |

Zero external JS bundles. 96 KB total page weight. Lighthouse 100/100/100.

## Commands

```bash
npm install
npm run dev          # local dev server
npm run build        # static build to dist/
npm run verify       # SEO/structure audit — fails on regressions
npm run a11y         # WCAG 2.2 AA sweep via axe-core (needs a running preview)
npm run stripe:links # provision Stripe Payment Links (dry run without --apply)
```

`npm run verify` is not decorative. It asserts exactly one `<h1>` per page,
title ≤60 chars, description ≤155, valid JSON-LD, the noindex guardrail, and no
broken internal links — each one a defect found on the live Wix site.

## Layout

```
src/
  data/          classes · programs · testimonials · faq · team   ← all content
  lib/           site facts · Stripe link resolution
  components/    Annotated (the core primitive) · header · footer · analytics
  layouts/       BaseLayout — head, SEO, schema, guardrails
  pages/         18 routes
scripts/
  verify.mjs               build audit
  a11y.mjs                 axe-core sweep
  create-payment-links.mjs Stripe provisioning
```

All content lives in `src/data/`. Changing a price or a class time is a one-line
edit that propagates to the schedule, the price cards, the JSON-LD and the
Stripe links at once.

## Before this goes anywhere

1. **Stripe** — run `npm run stripe:links` with a **test** key for the demo.
   For production the links must be regenerated on **Hillary's own Stripe
   account**; taking live tuition into a third party's account breaks Stripe's
   terms and misplaces her tax and chargeback liability.
2. **Student work** — `src/pages/student-work.astro` uses labeled exemplars,
   not real student essays. Replace with her genuine annotated work.
3. **Contact form** — set a real Web3Forms access key in `src/pages/contact.astro`.
4. **Analytics** — `<Analytics />` is intentionally unset. Pass her own GA4 /
   Meta Pixel / Clarity IDs at handoff.
5. **Data to confirm** — four class times are listed as late-evening PM slots on
   her site and are flagged in `src/data/classes.ts`. Confirm before publishing.

## Deploying

GitHub Pages from a **private** repo requires GitHub Pro. Either upgrade or make
the repo public. Then set Pages → Source → GitHub Actions, and point a CNAME for
`writeahead.pentupinnovation.com` at `david-dirring.github.io`.
