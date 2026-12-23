# Shibukawa Lab — v0.3 QA report

- 2026-12-23
- Static browser-preview files: 14 content pages (7 en + 7 ja), plus root redirect.
- Checked: image and local link targets on all preview pages: **0 missing**.
- Checked: Research area repeat affiliation removed; Opportunities has 3 sections; culture has 3 expanded principles; no telephone numbers in preview.
- Rendered via Chromium using self-contained HTML/CSS and inline SVG at 1440px and 390px widths; tested samples reported no horizontal overflow.
- Preview `preview/` is intended for direct viewing. It is not an output of an Astro build.
- **Astro production build not yet verified** because the npm registry was inaccessible in the current execution environment. After Node.js installation, run `npm install` and `npm run build`.
- Before public release: verify member names/permissions, research publications details, news publication dates, and finalize image rights.
