# NORMA Α.Ε. — normasa.gr

Στατικό site (EL/EN) βασισμένο στο «Πρότυπο Site». Hosting: **Cloudflare Workers (static assets)**.

## Δομή
- `_build/` — generator (`build.mjs`), περιεχόμενο (`site.config.mjs`, `ui.mjs`, `photos.mjs`, `data/`), CSS/JS πηγές.
- `worker/index.js` — redirects γλώσσας, clean URLs, headers, `/api/contact`.
- `bg/`, `en/`, `assets/`, `photos/`, `media/` — παραγόμενα αρχεία (committed).

## Build
```
npm run build          # DEMO (noindex, Disallow: /)
npm run build:final    # SITE_URL=https://www.normasa.gr DEMO=0
npm run dev            # τοπικός server στο :8787
```

## Deploy
`npx wrangler deploy` (ή σύνδεση του repo στο Cloudflare Workers Builds).
Επικοινωνία: email, τηλέφωνο και διεύθυνση (χωρίς φόρμα).
- Αφαιρέθηκε το `CNAME` του GitHub Pages· το domain συνδέεται από το Cloudflare.
