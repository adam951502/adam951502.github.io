# portfolio-v1.3.0

Interactive portfolio and roadmaps, published at [Portfolio v1.3.0](https://adam951502.github.io/portfolio-v1.3.0/).

## Highlights
- **Homepage palette**: Warm sand (`#f5efe8` / `#fffaf5`), terracotta (`#b76f47`), deep forest teal (`#22564b`), and dark espresso (`#15110f` / `#e1a072` / `#84c2b0`).
- **Typography**: The Apple system font for English on Apple devices and Noto Sans TC for Traditional Chinese.
- **Node Roadmap Architecture (Experience & Education)**:
  - **Experience Center-Spine Roadmap**: Alternating left/right cards on desktop with a scroll-drawn vertical spine, horizontal connector arms, non-wrapping compact date pills, track filters (`All` / `Industry & Founder` / `Research & Academic`), and clean left-rail layout on mobile.
  - **Education Horizontal 3-Node Roadmap**: Interactive 3-milestone horizontal track with school logo badges (`CGU`, `NTUST`, `Freiburg`), hover-reactive progress beam, and smooth `+` to `×` animated expansion.
- **Graphic Interface & Motion**: Interactive SVG System Topology Console in Hero, cursor spotlight & subtle 3D tilt, affiliation marquee, 5-stage career journey map, click-to-filter skill matrix, and slide-up/modal project drawer.

## Update the page

See the [content editing guide](../README.md#editing-portfolio-content) for projects, experience, and bilingual copy. Run `npm run build:content` from the repository root to publish those edits in both portfolio versions.

For layout or interaction changes, edit `style.css`, `app.js`, or the HTML outside the generated blocks and run `npm run build:gemini`. The published HTML includes the styles, runtime, and data needed at startup. Fonts and icons load independently.
