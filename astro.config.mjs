import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
// GitHub Pages project site; set SITE_URL/BASE_PATH env for a future custom domain (base '/').
export default defineConfig({site:process.env.SITE_URL||'https://mohamedelhajri24-cmyk.github.io',base:process.env.BASE_PATH||'/digitalecrochet-site',integrations:[sitemap()],vite:{plugins:[tailwindcss()]}});
