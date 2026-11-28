# Wræc — Maison · Collection 001

The website of the House of Wræc: a cinematic, editorial luxury storefront built with
**Next.js 16 (App Router, Cache Components)**, **React 19**, **TypeScript**, **Tailwind CSS v4**,
**Motion** (Framer Motion) and **Lenis** smooth scrolling.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

Deploy on Vercel with zero configuration. Add the environment variables below when the integrations are ready.

## Deploying to wreac.co (Vercel)

The site needs a Node.js host (API routes for checkout, newsletter and contact; `proxy.ts`; image
optimisation). It is built for **Vercel**:

1. **Account & plan** — sign up at vercel.com with your GitHub account. A store selling products needs the **Pro**
   plan (Hobby is for non-commercial use).
2. **Import** — *Add New → Project → Import* `Wraec.com` from GitHub. Vercel detects Next.js; keep the defaults
   (build `next build`, Node 20.9 or newer). Production deploys from `main`; every other branch and pull request gets
   its own preview URL.
3. **Environment variables** (*Settings → Environment Variables*) — `NEXT_PUBLIC_SITE_URL=https://wreac.co`, and when
   ready `STRIPE_SECRET_KEY`, `STRIPE_AUTOMATIC_TAX`, `NEWSLETTER_WEBHOOK_URL`, `CONTACT_WEBHOOK_URL`
   (see `.env.example`). Redeploy after changing them.
4. **Domain** (*Settings → Domains*) — add `wreac.co` and `www.wreac.co` (redirect `www` to the apex). At your domain
   registrar, create the DNS records Vercel displays — typically an `A` record for `@` and a `CNAME` for `www`.
   HTTPS certificates are issued automatically once DNS resolves.
5. **Check** — open https://wreac.co, then run a Stripe test-mode checkout before switching Stripe to live keys.

Security headers (HSTS, nosniff, frame and referrer policies) are set in `next.config.ts`.

## Hosted prototype

`npm run prototype` builds a self-contained, client-side version of the site into `prototype/dist`
(the same components, with Next.js routing, links and images swapped for small in-page stand-ins in
`prototype/shims`). Views are addressed by plain hashes — `#p-grand-aesc-tee`, `#c-women--olive`,
`#house` — and the API routes answer as they would before integrations are connected. It is for
reviewing the experience on any device; production is the Next.js app.

## What's inside

| Area | Where |
| --- | --- |
| **The Rack** — the collection cut out and hung on one rail: drag / swipe / sideways-scroll to travel, garments swing with the rail and turn under the cursor | `components/rack/*`, `components/home/RackHero.tsx` |
| **Product stages** — each piece on its own coloured stage with its word set large behind it; travel along the rail with ← →, the arrows, the neighbouring garments or a swipe | `components/product/ProductView.tsx`, `lib/catalog/stage.ts` |
| Homepage — rack, manifesto, campaign film, editorial chapters, collections, house story, pinned Signature gallery, craft, closing campaign + newsletter | `app/page.tsx`, `components/home/*` |
| Collections (live + forthcoming divisions) with colour / line filters and sorting | `app/collections/*`, `components/collection/*` |
| Product pages — gallery, lightbox, colours, sizes, size guide, add to bag, wishlist, details, related | `app/products/[slug]`, `components/product/*` |
| Bag drawer + bag page, wishlist, preview accounts, search overlay + page, ship-to country selector | `components/cart`, `components/account`, `components/layout` |
| The House, Contact, Shipping & Returns, Privacy, Terms, 404 | `app/house`, `app/contact`, `app/client-services`, `app/legal` |
| Intro loader, page-curtain transitions, reveals, parallax | `components/layout/IntroLoader.tsx`, `components/motion/*` |
| SEO — metadata, Open Graph image, JSON-LD, sitemap, robots, manifest | `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` |

## Catalogue

All product data lives in `lib/catalog/`:

- `products.ts` — every piece: name, line, EUR base price, sizes, colour variants with images, copy, materials, care.
- `collections.ts` — curated collections (a filter over products) with their own hero, tone and copy. Set `status: "forthcoming"` for an atelier preview with a register-interest form.
- `divisions.ts` — ready-to-wear, leather goods, accessories, watches, fine jewellery, fragrance, home. New divisions launch by adding products and publishing a collection — no layout changes.
- `colours.ts` — colour names (Noir, Loden, Ecru), lines (Signature Æ, Maison, Atelier) and the size chart.

### Where the house ships

`lib/markets.ts` lists every destination — **the United States, Canada, the European Union, the United Kingdom,
Switzerland, Liechtenstein, Norway, Iceland and Asia** (Japan, South Korea, mainland China, Hong Kong, Macao, Taiwan,
Singapore, South-East Asia, India, the Gulf and Israel) — each with its delivery estimate and duty treatment.
That one list drives the **Ship to** selector (menu, footer, bag, account), the delivery note on product pages
and in the bag, the Shipping & Returns page, and the country Stripe Checkout accepts. Add or remove a country there.
Russia and Belarus are excluded (EU restrictions on luxury-goods exports), as are comprehensively sanctioned destinations.

**Every order is charged in US dollars (USD)**, whatever the destination. **Prices are not set yet:** add
`price` (in USD) to each piece in `lib/catalog/products.ts` when pricing is decided. Until a piece has a price, no
price is shown anywhere for it, it is left out of price sorting and structured data, and checkout offers to reserve
it with a client advisor instead of taking payment. First visits preselect the visitor's delivery country: on Vercel, `proxy.ts` stores
the edge geo country in a cookie; elsewhere the browser language is used.

### The Rack — garment cutouts

Each colourway has a transparent cutout in `public/media/cutouts/` (background removed with the ISNet model,
soft studio shadow baked in). To hang a new piece:

```bash
pip install "rembg[cpu]"
python scripts/cutout.py path/to/studio-photo.png <product-slug> <colour>
```

This writes `public/media/cutouts/<slug>-<colour>.webp` and regenerates `lib/catalog/cutout-meta.ts`
(where the hanger hook meets the collar). Give the piece a stage colour and word in `lib/catalog/stage.ts`.

### Imagery

- `public/media/products/` — the house's product photography: main photographs, the six-view studio sheets split into
  views (`-three-quarter`, `-back`, `-macro`, `-label`, `-hem`), and detail / collar crops for pieces without a sheet.
- `public/media/textures/` — leather and antique-gold textures generated for the forthcoming divisions.
- After adding or replacing images, update `lib/catalog/media-sizes.ts` (intrinsic width/height of each file).
- **Campaign film:** set `site.campaign.heroVideo` in `lib/site.ts` (e.g. `/media/campaign/hero.mp4`) to replace the hero slideshow.

## Integrations — what is connected and what is not

Nothing on the site pretends to be connected. Each integration point is isolated and documented:

| Feature | Status without configuration | To connect |
| --- | --- | --- |
| **Checkout / payments** | `/api/checkout` returns *not configured*; the bag offers to send the order to a client advisor instead. | Set `STRIPE_SECRET_KEY`. Every Stripe Checkout session charges USD (prices recalculated server-side from the catalogue; unpriced pieces are refused) and is locked to the visitor's delivery country: shipping address limited to that country, complimentary express delivery with the destination's estimate. Success returns to `/checkout/success`. |
| **Taxes & duties** | EU prices are VAT-inclusive; elsewhere the site says duties and taxes are settled at checkout. | Set `STRIPE_AUTOMATIC_TAX=true` after registering for tax in each market in Stripe (VAT / GST / US sales tax). Import duties outside the EU need a duty-paid (DDP) carrier service or a cross-border provider (e.g. Global-e, Zonos) before launch — until one is connected, adjust the duties copy in `lib/markets.ts`. |
| **Newsletter & register interest** | In development, sign-ups succeed with a visible *preview* note. In production, visitors are told the list opens shortly. | Set `NEWSLETTER_WEBHOOK_URL` — each sign-up is POSTed as JSON. |
| **Contact form** | Same behaviour as the newsletter. | Set `CONTACT_WEBHOOK_URL`. |
| **Customer accounts** | *Preview accounts*: profile kept in the visitor's browser only, no password, clearly labelled. | Replace `useAccount` in `lib/store/shop.ts` and `components/account/AccountView.tsx` with your auth provider (Auth.js, Clerk, Shopify Customer Accounts…). |
| **Inventory & orders** | Static catalogue in `lib/catalog`. | Swap the catalogue functions in `lib/catalog/index.ts` for your commerce backend (Shopify Storefront API, Medusa, Commerce Layer…). |
| **Bag, wishlist, delivery country** | Fully functional, stored in the visitor's browser. | Optionally sync to the backend once accounts exist. |

## Before launch — content to confirm

Product copy, materials, prices, the size chart, shipping timings and the legal pages are well-formed **drafts**.
Confirm them against production specifications and have the Privacy Policy and Terms reviewed for each market.
The site lives at **wreac.co** and client services write to **noirechelon.tech@icloud.com** — both set in `lib/site.ts`
(the domain can also be overridden with `NEXT_PUBLIC_SITE_URL`). In Vercel, add `wreac.co` under Project → Domains and
point its DNS records as Vercel instructs.
