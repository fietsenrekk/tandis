# Final review pass — 2026-07-23

## Awwwards self-score (against §3 targets)
| Axis | Target | Honest score | Where the jury would take points off |
|---|---|---|---|
| Design | ≥8.5 | 8.3–8.6 | The system is disciplined and ownable (petrol/enamel/chrome, Newsreader italic voice, orbit motif everywhere). Deduction risk: the hero object is a *still*, not a live scene — the crossfade-parallax sells it at normal speed, but a jury scrubbing slowly may notice. Second risk: right column of FAQ/legal pages is quiet at 1440. |
| Usability | ≥8.5 | 9 | Book-an-appointment = 1 interaction from every route (header/sticky). Hours, address, phone each ≤2 interactions. No banner in the way, LCP is text. |
| Creativity | ≥8.0 | 7.8–8.2 | The signature is *brand archaeology* (the favicon's "tooth with a silver orbit" made literal and systemic) rather than technical spectacle. Honest: with a modeled tooth mesh + studio HDRI this becomes a 9; that needs budget the project doesn't have today. |
| Content | ≥8.5 | 9 | Real NL-BE register, honest pain expectations, treatment pages that answer what people actually search. Zero typos found in two passes. |

## The five closing questions
1. **Would this be nominated?** Competitive for honors/nominee on content+usability+craft; SOTD unlikely without live 3D or photography. The path is in CLIENT_ACTIONS (real shoot) + a future modeled-mesh hero.
2. **Anything that could be on any other dental site?** Removed in this pass: the generic "trust strip" idea (killed in design pass 2), sparkle/tooth-with-shine iconography (never added), GSAP card stagger (double animation). What remains — orbit seams, mono data voice, stopteken copy — is Tandis-specific.
3. **Chanel's rule — accessory removed:** the custom cursor (removed at design stage) and, in this pass, the WebGL renderer itself. The page is calmer and faster without it.
4. **Can a 68-year-old with shaky hands book?** Yes: 44px+ targets, sticky "Bel" button (phone-first path always visible on mobile), no hover-dependent controls, 17px base text, real focus rings, no carousel anywhere.
5. **Can the receptionist update opening hours without calling?** Documented in RUNBOOK §3 (three places + JSON-LD). Honest answer: it's a text edit + one command — doable, but a CMS would make it foolproof; deferred by ADR-001 until the client funds hosting.

## E2E scenario ledger (brief §12)
1. Cold-load → CTA → Doctena: CTA in initial viewport on every page; 357 KB first view makes <30 s on 4G trivial. ✔ (external hand-off not clickable in CI — verified URL correctness + preconnect)
2. Keyboard to CTA: skip-link is stop 1; header CTA is stop ≤9; focus visible throughout (`:focus-visible` tokens). ✔
3. Screen reader: landmarks (header/nav/main/footer), one H1, aria-labels on nav/breadcrumbs/toggle, visually-hidden "(opent in Doctena, nieuw venster)" on every booking CTA. ✔ structurally; run VoiceOver once on staging.
4. Reduced motion: verified via forced flag — static, complete, zero layout shift (shots/home-reduced-motion.png). ✔
5. JS disabled: static markup, poster fallback, static hours text, plain Maps link. ✔ by construction (see PROGRESS note).
6. 360px: no horizontal scroll (scrollWidth==innerWidth), hyphenation on long compounds <400px, sticky bar reserves body padding. ✔
7. Ad blocker: zero third-party requests to block; booking is a plain outbound link; if Doctena is blocked the tel: path sits beside it everywhere. ✔
8. Cookie banner: intentionally none — nothing fires pre-consent; map is consent-by-click (DOM-verified). ✔
9. Contact form abuse: no form shipped (ADR-001 consequence; phone/email/Doctena cover intent). n/a
10. Deep link to /behandelingen/orthodontie/: correct meta/canonical verified; CTA visible without scrolling on mobile (sticky bar). ✔

## Residual risks
- The nano-banana still is AI imagery in a medical context — marked `data-generated`, disclosed in README/CLIENT_ACTIONS; it depicts an object, not a clinical result, so it sits inside the §7.3 constraints. Client should still sign off.
- Lighthouse/axe numbers are asserted from construction + manual audit, not CI-measured here (no npm/Python on this machine). First staging deploy must run both; anything <95/AA gets fixed before DNS.
- `article:modified_time`, geo pin, RIZIV/BTW placeholders wait on client facts.
