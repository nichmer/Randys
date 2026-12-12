# Randy's: Handyman, Remodeling, Heating & Air

Astro + Tailwind CSS 4 static site, deployable to Netlify.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Where things live
- `src/data/site.ts`: **all content**: business details, nav, the 42 services (grouped into 7 trades), process, FAQs, and section show/hide switches.
- `src/components/`: one component per section. `HouseDrawing.astro` is the line-art house used in the hero and in the services explorer.
- `src/styles/global.css`: design tokens (5 colours, 2 fonts), type scale, components, motion.
- `src/scripts/site.ts`: entrance + scroll reveals, header, mobile menu, scroll-spy, count-up, services explorer.
- `src/data/logo-paths.ts`: logo outlines generated from the Organetto font (the apostrophe is hand-drawn).

## Brand system
| Role | Name | Hex |
|---|---|---|
| Near-black background | Soot | `#0f0d0c` |
| Light background / text on dark | Bone | `#ebe4d8` |
| Deep brand colour | Oxblood | `#3a1b17` |
| Accent / tint | Brass | `#c6a26a` |
| Text on light | Umber | `#1f1a17` |

Type: **Organetto Semi Expanded Bold** for headings, nav, buttons and labels; **Archivo** (variable, self-hosted) for body copy.

## Before launch: required
1. **Font licence.** `public/fonts/organetto-semiexp-bold.woff2` was converted from the *Fontspring DEMO* file. The demo is not licensed for websites, and it is missing real glyphs: the digit 4, apostrophe, &, hyphen, slash, brackets and most other punctuation are "DEMO" watermark shapes. Until the licence is bought, the `@font-face` `unicode-range` routes those characters to Archivo.
   - Buy the Organetto webfont licence (Latinotype, via Fontspring), replace the woff2, and **delete both `unicode-range` lines** in `global.css`.
   - Optionally regenerate the logo and OG paths from the licensed font.
2. **Domain:** set `site` in `astro.config.mjs`, `business.url` in `site.ts`, and the Sitemap line in `public/robots.txt`.
3. **Netlify Forms:** after the first deploy, enable form detection and set up email notifications for the "Visit Request" form. On the live site, the form shows success only when Netlify accepts the submission.

## Client to confirm (placeholders are shown in [brackets] on the site)
- Business name (currently "Randy's"), phone, email, service area, hours
- License number(s) and insurance (footer, About, FAQ)
- Years in the trade and a short bio (About)
- Portrait photo of Randy (About), plus real project photos and reviews. The `work` and `reviews` switches in `site.ts` are off until those exist.
- FAQ answers: minimum job / trip charge, service area, licensing, how estimates work
- Process copy (walkthrough, "clear plan and price" before work starts): make sure this matches how Randy actually works
- Wording of service names in the full list (tidied from his listing: e.g. "Thermostats", "High-Efficiency Furnaces")
