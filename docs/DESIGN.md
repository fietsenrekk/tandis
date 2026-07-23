# TANDIS — design plan (two passes, per frontend-design skill)

Subject pinned: a real dental practice at Lange Gasthuisstraat 3, Antwerp, for **anxious adults choosing a dentist**. The page's single job: make booking feel safe and inevitable — "Maak een afspraak" in under 30 s.

## Pass 1 — draft

**Palette** (locked by brief §9.2, derived from the logo's #154150):
`--ink-deep #0B2028` text · `--brand #154150` structure · `--brand-soft #3B6B78` hover · `--enamel #FBFAF8` page · `--porcelain #ECE9E4` second plane · `--chrome #9FB0B4` reserved for the signature only. Two colours + neutrals. Nothing else.

**Type** (open-licence route, self-hosted, latin-ext subsets):
- Display: **Newsreader** (optical-size variable, 400/500 + italic). High-contrast strokes echo the wordmark's modulation; the italic carries warmth without a single "friendly" cliché.
- Body/UI: **Geist** (400/500/600). Neutral wide grotesk, excellent diacritics (cariës, röntgenfoto's, praktijk­assistente).
- Data: **Fragment Mono** — opening hours, tariffs, section indices, RIZIV numbers. Data looks like data.
- Fluid scale via clamp(), ratio ≈1.25 mobile → 1.333 desktop; body measure 60–72ch; display tracking tightened −1 to −2 %.

**Layout concept:** editorial calm. A 12-col grid where content sits on an off-center axis (5/7 split) so the page never reads as a centered template; porcelain (#ECE9E4) used as a *second plane* — sections alternate enamel/porcelain with the seam marked by the orbit line (see signature), not by hairline rules.

```
┌────────────────────────────────────────────┐
│ TANDIS ◜  behandelingen praktijk …  [Maak een afspraak] │
│                                            │
│  Rustige tandzorg          ╭─────────╮     │
│  in hartje                 │ enamel  │     │
│  Antwerpen.                │ object  │◜─── chrome orbit
│  ── één zin geruststelling ╰─────────╯     │
│  [Maak een afspraak]  [Bel 03 888 68 88]   │
└────────────────────────────────────────────┘
```

**Signature:** *the tooth and the silver orbit* — already the brand's own instinct (favicon filename: "minimalist tooth with a simple silver orbit"). One enamel-material 3D object (Three.js, MeshPhysicalMaterial w/ transmission, RoomEnvironment lighting — no HDRI download, no chrome-ball cliché) with a single thin chrome ring in slow orbit. Scroll advances the orbit a few degrees; mouse parallax in millimetres. The orbit line escapes the canvas as an SVG arc that becomes the section divider motif. Everything else on the page stays still.

Two prototypes per brief §9.5, decided by perf + quality on the real page:
- **A. WebGL object** (above) — lazy after LCP, DPR≤2, paused off-screen, ≤320 KB gzip chunk.
- **B. Type-led glyph hero** — the logo's tooth-glyph as a large inline SVG; chrome orbit drawn as an animated SVG ellipse (dashoffset); zero WebGL.
Fallback for both: static render (Higgsfield still of the same object language) under `prefers-reduced-motion`, `deviceMemory < 4`, or no-WebGL.

**Motion:** one orchestrated load sequence (logo glyph → headline lines → CTA → object fades in last, after LCP). Scroll: sections *settle* (8–12 px translate + fade, once, `once:true`), nothing loops, nothing parallaxes except the object's millimetre drift. `prefers-reduced-motion` = everything static, orbit frozen at its most flattering angle.

## Pass 2 — critique against the anti-generic gate

1. **Cream+serif+terracotta cluster?** No — page is #FBFAF8 (cold-warm white, deliberately not cream), accent is deep petrol, no terracotta anywhere. The serif is confined to display sizes; body is grotesk. *Kept, consciously.*
2. **Dark+acid accent?** Absent. The one dark surface (footer, ink-deep) uses chrome text — the orbit motif closing the page — not an acid accent. *Added in pass 2: footer as the "night" plane so the site has a floor.*
3. **Broadsheet hairlines?** Pass 1 had hairline rules between sections. **Changed:** section seams are marked by the orbit arc motif or a plane change instead; hairlines survive only inside the tariff table where they are data, not decoration.
4. **Numbered markers?** Only on `/eerste-afspraak` where the content genuinely is a sequence (stap 1–4 of a first visit). Treatment cards get *no* numbers — treatments are not a sequence.
5. **Generic dental tells** (sparkle icons, gradient teal blobs, stock smiling woman): banned. Iconography = thin-stroke SVG drawn in the orbit's line weight.
6. **Chanel rule — accessory removed:** the custom cursor idea from the brief's motif list. A medical site earns nothing from a cursor gimmick; the orbit already recurs in loader → hero → dividers → favicon.

**Boldness budget spent on:** the enamel object + orbit line as the *only* expressive system. Type, spacing, copy stay disciplined.

## UX floor (ui-ux-pro-max gates, non-negotiable)
44×44 targets · visible :focus-visible rings (2px brand on enamel, chrome on ink) · one H1/page · labels never placeholder-only · sticky mobile bar (Bel / Maak een afspraak) with safe-area-inset and content padding reserve · contrast: ink on enamel 15.4:1, brand on enamel 8.7:1, chrome only ≥24 px or decorative · `min-h-dvh` · no horizontal scroll at 320 px (hyphens on `wortelkanaalbehandeling`-class compounds).
