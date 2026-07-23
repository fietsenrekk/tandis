// Generates src-*.html partials from content/*.md. Run from tandis/ root: node partials/gen-pages.mjs
// Hand-crafted pages (index, behandelingen, praktijk, team, contact, 404) are NOT generated here.
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://tandis.be/";
const OG_IMG = SITE + "assets/img/og-tandis.jpg";

function fm(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  m[1].split("\n").forEach((l) => {
    const i = l.indexOf(":");
    if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  });
  return { meta, body: md.slice(m[0].length) };
}

const LINKMAP = {
  "/tarieven": "{{ROOT}}tarieven-en-terugbetaling/",
  "/tarieven-en-terugbetaling": "{{ROOT}}tarieven-en-terugbetaling/",
  "/eerste-afspraak": "{{ROOT}}eerste-afspraak/",
  "/juridisch/privacy": "{{ROOT}}juridisch/privacy/",
  "/juridisch/cookies": "{{ROOT}}juridisch/cookies/",
  "/behandelingen": "{{ROOT}}behandelingen/",
  "/contact": "{{ROOT}}contact/",
  "/faq": "{{ROOT}}faq/"
};

function inline(t) {
  return t
    .replace(/&(?![a-z]+;)/g, "&amp;")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, a, b) => {
      const href = LINKMAP[b.replace(/\/$/, "")] || b;
      return `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${a}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\b03 888 68 88\b/g, '<a href="{{TEL_HREF}}">{{TEL_TEXT}}</a>')
    .replace(/\b0903 39 969\b/g, '<a href="tel:090339969">0903 39 969</a>')
    .replace(/info@tandis\.be/g, '<a href="mailto:info@tandis.be">info@tandis.be</a>');
}

function mdToHtml(body) {
  const out = [];
  const lines = body.split("\n");
  let list = false, para = [];
  const flush = () => {
    if (para.length) { out.push(`<p>${inline(para.join(" "))}</p>`); para = []; }
  };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (/^# /.test(l)) continue; // page h1 handled by template
    if (/^## /.test(l)) { flush(); if (list) { out.push("</ul>"); list = false; } out.push(`<h2>${inline(l.slice(3))}</h2>`); continue; }
    if (/^[-*] /.test(l)) { flush(); if (!list) { out.push("<ul>"); list = true; } out.push(`<li>${inline(l.slice(2))}</li>`); continue; }
    if (l === "") { flush(); if (list) { out.push("</ul>"); list = false; } continue; }
    para.push(l);
  }
  flush(); if (list) out.push("</ul>");
  return out.join("\n");
}

function head(meta, path, { jsonld = [], depth }) {
  const url = SITE + path;
  const crumbs = [{ name: "Home", item: SITE }];
  if (depth === 2) {
    const seg = path.split("/")[0];
    const names = { behandelingen: "Behandelingen", juridisch: "Juridisch" };
    if (seg === "behandelingen") crumbs.push({ name: names[seg], item: SITE + seg + "/" });
  }
  crumbs.push({ name: meta.title, item: url });
  const bc = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item }))
  };
  const ld = [bc, ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  return `<!DOCTYPE html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${meta.meta_title}</title>
<meta name="description" content="${meta.meta_description}">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="nl_BE">
<meta property="og:type" content="website">
<meta property="og:title" content="${meta.meta_title}">
<meta property="og:description" content="${meta.meta_description}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Tandis">
<meta property="og:image" content="${OG_IMG}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{{ROOT}}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{{ROOT}}assets/img/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="{{ROOT}}assets/fonts/newsreader-var-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="{{ROOT}}assets/fonts/geist-var-latin.woff2" crossorigin>
<link rel="stylesheet" href="{{ROOT}}assets/css/style.css">
<link rel="preconnect" href="https://www.doctena.be">
${ld}
</head>
<body data-root="{{ROOT}}">
<!--NAV-->
<main id="main">`;
}

const FOOT = `</main>
<!--STICKY-->
<!--FOOT-->
</body>
</html>`;

const crumbHtml = (items) => `<nav class="breadcrumb" aria-label="Kruimelpad"><ol>${items
  .map((c) => (c.href ? `<li><a href="${c.href}">${c.name}</a></li>` : `<li aria-current="page">${c.name}</li>`))
  .join("")}</ol></nav>`;

const asideCard = `
<aside class="article-aside">
  <div class="aside-card">
    <h2>Afspraak maken</h2>
    <p style="font-size:var(--fs-small);color:var(--brand-soft)">Online via Doctena, of bel ons tijdens de openingsuren.</p>
    <a class="btn btn-primary" href="{{BOOKING_URL}}" target="_blank" rel="noopener noreferrer" data-booking data-loc="treatment-aside">Maak een afspraak<span class="btn-ext" aria-hidden="true">↗</span><span class="visually-hidden">(opent in Doctena, nieuw venster)</span></a>
    <a class="btn btn-ghost" href="{{TEL_HREF}}">Bel {{TEL_TEXT}}</a>
  </div>
  <div class="aside-card">
    <h2>Praktisch</h2>
    <ul class="aside-facts">
      <li><span class="k">adres</span><span class="v">Lange Gasthuisstraat 3</span></li>
      <li><span class="k">stad</span><span class="v">2000 Antwerpen</span></li>
      <li><span class="k">open</span><span class="v">ma–vr 09:00–17:00</span></li>
      <li><span class="k">telefonisch</span><span class="v">09:00–16:00</span></li>
    </ul>
  </div>
</aside>`;

/* ---------- treatments ---------- */
const treatments = ["preventie", "vullingen", "wortelkanaalbehandeling", "orthodontie", "kroon-en-brugwerk", "cosmetische-tandheelkunde"];
const srcName = { wortelkanaalbehandeling: "wortelkanaal", "kroon-en-brugwerk": "kroon", "cosmetische-tandheelkunde": "cosmetisch" };

for (const slug of treatments) {
  const { meta, body } = fm(readFileSync(`content/behandelingen/${slug}.md`, "utf8"));
  // last paragraph = CTA line
  const html = mdToHtml(body);
  const parts = html.split("\n");
  let ctaLine = "";
  if (parts[parts.length - 1].startsWith("<p>")) ctaLine = parts.pop().replace(/<\/?p>/g, "");
  const page = head(meta, `behandelingen/${slug}/`, {
    depth: 2,
    jsonld: [{
      "@context": "https://schema.org", "@type": "MedicalWebPage",
      name: meta.title, url: SITE + `behandelingen/${slug}/`, inLanguage: "nl-BE",
      about: { "@type": "MedicalProcedure", name: meta.title },
      provider: { "@id": SITE + "#dentist" }
    }]
  }) + `
<div class="container">
  <div class="page-hero">
    ${crumbHtml([{ name: "Home", href: "{{ROOT}}" }, { name: "Behandelingen", href: "{{ROOT}}behandelingen/" }, { name: meta.title }])}
    <p class="eyebrow">Behandeling</p>
    <h1>${meta.title}</h1>
  </div>
  <div class="article-grid" style="padding-bottom:var(--space-7)">
    <article class="prose">
${parts.join("\n")}
      <div class="prose-cta reveal">
        <p>${ctaLine || "Klaar om een afspraak te maken?"}</p>
        <a class="btn btn-primary" href="{{BOOKING_URL}}" target="_blank" rel="noopener noreferrer" data-booking data-loc="treatment-end">Maak een afspraak<span class="btn-ext" aria-hidden="true">↗</span><span class="visually-hidden">(opent in Doctena, nieuw venster)</span></a>
      </div>
    </article>
${asideCard}
  </div>
</div>
` + FOOT;
  writeFileSync(`partials/src-beh-${srcName[slug] || slug}.html`, page);
}

/* ---------- legal ---------- */
const legal = [
  ["privacy", "privacy"],
  ["cookies", "cookies"],
  ["algemene-voorwaarden", "voorwaarden"]
];
for (const [slug, src] of legal) {
  const { meta, body } = fm(readFileSync(`content/juridisch/${slug}.md`, "utf8"));
  const page = head(meta, `juridisch/${slug}/`, { depth: 2 }) + `
<div class="container">
  <div class="page-hero">
    ${crumbHtml([{ name: "Home", href: "{{ROOT}}" }, { name: meta.title }])}
    <p class="eyebrow">Juridisch</p>
    <h1>${meta.title}</h1>
  </div>
  <article class="prose" style="padding-bottom:var(--space-7)">
${mdToHtml(body)}
  </article>
</div>
` + FOOT;
  writeFileSync(`partials/src-${src}.html`, page);
}

/* ---------- tarieven ---------- */
{
  const { meta, body } = fm(readFileSync("content/tarieven.md", "utf8"));
  const page = head(meta, "tarieven-en-terugbetaling/", { depth: 1 }) + `
<div class="container">
  <div class="page-hero">
    ${crumbHtml([{ name: "Home", href: "{{ROOT}}" }, { name: "Tarieven & terugbetaling" }])}
    <p class="eyebrow">Praktisch</p>
    <h1>Tarieven &amp; terugbetaling</h1>
    <p class="lead">Geen verrassingen: je weet vooraf waar je aan toe bent.</p>
  </div>
  <div class="article-grid" style="padding-bottom:var(--space-7)">
    <article class="prose">
${mdToHtml(body)}
    </article>
${asideCard.replace("treatment-aside", "tarieven-aside")}
  </div>
</div>
` + FOOT;
  writeFileSync("partials/src-tarieven.html", page);
}

/* ---------- eerste afspraak (steps) ---------- */
{
  const { meta, body } = fm(readFileSync("content/eerste-afspraak.md", "utf8"));
  const sections = body.split(/^## /m);
  const intro = mdToHtml(sections[0]);
  const steps = sections.slice(1).map((s) => {
    const lines = s.split("\n");
    const title = lines[0].replace(/^\d+\.\s*/, "");
    const rest = mdToHtml(lines.slice(1).join("\n"));
    return `<li class="reveal"><h2>${title}</h2>${rest}</li>`;
  }).join("\n");
  const page = head(meta, "eerste-afspraak/", { depth: 1 }) + `
<div class="container">
  <div class="page-hero">
    ${crumbHtml([{ name: "Home", href: "{{ROOT}}" }, { name: "Je eerste afspraak" }])}
    <p class="eyebrow">Voor nieuwe patiënten</p>
    <h1>Je eerste afspraak, <em>stap voor stap</em></h1>
  </div>
  <div class="prose" style="padding-bottom:var(--space-3)">${intro}</div>
  <ol class="steps" style="padding-bottom:var(--space-5)">
${steps}
  </ol>
  <div class="prose-cta" style="max-width:var(--measure);margin-bottom:var(--space-7)">
    <p>Liever eerst gewoon kennismaken? Dat kan ook.</p>
    <a class="btn btn-primary" href="{{BOOKING_URL}}" target="_blank" rel="noopener noreferrer" data-booking data-loc="eerste-afspraak">Maak een afspraak<span class="btn-ext" aria-hidden="true">↗</span><span class="visually-hidden">(opent in Doctena, nieuw venster)</span></a>
  </div>
</div>
` + FOOT;
  writeFileSync("partials/src-eerste-afspraak.html", page);
}

/* ---------- FAQ (details + FAQPage JSON-LD) ---------- */
{
  const { meta, body } = fm(readFileSync("content/faq.md", "utf8"));
  const sections = body.split(/^## /m).slice(1);
  const qa = sections.map((s) => {
    const lines = s.split("\n");
    const q = lines[0].trim();
    const aHtml = mdToHtml(lines.slice(1).join("\n"));
    const aText = lines.slice(1).join(" ").replace(/\s+/g, " ").trim();
    return { q, aHtml, aText };
  });
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: qa.map(({ q, aText }) => ({
      "@type": "Question", name: q,
      acceptedAnswer: { "@type": "Answer", text: aText }
    }))
  };
  const page = head(meta, "faq/", { depth: 1, jsonld: [faqLd] }) + `
<div class="container">
  <div class="page-hero">
    ${crumbHtml([{ name: "Home", href: "{{ROOT}}" }, { name: "Veelgestelde vragen" }])}
    <p class="eyebrow">FAQ</p>
    <h1>Veelgestelde vragen</h1>
    <p class="lead">Staat je vraag er niet tussen? Bel ons op <a href="{{TEL_HREF}}">{{TEL_TEXT}}</a> of mail <a href="mailto:info@tandis.be">info@tandis.be</a>.</p>
  </div>
  <div class="faq-list" style="padding-bottom:var(--space-7)">
${qa.map(({ q, aHtml }) => `    <details><summary>${q}</summary><div>${aHtml}</div></details>`).join("\n")}
  </div>
</div>
` + FOOT;
  writeFileSync("partials/src-faq.html", page);
}

console.log("generated 12 src partials");
