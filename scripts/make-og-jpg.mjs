// og:image must be raster: Pinterest/Facebook/X ignore SVG og:images.
// The repo can only receive text pushes, so OG images live as SVG wrappers
// with an embedded 1200x630 JPEG. After `astro build`, extract each embedded
// JPEG into dist as a real .jpg next to its .svg twin (nothing is deleted).
import {readdirSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

const dir = join(process.cwd(), 'dist', 'assets', 'og-2026-12-30');
if (!existsSync(dir)) { console.log('make-og-jpg: no og dir, skipped'); process.exit(0); }
let made = 0;
for (const f of readdirSync(dir)) {
  if (!f.endsWith('.svg')) continue;
  const m = readFileSync(join(dir, f), 'utf8').match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  if (!m) continue;
  writeFileSync(join(dir, f.replace(/\.svg$/, '.jpg')), Buffer.from(m[1], 'base64'));
  made++;
}
console.log(`make-og-jpg: wrote ${made} JPG og images`);
