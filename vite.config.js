import { defineConfig } from 'vite';

// BASE_PATH is set by the GitHub Pages workflow (.github/workflows/deploy.yml):
// "/" for a <username>.github.io repo, "/<repo-name>/" for any other repo.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
});
