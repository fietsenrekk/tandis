# RUNBOOK — Tandis site (voor de volgende ontwikkelaar)

## Wat dit is
Statische meertalige-klare site, geen framework, geen CMS, geen build-dependencies behalve `sh` (Git Bash), `node` (alleen voor content-generatie) en optioneel `ffmpeg` (asset-encodes).

## Dagelijkse wijzigingen
1. **Tekst op een behandel-/juridische/faq-pagina**: bewerk `content/**/*.md`, dan:
   ```
   node partials/gen-pages.mjs && sh partials/build.sh
   ```
2. **Tekst op home/praktijk/team/contact**: bewerk `partials/src-*.html`, dan `sh partials/build.sh`.
3. **Openingsuren**: 3 plaatsen — `partials/footer.html`, `partials/src-index.html`/`src-contact.html` (dl-blokken) en `assets/js/config.js` (HOURS, voert de "nu open"-indicator). Ook de JSON-LD in `partials/src-index.html` (openingHoursSpecification).
4. **Doctena-URL wijzigt**: `partials/build.sh` (BOOKING_URL) + `assets/js/config.js`. Rebuild.
5. **Telefoonnummer wijzigt**: `partials/build.sh` (TEL_HREF/TEL_TEXT) + `config.js` + JSON-LD in src-index. Rebuild.

⚠️ Run `sh partials/build.sh` altijd **vanuit de map `tandis/`** (relatieve paden; elders = lege bestanden).

## Preview lokaal
`powershell -File ../serve-tandis.ps1` (poort 4204) of de "tandis"-configuratie in `.claude/launch.json`.

## Deploy
Output = de hele map minus `partials/`, `content/`, `docs/`, `assets/source/`, `assets/processed/`.
Elke statische host werkt. Vereisten:
- `/pad/` → `/pad/index.html` (standaard bij Pages/Netlify/Cloudflare)
- 404 → `404.html`
- HTTPS + HTTP→HTTPS redirect
- gzip/brotli aan (fonts zijn al gecomprimeerd)
- Aanrader-headers: `Cache-Control: public,max-age=31536000,immutable` op `assets/**`, korte cache op HTML.
Staging kan identiek aan Bravo Dent: publieke GitHub-repo + GitHub Pages (alle paden zijn relatief; werkt onder een subpad). Canonicals wijzen al naar https://tandis.be/ zodat staging niet als hoofdversie wordt geïndexeerd.

## Analytics (optioneel, uit bij launch)
`assets/js/config.js` → ANALYTICS_DOMAIN + een EU-gehost cookieloos script (Plausible/Umami) toevoegen in `partials/footer.html`. Het event `booking_cta_click` (met `location`-property) wordt al overal afgevuurd via `window.TANDIS.track`.

## Asset-pipeline (alleen bij nieuwe beelden)
Bron → `assets/source/` → verwerk (upscale/crop) → `ffmpeg` naar AVIF/WebP/JPG in `assets/img/` → registreer in `assets/source/assets.manifest.json`. Videobestanden: H.264, `-movflags +faststart`, poster-frame apart.

## Wat er bewust NIET is
- Geen cookiebanner: de site zet geen cookies en laadt niets van derden vóór een gebruikersklik (kaart) of uitgaande klik (Doctena). Voeg je tóch third-party scripts toe, dan moet er een CMP bij.
- Geen contactformulier-backend: zie CLIENT_ACTIONS #10.
