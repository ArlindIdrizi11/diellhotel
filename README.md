# Diell Hotel

A Next.js App Router website with TypeScript, static export and local photos and fonts. Run with Node 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate the production site in `out/`. Use a static web server at the domain root. No database or environment variables are required.

## Changes before public launch

- Confirm the room descriptions, parking arrangements, beach season and meal plans. Review the hotel photographs against the property.
- Update contact links, room descriptions and translations in `app/content.ts`. Phone and WhatsApp are independent values. Keep both up to date.
- The calendar uses the current date in Albania. WhatsApp opens an editable request that guests send themselves. Booking.com gets dates and party details. Room preference goes only to WhatsApp. Check availability with the hotel or Booking.com before promising any reservation.
- The site has no inventory feed, payment handling, customer database or automatic reservation confirmation. Each language has its own URL at /, /sq or /it.
- Review any required legal information. Confirm the Google Maps location and test the booking links on a phone before promoting the site.

## Search and localization

The production origin is https://diellhotel.com. Keep URL mappings in `app/urls.ts` consistent with the three route groups. Each page includes localized metadata, visible contact information and hotel structured data. The export builds `/robots.txt`, `/sitemap.xml` and an optional plain-text guide at `/llms.txt`. Prices, availability, reviews and ratings are deliberately omitted from the structured data.

After deploying, check all three URLs in Google Search Console, submit https://diellhotel.com/sitemap.xml and verify that Cloudflare allows verified search crawlers to fetch the site. Review any crawler restrictions separately from model training preferences.

## Google Maps reviews

Cloudflare Workers serves the Next.js export and a same-origin GET endpoint at `/api/reviews?lang=en` (also sq and it). The public place identifier is deployed with the project. Set only the API key in the production Worker under Settings → Variables and Secrets:

- `GOOGLE_PLACE_ID` — Google's Place ID for Diell Hotel, Durrës. Configured in wrangler.jsonc from Google’s Place ID Finder for Rruga Porta e Detit.
- `GOOGLE_PLACES_API_KEY` — a **Secret** restricted to Places API (New) on a billing-enabled Google Cloud project. Never put it in a public variable, frontend bundle or Git. Set quota alerts and check applicable billing terms.

Only the production host requests reviews. Without either setting, on failure, or at quota, the review section stays hidden. The review budget stores a counter and timestamp only. It reserves at most 900 Google calls per UTC month and one every five seconds across languages. This is a site limit, not a guarantee about account-wide Google charges. Test with `node --test worker/reviews.test.mjs`. After activation check that the public endpoint returns the hotel's own reviews and total rating, and that API credentials never appear in responses.
