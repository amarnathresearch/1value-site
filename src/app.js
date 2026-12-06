/* 1value app: shared by the browser and by build.js */
(function (root) {
/* =====================================================
   1. INTERFACE TEXT (English and Tamil)
   ===================================================== */
const UI = {
  tagline:{en:"Tamil Nadu, India and the world, followed to the end",ta:"தமிழ்நாடு, இந்தியா, உலகச் செய்திகளை முடிவு வரை பின்தொடர்கிறோம்"},
  stories:{en:"Stories",ta:"செய்திகள்"},
  people:{en:"People",ta:"நபர்கள்"},
  rules:{en:"How we work",ta:"எங்கள் விதிமுறைகள்"},
  switchTo:{en:"தமிழ்",ta:"English"},
  sample:{en:"Prototype. Stories are compiled from published news reports, and every update links to its sources.",ta:"மாதிரி வடிவம். செய்திகள் வெளியான செய்தி அறிக்கைகளிலிருந்து தொகுக்கப்பட்டவை; ஒவ்வொரு புதுப்பிப்பும் அதன் மூலங்களுடன் இணைக்கப்பட்டுள்ளது."},
  foot:{en:"Every update links to its sources. To report an error or ask for a correction, write to corrections@1value.in",ta:"ஒவ்வொரு புதுப்பிப்பும் அதன் மூலங்களுடன் இணைக்கப்பட்டுள்ளது. பிழையைத் தெரிவிக்க அல்லது திருத்தம் கோர எழுதவும்: corrections@1value.in"},
  hero:{en:"The news moved on. These stories didn't.",ta:"செய்தி நகர்ந்துவிட்டது. இந்த நிகழ்வுகள் இன்னும் முடியவில்லை."},
  heroSub:{en:"We follow stories from Tamil Nadu, India and the world from the first day to the final outcome: court hearings, who said what, fact-checks and the promises that were made.",ta:"தமிழ்நாடு, இந்தியா, உலகச் செய்திகளை முதல் நாள் முதல் இறுதி முடிவு வரை பின்தொடர்கிறோம்: நீதிமன்ற விசாரணைகள், யார் என்ன சொன்னார்கள், உண்மை சரிபார்ப்புகள், அளிக்கப்பட்ட வாக்குறுதிகள்."},
  scopeAll:{en:"All",ta:"அனைத்தும்"},
  scopeTN:{en:"Tamil Nadu",ta:"தமிழ்நாடு"},
  scopeIN:{en:"India",ta:"இந்தியா"},
  scopeWorld:{en:"World",ta:"உலகம்"},
  allDistricts:{en:"All districts",ta:"அனைத்து மாவட்டங்களும்"},
  sortRecent:{en:"Recently updated",ta:"சமீபத்தில் புதுப்பிக்கப்பட்டவை"},
  sortQuiet:{en:"Quiet the longest",ta:"நீண்ட நாள் புதுப்பிப்பு இல்லாதவை"},
  sortLabel:{en:"Sort stories",ta:"வரிசைப்படுத்து"},
  districtLabel:{en:"District",ta:"மாவட்டம்"},
  daysOpen:{en:"days since it began",ta:"நாட்களாகத் தொடர்கிறது"},
  daysTook:{en:"days to close",ta:"நாட்களில் முடிந்தது"},
  updates:{en:"updates",ta:"புதுப்பிப்புகள்"},
  quietFor:{en:"No update for {n} months",ta:"{n} மாதங்களாகப் புதுப்பிப்பு இல்லை"},
  noStories:{en:"No stories here yet. Choose another section or show all stories.",ta:"இங்கு இதுவரை செய்திகள் இல்லை. வேறு பிரிவைத் தேர்வு செய்யவும் அல்லது அனைத்து செய்திகளையும் பார்க்கவும்."},
  backStories:{en:"All stories",ta:"அனைத்து செய்திகள்"},
  backPeople:{en:"All people",ta:"அனைத்து நபர்கள்"},
  whereStands:{en:"Where it stands",ta:"தற்போதைய நிலை"},
  started:{en:"Began",ta:"தொடக்கம்"},
  lastUpdate:{en:"Last update",ta:"கடைசி புதுப்பிப்பு"},
  court:{en:"Court",ta:"நீதிமன்றம்"},
  nextHearing:{en:"Next hearing",ta:"அடுத்த விசாரணை"},
  timeline:{en:"Timeline",ta:"காலவரிசை"},
  all:{en:"All",ta:"அனைத்தும்"},
  gap:{en:"{n} months with no public update",ta:"{n} மாதங்களாக எந்தப் பொதுப் புதுப்பிப்பும் இல்லை"},
  endGap:{en:"{n} months since the last update",ta:"கடைசி புதுப்பிப்பிலிருந்து {n} மாதங்கள்"},
  endGapNote:{en:"We are still following this story.",ta:"இந்த நிகழ்வை நாங்கள் தொடர்ந்து பின்தொடர்கிறோம்."},
  promiseTracker:{en:"Promises made",ta:"அளிக்கப்பட்ட வாக்குறுதிகள்"},
  promise:{en:"Promise",ta:"வாக்குறுதி"},
  by:{en:"Made by",ta:"அளித்தவர்"},
  due:{en:"Due",ta:"காலக்கெடு"},
  result:{en:"Result",ta:"நிலை"},
  done:{en:"Kept",ta:"நிறைவேற்றப்பட்டது"},
  pending:{en:"Pending",ta:"நிலுவையில்"},
  missed:{en:"Missed",ta:"தவறியது"},
  openQ:{en:"Still unanswered",ta:"இன்னும் விடை தெரியாதவை"},
  peopleIn:{en:"People in this story",ta:"இந்த செய்தியில் உள்ள நபர்கள்"},
  documents:{en:"Documents",ta:"ஆவணங்கள்"},
  related:{en:"Connected stories",ta:"தொடர்புடைய செய்திகள்"},
  source:{en:"Source",ta:"மூலம்"},
  at:{en:"at",ta:"நேரம்"},
  archived:{en:"Archived copy",ta:"சேமித்த நகல்"},
  translation:{en:"Translation",ta:"மொழிபெயர்ப்பு"},
  inStory:{en:"In",ta:"செய்தி"},
  peopleSub:{en:"Everyone who appears in our stories, with their role. Open a name to see everything they said or argued, in date order.",ta:"எங்கள் செய்திகளில் இடம்பெறும் அனைவரும், அவர்களின் பங்குடன். ஒருவரின் பெயரைத் திறந்தால், அவர் சொன்னவை அல்லது வாதிட்டவை அனைத்தும் தேதி வரிசையில் தெரியும்."},
  allEntries:{en:"Everything on record, in date order",ta:"பதிவான அனைத்தும், தேதி வரிசையில்"},
  noEntries:{en:"Nothing on record yet.",ta:"இதுவரை பதிவுகள் இல்லை."},
  lawyerNote:{en:"A lawyer argues on behalf of a client. The arguments below were made for the side named in each entry. They are not the lawyer's personal views.",ta:"வழக்கறிஞர் தனது கட்சிக்காரர் சார்பில் வாதிடுகிறார். கீழே உள்ள வாதங்கள் ஒவ்வொரு பதிவிலும் குறிப்பிட்ட தரப்பிற்காக முன்வைக்கப்பட்டவை. அவை வழக்கறிஞரின் தனிப்பட்ட கருத்துகள் அல்ல."},
  rulesSub:{en:"These rules apply to every story, every update and every video we publish.",ta:"நாங்கள் வெளியிடும் ஒவ்வொரு செய்தி, புதுப்பிப்பு மற்றும் காணொளிக்கும் இந்த விதிமுறைகள் பொருந்தும்."},
  views:{en:"views",ta:"பார்வைகள்"},
  viewsLabel:{en:"Views",ta:"பார்வைகள்"},
  storyId:{en:"Story ID",ta:"செய்தி எண்"},
  linkUpdate:{en:"Link",ta:"இணைப்பு"},
  linkUpdateTitle:{en:"Link to this update",ta:"இந்தப் புதுப்பிப்புக்கான இணைப்பு"},
  siteTitle:{en:"1value: Tamil Nadu, India and the world, followed to the end",ta:"1value: தமிழ்நாடு, இந்தியா, உலகச் செய்திகளை முடிவு வரை பின்தொடர்கிறோம்"},
  personMetaTail:{en:"Everything they said or argued in our stories, in date order, with sources.",ta:"எங்கள் செய்திகளில் அவர் சொன்னவை அல்லது வாதிட்டவை அனைத்தும், தேதி வரிசையில், மூலங்களுடன்."},
  personTitleTail:{en:"statements and record",ta:"கூற்றுகளும் பதிவுகளும்"},
  notStated:{en:"Not stated",ta:"குறிப்பிடப்படவில்லை"},
  sourcesLabel:{en:"Sources",ta:"மூலங்கள்"},
  notFound:{en:"We could not find that page. It may have moved.",ta:"அந்தப் பக்கம் கிடைக்கவில்லை. அது இடம் மாறியிருக்கலாம்."}
};

const RULES = [
  {en:"Every update links to its original source and an archived copy.",ta:"ஒவ்வொரு புதுப்பிப்பும் அதன் அசல் மூலத்துடனும் சேமித்த நகலுடனும் இணைக்கப்படும்."},
  {en:"Statements are exact quotes with the date and the person's role at that time. Quotes stay in the language they were spoken in, and any translation is clearly marked.",ta:"கூற்றுகள் தேதியுடனும், அப்போது அவர் வகித்த பொறுப்புடனும் அப்படியே மேற்கோளாகத் தரப்படும். கூற்றுகள் பேசப்பட்ட மொழியிலேயே தரப்படும்; மொழிபெயர்ப்பு தனியாகக் குறிக்கப்படும்."},
  {en:"We do not use labels like \"U-turn\". We place statements in date order and readers decide.",ta:"\"நிலைப்பாடு மாற்றம்\" போன்ற முத்திரைகளை நாங்கள் பயன்படுத்துவதில்லை. கூற்றுகளைத் தேதி வரிசையில் வைக்கிறோம்; வாசகர்களே முடிவு செய்யலாம்."},
  {en:"We cover reactions from all parties and sides involved in a story.",ta:"ஒரு செய்தியில் தொடர்புடைய அனைத்துக் கட்சிகள் மற்றும் தரப்புகளின் எதிர்வினைகளையும் வெளியிடுகிறோம்."},
  {en:"Lawyers' arguments are shown for the side they represent, not as personal views.",ta:"வழக்கறிஞர்களின் வாதங்கள், அவர்கள் வாதிடும் தரப்பின் சார்பில் காட்டப்படும்; அவை தனிப்பட்ட கருத்துகள் அல்ல."},
  {en:"Court orders and judgments are reported exactly, without comment on judges.",ta:"நீதிமன்ற உத்தரவுகளும் தீர்ப்புகளும் நீதிபதிகள் குறித்த கருத்து இன்றி அப்படியே தரப்படும்."},
  {en:"We never name victims or give details that identify them.",ta:"பாதிக்கப்பட்டவர்களின் பெயரையோ அவர்களை அடையாளம் காட்டும் விவரங்களையோ ஒருபோதும் வெளியிடுவதில்லை."},
  {en:"A person's status is shown clearly as accused, charged, convicted or acquitted. Acquittals are shown as clearly as accusations.",ta:"ஒருவரின் நிலை \"குற்றம் சாட்டப்பட்டவர்\", \"குற்றப்பத்திரிகை தாக்கல்\", \"தண்டிக்கப்பட்டவர்\" அல்லது \"விடுவிக்கப்பட்டவர்\" எனத் தெளிவாகக் காட்டப்படும். விடுதலையும் குற்றச்சாட்டைப் போலவே தெளிவாகக் காட்டப்படும்."},
  {en:"Facts and unanswered questions are kept separate. A question is never an accusation.",ta:"உண்மைகளும் விடை தெரியாத கேள்விகளும் தனித்தனியே வைக்கப்படும். கேள்வி ஒருபோதும் குற்றச்சாட்டு அல்ல."},
  {en:"Before publishing anything critical of a person, we ask for their response and include it.",ta:"ஒருவரைப் பற்றிய விமர்சனத்தை வெளியிடும் முன், அவரது பதிலைக் கேட்டு அதையும் சேர்க்கிறோம்."},
  {en:"Errors are corrected quickly and the correction is noted on the page.",ta:"பிழைகள் விரைவாகத் திருத்தப்பட்டு, திருத்தம் பக்கத்திலேயே குறிப்பிடப்படும்."}
];

const TYPES = {
  event:{en:"Event",ta:"நிகழ்வு",c:"var(--t-event)"},
  reaction:{en:"Reaction",ta:"எதிர்வினை",c:"var(--t-reaction)"},
  court:{en:"Court",ta:"நீதிமன்றம்",c:"var(--t-court)"},
  factcheck:{en:"Fact-check",ta:"உண்மை சரிபார்ப்பு",c:"var(--t-factcheck)"},
  document:{en:"Document",ta:"ஆவணம்",c:"var(--t-document)"},
  outcome:{en:"Outcome",ta:"முடிவு",c:"var(--t-outcome)"}
};
const STATUS = {
  ongoing:{en:"Ongoing",ta:"நடந்து கொண்டிருக்கிறது"},
  court:{en:"Waiting for court",ta:"நீதிமன்றத்தில் நிலுவையில்"},
  closed:{en:"Closed",ta:"முடிவடைந்தது"}
};
const COURTS = {
  mhc:{en:"Madras High Court",ta:"சென்னை உயர் நீதிமன்றம்"},
  madurai:{en:"Madurai Bench of the Madras High Court",ta:"சென்னை உயர் நீதிமன்ற மதுரைக் கிளை"},
  district:{en:"District Court",ta:"மாவட்ட நீதிமன்றம்"},
  sc:{en:"Supreme Court of India",ta:"இந்திய உச்ச நீதிமன்றம்"},
  otherhc:{en:"Another High Court",ta:"பிற உயர் நீதிமன்றம்"},
  icj:{en:"International Court of Justice",ta:"சர்வதேச நீதிமன்றம்"},
  icc:{en:"International Criminal Court",ta:"சர்வதேச குற்றவியல் நீதிமன்றம்"},
  foreign:{en:"Court outside India",ta:"வெளிநாட்டு நீதிமன்றம்"}
};
const KINDS = {
  politician:{en:"Politicians",ta:"அரசியல்வாதிகள்"},
  lawyer:{en:"Lawyers",ta:"வழக்கறிஞர்கள்"},
  court:{en:"Courts",ta:"நீதிமன்றங்கள்"},
  official:{en:"Officials",ta:"அதிகாரிகள்"},
  company:{en:"Companies",ta:"நிறுவனங்கள்"},
  factchecker:{en:"Fact-checkers",ta:"உண்மை சரிபார்ப்பாளர்கள்"},
  writer:{en:"Writers",ta:"எழுத்தாளர்கள்"},
  agency:{en:"Investigating agencies",ta:"விசாரணை அமைப்புகள்"},
  publisher:{en:"Publishers",ta:"பதிப்பாளர்கள்"}
};


/* =====================================================
   3. HELPERS
   ===================================================== */
let LANG = "en", BASE = "", TODAY = null;
const setLang = l => { LANG = l; };
const setBase = b => { BASE = b; };
const setToday = d => { TODAY = d; };
const getLang = () => LANG;

const T = x => (x && typeof x === "object") ? (x[LANG] ?? x.en ?? "") : (x ?? "");
const U = (k, n) => T(UI[k]).replace("{n}", n);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const loc = () => LANG === "ta" ? "ta-IN" : "en-IN";
const D = d => new Date(d + "T00:00:00");
const fmt = d => D(d).toLocaleDateString(loc(), {day:"numeric", month:"short", year:"numeric"});
const fmtDM = d => D(d).toLocaleDateString(loc(), {day:"numeric", month:"short"});
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const today = () => { const t = TODAY ? new Date(TODAY) : new Date(); t.setHours(0,0,0,0); return t; };
const months = days => Math.max(1, Math.round(days / 30.44));
/* 950 -> 950, 1234 -> 1.2K, 25600 -> 26K, 1500000 -> 1.5M */
const compact = n => n < 1000 ? String(n) : new Intl.NumberFormat("en", {notation:"compact", maximumFractionDigits: n < 10000 || (n >= 1e6 && n < 1e7) ? 1 : 0}).format(n);
const viewSpan = s => `<span class="views" data-vpath="${storyPath(s)}" hidden></span>`;

/* Addresses. Every page has one fixed address in each language. */
const langPrefix = l => (l === "ta" ? "/ta" : "");
const storyPath = s => `/story/${s.uid.toLowerCase()}-${s.slug}/`;
const personPath = id => `/person/${(PEOPLE[id] && PEOPLE[id].slug) || id}/`;
const href = (path, l) => BASE + langPrefix(l || LANG) + path;

const story = id => STORIES.find(s => s.id === id);
const sorted = s => [...s.updates].sort((a,b) => a.date.localeCompare(b.date));
const firstDate = s => sorted(s)[0].date;
const lastDate = s => sorted(s).slice(-1)[0].date;
const personLink = id => PEOPLE[id] ? `<a href="${href(personPath(id))}">${esc(T(PEOPLE[id].name))}</a>` : "";
const storyLink = s => href(storyPath(s));
const statusTag = s => `<span class="status s-${s.status}">${esc(T(STATUS[s.status]))}</span>`;
const placeOf = s => s.scope === "tn" ? `${esc(T(DISTRICTS[s.district]))}, ${U("scopeTN")}` : esc(T(s.place) || U(s.scope === "world" ? "scopeWorld" : "scopeIN"));

/* Stable id for each update: date plus its order on that date, e.g. 2026-11-10-1 */
function updateIds(s){
  const count = {}, ids = new Map();
  sorted(s).forEach(u => { count[u.date] = (count[u.date] || 0) + 1; ids.set(u, `${u.date}-${count[u.date]}`); });
  return ids;
}

function ageBlock(s){
  const start = D(firstDate(s));
  if (s.status === "closed") return {n: daysBetween(start, D(lastDate(s))), label: U("daysTook")};
  return {n: daysBetween(start, today()), label: U("daysOpen")};
}

function sourceLinks(u){
  const parts = [];
  (u.sources || []).forEach(x => parts.push(`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>`));
  if (u.archive) parts.push(`<a href="${esc(u.archive)}" target="_blank" rel="noopener">${U("archived")}</a>`);
  return parts.length ? `<div class="src"><span class="muted">${U("sourcesLabel")}:</span>${parts.join("")}</div>` : "";
}

function quoteHtml(q){
  let h = `<blockquote lang="${q.orig}">“${esc(q[q.orig])}”</blockquote>`;
  if (LANG !== q.orig && q[LANG]) h += `<p class="tr">${U("translation")}: ${esc(q[LANG])}</p>`;
  if (q.via) h += `<p class="tr">${esc(T(q.via))}</p>`;
  return h;
}

function entryHtml(u, s, opts){
  opts = opts || {};
  const t = TYPES[u.type] || TYPES.event;
  let body = "";
  if (u.text) body += `<div>${esc(T(u.text))}</div>`;
  if (u.quote) body += quoteHtml(u.quote);
  (u.sides || []).forEach(x => {
    body += `<div class="side"><span class="for">${esc(T(x.side))}</span>${x.person ? `<span class="who">${personLink(x.person)}</span>: ` : ""}${esc(T(x.text))}</div>`;
  });
  if (u.result) body += `<div class="result"><strong>${U("court")}:</strong> ${esc(T(u.result))}</div>`;
  const who = u.person ? `<span class="by">${personLink(u.person)}${u.role ? ", " + esc(T(u.role)) : ""}</span>` : "";
  const inStory = opts.showStory ? `<span class="by">${U("inStory")}: <a href="${storyLink(s)}">${esc(T(s.title))}</a></span>` : "";
  const anchor = opts.uid ? `<a class="ulink" href="${opts.showStory ? storyLink(s) : ""}#${opts.uid}" title="${U("linkUpdateTitle")}">${U("linkUpdate")}</a>` : "";
  return `<li class="entry" ${opts.uid && !opts.showStory ? `id="${opts.uid}"` : ""} data-type="${u.type}" style="--c:${t.c}">
    <div class="date">${fmtDM(u.date)}</div>
    <div class="spine"><span class="dot"></span></div>
    <div class="body"><div class="head"><span class="kind">${esc(T(t))}</span>${who}${inStory}${anchor}</div>${body}${sourceLinks(u)}</div>
  </li>`;
}

function gapHtml(text, note){
  return `<li class="entry gap"><div></div><div class="spine"></div>
    <div class="gaptext"><span>${esc(text)}</span>${note ? `<em>${esc(note)}</em>` : ""}</div></li>`;
}

/* =====================================================
   4. PAGE RENDERERS (return HTML strings)
   ===================================================== */
function renderHome(state){
  state = state || {scope:"all", district:"all", sort:"recent"};
  const districts = [...new Set(STORIES.filter(s => s.scope === "tn").map(s => s.district))];
  let list = STORIES.filter(s =>
    (state.scope === "all" || s.scope === state.scope) &&
    (state.scope !== "tn" || state.district === "all" || s.district === state.district));
  list.sort((a,b) => state.sort === "recent" ? lastDate(b).localeCompare(lastDate(a)) : lastDate(a).localeCompare(lastDate(b)));

  const seg = [["all","scopeAll"],["tn","scopeTN"],["national","scopeIN"],["world","scopeWorld"]].map(([v,k]) =>
    `<button type="button" data-scope="${v}" aria-pressed="${state.scope===v}">${U(k)}</button>`).join("");
  const distSel = state.scope === "tn" ? `<label class="small muted" for="dist">${U("districtLabel")}</label>
    <select id="dist"><option value="all">${U("allDistricts")}</option>${districts.map(d =>
      `<option value="${d}" ${state.district===d?"selected":""}>${esc(T(DISTRICTS[d]))}</option>`).join("")}</select>` : "";

  const rows = list.map(s => {
    const a = ageBlock(s);
    const quietDays = daysBetween(D(lastDate(s)), today());
    const quiet = s.status !== "closed" && quietDays > 90 ? `<span class="quiet">${U("quietFor", months(quietDays))}</span>` : "";
    return `<li><a class="row" href="${storyLink(s)}">
      <div class="count">${a.n.toLocaleString(loc())}<small>${a.label}</small></div>
      <div><h3>${esc(T(s.title))}</h3><p>${esc(T(s.summary))}</p>
        <div class="facts"><span>${placeOf(s)}</span><span>${s.updates.length} ${U("updates")}</span>${viewSpan(s)}${quiet}</div></div>
      ${statusTag(s)}
    </a></li>`;
  }).join("");

  return `<section class="hero"><h1>${U("hero")}</h1><p>${U("heroSub")}</p></section>
    <div class="controls">
      <div class="seg" role="group">${seg}</div>${distSel}
      <span class="spacer"></span>
      <label class="small muted" for="sort">${U("sortLabel")}</label>
      <select id="sort"><option value="recent" ${state.sort==="recent"?"selected":""}>${U("sortRecent")}</option>
        <option value="quiet" ${state.sort==="quiet"?"selected":""}>${U("sortQuiet")}</option></select>
    </div>
    <ul class="rows">${rows || `<li class="row"><p>${U("noStories")}</p></li>`}</ul>`;
}

function renderStory(id, filter){
  const s = story(id); if (!s) return renderNotFound();
  filter = filter || "all";
  const ups = sorted(s), ids = updateIds(s);
  const shown = filter === "all" ? ups : ups.filter(u => u.type === filter);
  const types = [...new Set(ups.map(u => u.type))];
  const filters = [`<button type="button" data-f="all" aria-pressed="${filter==="all"}">${U("all")}</button>`]
    .concat(types.map(t => `<button type="button" data-f="${t}" aria-pressed="${filter===t}">${esc(T(TYPES[t]))}</button>`)).join("");

  let tl = "", year = null;
  shown.forEach((u, i) => {
    const y = D(u.date).getFullYear();
    if (filter === "all" && i > 0) {
      const g = daysBetween(D(shown[i-1].date), D(u.date));
      if (g > 120) tl += gapHtml(U("gap", months(g)));
    }
    if (y !== year) { tl += `<li class="year" aria-hidden="true">${y}</li>`; year = y; }
    tl += entryHtml(u, s, {uid: ids.get(u)});
  });
  if (filter === "all" && s.status !== "closed") {
    const g = daysBetween(D(lastDate(s)), today());
    if (g > 60) tl += gapHtml(U("endGap", months(g)), U("endGapNote"));
  }

  const pids = new Set();
  ups.forEach(u => { if (u.person) pids.add(u.person); (u.mentions || []).forEach(m => pids.add(m)); (u.sides || []).forEach(x => { if (x.person) pids.add(x.person); }); });
  const people = [...pids].map(p => `<li>${personLink(p)}<span class="muted">${esc(T(PEOPLE[p].detail))}</span></li>`).join("");
  const qs = (s.questions || []).map(q => `<li class="${q.status}"><span class="q">${esc(T(q.q))}</span>${q.note ? `<span class="qnote">${esc(T(q.note))}</span>` : ""}</li>`).join("");

  const a = ageBlock(s);
  const facts = `<dl>
      <dt>${U("storyId")}</dt><dd>${esc(s.uid)}</dd>
      <dt class="vrow" hidden>${U("viewsLabel")}</dt><dd class="vrow" hidden><span class="views-big" data-vpath="${storyPath(s)}"></span></dd>
      <dt>${U("started")}</dt><dd>${fmt(firstDate(s))}</dd>
      <dt>${U("lastUpdate")}</dt><dd>${fmt(lastDate(s))}</dd>
      ${s.court ? `<dt>${U("court")}</dt><dd>${esc(T(COURTS[s.court]))}</dd>` : ""}
      ${s.nextHearing ? `<dt>${U("nextHearing")}</dt><dd>${fmt(s.nextHearing)}</dd>` : ""}
      ${s.nextHearingText ? `<dt>${U("nextHearing")}</dt><dd>${esc(T(s.nextHearingText))}</dd>` : ""}
    </dl>`;

  const promises = (s.promises || []).length ? `<section class="section"><h2>${U("promiseTracker")}</h2><div style="overflow-x:auto"><table>
    <thead><tr><th>${U("promise")}</th><th>${U("by")}</th><th>${U("due")}</th><th>${U("result")}</th></tr></thead><tbody>
    ${s.promises.map(p => `<tr><td>${esc(T(p.what))}<div class="small muted">${esc(T(p.note))}</div></td>
      <td>${personLink(p.by)}<div class="small muted">${fmt(p.announced)}</div></td><td>${p.due ? fmt(p.due) : U("notStated")}</td>
      <td class="pr pr-${p.status}">${U(p.status)}</td></tr>`).join("")}</tbody></table></div></section>` : "";
  const docs = (s.documents || []).length ? `<section class="section"><h2>${U("documents")}</h2><ul class="linklist">
    ${s.documents.map(d => `<li><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(T(d.title))}</a><span class="muted">${fmt(d.date)}</span></li>`).join("")}</ul></section>` : "";
  const rel = (s.related || []).length ? `<section class="section"><h2>${U("related")}</h2><ul class="linklist">
    ${s.related.map(r => { const o = story(r.id); return o ? `<li><a href="${storyLink(o)}">${esc(T(o.title))}</a><span class="muted">${esc(T(r.why))}</span></li>` : ""; }).join("")}</ul></section>` : "";

  return `<a href="${href("/")}" class="back">${U("backStories")}</a>
    <article>
    <div class="storyhead">
      <div class="where">${statusTag(s)}<span>${placeOf(s)}</span></div>
      <h1>${esc(T(s.title))}</h1><p>${esc(T(s.summary))}</p>
    </div>
    <div class="layout">
      <div>
        <h2>${U("timeline")}</h2>
        <div class="filters" role="group">${filters}</div>
        <ol class="tl">${tl}</ol>
        ${promises}${docs}${rel}
      </div>
      <aside>
        <div class="panel"><h2>${U("whereStands")}</h2>
          <div class="bignum">${a.n.toLocaleString(loc())}</div><div class="small muted">${a.label}</div>${facts}</div>
        ${qs ? `<div class="panel"><h2>${U("openQ")}</h2><ul class="qlist">${qs}</ul></div>` : ""}
        <div class="panel"><h2>${U("peopleIn")}</h2><ul class="plist">${people}</ul></div>
      </aside>
    </div>
    </article>`;
}

function renderPeople(){
  const groups = {};
  Object.keys(KINDS).forEach(k => groups[k] = []);
  Object.entries(PEOPLE).forEach(([id,p]) => (groups[p.kind] = groups[p.kind] || []).push(id));
  return `<h1 class="page-h1">${U("people")}</h1><p class="lead">${U("peopleSub")}</p>
    <div class="pgrid">${Object.entries(groups).filter(([,l]) => l.length).map(([k,list]) =>
      `<div class="panel"><h2>${esc(T(KINDS[k] || {en:k}))}</h2><ul class="plist">
      ${list.map(id => `<li>${personLink(id)}<span class="muted">${esc(T(PEOPLE[id].detail))}</span></li>`).join("")}</ul></div>`).join("")}</div>`;
}

function personEntries(id){
  const entries = [];
  STORIES.forEach(s => { const ids = updateIds(s); s.updates.forEach(u => {
    if (u.person === id || (u.mentions || []).includes(id)) entries.push({u, s, uid: ids.get(u)});
    (u.sides || []).forEach(x => { if (x.person === id) entries.push({u:{date:u.date,type:"court",person:id,role:x.side,text:x.text,sources:u.sources}, s, uid: ids.get(u)}); });
  }); });
  return entries.sort((a,b) => a.u.date.localeCompare(b.u.date));
}

function renderPerson(id){
  const p = PEOPLE[id]; if (!p) return renderNotFound();
  let tl = "", year = null;
  personEntries(id).forEach(e => { const y = D(e.u.date).getFullYear(); if (y !== year) { tl += `<li class="year" aria-hidden="true">${y}</li>`; year = y; } tl += entryHtml(e.u, e.s, {showStory:true, uid:e.uid}); });
  return `<a href="${href("/people/")}" class="back">${U("backPeople")}</a>
    <h1 class="page-h1">${esc(T(p.name))}</h1><p class="lead">${esc(T(p.detail))}</p>
    ${p.kind === "lawyer" ? `<p class="note">${U("lawyerNote")}</p>` : ""}
    <h2 style="margin-top:36px">${U("allEntries")}</h2>
    <div style="max-width:780px">${tl ? `<ol class="tl">${tl}</ol>` : `<p class="muted">${U("noEntries")}</p>`}</div>`;
}

function renderAbout(){
  return `<h1 class="page-h1">${U("rules")}</h1><p class="lead">${U("rulesSub")}</p>
    <ol class="rules">${RULES.map(r => `<li>${esc(T(r))}</li>`).join("")}</ol>`;
}

function renderNotFound(){
  return `<h1 class="page-h1">404</h1><p class="lead">${U("notFound")}</p><p><a href="${href("/")}">${U("backStories")}</a></p>`;
}

/* Header, banner and footer (same on every page, per language) */
function renderHeader(page, altHref){
  const cur = k => k === page ? ' aria-current="page"' : "";
  return `<div class="wrap top">
    <a href="${href("/")}" class="brand" aria-label="1value home"><span class="wordmark"><b>1</b>value</span><span class="tagline">${U("tagline")}</span></a>
    <nav><a href="${href("/")}"${cur(page==="story"?"home":page==="home"?"home":"")}>${U("stories")}</a><a href="${href("/people/")}"${cur(page==="people"||page==="person"?"people":"")}>${U("people")}</a><a href="${href("/about/")}"${cur(page==="about"?"about":"")}>${U("rules")}</a>
    <a class="lang" href="${altHref}" hreflang="${LANG==="en"?"ta":"en"}" lang="${LANG==="en"?"ta":"en"}" data-setlang="${LANG==="en"?"ta":"en"}">${U("switchTo")}</a></nav>
  </div>`;
}

/* =====================================================
   5. PAGE META (title, description, structured data)
   ===================================================== */
const SITE = "https://1value.in";
const clip = (t, n) => { t = String(t || ""); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t; };

function pageMeta(page, id){
  const site = {"@type":"Organization", name:"1value", url: SITE + "/"};
  if (page === "story") {
    const s = story(id);
    return {
      path: storyPath(s), type: "article",
      title: `${T(s.title)} | 1value`, description: clip(T(s.summary), 160),
      published: firstDate(s), modified: lastDate(s),
      jsonld: {"@context":"https://schema.org","@type":"NewsArticle", headline: T(s.title), description: T(s.summary),
        identifier: s.uid, datePublished: firstDate(s), dateModified: lastDate(s), inLanguage: LANG === "ta" ? "ta" : "en",
        mainEntityOfPage: SITE + href(storyPath(s)).replace(BASE, ""), publisher: site, author: site,
        image: SITE + "/assets/og-default.png"},
      breadcrumb: {"@context":"https://schema.org","@type":"BreadcrumbList", itemListElement:[
        {"@type":"ListItem", position:1, name:"1value", item: SITE + href("/").replace(BASE, "")},
        {"@type":"ListItem", position:2, name: T(s.title), item: SITE + href(storyPath(s)).replace(BASE, "")}]}
    };
  }
  if (page === "person") {
    const p = PEOPLE[id];
    return {
      path: personPath(id), type: "profile",
      noindex: !!p.noindex,
      title: `${T(p.name)}: ${U("personTitleTail")} | 1value`, description: clip(`${T(p.detail)} ${U("personMetaTail")}`, 160),
      jsonld: {"@context":"https://schema.org","@type":"ProfilePage", mainEntity:{"@type":"Person", name: T(p.name), description: T(p.detail)}, publisher: site}
    };
  }
  if (page === "people") return {path:"/people/", type:"website", title:`${U("people")} | 1value`, description: clip(U("peopleSub"),160)};
  if (page === "about") return {path:"/about/", type:"website", title:`${U("rules")} | 1value`, description: clip(U("rulesSub"),160)};
  return {path:"/", type:"website", title: U("siteTitle"), description: clip(U("heroSub"),160),
    jsonld: {"@context":"https://schema.org","@type":"WebSite", name:"1value", url: SITE + "/", inLanguage: LANG === "ta" ? "ta" : "en"}};
}

/* Visitor counts from GoatCounter. Adds the English and Tamil page counts together. */
const viewCache = {};
async function countFor(code, p){
  const one = async q => {
    try { const r = await fetch(`https://${code}.goatcounter.com/counter/${encodeURIComponent(q)}.json`); if (!r.ok) return 0;
      const j = await r.json(); return parseInt(String(j.count).replace(/[^0-9]/g, ""), 10) || 0; } catch(e) { return 0; }
  };
  if (!(p in viewCache)) viewCache[p] = Promise.all([one(BASE + p), one(BASE + "/ta" + p)]).then(([a,b]) => a + b);
  return viewCache[p];
}
function loadViews(){
  const code = document.body.dataset.gc, min = parseInt(document.body.dataset.gcmin || "0", 10);
  if (!code) return;
  document.querySelectorAll("[data-vpath]").forEach(async el => {
    const n = await countFor(code, el.dataset.vpath);
    if (n < min) return;
    if (el.classList.contains("views-big")) { el.textContent = compact(n); document.querySelectorAll(".vrow").forEach(x => x.hidden = false); }
    else { el.textContent = `${compact(n)} ${U("views")}`; el.hidden = false; }
  });
}

/* =====================================================
   6. BROWSER: make the pre-built page interactive
   ===================================================== */
function hydrate(){
  const b = document.body, page = b.dataset.page, id = b.dataset.id, app = document.getElementById("app");
  setLang(b.dataset.lang || "en"); setBase(b.dataset.base || "");
  document.querySelectorAll("[data-setlang]").forEach(a => a.addEventListener("click", () => { try { localStorage.setItem("lang", a.dataset.setlang); } catch(e) {} }));

  if (page === "home") {
    try { const pref = localStorage.getItem("lang"); if (pref === "ta" && LANG === "en" && !sessionStorage.getItem("langChecked")) { sessionStorage.setItem("langChecked","1"); location.replace(href("/", "ta")); return; } } catch(e) {}
    const state = {scope:"all", district:"all", sort:"recent"};
    const draw = () => {
      app.innerHTML = renderHome(state);
      app.querySelectorAll("[data-scope]").forEach(x => x.onclick = () => { state.scope = x.dataset.scope; state.district = "all"; draw(); });
      const ds = document.getElementById("dist"); if (ds) ds.onchange = e => { state.district = e.target.value; draw(); };
      document.getElementById("sort").onchange = e => { state.sort = e.target.value; draw(); };
      loadViews();
    };
    draw();
  }
  if (page === "story") {
    const draw = f => { app.innerHTML = renderStory(id, f); app.querySelectorAll("[data-f]").forEach(x => x.onclick = () => draw(x.dataset.f)); loadViews(); };
    draw("all");
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) { el.scrollIntoView(); el.querySelector(".body").style.outline = "3px solid var(--marker)"; } }
  }
  if (page === "person") app.innerHTML = renderPerson(id);
}

const api = {compact, UI, setLang, setBase, setToday, getLang, U, T, esc, href, storyPath, personPath, renderHome, renderStory, renderPeople, renderPerson, renderAbout, renderNotFound, renderHeader, pageMeta, lastDate, firstDate, hydrate};
root.OneValue = api;
if (typeof document !== "undefined" && document.body && document.body.dataset.page) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hydrate); else hydrate();
}
})(typeof window !== "undefined" ? window : globalThis);
