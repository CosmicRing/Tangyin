# Tang Tea Overseas Brand Site

Public-facing international brand site for Tang Tea. The site introduces the brand world, signature products, store experience, IP and gifting system, overseas market direction, and partner inquiry path using curated assets from the official site and the 2026 brand manual.

The implementation is a static HTML/CSS/JavaScript site. There is no build step and no backend dependency.

## Preview

Run the local static server:

```powershell
python tools\serve_static.py
```

Open:

- English: `http://127.0.0.1:8088/?lang=en`
- Chinese: `http://127.0.0.1:8088/?lang=zh`
- Arabic: `http://127.0.0.1:8088/?lang=ar`

You can also open `index.html` directly, but the static server is preferred because it sends explicit UTF-8 MIME headers and disables cache while reviewing assets.

## What It Includes

- Public brand narrative for Tang Tea as modern Oriental Court Tea from Luoyang.
- Signature menu framing: agarwood signature tea, fruit tea, milk tea, snacks, gifts, and cultural retail.
- Store experience sections covering storefront, counter ritual, seating, overseas store direction, and opening atmosphere.
- IP and gift section using selected 2026 manual visuals.
- Global city section for overseas market conversation.
- Partner support section written for external audiences, without internal manual pages or unsupported operating claims.
- Brand deck request form that downloads a public deck outline.
- Partner inquiry form and quick Q&A panel.
- English, Chinese, and Arabic language modes, including RTL layout for Arabic.
- Local GSAP and ScrollTrigger animations with reduced-motion fallback.

## Project Structure

```text
index.html                      Static page markup, SEO metadata, and schema data
styles.css                      Responsive brand styling and RTL rules
script.js                       i18n, forms, Q&A, localStorage, and GSAP motion
PRD.md                          Product requirements and acceptance criteria
brand-spec.md                   Brand source notes, tokens, and asset inventory
manual-breakdown.md             2026 manual decomposition and site mapping
assets/brand/                   Curated public-facing brand and site assets
assets/brand/manual-2026/       Selected 2026 manual page renders used on the site
assets/vendor/                  Local GSAP and ScrollTrigger runtime files
tools/serve_static.py           Local review server for the static site
```

The `research/`, `assets/source-site/`, `.codex_deps/`, local logs, and local tunnel binary are intentionally ignored because they are extraction or review artifacts rather than runtime site files.

## Runtime Behavior

The site stores review-only form submissions in the visitor browser:

- `tangTeaLanguage`: selected language.
- `tangTeaLeads`: submitted partner inquiry records.
- `tangTeaDeckEmail`: latest brand deck request email.

For production lead capture, replace the localStorage handlers in `script.js` with a real CRM, email, or form endpoint and add a privacy notice suitable for the target markets.

## Deployment

This repository can be deployed by any static host.

GitHub Pages:

1. Push the repository to GitHub.
2. Open repository settings.
3. Enable Pages from the `main` branch and `/` root folder.

Cloudflare Pages:

- Build command: none
- Output directory: `/`

Vercel / Netlify:

- Framework preset: static or no framework
- Build command: none
- Publish directory: repository root

## QA Checklist

Before publishing, verify:

```powershell
node --check script.js
python tools\serve_static.py
```

Then review:

- `/?lang=en`, `/?lang=zh`, and `/?lang=ar`.
- Desktop width around 1440px.
- Mobile width around 390px.
- Header navigation, mobile menu, language switcher, Q&A panel, deck request, and partner inquiry form.
- No missing images in hero, ritual, store, IP, market map, and momentum sections.
- No horizontal overflow on mobile.
- Arabic page has `dir="rtl"` and does not overlap text.

Current local verification has covered JavaScript syntax, HTTP delivery of core assets, image-load checks, mobile overflow checks, and desktop/mobile visual review of the main sections.

## Content Boundaries

The site should not invent franchise cost, payback period, store revenue, legal approvals, certifications, import readiness, or territory availability. Market-specific statements must be reviewed before paid media, partner pitch decks, or localized production deployment.
