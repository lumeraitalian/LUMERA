# LUMERA® — Aesthetic Solutions

Static luxury brand portfolio (EN / IT) hosted on GitHub Pages.

## Adding products
Put `.jpg` / `.jpeg` files in `img/meso-serum/` or `img/peeling/` named like `LUMERA Product Name - 45.jpg` (name, then ` - `, then the price in USD), commit and push. The workflow regenerates `data/products.json` and redeploys.

## GitHub Pages setup (one time)
1. Create the repo and push this folder to `main`.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Repo → **Settings → Actions → General → Workflow permissions**: allow read access (the workflow requests `pages: write` itself).
4. Push to `main`; watch the **Actions** tab. Failures appear there and by email.

## Local manifest
`npm run products` regenerates `data/products.json`.
