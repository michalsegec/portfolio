# Previews for outreach e-mails (/nahled/<slug>)

A free one-page preview for a firm we write to. One shared design (`../_components/Preview.tsx`), one data file per firm. Pages are `noindex` and always show the bar "Ukázka návrhu webu… nejde o oficiální web firmy".

## Add a firm (about 15–20 minutes if the mini audit is done)

1. Copy `_priklad.ts` to `<slug>.ts` (lowercase, no diacritics, e.g. `jahoda.ts`). Rename the export.
2. Fill it in from the firm's mini audit in `Vault/Clients/`. Field notes are in `types.ts`.
3. Add it to the `firms` list in `index.ts`.
4. `npx tsc --noEmit` and `npx eslint src/app/nahled`, then open `http://localhost:3000/nahled/<slug>` on a phone width (375 px) and on desktop.
5. Commit + push. Vercel deploys in about a minute. Check `https://michalsegec.vercel.app/nahled/<slug>` before the e-mail goes out.

## Required fields

`slug, name, tagline, metaTitle, h1, intro, phone, address, ico, rating, reviewCount, mapyId, services (3–5), featuredReview, reviews (exactly 2)`

Optional: `email` (hides the e-mail button when missing), `servicesTitle` (default "Co dělám"), `panel` (paper checklist in the hero), `highlight` (dark band with a review), `accent` (button colour; the build fails if black text on it is under 4.5:1).

## Rules (never break)

- Only facts you checked yourself: Mapy.com description, real reviews, ARES. No prices, years in business, opening hours, service area or guarantees unless the firm says so in writing.
- No photos of the firm (copyright). No forms, cookies or analytics.
- Reviews: first name + initial and month/year, wording kept, shortened is fine. Pick three that say different things.
- When a firm says no or does not reply within a few weeks: remove its file and its line in `index.ts`.
