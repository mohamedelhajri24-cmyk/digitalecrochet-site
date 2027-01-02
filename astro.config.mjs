import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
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
