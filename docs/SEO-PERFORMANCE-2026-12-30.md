# SEO / Performance / OG assets — 2026-12-30

Scope of this pass: `astro.config.mjs`, `public/robots.txt`,
`public/assets/og-2026-12-30/*` (new), this doc. No pages/layout/CSS/content edited,
no build/deploy run (coordinator builds), no existing image deleted or replaced.

## 1. OG images created (1200×630, no baked-in text)

Derived by centre-crop/resize (Pillow, JPEG q85 progressive) from existing project
images only. Every file verified 1200×630 and eyeballed on a contact sheet.
Bundle OG contains **no strawberry** (football + clean white jersey + volleyball +
basketball + tennis); football jersey is **clean white — no name, no number**.

| File (`public/assets/og-2026-12-30/`) | JPG bytes | SVG twin bytes | Source image |
|---|---:|---:|---|
| og-home.jpg | 173,916 | 232,048 | site-ai-2026-12-30/hero-brand.webp (1920×1200) |
| og-shop.jpg | 197,631 | 263,668 | brand-2026-12-30/inspiration-flatlay.jpg |
| og-blog.jpg | 145,354 | 193,968 | brand-2026-12-30/blog-hands-editorial.jpg |
| og-crochet-baseball-keychain.jpg | 127,366 | 169,984 | site-ai-2026-12-30/baseball-studio.webp |
| og-crochet-basketball-keychain.jpg | 106,988 | 142,812 | site-ai-2026-12-30/basketball-studio.webp |
| og-crochet-book-kindle-sleeve.jpg | 160,062 | 213,576 | site-ai-2026-12-30/book-sleeve-studio.webp |
| og-crochet-flower-coaster-basket.jpg | 193,600 | 258,296 | site-ai-2026-12-30/flower-coaster-basket-studio.webp |
| og-crochet-hanging-wall-basket.jpg | 178,745 | 238,488 | site-ai-2026-12-30/hanging-wall-basket-studio.webp |
| og-crochet-mini-backpack-pouch.jpg | 177,532 | 236,872 | site-ai-2026-12-30/mini-backpack-studio.webp |
| og-crochet-strawberry-bag-charm.jpg | 104,996 | 140,156 | site-ai-2026-12-30/strawberry-studio.webp |
| og-crochet-tennis-ball-keychain.jpg | 103,730 | 138,468 | site-ai-2026-12-30/tennis-studio.webp |
| og-crochet-volleyball-keychain.jpg | 97,539 | 130,212 | site-ai-2026-12-30/volleyball-studio.webp |
| og-football-crochet-keychains.jpg | 120,641 | 161,016 | site-ai-2026-12-30/football-studio.webp |
| og-sports-crochet-bundle.jpg | 189,816 | 253,248 | site-ai-2026-12-30/sports-bundle-studio.webp |

All 14 JPGs are 95–198 KB (< 300 KB target). Each also has an `og-*.svg` twin:
same 1200×630 JPEG embedded as a base64 data URI in an SVG wrapper (the existing
site-image method), so it is UTF-8 text and pushable via the snapshot connector.

### Which format to reference in meta tags — IMPORTANT

**Reference the `.jpg`, not the `.svg`.** Facebook, Pinterest, X/Twitter, LinkedIn
and WhatsApp do **not** render SVG `og:image`s — including SVG wrappers with an
embedded raster; they require JPG/PNG (WebP support is inconsistent). An SVG
og:image produces a blank/no-image share card. The current live site points
og:image at `…/assets/site-2026-12-30/hero-brand.svg` (and product studio SVGs),
so shares today almost certainly show no image.

Deploy reality check (HEAD, 2026-12-30):
- `…/assets/basketball-hero.jpg` → **200 image/jpeg** — binary JPGs already in the
  repo do serve from GitHub Pages.
- `…/assets/site-ai-2026-12-30/volleyball-studio.webp` → 404 (originals never deployed).
- `…/assets/og-2026-12-30/og-home.jpg` → 404 (not deployed yet, expected).

So the coordinator must get the 14 JPG binaries into the repo once (any binary-capable
route); after that they serve like the existing product JPGs. If only the text snapshot
route is available, the SVG twins can be pushed but **will not fix share cards** —
treat that as a stopgap for in-page `<img>` use only, and keep the meta tags on `.jpg`
so cards light up the moment the binaries land.

### Recommended meta wiring (coordinator, in Base/pages — not done here)

- `Base.astro` default `ogImage` → `/assets/og-2026-12-30/og-home.jpg`
- Home → `og-home.jpg`; Shop index → `og-shop.jpg` (currently strawberry-studio.svg);
  Blog index/posts → `og-blog.jpg` (or per-post product OG).
- Product page: `ogImage = /assets/og-2026-12-30/og-<slug>.jpg` (slug = content filename).
- Add alongside og:image: `og:image:width=1200`, `og:image:height=630`,
  `og:image:type=image/jpeg`, `og:image:alt`, `og:url` (canonical), and
  `twitter:image` (currently missing — X falls back to og:image, but explicit is safer).

## 2. astro.config.mjs changes

Kept: `site=https://mohamedelhajri24-cmyk.github.io`, `base=/digitalecrochet-site`
(env-overridable for a custom domain), sitemap integration, Tailwind Vite plugin.
Added, no new dependencies:

- `trailingSlash: 'always'` — matches GitHub Pages directory URLs + sitemap/canonicals.
- `compressHTML: true` (explicit).
- `prefetch: {prefetchAll:false, defaultStrategy:'hover'}` — faster shop→product nav.
- Sitemap `filter` excludes `/admin/`.
- `build.inlineStylesheets: 'never'` — one shared cacheable CSS file (33 KB) instead
  of inlining into every page.

Not configured: Astro image optimization. `sharp` exists in `node_modules` only
transitively (not in `package.json`), and everything under `public/` bypasses
`astro:assets` anyway. If the coordinator later moves images to `src/assets` and adds
`sharp` as a real (free) dependency, responsive `srcset` becomes available — that is
the single biggest perf lever left (see §4).

## 3. robots.txt

Already had the correct absolute sitemap URL; kept it and added `Disallow: /admin/`:

```
User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://mohamedelhajri24-cmyk.github.io/digitalecrochet-site/sitemap-index.xml
```

## 4. Performance audit (current local `dist/`, pre-this-pass build)

`dist/` = 27,208 KB; `public/` = 31,268 KB (assets 27,528 KB + images 3,724 KB).
One CSS file: `dist/_astro/Base.*.css` = 33,686 B. No JS bundles (inline reveal script only).

Page weight = HTML + CSS + unique referenced images (uncompressed, no cache):

| Page | HTML | Images | Image KB | Total KB |
|---|---:|---:|---:|---:|
| `/` home | 43,822 | 22 | 3,703 | **3,779** |
| `/shop/` | 26,562 | 13 | 1,865 | 1,924 |
| `/shop/crochet-volleyball-keychain/` | 34,109 | 17 | 2,334 | 2,400 |
| `/shop/sports-crochet-bundle/` | 34,376 | 17 | 2,419 | 2,486 |
| `/blog/` | 12,027 | 3 | 171 | 216 |
| `/faq/` | 10,362 | 2 | 2 | 45 |

Heaviest assets in `public/` (most are **not referenced by dist pages** — dead weight
that still gets copied to dist and pushed): `images/homepage/hero-editorial.webp`
976 KB, `brand-2026-12-30/media-generation-…5b82….webp` 965 KB,
`site-ai-2026-12-30/sports-bundle-studio.webp` 940 KB, `hero-brand.webp` 907 KB,
`hanging-wall-basket-studio.webp` 820 KB, `flower-coaster-basket-studio.webp` 758 KB,
`book-sleeve-studio.webp` 722 KB, `mini-backpack-studio.webp` 678 KB,
`images/categories/sports-charms.webp` 630 KB, `baseball-studio.webp` 590 KB.
The whole `site-ai-2026-12-30/` folder is 10,277 KB of originals that 404 live and
are only used as sources for the SVG wrappers — consider excluding originals from
`public/` (move to a non-public source folder) at deploy time. Nothing deleted here.

What pages actually load: SVG wrappers of 130–331 KB each (base64 inflates the JPEG
by ~33%). Home loads 22 of them = 3.7 MB of images. `site-2026-12-30/` = 5,910 KB total.

Image-tag audit across dist: 334 `<img>`, 267 `loading="lazy"`, 14 eager,
327 with `width=`, 34 `fetchpriority`, **0 preload links**.

### Concrete recommendations for the coordinator

1. **Preload the LCP hero** on home and each product page:
   `<link rel="preload" as="image" href="…hero…">` (Base.astro prop), hero img
   `fetchpriority="high" loading="eager"`, everything below the fold lazy (already mostly done).
2. **Shrink the wrappers**: re-encode wrapper JPEGs at display size (cards render
   ~400–600 px wide; wrappers embed 1280 px). A 800 px-wide q78 embed cuts each
   wrapper roughly in half; home image weight 3.7 MB → ~1.8 MB. Or, better, serve the
   real JPG/WebP binaries (no +33% base64) once a binary deploy route exists.
3. **Dimensions everywhere**: 7 of 334 imgs lack `width=`; give every img
   width+height (or aspect-ratio class) to kill CLS, especially gallery thumbs.
4. **Fonts**: two families × several weights from Google Fonts CSS; add
   `font-display: swap` (already in the css2 URL via `display=swap` — verify) and
   consider self-hosting/subsetting Fraunces+Inter later; preconnect already present.
5. **Don't ship originals**: exclude `site-ai-2026-12-30/*.webp`, `public/images/**`
   leftovers and brand `media-generation-*.webp/json` from the deployed snapshot
   (they are 404/unreferenced live) — saves ~14 MB of repo/dist churn.
6. Product pages load 17 images (gallery + related); lazy-load related-products
   images (check they aren't eager) and cap gallery embeds at ~1000 px wide.

## 5. Live link checks (2026-12-30, HEAD unless noted)

All 200 `text/html`: `/`, `/shop/`, `/shop/sports-crochet-bundle/`,
`/shop/crochet-volleyball-keychain/`, `/blog/`, `/faq/`, `/about/`, `/contact/`,
`/privacy-policy/`, `/refund-policy/`, `/terms/`, `/cookie-policy/`,
`/digital-product-policy/`. Also 200: `/robots.txt` (text/plain),
`/sitemap-index.xml` (application/xml; lists 38 URLs incl. all 11 products,
no /admin/), `/assets/site-2026-12-30/hero-brand.svg` (image/svg+xml),
`/assets/basketball-hero.jpg` (image/jpeg).

Gumroad (GET, no purchase; first price on page): qnyfpw $5.99, hiarjp $5.99,
yoivhl $5.99, dveey $5.99, nzwnnk $5.99, fjcvtf $5.99, vcktop (bundle) $9.99 —
all match product frontmatter prices. FIRST5 20% code is advertised in the site
banner until 2027-01-01 (not re-verified at checkout; no purchase made).
