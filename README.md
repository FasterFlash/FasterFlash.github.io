# Tarun Challa · Portfolio

Plain HTML/CSS/JS. No build step. Works from any folder or URL (all paths are relative).

## Where the words live (edit only these)
| What | File |
|---|---|
| Data side text, projects, stats, resume links | `js/content.js` |
| Design side text, images, Instagram links | `js/content-design.js` |
| Secret page quote / heading / paragraphs | `js/content-secret.js` |
| Hero quotes, page title, share text | `index.html` (top `<head>` and `.quote`) |

`**bold**` works in the content files. Save, refresh the browser, done.

## Deploy to GitHub Pages (first time)
Recommended: a repo named exactly `FasterFlash.github.io` -> site lives at `https://fasterflash.github.io/`.

1. On github.com: New repository -> name `FasterFlash.github.io` -> Public -> no README -> Create.
2. In a terminal (PowerShell) on your PC:
```
cd D:\ENIGMA\SEASON7-wandering\portfolio
git init
git add .
git status            # check: NO images/tf, images/kshitij, images/i,me, previews in the list
git commit -m "Portfolio v1"
git branch -M main
git remote add origin https://github.com/FasterFlash/FasterFlash.github.io.git
git push -u origin main
```
3. Repo -> Settings -> Pages -> Source: **Deploy from a branch** -> Branch: **main**, folder **/ (root)** -> Save.
4. Wait 1-2 minutes, open https://fasterflash.github.io/

`.gitignore` keeps raw originals (the 40 MB / 58 MB banners, raw photos of you, previews, backups) on your PC. What ships is about 4 MB.

If you use another repo name (e.g. `portfolio`), the site is at `https://fasterflash.github.io/portfolio/`: it still works, but change the two `https://fasterflash.github.io/...` lines (`og:url`, `og:image`, `twitter:image`) in `index.html` so link previews show the picture.

## Update later
```
cd D:\ENIGMA\SEASON7-wandering\portfolio
git add .
git commit -m "Update text"
git push
```
Pages refreshes in about a minute. Hard-refresh (Ctrl+F5) if you still see the old version.

## Before you share
- Click every external link once (LinkedIn, GitHub repos, Instagram x3, Credly, Coursera, Databricks wallet, Reflex demo). The Reflex demo is on Render's free tier: first open after a while can take ~30-60 s to wake up.
- Share preview image: `images/meta/og.jpg` (1200x630). Favicon: `images/meta/favicon.svg`.

---

# Notes for editing

## Files
- `index.html`: markup for the hero; the ocean is an empty shell filled by JS
- `css/hero.css`: hero palettes, positions, paper look
- `css/secret.css`, `js/secret.js`, `js/content-secret.js`: secret page
- `images/meta/`: favicon, touch icon, share image
- `css/ocean.css`: Data side (strips, cards, depth meter)
- `js/hero.js`: river geometry and name layout. The homepage is static since 15 Dec (no hover, no sliding, no looping animations; quotes and buttons always visible). The old interactive version is in `../portfolio_backup_2026-12-15`.
- `js/content.js`: **ALL Data-side text, numbers and links. Edit words here only.**
- `js/ocean.js`: builds the strips from content.js + navigation
- `resumes/`: the 3 PDFs the Contact strip links to

## Quick edits
- **Any Data-side text**: `js/content.js`. `**bold**` works. Add/remove projects, stats, skills, certs freely.
- **Taxi screenshots**: put a webp in `images/web/` and set `image: "images/web/..."` on the Taxi project.
- **Strip colours by depth**: `.stratum--about { --bg ... }` lines near the top of `ocean.css`.
- **Closed strip height**: `--c` on `.ocean`.
- **Hero quotes / See-work links**: `index.html` (`.quote`, `.cta`). Data CTA points to `#about`.
- **Hero river behaviour**: `CFG` at the top of `hero.js`.

## Data side behaviour
- Order by depth: About 0 m, Projects 10 m, Skills 20 m, Leadership 30 m, Contact 40 m.
- Switch: click a strip; wheel (one notch = one strip, only once the open strip's content has hit its end); Arrow/Page keys; swipe on phones.
- URL follows: `#about`, `#projects`, `#skills`, `#experience`, `#contact` (deep links work).
- Projects: "Details" opens the bullets inside the card; ✕ closes.
- Hero Data "See work" sinks into the About strip.
- Phones: strips stack, the meter is a thin bar on the right edge, long strips scroll inside.
- `prefers-reduced-motion`: no drifting waves, instant switching.

## Rule (don't break)
- Hero: never animate clip-path per frame (caused Chrome flicker). Clip paths are built once per resize; opening a side only translates.

## Preview
- `index.html#projects` (Data strip), `index.html#design-work` (Design section).

## Design side ("studio")
- Files: `css/studio.css`, `js/studio.js`, `js/content-design.js` (**ALL Design text, images, links. Edit words here only.**), `images/web/` (web-sized copies, all < 200 KB; originals in `images/<event>/` are untouched).
- 6 sections = 6 wheel wedges (pride colours): About (red), Selected work (orange), TantraFiesta case study (yellow), Interfaces (green), Leadership (blue), Contact (violet). Hashes `#design-about` ... `#design-contact` (`#design` = About).
- Hero Design "See work" opens About; the wheel spins in. Wheel/trackpad, arrow/Page keys, swipe switch sections (only once the open section's content hits its end) and the wheel turns with it.
- Hover the wheel: it pops out; hover a wedge: tooltip names the section; click goes there. Text index at the top is the fallback nav.
- Phones: the wheel is a fan at the bottom with the active name; swipe or tap a wedge or the index.
- Images click to enlarge (lightbox: ←/→, Esc).
- Only real images are shown (no empty slots). Instagram pills (`insta:` on TantraFiesta + each Leadership role) open in a new tab.
- Wheel: small side widget (`--wheel`, `--pop` in studio.css). Hover it to pop; scroll ON it to turn it and change section; click a wedge to jump.
- Page tint strength: `CFG.tint` in studio.js. Wheel size: `--wheel` / `--tuck` in studio.css.
- Don't push the giant originals (`images/tf/100ft roll on.jpg` 40 MB, `images/kshitij/70ft rollon.jpg` 58 MB) to GitHub; the site only uses `images/web/`.
- Preview shots: `preview_design_*.png`.

## Hero refresh (Dec 14)
- Backup of the site before this change: `../portfolio_backup_2026-12-14/` (opens on its own).
- Design side: paper sun, big paper pencil (slow sway), teal brush stroke with its brush, paper plane. Old cloud/shapes/dots removed.
- Data side: lighthouse on the cliff with a slowly sweeping beam (replaces the houses), two paper cargo ships crossing the water (near one sails left, a far one sails right), column bar chart kept. Bubbles removed.
- River: name chips + tagline unchanged (a paper-boat try was removed at Twin's request).
- Positions/sizes: `.pencil`, `.stroke`, `.lighthouse`, `.ship--near`, `.ship--far` in `hero.css` (portrait overrides at the bottom). Speeds: `--t` on ships, `sweep`/`sway` keyframes.
- Same rule: only transforms animate; clip paths stay fixed.

## About photos (Dec 14)
- Data About: `images/web/me-data.webp` (red tee, from `images/i,me/20261126_211856`). Design About: `images/web/me-design.webp` (green hoodie, from `20261119_214006`). Originals untouched.
- Cut out, colour-boosted, cream sticker edge. Set in `photo: { src, alt, tag }` in js/content.js and js/content-design.js; remove the `photo` line to hide it.
- Paper-cut frame: Data = sea/sun backing card, Design = backing card in the active wheel colour. Phone: photo sits first, above the heading.

## Secret page
- How it opens: see the comment at the top of `js/secret.js` (kept out of this README on purpose). Hash `#secret`; Esc or the small "back" link returns home.
- Edit the words in `js/content-secret.js` (quote, heading, paragraphs).
