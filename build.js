/*
  1value build script
  Run:  node build.js
  Reads src/data.js, src/app.js and src/styles.css,
  and writes the finished website into the folder "site".
  Every story and person gets its own page, in English and Tamil,
  each with its own address, title, description and share preview.
*/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SITE = "https://1value.in";   // your domain
const BASE = "";                    // leave empty when the site lives at the domain root
const GOATCOUNTER = "";                   // your GoatCounter code, e.g. "onevalue" for onevalue.goatcounter.com. Empty = no counting
const SHOW_VIEWS_FROM = 100;        // hide a page's view count until it reaches this number
const OUT = path.join(__dirname, "site");
const SRC = path.join(__dirname, "src");

/* Load data and app code into one sandbox, the same way the browser does */
const ctx = {console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(SRC, "data.js"), "utf8"), ctx, {filename: "data.js"});
vm.runInContext(fs.readFileSync(path.join(SRC, "app.js"), "utf8"), ctx, {filename: "app.js"});
const A = ctx.OneValue, STORIES = ctx.STORIES, PEOPLE = ctx.PEOPLE;
A.setBase(BASE);
A.setToday(new Date().toISOString().slice(0, 10));

/* Check the data before building, so mistakes are caught early */
const problems = [];
const seenUid = new Set();
STORIES.forEach(s => {
  ["id","uid","slug","scope","status","title","summary","updates"].forEach(k => { if (!s[k]) problems.push(`Story ${s.id || "?"}: missing "${k}"`); });
  if (seenUid.has(s.uid)) problems.push(`Story ${s.id}: uid ${s.uid} is used twice`);
  seenUid.add(s.uid);
  if (s.slug && !/^[a-z0-9-]+$/.test(s.slug)) problems.push(`Story ${s.id}: slug may only use a-z, 0-9 and "-"`);
  (s.updates || []).forEach((u, i) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(u.date || "")) problems.push(`Story ${s.id}, update ${i+1}: bad date "${u.date}"`);
    if (!u.sources || !u.sources.length) problems.push(`Story ${s.id}, update ${u.date}: no sources`);
    [u.person, ...(u.mentions || []), ...((u.sides || []).map(x => x.person))].filter(Boolean)
      .forEach(p => { if (!PEOPLE[p]) problems.push(`Story ${s.id}, update ${u.date}: unknown person "${p}"`); });
  });
});
const seenSlug = new Set();
Object.entries(PEOPLE).forEach(([id, p]) => {
  const sl = p.slug || id;
  if (!/^[a-z0-9-]+$/.test(sl)) problems.push(`Person ${id}: slug may only use a-z, 0-9 and "-"`);
  if (seenSlug.has(sl)) problems.push(`Person ${id}: slug "${sl}" is used twice`);
  seenSlug.add(sl);
});
if (problems.length) { console.error("Fix these before building:\n- " + problems.join("\n- ")); process.exit(1); }

/* Page template */
const esc = A.esc;
function page({lang, kind, id, body, meta}) {
  A.setLang(lang);
  const pathEn = BASE + meta.path, pathTa = BASE + "/ta" + meta.path;
  const self = lang === "ta" ? pathTa : pathEn;
  const alt = lang === "ta" ? pathEn : pathTa;
  const url = p => SITE + p;
  const ogImage = SITE + BASE + "/assets/og-default.png";
  const extra = meta.type === "article"
    ? `<meta property="article:published_time" content="${meta.published}">
<meta property="article:modified_time" content="${meta.modified}">` : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<link rel="canonical" href="${url(self)}">
<link rel="alternate" hreflang="en" href="${url(pathEn)}">
<link rel="alternate" hreflang="ta" href="${url(pathTa)}">
<link rel="alternate" hreflang="x-default" href="${url(pathEn)}">
<meta property="og:site_name" content="1value">
<meta property="og:type" content="${meta.type === "article" ? "article" : meta.type === "profile" ? "profile" : "website"}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${url(self)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:locale" content="${lang === "ta" ? "ta_IN" : "en_IN"}">
<meta property="og:locale:alternate" content="${lang === "ta" ? "en_IN" : "ta_IN"}">
${extra}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${ogImage}">
${[meta.jsonld, meta.breadcrumb].filter(Boolean).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#15233F"/><rect x="7" y="6" width="12" height="20" fill="#FFD84D"/><text x="13" y="23" font-family="Arial" font-weight="800" font-size="18" text-anchor="middle" fill="#15233F">1</text></svg>')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,400..800&family=Anek+Tamil:wdth,wght@75..125,400..800&family=Mukta+Malar:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${BASE}/assets/styles.css">
</head>
<body data-page="${kind}" data-id="${esc(id || "")}" data-lang="${lang}" data-base="${BASE}" data-gc="${GOATCOUNTER}" data-gcmin="${SHOW_VIEWS_FROM}">
<header>${A.renderHeader(kind, alt)}</header>
<div class="sample">${A.U("sample")}</div>
<main class="wrap" id="app">${body}</main>
<footer><div class="wrap">${A.U("foot")}</div></footer>
<script src="${BASE}/assets/data.js"></script>
<script src="${BASE}/assets/app.js"></script>
${GOATCOUNTER && kind !== "notfound" ? `<script data-goatcounter="https://${GOATCOUNTER}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : ""}
</body>
</html>
`;
}

function write(rel, html) {
  const file = path.join(OUT, rel, rel.endsWith(".html") || rel.endsWith(".xml") || rel.endsWith(".txt") ? "" : "index.html");
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, html);
}

/* Build */
fs.rmSync(OUT, {recursive: true, force: true});
fs.mkdirSync(path.join(OUT, "assets"), {recursive: true});
["data.js", "app.js", "styles.css"].forEach(f => fs.copyFileSync(path.join(SRC, f), path.join(OUT, "assets", f)));
if (fs.existsSync(path.join(SRC, "og-default.png"))) fs.copyFileSync(path.join(SRC, "og-default.png"), path.join(OUT, "assets", "og-default.png"));

const urls = [];
for (const lang of ["en", "ta"]) {
  A.setLang(lang);
  const pre = lang === "ta" ? "ta" : "";
  const add = (kind, id, render) => {
    A.setLang(lang);
    const meta = A.pageMeta(kind, id);
    write(path.join(pre, meta.path), page({lang, kind, id, body: render(), meta}));
    if (!meta.noindex) urls.push({loc: SITE + BASE + (pre ? "/ta" : "") + meta.path, lastmod: meta.modified});
  };
  add("home", "", () => A.renderHome());
  add("people", "", () => A.renderPeople());
  add("about", "", () => A.renderAbout());
  STORIES.forEach(s => add("story", s.id, () => A.renderStory(s.id)));
  Object.keys(PEOPLE).forEach(pid => add("person", pid, () => A.renderPerson(pid)));
}

/* 404 page, sitemap, robots, domain files */
A.setLang("en");
write("404.html", page({lang: "en", kind: "notfound", id: "", body: A.renderNotFound(),
  meta: {path: "/404.html", type: "website", noindex: true, title: "Page not found | 1value", description: A.U("notFound")}}));
const newest = STORIES.map(s => A.lastDate(s)).sort().slice(-1)[0];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod || newest}</lastmod></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "CNAME"), SITE.replace(/^https?:\/\//, "") + "\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

console.log(`Built ${urls.length} pages into ./site`);
urls.forEach(u => console.log("  " + u.loc));
