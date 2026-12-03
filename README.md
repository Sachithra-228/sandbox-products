# Sandbox Products

One place to open every Sandbox product: the animated Sandbox brand intro (once per visit, click to skip), then a full-screen landing page with shapes you can drag, throw and knock into each other. "See the products" opens a moving row of product logos. Each product opens in its own colours, with its own sidebar: Live and Development links, and documents.

## Add or change a product

Edit `products.js`. Each product has a `slug`, a `line` (short sentence) and `live` addresses (`production`, `development`). A card with `items` (like Calybrate) holds several products.

## Documents

Put the file in `assets/docs/` and add it to `docs-manifest.js` under the product's slug. PDF and HTML files are previewed inside the product page. Everything added here can be read by anyone who has the site address, so only add documents that may be public.

## Preview locally

```bash
python -m http.server 5190
```

Then open http://localhost:5190.

## Deploy

Import the repository in Vercel as a static site: framework "Other", no build command.

Search engines are told not to list the site. Remove the `robots` line in `index.html` when it is ready to be public.
