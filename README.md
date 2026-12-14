# Makeover by Sonali — Studio Website

Production-ready website for **Makeover by Sonali** (2nd Floor, Shanti City Center, Nasirabad Colony, Khandari, Agra, Uttar Pradesh 282002).

## 1. Editing All Content (`src/data/site.ts`)
Every editable item lives in `src/data/site.ts`:
- Announcement bar message and toggle (`announcement`)
- Signature services, placeholder prices, and session durations (`services`)
- Bridal packages & inclusions (`packages`)
- Portfolio images & captions (`portfolio`) and Before/After comparison (`beforeAfter`)
- Team portraits & confirmed role titles (`team`)
- Makeup Academy courses, durations, and fees (`academy`)
- Verbatim Google reviews & reviewer names (`reviews`, `reviewsSummary.googleReviewsUrl`)
- FAQs & policies (`faqs`)
- Instagram handle & tiles (`social`, `instagramTiles`)

Search for `TODO:` in `src/data/site.ts` to locate every placeholder ready for studio confirmation.

## 2. Setting the Google Sheet Webhook & Gemini Key
- **Google Apps Script Webhook (Booking Form → Google Sheets)**:
  1. Deploy a Google Apps Script Web App (`doPost(e)`) that appends JSON fields (`submittedAt`, `name`, `phone`, `occasion`, `eventDate`, `services`, `locationPreference`, `message`) to your sheet.
  2. Paste the Web App URL into `SITE_CONFIG.integrations.bookingWebhookUrl` inside `src/data/site.ts`.
  3. Even without a webhook URL, every submission opens WhatsApp (`+91 85320 81653`) with a prefilled booking message.

- **Optional Gemini Enhancement (Find My Look)**:
  - Set `GEMINI_API_KEY` in your server environment (`.env` locally or hosting environment secrets).
  - `/api/look-finder` in `server.ts` enhances the Find My Look copy server-side when `GEMINI_API_KEY` is present and silently falls back to the local deterministic generator in `src/lib/lookFinder.ts` on any failure or static deployment.

## 3. Running & Deploying
- **Local development**: `npm install && npm run dev` (starts Express + Vite on port `3000`).
- **Build for production**: `npm run build` (outputs static assets to `dist/`).
- **Deploy to Netlify or Vercel (Static)**:
  - Build command: `npm run build`
  - Publish / Output directory: `dist`
  - The Look Finder automatically uses the local generator on static hosts with zero errors.
- **Deploy Full-Stack (Node / Cloud Run)**:
  - Build: `npm run build`
  - Start: `NODE_ENV=production npm start`
