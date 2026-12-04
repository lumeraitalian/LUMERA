# LUMERA® — Project Memory

## Identity
- Brand: **LUMERA®** · Descriptor: **AESTHETIC SOLUTIONS**
- Luxury corporate brand profile + digital product portfolio. **NOT e-commerce**: no cart, checkout, buy buttons, sale badges, fake descriptions or invented brand claims. Each product shows ONLY the name and USD price taken from its filename (owner-approved).
- Direction: Italian luxury editorial + Apple-like minimalism. Minimal, cinematic, elegant, precise, premium.
- Never modify the supplied logo (`img/logo.png`) or product packaging/images. Never invent brand assets.

## Languages — STRICT
- **English (default) and Italian ONLY.** No Arabic, French, Spanish, German or any other language, no auto-translation.
- All text lives in `locales/en.json` and `locales/it.json` (same keys in both). No hardcoded UI text in HTML/JS, including aria-labels, viewer controls, loading/error messages, `<title>` and meta description.
- Switcher: minimal `EN | IT` text selector in the header, active state clear, keyboard accessible, no flags.
- Switching updates `<html lang>`, title, meta description, preserves scroll position. Preference stored in `localStorage` (try/catch); default `en`.
- Never translate: LUMERA®, AESTHETIC SOLUTIONS, emails, phone numbers, addresses, brand names.
- Italian must be natural, refined copy — not machine-sounding.

## Stack
HTML5 + CSS3 + vanilla JS. GitHub Pages + GitHub Actions. No React/Next/PHP/backends. GSAP/Lucide/Google Fonts only if they add real value. Fonts: Cormorant Garamond (headings), Manrope (body). No Arabic font needed.

## Structure
```
index.html  style.css  script.js  .nojekyll
img/logo.png  img/meso-serum/  img/peeling/
data/products.json   (generated; do not hand-edit)
locales/en.json  locales/it.json
scripts/generate-products.mjs
assets/fonts  assets/icons
.github/workflows/deploy.yml
```

## Product discovery
- Owner drops `.jpg`/`.jpeg` into `img/meso-serum/` or `img/peeling/` and pushes.
- The workflow runs `scripts/generate-products.mjs` → `data/products.json` (natural filename sort, category preserved), then deploys.
- **Filename convention:** `LUMERA <Product Name> - <Price USD>.jpg` (e.g. `LUMERA Hyaluronic Acid 1% - 74.40.jpg`). Name and price are parsed from the filename into `products.json` (`brand`, `name`, `price`, `currency`). Split on the last ` - ` (space-dash-space). Prices are USD in both languages (`$74.40`); product names are never translated. If no price is parsed, show the name only.
- Avoid these characters in filenames: `/ \ : * ? " < > |`. Use plain `LUMERA` (the ® is added by the site when rendering).
- No manual registration, no HTML/JS edits. No empty slots, no broken images, no empty gallery for empty categories.
- Use **relative paths** (no leading `/`) so repo subpaths work. No localhost references.

## Responsive (top priority)
320px → 10,000px+. Fluid/intrinsic: Grid, Flexbox, clamp(), min(), max(), minmax(), auto-fit/fill, container queries, aspect-ratio, dvh/svh. Cap reading widths on huge screens. No horizontal overflow, no cropping, no distortion. Safe areas, 200%/400% zoom, `prefers-reduced-motion`.

## Animation
Staggered, sequential bottle reveals (showroom feel), subtle movement, smooth lightbox. Natural, expensive, restrained. Performance first (transform/opacity).

## Viewer
Close button, Esc, click outside, swipe on mobile, focus trap, smooth transitions.

## Footer (exact content, preserve)
Address: Regus - Milan, Galleria Vittorio Emanuele, Via Giuseppe Mengoni, 4, 20121 Milano MI, Italy
Hours: Monday to Friday: 09:00 to 18:00 (GMT+1)
Email: contact@e-fillers.com · Phone: (+39) 02 3659 5377 / (+39) 02 E - FILLERS
WhatsApp: (+39) 347 123 4567 · WeChat: (+39) 347 123 4567
Use mailto:, tel:, and wa.me links.

## Workflow phases
1 Env setup → 2 Foundation (done) → 3 Asset collection → 4 Visual direction (await approval) → 5 Implementation → 6 Playwright testing (13 widths, both languages) → 7 Deployment (await approval before push/settings).

## Rules
No pushing or repo-settings changes without approval. Never claim a tool is installed unless verified. Keep this file updated.

## Design system (Phase 5, built)
- Tokens: paper #F5F6F8, ink #101318, graphite #15171B, tile #1C1F24, brand blue #004EAE (sampled from logo), sky #8DB4F2 (accent on dark). Type: Cormorant Garamond (display) + Manrope (body).
- Logo is a square transparent PNG with padding; the header crops it with CSS only (file untouched).
- Product photos share one grey studio backdrop with the plinth at the same height, so tiles sit edge-to-edge (2–6px gap) and read as one continuous shelf. Keep that gap tiny.
- Hero = one orchestrated reveal; tiles stagger in per intersection batch. Sections for empty categories are not rendered.
