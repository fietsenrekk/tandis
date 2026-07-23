# ADR-001 — Platform: hand-built static multipage site (no framework, no CMS)

Status: **accepted** · 2026-07-23

## Decision
Rebuild tandis.be as a static multipage site: semantic HTML assembled from partials by a small build script, one hand-written CSS file on a token layer, vanilla JS modules, GSAP + Lenis for motion, Three.js code-split behind lazy load for the signature element. Own git repo inside the studio workspace, previewed on port **4204**, deployable to any static host (GitHub Pages staging → any EU host/CDN for production).

## Why not the brief's default (Next.js 15 + headless CMS + Vercel)
| Criterion | Static build | Next.js 15 + Payload/Sanity |
|---|---|---|
| Ship end-to-end **today** | Yes — zero credentials needed | No — SLOT C is empty: no CMS token, no deploy target, no repo, no Turnstile keys |
| Performance ceiling | Highest possible; 0 KB framework JS; budgets (<170 KB JS) trivially met | Achievable but fights hydration for a site with ~zero dynamic state |
| Content model | 13 mostly-evergreen pages; opening hours change ~yearly | CMS shines at editorial velocity this practice does not have |
| Client editability | Runbook-documented HTML edits, or CMS added later without rework (content already structured per-page) | Best-in-class, but requires hosting + maintenance contract nobody has signed |
| Hosting cost / maintenance | ~€0; no dependency treadmill | Vercel/Payload hosting + upgrades, someone must own it |
| Motion control | Total | Total (equal) |
| Migration risk | None — this replaces Elementor wholesale | Medium — build pipeline + CMS schema to maintain |
| Studio precedent | Proven in this repo (Bravo Dent: same shape, shipped, staged on GH Pages) | The abandoned `bravo-dent-old-nextjs/` attempt is the cautionary tale |

The deciding constraint: **the brief forbids blocking on missing credentials.** A CMS-backed stack cannot reach "production-grade, shipped" without them; a static build can. The alternative in the brief (keep WP admin) fails the same test in reverse: it preserves an Elementor stack the audit condemns.

## Consequences
- Forms: no server runtime → the contact path is `mailto:` + `tel:` + Doctena (the real conversion path). A serverless form endpoint is a documented later add (CLIENT_ACTIONS), not a launch blocker; for a practice, phone + booking + email covers 100 % of intent.
- Booking is Doctena-hosted (brief §10) — no backend needed.
- If the client later wants self-service editing, the per-page content is already isolated and a static-friendly CMS (Decap/Pages CMS) or the Next.js migration can be layered on without redesign.
