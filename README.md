# Tandis — tandartspraktijk Antwerpen

Production-grade static rebuild of [tandis.be](https://tandis.be/) (was WordPress + Elementor).
18 routes, NL-BE, booking via Doctena, zero third-party requests before user action.

- **Stack**: hand-built HTML/CSS/JS · partials build (`sh partials/build.sh`) · content in Markdown (`node partials/gen-pages.mjs`) · GSAP motion layer (progressive enhancement, native scroll)
- **Design**: token system from the logo colour `#154150` — see `docs/DESIGN.md`
- **Docs**: `docs/PROGRESS.md` (decisions log) · `docs/RUNBOOK.md` (how to change things) · `docs/ADR-*.md`
- **Client to-dos before production**: `CLIENT_ACTIONS.md` + `SHOOT_LIST.md`
- Preview: port 4204 (`serve-tandis.ps1` in the workspace root)

⚠️ AI-generated imagery (hero object still, interior mood shot) is marked `data-generated="true"` and must be approved or replaced with real photography before the real domain goes live.
