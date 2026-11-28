# Wræc — hosted prototype

A client-side build of the real site for review links (no server needed).

```bash
npm run prototype      # → prototype/dist (index.html, app.js, app.css, media/)
```

- `main.tsx` renders the site's own layout and pages, routed by `router.ts`.
- `shims/` stand in for `next/link`, `next/image` and `next/navigation`.
- Views map to plain hashes: `#home`, `#p-<product>`, `#p-<product>--olive`, `#c-<collection>`,
  `#collections`, `#house`, `#contact`, `#bag`, `#wishlist`, `#account`, `#search`, `#privacy`, `#terms`.
- `/api/*` requests are answered locally the way the real routes respond before Stripe, the newsletter
  and the contact inbox are connected.
