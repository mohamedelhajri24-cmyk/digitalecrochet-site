import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import {readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
// og:image must be raster (Pinterest/Facebook/X ignore SVG). OG images are
// stored as SVG wrappers with an embedded 1200x630 JPEG (text-only pushes);
// this hook extracts a real .jpg next to each .svg in dist on every build,
// whichever build command the host runs. Nothing is deleted.
const ogJpg={name:'og-jpg',hooks:{'astro:build:done':({dir})=>{
  const d=join(dir.pathname,'assets','og-2026-12-30');
  if(!existsSync(d))return;
  for(const f of readdirSync(d)){
    if(!f.endsWith('.svg'))continue;
    const m=readFileSync(join(d,f),'utf8').match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
    if(m)writeFileSync(join(d,f.replace(/\.svg$/,'.jpg')),Buffer.from(m[1],'base64'));
  }
}}};
// Store images (gumroad-match + store-2027-01-02 hero/use/detail) are stored as base64 text
// (text-only pushes); decode them into dist on every build.
const gumroadMatch={name:'gumroad-match-images',hooks:{'astro:build:done':({dir})=>{
  for(const name of ['gumroad-match-2027-01-02','store-2027-01-02']){
    const src=join(process.cwd(),'assets-src',name);
    if(!existsSync(src))continue;
    const out=join(dir.pathname,'assets',name);
    mkdirSync(out,{recursive:true});
    for(const f of readdirSync(src)){
      if(!f.endsWith('.jpg.b64'))continue;
      writeFileSync(join(out,f.replace(/\.b64$/,'')),Buffer.from(readFileSync(join(src,f),'utf8').trim(),'base64'));
    }
  }
}}};

// GitHub Pages project site; set SITE_URL/BASE_PATH env for a future custom domain (base '/').
// NOTE: og:image must be raster (JPG/PNG) — Facebook/Pinterest/X ignore SVG og:images,
// even SVG wrappers with an embedded JPEG. Use /assets/og-2026-12-30/og-*.jpg in meta tags
// (see docs/SEO-PERFORMANCE-2026-12-30.md). The .svg twins exist only as a text-push fallback.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.digitalecrochet.dpdns.org',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  compressHTML: true,
  // Hover prefetch of internal links: faster shop/product navigation, no extra deps.
  prefetch: {prefetchAll: false, defaultStrategy: 'hover'},
  integrations: [
    ogJpg,
    gumroadMatch,
    sitemap({
      // Keep the CMS admin shell out of the sitemap (also Disallowed in robots.txt).
      // Exclude admin, the dynamic product view, and blog categories with no
      // posts yet (thin pages that waste crawl budget). Keep this list in
      // sync with src/content/blog categories.
      filter: (page) => !page.includes('/admin/') && !page.includes('/shop/view/')
        && !['crochet-for-beginners','crochet-techniques','crochet-home-decor','seasonal-crochet-projects','crochet-tools-and-tips']
          .some((c) => page.includes(`/blog/category/${c}/`)),
    }),
  ],
  build: {
    // One shared, cacheable CSS file instead of inlining styles into every HTML page.
    inlineStylesheets: 'never',
  },
  vite: {plugins: [tailwindcss()]},
});
