# Tang Tea Overseas Site Brand Spec

## Source Inputs
- Brand board PDF: `assets/brand/brand-board.png`
- Official website reference: https://www.cntangyin.com/
- Official website pages used for content structure: home, about, products, join, shop, contact
- Business requirements document: `唐饮海外独立站要求与建议.docx`
- 2026 brand manual: `唐饮品牌手册中英2026.pdf`
- Manual extraction note: the 2026 PDF is image-based. Text extraction returned empty pages, so the page system was decomposed visually from rendered page previews.

## Brand Position
Tang Tea / 唐饮 is positioned as an overseas franchise-ready modern Chinese cultural tea brand from Luoyang, built around "Oriental Court Tea", Tang dynasty court tea culture and the 2026 manual's focus on agarwood.

Manual positioning:
- Brand position: focus on agarwood, New Chinese Oriental Court Tea.
- Brand mission: make court-quality drinks part of everyday life.
- Brand foundation: court craft, premium agarwood, high-mountain tea, fresh milk and quality fruit.
- Brand keywords: elegant, noble, light wellness, Eastern.

## Visual System
- Primary red: `#C81432` / Eastern Red
- Sand gold: `#C29B74`
- Milk white: `#FEECD6`
- Ink black: `#1D120F`
- Secondary cream: `#FFF7EA`
- Typography direction: high-contrast editorial serif display, restrained sans body copy.
- Motifs: Tang dynasty architecture, Dunhuang-style floral patterns, court tea, red campaign imagery, store-space photography.
- Radius: restrained 6-8px for product/store cards; larger only for form controls and badge chips.
- Motion: short fade/slide transitions; no generic neon or purple gradients.

## Local Brand Assets
- Logo: `assets/brand/logo.svg`
- Hero red campaign: `assets/brand/hero-red.jpg`
- Hero court architecture: `assets/brand/hero-court.jpg`
- Brand architecture: `assets/brand/brand-court.jpg`
- Brand pattern: `assets/brand/brand-pattern.jpg`
- World market map: `assets/brand/world-map.jpg`
- 2026 manual web assets: `assets/brand/manual-2026/`
  - `001-cover-court-tea.jpg`
  - `007-brand-position-mission.jpg`
  - `010-brand-history.jpg`
  - `013-brand-advantage.jpg`
  - `016-product-matrix.jpg`
  - `032-brand-design-board.jpg`
  - `035-visual-pattern-system.jpg`
  - `036-packaging-red.jpg`
  - `038-packaging-cups.jpg`
  - `044-store-display-overview.jpg`
  - `056-overseas-store-render.jpg`
  - `061-experience-tea-brewing.jpg`
  - `065-store-opening-proof.jpg`
  - `075-online-promotion.jpg`
  - `084-brand-ip-model.jpg`
  - `088-ip-creative-display.jpg`
  - `094-joining-process.jpg`
  - `095-joining-advantages.jpg`
  - `096-joining-empower.jpg`
  - `097-brand-honor.jpg`
- Products:
  - `assets/brand/product-brown-sugar.jpg`
  - `assets/brand/product-fruit.jpg`
  - `assets/brand/product-mountain.jpg`
  - `assets/brand/product-tea-cookie.jpg`
- Stores:
  - `assets/brand/store-counter.jpg`
  - `assets/brand/store-lounge.jpg`
  - `assets/brand/store-front.jpg`
- Franchise support icons/cards from official site:
  - `assets/brand/support-output.png`
  - `assets/brand/support-team.png`
  - `assets/brand/support-training.png`
  - `assets/brand/support-product.png`
  - `assets/brand/support-brand.png`
  - `assets/brand/support-evaluation.png`

## Public Site Content Reflected
- Public-first brand story instead of internal manual breakdown.
- Hero narrative built around Oriental Court Tea, Luoyang, Tang dynasty inspiration and agarwood-inspired aroma.
- Signature menu section for agarwood tea, fruit tea, milk tea, snacks and gifts.
- GSAP-powered sensory ritual section using packaging, cups, tea brewing and IP retail imagery.
- Store experience section using storefront, counter, overseas render and opening atmosphere imagery.
- IP and gift section for mascot display, gift boxes, tea sets and cultural retail.
- Global city section with example markets from the requirement document.
- Partner inquiry section with public-facing support topics: store image, training, menu renewal, opening marketing, supply coordination and market review.
- Brand momentum section uses opening scenes, online attention and recognition material without inventing financial or legal claims.
- Low-friction forms: name, WhatsApp/phone, email, target city, budget and notes.
- Chat-style quick questions for brand introduction, partnership cost, territory, training and supply coordination.
- Structured data included in `index.html`.

## Motion System
- Local GSAP runtime: `assets/vendor/gsap.min.js`
- Local ScrollTrigger runtime: `assets/vendor/ScrollTrigger.min.js`
- Entrance timeline for hero content and hero image.
- ScrollTrigger batch reveal for content cards.
- Light parallax for hero and selected imagery.
- Desktop-only pinned horizontal ritual section.
- `prefers-reduced-motion` disables the animation layer.
