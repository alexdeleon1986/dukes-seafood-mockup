# Duke's Seafood — dukesseafood.com (Next.js, App Router)

Production-bound replacement for the WordPress site at dukesseafood.com.
One template generates six static, individually indexed location pages; menus
are driven by a Google Sheet so the restaurant office can update them without
a developer or a deploy.

**Stack:** Next.js 16 (App Router) · React 19 · Vercel · static generation (SSG)
with hourly ISR. No database. Content lives in `/lib` and a Google Sheet.

## Run locally

```
npm install
npm run dev
```

```
npm run build      # prerenders all routes (29) to static HTML
npm start          # serve the production build
```

Without the env vars below, the site still builds and runs: menus fall back to
the static copy in `lib/menus.js`, and the VIP form endpoints return 503.

## Hard rules

- **Alki / West Seattle (closed April 2025) must never appear anywhere.** Not in
  copy, schema, images, or alt text.
- **All new page CSS must be scoped** under a page-specific wrapper class
  (`.page-simple`, `.page-loc`, etc.) in part 7 of `app/globals.css`. Parts 1 to 6
  hold the tokens and shared pieces. Never add bare generic rules (`.body`,
  `.card`); they leak onto existing pages. This caused a real regression once.
  Don't repeat it.
- No invented location lore or fabricated specifics in copy. Fields that need
  verification are marked `NEEDS-CONFIRM` in `lib/locations.js`, and the page works
  without them (Green Lake's events contact shows the restaurant's phone).
- Awards need a source and a year (`lib/awards.js`). Gluten free marks appear only
  where Duke's marks GF.
- No dollar signs on any menu, discounts included. `lib/price.js` removes them.
- Full-width sections sit in a wrapper with the `stack` class. It draws the shallow
  arc where they meet and alternates cream and tan by itself, so don't add lines or
  tints between sections, and end each one with `var(--sec-end)`.
- No fake success states. A form that can't send says so.
- The blue check band and the blue itself are interim until JM signs off.

## Routes

| Route | Source | Notes |
| --- | --- | --- |
| `/` | `app/page.js` | Home, seven sections at most. Vimeo background with a photo behind it (`HeroVideoBackground`); phones and reduced-motion visitors never load the video. |
| `/locations/` | `app/locations/page.js` | All six, each with address, hours and phone. |
| `/locations/[slug]/` | `app/locations/[slug]/page.js` | One template, 6 pages. Address, today's hours, phone and parking first, then about, menus, booking, private dining, visit. |
| `/menus/` | `app/menus/page.js` | List of menus, from the sheet. |
| `/menus/[slug]/` | `app/menus/[slug]/page.js` | 7 menus, from the sheet, with section links and Menu JSON-LD. |
| `/group-dining/` | `app/group-dining/page.js` | Rooms and contacts for all six, from `lib/locations.js`, plus a plain link to Dockside. |
| `/chowder/` · `/frozen-chowders/` · `/gift-cards/` · `/our-story/` | one file each | Content pages. `/chowder/` lists the chowders from the menu. |
| `/dukes-vip/` · `/vip-club-sign-up/` · `/dukes-vip-guest-check-in/` | one file each | Email club page and two forms. |
| `/api/vip-signup` · `/api/vip-checkin` | `app/api/*/route.js` | POST bridges to the live WordPress Gravity Forms REST API. **Inert until GF env vars are set** (return 503). |
| `/sitemap.xml` · `/robots.txt` | `app/sitemap.js` · `app/robots.js` | Search engines are let in only at dukesseafood.com. Every other address, the public vercel.app one included, gets `Disallow: /` and a `noindex` header (`next.config.mjs`). |

Plus `app/not-found.js` (404) and `app/layout.js` (fonts: Newsreader, Geist,
JetBrains Mono; Nav + Footer; sitewide Organization + WebSite JSON-LD).

## Editing content

### Menus (no developer needed)

Menus live in a Google Sheet read by `lib/menuSheet.js` (service-account JWT via
Web Crypto, no npm dependency).

- One tab per menu, named exactly the menu slug (e.g. `lunch-dinner-menu`).
  Row 1 is headers. Columns: `section | item | description | price | gf | active | sort | veg`.
- Prices: `24.90`. For more than one size, name each and separate them with `|`:
  `Small bowl 16.90 | Large bowl 21.90`. Happy hour discounts are `3 OFF`. Duke's
  doesn't want dollar signs on its menus, so the site removes any that are typed.
- A row with a section and a description but no item is the small line under that
  section's heading.
- A `_menus` tab (`slug | name | blurb | note | hidden`) defines the hub.
- A `_notices` tab (`type | message | link_text | link_url | start | end | active`)
  drives the line at the top of every page: `promo` for offers, `hours` for holiday
  hours. Both dates count. A notice with no end date never shows.
- Tabs starting with `_` or `#` are never treated as menus.
- Freshness: pages rebuild at most hourly and `lib/menus.js` keeps a 10-minute data
  memo, so a sheet edit reaches the live site within about an hour. No deploy.
- Failure mode: any sheet error logs and falls back to the static menus in
  `lib/menus.js`. A bad sheet edit can't take a page down, but it CAN publish a
  wrong price; the `active` column is the draft switch.

### Everything else (in code)

- `lib/locations.js`: everything on each restaurant's page. Headline, about, photos, parking,
  private-dining rooms, ordering link, map query and the GBP-verified `nap` block.
  SLU has no `geo` on purpose (its GBP coordinate is blank).
- `lib/reserve.js`: the six names, OpenTable IDs and Friday and Saturday closing
  times, in one place for the booking form and the pages.
- `lib/hours.js`: opening hours, Pacific time, booking times, holidays.
- `lib/site.js`: shared links, "nearly fifty years", and the list of pages that
  still live only on WordPress (`WP`). Each needs a page or a redirect at cutover.
- `lib/menus.js`: static menu fallback, generated from `migration/menus/*.csv`, and
  the sheet-first getters.
- `lib/price.js`: turns a price cell into what the page and the JSON-LD need, and
  keeps dollar signs off every menu.
- `lib/awards.js`: current awards with source and year. Update when results come in.
- `photos-unused/`: photos no page uses, kept out of `public/` so they aren't served.

## Components

`Nav` (header, plus a `<dialog>` menu below 1000px) · `Footer` · `SiteNotices` (promo
and holiday lines) · `ReservationWidget` (hands off to OpenTable; nothing is booked
here; dates and times are Pacific wherever the guest is) · `ReserveModal` (the same
form in a `<dialog>`, preselected on a restaurant's own page) · `LocationFacts` +
`TodayHours` · `EventRooms` · `MapToggle` (Google's map loads when asked for) ·
`MenuJump` · `HeroVideoBackground` + `HeroVideoControls` · `NewsletterForm` ·
`VipSignupForm` · `VipCheckinForm` · `icons` (Heroicons, one weight).

## Security

- `next.config.mjs` sends the security headers on every response.
- `lib/formGuard.js` checks each form post: same site only, 12 per 10 minutes per
  address, 2 KB at most, and an empty hidden field (`components/Honeypot.jsx`). The
  count is kept per server instance, so add a rate limit rule for `/api/` in the
  Vercel firewall before setting `NEXT_PUBLIC_FORMS_ENABLED`.
- The site has no logins, accounts or database. Protect the Vercel, GitHub, Google
  and DNS accounts instead.

## Environment variables (Vercel)

| Var | Used by | Notes |
| --- | --- | --- |
| `MENU_SHEET_ID` | `lib/menuSheet.js` | The menu Google Sheet. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `lib/menuSheet.js` | Shared with the dashboard's Sheets pipeline (`custom-sun-283218`). |
| `GOOGLE_PRIVATE_KEY` | `lib/menuSheet.js` | Paste only the JSON `private_key` string (BEGIN…END), keep the literal `\n` sequences, drop the JSON wrapper. |
| `GF_API_BASE` | VIP API routes | e.g. `https://dukesseafood.com/wp-json/gf/v2` |
| `GF_VIP_FORM_ID` / `GF_CHECKIN_FORM_ID` | VIP API routes | Numeric form IDs from the live GF admin. |
| `GF_CONSUMER_KEY` / `GF_CONSUMER_SECRET` | VIP API routes | GF Settings → REST API. Field-ID mapping (`input_N`) in the routes must match the live forms. |
| `NEXT_PUBLIC_FORMS_ENABLED` | the three forms | Set to `true` only after a test entry reaches Gravity Forms. Until then the forms send nothing, say so, and link to the live site's forms. Needs a redeploy. |
| `NEXT_PUBLIC_GA_ID` | `app/layout.js` | GA4 tag. The project rules want one GTM container instead; that decision is open. |

## SEO & migration state

- `trailingSlash: true` in `next.config.mjs` matches every indexed WordPress URL
  so cutover URLs don't each eat a 308 hop.
- Per-location `Restaurant` JSON-LD uses the GBP-verified NAP, geo, hours,
  `acceptsReservations` (OpenTable), `hasMenu` and `sameAs`, and points to the
  sitewide `Organization` as its parent. Root layout emits that and `WebSite`.
- **Blog/recipes rewrites** to `wp.dukesseafood.com` are scaffolded in
  `next.config.mjs`, commented out. Do not enable before the subdomain exists and
  SSL is confirmed, or `/blog` and `/recipes` 502. Pending a JM/JT decision
  (keep WP on a subdomain vs migrate posts in).
- **301 redirects** scaffolded in `next.config.mjs`, commented out, pending the
  finalized map (`migration/redirect-map.csv`) from the Redirection-plugin export
  plus a Screaming Frog crawl. No legacy URL may fall through to 404 at cutover.

## Outstanding before cutover

1. Set the GF env vars, verify the VIP signup/check-in bridges end to end
   (signups must keep flowing into the existing ActiveCampaign automation), then set
   `NEXT_PUBLIC_FORMS_ENABLED`.
2. Blog/recipes decision (rewrite vs migrate) and, if rewrite, stand up the
   `wp.dukesseafood.com` subdomain.
3. Finalize and enable the redirect map.
4. Give every page in `WP` (`lib/site.js`) a home here or a redirect: contact,
   employment, nutrition, recipes, blog, privacy, accessibility, terms.
5. Confirm `NEEDS-CONFIRM` fields in `lib/locations.js` and get photos of the
   private-dining rooms, which are text only until then.
6. Replicate the Gravity Forms → ActiveCampaign, SinglePlatform, and accessibility
   review workflows identified in the WordPress plugin audit.

## Workflow

Folder routes must be committed as `app/<route>/page.js`, a folder containing
`page.js`, never a flat `app/<route>-page.js` (Next only treats `page.js` as a route;
this has bitten us). A push to `main` deploys.

After deploying, pull `/robots.txt`. On the vercel.app address it should read
`Disallow: /`. Once dukesseafood.com points here it should read `Allow: /` with the
sitemap line there, and no page should send an `X-Robots-Tag: noindex` header.
