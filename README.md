# DigitalCrochet — Astro website (GitHub Pages)
Live: https://mohamedelhajri24-cmyk.github.io/digitalecrochet-site/
Astro + TypeScript + Tailwind. Identity: bright red (#e8112d) + cream/white + light brown.
Home: big serif hero, Our Most Loved Creations, Shop by Category (arch images), hands-only craft section.
Each product in src/content/products is a Landing Page at /shop/<slug>/ with 3 marketing images
(gallery frontmatter), a small article and a sticky buy bar to Gumroad. Pinterest only in the footer.
Build: npm install && npm run build -> dist/
Publish (current method): the repo root serves both Astro source and the built site; push changed
source files + dist contents (text) in one snapshot commit. Product marketing JPGs already live in
repo assets/ (binary); hero/hands/gift editorial images are text SVG wrappers with embedded JPEG
in public/assets/*.svg because the GitHub connector pushes UTF-8 only.
