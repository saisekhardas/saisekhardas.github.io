# Sai Sekhar Das — Portfolio

Dark, cinematic one-page portfolio: 3D orbiting tool logos in the hero (Three.js), a scroll-driven 3D reels carousel, smooth scroll (Lenis) and scroll animations (GSAP). Videos stream from Google Drive, so the site stays light.

## Run it on your computer

Needs Node.js (nodejs.org, the LTS version).

```
npm install      # first time only
npm run dev      # opens on http://127.0.0.1:5173 and updates live as you edit
npm run build    # optional: checks that the site builds without errors
```

## Change content

Almost everything is in `src/data.js`: text, contact details, videos, design work, services, process, tools and stats.

- **Add a video:** share it on Drive as "Anyone with the link", copy the ID from its link (`drive.google.com/file/d/ID/view`), save a preview image as `public/assets/videos/<name>.webp` (9:16, about 360px wide), and add a `V(...)` line in `videos`. Use look `'human'` to put it in the 3D carousel. The order of lines is the order on the site.
- **Add a design:** put a `.webp` in `public/assets/work/<folder>/` and add a `W(...)` line to `works`, with tags `ai`, `social`, `thumbnail` or `branding`. Reel covers use `RC(...)`.
- **Hero photo:** `public/assets/photos/sai-cutout.webp` (transparent background).
- **Hero logos:** `public/assets/logos/` plus the list in `src/logos.js`.
- **Headings and section text:** `index.html`.

## Put it online for free (GitHub Pages)

One-time setup:

1. Make a free account at github.com.
2. Create a new **public** repository. Name it `<your-username>.github.io` to get the clean address `https://<your-username>.github.io`. Any other name, for example `portfolio`, gives `https://<your-username>.github.io/portfolio/`.
3. Upload this folder to it (see "Upload your changes" below). Leave out `node_modules` and `dist`: `.gitignore` already does that for Git.
4. In the repository, open **Settings → Pages**, and under **Source** choose **GitHub Actions**.
5. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to show a green tick (about 1 minute). The site is live.

## Upload your changes

Every upload rebuilds and republishes the site automatically, using `.github/workflows/deploy.yml`.

**With Git (in a terminal, inside this folder):**

```
git add -A
git commit -m "Describe what you changed"
git push
```

The first time only, connect the folder to your repository:

```
git init -b main
git add -A
git commit -m "First version"
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

**Without Git:** in the repository on github.com, click **Add file → Upload files** and drag in the changed files, keeping the same folders. Or press `.` on the repository page to edit files in the browser. Committing starts the deploy.
