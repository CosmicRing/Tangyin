# PRD: Tang Tea Overseas Brand Site

## 1. Product Summary

Tang Tea Overseas Brand Site is a static, multilingual public site for introducing Tang Tea to overseas guests and potential city partners. It translates the official website, business requirements, and 2026 brand manual into an external-facing brand experience rather than an internal manual viewer.

The site must make Tang Tea memorable through one clear brand device: modern Oriental Court Tea, led by agarwood-inspired aroma, red-gold visual identity, store ritual, cultural retail, and a recognizable Chinese tea house atmosphere.

## 2. Objectives

- Present Tang Tea as a premium, contemporary Chinese tea brand for global cities.
- Use real approved visual assets from the official site and 2026 brand manual.
- Support international audiences through English, Chinese, and Arabic versions.
- Convert qualified interest into a partner inquiry or brand deck request.
- Keep public claims defensible and avoid unsupported business, financial, legal, or certification statements.
- Make the visual experience distinctive through GSAP-driven motion, strong imagery, and clear scene transitions.

## 3. Audiences

- Overseas customers who want to understand the brand before visiting a store.
- City partners and franchise candidates evaluating the brand fit for their market.
- Internal Tang Tea stakeholders reviewing whether the overseas presentation is public-facing and on brand.
- Deployment and marketing operators who need a static site they can host quickly.

## 4. Source Inputs

- Official website reference: `https://www.cntangyin.com/`
- Brand board PDF asset: `assets/brand/brand-board.png`
- 2026 brand manual render set: `assets/brand/manual-2026/`
- Brand source notes: `brand-spec.md`
- Manual decomposition: `manual-breakdown.md`
- Business requirement themes: overseas independent site, multilingual presentation, market partner inquiry, public brand image.

## 5. Public Content Strategy

The site should show:

- Brand origin and positioning: Luoyang, Tang dynasty inspiration, Oriental Court Tea.
- Sensory hook: agarwood-inspired aroma, original-leaf tea, fresh milk, fruit, and gifting.
- Product system: signature aroma-led tea, fruit tea, milk tea, snacks, gifts, and cultural goods.
- Store system: facade, counter, seating, opening atmosphere, overseas store direction.
- Ritual system: packaging, cups, tea brewing, IP, gift display, and shareable moments.
- Global direction: target city conversation and localized partner review.
- Partner discussion topics: store image, training, menu renewal, opening marketing, supply coordination, market review.

The site should not expose:

- Internal color-card or manual-only presentation pages as customer-facing content.
- Unsupported franchise cost, payback, sales, or store performance promises.
- Unverified certificates, awards, legal approvals, import claims, or territory availability.
- Raw extraction logs, screenshots, source HTML, or research artifacts.

## 6. Information Architecture

1. Header: brand lockup, navigation, language switcher, partner inquiry CTA.
2. Hero: brand scene, headline, public value proposition, sensory proof points.
3. Brand Story: court-tea positioning and brand values.
4. Signature Menu: product categories and purchase logic.
5. Sensory Ritual: GSAP horizontal visual sequence for packaging, cups, brewing, and retail.
6. Store Experience: storefront, interior, overseas render, and opening atmosphere.
7. IP and Gifts: mascot, gift packaging, retail memory system.
8. Global Cities: market direction and city examples.
9. International Partner Support: public support scope.
10. Brand Momentum: opening scenes, online attention, public recognition.
11. Brand Deck Request: email capture and deck outline download.
12. Partner Inquiry: lead form, contact methods, quick Q&A panel.

## 7. Functional Requirements

- The site must run as a static site with `index.html`, `styles.css`, and `script.js`.
- Language mode must support `?lang=en`, `?lang=zh`, and `?lang=ar`.
- Language selection must update visible copy, metadata, active language button, URL parameter, and local preference.
- Arabic mode must set document direction to RTL and preserve readable layout on mobile and desktop.
- Header navigation must work with in-page anchors.
- Mobile navigation must open and close reliably.
- Partner inquiry form must validate required fields and store submissions locally for review.
- Brand deck request must validate email, store the email locally, and download a public deck outline text file.
- Q&A panel must provide public-facing answers for brand, cost, territory, training, and supply topics.
- GSAP motion must initialize only when the runtime is available and must respect `prefers-reduced-motion`.
- All runtime assets must load from local project paths; no CDN dependency is required.

## 8. Visual and Motion Requirements

- Visual system should use Tang Tea red, sand gold, milk white, paper cream, and ink black as defined in `brand-spec.md`.
- Imagery should show the actual brand world: products, stores, packaging, manual renders, IP, and market map.
- UI should avoid generic SaaS cards, decorative gradient blobs, and internal manual proof layouts.
- Motion should support the brand story instead of becoming decoration:
  - Hero entrance sequence.
  - Scroll reveal for content cards.
  - Parallax on selected large imagery.
  - Desktop horizontal ritual sequence.
  - Reduced-motion fallback.
- Layout must avoid text overlap and horizontal overflow at mobile widths.

## 9. Non-Functional Requirements

- No build step.
- Works on modern Chromium, Safari, Firefox, and mobile browsers.
- Core files served with UTF-8 MIME types.
- Images sized responsively with stable aspect ratios.
- No required network access after assets are available locally.
- Basic SEO metadata, Open Graph tags, alternate language links, and JSON-LD schema included.
- Runtime must remain maintainable as plain HTML/CSS/JavaScript.

## 10. Data and Privacy Requirements

Current form behavior is review-only:

- `localStorage.tangTeaLeads` stores partner inquiries in the visitor browser.
- `localStorage.tangTeaDeckEmail` stores the latest deck request email.
- No data is sent to a server.

Production must replace localStorage capture with a real endpoint and add privacy/legal copy for the target deployment markets.

## 11. Acceptance Criteria

- `node --check script.js` passes.
- `index.html`, `styles.css`, `script.js`, and all referenced assets return HTTP 200 from the local server.
- English, Chinese, and Arabic pages render readable text.
- Arabic mode uses RTL layout and does not cause major overlap.
- Desktop and mobile layouts show no horizontal overflow.
- Hero, ritual, store, IP, market, and momentum images display correctly.
- Language switcher, mobile menu, Q&A panel, deck request, and partner inquiry form all work.
- The public page does not include internal color-card layouts or unsupported operating claims.
- Repository excludes research artifacts, logs, local tunnel binaries, and dependency caches.

## 12. Deployment Requirements

Minimum viable deployment is any static host serving the repository root.

Recommended options:

- GitHub Pages from `main` branch and `/` root.
- Cloudflare Pages with no build command and root output.
- Vercel or Netlify static deployment with no framework preset.

Production follow-ups:

- Bind a stable brand domain.
- Add analytics only after privacy review.
- Connect forms to CRM or email workflow.
- Review localized claims for each target market.
- Prepare market-specific deck pages if territories become active.

## 13. Known Risks

- Some source materials are extracted from PDFs and official-site captures; public use scope should be confirmed by the brand owner.
- Awards, reviews, and platform screenshots may require approval before external advertising.
- Import, supply, certification, and legal readiness varies by market.
- Cloudflare quick tunnels are review links only and should not be treated as production deployment.
