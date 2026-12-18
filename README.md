# Álquimia — Website 5.0 (no payment edition)

The Álquimia website with the current brand kit (Solar Gold, Lapis Blue, Midnight, Papyrus and the vector logo), without any payment gateway, signup form or server code.

Membership plans are still described with their prices. Every join button opens WhatsApp with a message for the Álquimia team, who arrange the membership personally.

The edition with the Stripe / InfinitePay checkout lives on the `redesign-brand-kit` branch.

## Build and deploy

No dependencies are needed.

```sh
npm run build
```

The build writes a static site to `public/`. Upload its contents to any static host (Cloudflare Pages/Workers static assets, Netlify, GitHub Pages). `wrangler.json` serves `public/` as static assets with no Worker script.

## Files

- `index.html`, `method.html`, `about.html`: pages.
- `style.css`, `version4.css`, `pages.css`, `membership.css`, `cta.css`: layout and components.
- `brand.css`: brand kit tokens, loaded last. `brand.js`: once-only entrance animations.
- `script.js`, `pages.js`: navigation, tabs and the mobile membership shortcut.
- `assets/`: logos (`alquimia-horizontal.svg`, `alquimia-stacked.svg`, `favicon.svg`), social image and photography.

See `DESIGN.md` for tokens and interaction rules.
