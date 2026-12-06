# Notes for anyone editing this site (AI assistant or developer)

Personal portfolio of **Sai Sekhar Das**, AI Video Editor & Creative Designer, Bhubaneswar.
Live at https://saisekhardas.github.io. Every push to `main` rebuilds and publishes it through
`.github/workflows/deploy.yml` (GitHub Pages, about 1 minute).

## Rules from the owner
- Role line is always "AI Video Editor & Creative Designer".
- Video work is **only 9:16 vertical** AI videos and reels: keep every video layout phone-shaped, never 16:9.
- Never show employer or company names, date of birth or school details. It is a portfolio, not a resume.
- Videos stream from Google Drive (`drive.google.com/file/d/ID/preview`). Never put video files in the repo: the site must stay fast. Only small 9:16 `.webp` preview images live in `public/assets/videos/`.
- Realistic AI-human reels come first; cartoon-style and talking-head videos come last.

## Stack
Vite (vanilla JS), GSAP + ScrollTrigger, Lenis smooth scroll, Three.js. No framework.

```
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # must pass before pushing
```

## Where things are
- `src/data.js`: all content (profile and contact, `videos`, `works`, services, process, tools, stats).
  - `V(id, slug, title, type, look)`: one video. `look: 'human'` puts it in the 3D carousel. The order of lines is the order on the site.
  - `W(folder, slug, title, tags, shape)` / `RC(slug, title)`: designs and reel covers.
- `index.html`: section structure and headings.
- `src/main.js`: rendering, animations, reels carousel (`initCarousel`), video player, work grid 3D scroll, lightbox.
- `src/hero3d.js` + `src/logos.js`: the hero's 3D orbit of tool logos (images in `public/assets/logos/`).
- `src/style.css`: all styles. Dark `#0a0a0a`, accent yellow `#ffd60a`, fonts Syne / Manrope / JetBrains Mono.
- Asset paths in JS use `import.meta.env.BASE_URL`; keep it that way so the build works under any base path.

## Publishing a change
```
git add -A
git commit -m "Describe the change"
git push
```
Then check the Actions tab on GitHub for a green tick.
