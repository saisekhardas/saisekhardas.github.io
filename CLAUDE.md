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
- `src/data.js`: all content (profile and contact, `videos`, `workCats`, services, process, tools, stats, `achievements`, `places`).
  - `V(id, slug, title, type, look)`: one video. `look: 'human'` puts it in the 3D carousel. The order of lines is the order on the site.
  - `workCats`: the design section, one entry per category (name, blurb, designs). Each design line is `[slug, title, width, height]`; line order = order on the site, best first. Images live in `public/assets/creatives/<category>/<slug>.webp` (560px grid version) and `.../full/<slug>.webp` (1280px, for the lightbox). Source folders: `D:\Me\Portfolio\Some Sample Works\Social Media\<Category>`; convert new ones with `tools/make-creatives.mjs`. Logos and business cards (`branding`, from `...\\Logos` and `...\\Business Card`) are rendered onto even 4:3 tiles with `tools/make-logo-tiles.py`.
  - `achievements`: the "By the numbers" cards. `places`: cities on the globe (lat/lon; `home: true` = Bhubaneswar).
- `index.html`: section structure and headings. Order: hero → tools deck → ticker → statement → reels → work → achievements → services → process → about → contact.
- `src/main.js`: rendering, animations, reels carousel (`initCarousel`), video player, design section (category index + masonry, `initWork`), achievements (`initAchievements`), tools card deck (`initDeck`), lightbox.
- `src/hero3d.js` + `src/logos.js`: the hero's 3D orbit of tool logos. `orbitTools` in `logos.js` (9 tools: name, role, image, colour) also feeds the tools card deck. Images in `public/assets/logos/`.
- `src/globe.js` (+ generated `src/globe-dots.js`, made by `tools/make-globe-dots.mjs`): the 3D dotted globe.
- `src/style.css`: all styles. Theme copied in spirit from sheryians.com: black `#000`, text `#f5f5f7`, gradient `#ffc27a → #ff9a45 → #ff6b5e → #e864a8 → #b86be6` (`--grad`), font Manrope everywhere. The theme overrides sit in the THEME block at the end of the file.
- Asset paths in JS use `import.meta.env.BASE_URL`; keep it that way so the build works under any base path.

## Publishing a change
```
git add -A
git commit -m "Describe the change"
git push
```
Then check the Actions tab on GitHub for a green tick.
