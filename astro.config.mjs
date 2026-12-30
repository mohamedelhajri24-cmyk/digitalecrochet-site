import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
// GitHub Pages project site; set SITE_URL/BASE_PATH env for a future custom domain (base '/').
// NOTE: og:image must be raster (JPG/PNG) — Facebook/Pinterest/X ignore SVG og:images,
// even SVG wrappers with an embedded JPEG. Use /assets/og-2026-12-30/og-*.jpg in meta tags
// (see docs/SEO-PERFORMANCE-2026-12-30.md). The .svg twins exist only as a text-push fallback.
export default defineConfig({
  site: process.env.SITE_URL || 'https://mohamedelhajri24-cmyk.github.io',
  base: process.env.BASE_PATH || '/digitalecrochet-site',
  trailingSlash: 'always',
  compressHTML: true,
  // Hover prefetch of internal links: faster shop/product navigation, no extra deps.
  prefetch: {prefetchAll: false, defaultStrategy: 'hover'},
  integrations: [
    sitemap({
      // Keep the CMS admin shell out of the sitemap (also Disallowed in robots.txt).
      filter: (page) => !page.includes('/admin/'),
    }),
  ],
  build: {
    // One shared, cacheable CSS file instead of inlining styles into every HTML page.
    inlineStylesheets: 'never',
  },
  vite: {plugins: [tailwindcss()]},
});
