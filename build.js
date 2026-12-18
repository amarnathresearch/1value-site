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
// Version stamp for CSS/JS URLs so browsers fetch new copies after each deploy
const ASSET_V = require("crypto").createHash("sha1").update(["src/app.js","src/styles.css"].map(f => fs.readFileSync(path.join(__dirname, f), "utf8")).join("") + Date.now()).digest("hex").slice(0, 10);
const vm = require("vm");

const SITE = "https://1value.in";   // your domain
const BASE = "";                    // leave empty when the site lives at the domain root
const GOATCOUNTER = "";                   // your GoatCounter code, e.g. "onevalue" for onevalue.goatcounter.com. Empty = no counting
const SHOW_VIEWS_FROM = 100;        // hide a page's view count until it reaches this number
const LANGS = ["en"];               // Languages to publish. Add "ta" to publish Tamil pages again.
const EXTRA_SECTIONS = false;       // Companies and Movies pages remain disabled.
const MEDIA_SECTION = true;         // Publish the media directory and profiles.
const OUT = process.env.OUT ? path.resolve(process.env.OUT) : path.join(__dirname, "site");
const SRC = path.join(__dirname, "src");

/* Load data and app code into one sandbox, the same way the browser does */
const ctx = {console};
vm.createContext(ctx);
/* Stories can also live in separate files in src/stories/ (one file per batch). They are added after data.js.
   BATCH=src/stories/x.js checks only that one extra file (used when several people write at the same time). */
const STORY_DIR = path.join(SRC, "stories");
const storyFiles = process.env.BATCH ? [path.resolve(process.env.BATCH)]
  : (fs.existsSync(STORY_DIR) ? fs.readdirSync(STORY_DIR).filter(f => f.endsWith(".js")).sort().map(f => path.join(STORY_DIR, f)) : []);
const MLA_DATA_FILE = path.join(SRC, "mlas.js");
const MLA_AUDIT_FILE = path.join(SRC, "mla-education-audit.js");
const DATA_JS_BASE = [fs.readFileSync(path.join(SRC, "data.js"), "utf8")]
  .concat(storyFiles.map(f => `\n/* ---- ${path.basename(f)} ---- */\n` + fs.readFileSync(f, "utf8")))
  .concat(fs.existsSync(MLA_DATA_FILE) ? [`\n/* ---- Tamil Nadu MLA directory ---- */\n` + fs.readFileSync(MLA_DATA_FILE, "utf8")] : [])
  .concat(fs.existsSync(MLA_AUDIT_FILE) ? [`\n/* ---- Tamil Nadu MLA education audit register ---- */\n` + fs.readFileSync(MLA_AUDIT_FILE, "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "mla-disclosures.js")) ? [`\n/* ---- MLA election affidavit disclosures ---- */\n` + fs.readFileSync(path.join(SRC, "mla-disclosures.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "iasips.js")) ? [`\n/* ---- Tamil Nadu IAS and IPS directory ---- */\n` + fs.readFileSync(path.join(SRC, "iasips.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "people-merges.js")) ? [`\n/* ---- People merges (one person, one profile) ---- */\n` + fs.readFileSync(path.join(SRC, "people-merges.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "court-watch.js")) ? [`\n/* ---- Court Watch listings and orders ---- */\n` + fs.readFileSync(path.join(SRC, "court-watch.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "story-photos.js")) ? [`\n/* ---- Story photos ---- */\n` + fs.readFileSync(path.join(SRC, "story-photos.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "questions-ta.js")) ? [`\n/* ---- Tamil for open questions ---- */\n` + fs.readFileSync(path.join(SRC, "questions-ta.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "investigations.js")) ? [`\n/* ---- Investigation questions ---- */\n` + fs.readFileSync(path.join(SRC, "investigations.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "timeline-questions.js")) ? [`\n/* ---- Timeline questions ---- */\n` + fs.readFileSync(path.join(SRC, "timeline-questions.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "legal-statuses.js")) ? [`\n/* ---- Legal status of people in stories ---- */\n` + fs.readFileSync(path.join(SRC, "legal-statuses.js"), "utf8")] : [])
  .concat(fs.existsSync(path.join(SRC, "story-merges.js")) ? [`\n/* ---- Story merge redirects ---- */\n` + fs.readFileSync(path.join(SRC, "story-merges.js"), "utf8")] : [])
  .join("\n");
// Photos kept in the repo: src/photos/<person key>.jpg|jpeg|png|webp replaces that person's photo link.
// Keep the credit and licence in the person's photo field in the data.
const PHOTO_DIR = path.join(SRC, "photos");
const LOCAL_PHOTOS = fs.existsSync(PHOTO_DIR) ? fs.readdirSync(PHOTO_DIR).filter(f => /\.(jpe?g|png|webp)$/i.test(f)) : [];
const DATA_JS = DATA_JS_BASE + (LOCAL_PHOTOS.length ? "\n/* ---- photos in src/photos ---- */\n" + LOCAL_PHOTOS.map(f => {
  const key = f.replace(/\.[^.]+$/, "");
  return `if (PEOPLE[${JSON.stringify(key)}]) PEOPLE[${JSON.stringify(key)}].photo = Object.assign({}, PEOPLE[${JSON.stringify(key)}].photo, {src: "/photos/${f}"});`;
}).join("\n") + "\n" : "");
vm.runInContext(DATA_JS, ctx, {filename: "data.js"});
if (fs.existsSync(path.join(SRC, "watchlist.js"))) vm.runInContext(fs.readFileSync(path.join(SRC, "watchlist.js"), "utf8"), ctx, {filename: "watchlist.js"});
if (MEDIA_SECTION && fs.existsSync(path.join(SRC, "media.js"))) vm.runInContext(fs.readFileSync(path.join(SRC, "media.js"), "utf8"), ctx, {filename: "media.js"});
if (MEDIA_SECTION && fs.existsSync(path.join(SRC, "media-archive.js"))) vm.runInContext(fs.readFileSync(path.join(SRC, "media-archive.js"), "utf8"), ctx, {filename: "media-archive.js"});
(EXTRA_SECTIONS ? ["companies.js", "movies.js"] : []).forEach(f => { if (fs.existsSync(path.join(SRC, f))) vm.runInContext(fs.readFileSync(path.join(SRC, f), "utf8"), ctx, {filename: f}); });
vm.runInContext(fs.readFileSync(path.join(SRC, "app.js"), "utf8"), ctx, {filename: "app.js"});
const A = ctx.OneValue, STORIES = ctx.STORIES, PEOPLE = ctx.PEOPLE;
A.setBase(BASE);
A.setToday(new Date().toISOString().slice(0, 10));

/* Check the data before building, so mistakes are caught early */
const problems = [];
const seenUid = new Set(), seenStoryIds = new Set(), seenStorySlugs = new Set();
STORIES.forEach(s => {
  if (s.added && !/^\d{4}-\d{2}-\d{2}$/.test(s.added)) problems.push(`Story ${s.id}: "added" must be a date like 2026-12-06`);
  ["id","uid","slug","scope","status","title","summary","updates"].forEach(k => { if (!s[k]) problems.push(`Story ${s.id || "?"}: missing "${k}"`); });
  if (s.scope === "national" && s.state && !A.STATES[s.state]) problems.push(`Story ${s.id}: unknown state "${s.state}" (use a key like "kerala", "uttar-pradesh", "delhi")`);
  if (seenUid.has(s.uid)) problems.push(`Story ${s.id}: uid ${s.uid} is used twice`);
  seenUid.add(s.uid);
  if (seenStoryIds.has(s.id)) problems.push(`Story id "${s.id}" is used more than once`);
  seenStoryIds.add(s.id);
  if (seenStorySlugs.has(s.slug)) problems.push(`Story slug "${s.slug}" is used more than once`);
  seenStorySlugs.add(s.slug);
  if (s.slug && !/^[a-z0-9-]+$/.test(s.slug)) problems.push(`Story ${s.id}: slug may only use a-z, 0-9 and "-"`);
  if (s.uid && !/^(TN|IN|WD)-\d{4}-\d{3}$/.test(s.uid)) problems.push(`Story ${s.id}: uid must look like TN-2026-001, IN-2026-001 or WD-2026-001`);
  const seenN = new Set();
  (s.updates || []).forEach(u => {
    if (!Number.isInteger(u.n) || u.n < 1) problems.push(`Story ${s.id}, update ${u.date}: needs a number n (1, 2, 3...)`);
    else if (seenN.has(u.n)) problems.push(`Story ${s.id}: update number ${u.n} is used twice`);
    seenN.add(u.n);
  });
  (s.updates || []).forEach((u, i) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(u.date || "")) problems.push(`Story ${s.id}, update ${i+1}: bad date "${u.date}"`);
    if (!u.sources || !u.sources.length) problems.push(`Story ${s.id}, update ${u.date}: no sources`);
    [u.person, ...(u.mentions || []), ...((u.sides || []).map(x => x.person))].filter(Boolean)
      .forEach(p => { if (!PEOPLE[p]) problems.push(`Story ${s.id}, update ${u.date}: unknown person "${p}"`); });
  });
});
const seenNum = new Set();
Object.entries(PEOPLE).forEach(([id, p]) => {
  if (!p.slug || !/^[a-z0-9-]+$/.test(p.slug)) problems.push(`Person ${id}: needs a slug using only a-z, 0-9 and "-"`);
  if (!Number.isInteger(p.num)) problems.push(`Person ${id}: needs a number "num", e.g. 1013`);
  else if (seenNum.has(p.num)) problems.push(`Person ${id}: number ${p.num} is used twice`);
  seenNum.add(p.num);
});
/* Duplicate-identity guards. Names are compared conservatively: punctuation and spacing
   do not create a second identity. Similar names are never merged automatically. */
const normalizedPersonName = value => String(value || "").normalize("NFKC").toLocaleLowerCase("en")
  .replace(/[^a-z0-9]+/g, "");
const peopleByName = new Map(), identityReviewCandidates = [];
Object.entries(PEOPLE).forEach(([id, person]) => {
  const name = normalizedPersonName(person.name && (person.name.en || person.name));
  if (!name) problems.push(`Person ${id}: missing a usable English display name`);
  else if (peopleByName.has(name)) identityReviewCandidates.push(`"${person.name.en || person.name}" appears as "${peopleByName.get(name)}" and "${id}"`);
  else peopleByName.set(name, id);
});
if (identityReviewCandidates.length) {
  console.warn("Identity review candidates (not auto-merged; may be namesakes):");
  identityReviewCandidates.forEach(item => console.warn(" - " + item));
}
const mlaIds = new Set(), mlaSeats = new Set();
(ctx.TN_MLA_DIRECTORY || []).forEach(row => {
  if (!row.id) problems.push("MLA directory row is missing an id");
  else if (mlaIds.has(row.id)) problems.push(`MLA directory id "${row.id}" is used more than once`);
  else mlaIds.add(row.id);
  const seat = String(row.seat || "").normalize("NFKC").toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, "");
  if (!seat) problems.push(`MLA directory row ${row.id || "?"} is missing a constituency`);
  else if (mlaSeats.has(seat)) problems.push(`MLA constituency "${row.seat}" appears more than once`);
  else mlaSeats.add(seat);
});
const officerData = ctx.TN_OFFICER_DATA || {};
["ias", "ips"].forEach(cadre => {
  const seen = new Set();
  (officerData[cadre] || []).forEach(row => {
    const id = row && row[0];
    if (!id) problems.push(`${cadre.toUpperCase()} directory row is missing an id`);
    else if (seen.has(id)) problems.push(`${cadre.toUpperCase()} directory id "${id}" is used more than once`);
    else seen.add(id);
  });
});
/* Companies and media: unique numbers and slugs */
(ctx.MOVIES || []).forEach(m => (m.critics || []).forEach(c => { if (!c.u || typeof c.r !== "number" || c.r < 0 || c.r > 5) problems.push(`Movie ${m.slug}: each critic needs a link and a rating from 0 to 5`); }));
[["Company", ctx.COMPANIES || [], 2001], ["Media", ctx.MEDIA || [], 3001], ["Movie", ctx.MOVIES || [], 4001]].forEach(([label, list, from]) => {
  const nums = new Set();
  list.forEach(x => {
    if (!Number.isInteger(x.num) || x.num < from) problems.push(`${label} ${x.slug || "?"}: needs a number "num" from ${from} upwards`);
    else if (nums.has(x.num)) problems.push(`${label} ${x.slug}: number ${x.num} is used twice`);
    nums.add(x.num);
    if (!x.slug || !/^[a-z0-9-]+$/.test(x.slug)) problems.push(`${label} ${x.num}: slug may only use a-z, 0-9 and "-"`);
    (x.figures || []).forEach(f => { if (!f.sources || !f.sources.length) problems.push(`${label} ${x.slug}, ${f.fy}: figures need a source`); });
    (x.cases || []).forEach(c => { if (!c.sources || !c.sources.length) problems.push(`${label} ${x.slug}, case ${c.date}: needs a source`); });
    (x.stories || []).forEach(id => { if (!STORIES.find(s => s.id === id)) problems.push(`${label} ${x.slug}: unknown story "${id}"`); });
  });
});
/* Conservative story-identity audit. These are review warnings, never automatic merges. */
const storyTokens = value => new Set(String(value || "").normalize("NFKC").toLocaleLowerCase("en")
  .replace(/[^a-z0-9]+/g, " ").split(/\s+/)
  .filter(w => w.length > 2 && !["the","and","for","from","with","that","this","into","over","under","after","before","what","when","where","who","how","has","have","are","was","were","will","their","about","tamil","nadu","india","supreme","court"].includes(w)));
const dice = (a,b) => { const A=storyTokens(a),B=storyTokens(b); if(!A.size||!B.size)return 0; let n=0; A.forEach(w=>{if(B.has(w))n++;}); return 2*n/(A.size+B.size); };
const storyReviewCandidates=[];
for(let i=0;i<STORIES.length;i++)for(let j=i+1;j<STORIES.length;j++){
  const a=STORIES[i],b=STORIES[j],titleScore=dice(a.title&&a.title.en,b.title&&b.title.en),summaryScore=dice(a.summary&&a.summary.en,b.summary&&b.summary.en);
  if(titleScore>=0.58||(titleScore>=0.42&&summaryScore>=0.48))
    storyReviewCandidates.push(`${a.uid} "${a.title.en}" ↔ ${b.uid} "${b.title.en}" (title ${titleScore.toFixed(2)}, summary ${summaryScore.toFixed(2)})`);
}
if(storyReviewCandidates.length){console.warn("Possible duplicate story records — editorial review required:");storyReviewCandidates.forEach(x=>console.warn(" - "+x));}
(ctx.STORY_REDIRECTS || []).forEach(r => {
  if(!r.uid||!r.slug||!STORIES.some(s=>s.id===r.to))problems.push(`Invalid story redirect for ${r.uid||"unknown"}: target ${r.to||"missing"}`);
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
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T39PW2BG');</script>
<!-- End Google Tag Manager -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<link rel="canonical" href="${url(self)}">
${LANGS.includes("ta") ? `<link rel="alternate" hreflang="en" href="${url(pathEn)}">
<link rel="alternate" hreflang="ta" href="${url(pathTa)}">
<link rel="alternate" hreflang="x-default" href="${url(pathEn)}">` : ""}
<meta property="og:site_name" content="1value">
<meta property="og:type" content="${meta.type === "article" ? "article" : meta.type === "profile" ? "profile" : "website"}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${url(self)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:locale" content="${lang === "ta" ? "ta_IN" : "en_IN"}">
${LANGS.includes("ta") ? `<meta property="og:locale:alternate" content="${lang === "ta" ? "en_IN" : "ta_IN"}">` : ""}
${extra}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${ogImage}">
${[meta.jsonld, meta.breadcrumb].filter(Boolean).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
<link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${BASE}/assets/apple-touch-icon.png">

<meta name="theme-color" content="#F7F6F2">
<link rel="preconnect" href="https://thumb.wikimedia.org" crossorigin>
<link rel="dns-prefetch" href="https://thumb.wikimedia.org">
<link rel="stylesheet" href="${BASE}/assets/styles.css?v=${ASSET_V}">
</head>
<body data-page="${kind}" data-id="${esc(id || "")}" data-lang="${lang}" data-base="${BASE}" data-gc="${GOATCOUNTER}" data-gcmin="${SHOW_VIEWS_FROM}">
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T39PW2BG"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<header>${A.renderHeader(kind, alt)}</header>
<main class="wrap" id="app">${body}</main>
<footer>${A.renderFooter()}</footer>
<script src="${BASE}/assets/data.js?v=${ASSET_V}"></script>
${["home", "search", "coming"].includes(kind) ? `<script src="${BASE}/assets/watchlist.js"></script>` : ""}
${EXTRA_SECTIONS && ["search", "companies", "company"].includes(kind) ? `<script src="${BASE}/assets/companies.js"></script>` : ""}
${MEDIA_SECTION ? `<script src="${BASE}/assets/media.js"></script><script src="${BASE}/assets/media-archive.js"></script>` : ""}
${EXTRA_SECTIONS && ["search", "movies", "movie"].includes(kind) ? `<script src="${BASE}/assets/movies.js"></script>` : ""}
<script src="${BASE}/assets/app.js?v=${ASSET_V}"></script>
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
["watchlist.js", ...(EXTRA_SECTIONS ? ["companies.js", "movies.js"] : []), ...(MEDIA_SECTION ? ["media.js", "media-archive.js"] : []), "app.js", "styles.css", "favicon.svg", "og-default.png", "apple-touch-icon.png"]
  .filter(f => fs.existsSync(path.join(SRC, f)))
  .forEach(f => fs.copyFileSync(path.join(SRC, f), path.join(OUT, "assets", f)));
fs.writeFileSync(path.join(OUT, "assets", "data.js"), DATA_JS);
fs.cpSync(path.join(SRC, "fonts"), path.join(OUT, "assets", "fonts"), {recursive: true});
// Drawn covers for stories without a licensed photograph (src/covers.js)
{ const cv = {}; vm.runInContext(fs.readFileSync(path.join(SRC, "covers.js"), "utf8"), vm.createContext(cv), {filename: "covers.js"});
  fs.mkdirSync(path.join(OUT, "assets", "covers"), {recursive: true});
  const missing = Object.keys(cv.STORY_COVERS).filter(uid => !STORIES.some(s => s.uid === uid));
  if (missing.length) console.warn("covers.js lists unknown stories: " + missing.join(", "));
  STORIES.forEach(s => fs.writeFileSync(path.join(OUT, "assets", "covers", s.uid.toLowerCase() + ".svg"), cv.coverSvg(cv.coverTheme(s)))); }
if (fs.existsSync(path.join(SRC, "photos"))) fs.cpSync(path.join(SRC, "photos"), path.join(OUT, "photos"), {recursive: true});

const urls = [];
for (const lang of LANGS) {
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
  add("courtwatch", "", () => A.renderCourtWatch());
  add("about", "", () => A.renderAbout());
  if (ctx.WATCHLIST) add("coming", "", () => A.renderComing());
  add("search", "", () => A.renderSearch(""));
  STORIES.forEach(s => add("story", s.id, () => A.renderStory(s.id)));
  Object.keys(PEOPLE).forEach(pid => add("person", pid, () => A.renderPerson(pid)));
  if (ctx.COMPANIES) { add("companies", "", () => A.renderCompanies()); ctx.COMPANIES.forEach(c => add("company", String(c.num), () => A.renderCompany(c.num))); }
  if (ctx.MOVIES) { add("movies", "", () => A.renderMovies()); ctx.MOVIES.forEach(m => add("movie", String(m.num), () => A.renderMovie(m.num))); }
  if (ctx.MEDIA) { add("medialist", "", () => A.renderMediaList()); ctx.MEDIA.forEach(m => add("media", String(m.num), () => A.renderMedia(m.num))); }
}

/* Short addresses (/story/tn-2026-001/ and /person/1002/) forward to the full address */
function redirect(target) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>1value</title>
<link rel="canonical" href="${SITE}${target}"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.hash)</script></head>
<body><a href="${target}">${target}</a></body></html>
`;
}
for (const lang of LANGS) {
  A.setLang(lang);
  const pre = lang === "ta" ? "/ta" : "";
  STORIES.forEach(s => write(pre + A.storyShortPath(s), redirect(BASE + pre + A.storyPath(s))));
  (ctx.STORY_REDIRECTS || []).forEach(r => {
    const target = STORIES.find(s => s.id === r.to);
    if (!target) return;
    const to = BASE + pre + A.storyPath(target), oldUid = String(r.uid).toLowerCase();
    write(`${pre}/story/${oldUid}/`, redirect(to));
    write(`${pre}/story/${oldUid}/${r.slug}/`, redirect(to));
  });
  Object.keys(PEOPLE).forEach(id => write(pre + A.personShortPath(id), redirect(BASE + pre + A.personPath(id))));
  /* old addresses: merged duplicate profiles and slugs from earlier builds */
  (ctx.PEOPLE_REDIRECTS || []).forEach(r => { if (!PEOPLE[r.to]) return; const to = BASE + pre + A.personPath(r.to);
    [r.slug].concat(r.oldSlugs || []).forEach(sl => write(`${pre}/person/${r.num}/${sl}/`, redirect(to))); write(`${pre}/person/${r.num}/`, redirect(to)); });
  Object.keys(PEOPLE).forEach(id => (PEOPLE[id].oldSlugs || []).forEach(sl => { if (sl !== PEOPLE[id].slug) write(`${pre}/person/${PEOPLE[id].num}/${sl}/`, redirect(BASE + pre + A.personPath(id))); }));
  (ctx.COMPANIES || []).forEach(c => write(`${pre}/company/${c.num}/`, redirect(BASE + pre + A.companyPath(c))));
  (ctx.MOVIES || []).forEach(m => write(`${pre}/movie/${m.num}/`, redirect(BASE + pre + A.moviePath(m))));
  (ctx.MEDIA || []).forEach(m => write(`${pre}/media/${m.num}/`, redirect(BASE + pre + A.mediaPath(m))));
}

/* Preserve the former A. Radhika profile URL after consolidating the identity. */
write("/person/1713/tn-ips-a-radhika/", redirect(BASE + "/person/1045/a-radhika/"));
write("/person/1713/", redirect(BASE + "/person/1045/a-radhika/"));

/* Old Tamil addresses (/ta/...) forward to the English page when Tamil is switched off */
if (!LANGS.includes("ta")) {
  A.setLang("en");
  const taPaths = ["/", "/people/", "/about/", "/search/", "/coming-up/"]
    .concat(STORIES.map(s => A.storyPath(s)), STORIES.map(s => A.storyShortPath(s)), ["/court-watch/"]).concat((ctx.STORY_REDIRECTS || []).flatMap(r => [`/story/${String(r.uid).toLowerCase()}/`, `/story/${String(r.uid).toLowerCase()}/${r.slug}/`]))
    .concat(Object.keys(PEOPLE).map(id => A.personPath(id)), Object.keys(PEOPLE).map(id => A.personShortPath(id)));
  taPaths.forEach(p => write("/ta" + p, redirect(BASE + p)));
}

/* Public MLA education audit register: every sitting directory entry has a workflow row; media leads remain unverified. */
if (ctx.MLA_EDUCATION_AUDIT_RECORDS) {
  const rows = ctx.MLA_EDUCATION_AUDIT_RECORDS;
  const statusLabel = {affidavit_pending_capture:"Affidavit not yet captured / reviewed",media_lead:"Media-reported lead — primary verification pending",clarification_needed:"Clarification needed — not a proven discrepancy",verified:"Independently verified",discrepancy:"Evidence-based discrepancy — response pending",resolved:"Resolved / corrected"};
  const rowHtml = rows.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(r.constituency)}</td><td>${esc(r.portfolio||"MLA")}</td><td>${esc(r.affidavitQualification||"—")}</td><td>${esc(r.publicClaim||"No discrepancy recorded")}</td><td>${esc(statusLabel[r.auditStatus]||r.auditStatus)}</td><td>${(r.sources||[]).map(u=>`<a href="${esc(u)}" rel="noopener" target="_blank">Source</a>`).join(" · ")}</td></tr>`).join("");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tamil Nadu MLA Education Affidavit Audit | 1value</title><meta name="description" content="Evidence-led audit register of Tamil Nadu MLAs’ education declarations in election affidavits."><link rel="stylesheet" href="/assets/styles.css"></head><body><header><nav><a href="/">1value</a> / Accountability audit</nav></header><main class="wrap"><h1>Tamil Nadu MLA education affidavit audit</h1><p>Working register of the 2026 elected-member directory. This is an audit tracker, not a list of proven fake qualifications. Most entries have not yet been individually captured or verified. Missing online information is not proof of fraud.</p><p><strong>Register entries: ${rows.length}</strong> · Source archive: <a href="https://affidavit.eci.gov.in/">ECI candidate affidavits</a> · <a href="https://www.myneta.info/TamilNadu2026/">ADR/MyNeta 2026</a> · <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2248930&lang=1&reg=3">ECINET KYC & Form 26 info</a></p><label for="audit-search">Search MLA or constituency</label><input id="audit-search" type="search" placeholder="Name, constituency…" style="width:100%;padding:10px;margin:8px 0 16px"><div style="overflow-x:auto"><table><thead><tr><th>MLA</th><th>Constituency</th><th>Portfolio</th><th>Affidavit qualification / reported detail</th><th>Public claim / audit note</th><th>Status</th><th>Sources</th></tr></thead><tbody id="audit-rows">${rowHtml}</tbody></table></div><p><strong>Status key:</strong> Affidavit pending capture; media lead; clarification needed; independently verified; evidence-based discrepancy; resolved. The current 7 media leads come from one news report and require primary affidavit and original claim review. Each case must include response opportunity before any serious allegation is published.</p><p>Methodology: obtain original Form 26; transcribe exactly; verify awarding institution/course and award year through official records; compare with attributable public claims; seek comment; record source, date and outcome. Status updates must be evidence-linked.</p><script>const q=document.getElementById("audit-search");q.addEventListener("input",()=>{const v=q.value.toLowerCase();document.querySelectorAll("#audit-rows tr").forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(v));});</script></main><footer><p>1value · Every update links to its sources.</p></footer></body></html>`;
  write("/mla-education-audit/", html);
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
