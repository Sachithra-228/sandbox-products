# Sandbox Products

One place to open every Sandbox product: the animated Sandbox brand intro (once per visit, click to skip), then a landing page with a card for each product.

## Add or change a product

Edit `products.js`. Put the address in `url` and a short sentence in `line`. A card with an empty `url` shows "Link coming soon" and cannot be clicked.

## Preview locally

```bash
python -m http.server 5190
```

Then open http://localhost:5190.

## Deploy

Import the repository in Vercel as a static site: framework "Other", no build command.

Search engines are told not to list the site. Remove the `robots` line in `index.html` when it is ready to be public.
