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
- The site has no inventory feed, payment handling, customer database or automatic reservation confirmation. Only the language preference persists locally.
- On your public domain add the production canonical URL, share image and any required legal information. Confirm the Google Maps location and test the booking links on a phone before promoting the site.
