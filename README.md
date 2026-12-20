# Diell Hotel

A Next.js App Router website with TypeScript, static export and local photos and fonts. Run with Node 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate the production site in `out/`. Use a static web server at the domain root. No database or environment variables are required.

## Changes before public launch

- Confirm the room descriptions, parking arrangements, beach season and meal plans. Review the five AI-retouched photographs against the property. Replace the bathroom image on the standard room tab with a standard bedroom photo when available.
- Update contact links, room descriptions and translations in `app/content.ts`. Phone and WhatsApp are independent values. Keep both up to date.
- The calendar uses the current date in Albania. WhatsApp opens an editable request that guests send themselves. Booking.com gets dates and party details. Room preference goes only to WhatsApp. Check availability with the hotel or Booking.com before promising any reservation.
- The site has no inventory feed, payment handling, customer database or automatic reservation confirmation. Each language has its own URL at /, /sq or /it.
- Review any required legal information. Confirm the Google Maps location and test the booking links on a phone before promoting the site.

## Search and localization

The production origin is https://diellhotel.com. Keep URL mappings in `app/urls.ts` consistent with the three route groups. Each page includes localized metadata, visible contact information and hotel structured data. The export builds `/robots.txt`, `/sitemap.xml` and an optional plain-text guide at `/llms.txt`. Prices, availability, reviews and ratings are deliberately omitted from the structured data.

After deploying, check all three URLs in Google Search Console, submit https://diellhotel.com/sitemap.xml and verify that Cloudflare allows verified search crawlers to fetch the site. Review any crawler restrictions separately from model training preferences.
