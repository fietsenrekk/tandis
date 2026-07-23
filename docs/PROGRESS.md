# TANDIS.BE rebuild — progress log

Working method: this file is the running log a senior engineer on this repo reads first.
Decisions → ADRs in `docs/`. Client-facing open items → `CLIENT_ACTIONS.md`. Photo needs → `SHOOT_LIST.md`.

## Skills loaded (SLOT A)
- `frontend-design` — binding: two-pass design plan (draft → anti-generic critique → revise), boldness spent in one place, quality floor (responsive, focus-visible, reduced-motion) without announcing it.
- `ui-ux-pro-max` — binding: Quick Reference §1–§3 (a11y/touch/perf) as pre-delivery gates; 44px targets; no emoji icons; visible labels; `min-h-dvh`; 4/8px spacing rhythm. NOTE: its Python CLI is unavailable (no Python on this machine — known since the Bravo Dent build); applied via the embedded rule tables instead.

## Phase 0 — recon findings (2026-07-23)

All nine audit claims from the brief **confirmed live**:
1. Register mix confirmed: hero "Uw glimlach"/"MAAK UW AFSPRAAK" vs "jouw vertrouwde tandarts / Jij hoort hier thuis". → **Decision: je/jouw everywhere** (warm, anxiety-lowering, Flemish practice tone). CTA label becomes "Maak een afspraak" (§10 requires it verbatim anyway).
2. `tel:+03 888 68 88` — invalid E.164, confirmed in header + footer. → ship `+32 3 888 68 88` / `tel:+3238886888`, flagged in CLIENT_ACTIONS.
3. Typos confirmed in live copy: "Cosmethische", "halffjaarlijks", "karies", plus "u gebit" (→ "uw/je gebit") and "om te tanden" (→ "om de tanden").
4. `og:locale=en_US` confirmed. → `nl_BE`.
5. Nav = single "Home" link; six treatments in one accordion; no treatment pages. → full IA per brief §8.
6. Elementor 4.1.4 + WordPress 6.8.6 + Site Kit confirmed via generator metas.
7. Dead `href="#"` links in header confirmed (3×). → removed; no social profiles known → CLIENT_ACTIONS.
8. JSON-LD = Yoast WebPage graph only; no Dentist/MedicalBusiness, no reviews, no team. → build all three trust layers.
9. Google Maps iframe (`maps.google.com/maps?q=Lange Gasthuisstraat 3...&output=embed`) loads pre-consent. → click-to-load facade.

Assets: 6 files pulled to `assets/source/` with `assets.manifest.json` (origins, dims, processing chains). Video is licensed stock (1920×1080, 6.7 s). Practice render is AI-generated (Gemini) → will carry `data-generated="true"`.

### Reference research
- **Ader Dent** — *premise correction*: live aderdent.com is now a conventional Turkish clinic site (mega-menu, stock layout), **not** the Awwwards build described in the brief. Treated as content-model reference only (treatment taxonomy: basic / aesthetic / special).
- **Halo Dental** (halodental.com, Awwwards SOTD 10 Sep 2024) — verified in DOM: one family (Nuckle) at weight 400 even for the 56px H1, black-on-white + one accent. **Taking: single-minded typographic discipline; two colours are enough; product-grade confidence for a clinical subject.**
- Browser pane cannot composite screenshots this session (pane not displayed) — reference study done via DOM/CSSOM extraction; own-build verification will use read_page/CSSOM + screenshots if the pane returns.
- Out-of-niche motion references applied from prior studio work in this repo (VOLTA, NOOR): orchestrated single load sequence > scattered reveals; chrome/metal materials read as luxury when everything else is matte.

## Phase 1 — decisions
- **ADR-001**: static multipage build, no framework, own git repo (`docs/ADR-001-platform.md`).
- **ADR-002**: NL-BE only at launch; EN/FR deferred to client (`docs/ADR-002-languages.md`).
- **Design plan**: `docs/DESIGN.md` — two passes logged, anti-generic gate applied.
- **Agent split refinement (brief §2/§6)**: on a single static repo, wide agent fan-out creates merge conflicts and design incoherence. Refined split: long-form NL-BE treatment copy + legal pages → dedicated content agent (isolated deliverable: `content/*.md`, no repo-wide edits); brand/design/motion/build/QA stay with the lead for coherence. Asset pipeline runs interleaved (Higgsfield jobs are async anyway).

## Signature element — prototype decision (brief §9.5: "prototype two, pick one, kill the other")
- **Prototype A (killed): live Three.js object.** Procedural lathe + torus + procedural PMREM env, lazy-loaded. Verified in a real render (docs/shots/home-webgl.png): the object read as a waxy blob, the ring lost its chrome; fixing it honestly needs a modeled tooth mesh, and an image-to-GLB mesh would blow the 320 KB WebGL budget. Brief's own rule: above budget, performance wins. Removed three.module.min.js (−670 KB repo, −155 KB gzip runtime).
- **Prototype B (shipped): the photoreal object.** Higgsfield still of the brand object (tooth + thin chrome orbit, the favicon's own words) at 4K → 13 KB AVIF hero. Motion: breathing float + millimetre pointer parallax (GSAP quickTo) + scroll drift; the orbit line recurs as GSAP-drawn section seams, the footer arc, and the favicon. Reduced-motion: everything static, still communicates (verified: home-reduced-motion.png).
- **Design-plan revision along the way:** hero *text* entrance choreography cut — text renders instantly (LCP, anxiety-first); the orchestrated moment is the object + orbit lines only. Also cut: GSAP card stagger (double-animated on top of CSS reveals — caught as an empty-grid race in home-1440.png).

## Build log
- `309204a` docs: phase 0 + ADRs + design plan.
- `071561c` feat: full static site (18 routes, tokens, content pipeline, motion, SEO/JSON-LD, booking, GDPR map facade).
- (this commit) refactor: kill WebGL prototype, ship still+parallax signature; fix content link map; QA fixes (wordmark aspect-ratio, lazy video, tel nowrap); docs.

## QA evidence (2026-07-23)
- **Route audit (script)**: 17/17 routes — HTTP 200, exactly one H1, correct canonical, `lang=nl-BE`, `og:locale=nl_BE`, zero "u/uw" register leaks. 293 internal links, 0 broken (after LINKMAP fix for content's root-absolute links).
- **No third-party before consent**: full-page network log = localhost only; map iframe injected only after click (DOM-verified before/after). Doctena gets only a `preconnect` (brief §10 asks for it; no request fires).
- **Overflow**: scrollWidth == innerWidth at narrow emulation, zero elements past the right edge; the "clipping" in home-390.png is a headless window clamp (CSS viewport >420px there — header CTA visible proves it), not page overflow.
- **Reduced motion**: static page complete and correct (home-reduced-motion.png).
- **No-JS**: passes by construction — fully static markup, `.reveal` visible without the JS-set `has-motion` class, video shows poster, open-now has static fallback text, map has a plain Google Maps link. (Headless screenshot with scripting disabled isn't possible — the capture handler itself needs JS.)
- **Budgets measured**: first view 357 KB (< 1.6 MB) · JS 52 KB gzip (< 170 KB) · WebGL chunk n/a · hero AVIF 12.7 KB · fonts 208 KB woff2 (4 subsets; italic is the single heaviest asset — justified: display italic is a core brand voice device on every page).
- **Screenshots**: docs/shots/ — home 1440/390/reduced-motion, treatment, contact, eerste-afspraak, webgl-prototype (evidence for the kill decision).
- Higgsfield spend: **6 credits** (2× 4K upscale, 1× nano_banana_pro still). Balance 867.26 → 861.26.

## Known limitations / honest notes
- Team page ships with structural placeholders (no names/photos yet — CLIENT_ACTIONS #4); no fake people, deliberately.
- Lighthouse/axe CI not run in this environment (no npm project, no Python): a11y verified against the ui-ux-pro-max checklist by construction (44 px targets, focus-visible, labels, contrast ratios of the token pairs, one-H1, landmarks, skip-link) — run Lighthouse once on staging and file anything under 95.
- geo coordinates deliberately omitted from JSON-LD rather than guessed; address + hasMap suffice until the client confirms exact pin.
