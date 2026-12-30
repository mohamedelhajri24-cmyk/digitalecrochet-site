# DigitalCrochet — Brand Guidelines

The single source of truth for how **DigitalCrochet** looks and sounds.
Spelling is always **DigitalCrochet** (one word, capital D, capital C) —
never "Digital Crochet", "Digitalcrochet", or "digitalecrochet" in customer-facing copy.
(Existing account handles/URLs that already use another spelling are legacy identifiers, not the brand name.)

**RED is the primary brand colour and is preserved.** The older burgundy / wine /
gold / forest palette in `docs/DESIGN-SYSTEM.md` is superseded; those names survive
in CSS only as legacy aliases remapped onto the red identity. Do not design new
work in burgundy, gold, or forest.

---

## 1. Logo

Files (hand-written SVG, no external fonts, no raster dependency):

| File | Use |
|---|---|
| `public/assets/brand/logo-horizontal.svg` | Header, footer, documents, anywhere the full name should read |
| `public/assets/brand/logo-icon.svg` | Avatars, app/social icons, small placements, watermarks |

The mark is a **red yarn ball** (`#d90429`) with cream wound-yarn/stitch arcs,
deep-red shading arcs, two small cream stitch crosses, and a loose trailing
thread. The wordmark sets **Digital** in ink and **Crochet** in brand red,
with the descriptor `BEGINNER CROCHET PATTERNS` in letterspaced brown sans.

### Rules

- **Clear space:** keep empty space around the logo equal to at least the
  height of the yarn ball's radius on all sides. Nothing enters that zone.
- **Minimum size:** horizontal ≥ 140 px wide on screen (descriptor stays
  legible); icon ≥ 24 px. Below that, use the icon alone.
- **Backgrounds:** ivory `#fffaf1`, cream `#f7ead9`, or white are preferred.
  On deep red `#a60320` or ink `#38220f`, use the icon only (the red ball and
  cream stitches still read); do not place the ink wordmark on a dark ground.
  Never place the logo on a busy photograph or on bright red `#ff1e2d`.
- **Don't** recolour the ball, stretch/squash, rotate, add shadows/outlines/
  gradients, swap the wordmark font for a novelty script, or separate the
  descriptor from the horizontal lockup and reuse it as a headline.
- The SVG text uses generic stacks (`Playfair Display, Georgia, serif` /
  `Manrope, system-ui, sans-serif`) so it renders anywhere without webfonts.
  If the logo is ever sent to print or a third party, outline the text first.

### Favicon

`public/favicon.svg` currently is a cream serif "D" on a red (`#e8112d`) disc.
It is valid and legible at small sizes, so it is **kept as-is for now**. It is
generic, though: when it is next revised, replace it with the yarn-ball icon
(red ball, cream stitches) so the browser tab matches the logo — do not
introduce a different symbol or colour.

---

## 2. Colour palette

Warm, handmade, editorial: red leads, cream/ivory carry the page, brown and
ink ground the text. One product may have its own accent colours inside its
photos/PDF, but the brand frame around it always uses this palette.

| Token | Hex | Role |
|---|---|---|
| Brand red (primary) | `#d90429` | Primary buttons, "Crochet" in logo, key accents, active states |
| Deep red | `#a60320` | Secondary buttons, headings on cream, hover/pressed, footer bands |
| Bright red | `#ff1e2d` | Decoration, focus rings, large graphic accents **only** — never behind small text |
| Ivory | `#fffaf1` | Page background |
| Cream | `#f7ead9` | Section bands, card fills, text on ink/deep red |
| Sand | `#efe0cb` | Borders, dividers, subtle fills |
| Brown | `#8a5a3b` | Secondary text, captions, descriptor, icon strokes |
| Light brown | `#c39a72` | Decorative lines/ornaments only — too light for text |
| Ink | `#38220f` | Body text, "Digital" in logo, dark surfaces |

### Contrast (WCAG, measured)

| Foreground on background | Ratio | Verdict |
|---|---|---|
| White on brand red `#d90429` | 5.25 : 1 | ✅ AA normal text |
| White on deep red `#a60320` | 7.91 : 1 | ✅ AAA normal text |
| White on bright red `#ff1e2d` | 3.84 : 1 | ❌ large text / graphics only |
| Ink `#38220f` on ivory `#fffaf1` | 14.39 : 1 | ✅ AAA |
| Ink on cream `#f7ead9` | 12.63 : 1 | ✅ AAA |
| Deep red on ivory | 7.61 : 1 | ✅ AAA (headings, links) |
| Brand red on ivory | 5.05 : 1 | ✅ AA (headings, large/bold text) |
| Brown `#8a5a3b` on ivory | 5.60 : 1 | ✅ AA (captions, secondary text) |
| Cream on ink | 12.63 : 1 | ✅ AAA (dark bands/footer) |
| Light brown `#c39a72` on ivory | 2.47 : 1 | ❌ decoration only, never text |

Rules: text-bearing red surfaces use `#d90429` or `#a60320`, never `#ff1e2d`.
Body text is ink on ivory/cream. Links are deep red (underline or weight
change on hover, not colour alone).

---

## 3. Typography

Glass/red modern system (2026-12-30 correction — replaces Fraunces/Inter):

- **Display / headings: Playfair Display** (fallback Georgia, serif).
  Elegant high-contrast serif for H1–H3, product names and prices.
- **Body / UI: Manrope** (fallback system-ui, sans-serif).
  Clean geometric sans; body 16–18 px, UI/buttons weight 600–800.
- **Eyebrows/labels:** Manrope, 11–13 px, weight 700, uppercase, letterspaced.
- Landing pages are image-led: gallery first, biggest title, subtitle,
  then very short text (about 80% less visible copy). Product cards carry
  only image, tiny category, title, price and one filled red button.
- Header: red FIRST5 promo strip on top, then a translucent glass header
  (backdrop blur, no cream/white band). Hamburger top-right opens a glass
  side drawer. Product images display whole (`object-fit: contain` on a
  brand-tinted backdrop), never cropped in half, no text over images.

---

## 4. Buttons

**Filled buttons only. No outline-only (ghost) buttons anywhere** — every
action sits on a solid red-family fill with white text, so the next step is
never ambiguous. (The legacy CSS class name `.btn-outline` is already a
filled deep-red button; keep the fill if the class is renamed.)

| Style | Fill | Text | Use |
|---|---|---|---|
| Primary | Brand red `#d90429` → hover deep red `#a60320` | White | The one main action per view: Buy, Get the pattern, Subscribe |
| Secondary | Deep red `#a60320` → hover `#7f0218` | White | Supporting actions beside a primary: View details, Read the guide |
| Dark (sparingly) | Ink `#38220f` → hover deep red | Cream/white | On cream bands where red is already dominant |

- Shape: pill (full radius), compact padding, 13 px / weight 600 label,
  small icon allowed (12 px) with a gap; min height ~36 px, touch target
  padded to ≥ 44 px on mobile where the button is the main action.
- One primary per view/section. Hover lifts slightly; focus-visible gets a
  3 px bright-red outline offset by 2 px (bright red is allowed here — it is
  a graphic indicator, not text). Respect `prefers-reduced-motion`.
- Button copy is a verb + object ("Get the pattern", "See all patterns"),
  never "Click here". Price/discount, when shown on the button, must be exact.

---

## 5. Cards & layout

- Cards: ivory/white surface on cream, or cream surface on ivory; 1 px sand
  `#efe0cb` border, radius 16–20 px (arch-top `999px 999px 20px 20px` for
  hero/product imagery), soft warm shadow `rgba(56,34,15,.08–.18)`, generous
  padding. No hard grey shadows, no blue-grey neutrals anywhere.
- Product cards: photo first (whole product, never cropped), Playfair name,
  tiny category, price, one filled red button — minimal text. Badges are small filled
  pills (deep red or brown) with cream/white text — never outline badges.
- Sections alternate ivory ↔ cream bands; deep-red or ink bands are reserved
  for campaign/footer moments, with cream text.
- Whitespace is part of the brand: editorial, calm, handmade — not a dense
  marketplace grid, not childish, not a generic AI-template look.

---

## 6. Icons & ornaments

- Icons: simple line icons, ~1.75–2 px stroke, round caps/joins, in deep red,
  brown, or ink; filled only for tiny status dots/badges. One icon style per
  page; no emoji as UI icons, no multicolour icon sets.
- Signature ornaments (use sparingly, they are the brand's handwriting):
  - **Stitch dash:** short dashed line (`stroke-dasharray` ~6 6) in light
    brown or deep red as a divider — like a running stitch.
  - **Yarn arc / trailing thread:** a single curving line ending in a small
    loop, echoing the logo.
  - **Stitch cross:** a small cream/brown "×" pair, as in the logo.
  - **Arch frame:** arch-topped image masks for editorial/product photos.
- Ornaments never compete with the product photo and never sit behind text.

---

## 7. Marketing image style

- **AI-generated, photorealistic, natural** — planned in writing before
  generation (subject, composition, light, palette), never code-composed
  collages, never a visible "AI look" (waxy skin, warped stitches, extra
  fingers, melted text). Reject and regenerate anything ugly or uncanny;
  a bad image is deleted from use, not shipped.
- **No text in the image.** No headlines, prices, badges, logos, or watermarks
  baked into marketing photos — text lives in the page/Pin copy around the
  image, so the same photo stays clean and reusable in its one channel.
  (Pattern PDFs are a separate deliverable with their own layout rules.)
- Product large and in use, hands making/holding it where natural, warm
  daylight, cream/ivory/brown surroundings that let the product's own colours
  lead; red appears as the brand accent, not as a flood over every scene.
- **One image = one channel = one purpose.** A website hero, a Pinterest Pin,
  and a Gumroad cover are three different images; never reuse one across
  channels or as a blog cover.
- **Animate beings are faceless:** any animal/character figure has **no facial
  features at all** — no eyes, nose, mouth, or ears. Hair is allowed; the
  character must be altered/original, never a copy of a protected character
  and never with third-party logos.
- **Football jersey stays clean:** plain white shirt, no name, no number
  (especially no 7), no player likeness, no club/country branding — in photos,
  PDFs, and marketing alike, whatever a prompt template says.
- No music in video, no frames/borders baked around video, excited female
  voiceover when voice is used; other creators' footage is reference only,
  never cut into DigitalCrochet ads.

---

## 8. Voice

Warm, clear, encouraging — a patient teacher selling to a beginner, in
**English** for all customer-facing copy (site, Gumroad, Pinterest), with
grammar checked before publishing.

- Lead with what the maker gets: "A step-by-step PDF that takes you from the
  first slip knot to a finished strawberry charm."
- Specific over hype: stitch counts, finished size, skill level, what's inside
  the PDF. Never invent sales numbers, reviews, statistics, or "tested"
  claims that didn't happen; never guarantee income or results.
- Honest commerce: exact prices, exact discount percentages (max 20%),
  "Instant PDF download" only when true. No fake urgency, no countdowns
  that reset, no contact/support email or @handle printed in products
  (there is no support inbox to promise).
- Short sentences, plain words, crochet terms explained on first use.
  Titles/descriptions carry the searchable keyword naturally
  ("crochet strawberry bag charm pattern") without keyword stuffing.

---

## 9. Do / Don't

**Do**

- ✅ Lead with red `#d90429`, support with deep red, cream, brown, ink.
- ✅ Filled red primary + filled deep-red secondary buttons, one primary per view.
- ✅ Playfair Display headings + Manrope body; letterspaced uppercase eyebrows.
- ✅ Yarn-ball icon, stitch dashes, arches as the recurring handmade motifs.
- ✅ AI-generated, text-free, natural product photography, one image per channel.
- ✅ Faceless characters; clean football jersey; exact prices/discounts.
- ✅ Check contrast before shipping (table in §2); check the thumbnail size.

**Don't**

- ❌ Outline-only/ghost buttons or badges; bright red behind small text.
- ❌ Burgundy/gold/forest palettes, blue-grey neutrals, gradients on the logo.
- ❌ Recolour/stretch the logo, add script fonts, or rename the brand.
- ❌ Text, prices, or logos baked into marketing images; reused images
  across channels; code-composed "photo" collages.
- ❌ Faces on animate beings; names/numbers/logos on the football jersey;
  copied characters or other creators' footage in ads.
- ❌ Invented reviews, sales, or testing claims; discounts above 20% or
  percentages that don't match the actual price.

### Cart & glass surfaces (2026-12-30 latest correction)
- Header: cart button with count (no prominent Shop/Pinterest buttons in header; Pinterest is a discreet footer text link). Cart is a glass drawer, persisted in localStorage; each item checks out on its own Gumroad link — never claim on-site payment or a combined checkout. Coming-soon products cannot be added.
- Cards: defined border + rounded corners, transparent glassy-cream background (`rgba(247,234,217,.55)` + backdrop blur). Page/off-white = white 80% + cream 20% (`color-mix`), never bright pure white surfaces.
- Product images close/large and whole; landing gallery is square (1/1) with rounded corners, auto-rotating. Landing main title is centered; subtitle/body start left. Red FIRST5 strip spans the full width, fully visible.
