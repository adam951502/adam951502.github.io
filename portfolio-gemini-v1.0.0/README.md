# portfolio-gemini-v1.0.0

Mobile-first & Bento Desktop UI/UX prototype for `https://adam951502.github.io/portfolio-gemini-v1.0.0/`.

## Highlights
- **Mobile-First UX**: Floating bottom navigation dock, compact sticky language/theme/resume header controls, horizontally scrollable filter pills, and slide-up project detail bottom sheet drawer.
- **Desktop UX**: Asymmetric Bento Grid hero, 3-card Featured Spotlight, instant keyword search + category filter across all 23 projects, expandable career timeline, and 4-stage delivery workflow.
- **Dual-Mode Data Loading**: Dynamically fetches `../assets/data/projects.bundle.json`, `../assets/data/experience.json`, and `../assets/i18n/*.json` when deployed on GitHub Pages, with an embedded fallback dataset so opening `index.html` locally (`file://`) also works immediately.

## Deploy to GitHub Pages
1. Create a new branch: `git checkout -b feat/portfolio-gemini-v1.0.0`
2. Place the `portfolio-gemini-v1.0.0/` folder at the repository root.
3. Commit, merge into `main`, and tag `portfolio-gemini-v1.0.0`:
   ```bash
   git add portfolio-gemini-v1.0.0/
   git commit -m "feat(ui): add portfolio-gemini-v1.0.0 mobile-first & bento desktop prototype"
   git checkout main
   git merge --no-ff feat/portfolio-gemini-v1.0.0
   git tag -a portfolio-gemini-v1.0.0 -m "Release portfolio-gemini-v1.0.0"
   git push origin main --tags
   ```
