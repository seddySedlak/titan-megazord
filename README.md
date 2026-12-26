# Titan Megazord

Hardware inventory of two cousins, SeddY and TheNemessiS. Every PC part, peripheral and gadget we own, with what it cost.

## Stack

- [Astro](https://astro.build) (static output)
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Self-hosted fonts: Big Shoulders Display, Space Mono
- Deployed on Vercel (not indexed by search engines)

## Run it

Requires Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Add or change an item

1. Put the product photo (webp, white background) into `src/assets/products/<member>/`.
2. Add the item to the right section in `src/content/members/<member>.json`:

```json
{
  "type": "GPU",
  "name": "MSI GeForce RTX 4060 GAMING X 8G",
  "price": 9299,
  "image": "thenemessis/current-pc-02-msi-geforce-rtx-4060-gaming-x-8g.webp",
  "short": "RTX 4060",
  "link": "https://..."
}
```

`short` is only needed for the CPU and GPU of the current PC (shown in the big facts). `link` is optional.

Totals, item counts and the homepage stats are calculated automatically.

## Add a member

Add a new JSON file to `src/content/members/`. The profile page, navbar, menu and footer links are generated from it.

## Structure

```
src/
  assets/fonts/        self-hosted font files
  assets/products/     product photos per member
  components/          navbar, footer, sections, preview, maruš
  content/members/     one json per member
  layouts/Layout.astro head, meta, og, noindex
  lib/data.js          totals, prices, images
  pages/               homepage and [member] profile
  scripts/             theme, menu, parts, scroll, fit, maruš
  styles/global.css    tokens, grain, dialogs
public/
  og/                  share images
  marus/               easter egg clip
```
