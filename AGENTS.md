# AGENTS.md - vpn-connect (website)

## Overview
Public landing page for the VPN Connect apps, plain HTML/CSS/JS with no build step. Served by GitHub Pages from the `main` branch root at <https://fauzi.is-a.dev/vpn-connect/> (mirror: <https://fauziferdiansyah.github.io/vpn-connect/>). Pushing `main` deploys.

- `index.html` is the landing page; `faq.html`, `privacy.html`, `terms.html` are the doc pages (styled as `.doc-card` sections over the globe).
- `assets/site.css` all styles, responsive breakpoints at ~900px (burger nav) and 720px (mobile spacing).
- `assets/site.js` the English/Indonesian dictionary (`data-i18n` keys), theme toggle (dark/light, `localStorage`), language switch.
- `assets/ambient.js` the WebGL 3D encrypted-globe background (fibonacci-dot earth, great-circle tunnel arcs, packet comets, radar pings). Must stay smooth: no per-frame CPU projection loops, ignore small viewport-height jitter (mobile URL bar) on resize, `height: 100lvh`.
- `assets/motion.js` scroll choreography, live mini traffic graph (fixed `Float32Array` ring buffer, resets `lastTick` after >1.5 s gaps — never stores data).
- `assets/wordmark.js` the interactive dot "VPN Connect" footer canvas (Grump-style).
- `assets/aos.js` + `assets/aos.css` vendored AOS scroll-reveal; keep reveals blur-free and transform/opacity-only for scroll performance.
- `assets/changelog-data.js` release history mirrored from each app's in-app changelog.
- `assets/screens/` screenshots shown on the page. Never commit a screenshot showing the owner's real VPN host, credentials, or tunnel IPs; fixtures use `vpn.contoh.id` / `vpn.example.com` / `127.0.0.1`.

## Conventions
- Bilingual: every user-facing string needs a `data-i18n` key in both `en` and `id` dictionaries in `site.js`. English is the default; persistence key `vc-lang-v2`. No em dash characters in UI copy.
- Cache busting: HTML references assets as `file?v=<sha256 first 8>`; after editing a css/js file, regenerate the hash in all 4 HTML files (see `git log` for the sed one-liner).
- Version sync: after any app release, update `index.html` (`softwareVersion` JSON-LD, `.dl-ver` download cards, `foot-status`), the `foot-status` strings in both languages in `site.js`, and prepend an entry per platform in `changelog-data.js`.
- No heavy `backdrop-filter`/`filter: blur` on scrollable cards — it caused scroll lag; card surfaces use `--surface-card` instead.

## Verify
- No build. Check pages in a real browser (Playwright/Chrome): widths 320/360/390/430/695/720/768/1024/1280, both themes, both languages, all 4 pages. Zero console errors, zero horizontal overflow, header never overlaps section titles, mobile card gaps ~28px.
- The sibling app repos (`../vpn-connect-mac`, `../vpn-connect-win`, `../vpn-connect-apps`) each have their own AGENTS.md with build/test/release commands; do not store credentials or real VPN host values anywhere in this repo — it is public.
