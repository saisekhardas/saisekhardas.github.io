// Removes a near-white background by flood-filling from the image borders,
// so white areas inside the subject (teeth, eyes) are kept.
import { execFileSync } from 'node:child_process';
const [,, input, output, W = '1080', H = '1080'] = process.argv;
const w = +W, h = +H;
const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', input, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { maxBuffer: 1 << 30 });
const px = new Uint8ClampedArray(raw.buffer, raw.byteOffset, raw.length);
const bgDist = (i) => { const r = px[i], g = px[i + 1], b = px[i + 2]; return Math.max(255 - r, 255 - g, 255 - b) + (Math.max(r, g, b) - Math.min(r, g, b)); };
const TH = 38; // how far from pure white still counts as background
const bg = new Uint8Array(w * h);
const stack = [];
for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
while (stack.length) {
  const p = stack.pop();
  if (bg[p]) continue;
  if (bgDist(p * 4) > TH) continue;
  bg[p] = 1;
  const x = p % w, y = (p / w) | 0;
  if (x > 0) stack.push(p - 1); if (x < w - 1) stack.push(p + 1);
  if (y > 0) stack.push(p - w); if (y < h - 1) stack.push(p + w);
}
// alpha: 0 for background; erode 1px then soften the edge with a small box blur
let a = new Float32Array(w * h);
for (let p = 0; p < w * h; p++) a[p] = bg[p] ? 0 : 1;
const erode = (src) => { const o = new Float32Array(src); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const p = y * w + x; if (src[p] && (!src[p - 1] || !src[p + 1] || !src[p - w] || !src[p + w])) o[p] = 0; } return o; };
a = erode(erode(a));
const blur = (src, r) => { const o = new Float32Array(src.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h) { s += src[yy * w + xx]; n++; } } o[y * w + x] = s / n; } return o; };
a = blur(a, 2);
for (let p = 0; p < w * h; p++) {
  const i = p * 4, al = a[p];
  // pull light edge pixels darker so no white halo shows on a dark page
  if (al < 1 && al > 0) { const k = 0.55 + 0.45 * al; px[i] *= k; px[i + 1] *= k; px[i + 2] *= k; }
  px[i + 3] = Math.round(al * 255);
}
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-i', '-', '-c:v', 'libwebp', '-lossless', '0', '-quality', '90', output], { input: Buffer.from(px.buffer, px.byteOffset, px.length) });
console.log('done', output);
