# Sandbox Products

One place to open every Sandbox product: the animated Sandbox brand intro (once per visit, click to skip), then a full-screen landing page with shapes you can drag, throw and knock into each other. "See the products" opens the product cards, and each product has its own page with a sidebar: Live and Development links, and documents.

## Add or change a product

Edit `products.js`. Each product has a `slug`, a `line` (short sentence) and `live` addresses (`production`, `development`). A card with `items` (like Calybrate) holds several products.

## Documents

Documents are never stored in this repository as readable files. They are encrypted (AES-256-GCM, key derived from an access code) into `assets/docs/` and listed in `docs-manifest.js`. The encryption script and the code are kept outside the repository. A visitor needs the code to open a document.

## Preview locally

```bash
python -m http.server 5190
```

Then open http://localhost:5190.

## Deploy

Import the repository in Vercel as a static site: framework "Other", no build command.

Search engines are told not to list the site. Remove the `robots` line in `index.html` when it is ready to be public.
