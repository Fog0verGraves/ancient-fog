# Ancient Fog — Prehistoric India Watercolor Atlas

[![CI & Deploy to GitHub Pages](https://github.com/Fog0verGraves/ancient-fog/actions/workflows/ci.yml/badge.svg)](https://github.com/Fog0verGraves/ancient-fog/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6.x-646cff?style=flat-square)

**Live Site:** **[https://fog0vergraves.github.io/ancient-fog/](https://fog0vergraves.github.io/ancient-fog/)**

**Ancient Fog** is a minimalist, cozy naturalist archive and interactive watercolor atlas of **30 dinosaurs discovered across prehistoric India**—spanning Late Triassic red-bed floodplains in Telangana, Jurassic coastal lagoons in Rajasthan and Gujarat, and Late Cretaceous basins across Madhya Pradesh, Maharashtra, and Tamil Nadu.

---

## Visual Plate Preview

| Cartographic India Map | *Rajasaurus narmadensis* | *Barapasaurus tagorei* | *Ceratocaudia antiqua* |
| :---: | :---: | :---: | :---: |
| ![Watercolor Map of India](public/assets/india-map-watercolor.webp) | ![Rajasaurus Plate](public/assets/dinosaurs/01-rajasaurus-narmadensis-thumb.webp) | ![Barapasaurus Plate](public/assets/dinosaurs/02-barapasaurus-tagorei-thumb.webp) | ![Ceratocaudia Plate](public/assets/dinosaurs/20-ceratocaudia-antiqua-thumb.webp) |

---

## Key Features

- **Interactive Watercolor Map of India:** Color-coded pins across 7 Indian regions with pixel-proximity **pin clustering (`2×`–`6×`), `Show All 30 Pins` toggle, expandable basin popovers**, **animated active vs. static historic dig pickaxes**, **edge-aware tooltips**, fossil basin quick-jump chips, and a **Geological Drift Timeline Scrubber (`230 Ma → 66 Ma`)**.
- **Paleontology Sites of India (`Active (5)` & `Historic (6)`):** Multi-row grid and bidirectional **Dig-Site Spotlight** swap featuring real Wikimedia Commons open-license site photos and curated Indian geological outcrops with clickable recovered-species links.
- **Global Explorer Visitor Counter:** Lightweight session-deduplicated counter displaying live site visits in both the hero and footer.
- **Hero Watercolor Mouse Trail:** Smooth cursor/touch image trail across the hero mist with a `Trail: On/Off` toggle and automatic respect for `prefers-reduced-motion` and `Save-Data`.
- **Unified Search, Filters & URL Deep Linking:** Live debounced (`150ms`) search (`/` shortcut), era/diet/taxonomic-group/basin filters, 6 sort modes, and full `URLSearchParams` + `popstate` synchronization (e.g., `?era=cretaceous&q=narmada&plate=01-rajasaurus-narmadensis`).
- **Two-Page Field Journal Modal:** Accessible dialog with `Tab` / `Shift+Tab` focus trapping, focus restoration, mobile touch-swipe navigation, keyboard arrows, bookmarking, and `"Copy Plate Link"`.
- **Offscreen Canvas Card & Passport Exporter:** Generates downloadable **Classic Field Cards (`1400×1740` PNG)** and **Widescreen Wallpapers (`1920×1080` PNG)** with pinned India maps, plus clipboard image copy (`ClipboardItem`).
- **Scale Comparison Drawer:** Compare up to 3 dinosaurs side-by-side against a **1.75 m adult human** and **10.5 m school bus** using normalized `lengthMeters` and `weightKg` metrics.
- **Prehistoric India Field Quiz & Passport Tracker:** Dynamically sampled 5-question quiz + `localStorage` discovery tracker (`Discovered: X / 30`) that mints a downloadable **Naturalist Field Passport Certificate PNG**.
- **Opt-In Ambient Wind Soundscape:** Procedural Web Audio wind texture (`Audio: Off` by default, initialized strictly on user click).

---

## Engineering Highlights

- **96.5% Initial Image Payload Reduction:** Converted `21.74 MB` of raw `.jpg` illustrations into dual-tier `.webp` via `sharp` (`scripts/optimize-images.mjs`):
  - **Thumbnails (`~560px` wide):** `0.65 MB` total across all 30 species (`~22 KB` avg) for `#plateGrid` and hero trail cards.
  - **Full-Resolution (`~1200px` wide):** `3.45 MB` total (`~118 KB` avg), loaded strictly on demand when opening `#plateModal` or rendering a `<canvas>` PNG export.
  - **India Map & Creator Portrait:** `70 KB` and `32 KB` `.webp` respectively.
- **Zero-Thrash Animation Pooling:** Pre-built pooled trail card slots in `src/js/trail.ts` lazily warm only the first 6 thumbnails via `requestIdleCallback` and animate strictly on compositor properties (`transform`, `opacity`) with the Web Animations API.
- **Typed Modular Architecture:** Strict TypeScript interfaces (`Dinosaur`, `EraKey`, `AppState`) split across focused ES modules (`state`, `map`, `archive`, `modal`, `poster`, `trail`, `compare`, `quiz`, `ambient`), bundled statically with Vite.
- **Accessible Card Interaction:** Archive cards use a single primary title trigger stretched with CSS `::after` instead of invalid nested `<button>` elements, keeping `Download Card`, `+ Compare`, and Bookmark controls independently focusable.

---

## Project Architecture

```text
ancient-fog/
├── index.html                  # Semantic layout, Open Graph tags, modal & drawers
├── 404.html                    # Styled GitHub Pages fallback page
├── package.json                # TypeScript, Vite, ESLint, Stylelint, Vitest, Playwright
├── tsconfig.json               # Strict TS compiler configuration
├── vite.config.ts              # Static bundle config (dist/)
├── scripts/
│   └── optimize-images.mjs     # Sharp WebP converter (560px thumbs + 1200px full plates)
├── public/
│   ├── favicon.svg             # Custom parchment/sage dino silhouette icon
│   ├── data/
│   │   ├── dinosaurs.json    # 30 species records + normalized numeric metadata
│   │   └── expeditions.json    # 11 active & historic Indian paleontology sites
│   └── assets/                 # WebP India map, portrait, site photos & 60 dino WebPs
├── src/
│   ├── main.ts                 # App bootstrap, skeleton/error states, popstate sync
│   ├── types.ts                # Dinosaur, PaleontologySite, AppState interfaces
│   ├── style.css               # Parchment theme, responsive grid & mobile menu
│   └── js/
│       ├── state.ts            # Central store, filter/sort engine, URL & localStorage sync
│       ├── map.ts              # Clustering, pickaxe overlays, spotlight swap & timeline
│       ├── sites.ts            # Paleontology sites grid, active/historic filters & chips
│       ├── archive.ts          # Search, multi-filters, sorting & card rendering
│       ├── modal.ts            # Focus-trapped 2-page journal & touch swipe nav
│       ├── poster.ts           # Offscreen <canvas> field card, wallpaper & passport PNGs
│       ├── trail.ts            # Pooled hero cursor trail & idle lazy decoding
│       ├── compare.ts          # Scale comparison tray & proportional bar drawer
│       ├── quiz.ts             # Dynamic 5-question quiz & passport minting
│       ├── ambient.ts          # Opt-in procedural Web Audio wind soundscape
│       └── visitor.ts          # Global explorer visitor counter (Abacus API + fallback)
└── tests/
    ├── unit/                   # Dataset integrity & pure logic Vitest suites
    └── e2e/                    # Playwright desktop (1440×900) & mobile (375×812) tests
```

---

## Local Setup & Verification

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run typecheck, ESLint, Stylelint, and Vitest unit tests
npm test

# Build static production bundle (dist/)
npm run build

# Run Playwright E2E smoke tests
npm run test:e2e
```

---

## Creator & Authorship

Original concept, curation, design direction, and project ownership by **Md Arman Alam (@Fog0verGraves)** (B.Tech CSE, Shri Phanishwar Nath Renu Engineering College · Bihar Engineering University).

- **Live Atlas:** [https://fog0vergraves.github.io/ancient-fog/](https://fog0vergraves.github.io/ancient-fog/)
- **GitHub:** [@Fog0verGraves](https://github.com/Fog0verGraves)
- **YouTube:** [@theFogOverGraves](https://www.youtube.com/@theFogOverGraves)
- **Email:** `mdarmanalam0302@gmail.com`

---

## Copyright & Notice

Copyright &copy; 2026 **Md Arman Alam (@Fog0verGraves)**. All Rights Reserved.

This project, its original concept, dataset curation, watercolor atlas layout, and generated field-card formats were created specifically for **Ancient Fog** by **Md Arman Alam**. Please do not republish, mirror, or redistribute the site or its codebase as your own work without explicit written permission and clear attribution linking back to [github.com/Fog0verGraves/ancient-fog](https://github.com/Fog0verGraves/ancient-fog).
