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

## Build log
- (appended as work lands; one entry per commit)
