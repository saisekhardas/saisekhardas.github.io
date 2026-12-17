// Turn the creatives folder into web images: grid (560px box) + full (1280x1600 box), plus a size manifest.
// Usage (needs ffmpeg): node tools/make-creatives.mjs "D:/Me/Portfolio/Some Sample Works/Social Media" public/assets/creatives manifest.json
// Then add each design to `workCats` in src/data.js as [slug, title, width, height] (sizes come from the manifest).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [src, out, manifestPath] = process.argv.slice(2);
const slug = (s) => s.toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cats = fs.readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const items = [];
for (const cat of cats) {
  const cdir = path.join(src, cat), cs = slug(cat);
  fs.mkdirSync(path.join(out, cs, 'full'), { recursive: true });
  for (const f of fs.readdirSync(cdir)) {
    if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
    const s = slug(f) || 'img';
    const inp = path.join(cdir, f);
    const grid = path.join(out, cs, `${s}.webp`), full = path.join(out, cs, 'full', `${s}.webp`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', inp, '-vf', 'scale=560:1000:force_original_aspect_ratio=decrease:flags=lanczos', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '74', grid]);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', inp, '-vf', 'scale=1280:1600:force_original_aspect_ratio=decrease:flags=lanczos', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', full]);
    const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', grid]).toString().trim().split(',').map(Number);
    items.push({ cat, cs, file: f, slug: s, w, h, kb: Math.round((fs.statSync(grid).size + fs.statSync(full).size) / 1024) });
    process.stdout.write('.');
  }
}
fs.writeFileSync(manifestPath, JSON.stringify(items, null, 1));
console.log(`\n${items.length} images, ${Math.round(items.reduce((a, b) => a + b.kb, 0) / 1024)} MB total`);
