# Adding a product (no code changes needed)

Products are Astro content-collection files. To add one:

1. Create `src/content/products/<slug>.md` — the filename becomes the URL `/shop/<slug>/`.
2. Fill the frontmatter (schema in `src/content.config.ts`):

```yaml
---
title: "Crochet Example Pattern"
description: "One or two honest sentences about what the buyer makes."
price: 5.99              # omit while coming soon — never invent a price
category: "Bag Charms & Keychains"
image: "/assets/site-2026-12-30/example-studio.svg"
gallery: ["/assets/.../example-studio.svg", "/assets/.../example-detail.svg", "/assets/.../example-lifestyle.svg"]
gumroad: "https://digitalecrochet.gumroad.com/l/XXXXXX?wanted=true"  # omit while coming soon
status: "coming"         # "live" only when Gumroad listing + price are approved
sort: 50                 # lower = earlier in shop/home
level: "Beginner"
pages: "12 pages"
materials: "Cotton yarn, hook, stuffing, keyring"
featured: false
---
Article text about the pattern (what it is, what you need, how it is made).
Do not paste the paid pattern itself.
```

3. Images: save originals in the project (never temporary external URLs).
   Site images live in `public/assets/site-2026-12-30/` as SVG wrappers with
   embedded JPEG because the GitHub snapshot push is UTF-8 text only.
   Three images per product: studio, stitch detail, lifestyle. No text over
   images on the site; marketing text goes in HTML.
4. Build and deploy: `npm run build`, then push changed source + `dist`
   text files in one GitHub snapshot commit (see README).

## Admin / CMS status
Decap CMS is prepared in `public/admin/` but NOT enabled: it needs a secure
GitHub OAuth backend (e.g. DecapBridge or a self-hosted proxy). Never put
tokens, passwords or secrets in frontend code. Until that backend exists,
the frontmatter workflow above is the admin system.
