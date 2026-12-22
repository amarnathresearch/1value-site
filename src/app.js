/* 1value app: shared by the browser and by build.js */
(function (root) {
/* =====================================================
   1. INTERFACE TEXT (English and Tamil)
   ===================================================== */
const UI = {
  tagline:{en:"News aggregation and analytical platform",ta:"செய்தித் தொகுப்பு மற்றும் பகுப்பாய்வுத் தளம்"},
  stories:{en:"Stories",ta:"செய்திகள்"},
  people:{en:"People",ta:"நபர்கள்"},
  rules:{en:"How we work",ta:"எங்கள் விதிமுறைகள்"},
  switchTo:{en:"தமிழ்",ta:"English"},
  sample:{en:"Prototype. Stories are compiled from published news reports, and every update links to its sources.",ta:"மாதிரி வடிவம். செய்திகள் வெளியான செய்தி அறிக்கைகளிலிருந்து தொகுக்கப்பட்டவை; ஒவ்வொரு புதுப்பிப்பும் அதன் மூலங்களுடன் இணைக்கப்பட்டுள்ளது."},
  foot:{en:"Every update links to its sources. For errors, corrections or editorial enquiries, write to editor@1value.in",ta:"ஒவ்வொரு புதுப்பிப்பும் அதன் மூலங்களுடன் இணைக்கப்பட்டுள்ளது. பிழைகள், திருத்தங்கள் அல்லது ஆசிரியர் தொடர்புகளுக்கு editor@1value.in என்ற முகவரிக்கு எழுதவும்."},
  hero:{en:"Every story. From start to end.",ta:"ஒவ்வொரு செய்தியும். இறுதிவரை பின்தொடர்கிறோம்."},
  heroSub:{en:"We track important stories across Tamil Nadu and India, connecting dated developments to their original sources and showing where each story stands.",ta:"தமிழ்நாடு மற்றும் இந்தியாவின் முக்கியச் செய்திகளை தேதிவாரியான முன்னேற்றங்கள் மற்றும் அசல் மூலங்களுடன் இணைத்து, ஒவ்வொரு செய்தியின் தற்போதைய நிலையையும் விளக்குகிறோம்."},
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
  nextStep:{en:"Next step",ta:"அடுத்த கட்டம்"},
  unknown:{en:"Not verified",ta:"சரிபார்க்கப்படவில்லை"},
  newestFirst:{en:"Newest first",ta:"புதியவை முதலில்"},
  oldestFirst:{en:"Oldest first",ta:"பழையவை முதலில்"},
  newTag:{en:"New",ta:"புதியது"},
  latestUpdates:{en:"Latest developments",ta:"சமீபத்திய முன்னேற்றங்கள்"},
  latestSub:{en:"Recent developments across the stories we follow",ta:"நாங்கள் பின்தொடரும் செய்திகளின் சமீபத்திய முன்னேற்றங்கள்"},
  search:{en:"Search",ta:"தேடல்"},
  searchTitle:{en:"Search 1value",ta:"1value-ல் தேடுங்கள்"},
  searchHint:{en:"Search stories, people, places and updates",ta:"செய்திகள், நபர்கள், புதுப்பிப்புகளை ஆங்கிலத்திலோ தமிழிலோ தேடுங்கள்"},
  searchPlaceholder:{en:"Search stories, cases, policies and places…",ta:"செய்திகள், வழக்குகள், கொள்கைகள் மற்றும் இடங்களைத் தேடுங்கள்…"},
  noResults:{en:"Nothing found. Try another word, or a name in English or Tamil.",ta:"எதுவும் கிடைக்கவில்லை. வேறு சொல்லையோ பெயரையோ முயற்சிக்கவும்."},
  results:{en:"results",ta:"முடிவுகள்"},
  inUpdates:{en:"Updates",ta:"புதுப்பிப்புகள்"},
  photoCredit:{en:"Photo",ta:"படம்"},
  soonTag:{en:"Being researched",ta:"ஆய்வில் உள்ளது"},
  soonHead:{en:"Being researched",ta:"ஆய்வில் உள்ளவை"},
  soonSub:{en:"Full timelines with sources are on the way",ta:"மூலங்களுடன் முழுக் காலவரிசை விரைவில்"},
  coming:{en:"Coming up",ta:"அடுத்து வருபவை"},
  comingTitle:{en:"Stories we are following next",ta:"நாங்கள் அடுத்துப் பின்தொடரும் செய்திகள்"},
  comingSub:{en:"These stories are not published yet. Each one gets a full timeline, with every update linked to its sources, once it has been checked. Want one sooner? Write to stories@1value.in",ta:"இந்தச் செய்திகள் இன்னும் வெளியிடப்படவில்லை. சரிபார்க்கப்பட்டவுடன், ஒவ்வொரு புதுப்பிப்பும் அதன் மூலங்களுடன் இணைக்கப்பட்ட முழுக் காலவரிசை வெளியாகும். ஏதேனும் ஒன்று விரைவில் வேண்டுமா? எழுதவும்: stories@1value.in"},
  comingSearchLabel:{en:"Search planned stories",ta:"திட்டமிடப்பட்ட செய்திகளைத் தேடுங்கள்"},
  comingSearchPlaceholder:{en:"Search a topic, place or question…",ta:"தலைப்பு, இடம் அல்லது கேள்வியைத் தேடுங்கள்…"},
  comingFilterLabel:{en:"Filter by region",ta:"பகுதி வாரியாக வடிகட்டவும்"},
  comingShown:{en:"{n} stories shown",ta:"{n} செய்திகள் காட்டப்படுகின்றன"},
  comingNoMatch:{en:"No stories match this search. Try another term or choose another region.",ta:"இந்தத் தேடலுக்கு செய்திகள் இல்லை. வேறு சொல்லை முயற்சிக்கவும் அல்லது வேறு பகுதியைத் தேர்ந்தெடுக்கவும்."},
  checking:{en:"We are checking",ta:"சரிபார்ப்பது"},
  comingCount:{en:"{n} more stories we are following",ta:"நாங்கள் பின்தொடரும் மேலும் {n} செய்திகள்"},
  seeList:{en:"See the list",ta:"பட்டியலைப் பார்க்க"},
  today:{en:"Today",ta:"இன்று"},
  footAbout:{en:"An independent record of important stories across Tamil Nadu and India. We connect dated developments to the sources behind them.",ta:"தமிழ்நாடு மற்றும் இந்தியாவின் முக்கியச் செய்திகளின் சுயாதீனப் பதிவு. தேதிவாரியான முன்னேற்றங்களை அவற்றின் மூலங்களுடன் இணைக்கிறோம்."},
  personId:{en:"Person ID",ta:"நபர் எண்"},
  updateNo:{en:"No.",ta:"எண்"},
  linkUpdateTitle:{en:"Link to this update",ta:"இந்தப் புதுப்பிப்புக்கான இணைப்பு"},
  siteTitle:{en:"1value — News aggregation and analytical platform",ta:"1value — செய்தித் தொகுப்பு மற்றும் பகுப்பாய்வுத் தளம்"},
  personMetaTail:{en:"Everything they said or argued in our stories, in date order, with sources.",ta:"எங்கள் செய்திகளில் அவர் சொன்னவை அல்லது வாதிட்டவை அனைத்தும், தேதி வரிசையில், மூலங்களுடன்."},
  personTitleTail:{en:"statements and record",ta:"கூற்றுகளும் பதிவுகளும்"},
  personStories:{en:"Stories involving this person",ta:"இந்த நபர் தொடர்புடைய செய்திகள்"},
  personStoriesSub:{en:"Open a story to see its complete timeline. Entries involving this person are highlighted.",ta:"ஒரு செய்தியைத் திறந்து அதன் முழுக் காலவரிசையையும் பார்க்கவும். இந்த நபர் தொடர்புடைய பதிவுகள் தனியாகக் காட்டப்படும்."},
  personNoStories:{en:"No tracked stories are linked to this person yet.",ta:"இந்த நபருடன் தொடர்புடைய செய்திகள் இன்னும் பதிவாகவில்லை."},
  personStoryEntries:{en:"recorded entries",ta:"பதிவுகள்"},
  personOpenTimeline:{en:"View timeline",ta:"காலவரிசையைப் பார்க்க"},
  personDrawerClose:{en:"Close timeline",ta:"காலவரிசையை மூடவும்"},
  personFullStory:{en:"Open full story",ta:"முழுச் செய்தியைத் திற"},
  personMentioned:{en:"Mentioned in development",ta:"முன்னேற்றத்தில் குறிப்பிடப்பட்டவர்"},
  personReaction:{en:"Reaction recorded",ta:"எதிர்வினை பதிவு செய்யப்பட்டது"},
  personStatement:{en:"Statement recorded",ta:"கூற்று பதிவு செய்யப்பட்டது"},
  personCourtAction:{en:"Named in court development",ta:"நீதிமன்ற முன்னேற்றத்தில் பெயர் குறிப்பிடப்பட்டது"},
  personDocumentAction:{en:"Named in official document or update",ta:"அதிகாரப்பூர்வ ஆவணம் அல்லது புதுப்பிப்பில் பெயர் குறிப்பிடப்பட்டது"},
  personDirect:{en:"Primary person in this update",ta:"இந்தப் புதுப்பிப்பின் முதன்மை நபர்"},
  personCourtArgument:{en:"Court argument recorded",ta:"நீதிமன்ற வாதம் பதிவு செய்யப்பட்டது"},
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
  ias:{en:"IAS officers",ta:"ஐ.ஏ.எஸ். அதிகாரிகள்"},
  ips:{en:"IPS officers",ta:"ஐ.பி.எஸ். அதிகாரிகள்"},
  forest:{en:"Forest Department officers",ta:"வனத்துறை அதிகாரிகள்"},
  politician:{en:"Politicians",ta:"அரசியல்வாதிகள்"},
  lawyer:{en:"Lawyers",ta:"வழக்கறிஞர்கள்"},
  court:{en:"Courts",ta:"நீதிமன்றங்கள்"},
  official:{en:"Officials",ta:"அதிகாரிகள்"},
  company:{en:"Companies",ta:"நிறுவனங்கள்"},
  factchecker:{en:"Fact-checkers",ta:"உண்மை சரிபார்ப்பாளர்கள்"},
  writer:{en:"Writers",ta:"எழுத்தாளர்கள்"},
  agency:{en:"Investigating agencies",ta:"விசாரணை அமைப்புகள்"},
  publisher:{en:"Publishers",ta:"பதிப்பாளர்கள்"},
  activist:{en:"Activists",ta:"செயற்பாட்டாளர்கள்"}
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
const fmt = d => D(String(d||"").slice(0,10)).toLocaleDateString(loc(), {day:"numeric", month:"short", year:"numeric"});
const fmtDM = d => D(String(d||"").slice(0,10)).toLocaleDateString(loc(), {day:"numeric", month:"short"});
/* Exact elapsed labels require a timestamp; date-only records use calendar-day age. */
const relativeAge = value => {
  if (!value) return "";
  const raw=String(value), hasTime=/T\d{2}:\d{2}/.test(raw);
  const parsed=new Date(raw.length===10?raw+"T00:00:00":raw);
  if (Number.isNaN(parsed.getTime())) return "";
  const now=new Date(), rtf=new Intl.RelativeTimeFormat(loc(),{numeric:"always"});
  if (hasTime) {
    const seconds=Math.round((parsed.getTime()-now.getTime())/1000), abs=Math.abs(seconds);
    if(abs<45)return seconds>0?rtf.format(1,"minute"):"Just now";
    if(abs<3600)return rtf.format(Math.round(seconds/60),"minute");
    if(abs<86400)return rtf.format(Math.round(seconds/3600),"hour");
  }
  const targetDate=new Date(raw.slice(0,10)+"T00:00:00");
  const base=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const target=new Date(targetDate.getFullYear(),targetDate.getMonth(),targetDate.getDate());
  const days=Math.round((target-base)/86400000);
  if(days===0)return "Today";
  if(days===-1)return "1 day ago";
  if(days<0&&days>=-6)return rtf.format(days,"day");
  if(days<=-7&&days>=-13)return "1 week ago";
  if(days<=-14&&days>=-20)return "2 weeks ago";
  if(days<0&&days>-30)return rtf.format(Math.round(days/7),"week");
  if(days<=-30&&days>-365)return rtf.format(Math.round(days/30.44),"month");
  if(days<=-365)return rtf.format(Math.round(days/365.25),"year");
  return rtf.format(days,"day");
};
const ageHtml = value => {
  const label=relativeAge(value); if(!label)return "";
  const raw=String(value), parsed=new Date(raw.length===10?raw+"T00:00:00":raw);
  if(Number.isNaN(parsed.getTime()))return '<span class="relative-age age-old">'+esc(label)+'</span>';
  const now=new Date(), hasTime=/T\d{2}:\d{2}/.test(raw), ageMs=now.getTime()-parsed.getTime();
  const ageDays=hasTime?ageMs/86400000:Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(parsed.getFullYear(),parsed.getMonth(),parsed.getDate()))/86400000);
  const tone=ageMs<0?'age-future':ageDays<=0?'age-live':ageDays<=1?'age-recent':ageDays<=2?'age-two-days':ageDays<=7?'age-week':'age-old';
  return '<span class="relative-age '+tone+'">'+esc(label)+'</span>';
};
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const today = () => { const t = TODAY ? new Date(TODAY) : new Date(); t.setHours(0,0,0,0); return t; };
const months = days => Math.max(1, Math.round(days / 30.44));
/* 950 -> 950, 1234 -> 1.2K, 25600 -> 26K, 1500000 -> 1.5M */
const compact = n => n < 1000 ? String(n) : new Intl.NumberFormat("en", {notation:"compact", maximumFractionDigits: n < 10000 || (n >= 1e6 && n < 1e7) ? 1 : 0}).format(n);
const viewSpan = s => `<span class="views" data-vpath="${storyPath(s)}" hidden></span>`;

/* Addresses. Every page has one fixed address in each language. */
const langPrefix = l => (l === "ta" ? "/ta" : "");
const storyPath = s => `/story/${s.uid.toLowerCase()}/${s.slug}/`;
const storyShortPath = s => `/story/${s.uid.toLowerCase()}/`;
const personPath = id => `/person/${PEOPLE[id].num}/${PEOPLE[id].slug}/`;
const personShortPath = id => `/person/${PEOPLE[id].num}/`;
const href = (path, l) => BASE + langPrefix(l || LANG) + path;

const story = id => STORIES.find(s => s.id === id);
const sorted = s => [...s.updates].sort((a,b) => a.date.localeCompare(b.date));
const firstDate = s => sorted(s)[0].date;
const lastDate = s => sorted(s).slice(-1)[0].date;
const activity = s => [lastDate(s), s.added || ""].sort().slice(-1)[0];
const isNew = s => s.added && daysBetween(D(s.added), today()) <= 7;
const initials = name => String(name).replace(/^(Adv\.|வழக்கறிஞர்)\s*/, "").split(/[\s.]+/).filter(Boolean).slice(-2).map(w => w[0]).join("").toUpperCase();
const KIND_ICONS = {
  court:'<path d="M12 3 3 7.5h18L12 3Z"/><path d="M5 10v7M9.5 10v7M14.5 10v7M19 10v7"/><path d="M3 20h18"/>',
  agency:'<path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9.5 4.1-1.9 7-5.3 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  company:'<path d="M4 21V5l8-2v18"/><path d="M12 9h8v12"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/><path d="M2 21h20"/>',
  publisher:'<path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0V5.5Z"/><path d="M12 5.5V19"/>'
};
/* ---- Fast photos: use Wikimedia Commons' resized copies instead of full-size originals ----
   Commons serves thumbnails at thumb.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/<W>px-<File>,
   where <a>/<ab> come from the MD5 of the file name. We request standard widths only, let the
   browser choose with srcset, and fall back to the original file if a size is not available. */
const md5 = (str) => { const b = unescape(encodeURIComponent(str)), n = b.length, w = [];
  for (let i = 0; i < n; i++) w[i >> 2] |= b.charCodeAt(i) << ((i % 4) * 8);
  w[n >> 2] |= 0x80 << ((n % 4) * 8); w[(((n + 8) >> 6) + 1) * 16 - 2] = n * 8;
  const S = [7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21], K = [];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
  let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
  for (let o = 0; o < w.length; o += 16) { let a = a0, bb = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) { let f, g; const r = i >> 4;
      if (r === 0) { f = (bb & c) | (~bb & d); g = i; } else if (r === 1) { f = (d & bb) | (~d & c); g = (5 * i + 1) % 16; }
      else if (r === 2) { f = bb ^ c ^ d; g = (3 * i + 5) % 16; } else { f = c ^ (bb | ~d); g = (7 * i) % 16; }
      const t = d; d = c; c = bb; const x = (a + f + K[i] + (w[o + g] | 0)) | 0, sh = S[r * 4 + (i % 4)];
      bb = (bb + ((x << sh) | (x >>> (32 - sh)))) | 0; a = t; }
    a0 = (a0 + a) | 0; b0 = (b0 + bb) | 0; c0 = (c0 + c) | 0; d0 = (d0 + d) | 0; }
  return [a0, b0, c0, d0].map(v => { let h = ""; for (let i = 0; i < 4; i++) h += ((v >>> (i * 8)) & 255).toString(16).padStart(2, "0"); return h; }).join(""); };
const COMMONS_W = [120, 250, 330, 500, 960, 1280, 1920];
const commonsFile = src => { const m = /commons\.wikimedia\.org\/wiki\/Special:FilePath\/([^?#]+)/.exec(String(src || "")); if (!m) return null;
  let f; try { f = decodeURIComponent(m[1]); } catch (e) { f = m[1]; } f = f.replace(/ /g, "_"); return /\.(jpe?g|png|gif|webp|svg|tiff?)$/i.test(f) ? f : null; };
const commonsThumb = (src, width) => { const f = commonsFile(src); if (!f) return src; const h = md5(f), enc = encodeURIComponent(f).replace(/%2C/g, ",").replace(/%28/g, "(").replace(/%29/g, ")");
  const ext = /\.svg$/i.test(f) ? ".png" : /\.tiff?$/i.test(f) ? ".jpg" : ""; const pre = /\.tiff?$/i.test(f) ? "lossy-page1-" : "";
  /* MediaWiki names the thumbnail "thumbnail.<ext>" when the file name is over 160 bytes */
  const long = unescape(encodeURIComponent(f)).length > 160, tail = long ? "thumbnail." + (f.split(".").pop()) : enc;
  return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${enc}/${pre}${width}px-${tail}${ext}`; };
/* <img> with srcset of Commons thumbnails; falls back to the original file, then (avatars) to initials. */
const photoImg = (src, opts) => { opts = opts || {}; const f = commonsFile(src);
  const ws = COMMONS_W.filter(x => x >= (opts.min || 0) && x <= (opts.max || 1920));
  const main = f ? commonsThumb(src, opts.main || ws[Math.min(ws.length - 1, 1)]) : src;
  const set = f ? ` srcset="${ws.map(x => esc(commonsThumb(src, x)) + " " + x + "w").join(", ")}" sizes="${esc(opts.sizes || "100vw")}"` : "";
  const fb = opts.fallback ? `this.replaceWith(document.createTextNode(this.dataset.fallback))` : ``;
  return `<img${opts.cls ? ` class="${opts.cls}"` : ""} src="${esc(main)}"${set} alt="${esc(opts.alt || "")}"${opts.w ? ` width="${opts.w}" height="${opts.h || opts.w}"` : ""}${opts.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${opts.style ? ` style="${opts.style}"` : ""}${opts.fallback ? ` data-fallback="${esc(opts.fallback)}"` : ""} data-orig="${esc(src)}" onerror="if(!this.dataset.tried&amp;&amp;this.dataset.orig&amp;&amp;this.currentSrc!==this.dataset.orig){this.dataset.tried=1;this.removeAttribute('srcset');this.src=this.dataset.orig;}else{this.onerror=null;${fb}}">`; };
function avatar(id, size){
  const p = PEOPLE[id]; size = size || 44;
  if (p.photo && p.photo.src) return photoImg(p.photo.src, {cls: "avatar", alt: T(p.name), fallback: initials(T(p.name)), w: size, max: size <= 60 ? 120 : 250, main: size <= 60 ? 120 : 250, sizes: size + "px", style: `width:${size}px;height:${size}px;object-fit:cover`});
  if (KIND_ICONS[p.kind]) return `<span class="avatar ico" style="width:${size}px;height:${size}px" aria-hidden="true"><svg viewBox="0 0 24 24" width="${Math.round(size*.5)}" height="${Math.round(size*.5)}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${KIND_ICONS[p.kind]}</svg></span>`;
  return `<span class="avatar ini" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.38)}px" aria-hidden="true">${esc(initials(T(p.name)))}</span>`;
}
const photoCredit = ph => ph && ph.credit ? `<div class="credit">${U("photoCredit")}: ${ph.link ? `<a href="${esc(ph.link)}" target="_blank" rel="noopener">${esc(ph.credit)}</a>` : esc(ph.credit)}</div>` : "";
/* The picture for a story: its first licensed photo, otherwise its drawn cover (see src/covers.js). */
const storyPic = s => { const ph = Array.isArray(s.photos) ? s.photos.find(p => p && p.src) : (s.image && s.image.src ? s.image : null);
  return ph ? {src: ph.src, alt: T(ph.alt) || T(ph.caption) || "", photo: true} : {src: href("/assets/covers/" + String(s.uid).toLowerCase() + ".svg"), alt: "", photo: false}; };
const storyPicHtml = (s, cls, lazy) => { const p = storyPic(s); const img = p.photo ? (lazy ? photoImg(p.src, {max: 250, main: 250, sizes: "96px"}) : photoImg(p.src, {min: 330, max: 960, main: 500, sizes: "(max-width:700px) 100vw, 380px"})) : `<img src="${esc(p.src)}" alt=""${lazy ? ' loading="lazy"' : ""} decoding="async">`; return `<span class="${cls}${p.photo ? "" : " is-ill"}">${img}${p.photo ? "" : '<em>Illustration</em>'}</span>`; };
const renderStoryCover = s => storyPic(s).photo ? "" : `<figure class="sp-cover"><img src="${esc(storyPic(s).src)}" alt=""><figcaption>Illustration of the setting. Not a photograph of the events.</figcaption></figure>`;
const renderStoryPhotos = s => { const photos = Array.isArray(s.photos) ? s.photos.filter(ph => ph && ph.src) : []; if (!photos.length) return ""; return '<section class="story-photos" aria-labelledby="story-photos-title"><h2 id="story-photos-title">Story photos</h2><div class="story-photo-grid">' + photos.map((ph, i) => '<figure class="story-photo">' + photoImg(ph.src, {alt: T(ph.alt) || T(ph.caption) || "Story photograph", min: 500, max: 1920, main: 960, sizes: "(max-width:900px) 100vw, 860px", eager: i === 0}) + '<figcaption>' + (ph.caption ? '<span>' + esc(T(ph.caption)) + '</span>' : "") + (ph.date ? '<time datetime="' + esc(ph.date) + '">' + fmt(ph.date) + '</time>' : "") + (ph.credit ? '<div class="credit">Photo: <a href="' + esc(ph.link || "#") + '" target="_blank" rel="noopener">' + esc(ph.credit) + '</a>' + (ph.license ? ' · <a href="' + esc(ph.licenseLink || "#") + '" target="_blank" rel="noopener">' + esc(ph.license) + '</a>' : "") + '</div>' : "") + '</figcaption></figure>').join("") + '</div></section>'; };
const personLink = id => PEOPLE[id] ? `<a href="${href(personPath(id))}">${esc(T(PEOPLE[id].name))}</a>` : "";
const storyLink = s => href(storyPath(s));
const statusTag = s => `<span class="status s-${s.status}">${esc(T(STATUS[s.status]))}</span>`;
const STATES = {
  "andhra-pradesh":"Andhra Pradesh","arunachal-pradesh":"Arunachal Pradesh","assam":"Assam","bihar":"Bihar","chhattisgarh":"Chhattisgarh","goa":"Goa","gujarat":"Gujarat","haryana":"Haryana","himachal-pradesh":"Himachal Pradesh","jharkhand":"Jharkhand","karnataka":"Karnataka","kerala":"Kerala","madhya-pradesh":"Madhya Pradesh","maharashtra":"Maharashtra","manipur":"Manipur","meghalaya":"Meghalaya","mizoram":"Mizoram","nagaland":"Nagaland","odisha":"Odisha","punjab":"Punjab","rajasthan":"Rajasthan","sikkim":"Sikkim","tamil-nadu":"Tamil Nadu","telangana":"Telangana","tripura":"Tripura","uttar-pradesh":"Uttar Pradesh","uttarakhand":"Uttarakhand","west-bengal":"West Bengal",
  "andaman-nicobar":"Andaman and Nicobar Islands","chandigarh":"Chandigarh","dadra-nagar-haveli-daman-diu":"Dadra and Nagar Haveli and Daman and Diu","delhi":"Delhi","jammu-kashmir":"Jammu and Kashmir","ladakh":"Ladakh","lakshadweep":"Lakshadweep","puducherry":"Puducherry"
};
/* Which state a story belongs to. Tamil Nadu stories use scope "tn"; other Indian stories use scope "national" with state:"kerala" etc. */
const stateOf = s => s.scope === "tn" ? "tamil-nadu" : (s.scope === "national" && s.state && STATES[s.state] ? s.state : null);
const placeOf = s => s.scope === "tn" ? `${esc(T(DISTRICTS[s.district]))}, ${U("scopeTN")}` : esc(T(s.place) || U(s.scope === "world" ? "scopeWorld" : "scopeIN"));

/* The logo: "[1]value" with a POLITICS tag under "value" (December 2026). Text is drawn as outlines, so no font is needed. */
const LOGO_LIGHT = `<svg class="mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 575 246" role="img" aria-label="1value Politics"><path fill="#1F8FE0" d="M31.8 169.9Q25.0 169.9 20.7 165.6Q16.5 161.3 16.5 154.6V34.9Q16.5 28.1 20.7 23.8Q25.0 19.6 31.8 19.6H57.3V35.8H38.8Q34.8 35.8 34.8 40.3V149.2Q34.8 153.7 38.8 153.7H57.3V169.9Z"/><path fill="#0E1A33" d="M98.3 133.0V42.1H95.6L81.6 75.4H61.4L82.9 28.0H117.6V133.0Z"/><path fill="#1F8FE0" d="M129.9 169.9V153.7H148.3Q152.4 153.7 152.4 149.2V40.3Q152.4 35.8 148.3 35.8H129.9V19.6H155.4Q162.1 19.6 166.4 23.8Q170.7 28.1 170.7 34.9V154.6Q170.7 161.3 166.4 165.6Q162.1 169.9 155.4 169.9Z"/><path fill="#0E1A33" d="M207.2 133.0 183.6 58.6H203.7L220.9 119.2H223.6L240.8 58.6H261.0L237.2 133.0Z M297.0 135.1Q289.0 135.1 282.7 132.3Q276.4 129.5 272.7 124.2Q269.0 118.9 269.0 111.2Q269.0 103.6 272.7 98.4Q276.4 93.2 282.9 90.6Q289.5 88.0 297.9 88.0H318.2V83.8Q318.2 78.5 315.0 75.1Q311.7 71.8 304.5 71.8Q297.4 71.8 294.0 75.0Q290.5 78.2 289.5 83.3L272.0 77.5Q273.9 71.8 277.8 67.0Q281.8 62.3 288.5 59.4Q295.2 56.5 304.7 56.5Q319.5 56.5 328.0 63.8Q336.5 71.2 336.5 85.1V112.9Q336.5 117.4 340.7 117.4H346.7V133.0H334.2Q328.6 133.0 325.0 130.3Q321.4 127.6 321.4 123.1V122.9H318.5Q318.0 124.7 315.9 127.6Q313.7 130.6 309.2 132.8Q304.7 135.1 297.0 135.1ZM300.2 119.8Q308.2 119.8 313.2 115.3Q318.2 110.9 318.2 103.6V102.1H299.2Q294.0 102.1 291.0 104.3Q288.0 106.6 288.0 110.6Q288.0 114.7 291.1 117.2Q294.2 119.8 300.2 119.8Z M360.5 133.0V28.0H379.4V133.0Z M428.8 134.2Q420.1 134.2 413.6 130.2Q407.0 126.2 403.4 119.2Q399.8 112.1 399.8 103.0V58.6H418.7V101.5Q418.7 109.9 422.9 114.1Q427.0 118.3 434.6 118.3Q443.3 118.3 448.1 112.5Q452.9 106.7 452.9 96.4V58.6H471.8V133.0H453.2V123.2H450.5Q448.7 127.0 443.8 130.6Q438.8 134.2 428.8 134.2Z M526.8 135.1Q515.6 135.1 507.2 130.3Q498.7 125.6 494.0 117.0Q489.2 108.4 489.2 96.7V94.9Q489.2 83.2 493.9 74.5Q498.5 65.9 506.9 61.2Q515.3 56.5 526.4 56.5Q537.4 56.5 545.5 61.3Q553.6 66.2 558.1 74.8Q562.6 83.5 562.6 94.9V101.3H508.4Q508.7 109.0 514.1 113.8Q519.5 118.6 527.3 118.6Q535.3 118.6 539.0 115.1Q542.8 111.7 544.8 107.5L560.2 115.6Q558.1 119.5 554.1 124.0Q550.1 128.6 543.5 131.8Q536.9 135.1 526.8 135.1ZM508.6 87.2H543.4Q542.8 80.8 538.2 76.9Q533.6 73.0 526.3 73.0Q518.6 73.0 514.1 76.9Q509.6 80.8 508.6 87.2Z"/><rect x="185.2" y="180" width="379.8" height="62.0" rx="12.0" fill="#0E1A33"/><path fill="#FFFFFF" d="M212.6 225.4V197.4H224.1Q226.8 197.4 228.8 198.4Q230.8 199.5 231.9 201.4Q233.1 203.3 233.1 206.0V206.5Q233.1 209.1 231.9 211.1Q230.7 213.0 228.7 214.1Q226.7 215.1 224.1 215.1H217.9V225.4ZM217.9 210.3H223.6Q225.5 210.3 226.6 209.3Q227.8 208.2 227.8 206.4V206.0Q227.8 204.2 226.6 203.2Q225.5 202.2 223.6 202.2H217.9Z M270.9 225.9Q265.6 225.9 262.5 223.0Q259.3 220.1 259.3 214.7V208.0Q259.3 202.6 262.5 199.7Q265.6 196.8 270.9 196.8Q276.1 196.8 279.3 199.7Q282.4 202.6 282.4 208.0V214.7Q282.4 220.1 279.3 223.0Q276.1 225.9 270.9 225.9ZM270.9 221.2Q273.8 221.2 275.5 219.5Q277.1 217.8 277.1 214.9V207.8Q277.1 205.0 275.5 203.2Q273.8 201.5 270.9 201.5Q267.9 201.5 266.3 203.2Q264.6 205.0 264.6 207.8V214.9Q264.6 217.8 266.3 219.5Q267.9 221.2 270.9 221.2Z M310.3 225.4V197.4H315.5V220.6H328.3V225.4Z M355.2 225.4V197.4H360.4V225.4Z M395.4 225.4V202.2H387.3V197.4H408.9V202.2H400.7V225.4Z M435.7 225.4V197.4H441.0V225.4Z M480.1 225.9Q474.9 225.9 471.9 223.0Q468.9 220.1 468.9 214.7V208.0Q468.9 202.6 471.9 199.7Q474.9 196.8 480.1 196.8Q485.3 196.8 488.1 199.6Q490.9 202.4 490.9 207.4V207.6H485.7V207.2Q485.7 204.7 484.4 203.1Q483.0 201.5 480.1 201.5Q477.3 201.5 475.7 203.2Q474.1 205.0 474.1 207.9V214.8Q474.1 217.7 475.7 219.5Q477.3 221.2 480.1 221.2Q483.0 221.2 484.4 219.6Q485.7 218.0 485.7 215.5V214.8H490.9V215.4Q490.9 220.3 488.1 223.1Q485.3 225.9 480.1 225.9Z M528.2 225.9Q525.0 225.9 522.5 224.8Q520.0 223.6 518.6 221.4Q517.2 219.3 517.2 216.2V215.1H522.4V216.2Q522.4 218.8 524.0 220.0Q525.5 221.3 528.2 221.3Q530.9 221.3 532.3 220.2Q533.6 219.1 533.6 217.4Q533.6 216.3 533.0 215.6Q532.3 214.8 531.0 214.4Q529.8 213.9 528.0 213.5L527.1 213.3Q524.2 212.7 522.1 211.7Q520.1 210.7 519.0 209.1Q517.9 207.5 517.9 205.0Q517.9 202.4 519.1 200.6Q520.3 198.8 522.5 197.8Q524.7 196.8 527.7 196.8Q530.7 196.8 533.1 197.8Q535.4 198.8 536.8 200.9Q538.1 202.9 538.1 205.9V207.1H532.9V205.9Q532.9 204.3 532.3 203.3Q531.7 202.4 530.5 201.9Q529.3 201.4 527.7 201.4Q525.3 201.4 524.2 202.3Q523.1 203.2 523.1 204.8Q523.1 205.8 523.6 206.6Q524.1 207.3 525.2 207.8Q526.3 208.2 528.0 208.6L528.9 208.8Q531.9 209.4 534.1 210.4Q536.3 211.4 537.6 213.1Q538.8 214.7 538.8 217.3Q538.8 219.8 537.5 221.8Q536.2 223.7 533.8 224.8Q531.5 225.9 528.2 225.9Z"/></svg>`;
const LOGO_DARK = `<svg class="mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 575 246" role="img" aria-label="1value Politics"><path fill="#1F8FE0" d="M31.8 169.9Q25.0 169.9 20.7 165.6Q16.5 161.3 16.5 154.6V34.9Q16.5 28.1 20.7 23.8Q25.0 19.6 31.8 19.6H57.3V35.8H38.8Q34.8 35.8 34.8 40.3V149.2Q34.8 153.7 38.8 153.7H57.3V169.9Z"/><path fill="#FFFFFF" d="M98.3 133.0V42.1H95.6L81.6 75.4H61.4L82.9 28.0H117.6V133.0Z"/><path fill="#1F8FE0" d="M129.9 169.9V153.7H148.3Q152.4 153.7 152.4 149.2V40.3Q152.4 35.8 148.3 35.8H129.9V19.6H155.4Q162.1 19.6 166.4 23.8Q170.7 28.1 170.7 34.9V154.6Q170.7 161.3 166.4 165.6Q162.1 169.9 155.4 169.9Z"/><path fill="#FFFFFF" d="M207.2 133.0 183.6 58.6H203.7L220.9 119.2H223.6L240.8 58.6H261.0L237.2 133.0Z M297.0 135.1Q289.0 135.1 282.7 132.3Q276.4 129.5 272.7 124.2Q269.0 118.9 269.0 111.2Q269.0 103.6 272.7 98.4Q276.4 93.2 282.9 90.6Q289.5 88.0 297.9 88.0H318.2V83.8Q318.2 78.5 315.0 75.1Q311.7 71.8 304.5 71.8Q297.4 71.8 294.0 75.0Q290.5 78.2 289.5 83.3L272.0 77.5Q273.9 71.8 277.8 67.0Q281.8 62.3 288.5 59.4Q295.2 56.5 304.7 56.5Q319.5 56.5 328.0 63.8Q336.5 71.2 336.5 85.1V112.9Q336.5 117.4 340.7 117.4H346.7V133.0H334.2Q328.6 133.0 325.0 130.3Q321.4 127.6 321.4 123.1V122.9H318.5Q318.0 124.7 315.9 127.6Q313.7 130.6 309.2 132.8Q304.7 135.1 297.0 135.1ZM300.2 119.8Q308.2 119.8 313.2 115.3Q318.2 110.9 318.2 103.6V102.1H299.2Q294.0 102.1 291.0 104.3Q288.0 106.6 288.0 110.6Q288.0 114.7 291.1 117.2Q294.2 119.8 300.2 119.8Z M360.5 133.0V28.0H379.4V133.0Z M428.8 134.2Q420.1 134.2 413.6 130.2Q407.0 126.2 403.4 119.2Q399.8 112.1 399.8 103.0V58.6H418.7V101.5Q418.7 109.9 422.9 114.1Q427.0 118.3 434.6 118.3Q443.3 118.3 448.1 112.5Q452.9 106.7 452.9 96.4V58.6H471.8V133.0H453.2V123.2H450.5Q448.7 127.0 443.8 130.6Q438.8 134.2 428.8 134.2Z M526.8 135.1Q515.6 135.1 507.2 130.3Q498.7 125.6 494.0 117.0Q489.2 108.4 489.2 96.7V94.9Q489.2 83.2 493.9 74.5Q498.5 65.9 506.9 61.2Q515.3 56.5 526.4 56.5Q537.4 56.5 545.5 61.3Q553.6 66.2 558.1 74.8Q562.6 83.5 562.6 94.9V101.3H508.4Q508.7 109.0 514.1 113.8Q519.5 118.6 527.3 118.6Q535.3 118.6 539.0 115.1Q542.8 111.7 544.8 107.5L560.2 115.6Q558.1 119.5 554.1 124.0Q550.1 128.6 543.5 131.8Q536.9 135.1 526.8 135.1ZM508.6 87.2H543.4Q542.8 80.8 538.2 76.9Q533.6 73.0 526.3 73.0Q518.6 73.0 514.1 76.9Q509.6 80.8 508.6 87.2Z"/><rect x="185.2" y="180" width="379.8" height="62.0" rx="12.0" fill="#1F8FE0"/><path fill="#FFFFFF" d="M212.6 225.4V197.4H224.1Q226.8 197.4 228.8 198.4Q230.8 199.5 231.9 201.4Q233.1 203.3 233.1 206.0V206.5Q233.1 209.1 231.9 211.1Q230.7 213.0 228.7 214.1Q226.7 215.1 224.1 215.1H217.9V225.4ZM217.9 210.3H223.6Q225.5 210.3 226.6 209.3Q227.8 208.2 227.8 206.4V206.0Q227.8 204.2 226.6 203.2Q225.5 202.2 223.6 202.2H217.9Z M270.9 225.9Q265.6 225.9 262.5 223.0Q259.3 220.1 259.3 214.7V208.0Q259.3 202.6 262.5 199.7Q265.6 196.8 270.9 196.8Q276.1 196.8 279.3 199.7Q282.4 202.6 282.4 208.0V214.7Q282.4 220.1 279.3 223.0Q276.1 225.9 270.9 225.9ZM270.9 221.2Q273.8 221.2 275.5 219.5Q277.1 217.8 277.1 214.9V207.8Q277.1 205.0 275.5 203.2Q273.8 201.5 270.9 201.5Q267.9 201.5 266.3 203.2Q264.6 205.0 264.6 207.8V214.9Q264.6 217.8 266.3 219.5Q267.9 221.2 270.9 221.2Z M310.3 225.4V197.4H315.5V220.6H328.3V225.4Z M355.2 225.4V197.4H360.4V225.4Z M395.4 225.4V202.2H387.3V197.4H408.9V202.2H400.7V225.4Z M435.7 225.4V197.4H441.0V225.4Z M480.1 225.9Q474.9 225.9 471.9 223.0Q468.9 220.1 468.9 214.7V208.0Q468.9 202.6 471.9 199.7Q474.9 196.8 480.1 196.8Q485.3 196.8 488.1 199.6Q490.9 202.4 490.9 207.4V207.6H485.7V207.2Q485.7 204.7 484.4 203.1Q483.0 201.5 480.1 201.5Q477.3 201.5 475.7 203.2Q474.1 205.0 474.1 207.9V214.8Q474.1 217.7 475.7 219.5Q477.3 221.2 480.1 221.2Q483.0 221.2 484.4 219.6Q485.7 218.0 485.7 215.5V214.8H490.9V215.4Q490.9 220.3 488.1 223.1Q485.3 225.9 480.1 225.9Z M528.2 225.9Q525.0 225.9 522.5 224.8Q520.0 223.6 518.6 221.4Q517.2 219.3 517.2 216.2V215.1H522.4V216.2Q522.4 218.8 524.0 220.0Q525.5 221.3 528.2 221.3Q530.9 221.3 532.3 220.2Q533.6 219.1 533.6 217.4Q533.6 216.3 533.0 215.6Q532.3 214.8 531.0 214.4Q529.8 213.9 528.0 213.5L527.1 213.3Q524.2 212.7 522.1 211.7Q520.1 210.7 519.0 209.1Q517.9 207.5 517.9 205.0Q517.9 202.4 519.1 200.6Q520.3 198.8 522.5 197.8Q524.7 196.8 527.7 196.8Q530.7 196.8 533.1 197.8Q535.4 198.8 536.8 200.9Q538.1 202.9 538.1 205.9V207.1H532.9V205.9Q532.9 204.3 532.3 203.3Q531.7 202.4 530.5 201.9Q529.3 201.4 527.7 201.4Q525.3 201.4 524.2 202.3Q523.1 203.2 523.1 204.8Q523.1 205.8 523.6 206.6Q524.1 207.3 525.2 207.8Q526.3 208.2 528.0 208.6L528.9 208.8Q531.9 209.4 534.1 210.4Q536.3 211.4 537.6 213.1Q538.8 214.7 538.8 217.3Q538.8 219.8 537.5 221.8Q536.2 223.7 533.8 224.8Q531.5 225.9 528.2 225.9Z"/></svg>`;
const logo = (dark) => `<span class="logo">${dark ? LOGO_DARK : LOGO_LIGHT}</span>`;

/* Stable id for each update: date plus its order on that date, e.g. 2026-11-10-1 */
function updateIds(s){
  const ids = new Map();
  s.updates.forEach(u => ids.set(u, `update-${u.n}`));
  return ids;
}

function ageBlock(s){
  const start = D(firstDate(s));
  const end = s.status === "closed" ? D(lastDate(s)) : today();
  return {n: daysBetween(start, end), ymd: ymdBetween(start, end), closed: s.status === "closed", label: U(s.status === "closed" ? "daysTook" : "daysOpen")};
}
/* Calendar difference in years, months and days */
function ymdBetween(a, b){
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  return {y, m, d};
}
/* The rubber stamp: plain days under a year, otherwise years, months and days */
function stampHtml(a, big){
  const cls = `stamp${big ? " big" : ""}`;
  if (a.n < 365) return `<span class="${cls}"><span class="num">${a.n.toLocaleString(loc())}</span><span class="lbl">${a.label}</span></span>`;
  const {y, m, d} = a.ymd;
  const part = (n, one, many) => `<span class="ymdp"><b>${n}</b> <i>${n === 1 ? one : many}</i></span>`;
  return `<span class="${cls} long" title="${a.n.toLocaleString(loc())} days"><span class="num ymd">${part(y, "year", "years")}${m ? part(m, "month", "months") : ""}${d ? part(d, "day", "days") : ""}</span><span class="lbl">${U(a.closed ? "tookL" : "sinceL")}</span></span>`;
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
  const rawText = u.text ? String(T(u.text)).trim() : "";
  const textHtml = rawText
    ? rawText.split(/\n\s*\n/).map(p => `<p class="entry-text">${esc(p).replace(/\n/g,"<br>")}</p>`).join("")
    : "";
  let supporting = "";
  if (u.quote) supporting += quoteHtml(u.quote);
  (u.sides || []).forEach(x => {
    supporting += `<div class="side"><span class="for">${esc(T(x.side))}</span>${x.person ? `<span class="who">${personLink(x.person)}</span>: ` : ""}${esc(T(x.text))}</div>`;
  });
  if (u.result) supporting += `<div class="result"><strong>${U("court")}:</strong> ${esc(T(u.result))}</div>`;
  const who = u.person ? `<span class="by">${personLink(u.person)}${u.role ? ", " + esc(T(u.role)) : ""}</span>` : "";
  const inStory = opts.showStory ? `<span class="by">${U("inStory")}: <a href="${storyLink(s)}">${esc(T(s.title))}</a></span>` : "";
  const anchor = opts.uid ? `<a class="ulink" href="${opts.showStory ? storyLink(s) : ""}#${opts.uid}" title="${U("linkUpdateTitle")}">${U("linkUpdate")}</a>` : "";
  const sources = sourceLinks(u);
  return `<li class="entry${opts.latest ? " latest" : ""}${opts.related ? " person-related" : ""}" ${opts.uid && !opts.showStory ? `id="${opts.uid}"` : ""} data-type="${u.type}" style="--c:${t.c}">
    <div class="date">${fmtDM(u.date)}${ageHtml(u.datetime||u.timestamp||u.date)}</div>
    <div class="spine"><span class="dot"></span></div>
    <div class="body"><div class="head"><span class="kind">${esc(T(t))}</span>${u.n ? `<span class="by">${U("updateNo")} ${u.n}</span>` : ""}${who}${inStory}${anchor}</div><div class="entry-copy">${textHtml}${supporting}</div>${sources}</div>
  </li>`;
}

function gapHtml(text, note){
  return `<li class="entry gap"><div></div><div class="spine"></div>
    <div class="gaptext"><span class="tape">${esc(text)}</span>${note ? `<em>${esc(note)}</em>` : ""}</div></li>`;
}

/* =====================================================
   4. PAGE RENDERERS (return HTML strings)
   ===================================================== */

/* Activity charts use only dated, source-linked updates already recorded in 1value. */
function annualActivityRows(stories){
 const counts=new Map();
 stories.forEach(s=>(s.updates||[]).forEach(u=>{const y=String(u.date||"").slice(0,4);if(/^\d{4}$/.test(y))counts.set(y,(counts.get(y)||0)+1);}));
 return [...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([label,count])=>({label,count}));
}
function homepageActivity(stories){
 const rows=annualActivityRows(stories);if(!rows.length)return "";
 const max=Math.max(1,...rows.map(x=>x.count)),total=stories.reduce((n,s)=>n+(s.updates||[]).length,0);
 return '<section class="home-activity" aria-labelledby="home-activity-title"><div class="home-activity-head"><div><p class="home-kicker">The record so far</p><h2 id="home-activity-title">Activity over time</h2><p>Source-linked developments recorded across all tracked stories, by year.</p></div><strong>'+total+'<span> recorded updates</span></strong></div><div class="home-year-chart" role="img" aria-label="Recorded updates by year: '+rows.map(x=>x.label+", "+x.count).join("; ")+'">'+rows.map(x=>'<div class="home-year-column"><b>'+x.count+'</b><span class="home-year-track"><i style="height:'+Math.max(4,x.count/max*100)+'%"></i></span><small>'+esc(x.label)+'</small></div>').join("")+'</div><p class="home-activity-note">Counts reflect 1value’s published timeline entries, not the total number of real-world events or news reports.</p></section>';
}
function storySparkBars(s){
 const dated=(s.updates||[]).filter(u=>/^\d{4}-\d{2}-\d{2}$/.test(u.date||""));if(!dated.length)return "";
 const end=dated.map(u=>u.date.slice(0,7)).sort().slice(-1)[0],parts=end.split("-").map(Number),start=new Date(parts[0],parts[1]-12,1),counts=new Map();
 dated.forEach(u=>{const k=u.date.slice(0,7);counts.set(k,(counts.get(k)||0)+1);});
 const months=Array.from({length:12},(_,i)=>{const d=new Date(start.getFullYear(),start.getMonth()+i,1),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");return {key:k,count:counts.get(k)||0};});
 const max=Math.max(1,...months.map(x=>x.count));
 return '<span class="story-spark" role="img" aria-label="Monthly recorded updates: '+months.map(x=>x.key+", "+x.count).join("; ")+'" title="Monthly updates in the 12-month period ending '+end+'">'+months.map(x=>'<i style="height:'+(x.count?Math.max(8,x.count/max*100):3)+'%;" class="'+(x.count?"has-activity":"")+'"></i>').join("")+'</span>';
}

/* ---------- Home page (redesign, Dec 2026): easy to read, simple, short, pictorial ---------- */
const NH_ICONS={
  court:'<path d="M12 3v18M5 7h14M7 7l-3 7h6zM17 7l-3 7h6z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
  list:'<path d="M4 5h16M4 12h16M4 19h10"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17.5" cy="9" r="2.6"/><path d="M17 14.6c2.4.2 4 1.8 4.6 4.4"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const nhIcon=(k,c,s)=>`<svg width="${s||28}" height="${s||28}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NH_ICONS[k]}</svg>`;
const NH_STATUS={court:{c:"#8A5A12",bg:"#FBF3E6",icon:"court",step:3},ongoing:{c:"#5A6273",bg:"#EEF0F3",icon:"clock",step:2},closed:{c:"#1F7A5A",bg:"#E6F4EE",icon:"check",step:4},open:{c:"#5B3FA8",bg:"#ECE7FA",icon:"flag",step:1}};
const NH_STAGES=["Started","Developing","In court","Closed"];
const nhStatus=s=>NH_STATUS[s.status]||NH_STATUS.ongoing;
function nhStageBar(s){
  const st=nhStatus(s),step=st.step;
  return `<div class="nh-stage" role="img" aria-label="Stage ${step} of 4: ${NH_STAGES[step-1]}">${NH_STAGES.map((l,i)=>`<span class="nh-stage-step${i<step?" on":""}${i===step-1?" now":""}"><i></i><small>${l}</small></span>`).join("")}</div>`;
}
function nhSentenceEnd(txt){
  /* end of the first sentence, without stopping at initials (M. Arif Khan) or short forms (Dr., No., Rs.) */
  const re=/[.!?](?=\s+[A-Z0-9"'‘“(]|$)/g;let m;
  while((m=re.exec(txt))){const before=txt.slice(0,m.index);if(/(^|[\s(])([A-Z]|Dr|Mr|Mrs|Ms|No|Nos|Rs|St|Sr|Jr|Prof|Smt|Thiru|Tmt|vs|Ltd|Co|Govt|Dept|Hon|Gen|Lt|Col|Capt|Insp|Supt|Addl|Spl|Hon'ble)$/.test(before))continue;return m.index+1;}
  return txt.length;
}
function nhOneLine(u,max){
  const txt=String(T(u.text)||(u.quote?T(u.quote):"")||"").replace(/\s+/g," ").trim();
  return clip(txt.slice(0,nhSentenceEnd(txt)),max||150);
}
const nhShortDate=d=>D(d).toLocaleDateString(loc(),{day:"numeric",month:"short"});
function renderHome(state){
  state=state||{scope:"tn",status:"all",district:"all",sort:"recent",limit:Infinity};
  const t=today(),wk=new Date(t);wk.setDate(wk.getDate()-6);
  const allUps=STORIES.flatMap(s=>s.updates||[]);
  const thisWeek=allUps.filter(u=>D(u.date)>=wk&&D(u.date)<=t).length;
  const by=(k,v)=>STORIES.filter(s=>s[k]===v).length;
  const nCourt=by("status","court"),nOngoing=STORIES.length-nCourt-by("status","closed")-by("status","open"),nClosed=by("status","closed"),nOpen=by("status","open");
  const nTN=by("scope","tn"),nIN=by("scope","national"),nWD=by("scope","world");
  const recent=[...STORIES].sort((a,b)=>activity(b).localeCompare(activity(a)));
  /* hero */
  const tile=(icon,c,n,label)=>`<div class="nh-tile">${nhIcon(icon,c,30)}<b>${n}</b><span>${label}</span></div>`;
  const hero=`<section class="nh-hero">
    <div class="nh-hero-text">
      <h1>Every story.<br><span>From start to end.</span></h1>
      <p class="nh-lead">We track each story from the first report to the final word, so you never lose the thread.</p>
      <form class="nh-search" role="search" action="${href("/search/")}" method="get">
        <label for="nh-q" class="sr-only">${U("search")}</label>
        <input id="nh-q" type="search" name="q" placeholder="Search a story, person or place" autocomplete="off">
        <button type="submit">${U("search")}</button>
      </form>
    </div>
    <div class="nh-tiles">${tile("list","#5B3FA8",STORIES.length,"stories we follow")}${tile("clock","#1F7A5A",thisWeek,"new updates this week")}${tile("court","#8A5A12",nCourt,"waiting for court")}${tile("people","#2B5C9E",Object.keys(PEOPLE).length,"people and institutions")}</div>
  </section>`;
  /* today in 60 seconds */
  const card=s=>{const st=nhStatus(s),ids=updateIds(s),u=sorted(s).slice(-1)[0];
    return `<article class="nh-card">
      <a class="nh-card-pic" href="${storyLink(s)}" tabindex="-1" aria-hidden="true">${storyPicHtml(s,"nh-pic")}</a>
      <div class="nh-card-top"><span class="nh-card-icon" style="background:${st.bg}">${nhIcon(st.icon,st.c,26)}</span><span class="nh-card-meta"><b style="color:${st.c}">${esc(T(STATUS[s.status]||STATUS.ongoing))}</b><span>${esc(placeOf(s))} · ${nhShortDate(lastDate(s))}</span></span></div>
      <h3><a href="${storyLink(s)}">${esc(T(s.title))}</a></h3>
      <p>${esc(nhOneLine(u))}</p>
      ${nhStageBar(s)}
      <a class="nh-more" href="${storyLink(s)}#${ids.get(u)}">${s.updates.length} updates · Read the latest <span aria-hidden="true">→</span></a>
    </article>`;};
  const todayHtml=`<section class="nh-sec" aria-labelledby="nh-today"><div class="nh-head"><h2 id="nh-today">Today in 60 seconds</h2><span>The 3 stories that moved most recently</span></div>
    <div class="nh-cards">${recent.slice(0,3).map(card).join("")}</div></section>`;
  /* browse tiles */
  const bt=(attr,val,icon,c,label,n)=>`<button type="button" class="nh-browse" ${attr}="${val}">${nhIcon(icon,c,32)}<b>${label}</b><span>${n}</span></button>`;
  const browse=`<section class="nh-sec" aria-labelledby="nh-browse"><div class="nh-head"><h2 id="nh-browse">Pick where to start</h2></div>
    <div class="nh-browse-grid">${bt("data-pick","scope:tn","pin","#5B3FA8","Tamil Nadu",nTN)}${bt("data-pick","scope:national","flag","#2B5C9E","India",nIN)}${bt("data-pick","scope:world","globe","#0F6E7A","World",nWD)}${bt("data-pick","status:court","court","#8A5A12","In court",nCourt)}${bt("data-pick","status:ongoing","clock","#5A6273","Ongoing",nOngoing)}
    <a class="nh-browse" href="${href("/people/")}">${nhIcon("people","#B3261E",32)}<b>People</b><span>${Object.keys(PEOPLE).length}</span></a></div></section>`;
  /* pictorial bars */
  const bar=(parts)=>`<div class="nh-bar" role="img" aria-label="${parts.map(p=>p[0]+" "+p[1]).join(", ")}">${parts.filter(p=>p[0]).map(p=>`<span style="flex:${p[0]};background:${p[2]}"></span>`).join("")}</div><div class="nh-bar-key">${parts.filter(p=>p[0]).map(p=>`<span><b style="color:${p[2]}">${p[0]}</b> ${p[1]}</span>`).join("")}</div>`;
  const bars=`<section class="nh-bars"><div class="nh-panel"><h2>Where the stories are</h2>${bar([[nTN,"Tamil Nadu","#5B3FA8"],[nIN,"India","#2B5C9E"],[nWD,"World","#0F6E7A"]])}</div>
    <div class="nh-panel"><h2>Where they stand</h2>${bar([[nCourt,"Waiting for court","#8A5A12"],[nOngoing,"Ongoing","#8C93A0"],[nClosed,"Closed","#1F7A5A"],[nOpen,"Just started","#5B3FA8"]])}</div></section>`;
  /* people in the news (last 30 days) */
  const cut=new Date(t);cut.setDate(cut.getDate()-29);
  const pm=new Map();
  STORIES.forEach(s=>(s.updates||[]).forEach(u=>{if(D(u.date)<cut||D(u.date)>t)return;
    new Set([u.person,...(u.mentions||[]),...((u.sides||[]).map(x=>x.person))].filter(Boolean)).forEach(id=>{if(!PEOPLE[id]||["court","agency","company","publisher"].includes(PEOPLE[id].kind))return;
      const e=pm.get(id)||{n:0,st:new Set()};e.n++;e.st.add(s.id);pm.set(id,e);});}));
  const top=[...pm.entries()].sort((a,b)=>b[1].n-a[1].n).slice(0,4);
  const peopleHtml=top.length?`<section class="nh-sec" aria-labelledby="nh-people"><div class="nh-head"><h2 id="nh-people">In the news this month</h2><a href="${href("/people/")}">All people →</a></div>
    <div class="nh-people">${top.map(([id,e])=>`<a class="nh-person" href="${href(personPath(id))}">${avatar(id,48)}<span><b>${esc(T(PEOPLE[id].name))}</b><small>${stPlural(e.n,"update")} · ${stPlural(e.st.size,"story","stories")}</small></span></a>`).join("")}</div></section>`:"";
  /* all stories */
  const districts=[...new Set(STORIES.filter(s=>s.scope==="tn").map(s=>s.district).filter(Boolean))].sort();
  let list=STORIES.filter(s=>(state.scope==="all"||s.scope===state.scope)&&(state.status==="all"||(state.status==="ongoing"?!["court","closed","open"].includes(s.status):s.status===state.status))&&(state.scope!=="tn"||state.district==="all"||s.district===state.district));
  list.sort((a,b)=>state.sort==="recent"?activity(b).localeCompare(activity(a)):lastDate(a).localeCompare(lastDate(b)));
  const seg=(attr,opts,cur)=>opts.map(([v,l])=>`<button type="button" class="nh-chip" ${attr}="${v}" aria-pressed="${cur===v}">${l}</button>`).join("");
  const row=s=>{const st=nhStatus(s);return `<li><a href="${storyLink(s)}">${storyPicHtml(s,"nh-thumb",true)}<i style="background:${st.c}" title="${esc(T(STATUS[s.status]||STATUS.ongoing))}"></i><span class="nh-row-t">${isNew(s)?`<span class="newtag">${U("newTag")}</span>`:""}${esc(T(s.title))}<small>${esc(placeOf(s))}</small></span><span class="nh-row-m">${stPlural(s.updates.length,"update")} · ${nhShortDate(lastDate(s))}</span><span class="nh-arrow" aria-hidden="true">→</span></a></li>`;};
  const allHtml=`<section class="nh-sec" id="all-stories" aria-labelledby="nh-all"><div class="nh-head"><h2 id="nh-all">All stories</h2><span>${stPlural(list.length,"story","stories")}</span></div>
    <div class="nh-filters"><div role="group" aria-label="Where">${seg("data-scope",[["tn","Tamil Nadu"],["national","India"],["world","World"],["all","All"]],state.scope)}</div>
      <div role="group" aria-label="Status">${seg("data-status",[["all","Any status"],["court","In court"],["ongoing","Ongoing"]],state.status)}</div>
      ${state.scope==="tn"?`<label class="sr-only" for="dist">${U("districtLabel")}</label><select id="dist"><option value="all">${U("allDistricts")}</option>${districts.map(d=>`<option value="${d}" ${state.district===d?"selected":""}>${esc(T(DISTRICTS[d]))}</option>`).join("")}</select>`:""}
      <label class="sr-only" for="sort">${U("sortLabel")}</label><select id="sort"><option value="recent" ${state.sort==="recent"?"selected":""}>Latest first</option><option value="quiet" ${state.sort==="quiet"?"selected":""}>Quietest first</option></select></div>
    ${list.length?`<ul class="nh-list">${list.slice(0,state.limit).map(row).join("")}</ul>`:`<p class="nh-empty">${U("noStories")}</p>`}
    ${list.length>state.limit?`<button type="button" class="nh-showmore" data-more="1">Show ${Math.min(15,list.length-state.limit)} more stories</button>`:""}
  </section>`;
  return `<div class="nh">${hero}${todayHtml}${browse}${bars}${peopleHtml}${allHtml}</div>`;
}
/* Shared evidence-based activity summaries for story and person pages. */
function analyticsPanel(title,note,rows){
  if(!rows.length)return `<section class="analytics panel"><h3>${title}</h3><p class="analytics-note">${note}</p><p class="muted">Not enough dated records to chart yet.</p></section>`;
  const max=Math.max(1,...rows.map(x=>x.count));
  return `<section class="analytics panel"><h3>${title}</h3><p class="analytics-note">${note}</p><div class="analytics-bars" role="img" aria-label="${title}: ${rows.map(x=>x.label+", "+x.count).join("; ")}">${rows.map(x=>`<div class="analytics-row"><span class="analytics-label">${esc(x.label)}</span><span class="analytics-track"><span class="analytics-fill" style="width:${Math.max(4,x.count/max*100)}%"></span></span><b class="analytics-value">${x.count}</b></div>`).join("")}</div></section>`;
}
function monthRows(entries){
  const counts=new Map();
  entries.forEach(e=>{const k=String(e.date||"").slice(0,7);if(/^\d{4}-\d{2}$/.test(k))counts.set(k,(counts.get(k)||0)+1);});
  return [...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0])).slice(-12).map(([k,count])=>({label:new Date(k+"-01T00:00:00").toLocaleDateString(loc(),{month:"short",year:"2-digit"}),count}));
}
function activityRows(entries,period){
  const valid=entries.filter(e=>/^\d{4}-\d{2}-\d{2}$/.test(e.date||""));
  if(!valid.length)return [];
  const end=today(),start=new Date(end);
  if(period==="30d")start.setDate(start.getDate()-29);
  else if(period==="90d")start.setDate(start.getDate()-89);
  else if(period==="1y")start.setFullYear(start.getFullYear()-1);
  else if(period==="5y")start.setFullYear(start.getFullYear()-5);
  else start.setFullYear(1);
  const filtered=valid.filter(e=>D(e.date)>=start&&D(e.date)<=end),counts=new Map();
  filtered.forEach(e=>{
    const d=D(e.date);let key,label;
    if(period==="30d"||period==="90d"){const day=new Date(d);day.setDate(day.getDate()-day.getDay());key=String(day.getFullYear())+"-"+String(day.getMonth()+1).padStart(2,"0")+"-"+String(day.getDate()).padStart(2,"0");label=day.toLocaleDateString(loc(),{day:"numeric",month:"short"});}
    else if(period==="5y"||(period==="all"&&filtered.length>24)){key=String(d.getFullYear());label=key;}
    else{key=e.date.slice(0,7);label=new Date(key+"-01T00:00:00").toLocaleDateString(loc(),{month:"short",year:"2-digit"});}
    counts.set(key,{label,count:(counts.get(key)?.count||0)+1});
  });
  return [...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([,v])=>v);
}
function typeRows(entries){
  const counts=new Map();entries.forEach(e=>{const k=e.type||"other";counts.set(k,(counts.get(k)||0)+1);});
  return [...counts.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([k,count])=>({label:T(TYPES[k]||{en:k}),count}));
}
function nextStepItems(value){
  const raw=String(T(value)||"").replace(/\s+/g," ").trim();
  if(!raw)return [];
  const protectedText=raw.replace(/\b(G\.O\.|No\.|Dr\.|Mr\.|Ms\.|Mrs\.|etc\.)/gi,x=>x.replace(/\./g,"~dot~"));
  let parts=protectedText.split(/;\s+(?=[A-Z0-9])/);
  if(parts.length<2)parts=protectedText.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
  return parts.map(x=>x.replace(/~dot~/g,".").trim().replace(/^[•\-\s]+|[.;\s]+$/g,"")).filter(Boolean).slice(0,3);
}
function nextStepPanel(s){
  const items=nextStepItems(s.nextStepText);
  return items.length?'<section class="panel p-next-step"><h2>Next step</h2><ol>'+items.map(x=>'<li>'+esc(clip(x,180))+'</li>').join("")+'</ol></section>':"";
}
/* Public-reaction assessments are editorial annotations, never inferred from headlines.
   Schema on an update: publicReaction:{intensity:0..10, emotions:{anger,anticipation,joy,trust,fear,surprise,sadness,disgust}, basis:"...", evidence:"..."}.
   The parent update's dated source links are the evidence trail. */
const REACTION_EMOTIONS=[
  ["anger","Anger"],["anticipation","Anticipation"],["joy","Joy"],["trust","Trust"],
  ["fear","Fear"],["surprise","Surprise"],["sadness","Sadness"],["disgust","Disgust"]
];
function validPublicReaction(update){
  const r=update&&update.publicReaction;
  if(!r||!r.evidence||!r.basis||!Array.isArray(update.sources)||!update.sources.some(x=>x&&x.u))return false;
  if(typeof r.intensity!=="number"||!Number.isFinite(r.intensity)||r.intensity<0||r.intensity>10)return false;
  return REACTION_EMOTIONS.every(([key])=>typeof (r.emotions||{})[key]==="number"&&Number.isFinite(r.emotions[key])&&r.emotions[key]>=0&&r.emotions[key]<=10);
}
function reactionPeriodStart(period){
  const d=today();
  if(period==="30d")d.setDate(d.getDate()-29);
  else if(period==="90d")d.setDate(d.getDate()-89);
  else if(period==="1y")d.setFullYear(d.getFullYear()-1);
  else if(period==="5y")d.setFullYear(d.getFullYear()-5);
  else d.setFullYear(1);
  return d;
}
function publicReactionRecords(updates,period){
  const start=reactionPeriodStart(period||"all"),end=today();
  return (updates||[]).filter(u=>validPublicReaction(u)&&/^\d{4}-\d{2}-\d{2}$/.test(u.date||"")&&D(u.date)>=start&&D(u.date)<=end);
}
function reactionTrendRows(records,period){
  const groups=new Map();
  records.forEach(u=>{
    const d=D(u.date);let key,label;
    if(period==="30d"||period==="90d"){
      const week=new Date(d);week.setDate(week.getDate()-week.getDay());
      key=week.toISOString().slice(0,10);label=week.toLocaleDateString(loc(),{day:"numeric",month:"short"});
    }else if(period==="5y"||period==="all"){
      key=String(d.getFullYear());label=key;
    }else{
      key=u.date.slice(0,7);label=new Date(key+"-01T00:00:00").toLocaleDateString(loc(),{month:"short",year:"2-digit"});
    }
    const g=groups.get(key)||{label,total:0,count:0};
    g.total+=u.publicReaction.intensity;g.count++;groups.set(key,g);
  });
  return [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([,g])=>({label:g.label,value:g.total/g.count,count:g.count}));
}
function publicReactionAnalytics(updates,period,scope){
  const records=publicReactionRecords(updates,period);
  const heading=scope==="person"?"Public reaction in updates involving this person":"Emotional impact and documented public reaction";
  const note=scope==="person"
    ?"These scores describe source-documented reactions in story updates where this person appears. They do not measure the person’s own emotions or prove that the person caused the reaction."
    :"Scores describe reactions documented in the cited sources, not the emotions of everyone affected or a population-wide poll.";
  if(!records.length)return '<section class="reaction-analytics" aria-label="'+heading+'"><div class="reaction-head"><div><h3>'+heading+'</h3><p>'+note+'</p></div><span class="reaction-empty-label">Not yet assessed</span></div><p class="reaction-empty">No updates in this period have a complete, source-linked public-reaction assessment. 1value does not generate emotion scores automatically from headlines or article wording.</p><p class="reaction-method">Assessment method: human-coded 0–10 ratings for eight core emotion dimensions and overall intensity, with an evidence note and source links on each assessed update.</p></section>';
  const avg=fn=>records.reduce((sum,u)=>sum+fn(u.publicReaction),0)/records.length;
  const intensity=avg(r=>r.intensity),emotionRows=REACTION_EMOTIONS.map(([key,label])=>({label,value:avg(r=>r.emotions[key])}));
  const emotions='<div class="reaction-emotions">'+emotionRows.map(x=>'<div class="reaction-emotion"><span>'+x.label+'</span><span class="reaction-track"><i style="width:'+Math.max(0,Math.min(100,x.value*10))+'%"></i></span><b>'+x.value.toFixed(1)+'</b></div>').join('')+'</div>';
  const trend=reactionTrendRows(records,period),trendMax=Math.max(1,...trend.map(x=>x.value));
  const trendHtml=trend.length?'<div class="reaction-trend">'+trend.map(x=>'<div class="reaction-trend-row"><span>'+esc(x.label)+'</span><span class="reaction-track"><i style="width:'+Math.max(2,x.value/trendMax*100)+'%"></i></span><b>'+x.value.toFixed(1)+'</b></div>').join('')+'</div>':'<p class="muted">No assessed records in this period.</p>';
  const bases=[...new Set(records.map(u=>String(u.publicReaction.basis)))].map(esc).join(' · ');
  const evidence=records.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(u=>{
    const sources=(u.sources||[]).filter(x=>x&&x.u).map(x=>'<a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.n||"Source")+'</a>').join(' · ');
    return '<li><div><strong>'+fmt(u.date)+'</strong> · Intensity '+u.publicReaction.intensity.toFixed(1)+'/10</div><p>'+esc(T(u.publicReaction.evidence))+'</p><small>Basis: '+esc(u.publicReaction.basis)+'</small><div class="reaction-evidence-sources">'+sources+'</div></li>';
  }).join('');
  const evidenceHtml='<details class="reaction-evidence"><summary>Review assessment evidence ('+records.length+')</summary><ol>'+evidence+'</ol></details>';
  return '<section class="reaction-analytics" aria-label="'+heading+'"><div class="reaction-head"><div><h3>'+heading+'</h3><p>'+note+'</p></div><span class="reaction-count">'+records.length+' assessed '+(records.length===1?'update':'updates')+'</span></div><div class="reaction-summary"><div><b>'+intensity.toFixed(1)+'/10</b><span>Average reaction intensity</span></div><div><b>'+records.length+'</b><span>Assessed updates</span></div><div><b>'+new Set(records.flatMap(u=>u.sources.filter(x=>x&&x.u).map(x=>x.u))).size+'</b><span>Distinct cited sources</span></div></div><div class="reaction-columns"><section><h4>Eight core emotion dimensions</h4><p class="reaction-subnote">Mean editorial assessment, 0–10.</p>'+emotions+'</section><section><h4>Intensity over time</h4><p class="reaction-subnote">Mean overall intensity per period.</p>'+trendHtml+'</section></div>'+evidenceHtml+'<p class="reaction-method">Assessment basis recorded: '+bases+'. Scores are editorial coding of cited evidence, not scientific measurements or representative polling. Each score must be reviewed against the source material.</p></section>';
}
function storyAnalytics(s,period){
  period=period||"all";
  const entries=s.updates.map(u=>({date:u.date,type:u.type})),people=new Set();
  s.updates.forEach(u=>personIdsInUpdate(u).forEach(id=>{if(PEOPLE[id])people.add(id);}));
  const dates=entries.map(e=>D(e.date)).sort((a,b)=>a-b),gaps=dates.slice(1).map((d,i)=>daysBetween(dates[i],d));
  const currentGap=Math.max(0,daysBetween(D(lastDate(s)),today())),longestGap=Math.max(0,...gaps),rows=activityRows(entries,period);
  const opts=[["30d","Last 30 days"],["90d","Last 90 days"],["1y","Last 1 year"],["5y","Last 5 years"],["all","All time"]];
  const select=`<label class="analytics-period">Time range <select id="story-activity-period">${opts.map(([v,l])=>`<option value="${v}" ${period===v?"selected":""}>${l}</option>`).join("")}</select></label>`;
  return `<section class="analytics-wrap" aria-label="Story analytics"><div class="analytics-heading"><div><h2>Activity over time</h2><p class="analytics-note">Dated developments recorded by 1value. Counts describe this timeline, not all real-world activity.</p></div>${select}</div><div class="analytics-summary"><div><b>${s.updates.length}</b><span>Recorded developments</span></div><div><b>${longestGap}</b><span>Longest gap between updates (days)</span></div><div><b>${currentGap}</b><span>Days since last recorded update</span></div></div><div class="analytics-grid">${analyticsPanel("Recorded activity","Timeline entries in the selected period.",rows)}${analyticsPanel("Types of development","Categories assigned to recorded updates.",typeRows(entries))}</div><p class="analytics-disclaimer">${people.size} people and organisations appear in the timeline. A mention does not imply wrongdoing, endorsement or responsibility.</p></section>`;
}
function personAnalytics(entries,period){
  period=period||"all";
  const clean=entries.filter(e=>e.u&&e.u.date);
  const opts=[["30d","Last 30 days"],["90d","Last 90 days"],["1y","Last 1 year"],["5y","Last 5 years"],["all","All time"]];
  const select='<label class="analytics-period">Time range <select id="person-analytics-period">'+opts.map(([v,l])=>'<option value="'+v+'" '+(period===v?"selected":"")+'>'+l+'</option>').join("")+'</select></label>';
  const start=reactionPeriodStart(period),filtered=clean.filter(e=>D(e.u.date)>=start&&D(e.u.date)<=today());
  const stories=new Set(filtered.map(e=>e.s.id)),months=new Set(filtered.map(e=>e.u.date.slice(0,7)));
  const rows=activityRows(filtered.map(e=>({date:e.u.date,type:e.u.type})),period);
  return '<section class="analytics-wrap person-analytics" aria-label="Person analytics"><div class="analytics-heading"><div><h2>Activity and public record</h2><p class="analytics-note">Counts describe 1value’s documented entries, not total real-world activity.</p></div>'+select+'</div><div class="analytics-summary"><div><b>'+filtered.length+'</b><span>Recorded entries</span></div><div><b>'+stories.size+'</b><span>Tracked stories</span></div><div><b>'+months.size+'</b><span>Active months</span></div></div><div class="analytics-grid">'+analyticsPanel("Recorded activity over time","Entries involving this person in 1value’s tracked updates.",rows)+analyticsPanel("Types of recorded entries","Categories assigned to those entries; not an assessment of the person.",typeRows(filtered.map(e=>({type:e.u.type}))))+'</div><p class="analytics-disclaimer">Counts reflect 1value’s records only. A mention or appearance does not imply wrongdoing, endorsement or responsibility.</p></section>'+publicReactionAnalytics(clean.map(e=>e.u),period,"person");
}

const STORY_ROLE_LABELS={court:"Courts and judicial officers",lawyer:"Lawyers",agency:"Investigating agencies",government:"Government and officials",company:"Companies and organisations",media:"Media and journalists",affected:"Victims and affected parties",other:"Other participants"};
function storyRole(p){if(p.storyRole&&STORY_ROLE_LABELS[p.storyRole])return p.storyRole;const map={court:"court",lawyer:"lawyer",agency:"agency",company:"company",publisher:"company",politician:"government",official:"government",factchecker:"media",writer:"media"};return map[p.kind]||"other";}
function expandableList(items,limit,render,tag,cls,label="View more"){
 const rest=items.slice(limit),list=rows=>`<${tag} class="${cls}">${rows.map(render).join("")}</${tag}>`;
 return list(items.slice(0,limit))+(rest.length?`<details class="more-details"><summary><span class="more-open">${label} (${rest.length})</span><span class="more-close">Show less</span></summary>${list(rest)}</details>`:"");
}
function renderStoryPeople(s,ids){
 const institutionKinds=new Set(["court","agency","company","publisher"]);
 const records=new Map();
 const add=(id)=>{const p=PEOPLE[id];if(p&&!records.has(id))records.set(id,{id,p,updates:[]});};
 ids.forEach(add);
 (s.updates||[]).forEach(u=>{
   personIdsInUpdate(u).forEach(id=>{
     add(id);
     const r=records.get(id);
     if(r)r.updates.push({n:u.n,date:u.date,sources:u.sources||[]});
   });
 });
 const all=[...records.values()].sort((a,b)=>T(a.p.name).localeCompare(T(b.p.name)));
 const people=all.filter(r=>!institutionKinds.has(r.p.kind));
 const institutions=all.filter(r=>institutionKinds.has(r.p.kind));
 const card=r=>{
   return '<article class="sp-card">' + '<div class="sp-card-portrait">' + avatar(r.id,72) + (r.p.photo ? '<small class="sp-photo-credit"><a href="' + esc(r.p.photo.link || "#") + '" target="_blank" rel="noopener">' + esc(r.p.photo.credit || "Photo source") + '</a></small>' : '') + '</div>' + '<div class="sp-card-main"><h3>' + personLink(r.id) + '</h3><p>' + esc(T(r.p.detail)) + '</p></div></article>';
 };
 const cards=(rows,cls)=>rows.length?'<div class="sp-card-grid '+cls+'">'+rows.map(card).join("")+'</div>':'';
 const peopleHtml=people.length?'<section class="sp-group"><h3>Individuals</h3>'+cards(people,"")+'</section>':"";
 const institutionsHtml=institutions.length?'<section class="sp-group"><h3>Institutions and organisations</h3>'+cards(institutions,"sp-institutions")+'</section>':"";
 const legal=(s.personStatuses||[]).filter(x=>x.person&&ids.includes(x.person)&&x.status&&x.date&&x.source).sort((a,b)=>b.date.localeCompare(a.date));
 const legalGroups=new Map();legal.forEach(x=>{const key=String(x.status).toLowerCase();if(!legalGroups.has(key))legalGroups.set(key,[]);if(!legalGroups.get(key).some(y=>y.person===x.person))legalGroups.get(key).push(x);});
 const legalHtml=legalGroups.size?'<section class="story-people-group legal-status-section"><h3>Legal status (dated and sourced)</h3>'+[...legalGroups.entries()].map(([status,list])=>'<div class="legal-status-group"><h4>'+esc(list[0].status)+'</h4><ul class="plist">'+list.map(x=>{const p=PEOPLE[x.person];return '<li class="pwa">'+avatar(x.person,34)+'<div>'+personLink(x.person)+'<span class="muted">'+esc(T(p.detail))+'</span><span class="legal-status">As of '+fmt(x.date)+' · <a href="'+esc(x.source)+'" target="_blank" rel="noopener">Source</a></span></div></li>';}).join("")+'</ul></div>').join("")+'</section>':"";
 return '<div class="story-people-visual">'+peopleHtml+institutionsHtml+'</div>'+legalHtml;
}

/* ---------- Story statistics (same structure as the 1value Cinema film statistics) ----------
   Two kinds of statistic, always labelled:
   observed   = counted directly from 1value's records for this story
   analytical = produced by 1value's method (activity score, evidence confidence, comparisons)
   Anything not recorded is shown as "Not documented", never as zero. */
const ST_WINDOWS={"7d":7,"30d":30,"1y":365,"5y":1825,"all":null};
const ST_KIND={observed:"Observed",analytical:"Analytical"};
const stKind=k=>`<span class="skind skind-${k}" title="${k==="observed"?"Counted directly from 1value records":"Produced by 1value methodology; see How we work"}">${ST_KIND[k]}</span>`;
const ST_ND='<span class="nd">Not documented</span>';
const stTile=(k,label,value,note)=>`<div class="stat"><div class="stat-top"><span class="stat-l">${label}</span>${stKind(k)}</div><div class="stat-v">${value}</div>${note?`<div class="stat-n">${note}</div>`:""}</div>`;
const stPanel=(title,body,kind,cls)=>`<section class="spanel${cls?" "+cls:""}"><header><h3>${title}</h3>${kind?stKind(kind):""}</header>${body}</section>`;
const stRow=(label,value)=>`<div class="srow"><span>${label}</span><span>${value}</span></div>`;
const stPlural=(n,one,many)=>`${n} ${n===1?one:(many||one+"s")}`;
function stHbars(rows,fmtV){
  const max=Math.max(1,...rows.map(r=>r.value));
  return `<div class="hbars">${rows.map(r=>`<div class="hbar"><div class="hbar-l">${r.label}</div><div class="hbar-t"><i style="width:${(100*r.value/max).toFixed(1)}%;background:${r.color||"var(--violet)"}"></i></div><div class="hbar-v">${fmtV?fmtV(r):r.value}</div></div>`).join("")}</div>`;
}
/* Who published a source: a known outlet from the media directory, otherwise the web address */
const ST_HOST=u=>{try{return new URL(u).hostname.replace(/^(www|m|amp|tamil|english|lite)\./,"");}catch(e){return "";}};
function stPublisher(src){
  const host=ST_HOST(src.u||"");
  if(hasM()){
    const m=MEDIA.find(m=>(m.site&&host&&ST_HOST(m.site)===host)||(m.match||[]).some(x=>String(src.n||"").startsWith(x)));
    if(m)return {key:"m"+m.num,label:T(m.name),m};
  }
  const name=String(src.n||host||"Source").split(/\s+[—–-]\s+|\s*\(/)[0].trim();
  return {key:host||name,label:name};
}
const ST_SOCIAL=/(^|\.)(youtube\.com|youtu\.be|x\.com|twitter\.com|facebook\.com|instagram\.com|t\.me|whatsapp\.com)$/;
const ST_LEGAL=/(^|\.)(livelaw\.in|barandbench\.com|verdictum\.in|lawbeat\.in|scobserver\.in|indiankanoon\.org|lawtrend\.in)$/;
function stSourceType(src){
  const u=String(src.u||""),host=ST_HOST(u);
  if(/\.pdf(\?|$)/i.test(u))return "document";
  if(/(^|\.)(newsonair\.gov\.in|ddnews\.gov\.in|prasarbharati\.gov\.in)$/.test(host))return "news";
  if(/(^|\.)(gov\.in|nic\.in|gov|gov\.uk|un\.org|eci\.gov\.in)$/.test(host)||/\bsci\.gov\.in|ecourts|hcmadras/.test(host))return "official";
  if(ST_SOCIAL.test(host))return "social";
  if(ST_LEGAL.test(host))return "legal";
  if(!host)return "other";
  return "news";
}
const ST_TYPE_LABEL={official:"Government or official",document:"Original document (PDF)",legal:"Legal news",news:"News outlet",social:"Social media or video",other:"Other"};
const ST_PRIMARY=new Set(["official","document"]);
/* Evidence confidence for one update (analytical): counts claims, not sources */
function stConfidence(u){
  const src=(u.sources||[]).filter(x=>x&&(x.u||x.n));
  if(!src.length)return "insufficient";
  const pubs=new Set(src.map(x=>stPublisher(x).key)),types=src.map(stSourceType);
  if(types.some(t=>ST_PRIMARY.has(t))||pubs.size>=2)return "high";
  if(types.some(t=>t==="news"||t==="legal"))return "medium";
  return "low";
}
const ST_CONF_WEIGHT={high:1,medium:0.8,low:0.5,insufficient:0.25};
function stActivity(s,win){
  const w=ST_WINDOWS[win],t=today();
  return s.updates.filter(u=>{const age=daysBetween(D(u.date),t);return age>=0&&(w==null||age<=w);}).reduce((sum,u)=>{
    const pubs=new Set((u.sources||[]).map(x=>stPublisher(x).key)).size;
    const corroboration=1+0.5*Math.min(Math.max(pubs-1,0),2);
    const age=daysBetween(D(u.date),t),recency=w?0.5+0.5*Math.max(0,1-age/w):1;
    return sum+ST_CONF_WEIGHT[stConfidence(u)]*corroboration*recency;
  },0);
}
function stCompute(s,win){
  const w=ST_WINDOWS[win],t=today();
  const ups=s.updates.filter(u=>{const age=daysBetween(D(u.date),t);return age>=0&&(w==null||age<=w);});
  const src=ups.flatMap(u=>u.sources||[]);
  const first=sorted(s)[0].date;
  const spanDays=w||Math.max(1,daysBetween(D(first),t));
  const perMonth=ups.length/Math.max(spanDays/30.4,1/30.4);
  return {ups,updates:ups.length,links:src.length,publishers:new Set(src.map(x=>stPublisher(x).key)).size,
    types:new Set(src.map(stSourceType)).size,perMonth,perWeek:perMonth/4.35,score:stActivity(s,win)};
}
function stLineChart(ups,win){
  const w=ST_WINDOWS[win],t=today();
  if(!ups.length)return '<div class="empty">No recorded developments in this period.</div>';
  const first=ups.map(u=>u.date).sort()[0];
  const span=w||Math.max(30,daysBetween(D(first),t)+1);
  const n=span<=31?span:span<=400?Math.ceil(span/7):Math.ceil(span/30.4);
  const unit=span<=31?"day":span<=400?"week":"month";
  const step=span/n,counts=new Array(n).fill(0);
  ups.forEach(u=>{const i=Math.min(n-1,Math.floor((span-daysBetween(D(u.date),t))/step));if(i>=0)counts[i]++;});
  const W=640,H=160,P=24,max=Math.max(1,...counts);
  const x=i=>P+(W-2*P)*(n===1?0.5:i/(n-1)),y=v=>H-P-(H-2*P)*(v/max);
  const pts=counts.map((c,i)=>`${x(i).toFixed(1)},${y(c).toFixed(1)}`).join(" ");
  const dots=counts.map((c,i)=>c?`<circle cx="${x(i).toFixed(1)}" cy="${y(c).toFixed(1)}" r="3.5" fill="#5B3FA8"><title>${stPlural(c,"development")}</title></circle>`:"").join("");
  const startD=new Date(t);startD.setDate(startD.getDate()-Math.round(span));
  const startLabel=startD.toLocaleDateString(loc(),{day:"numeric",month:"short",year:"numeric"});
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Developments per ${unit}, ${esc(startLabel)} to today" style="width:100%;height:auto;display:block">
    <line x1="${P}" x2="${W-P}" y1="${H-P}" y2="${H-P}" stroke="#D7DBE0"/><text x="${P}" y="${H-6}" fill="#5A6273" font-size="11">${esc(startLabel)}</text>
    <text x="${W-P}" y="${H-6}" fill="#5A6273" font-size="11" text-anchor="end">Today</text><text x="${P}" y="14" fill="#5A6273" font-size="11">max ${max} per ${unit}</text>
    <polyline points="${pts}" fill="none" stroke="#5B3FA8" stroke-width="2" stroke-linejoin="round"/>${dots}</svg>`;
}
function stActivityPanel(s,win){
  const c=stCompute(s,win);
  const typeRowsSt=Object.keys(TYPES).map(k=>({label:esc(T(TYPES[k])),value:c.ups.filter(u=>u.type===k).length,color:TYPES[k].c}));
  const chips=[["7d","7 days"],["30d","30 days"],["1y","1 year"],["5y","5 years"],["all","All time"]].map(([k,v])=>`<button type="button" class="chip" data-stwin="${k}" aria-pressed="${k===win}">${v}</button>`).join("");
  return stPanel("Activity over time",`<div class="chips" role="group" aria-label="Time window">${chips}</div>
    <div class="stat-grid small">
      ${stTile("observed","Developments",c.updates,stPlural(c.links,"source link"))}
      ${stTile("observed","Frequency",win==="7d"||win==="30d"?`${c.perWeek.toFixed(1)}/wk`:`${c.perMonth.toFixed(1)}/mo`,"distinct developments")}
      ${stTile("observed","Source diversity",c.publishers,`${stPlural(c.publishers,"publisher")} · ${stPlural(c.types,"type")}`)}
      ${stTile("analytical","Activity score",c.score.toFixed(1),"")}
    </div>
    <div class="act-split"><div class="chart-box">${stLineChart(c.ups,win)}</div>${stHbars(typeRowsSt)}</div>`);
}
const ST_ROLE_COLORS={court:"#8A5A12",lawyer:"#6B4E16",agency:"#2B5C9E",government:"#5B3FA8",company:"#0F6E7A",media:"#5A6273",affected:"#B3261E",other:"#8C93A0"};
function stGraph(s,records){
  const nodes=records.map(r=>{const role=storyRole(r.p);return {type:STORY_ROLE_LABELS[role],color:ST_ROLE_COLORS[role],label:T(r.p.name),href:href(personPath(r.id)),n:r.n};})
    .concat((s.related||[]).map(r=>story(r.id)).filter(Boolean).map(o=>({type:"Related story",color:"#1F7A5A",label:clip(T(o.title),40),href:storyLink(o)})));
  if(!nodes.length)return '<div class="empty">No linked records yet.</div>';
  const shown=nodes.slice(0,36),W=680,H=480,cx=W/2,cy=H/2;
  let edges="",dots="";
  shown.forEach((n,i)=>{
    const a=(2*Math.PI*i)/shown.length-Math.PI/2,x=cx+250*Math.cos(a),y=cy+190*Math.sin(a);
    const anchor=x<cx-20?"end":x>cx+20?"start":"middle",dx=anchor==="end"?-9:anchor==="start"?9:0;
    const r=n.n?Math.min(9,4+n.n):5;
    edges+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${n.color}" stroke-opacity=".35" stroke-width="${n.n?Math.min(4,1+n.n/2):1}"/>`;
    dots+=`<a href="${n.href}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${n.color}"><title>${esc(n.type)}: ${esc(n.label)}${n.n?` · in ${stPlural(n.n,"update")}`:""}</title></circle><text x="${(x+dx).toFixed(1)}" y="${(y+(anchor==="middle"?(y<cy?-12:20):4)).toFixed(1)}" text-anchor="${anchor}" fill="#5A6273" font-size="12">${esc(clip(n.label,34))}</text></a>`;
  });
  const counts=Object.entries(shown.reduce((m,n)=>{(m[n.type]=m[n.type]||{n:0,c:n.color}).n++;return m;},{}));
  return `<div class="chart-box" style="padding:8px"><svg viewBox="-110 -24 ${W+220} ${H+52}" role="img" aria-label="People, institutions and stories linked to this story">${edges}<circle cx="${cx}" cy="${cy}" r="11" fill="#5B3FA8"/><text x="${cx}" y="${cy+30}" text-anchor="middle" fill="#1B1F2A" font-size="14" font-weight="600">${esc(s.uid)}</text>${dots}</svg></div>
    <div class="legend">${counts.map(([t,v])=>`<span><i style="background:${v.c}"></i>${esc(t)} (${v.n})</span>`).join("")}${nodes.length>shown.length?`<span>${nodes.length-shown.length} more not drawn</span>`:""}</div>
    <p class="nd" style="margin:8px 0 0">Dot and line size show how many updates mention each person or institution. A link is not a finding of wrongdoing or responsibility.</p>`;
}
/* Expandable, evidence-led story relationship map. */
function storyRelationshipGraph(s,expanded,selected){
  const root="s:"+s.id,open=new Set(expanded||[root]),nodes=new Map(),edges=new Map(),queue=[{id:root,depth:0}],seen=new Set([root]);
  const addNode=(id,depth)=>{if(!nodes.has(id))nodes.set(id,{id,depth});};
  const addEdge=(a,b,meta)=>{const k=[a,b].sort().join("|");if(!edges.has(k))edges.set(k,{a,b,...meta});};
  const storyPeople=o=>[...new Set((o.updates||[]).flatMap(u=>personIdsInUpdate(u)).filter(id=>PEOPLE[id]))];
  addNode(root,0);
  while(queue.length&&nodes.size<90){
    const cur=queue.shift(),isStory=cur.id.startsWith("s:"),raw=cur.id.slice(2);
    if(!open.has(cur.id))continue;
    let neighbors=[];
    if(isStory){const o=story(raw);if(!o)continue;neighbors=storyPeople(o).map(pid=>({id:"p:"+pid,story:o,person:pid}));}
    else {const byStory=new Map();(psIndex().get(raw)||[]).forEach(r=>byStory.set(r.s.id,r.s));neighbors=[...byStory.values()].map(o=>({id:"s:"+o.id,story:o,person:raw}));}
    neighbors.forEach(n=>{
      if(nodes.size>=90)return;
      addNode(n.id,cur.depth+1);
      const pid=isStory?n.id.slice(2):raw,so=isStory?story(raw):n.story;
      let count=0,updates=[];
      (so.updates||[]).forEach(u=>{if(personIdsInUpdate(u).includes(pid)){count++;updates.push(u);}});
      addEdge(cur.id,n.id,{count,updates:updates.sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3),person:pid,story:so});
      if(!seen.has(n.id)){seen.add(n.id);queue.push({id:n.id,depth:cur.depth+1});}
    });
  }
  const maxDepth=Math.max(0,...[...nodes.values()].map(n=>n.depth)),byDepth=new Map();
  [...nodes.values()].filter(n=>n.depth>0).forEach(n=>{if(!byDepth.has(n.depth))byDepth.set(n.depth,[]);byDepth.get(n.depth).push(n);});
  const ringR=new Map();let radius=0;
  byDepth.forEach((arr,d)=>{radius+=Math.max(190,arr.length*29);ringR.set(d,radius);});
  const W=Math.max(1040,2*(radius+190)),H=Math.max(720,2*(radius+150)),cx=W/2,cy=H/2,pos=new Map([[root,[cx,cy]]]);
  byDepth.forEach((arr,d)=>arr.forEach((n,i)=>{const angle=2*Math.PI*i/arr.length-Math.PI/2,r=ringR.get(d);pos.set(n.id,[cx+r*Math.cos(angle),cy+r*Math.sin(angle)]);}));
  const palette=id=>id.startsWith("s:")?"#5B3FA8":(PEOPLE[id.slice(2)]&&PS_INSTITUTION_KINDS.has(PEOPLE[id.slice(2)].kind)?"#0F766E":"#2563EB");
  let lines="",shapes="";
  edges.forEach(e=>{const a=pos.get(e.a),b=pos.get(e.b);if(!a||!b)return;const color=e.count>=5?"#B91C1C":e.count>=3?"#EA580C":e.count===2?"#D97706":"#94A3B8";lines+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+color+'" stroke-width="'+Math.min(5,1+e.count*.65)+'" stroke-opacity=".72"/>';});
  nodes.forEach(n=>{
    const xy=pos.get(n.id),x=xy[0],y=xy[1],isStory=n.id.startsWith("s:"),o=isStory?story(n.id.slice(2)):null,p=!isStory?PEOPLE[n.id.slice(2)]:null;
    const label=isStory?T(o&&o.title):T(p&&p.name),short=clip(label,isStory?27:22),color=palette(n.id),isOpen=open.has(n.id),active=selected===n.id,w=isStory?178:150,h=48,sub=isStory?"STORY":(p&&PS_INSTITUTION_KINDS.has(p.kind)?"INSTITUTION":"PERSON");
    shapes+='<g class="rg-node'+(active?" is-selected":"")+(isOpen?" is-open":"")+'" data-rg-node="'+esc(n.id)+'" tabindex="0" role="button" aria-label="'+esc(label)+'; click to '+(isOpen?"collapse":"expand")+' connections"><rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="12" fill="#fff" stroke="'+color+'" stroke-width="'+(active?3:2)+'"/><text x="'+x+'" y="'+(y-4)+'" text-anchor="middle" fill="#202633" font-size="12" font-weight="650">'+esc(short)+'</text><text x="'+x+'" y="'+(y+13)+'" text-anchor="middle" fill="'+color+'" font-size="9" letter-spacing="1">'+sub+' · '+(isOpen?"−":"+")+'</text><title>'+esc(label)+'</title></g>';
  });
  const chosen=selected?[...edges.values()].find(e=>e.a===selected||e.b===selected):null;
  const detail=chosen?'<div class="rg-detail"><strong>'+esc(chosen.person&&PEOPLE[chosen.person]?T(PEOPLE[chosen.person].name):T(chosen.story&&chosen.story.title))+'</strong><span>'+chosen.count+' timeline update'+(chosen.count===1?"":"s")+' support this link.</span>'+chosen.updates.map(u=>'<div class="rg-proof"><span>'+fmt(u.date)+'</span> '+esc(clip(T(u.text)||T(u.quote)||"Recorded appearance",180))+(u.sources||[]).slice(0,2).map(src=>src.u?' · <a href="'+esc(src.u)+'" target="_blank" rel="noopener">'+esc(src.n||"Source")+'</a>':"").join("")+'</div>').join("")+'</div>':'<p class="nd">Select a node to inspect the evidence behind its connection.</p>';
  return '<div class="rg-wrap"><div class="rg-toolbar"><span><b>'+nodes.size+'</b> nodes · <b>'+edges.size+'</b> links</span><span>Click a node to expand or collapse</span><button type="button" class="chip" data-rg-reset>Reset map</button></div><div class="rg-canvas"><svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Expandable relationship map for '+esc(T(s.title))+'">'+lines+shapes+'</svg></div><div class="rg-legend"><span><i style="background:#5B3FA8"></i>Stories</span><span><i style="background:#2563EB"></i>People</span><span><i style="background:#0F766E"></i>Institutions</span><span><i style="background:#B91C1C"></i>More documented appearances</span></div>'+detail+'<p class="nd">Connections are based on people or institutions recorded in timeline updates. A shared appearance does not establish coordination, responsibility or wrongdoing. The map currently shows up to 90 nodes at a time.</p></div>';
}
function stRadar(records){
  const keys=REACTION_EMOTIONS,R=90,cx=130,cy=115,n=keys.length;
  const pt=(i,r)=>[cx+r*Math.sin(2*Math.PI*i/n),cy-r*Math.cos(2*Math.PI*i/n)];
  let g="";
  [2,4,6,8,10].forEach(lv=>{g+=`<polygon points="${keys.map((_,i)=>pt(i,R*lv/10).join(",")).join(" ")}" fill="none" stroke="#D7DBE0"/>`;});
  keys.forEach(([,label],i)=>{const [x,y]=pt(i,R+16);g+=`<line x1="${cx}" y1="${cy}" x2="${pt(i,R)[0]}" y2="${pt(i,R)[1]}" stroke="#D7DBE0"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#5A6273" font-size="10">${label}</text>`;});
  if(records.length){
    const avg=k=>records.reduce((sum,u)=>sum+u.publicReaction.emotions[k],0)/records.length;
    g+=`<polygon points="${keys.map(([k],i)=>pt(i,R*avg(k)/10).join(",")).join(" ")}" fill="#5B3FA833" stroke="#5B3FA8" stroke-width="2"/>`;
  } else g+=`<text x="${cx}" y="${cy+4}" text-anchor="middle" fill="#5A6273" font-size="12">Not assessed yet</text>`;
  return `<svg viewBox="0 0 260 235" role="img" aria-label="Documented public reaction" style="width:100%;max-width:300px;display:block;margin:auto">${g}</svg>`;
}
function storyStatistics(s,win,sgMode,sgDepth,sgReady,rgExpanded,rgSelected){
  win=win||"all";
  const ups=sorted(s),t=today();
  const allSrc=ups.flatMap(u=>(u.sources||[]).map(x=>Object.assign({date:u.date},x)));
  const uniq=[...new Map(allSrc.map(x=>[x.u||x.n,x])).values()];
  const pubMap=new Map();
  allSrc.forEach(x=>{const p=stPublisher(x);const e=pubMap.get(p.key)||{p,n:0,updates:new Set()};e.n++;pubMap.set(p.key,e);});
  const pubs=[...pubMap.values()].sort((a,b)=>b.n-a.n||a.p.label.localeCompare(b.p.label));
  const typeCount={};uniq.forEach(x=>{const k=stSourceType(x);typeCount[k]=(typeCount[k]||0)+1;});
  const primary=uniq.filter(x=>ST_PRIMARY.has(stSourceType(x))).length;
  const conf=["high","medium","low","insufficient"].map(k=>({k,n:ups.filter(u=>stConfidence(u)===k).length}));
  const multi=ups.filter(u=>new Set((u.sources||[]).map(x=>stPublisher(x).key)).size>=2).length;
  const single=ups.filter(u=>new Set((u.sources||[]).map(x=>stPublisher(x).key)).size===1).length;
  const qs=s.questions||[],openQ=qs.filter(q=>q.status==="open").length;
  const pr=s.promises||[],prBy=st=>pr.filter(p=>p.status===st).length;
  const docs=s.documents||[];
  const dates=ups.map(u=>D(u.date)),gaps=dates.slice(1).map((d,i)=>daysBetween(dates[i],d));
  const lastD=lastDate(s),sinceLast=Math.max(0,daysBetween(D(lastD),t));
  const a=ageBlock(s);
  /* people and institutions */
  const recMap=new Map();
  ups.forEach(u=>personIdsInUpdate(u).forEach(id=>{const p=PEOPLE[id];if(!p)return;const r=recMap.get(id)||{id,p,n:0};r.n++;recMap.set(id,r);}));
  const records=[...recMap.values()].sort((x,y)=>y.n-x.n||T(x.p.name).localeCompare(T(y.p.name)));
  const institutionKinds=new Set(["court","agency","company","publisher"]);
  const roleCounts={};records.forEach(r=>{const k=storyRole(r.p);roleCounts[k]=(roleCounts[k]||0)+1;});
  const legal=(s.personStatuses||[]).filter(x=>x.person&&x.status&&x.date);
  const legalBy={};legal.forEach(x=>{const k=String(x.status);legalBy[k]=(legalBy[k]||0)+1;});
  /* comparison with all tracked stories (analytical) */
  const ranks=STORIES.map(o=>({id:o.id,n:o.updates.length,score:stActivity(o,"30d")}));
  const byScore=[...ranks].sort((x,y)=>y.score-x.score),myRank=byScore.findIndex(r=>r.id===s.id)+1;
  const avgUpdates=ranks.reduce((sum,r)=>sum+r.n,0)/ranks.length;
  const bySize=[...ranks].sort((x,y)=>y.n-x.n),sizeRank=bySize.findIndex(r=>r.id===s.id)+1;
  const sidesN=ups.filter(u=>(u.sides||[]).length>=2).length,quotesN=ups.filter(u=>u.quote).length;
  const reactions=publicReactionRecords(s.updates,"all");
  const courtUps=ups.filter(u=>u.type==="court");
  const typeLabel=k=>ST_TYPE_LABEL[k]||k;

  return `<div class="dash" id="statistics-dash">
    <div class="stat-legend"><span class="skind skind-observed">Observed</span> counted from our records <span class="skind skind-analytical">Analytical</span> from our methodology · "Not documented" means we have no sourced record yet</div>
    <div class="stat-grid">
      ${stTile("observed","Developments",ups.length,stPlural(allSrc.length,"source link")+" attached")}
      ${stTile("observed","Independent sources",pubs.length,`${stPlural(pubs.length,"publisher")} · ${stPlural(Object.keys(typeCount).length,"source type")}`)}
      ${stTile("observed","Open questions",openQ,`${qs.length-openQ} answered or closed`)}
      ${stTile("observed",a.closed?"Days it took":"Days open",a.n,`since ${fmt(firstDate(s))}`)}
      ${stTile("analytical","Activity score, 30 days",stActivity(s,"30d").toFixed(1),`Rank ${myRank} of ${ranks.length} tracked stories`)}
      ${stTile("observed","Last development",fmt(lastD),sinceLast===0?"today":`${stPlural(sinceLast,"day")} ago`)}
    </div>
    ${stActivityPanel(s,win)}
    <div class="panel-grid">
      ${stPanel("Where it stands",stRow("Status",esc(T(STATUS[s.status])))+stRow("Court",s.court?esc(T(COURTS[s.court])):ST_ND)+stRow("Began",fmt(firstDate(s)))+stRow("Last update",fmt(lastD))+stRow("Next hearing",s.nextHearing?fmt(s.nextHearing):(s.nextHearingText?esc(T(s.nextHearingText)):ST_ND))+stRow("Longest gap between updates",stPlural(Math.max(0,...gaps,0),"day"))+stRow("Days since last update",sinceLast)+stRow("Compared with tracked stories",`${sizeRank} of ${ranks.length} by developments <span class="nd">average ${avgUpdates.toFixed(1)} per story</span> ${stKind("analytical")}`),"observed")}
      ${stPanel("People and institutions",stRow("Linked in the timeline",records.length)+stRow("Individuals",records.filter(r=>!institutionKinds.has(r.p.kind)).length)+stRow("Institutions and organisations",records.filter(r=>institutionKinds.has(r.p.kind)).length)+Object.entries(STORY_ROLE_LABELS).filter(([k])=>roleCounts[k]).map(([k,l])=>stRow(esc(l),roleCounts[k])).join("")+stRow("Most mentioned",records.length?records.slice(0,3).map(r=>`${personLink(r.id)} <span class="nd">${stPlural(r.n,"update")}</span>`).join(""):ST_ND),"observed")}
      ${stPanel("Statements and records",stRow("Updates with both sides recorded",sidesN||ST_ND)+stRow("Direct quotes recorded",quotesN||ST_ND)+stRow("Reactions",ups.filter(u=>u.type==="reaction").length)+stRow("Fact-checks",ups.filter(u=>u.type==="factcheck").length)+stRow("Documents linked",docs.length||ST_ND)+stRow("Promises tracked",pr.length?`${pr.length} <span class="nd">${["done","missed","pending","unknown"].map(k=>`${prBy(k)} ${esc(U(k)).toLowerCase()}`).join(" · ")}</span>`:ST_ND),"observed")}
    </div>
    <div class="panel-grid">
      ${stPanel("Evidence quality",stRow("Developments recorded",ups.length)+stRow("Backed by 2 or more publishers",multi)+stRow("Backed by one publisher",single)+stRow("Source links",`${allSrc.length} <span class="nd">${uniq.length} distinct</span>`)+stRow("Primary sources",`${primary} <span class="nd">official records, court or government documents</span>`)+stRow("Secondary sources",uniq.length-primary)+stRow("Independent publishers",pubs.length)+stRow("Corrections to this story",(s.corrections||[]).length||0)+stRow("Open questions",`${openQ} of ${qs.length}`),"observed")}
      ${stPanel("Evidence confidence",stHbars(conf.map(c=>({label:{high:"High",medium:"Medium",low:"Low",insufficient:"Insufficient evidence"}[c.k],value:c.n,color:{high:"#1F7A5A",medium:"#2B5C9E",low:"#B08900",insufficient:"#B3261E"}[c.k]})))+`<p class="nd" style="margin:10px 0 0">Counts developments, not sources. High: a primary source or two or more independent publishers. Medium: one news or legal-news publisher. Low: social media or other single sources. Many weak sources do not add up to one strong one.</p>`,"analytical")}
    </div>
    <div class="panel-grid">
      ${stPanel("Media coverage",pubs.length?stHbars(pubs.slice(0,10).map(e=>({label:e.p.m?`<a href="${href(mediaPath(e.p.m))}">${esc(e.p.label)}</a>`:esc(e.p.label),value:e.n})))+(pubs.length>10?`<p class="nd" style="margin:10px 0 0">${pubs.length-10} more publishers not shown.</p>`:"")+`<p class="nd" style="margin:10px 0 0">Times each publisher is cited in this story's updates. Being cited is not an endorsement of the outlet.</p>`:'<div class="empty">No sources recorded.</div>',"observed")}
      ${stPanel("Source types",stHbars(Object.keys(ST_TYPE_LABEL).filter(k=>typeCount[k]).map(k=>({label:typeLabel(k),value:typeCount[k],color:ST_PRIMARY.has(k)?"#1F7A5A":k==="social"?"#B08900":"#2B5C9E"})))+`<p class="nd" style="margin:10px 0 0">Distinct source links, grouped by where they were published.</p>`,"observed")}
    </div>
    <div class="panel-grid">
      ${stPanel("Legal",stRow("Court",s.court?esc(T(COURTS[s.court])):ST_ND)+stRow("Court developments",courtUps.length)+stRow("Latest court development",courtUps.length?fmt(courtUps[courtUps.length-1].date):ST_ND)+stRow("Legal statuses recorded",legal.length?Object.entries(legalBy).map(([k,n])=>`${esc(k)}: ${n}`).join("<br>"):ST_ND)+stRow("Next hearing",s.nextHearing?fmt(s.nextHearing):(s.nextHearingText?esc(T(s.nextHearingText)):ST_ND))+`<p class="nd" style="margin:10px 0 0">Accused is not guilty. Statuses are shown only with a date and a source.</p>`,"observed")}
      ${stPanel("Public reaction",stRadar(reactions)+stRow("Assessed updates",reactions.length||ST_ND)+stRow("Average intensity",reactions.length?`${(reactions.reduce((sum,u)=>sum+u.publicReaction.intensity,0)/reactions.length).toFixed(1)}/10`:ST_ND)+`<p class="nd" style="margin:10px 0 0">Editorial 0–10 coding of reactions documented in the cited sources, not a poll. 1value does not score emotions automatically from headlines.</p>`,"analytical")}
    </div>
    ${stPanel("Relationship graph",storyRelationshipGraph(s,rgExpanded,rgSelected),"observed","rg-panel")}
    ${sgReady?sgPanel(s,sgMode,sgDepth):stPanel("Connected stories by degree",'<p class="nd">This network analysis is calculated across the full story archive. Load it separately so the rest of the statistics can open immediately.</p><button type="button" class="chip" data-sg-load>Load connected stories</button>',"observed","psd-panel")}
  </div>`;
}

/* ---------- Story page (redesign, Dec 2026): easy to read, simple, short, pictorial ---------- */
const SP_TYPE_ICON={
  event:{c:"#5B3FA8",bg:"#ECE7FA",p:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>'},
  reaction:{c:"#0F6E7A",bg:"#E3F2F3",p:'<path d="M4 5h16v11H8l-4 4z"/>'},
  court:{c:"#8A5A12",bg:"#FBF3E6",p:NH_ICONS.court},
  factcheck:{c:"#1F7A5A",bg:"#E6F4EE",p:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>'},
  document:{c:"#5A6273",bg:"#EEF0F3",p:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>'},
  outcome:{c:"#1B1F2A",bg:"#E6E8EC",p:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'}
};
const spIcon=(type,size)=>{const t=SP_TYPE_ICON[type]||SP_TYPE_ICON.event;return `<span class="sp-ico" style="background:${t.bg}"><svg width="${size||18}" height="${size||18}" viewBox="0 0 24 24" fill="none" stroke="${t.c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.p}</svg></span>`;};
/* the first sentence (headline) and the rest of an update's text */
function spSplit(u){
  const txt=String(T(u.text)||"").trim();
  if(!txt)return {head:u.quote?clip(T(u.quote),160):"",rest:""};
  const flat=txt.replace(/\s+/g," "),end=nhSentenceEnd(flat);
  const first=flat.slice(0,end).trim();
  if(first.length<=220)return {head:first,rest:flat.slice(end).trim()};
  const cut=flat.slice(0,200).replace(/\s+\S*$/,"");
  return {head:cut+"…",rest:"…"+flat.slice(cut.length).trim()};
}
function spEntry(u,s,uid,opts){
  const t=TYPES[u.type]||TYPES.event,ti=SP_TYPE_ICON[u.type]||SP_TYPE_ICON.event,{head,rest}=spSplit(u);
  let more="";
  if(rest)more+=rest.split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join("");
  if(u.quote)more+=quoteHtml(u.quote);
  (u.sides||[]).forEach(x=>{more+=`<div class="side"><span class="for">${esc(T(x.side))}</span>${x.person?`<span class="who">${personLink(x.person)}</span>: `:""}${esc(T(x.text))}</div>`;});
  if(u.result)more+=`<div class="result"><strong>${U("court")}:</strong> ${esc(T(u.result))}</div>`;
  const n=(u.sources||[]).length;
  const who=u.person&&PEOPLE[u.person]?` · ${personLink(u.person)}`:"";
  return `<li class="sp-entry${u.type==="court"?" key":""}${opts.latest?" latest":""}" id="${uid}" data-type="${u.type}">
    <span class="sp-date">${fmtDM(u.date)}<small>${D(u.date).getFullYear()}</small></span>
    <span class="sp-spine">${spIcon(u.type)}</span>
    <div class="spt-card"><div class="sp-kind"><b style="color:${ti.c}">${esc(T(t))}</b>${opts.latest?' <span class="sp-new">Latest</span>':""}<span class="sp-who">${who}</span></div>
      <p class="sp-head">${esc(head)}</p>
      <details${opts.open?" open":""}><summary><span class="sp-more-o">Read more</span><span class="sp-more-c">Show less</span> · ${stPlural(n,"source")}</summary>
        <div class="sp-rest">${more}${sourceLinks(u)}<a class="sp-link" href="#${uid}">Link to this update</a></div></details>
    </div></li>`;
}
/* Investigation tab: open questions, each resting on a sourced fact (src/investigations.js),
   followed by the story's own "still unanswered" list (s.questions). English and Tamil. */
const LT = (en, ta) => LANG === "ta" ? ta : en;
const INV_STATUS = {open: [["Open","திறந்தது"], "#8A5A12", "#FBF3E6"], partial: [["Partly answered","பகுதி விடை"], "#2B5C9E", "#E8EFF9"], answered: [["Answered","விடை கிடைத்தது"], "#1F7A5A", "#E6F4EE"]};
const invOpenCount = s => (s.investigation ? s.investigation.questions.filter(q => q.status !== "answered").length : 0) + (s.questions || []).filter(q => q.status === "open").length;
const invSpan = (a, b) => { const d0 = new Date(a + "T00:00:00Z"), d1 = new Date(b + "T00:00:00Z");
  const days = Math.round((d1 - d0) / 864e5), mo = Math.round(days / 30.44);
  if (days < 60) return LT(days + " days", days + " நாட்கள்");
  if (mo < 24) return LT(mo + " months", mo + " மாதங்கள்");
  const y = Math.floor(mo / 12), m = mo % 12;
  return LT(y + " years" + (m ? " " + m + " months" : ""), y + " ஆண்டுகள்" + (m ? " " + m + " மாதங்கள்" : "")); };
const invGap = q => { if (!q.gap || q.gap.length < 2) return "";
  const pts = q.gap, parts = [];
  pts.forEach((p, k) => {
    parts.push(`<span class="inv-gp"><b>${esc(T(p.label))}</b><time>${p.upd ? `<a href="#update-${p.upd}">${fmt(p.d)}</a>` : fmt(p.d)}</time></span>`);
    if (k < pts.length - 1) parts.push(`<span class="inv-gd">${invSpan(p.d, pts[k + 1].d)}</span>`);
  });
  return `<div class="inv-gap">${parts.join("")}</div>`; };
function renderInvestigation(s){
  const inv = s.investigation || {questions: []}, qs = inv.questions, more = s.questions || [];
  const cnt = k => qs.filter(q => q.status === k).length + more.filter(q => (q.status === "open" ? "open" : "answered") === k).length;
  const srcLinks = q => [
    ...(q.src || []).map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`),
    ...(q.upd || []).map(n => `<a href="#update-${n}">${LT("Update", "புதுப்பிப்பு")} ${n}</a>`),
    ...(q.story || []).map(([uid, n]) => { const t = STORIES.find(x => x.uid === uid); return t ? `<a href="${storyLink(t)}#update-${n}">${esc(clip(T(t.title), 34))}</a>` : ""; })
  ].filter(Boolean).join(" · ");
  const pill = k => { const st = INV_STATUS[k] || INV_STATUS.open; return `<span class="inv-st" style="color:${st[1]};background:${st[2]}">${LT(st[0][0], st[0][1])}</span>`; };
  let i = 0;
  const row = q => { i++; const links = srcLinks(q);
    return `<li class="inv-q"><div class="inv-r1"><span class="inv-n">${i}</span><h4>${esc(T(q.q))}</h4>${pill(q.status)}</div>
      ${invGap(q)}
      <p class="inv-why">${esc(T(q.why))}${links ? ` <span class="inv-src">${links}</span>` : ""}</p>
      ${q.answer ? `<p class="inv-ans"><b>${LT("Answer so far:", "இதுவரை விடை:")}</b> ${esc(T(q.answer))}${q.answerSource ? ` <a href="${esc(q.answerSource)}" target="_blank" rel="noopener">${LT("Source", "ஆதாரம்")}</a>` : ""}</p>` : ""}
      <p class="inv-meta"><span><b>${LT("Must answer", "பதிலளிக்க வேண்டியவர்")}</b> ${esc(T(q.who) || "–")}</span><span><b>${LT("Record", "ஆவணம்")}</b> ${esc(T(q.from))}</span></p></li>`; };
  const rowMore = q => { i++; const k = q.status === "open" ? "open" : "answered";
    return `<li class="inv-q inv-q-more"><div class="inv-r1"><span class="inv-n">${i}</span><h4>${esc(T(q.q))}</h4>${pill(k)}</div>${q.note ? `<p class="inv-why">${esc(T(q.note))}</p>` : ""}</li>`; };
  const groups = qs.length ? (inv.groups ? inv.groups.map(([g, title]) => { const list = qs.filter(q => q.g === g); return list.length ? `<div class="inv-group"><h3>${esc(T(title))}</h3><ol class="inv-list">${list.map(row).join("")}</ol></div>` : ""; }).join("") : `<div class="inv-group"><ol class="inv-list">${qs.map(row).join("")}</ol></div>`) : "";
  const moreHtml = more.length ? `<div class="inv-group" id="questions"><h3>${LT("Also still unanswered", "இன்னும் விடை தெரியாதவை")}</h3><p class="inv-sub">${LT("Questions this story has tracked from the start. Each stays here until a sourced update answers it.", "இந்தச் செய்தி தொடக்கத்திலிருந்து கண்காணிக்கும் கேள்விகள். ஆதாரத்துடன் கூடிய புதுப்பிப்பு விடை தரும் வரை இவை இங்கே இருக்கும்.")}</p><ol class="inv-list">${more.map(rowMore).join("")}</ol></div>` : "";
  return `<section class="section inv" id="investigation" aria-labelledby="inv-title">
    <div class="inv-head"><h2 id="inv-title">${LT("Investigation", "புலனாய்வு")}</h2>
      <p>${LT("Unanswered questions, each based on a sourced fact. A question is not an accusation.", "விடை கிடைக்காத கேள்விகள்; ஒவ்வொன்றும் ஆதாரமுள்ள ஒரு உண்மையை அடிப்படையாகக் கொண்டது. கேள்வி என்பது குற்றச்சாட்டு அல்ல.")}</p>
      <div class="inv-tally"><span><b>${cnt("open")}</b> ${LT("open", "திறந்தவை")}</span><span><b>${cnt("partial")}</b> ${LT("partly answered", "பகுதி விடை")}</span><span><b>${cnt("answered")}</b> ${LT("answered", "விடை கிடைத்தவை")}</span>${inv.reviewed ? `<span class="inv-rev">${LT("Reviewed", "மறுஆய்வு")} ${fmt(inv.reviewed)}</span>` : ""}</div></div>
    ${groups}${moreHtml}
    <p class="inv-foot">${LT("Have a document or an answer? Write to editor@1value.in.", "ஆவணமோ விடையோ உங்களிடம் உள்ளதா? editor@1value.in-க்கு எழுதுங்கள்.")}</p>
  </section>`;
}
function renderStory(id, filter, order, period, tab, win, limit, sgMode, sgDepth, sgReady, rgExpanded, rgSelected){
  const s = story(id); if (!s) return renderNotFound();
  filter = filter || "all"; order = order || "newest"; period = period || "all"; tab = tab || "story"; limit = limit || Infinity;
  const ups = sorted(s), ids = updateIds(s), a = ageBlock(s), st = nhStatus(s);
  const first = ups[0], last = ups[ups.length-1];
  const shortSummary = (() => { const flat=String(T(s.summary)||"").replace(/\s+/g," ").trim(); const e1=nhSentenceEnd(flat), rest=flat.slice(e1).trim(), e2=nhSentenceEnd(rest); return e1+e2<=240 ? flat.slice(0,e1)+" "+rest.slice(0,e2) : clip(flat.slice(0,e1),280); })();
  const head = `<div class="sp-top">
      <div class="sp-where"><span class="sp-status" style="background:${st.bg};color:${st.c}">${nhIcon(st.icon,st.c,16)}${esc(T(STATUS[s.status]||STATUS.ongoing))}</span><span>${esc(placeOf(s))}</span></div>
      <h1>${isNew(s) ? `<span class="newtag">${U("newTag")}</span>` : ""}${esc(T(s.title))}</h1>
      <p class="sp-lead">${esc(shortSummary)}</p>
      ${s.notice ? `<details class="sp-notice"><summary>Important context</summary><p>${esc(T(s.notice))}</p></details>` : ""}
      ${s.image && s.image.src ? `<figure class="storyimg"><img src="${esc(s.image.src)}" alt="${esc(T(s.image.alt) || "")}">${photoCredit(s.image)}</figure>` : ""}
      ${renderStoryPhotos(s)}${renderStoryCover(s)}
      ${nhStageBar(s)}
      <div class="sp-tiles">
        <div><span>Began</span><b>${fmt(firstDate(s))}</b></div>
        <div><span>${a.closed ? "Days it took" : "Days open"}</span><b>${a.n}</b></div>
        <div><span>Updates</span><b>${ups.length}</b></div>
        <div><span>Last update</span><b>${fmt(lastDate(s))}</b></div>
      </div>
      <p class="sp-facts">Story ID ${esc(s.uid)}${s.court ? ` · ${esc(T(COURTS[s.court]))}` : ""}${s.nextHearing ? ` · Next hearing ${fmt(s.nextHearing)}` : ""}${s.nextHearingText ? ` · Next hearing: ${esc(T(s.nextHearingText))}` : ""}</p>
    </div>`;
  const hasInv = !!(s.investigation || (s.questions || []).length);
  const tabList = [["story",LT("Story and timeline","செய்தியும் காலவரிசையும்")]].concat(hasInv ? [["investigation",LT("Investigation","புலனாய்வு")]] : []).concat([["statistics",LT("Statistics","புள்ளிவிவரங்கள்")]]);
  const tabs = `<nav class="story-tabs" aria-label="Story sections">${tabList.map(([k,l]) => `<a href="#${k === "story" ? "timeline" : k}" role="tab" data-tab="${k}" aria-selected="${tab === k}">${l}${k === "investigation" && invOpenCount(s) ? ` <span class="inv-count">${invOpenCount(s)}</span>` : ""}</a>`).join("")}</nav>`;
  if (tab === "investigation" && hasInv) return `<a href="${href("/")}" class="back">${U("backStories")}</a>
    <article class="storyfull sp">${head}${tabs}${renderInvestigation(s)}</article>`;
  if (tab === "statistics") return `<a href="${href("/")}" class="back">${U("backStories")}</a>
    <article class="storyfull sp">${head}${tabs}
      <section class="section story-stats" id="statistics" aria-labelledby="statistics-title"><h2 id="statistics-title">Statistics</h2>${storyStatistics(s, win, sgMode, sgDepth, sgReady, rgExpanded, rgSelected)}</section>
    </article>`;

  /* in 30 seconds */
  const openQs = (s.questions||[]).filter(q => q.status === "open");
  const nextItems = nextStepItems(s.nextStepText);
  const nextText = openQs.length ? T(openQs[0].q) : (nextItems[0] || "");
  const q30 = (icon, c, title, text, foot, link) => `<div class="sp-30">${nhIcon(icon,c,28)}<b>${title}</b><span>${esc(clip(text,240))}</span>${foot ? `<small>${link ? `<a href="${link}">${foot}</a>` : foot}</small>` : ""}</div>`;
  const in30 = `<section class="sp-sec" aria-labelledby="sp-30"><h2 id="sp-30">In 30 seconds</h2><div class="sp-30s">
      ${q30("flag","#5B3FA8","How it began",nhOneLine(first,230),fmt(first.date),"#"+ids.get(first))}
      ${ups.length > 1 ? q30("clock","#1F7A5A","Latest",nhOneLine(last,230),fmt(last.date),"#"+ids.get(last)) : ""}
      ${nextText ? q30("arrow","#8A5A12","What's next",nextText,openQs.length ? stPlural(invOpenCount(s),"open question") : "", openQs.length ? "#investigation" : "") : ""}
    </div></section>`;

  /* who's involved: grouped by role in this story, legal roles first (sourced only) */
  const rec = new Map();
  ups.forEach(u => personIdsInUpdate(u).forEach(pid => { if (!PEOPLE[pid]) return; const r = rec.get(pid) || {id:pid, n:0, entries:[]}; r.n++; r.entries.push({u}); rec.set(pid, r); }));
  const recs = [...rec.values()].map(r => Object.assign(r, {role: personStoryRoles(r.id, {s, entries: r.entries})}))
    .sort((x,y) => y.n - x.n || T(PEOPLE[x.id].name).localeCompare(T(PEOPLE[y.id].name)));
  const chip = r => { const lg = r.role.legal; return `<a class="sp-person" href="${href(personPath(r.id))}">${avatar(r.id,38)}<span><b>${esc(T(PEOPLE[r.id].name))}</b><small>${esc(clip(T(PEOPLE[r.id].detail)||"",60))}</small>${lg ? `<small class="sp-legal">${esc(lg.status)} as of ${fmt(lg.date)}${lg.note ? " · " + esc(lg.note) : ""}</small>` : ""}${prCtx(r.role, s)}<span class="pr-badges">${r.role.keys.map(k => prBadge(k)).join("")}</span></span></a>`; };
  const groupsByRole = PR_ROLES.map(rd => ({rd, list: recs.filter(r => r.role.keys[0] === rd.k)})).filter(g => g.list.length);
  const anyLegal = recs.some(r => r.role.legal);
  const peopleHtml = recs.length ? `<section class="sp-sec" aria-labelledby="sp-who"><h2 id="sp-who" class="sp-h3">Who's involved</h2>
      <div class="sp-rolebar" role="img" aria-label="${groupsByRole.map(g => g.list.length + " " + g.rd.l).join(", ")}">${groupsByRole.map(g => `<span style="flex:${g.list.length};background:${g.rd.c}"></span>`).join("")}</div>
      ${groupsByRole.map(g => `<div class="sp-rolegroup"><h3 style="color:${g.rd.c}"><i style="background:${g.rd.c}"></i>${g.rd.l} <span>${g.list.length}</span><small>${esc(g.rd.help)}</small></h3><div class="sp-people">${g.list.map(chip).join("")}</div></div>`).join("")}
      <p class="sp-note">${anyLegal ? "Accused or charged does not mean guilty; only a court conviction does. Legal roles are shown only when a sourced update in this story states them. " : ""}Being named in a story does not mean wrongdoing, endorsement or responsibility.</p></section>` : "";

  /* timeline */
  const typeCounts = {}; ups.forEach(u => { typeCounts[u.type] = (typeCounts[u.type]||0) + 1; });
  const fbtn = (v, l) => `<button type="button" class="nh-chip" data-f="${v}" aria-pressed="${filter===v}">${l}</button>`;
  const filters = fbtn("all", `All ${ups.length}`) + Object.keys(TYPES).filter(k => typeCounts[k]).map(k => fbtn(k, `${esc(T(TYPES[k]))} ${typeCounts[k]}`)).join("");
  const orderBtn = `<button type="button" class="nh-chip" data-o="${order === "newest" ? "oldest" : "newest"}">${order === "newest" ? "Oldest first" : "Newest first"}</button>`;
  const shownAsc = filter === "all" ? ups : ups.filter(u => u.type === filter);
  const shownAll = order === "newest" ? [...shownAsc].reverse() : shownAsc;
  const shown = shownAll.slice(0, limit);
  const isOpen = s.status !== "closed";
  let rows = "", year = null;
  shown.forEach((u, i) => {
    const y = D(u.date).getFullYear();
    if (i > 0 && filter === "all") { const g = Math.abs(daysBetween(D(shown[i-1].date), D(u.date))); if (g > 120) rows += `<li class="sp-gap"><span></span><span class="sp-gap-line"></span><span>${U("gap", months(g))}</span></li>`; }
    if (y !== year && i > 0) rows += `<li class="sp-year" aria-hidden="true"><span>${y}</span></li>`;
    year = y;
    rows += spEntry(u, s, ids.get(u), {latest: isOpen && u === last});
  });
  const hidden = shownAll.length - shown.length;
  const quiet = isOpen ? daysBetween(D(lastDate(s)), today()) : 0;
  const nowNote = isOpen && order === "newest" && filter === "all" ? `<p class="sp-now"><span></span>${quiet > 60 ? `No new update for ${months(quiet)} months. ` : ""}We are still following this story.</p>` : "";
  const timeline = `<section class="sp-sec" id="timeline" aria-labelledby="sp-tl"><div class="sp-tl-head"><h2 id="sp-tl">${U("timeline")}</h2><div class="sp-tl-ctl" role="group" aria-label="Show">${filters}${orderBtn}</div></div>
      ${nowNote}<ol class="sp-tl">${rows}</ol>
      ${hidden > 0 ? `<button type="button" class="sp-showmore" data-limit="all">Show ${hidden} ${order === "newest" ? "earlier" : "later"} ${hidden === 1 ? "update" : "updates"}</button>` : ""}
    </section>`;

  /* open questions, promises, documents, related */
  const nOpen = invOpenCount(s);
  const qHtml = nOpen ? `<section class="sp-sec inv-pointer"><a href="#investigation" data-tab="investigation"><b>${nOpen}</b> ${LT(nOpen === 1 ? "question still unanswered" : "questions still unanswered", "கேள்விகளுக்கு இன்னும் விடை இல்லை")}<span>${LT("See them in the Investigation tab", "புலனாய்வுப் பிரிவில் காண்க")} →</span></a></section>` : "";
  const promiseRows = s.promises || [];
  const promiseHtml = rws => `<div style="overflow-x:auto"><table><thead><tr><th>${U("promise")}</th><th>${U("by")}</th><th>${U("due")}</th><th>${U("result")}</th></tr></thead><tbody>${rws.map(p=>`<tr><td>${esc(T(p.what))}<div class="small muted">${esc(T(p.note))}</div></td><td>${personLink(p.by)}<div class="small muted">${fmt(p.announced)}</div></td><td>${p.due?fmt(p.due):U("notStated")}</td><td class="pr pr-${p.status}">${U(p.status)}</td></tr>`).join("")}</tbody></table></div>`;
  const promises = promiseRows.length ? `<section class="sp-sec"><h2 class="sp-h3">${U("promiseTracker")}</h2>${promiseHtml(promiseRows)}</section>` : "";
  const docs = (s.documents||[]).length ? `<section class="sp-sec"><h2 class="sp-h3">${U("documents")}</h2>${expandableList(s.documents,s.documents.length,d=>`<li><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(T(d.title))}</a><span class="muted">${fmt(d.date)}</span></li>`,"ul","linklist","View more documents")}</section>` : "";
  const relatedRows = (s.related||[]).map(r=>({r,o:story(r.id)})).filter(x=>x.o);
  const rel = relatedRows.length ? `<section class="sp-sec"><h2 class="sp-h3">${U("related")}</h2>${expandableList(relatedRows,relatedRows.length,x=>`<li><a href="${storyLink(x.o)}">${esc(T(x.o.title))}</a><span class="muted">${esc(T(x.r.why))}</span></li>`,"ul","linklist","View more related stories")}</section>` : "";

  return `<a href="${href("/")}" class="back">${U("backStories")}</a>
    <article class="storyfull sp">${head}${in30}${tabs}${peopleHtml}${timeline}${qHtml}${promises}${docs}${rel}</article>`;
}

function peoplePeriodStart(period){
  const d=today();
  if(period==="30d"){d.setDate(d.getDate()-29);return d.toISOString().slice(0,10);}
  if(period==="1y"){d.setFullYear(d.getFullYear()-1);return d.toISOString().slice(0,10);}
  if(period==="5y"){d.setFullYear(d.getFullYear()-5);return d.toISOString().slice(0,10);}
  return "0000-01-01";
}
function renderMlaDirectory(){
  const assemblyIds=Object.keys(PEOPLE).filter(id=>PEOPLE[id].assembly&&PEOPLE[id].assembly.status==="sitting").sort((a,b)=>PEOPLE[a].assembly.constituency.localeCompare(PEOPLE[b].assembly.constituency)||T(PEOPLE[a].name).localeCompare(T(PEOPLE[b].name)));
  const ministerCount=assemblyIds.filter(id=>PEOPLE[id].assembly.minister&&PEOPLE[id].assembly.portfolio!=="Chief Minister").length;
  const rows=assemblyIds.map(id=>{
    const p=PEOPLE[id],a=p.assembly;
    const role=a.minister?a.portfolio+" · MLA for "+a.constituency:"MLA for "+a.constituency+" · 17th Assembly";
    const search=[T(p.name),a.constituency,a.portfolio||""].join(" ").toLocaleLowerCase();
    return '<li class="mla-row pwa" data-mla-search="'+esc(search)+'" data-mla-minister="'+(a.minister?"yes":"no")+'">'+avatar(id,34)+'<div class="mla-row-main"><div>'+personLink(id)+(a.portfolio==="Chief Minister"?' <span class="mla-minister-label">Chief Minister</span>':(a.minister?' <span class="mla-minister-label">Minister</span>':""))+'</div><span class="muted">'+esc(role)+'</span></div></li>';
  }).join("");
  return '<section class="mla-directory" aria-labelledby="mla-directory-title"><div class="mla-directory-head"><div><h2 id="mla-directory-title">Tamil Nadu Legislative Assembly</h2><p class="muted">'+assemblyIds.length+' sitting MLAs · '+ministerCount+' ministers, including the Chief Minister · '+TN_ASSEMBLY_VACANCIES.length+' vacant seats</p></div><a class="small" href="'+esc(TN_ASSEMBLY_SOURCE)+'" target="_blank" rel="noopener">Official Assembly list ↗</a></div><div class="mla-directory-tools"><div class="searchbox"><input id="mla-search" type="search" placeholder="Search MLA, constituency or portfolio" aria-label="Search Tamil Nadu MLAs" autocomplete="off"></div><div class="filters mla-filters" role="group" aria-label="Filter MLAs"><button type="button" data-mla-filter="all" aria-pressed="true">All MLAs</button><button type="button" data-mla-filter="ministers" aria-pressed="false">Ministers + CM</button></div></div><p class="small muted mla-result-count" id="mla-count">'+assemblyIds.length+' sitting MLAs</p><ul class="plist mla-list">'+rows+'</ul><p class="small muted mla-vacancies">Vacant constituencies: '+esc(TN_ASSEMBLY_VACANCIES.join(", "))+'. No sitting-member profile is shown for these seats.</p></section>';
}

function renderPeople(period){
  period=period||"all";
  const start=peoplePeriodStart(period),stats=new Map();
  Object.keys(PEOPLE).forEach(id=>{
    const linked=personEntries(id).filter(e=>e.u.date>=start);
    const independent=personIndependentActivities(id).filter(a=>String(a.date||"")>=start);
    const records=[
      ...linked.map(e=>({date:e.u.date,text:e.u.text||e.u.quote||e.u.result||"",story:e.s,datetime:e.u.datetime||e.u.timestamp||""})),
      ...independent.map(a=>({date:a.date,text:a.text||"",story:null,datetime:a.datetime||a.timestamp||""}))
    ].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    const stories=new Set(linked.map(e=>e.s.id));
    const latest=records[0]||null;
    stats.set(id,{count:records.length,stories:stories.size,latest,records});
  });
  const ranked=Object.keys(PEOPLE).sort((a,b)=>{
    const x=stats.get(a),y=stats.get(b);
    return y.count-x.count||String(y.latest?.date||"").localeCompare(String(x.latest?.date||""))||T(PEOPLE[a].name).localeCompare(T(PEOPLE[b].name));
  });
  const ranks=new Map(ranked.map((id,i)=>[id,stats.get(id).count?i+1:null]));
  const kindCounts={all:ranked.length};
  ranked.forEach(id=>{const k=PEOPLE[id].kind;kindCounts[k]=(kindCounts[k]||0)+1;});
  const options=[["30d","Last 30 days"],["1y","Last 1 year"],["5y","Last 5 years"],["all","All time"]];
  const kindButtons=[["all","All people"],...Object.keys(KINDS).filter(k=>kindCounts[k]).map(k=>[k,T(KINDS[k])])];
  const maxCount=Math.max(1,...ranked.map(id=>stats.get(id).count));
  const rows=ranked.map(id=>{
    const p=PEOPLE[id],v=stats.get(id),rank=ranks.get(id),latest=v.latest;
    const kind=T(KINDS[p.kind]||{en:p.kind});
    return '<li class="pwa people-ranked-row pl-row '+(v.stories>0?"story-linked":"no-story-links")+'" data-people-kind="'+esc(p.kind)+'" data-people-search="'+esc((T(p.name)+" "+T(p.detail)+" "+kind).toLocaleLowerCase())+'">'+
      '<a class="pl-link" href="'+href(personPath(id))+'"><span class="people-rank">'+(rank?rank:"–")+'</span>'+avatar(id,40)+
      '<span class="pl-main"><span class="pl-name"><b>'+esc(T(p.name))+'</b><span class="people-kind-label">'+esc(kind)+'</span></span><span class="pl-detail">'+esc(clip(T(p.detail),110))+'</span></span>'+
      '<span class="pl-stat"><span class="pl-bar" aria-hidden="true"><i style="width:'+(v.count?Math.max(4,100*v.count/maxCount):0)+'%"></i></span><span class="pl-num"><b>'+v.count+'</b> '+(v.count===1?"activity":"activities")+'</span><small>'+(latest?"Last "+fmtDM(latest.date)+" "+D(latest.date).getFullYear():"No activity in this period")+'</small></span></a></li>';
  }).join("");
  const top=ranked.filter(id=>stats.get(id).count).slice(0,6);
  const topHtml=top.length?'<section class="pl-top" aria-labelledby="pl-top-h"><h2 id="pl-top-h">Most active '+(period==="all"?"on record":"in this period")+'</h2><div class="pl-top-row">'+top.map((id,i)=>'<a class="pl-top-item" href="'+href(personPath(id))+'">'+avatar(id,56)+'<b>'+esc(T(PEOPLE[id].name))+'</b><small>'+stats.get(id).count+' activities</small><span class="pl-top-rank">'+(i+1)+'</span></a>').join("")+'</div></section>':"";
  const roleOrder=Object.keys(KINDS).filter(k=>kindCounts[k]).sort((x,y)=>kindCounts[y]-kindCounts[x]);
  const ROLE_COLORS=["#5B3FA8","#2B5C9E","#0F6E7A","#8A5A12","#1F7A5A","#B3261E","#5A6273","#8C93A0"];
  const roleBar='<div class="nh-bar" role="img" aria-label="'+roleOrder.map(k=>kindCounts[k]+" "+esc(T(KINDS[k]))).join(", ")+'">'+roleOrder.map((k,i)=>'<span style="flex:'+kindCounts[k]+';background:'+ROLE_COLORS[Math.min(i,7)]+'"></span>').join("")+'</div><div class="nh-bar-key">'+roleOrder.slice(0,7).map((k,i)=>'<span><b style="color:'+ROLE_COLORS[Math.min(i,7)]+'">'+kindCounts[k]+'</b> '+esc(T(KINDS[k]))+'</span>').join("")+(roleOrder.length>7?'<span>and '+(roleOrder.length-7)+' more roles</span>':"")+'</div>';
  return '<div class="pl"><h1 class="page-h1">'+esc(U("people"))+'</h1><p class="lead">'+esc(U("peopleSub"))+'</p>'+
    topHtml+
    '<section class="nh-panel pl-roles"><h2>Who is on record</h2>'+roleBar+'</section>'+
    '<section class="people-directory-controls pl-controls" aria-label="Filter people"><div class="pl-search"><label for="people-search" class="sr-only">Search people</label><input id="people-search" type="search" placeholder="Search a name or role" autocomplete="off"><span id="people-result-count" class="people-result-count">'+ranked.length+' people</span></div>'+
      '<div class="people-kind-filters" role="group" aria-label="People categories">'+kindButtons.map(([k,label])=>'<button type="button" class="people-kind-filter nh-chip" data-people-filter="'+esc(k)+'" aria-pressed="'+(k==="all"?"true":"false")+'">'+esc(label)+' <span>'+kindCounts[k]+'</span></button>').join("")+'</div>'+
      '<label class="pl-period">Ranked by activity <select id="people-period">'+options.map(([v,l])=>'<option value="'+v+'" '+(period===v?"selected":"")+'>'+l+'</option>').join("")+'</select></label></section>'+
    '<ol class="plist people-unified-list pl-list" id="people-ranked-list">'+rows+'</ol>'+
    '<p class="people-rank-note">Ranks count only activities recorded in 1value: an editorial activity ranking, not a measure of importance or influence. People with no activity in the selected period have no rank. Being listed does not imply wrongdoing.</p></div>';
}

const PERSON_IDS_CACHE = new WeakMap();
function personIdsInUpdate(u){
  if(PERSON_IDS_CACHE.has(u))return PERSON_IDS_CACHE.get(u);
  const ids=new Set([u.person,...(u.mentions||[]),...((u.sides||[]).map(x=>x.person))].filter(Boolean));
  const value=u.text;
  /* people are matched on the English text when there is one (it has the stricter whole-name rules below);
     a Tamil translation is used for people only in updates written in Tamil alone. Institutions use every language. */
  const texts=(value&&typeof value==="object"?Object.values(value):[value||""]).map(x=>String(x||""));
  const peopleTexts=(value&&typeof value==="object"&&value.en?[value.en]:texts).map(x=>String(x||""));
  /* For people (not institutions) a name in the text counts only when it is the whole name:
     not followed by another capitalised word ("Mahesh Kumar Aggarwal" is not "Mahesh Kumar")
     and not preceded by different initials ("N. Ramesh" is not "Ramesh"). */
  const matchesName=(text,name,person)=>{
    const candidate=String(name||"").trim();
    if(candidate.length<3)return false;
    if([...candidate].some(ch=>{const code=ch.charCodeAt(0);return code>=0x0B80&&code<=0x0BFF;}))return text.includes(candidate);
    const haystack=text.toLowerCase(),needle=candidate.toLowerCase();
    let at=haystack.indexOf(needle);
    while(at>=0){
      const before=at?haystack[at-1]:"",after=haystack[at+needle.length]||"";
      const word=ch=>/[a-z0-9]/i.test(ch);
      if(!word(before)&&!word(after)){
        if(!person)return true;
        const longer=/^\s+[A-Z][a-z]/.test(text.slice(at+needle.length));
        const otherInitials=!/^[A-Z]\./.test(candidate)&&/(?:^|[\s(])(?:[A-Z]\.\s?)+$/.test(text.slice(0,at));
        if(!longer&&!otherInitials)return true;
      }
      at=haystack.indexOf(needle,at+1);
    }
    return false;
  };
  Object.entries(PEOPLE).forEach(([id,p])=>{
    const person=!["court","agency","company","publisher"].includes(p.kind);
    /* one-word names from the MLA directory (Ramesh, Vinoth...) are too common to match on text alone */
    const names=[p.name&&p.name.en,p.name&&p.name.ta,...(p.aliases||[])].filter(Boolean).filter(n=>!(person&&id.startsWith("mla_")&&!/\s/.test(String(n).trim())));
    if(names.some(name=>(person?peopleTexts:texts).some(text=>matchesName(text,name,person))))ids.add(id);
  });
  const result=[...ids];PERSON_IDS_CACHE.set(u,result);return result;
}

function personEntries(id){
  const entries = [];
  STORIES.forEach(s => { const ids = updateIds(s); s.updates.forEach(u => {
    const direct=u.person===id||(u.mentions||[]).includes(id);
    const inferred=!direct&&personIdsInUpdate(u).includes(id)&&!(u.sides||[]).some(x=>x.person===id);
    if(direct||inferred)entries.push({u, s, uid: ids.get(u)});
    (u.sides || []).forEach(x => { if (x.person === id) entries.push({u:{n:u.n,date:u.date,type:"court",person:id,role:x.side,text:x.text,sources:u.sources,publicReaction:u.publicReaction}, s, uid: ids.get(u)}); });
  }); });
  return entries.sort((a,b) => b.u.date.localeCompare(a.u.date) || (b.u.n||0) - (a.u.n||0));
}

function personStoryGroups(id){
  const groups = new Map();
  STORIES.forEach(s => {
    const ids = updateIds(s);
    s.updates.forEach(u => {
      const sides = (u.sides || []).filter(x => x.person === id);
      const primary = u.person === id;
      const mentioned = (u.mentions || []).includes(id) || (!primary && !sides.length && personIdsInUpdate(u).includes(id));
      if (!primary && !mentioned && !sides.length) return;
      if (!groups.has(s.id)) groups.set(s.id, {s, entries:[]});
      let relation;
      if (sides.length) relation = U("personCourtArgument");
      else if (primary && u.type === "reaction") relation = U("personReaction");
      else if (primary && u.quote) relation = U("personStatement");
      else if (primary && u.type === "court") relation = U("personCourtAction");
      else if (primary && u.type === "document") relation = U("personDocumentAction");
      else if (primary) relation = U("personDirect");
      else relation = U("personMentioned");
      groups.get(s.id).entries.push({u,s,uid:ids.get(u),relation});
    });
  });
  return [...groups.values()].map(g => {
    g.entries.sort((a,b) => b.u.date.localeCompare(a.u.date) || (b.u.n||0)-(a.u.n||0));
    g.latest = g.entries[0];
    g.relations = [...new Set(g.entries.map(e=>e.relation))];
    return g;
  }).sort((a,b)=>b.latest.u.date.localeCompare(a.latest.u.date) || T(a.s.title).localeCompare(T(b.s.title)));
}
function personConnectionGraph(){
  const institutionKinds=new Set(["court","agency","company","publisher"]);
  const graph=new Map();
  const eligible=id=>PEOPLE[id]&&!institutionKinds.has(PEOPLE[id].kind);
  STORIES.forEach(s=>{
    const ids=updateIds(s);
    (s.updates||[]).forEach(u=>{
      const present=[...new Set(personIdsInUpdate(u))].filter(eligible);
      for(let i=0;i<present.length;i++)for(let j=i+1;j<present.length;j++){
        const a=present[i],b=present[j],key=[a,b].sort().join("|");
        const edge=graph.get(key)||{a,b,updates:0,stories:new Map(),latest:null};
        edge.updates++;
        edge.stories.set(s.id,s);
        const record={u,s,uid:ids.get(u)};
        if(!edge.latest||u.date>edge.latest.u.date||(u.date===edge.latest.u.date&&(u.n||0)>(edge.latest.u.n||0)))edge.latest=record;
        graph.set(key,edge);
      }
    });
  });
  const adjacency=new Map();
  graph.forEach(edge=>{
    if(!adjacency.has(edge.a))adjacency.set(edge.a,[]);
    if(!adjacency.has(edge.b))adjacency.set(edge.b,[]);
    adjacency.get(edge.a).push({id:edge.b,edge});
    adjacency.get(edge.b).push({id:edge.a,edge});
  });
  adjacency.forEach(rows=>rows.sort((a,b)=>b.edge.updates-a.edge.updates||T(PEOPLE[a.id].name).localeCompare(T(PEOPLE[b.id].name))));
  return adjacency;
}
function personConnections(id){
  const graph=personConnectionGraph(),best=new Map();
  const visit=(current,path,edges)=>{
    if(edges.length===3)return;
    (graph.get(current)||[]).forEach(next=>{
      if(path.includes(next.id))return;
      const nextPath=[...path,next.id],nextEdges=[...edges,next.edge],depth=nextEdges.length;
      if(next.id!==id){
        const bottleneck=Math.min(...nextEdges.map(e=>e.updates));
        const total=nextEdges.reduce((sum,e)=>sum+e.updates,0);
        const latest=nextEdges.map(e=>e.latest?.u.date||"").sort().pop()||"";
        const candidate={id:next.id,depth,path:nextPath,edges:nextEdges,bottleneck,total,latest};
        const previous=best.get(next.id);
        if(!previous||depth<previous.depth||(depth===previous.depth&&(bottleneck>previous.bottleneck||(bottleneck===previous.bottleneck&&(total>previous.total||(total===previous.total&&latest>previous.latest))))))best.set(next.id,candidate);
      }
      visit(next.id,nextPath,nextEdges);
    });
  };
  visit(id,[id],[]);
  return [...best.values()].sort((a,b)=>a.depth-b.depth||b.bottleneck-a.bottleneck||b.total-a.total||b.latest.localeCompare(a.latest)||T(PEOPLE[a.id].name).localeCompare(T(PEOPLE[b.id].name)));
}
function renderPersonConnections(id){
  const connections=personConnections(id);
  const labels={1:"Direct connections",2:"Indirect connections",3:"Third-level connections"};
  const descriptions={
    1:"People who appear with this person in the same dated update.",
    2:"People connected through one other person; they do not necessarily share an update with this profile.",
    3:"People connected through two other people; this is a more distant network link, not evidence of a direct association."
  };
  const cardsFor=depth=>connections.filter(item=>item.depth===depth).map((item,index)=>{
    const p=PEOPLE[item.id],weakest=Math.min(...item.edges.map(e=>e.updates));
    const weakestEdges=item.edges.filter(e=>e.updates===weakest);
    const evidence=weakestEdges.map(e=>e.latest).filter(Boolean).sort((a,b)=>b.u.date.localeCompare(a.u.date))[0];
    const via=item.path.slice(1,-1).map(pid=>personLink(pid)).join(" <span aria-hidden=\"true\">→</span> ");
    const pathCounts=item.edges.map(e=>e.updates);
    const pathText=pathCounts.map((count,i)=>`${count} ${count===1?"shared update":"shared updates"}`).join(" · ");
    const linkText=depth===1?"Direct co-appearance":`Via ${via}`;
    return `<article class="person-connection-card">
      <span class="person-connection-rank" aria-label="Rank ${index+1}">${String(index+1).padStart(2,"0")}</span>
      <div class="person-connection-avatar">${avatar(item.id,48)}</div>
      <div class="person-connection-main">
        <h3>${personLink(item.id)}</h3>
        <p>${esc(T(p.detail))}</p>
        <div class="person-connection-stats"><strong>${item.bottleneck}</strong> minimum shared updates on path <span>·</span> ${item.depth} ${item.depth===1?"degree":"degrees"}</div>
        <div class="person-connection-path">${linkText}</div>
        <div class="person-connection-path-counts">${pathText}</div>
        ${evidence?`<a class="person-connection-evidence" href="${storyLink(evidence.s)}#${evidence.uid}">Evidence: ${esc(T(evidence.s.title))} · ${fmt(evidence.u.date)} <span aria-hidden="true">→</span></a>`:""}
      </div>
    </article>`;
  }).join("");
  const levels=[1,2,3].map(depth=>{
    const cards=cardsFor(depth),count=connections.filter(x=>x.depth===depth).length;
    return `<section class="person-connection-level" aria-labelledby="person-connections-level-${depth}">
      <div class="person-connection-level-head"><div><h3 id="person-connections-level-${depth}">${labels[depth]}</h3><p>${descriptions[depth]}</p></div><span>${count}</span></div>
      ${cards?'<div class="person-connections-grid">'+cards+'</div>':'<p class="muted person-connection-empty">No recorded connections at this level.</p>'}
    </section>`;
  }).join("");
  return `<section class="person-connections-section" aria-labelledby="person-connections-title">
    <div class="person-stories-heading"><div><h2 id="person-connections-title">People network</h2>
      <p>Connections are derived from people appearing together in the same dated 1value updates. Indirect links show a path through other people; they do not prove personal, professional or organisational relationships.</p></div>
      <span>${connections.length} within 3 levels</span>
    </div>
    <p class="person-connections-method">Within each level, ranked by the weakest link's shared-update count, then total shared updates across the path, then recency. Each person appears only at their shortest connection level.</p>
    ${levels}
  </section>`;
}

/* Expandable relationship map rooted in an individual person profile. */
function personRelationshipGraph(id,expanded,selected){
  const root="p:"+id,open=new Set(expanded||[root]),nodes=new Map(),edges=new Map(),queue=[{id:root,depth:0}],seen=new Set([root]);
  const addNode=(key,depth)=>{if(!nodes.has(key))nodes.set(key,{id:key,depth});};
  const addEdge=(a,b,meta)=>{const k=[a,b].sort().join("|");if(!edges.has(k))edges.set(k,{a,b,...meta});};
  addNode(root,0);
  while(queue.length&&nodes.size<90){
    const cur=queue.shift(),isPerson=cur.id.startsWith("p:"),raw=cur.id.slice(2);
    if(!open.has(cur.id))continue;
    let neighbors=[];
    if(isPerson){
      const byStory=new Map();(psIndex().get(raw)||[]).forEach(r=>byStory.set(r.s.id,r.s));
      neighbors=[...byStory.values()].map(s=>({id:"s:"+s.id,story:s,person:raw}));
    }else{
      const s=story(raw);if(!s)continue;
      const ids=[...new Set((s.updates||[]).flatMap(u=>personIdsInUpdate(u)).filter(pid=>PEOPLE[pid]))];
      neighbors=ids.map(pid=>({id:"p:"+pid,story:s,person:pid}));
    }
    neighbors.forEach(n=>{
      if(nodes.size>=90)return;
      addNode(n.id,cur.depth+1);
      const so=isPerson?n.story:story(raw),pid=isPerson?raw:n.person;
      const updates=(so.updates||[]).filter(u=>personIdsInUpdate(u).includes(pid)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
      addEdge(cur.id,n.id,{person:pid,story:so,count:updates.length,updates:updates.slice(0,3)});
      if(!seen.has(n.id)){seen.add(n.id);queue.push({id:n.id,depth:cur.depth+1});}
    });
  }
  const byDepth=new Map();
  [...nodes.values()].filter(n=>n.depth>0).forEach(n=>{if(!byDepth.has(n.depth))byDepth.set(n.depth,[]);byDepth.get(n.depth).push(n);});
  const ringR=new Map();let radius=0;
  byDepth.forEach((arr,d)=>{radius+=Math.max(190,arr.length*29);ringR.set(d,radius);});
  const W=Math.max(1040,2*(radius+190)),H=Math.max(720,2*(radius+150)),cx=W/2,cy=H/2,pos=new Map([[root,[cx,cy]]]);
  byDepth.forEach((arr,d)=>arr.forEach((n,i)=>{const angle=2*Math.PI*i/arr.length-Math.PI/2,r=ringR.get(d);pos.set(n.id,[cx+r*Math.cos(angle),cy+r*Math.sin(angle)]);}));
  const palette=key=>key.startsWith("s:")?"#5B3FA8":(PEOPLE[key.slice(2)]&&PS_INSTITUTION_KINDS.has(PEOPLE[key.slice(2)].kind)?"#0F766E":"#2563EB");
  let lines="",shapes="";
  edges.forEach(e=>{const a=pos.get(e.a),b=pos.get(e.b);if(!a||!b)return;const color=e.count>=5?"#B91C1C":e.count>=3?"#EA580C":e.count===2?"#D97706":"#94A3B8";lines+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+color+'" stroke-width="'+Math.min(5,1+e.count*.65)+'" stroke-opacity=".72"/>';});
  nodes.forEach(n=>{
    const xy=pos.get(n.id),x=xy[0],y=xy[1],isStory=n.id.startsWith("s:"),o=isStory?story(n.id.slice(2)):null,p=!isStory?PEOPLE[n.id.slice(2)]:null;
    const label=isStory?T(o&&o.title):T(p&&p.name),short=clip(label,isStory?27:22),color=palette(n.id),isOpen=open.has(n.id),active=selected===n.id,w=isStory?178:150,h=48,sub=isStory?"STORY":(p&&PS_INSTITUTION_KINDS.has(p.kind)?"INSTITUTION":(n.id===root?"PERSON · PROFILE":"PERSON"));
    shapes+='<g class="rg-node'+(active?" is-selected":"")+(isOpen?" is-open":"")+'" data-prg-node="'+esc(n.id)+'" tabindex="0" role="button" aria-label="'+esc(label)+'; click to '+(isOpen?"collapse":"expand")+' connections"><rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="12" fill="#fff" stroke="'+color+'" stroke-width="'+(active?3:2)+'"/><text x="'+x+'" y="'+(y-4)+'" text-anchor="middle" fill="#202633" font-size="12" font-weight="650">'+esc(short)+'</text><text x="'+x+'" y="'+(y+13)+'" text-anchor="middle" fill="'+color+'" font-size="9" letter-spacing="1">'+sub+' · '+(isOpen?"−":"+")+'</text><title>'+esc(label)+'</title></g>';
  });
  const chosen=selected?[...edges.values()].find(e=>e.a===selected||e.b===selected):null;
  const detail=chosen?'<div class="rg-detail"><strong>'+esc(T(PEOPLE[chosen.person].name))+' ↔ '+esc(T(chosen.story.title))+'</strong><span>'+chosen.count+' dated timeline update'+(chosen.count===1?"":"s")+' show this person in this story.</span>'+chosen.updates.map(u=>'<div class="rg-proof"><span>'+fmt(u.date)+'</span> '+esc(clip(T(u.text)||T(u.quote)||"Recorded appearance",180))+(u.sources||[]).slice(0,2).map(src=>src.u?' · <a href="'+esc(src.u)+'" target="_blank" rel="noopener">'+esc(src.n||"Source")+'</a>':"").join("")+'</div>').join("")+'</div>':'<p class="nd">Select a node to inspect the dated updates and sources behind the connection.</p>';
  return '<div class="rg-wrap"><div class="rg-toolbar"><span><b>'+nodes.size+'</b> nodes · <b>'+edges.size+'</b> links</span><span>Click + to expand a branch; click − to collapse it</span><input class="rg-search" type="search" data-prg-search placeholder="Find a person or story…" aria-label="Find a person or story in this map"><button type="button" class="chip" data-prg-zoom="in" aria-label="Zoom in">+</button><button type="button" class="chip" data-prg-zoom="out" aria-label="Zoom out">−</button><button type="button" class="chip" data-prg-zoom="reset">Fit</button><button type="button" class="chip" data-prg-reset>Reset map</button></div><div class="rg-canvas"><svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Expandable relationship map for '+esc(T(PEOPLE[id].name))+'">'+lines+shapes+'</svg></div><div class="rg-legend"><span><i style="background:#5B3FA8"></i>Stories</span><span><i style="background:#2563EB"></i>People</span><span><i style="background:#0F766E"></i>Institutions</span><span><i style="background:#B91C1C"></i>More documented appearances</span></div>'+detail+'<p class="nd">Connections reflect people recorded in the same dated 1value timeline updates. They do not establish personal relationships, coordination, wrongdoing or responsibility. Up to 90 nodes are shown at a time.</p></div>';
}
function personStoryCard(g){
  const s=g.s, latest=g.latest, excerpt=T(latest.u.text || latest.u.quote || latest.u.result || {en:"A dated development involving this person."});
  const clipped=excerpt.length>220?excerpt.slice(0,217).replace(/\s+\S*$/,"")+"…":excerpt;
  return `<a class="person-story-card" href="${href(storyPath(s))}">
    <span class="person-story-card-meta">${statusTag(s)}<span>${esc(placeOf(s))}</span><span>Last activity ${fmt(latest.u.date)}</span></span>
    <span class="person-story-card-title">${esc(T(s.title))}</span>
    <span class="person-story-relations">${g.relations.map(r=>`<span>${esc(r)}</span>`).join("")}</span>
    <span class="person-story-excerpt">${esc(clipped)}</span>
    <span class="person-story-card-foot"><span>${g.entries.length} ${U("personStoryEntries")}</span><strong>${U("personFullStory")} <span aria-hidden="true">→</span></strong></span>
  </a>`;
}
function renderPersonStoryPanel(storyId,personId){
  const s=story(storyId); if(!s) return "";
  const ids=updateIds(s), updates=s.updates.slice().sort((a,b)=>b.date.localeCompare(a.date)||(b.n||0)-(a.n||0));
  let timeline="",year=null;
  updates.forEach(u=>{
    const y=D(u.date).getFullYear();
    if(y!==year){timeline+=`<li class="year" aria-hidden="true">${y}</li>`;year=y;}
    const related=u.person===personId||(u.mentions||[]).includes(personId)||(u.sides||[]).some(x=>x.person===personId);
    timeline+=entryHtml(u,s,{uid:ids.get(u),related});
  });
  return `<div class="person-drawer-backdrop" data-drawer-backdrop>
    <section class="person-story-drawer" role="dialog" aria-modal="true" aria-labelledby="person-drawer-title" aria-describedby="person-drawer-summary">
      <header class="person-drawer-head">
        <div><p class="person-drawer-kicker">${esc(s.uid)} · ${esc(placeOf(s))}</p><h2 id="person-drawer-title">${esc(T(s.title))}</h2><p id="person-drawer-summary">${esc(clip(T(s.summary), 240))}</p></div>
        <button type="button" class="person-drawer-close" data-drawer-close aria-label="${U("personDrawerClose")}">×</button>
      </header>
      <div class="person-drawer-content"><div class="person-drawer-status">${statusTag(s)}<span>Latest update: ${fmt(lastDate(s))}</span><span>${s.updates.length} recorded developments</span></div>
        <h3>${U("timeline")}</h3><ol class="tl person-drawer-timeline">${timeline}</ol>
      </div>
      <footer class="person-drawer-foot"><a href="${storyLink(s)}" class="person-drawer-full">${U("personFullStory")} <span aria-hidden="true">→</span></a></footer>
    </section>
  </div>`;
}
function personIndependentActivities(id){
  return (typeof PERSON_ACTIVITIES!=="undefined"?PERSON_ACTIVITIES:[]).filter(a=>a.person===id)
    .slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
}
function personActivityFlags(item){
  const category=item.u?(item.u.type==="reaction"?"Statement / response":item.u.type==="court"?"Legal activity":item.u.type==="document"?"Official document":"Story update"):(item.category||"Public activity");
  const quote=item.u?item.u.quote:item.quote;
  const lower=String(category||"").toLowerCase();
  return {
    statement:!!quote||(item.u&&item.u.type==="reaction")||/statement|comment|interview|speech|remarks|response/.test(lower),
    official:(item.u&&["court","document"].includes(item.u.type))||/official|order|notification|appointment|inspection|meeting|decision|announcement|government action/.test(lower)
  };
}
function personActivityCard(item){
  const date=item.u?item.u.date:item.date;
  const category=item.u?(item.u.type==="reaction"?"Statement / response":item.u.type==="court"?"Legal activity":item.u.type==="document"?"Official document":"Story update"):(item.category||"Public activity");
  const text=item.u?T(item.u.text||item.u.quote||item.u.result||{en:"A dated story update."}):T(item.text||{en:"Public activity"});
  const flat=String(text||"").replace(/\s+/g," ").trim(),end=nhSentenceEnd(flat);
  let head=flat.slice(0,end).trim(),rest=flat.slice(end).trim();
  if(head.length>220){const cut=flat.slice(0,200).replace(/\s+\S*$/,"");head=cut+"…";rest="…"+flat.slice(cut.length).trim();}
  const sourceList=item.u?(item.u.sources||[]):(item.sources||[]);
  const sources=sourceList.map(src=>src.u?'<a href="'+esc(src.u)+'" target="_blank" rel="noopener">'+esc(src.n||"Source")+'</a>':"").filter(Boolean).join(" · ");
  const relation=item.u?(item.relation||"Story-linked"):"Independent";
  const quote=item.u?item.u.quote:item.quote;
  const story=item.s?'<a href="'+storyLink(item.s)+(item.uid?"#"+item.uid:"")+'">'+esc(T(item.s.title))+'</a>':"";
  const flags=personActivityFlags(item);
  const assessment=personRecordAssessment(item);
  const assessmentLabel=assessment?(assessment.polarity==='pending'?'Pending allegation':assessment.polarity==='negative'?'Adverse finding':assessment.polarity.charAt(0).toUpperCase()+assessment.polarity.slice(1)):'';
  const kinds=[item.u?"story":"independent",flags.statement?"statements":"",flags.official?"official":""].filter(Boolean).join(" ");
  const type=item.u?item.u.type:(flags.official?"document":flags.statement?"reaction":"outcome");
  const ti=SP_TYPE_ICON[type]||SP_TYPE_ICON.event;
  const more=(rest?'<p>'+esc(rest)+'</p>':"")+(quote?quoteHtml(quote):"")+(story?'<p class="pa-story">Story: '+story+'</p>':"")+(sources?'<div class="src"><span class="muted">'+U("sourcesLabel")+':</span> '+sources+'</div>':"");
  return '<li class="person-activity-item sp-entry" data-activity-kind="'+kinds+'" data-activity-date="'+esc(date||"")+'"><span class="sp-date">'+(date?fmtDM(date)+'<small>'+D(date).getFullYear()+'</small>':"–")+'</span><span class="sp-spine">'+spIcon(type)+'</span>'+
    '<div class="spt-card"><div class="sp-kind"><b style="color:'+ti.c+'">'+esc(category)+'</b> · <span class="pa-rel">'+esc(relation)+'</span>'+(assessmentLabel?' · <span class="pa-assessment pa-assessment-'+assessment.polarity+'">'+esc(assessmentLabel)+'</span>':'')+'</div><p class="sp-head">'+esc(head)+'</p>'+
    (more?'<details><summary><span class="sp-more-o">Read more</span><span class="sp-more-c">Show less</span> · '+stPlural(sourceList.length,"source")+'</summary><div class="sp-rest">'+more+'</div></details>':"")+'</div></li>';
}
function personRecordAssessment(item){
  const a=item&&((item.u&&item.u.assessment)||item.assessment);
  if(!a||!["positive","negative","mixed","neutral"].includes(a.polarity)||!a.eventId)return null;
  const relation=item.relation||"";
  if(relation==="Mentioned in story update"||relation==="Name appears in story text")return null;
  const pending=a.polarity==="negative"&&(a.status==="pending"||a.basis==="reported_allegation");
  return {eventId:String(a.eventId),polarity:pending?"pending":a.polarity,basis:a.basis||"unspecified",status:a.status||"unspecified"};
}
function personRecordTrend(all){
  const unique=new Map(),keys=["positive","negative","pending","mixed","neutral"];
  all.forEach(item=>{
    const a=personRecordAssessment(item),date=item.u?item.u.date:item.date;
    if(!a||!/^\d{4}-\d{2}-\d{2}$/.test(String(date||"")))return;
    if(!unique.has(a.eventId))unique.set(a.eventId,{...a,date:String(date)});
  });
  const records=[...unique.values()];
  const assessedRecords=all.filter(item=>personRecordAssessment(item)).length;
  const tally=rows=>{const out={};keys.forEach(k=>out[k]=0);rows.forEach(r=>{out[r.polarity]=(out[r.polarity]||0)+1;});return out;};
  const total=tally(records),years=[...new Set(records.map(r=>r.date.slice(0,4)))].sort(),months=[...new Set(records.map(r=>r.date.slice(0,7)))].sort().slice(-12);
  const chart=(labels,period)=>labels.map(label=>{
    const row=tally(records.filter(r=>period==="year"?r.date.slice(0,4)===label:r.date.slice(0,7)===label));
    const sum=keys.reduce((n,k)=>n+row[k],0),max=Math.max(1,...labels.map(x=>{const rr=tally(records.filter(r=>period==="year"?r.date.slice(0,4)===x:r.date.slice(0,7)===x));return keys.reduce((n,k)=>n+rr[k],0);}));
    const parts=keys.filter(k=>row[k]>0).map(k=>'<i class="prt-seg prt-'+k+'" style="height:'+((row[k]/max)*100).toFixed(2)+'%" title="'+k+': '+row[k]+'"></i>').join("");
    return '<button type="button" class="prt-column" data-record-period-key="'+label+'" aria-label="'+label+': '+keys.map(k=>k+" "+row[k]).join(", ")+'"><span class="prt-value">'+sum+'</span><span class="prt-stack" style="--bar-height:'+Math.max(3,sum/max*100)+'%">'+parts+'</span><span class="prt-label">'+(period==="month"?label.slice(5):label)+'</span></button>';
  }).join("");
  return {classified:records.length,assessedRecords,total,years,months,yearHtml:chart(years,"year"),monthHtml:chart(months,"month")};
}
function renderPersonRecordTrendPanel(id,entries){
  const independent=personIndependentActivities(id);
  const linked=entries.map(item=>{const u=item.u;return {...item,relation:(u.sides||[]).some(x=>x.person===id)?"Participant in story update":u.person===id?"Directly attributed activity":(u.mentions||[]).includes(id)?"Mentioned in story update":"Name appears in story text"};});
  const all=[...linked,...independent.map(a=>({...a,relation:"Independent"}))].sort((a,b)=>String(b.u?b.u.date:b.date||"").localeCompare(String(a.u?a.u.date:a.date||"")));
    const trend=personRecordTrend(all),unclassified=Math.max(0,all.length-trend.assessedRecords);
  const cnt=(k,l)=>'<span class="prt-'+k+'"><i></i><b>'+trend.total[k]+'</b> '+l+'</span>';
  const trendPanel='<section class="person-record-trend" aria-labelledby="person-record-trend-title"><div class="prt-head"><h2 id="person-record-trend-title">Public record over time</h2><span>'+trend.classified+' assessed '+(trend.classified===1?'event':'events')+'</span></div><p class="prt-sub">Unique events an editor has assessed against the evidence. Not articles, mentions or media tone.</p><div class="prt-summary">'+cnt("positive","Positive")+cnt("negative","Adverse findings")+cnt("pending","Pending allegations")+cnt("mixed","Mixed")+cnt("neutral","Neutral")+'</div>'+(trend.classified?'<div class="prt-period-switch" role="group" aria-label="Chart period"><button type="button" data-record-period="year" class="is-active" aria-pressed="true">Yearly</button><button type="button" data-record-period="month" aria-pressed="false">Monthly</button></div><div class="prt-chart" data-record-chart="year">'+trend.yearHtml+'</div><div class="prt-chart" data-record-chart="month" hidden>'+trend.monthHtml+'</div><p class="prt-hint">Select a bar to filter the activity history to that period.</p>':'<div class="prt-empty"><strong>Not assessed yet</strong><p>'+(all.length?all.length+' activity '+(all.length===1?'record is':'records are')+' waiting for an editor to assess the underlying event. ':'')+'No assessment is not the same as a clean or a bad record.</p></div>')+'<p class="prt-coverage">'+trend.classified+' assessed · '+unclassified+' not yet assessed. Allegations are counted separately from established adverse findings.</p></section>';
  return trendPanel;
}
function renderPersonActivity(id,entries){
  const independent=personIndependentActivities(id);
  const linked=entries.map(item=>{
    const u=item.u,direct=u.person===id,side=(u.sides||[]).some(x=>x.person===id);
    const relation=side?"Participant in story update":direct?"Directly attributed activity":(u.mentions||[]).includes(id)?"Mentioned in story update":"Name appears in story text";
    return {...item,relation};
  });
  const all=[...linked,...independent.map(a=>({...a,relation:"Independent"}))].sort((a,b)=>String(b.u?b.u.date:b.date||"").localeCompare(String(a.u?a.u.date:a.date||"")));
  const flags=all.map(personActivityFlags);
  const counts={all:all.length,linked:linked.length,independent:independent.length,statements:flags.filter(x=>x.statement).length,official:flags.filter(x=>x.official).length};
  return '<section class="person-activity-section" aria-labelledby="person-activity-title"><div class="person-stories-heading"><div><h2 id="person-activity-title">Recent public activity</h2><p>Chronological record of documented activity, statements and mentions. Story mentions are distinguished from actions directly attributed to the person.</p></div><span>'+all.length+' records</span></div><div class="person-activity-summary"><span>'+counts.linked+' story-linked records</span><span>'+counts.independent+' independent records</span><span>'+counts.statements+' statements</span><span>'+counts.official+' official actions</span></div><div class="person-activity-filters" role="group" aria-label="Filter public activities"><button type="button" data-activity-filter="all" class="is-active" aria-pressed="true">All activities <span>'+counts.all+'</span></button><button type="button" data-activity-filter="story" aria-pressed="false">Story-linked <span>'+counts.linked+'</span></button><button type="button" data-activity-filter="independent" aria-pressed="false">Independent <span>'+counts.independent+'</span></button><button type="button" data-activity-filter="statements" aria-pressed="false">Statements <span>'+counts.statements+'</span></button><button type="button" data-activity-filter="official" aria-pressed="false">Official actions <span>'+counts.official+'</span></button></div>'+(all.length?'<ol class="person-activity-timeline sp-tl">'+all.map(personActivityCard).join("")+'</ol><p class="muted person-activity-empty" hidden>No activities match this filter.</p>':'<p class="muted person-activity-empty">No activity records are currently available for this profile. Records will appear here when supported by dated, attributable sources.</p>')+'</section>';
}

function renderMlaDisclosure(id,p){
  if(p.kind!=="politician") return "";
  var raw=(typeof MLA_AFFIDAVIT_RECORDS!=="undefined" && MLA_AFFIDAVIT_RECORDS[id]) || null;
  var records=raw?(Array.isArray(raw.records)?raw.records:[raw]):[];
  records=records.slice().sort(function(a,b){return Number(b.electionYear||0)-Number(a.electionYear||0);});
  var record=records[0]||null, name=T(p.name), seat=p.assembly&&p.assembly.constituency||"";
  var searchQuery=p.assembly?'site:myneta.info/TamilNadu2026/candidate.php "'+name+'" "'+seat+'"':'site:myneta.info candidate affidavit "'+name+'"';
  var searchUrl="https://www.google.com/search?q="+encodeURIComponent(searchQuery);
  var electionLabel=record&&record.electionYear?String(record.electionYear):(p.assembly?"2026":"Not yet matched");
  function oneElection(r){
    var source=r.candidatePage||r.sourceUrl||MLA_AFFIDAVIT_SOURCES.adrPdf;
    return '<article class="mla-history-record"><h3>'+esc(String(r.electionYear||"Election year not recorded"))+' · '+esc(r.constituency||seat||"Constituency not matched")+'</h3><div class="mla-disclosure-grid"><div><span>Declared movable assets</span><strong>'+esc(r.movableAssets||"Not transcribed")+'</strong></div><div><span>Declared immovable assets</span><strong>'+esc(r.immovableAssets||"Not transcribed")+'</strong></div><div><span>Declared total assets</span><strong>'+esc(r.assetsTotal||"Not transcribed")+'</strong></div><div><span>Liabilities</span><strong>'+esc(r.liabilitiesTotal||"Not transcribed")+'</strong></div><div><span>Criminal cases declared</span><strong>'+esc(r.declaredCriminalCases==null?"Not transcribed":String(r.declaredCriminalCases))+'</strong></div><div><span>Affidavit / nomination date</span><strong>'+esc(r.affidavitDate||r.sourceDate||"Not recorded")+'</strong></div></div><p class="small muted">1value archive/check date: '+esc(r.archiveDate||"Not recorded")+' · Candidate match: '+esc(r.matchStatus||"Needs verification")+' · Transcription: '+esc(r.verification||"Not recorded")+'</p><p class="small">Source: <a href="'+esc(source)+'" target="_blank" rel="noopener">'+esc(r.sourceLabel||"Candidate affidavit record")+' ↗</a></p></article>';
  }
  var details=records.length?'<div class="mla-affidavit-history">'+records.map(oneElection).join("")+'</div>':'<div class="mla-disclosure-pending"><strong>Historical affidavit search and candidate matching are pending.</strong><p>No verified candidate-level record is currently attached to this profile. This does not mean the politician declared no assets, liabilities or criminal cases.</p><a href="'+esc(searchUrl)+'" target="_blank" rel="noopener">Search '+esc(name)+'’s election affidavit records ↗</a></div>';
  var assetRows=records.filter(function(r){return /^Verified/.test(String(r.matchStatus||""))&&Number.isFinite(Number(r.assetsTotalValue))&&r.assetsTotalValue!==null&&r.assetsTotalValue!==""&&Number(r.assetsTotalValue)>=0;}).sort(function(a,b){return Number(a.electionYear)-Number(b.electionYear);});
  var trend=assetRows.length>=2?'<section class="mla-asset-trend"><h3>Declared asset trend</h3><p class="small muted">Only comparable, numeric totals from verified candidate matches are plotted. Values are nominal declarations, not inflation-adjusted wealth or proof of wrongdoing.</p><div class="mla-asset-bars">'+assetRows.map(function(r){var max=Math.max.apply(null,assetRows.map(function(x){return Number(x.assetsTotalValue);}));var pct=max?Math.max(2,Number(r.assetsTotalValue)/max*100):0;return '<div class="mla-asset-bar-row"><span>'+esc(String(r.electionYear))+'</span><div><i style="width:'+pct.toFixed(1)+'%"></i></div><strong>'+esc(r.assetsTotal||"")+'</strong></div>';}).join("")+'</div></section>':'<p class="small muted">Asset trend chart will appear when at least two comparable election-year totals have been verified and transcribed.</p>';
  var winners=record&&Array.isArray(record.constituencyHistory)?record.constituencyHistory:[];
  var history='<section class="mla-constituency-history"><h3>Previous five Assembly election winners</h3>'+(winners.length?'<ol>'+winners.slice(0,5).map(function(w){return '<li><strong>'+esc(String(w.year))+'</strong> · '+esc(w.name)+' · '+esc(w.party||"Party not recorded")+(w.personId&&PEOPLE[w.personId]?' · '+personLink(w.personId):'')+(w.source?' · <a href="'+esc(w.source)+'" target="_blank" rel="noopener">Source ↗</a>':'')+'</li>';}).join("")+'</ol>':'<p class="small muted">Constituency winner history is being researched. Names will be linked to People profiles only after identity matching.</p>')+'</section>';
  var liability=record&&record.liabilityBreakdown?'<div class="mla-liability-note"><strong>Liability reconciliation</strong><p>'+esc(record.liabilityBreakdown.explanation)+'</p></div>':"";
  var cases=record&&Array.isArray(record.caseDetails)&&record.caseDetails.length?'<section class="mla-case-list"><h3>Cases itemised in the affidavit</h3><p class="small muted">Self-declared entries from the nomination archive; not an independent current-status check.</p>'+record.caseDetails.map(function(x,i){return '<article class="mla-case-item"><h4>Case '+(i+1)+': '+esc(x.number||x.fir||"Case details")+'</h4>'+(x.fir?'<p><strong>FIR / reference:</strong> '+esc(x.fir)+'</p>':'')+(x.court?'<p><strong>Court:</strong> '+esc(x.court)+'</p>':'')+(x.sections?'<p><strong>Provisions:</strong> '+esc(x.sections)+'</p>':'')+(x.summary?'<p><strong>Brief description:</strong> '+esc(x.summary)+'</p>':'')+'<p class="small muted">'+esc(x.status||"Current status not independently checked")+'</p></article>';}).join("")+'</section>':"";
  var assetBreakdown="";
  if(record&&record.assetBreakdown){
    var b=record.assetBreakdown;
    function assetTable(title,rows){return '<section class="mla-case-list"><h3>'+esc(title)+'</h3><div class="table-wrap"><table><thead><tr><th>Declared item</th><th>Particulars in archive</th><th>Value</th></tr></thead><tbody>'+rows.map(function(x){return '<tr><td>'+esc(x.item||"")+'</td><td>'+esc(x.detail||"")+'</td><td>'+esc(x.value||"")+'</td></tr>';}).join("")+'</tbody></table></div></section>';}
    assetBreakdown='<section class="mla-case-list"><h3>Detailed asset and liability declarations</h3><p class="small muted">Item-level details transcribed from the candidate affidavit archive. These are nomination-time declarations, not current market values.</p>'+assetTable("Movable assets — itemised",b.movable||[])+assetTable("Immovable assets — itemised",b.immovable||[])+assetTable("Liabilities — itemised",b.liabilities||[])+'<div class="mla-liability-note"><strong>Movable asset total needs reconciliation</strong><p>'+esc(b.reconciliation||"Item-level and affidavit totals require checking against the original Form 26.")+'</p><p><strong>As reported in affidavit archive:</strong> '+esc(b.movableDeclared||"Not transcribed")+' · <strong>Sum of listed items:</strong> '+esc(b.movableItemSum||"Not calculated")+'</p></div></section>';
  }
  if(record){details+=liability+cases+assetBreakdown;}
  var education=record&&record.education?record.education:{};
  var educationSource=education.affidavitUrl||(record&&(record.candidatePage||record.sourceUrl))||searchUrl;
  var educationSection='<section class="mla-education-record" aria-labelledby="mla-education-title"><h3 id="mla-education-title">Education &amp; background</h3><div class="mla-disclosure-grid"><div><span>Qualification declared</span><strong>'+esc(education.qualification||"Not yet transcribed in 1value — consult the candidate affidavit")+'</strong></div><div><span>Institution</span><strong>'+esc(education.institution||"See candidate affidavit; not yet transcribed")+'</strong></div><div><span>Year</span><strong>'+esc(education.year||"See candidate affidavit; not yet transcribed")+'</strong></div></div><p class="small muted">Education record status: '+esc(education.verification||(record&&record.candidatePage?"Candidate-level affidavit source linked; qualification details await transcription":"Candidate affidavit match pending"))+' · Only self-declared affidavit information is used; no qualification is inferred from media biographies.</p><p class="small"><a href="'+esc(educationSource)+'" target="_blank" rel="noopener">'+esc(educationSource!==searchUrl?"Candidate-level affidavit / MyNeta record ↗":"Find candidate Form 26 affidavit ↗")+'</a></p></section>';
  return '<section class="mla-disclosure-section" aria-labelledby="mla-disclosure-title"><div class="person-stories-heading"><div><h2 id="mla-disclosure-title">Election affidavit &amp; legal disclosures</h2><p>Self-sworn nomination-time declarations. They are not live valuations or findings of guilt.</p></div><span>'+esc(electionLabel)+'</span></div>'+educationSection+details+trend+history+'<div class="mla-disclosure-sources"><a href="'+esc(MLA_AFFIDAVIT_SOURCES.adrReport)+'" target="_blank" rel="noopener">ADR winning-candidate analysis ↗</a><a href="'+esc(MLA_AFFIDAVIT_SOURCES.myNetaIndex)+'" target="_blank" rel="noopener">MyNeta election archives ↗</a><a href="'+esc(MLA_AFFIDAVIT_SOURCES.eciArchive)+'" target="_blank" rel="noopener">ECI affidavit portal ↗</a></div><p class="small muted">A declared case is not proof of guilt. Current court status must be checked separately against dated court records. Missing historical records are not zero declarations.</p></section>';
}

/* ---------- Person statistics (same structure as 1value Cinema person statistics) ----------
   Counts cover 1value's records only. A mention or a connection is not evidence of wrongdoing,
   endorsement or a personal relationship. */
const PS_INSTITUTION_KINDS=new Set(["court","agency","company","publisher"]);
let PS_INDEX=null;
function psIndex(){
  if(PS_INDEX)return PS_INDEX;
  const byPerson=new Map();
  STORIES.forEach(s=>{const ids=updateIds(s);(s.updates||[]).forEach(u=>{
    [...new Set(personIdsInUpdate(u))].filter(id=>PEOPLE[id]).forEach(id=>{
      if(!byPerson.has(id))byPerson.set(id,[]);
      byPerson.get(id).push({u,s,uid:ids.get(u)});
    });
  });});
  return PS_INDEX=byPerson;
}
function psScore(recs,win){
  const w=ST_WINDOWS[win],t=today();
  return recs.reduce((sum,{u})=>{
    const age=daysBetween(D(u.date),t);if(age<0||(w!=null&&age>w))return sum;
    const pubs=new Set((u.sources||[]).map(x=>stPublisher(x).key)).size;
    return sum+ST_CONF_WEIGHT[stConfidence(u)]*(1+0.5*Math.min(Math.max(pubs-1,0),2))*(w?0.5+0.5*Math.max(0,1-age/w):1);
  },0);
}
/* Network of people (and optionally institutions) who appear in the same dated update */
const PS_GRAPH={};
function psGraph(mode){
  if(PS_GRAPH[mode])return PS_GRAPH[mode];
  const ok=id=>PEOPLE[id]&&(mode==="all"||!PS_INSTITUTION_KINDS.has(PEOPLE[id].kind));
  const edges=new Map();
  STORIES.forEach(s=>{const ids=updateIds(s);(s.updates||[]).forEach(u=>{
    const present=[...new Set(personIdsInUpdate(u))].filter(ok);
    for(let i=0;i<present.length;i++)for(let j=i+1;j<present.length;j++){
      const a=present[i],b=present[j],key=a<b?a+"|"+b:b+"|"+a;
      const e=edges.get(key)||{a,b,n:0,stories:new Set(),latest:null};
      e.n++;e.stories.add(s.id);
      if(!e.latest||u.date>e.latest.u.date)e.latest={u,s,uid:ids.get(u)};
      edges.set(key,e);
    }
  });});
  const adj=new Map();
  edges.forEach(e=>{[[e.a,e.b],[e.b,e.a]].forEach(([x,y])=>{if(!adj.has(x))adj.set(x,[]);adj.get(x).push({id:y,e});});});
  const eligible=Object.keys(PEOPLE).filter(ok);
  return PS_GRAPH[mode]={adj,eligible};
}
/* Breadth-first search over every degree. Among shortest paths, keep the one whose weakest link is strongest. */
function psDegrees(id,mode){
  const {adj,eligible}=psGraph(mode);
  const best=new Map([[id,{id,depth:0,parent:null,edge:null,bottleneck:Infinity,total:0}]]);
  let frontier=[id];
  while(frontier.length){
    const next=new Map();
    frontier.forEach(cur=>{const c=best.get(cur);(adj.get(cur)||[]).forEach(({id:nb,e})=>{
      if(best.has(nb))return;
      const cand={id:nb,depth:c.depth+1,parent:cur,edge:e,bottleneck:Math.min(c.bottleneck,e.n),total:c.total+e.n};
      const prev=next.get(nb);
      if(!prev||cand.bottleneck>prev.bottleneck||(cand.bottleneck===prev.bottleneck&&cand.total>prev.total))next.set(nb,cand);
    });});
    next.forEach((v,k)=>best.set(k,v));
    frontier=[...next.keys()];
  }
  best.delete(id);
  const list=[...best.values()].map(x=>{const path=[x.id];let p=x;while(p.parent&&p.parent!==id){path.unshift(p.parent);p=best.get(p.parent);}return Object.assign(x,{via:path.slice(0,-1)});});
  list.sort((a,b)=>a.depth-b.depth||b.bottleneck-a.bottleneck||b.total-a.total||T(PEOPLE[a.id].name).localeCompare(T(PEOPLE[b.id].name)));
  return {list,eligible:eligible.filter(x=>x!==id).length,inGraph:adj.has(id)};
}
const psOrd=n=>n+(n%100>=11&&n%100<=13?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
const PS_DEG_COLORS=["#5B3FA8","#2B5C9E","#0F6E7A","#8A5A12","#8C93A0"];
const psDegColor=d=>PS_DEG_COLORS[Math.min(d,5)-1];
function psRings(id,deg){
  /* every dot is named: labels sit just outside each dot, pointing away from the centre, on a white halo */
  const perRing={1:12,2:16,3:20},rings=[1,2,3].map(d=>deg.list.filter(x=>x.depth===d).slice(0,perRing[d]));
  const W=900,H=840,cx=W/2,cy=H/2,R={1:135,2:245,3:345},pos=new Map([[id,[cx,cy]]]),ang=new Map();
  rings.forEach((ring,i)=>{const d=i+1;
    if(d>1)ring.sort((x,y)=>(ang.has(x.parent)?ang.get(x.parent):9)-(ang.has(y.parent)?ang.get(y.parent):9));
    const off=d===2&&ring.length?Math.PI/ring.length/2:0;
    ring.forEach((x,k)=>{const a=2*Math.PI*k/Math.max(ring.length,1)-Math.PI/2+off;ang.set(x.id,a+Math.PI/2);pos.set(x.id,[cx+R[d]*Math.cos(a),cy+R[d]*Math.sin(a),a]);});});
  let g=[1,2,3].map(d=>`<circle cx="${cx}" cy="${cy}" r="${R[d]}" fill="none" stroke="#E3E6EA" stroke-dasharray="3 5"/>`).join("");
  rings.flat().forEach(x=>{const from=pos.get(x.parent),to=pos.get(x.id);if(from&&to)g+=`<line x1="${from[0].toFixed(1)}" y1="${from[1].toFixed(1)}" x2="${to[0].toFixed(1)}" y2="${to[1].toFixed(1)}" stroke="${psDegColor(x.depth)}" stroke-opacity=".3" stroke-width="${Math.min(4,0.8+x.edge.n/2).toFixed(1)}"/>`;});
  const fs={1:13,2:11.5,3:11},maxc={1:28,2:24,3:24};
  let dots="",labels="";
  rings.flat().forEach(x=>{const [px,py,a]=pos.get(x.id),p=PEOPLE[x.id],c=Math.cos(a),sn=Math.sin(a),r=x.depth===1?7:5;
    const anchor=c>0.25?"start":c<-0.25?"end":"middle",lx=px+c*(r+6),ly=py+sn*(r+6)+(anchor==="middle"?(sn<0?-2:fs[x.depth]):fs[x.depth]*0.35);
    const title=`${esc(T(p.name))} · ${psOrd(x.depth)} degree · ${stPlural(x.edge.n,"shared update")} on the last link${x.via.length?" · via "+esc(x.via.map(v=>T(PEOPLE[v].name)).join(" → ")):""}`;
    dots+=`<a href="${href(personPath(x.id))}"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${psDegColor(x.depth)}"><title>${title}</title></circle></a>`;
    labels+=`<a href="${href(personPath(x.id))}"><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" fill="${x.depth===1?"#1B1F2A":"#3B4252"}" font-size="${fs[x.depth]}" font-weight="${x.depth===1?600:400}" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"><title>${title}</title>${esc(clip(T(p.name),maxc[x.depth]))}</text></a>`;});
  g+=dots+labels+`<circle cx="${cx}" cy="${cy}" r="12" fill="#1B1F2A"/><text x="${cx}" y="${cy+32}" text-anchor="middle" fill="#1B1F2A" font-size="15" font-weight="700" stroke="#fff" stroke-width="4" paint-order="stroke">${esc(clip(T(PEOPLE[id].name),30))}</text>`;
  const hidden=deg.list.length-rings.flat().length;
  return `<div class="chart-box" style="padding:6px"><svg viewBox="-150 0 ${W+300} ${H}" role="img" aria-label="Degrees of connection around ${esc(T(PEOPLE[id].name))}">${g}</svg></div>
    <div class="legend">${[1,2,3].map(d=>`<span><i style="background:${psDegColor(d)}"></i>${psOrd(d)} degree (${deg.list.filter(x=>x.depth===d).length})</span>`).join("")}${hidden>0?`<span>${hidden} more not drawn: see the lists below</span>`:""}</div>`;
}
function psDegreeLists(deg){
  const maxD=Math.max(0,...deg.list.map(x=>x.depth));
  const desc={1:"Appear with this person in the same dated update.",2:"Connected through one other person. They have not appeared in the same update as this person.",3:"Connected through two other people."};
  const item=x=>{const p=PEOPLE[x.id];
    return `<li><div class="psd-main">${personLink(x.id)}<span class="nd">${esc(clip(T(p.detail),90))}</span></div><div class="psd-path">${x.depth===1?`<span>${stPlural(x.edge.n,"shared update")}</span>${x.edge.latest?` · <a href="${storyLink(x.edge.latest.s)}#${x.edge.latest.uid}">latest ${fmt(x.edge.latest.u.date)}</a>`:""}`:`<span>via ${x.via.map(personLink).join(' <span aria-hidden="true">→</span> ')}</span><span class="nd">weakest link: ${stPlural(x.bottleneck,"shared update")}</span>`}</div></li>`;};
  return Array.from({length:maxD},(_,i)=>i+1).map(d=>{
    const rows=deg.list.filter(x=>x.depth===d),first=rows.slice(0,8),rest=rows.slice(8);
    return `<section class="psd-level"><header><h4><i style="background:${psDegColor(d)}"></i>${psOrd(d)} degree <span>${rows.length}</span></h4><p class="nd">${desc[d]||`Connected through ${d-1} other people.`}</p></header>
      <ol class="psd-list">${first.map(item).join("")}</ol>${rest.length?`<details class="psd-more"><summary>Show all ${rows.length}</summary><ol class="psd-list" start="9">${rest.map(item).join("")}</ol></details>`:""}</section>`;
  }).join("")||'<div class="empty">No recorded connections yet.</div>';
}
function psNetworkPanel(id,mode){
  const deg=psDegrees(id,mode),maxD=Math.max(0,...deg.list.map(x=>x.depth));
  const byD=Array.from({length:maxD},(_,i)=>({d:i+1,n:deg.list.filter(x=>x.depth===i+1).length}));
  const unreached=deg.eligible-deg.list.length;
  const avg=deg.list.length?deg.list.reduce((s,x)=>s+x.depth,0)/deg.list.length:0;
  const within3=deg.list.filter(x=>x.depth<=3).length;
  const strongest=deg.list.filter(x=>x.depth===1).sort((a,b)=>b.edge.n-a.edge.n)[0];
  const modes=[["people","People only"],["all","People and institutions"]].map(([k,l])=>`<button type="button" class="chip" data-netmode="${k}" aria-pressed="${k===mode}">${l}</button>`).join("");
  return stPanel("Degrees of connection",`<p class="nd" style="margin:0 0 12px">Two profiles are connected when they appear in the same dated 1value update. A 2nd-degree connection is linked through one other person, a 3rd-degree through two, and so on. A connection is a record of appearing in the same news, not evidence of a personal, professional or political relationship.</p>
    <div class="chips" role="group" aria-label="Who to include">${modes}</div>
    ${mode==="all"?'<p class="nd" style="margin:-6px 0 12px">Courts, agencies and companies link many unrelated people, so most profiles become 2nd or 3rd degree when they are included.</p>':""}
    <div class="stat-grid small">
      ${stTile("observed","1st degree",byD[0]?byD[0].n:0,"appear in the same update")}
      ${stTile("observed","2nd degree",byD[1]?byD[1].n:0,"through one person")}
      ${stTile("observed","3rd degree",byD[2]?byD[2].n:0,"through two people")}
      ${stTile("observed","4th degree and beyond",byD.slice(3).reduce((s,x)=>s+x.n,0),maxD>3?`up to ${psOrd(maxD)} degree`:"none")}
      ${stTile("analytical","Average distance",deg.list.length?avg.toFixed(1):"–",`to ${stPlural(deg.list.length,"connected profile")}`)}
      ${stTile("analytical","Reach within 3 degrees",deg.eligible?`${Math.round(100*within3/deg.eligible)}%`:"–",`${within3} of ${deg.eligible} ${mode==="all"?"profiles":"people"} on record`)}
    </div>
    <div class="psd-graph">${psRings(id,deg)}</div>
    <div class="act-split"><div>${stHbars(byD.map(x=>({label:`${psOrd(x.d)} degree`,value:x.n,color:psDegColor(x.d)})).concat([{label:"Not connected",value:unreached,color:"#C9CED6"}]))}</div><div>
      ${stRow("Strongest direct link",strongest?`${personLink(strongest.id)} <span class="nd">${stPlural(strongest.edge.n,"shared update")} in ${stPlural(strongest.edge.stories.size,"story","stories")}</span>`:ST_ND)}
      ${stRow("Furthest connection",maxD?`${psOrd(maxD)} degree`:ST_ND)}</div></div>
    <h4 class="mono-h">Everyone by degree</h4>${psDegreeLists(deg)}`,"observed","psd-panel");
}
/* ---------- Stories connected by degree: two stories are linked when the same person appears in both ---------- */
const SG_GRAPH={};
function sgGraph(mode){
  if(SG_GRAPH[mode])return SG_GRAPH[mode];
  const ok=id=>PEOPLE[id]&&(mode==="all"||!PS_INSTITUTION_KINDS.has(PEOPLE[id].kind));
  const edges=new Map();
  psIndex().forEach((recs,pid)=>{
    if(!ok(pid))return;
    const sids=[...new Set(recs.map(r=>r.s.id))];
    for(let i=0;i<sids.length;i++)for(let j=i+1;j<sids.length;j++){
      const a=sids[i],b=sids[j],key=a<b?a+"|"+b:b+"|"+a;
      const e=edges.get(key)||{a,b,n:0,people:[]};e.n++;e.people.push(pid);edges.set(key,e);
    }
  });
  const adj=new Map();
  edges.forEach(e=>{[[e.a,e.b],[e.b,e.a]].forEach(([x,y])=>{if(!adj.has(x))adj.set(x,[]);adj.get(x).push({id:y,e});});});
  return SG_GRAPH[mode]={adj};
}
function sgDegrees(sid,mode){
  const {adj}=sgGraph(mode);
  const best=new Map([[sid,{id:sid,depth:0,parent:null,edge:null,bottleneck:Infinity,total:0}]]);
  let frontier=[sid];
  while(frontier.length){
    const next=new Map();
    frontier.forEach(cur=>{const c=best.get(cur);(adj.get(cur)||[]).forEach(({id:nb,e})=>{
      if(best.has(nb))return;
      const cand={id:nb,depth:c.depth+1,parent:cur,edge:e,bottleneck:Math.min(c.bottleneck,e.n),total:c.total+e.n};
      const prev=next.get(nb);
      if(!prev||cand.bottleneck>prev.bottleneck||(cand.bottleneck===prev.bottleneck&&cand.total>prev.total))next.set(nb,cand);
    });});
    next.forEach((v,k)=>best.set(k,v));
    frontier=[...next.keys()];
  }
  best.delete(sid);
  const list=[...best.values()].map(x=>{const path=[x.id];let p=x;while(p.parent&&p.parent!==sid){path.unshift(p.parent);p=best.get(p.parent);}return Object.assign(x,{via:path.slice(0,-1)});});
  list.sort((a,b)=>a.depth-b.depth||b.bottleneck-a.bottleneck||b.total-a.total||T(story(a.id).title).localeCompare(T(story(b.id).title)));
  return {list,total:STORIES.length-1};
}
const sgShort=s=>{const t=String(T(s.title)||"");const c=t.indexOf(":");return c>12&&c<60?t.slice(0,c):t;};
/* Connection strength is based on the number of distinct people shared by two stories.
   It is an evidence-density indicator, not a claim about the real-world relationship. */
const sgStrengthColor=n=>n>=5?"#B91C1C":n>=3?"#EA580C":n===2?"#D97706":n===1?"#2563EB":"#93C5FD";
function sgRings(s,deg){
  const perRing={1:12,2:14,3:16,4:18},depths=[1,2,3,4],rings=depths.map(d=>deg.list.filter(x=>x.depth===d).slice(0,perRing[d]));
  const W=1120,H=1120,cx=W/2,cy=H/2,R={1:130,2:245,3:360,4:475},pos=new Map([[s.id,[cx,cy]]]),ang=new Map();
  rings.forEach((ring,i)=>{const d=i+1;if(d>1)ring.sort((x,y)=>(ang.has(x.parent)?ang.get(x.parent):9)-(ang.has(y.parent)?ang.get(y.parent):9));
    const off=d===2&&ring.length?Math.PI/ring.length/2:0;
    ring.forEach((x,k)=>{const a=2*Math.PI*k/Math.max(ring.length,1)-Math.PI/2+off;ang.set(x.id,a+Math.PI/2);pos.set(x.id,[cx+R[d]*Math.cos(a),cy+R[d]*Math.sin(a),a]);});});
  let g=depths.map(d=>`<circle cx="${cx}" cy="${cy}" r="${R[d]}" fill="none" stroke="#E3E6EA" stroke-dasharray="3 5"/>`).join("");
  rings.flat().forEach(x=>{const from=pos.get(x.parent),to=pos.get(x.id);if(from&&to)g+=`<line x1="${from[0].toFixed(1)}" y1="${from[1].toFixed(1)}" x2="${to[0].toFixed(1)}" y2="${to[1].toFixed(1)}" stroke="${sgStrengthColor(x.edge.n)}" stroke-opacity=".9" stroke-width="${Math.min(6,1.5+x.edge.n).toFixed(1)}"/>`;});
  const fs={1:12.5,2:11.5,3:11,4:10.5},maxc={1:20,2:22,3:22,4:20};let dots="",labels="";
  rings.flat().forEach(x=>{const o=story(x.id),[px,py,a]=pos.get(x.id),c=Math.cos(a),sn=Math.sin(a),r=x.depth===1?7:5,st=nhStatus(o);
    const anchor=c>0.25?"start":c<-0.25?"end":"middle",lx=px+c*(r+6),ly=py+sn*(r+6)+(anchor==="middle"?(sn<0?-2:fs[x.depth]):fs[x.depth]*0.35);
    const shared=x.edge.people.map(p=>T(PEOPLE[p].name)).join(", ");
    const title=`${esc(T(o.title))} · ${psOrd(x.depth)} degree · ${x.edge.n} shared ${x.edge.n===1?"person":"people"} · ${x.depth===1?"shared: "+esc(shared):"via "+esc(x.via.map(v=>sgShort(story(v))).join(" → "))}`;
    dots+=`<a href="${storyLink(o)}"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${psDegColor(x.depth)}" stroke="${sgStrengthColor(x.edge.n)}" stroke-width="3"><title>${title}</title></circle></a>`;
    labels+=`<a href="${storyLink(o)}"><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" fill="${x.depth===1?"#1B1F2A":"#3B4252"}" font-size="${fs[x.depth]}" font-weight="${x.depth===1?600:400}" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"><title>${title}</title>${esc(clip(sgShort(o),maxc[x.depth]))}</text></a>`;});
  g+=dots+labels+`<circle cx="${cx}" cy="${cy}" r="12" fill="#1B1F2A"/><text x="${cx}" y="${cy+32}" text-anchor="middle" fill="#1B1F2A" font-size="14" font-weight="700" stroke="#fff" stroke-width="4" paint-order="stroke">${esc(clip(sgShort(s),34))}</text>`;
  const hidden=deg.list.filter(x=>x.depth<=4).length-rings.flat().length;
  return `<div class="chart-box" style="padding:6px"><svg viewBox="-150 0 ${W+300} ${H}" role="img" aria-label="Stories connected to ${esc(T(s.title))} by degree">${g}</svg></div>
    <div class="legend sg-degree-legend">${depths.map(d=>`<span><i style="background:${psDegColor(d)}"></i>${psOrd(d)} degree (${deg.list.filter(x=>x.depth===d).length})</span>`).join("")}</div>
    <div class="legend sg-strength-legend"><strong>Relationship strength</strong><span><i style="background:#B91C1C"></i>Very strong · 5+ shared people</span><span><i style="background:#EA580C"></i>Strong · 3–4</span><span><i style="background:#D97706"></i>Moderate · 2</span><span><i style="background:#2563EB"></i>Weak · 1</span></div>`;
}
function sgPanel(s,mode,depth){
  mode=mode||"people";depth=depth||"all";
  const all=sgDegrees(s.id,mode),maxD=Math.max(0,...all.list.map(x=>x.depth));
  const visible=depth==="all"?all.list:all.list.filter(x=>x.depth===Number(depth));
  const graphDeg={...all,list:all.list.filter(x=>x.depth<=4&&(depth==="all"||x.depth<=Number(depth)))};
  const byD=Array.from({length:maxD},(_,i)=>({d:i+1,n:all.list.filter(x=>x.depth===i+1).length}));
  const unreached=all.total-all.list.length,within2=all.list.filter(x=>x.depth<=2).length;
  const strongest=all.list.slice().sort((a,b)=>b.edge.n-a.edge.n||a.depth-b.depth)[0];
  const modes=[["people","Through people only"],["all","Also through institutions"]].map(([k,l])=>`<button type="button" class="chip" data-sgmode="${k}" aria-pressed="${k===mode}">${l}</button>`).join("");
  const depthModes=[["1","1st"],["2","2nd"],["3","3rd"],["4","4th"],["all","All"]].map(([k,l])=>`<button type="button" class="chip" data-sgdepth="${k}" aria-pressed="${k===depth}">${l}</button>`).join("");
  const desc={1:"Share at least one person with this story.",2:"Linked through one other story.",3:"Linked through two other stories.",4:"Linked through three other stories."};
  const item=x=>{const o=story(x.id),st=nhStatus(o),strength=sgStrengthColor(x.edge.n);
    return `<li><div class="psd-main"><a href="${storyLink(o)}">${esc(T(o.title))}</a><span class="nd"><span class="pr-dot" style="background:${st.c}"></span> ${esc(T(STATUS[o.status]||STATUS.ongoing))} · ${esc(placeOf(o))}</span></div><div class="psd-path"><span class="sg-strength-tag" style="--sg-strength:${strength}">${x.edge.n} shared ${x.edge.n===1?"person":"people"}</span> · ${x.depth===1?`<span>Shared: ${x.edge.people.slice(0,4).map(personLink).join(", ")}${x.edge.people.length>4?` and ${x.edge.people.length-4} more`:""}</span>`:`<span>via ${x.via.map(v=>`<a href="${storyLink(story(v))}">${esc(clip(sgShort(story(v)),40))}</a>`).join(' <span aria-hidden="true">→</span> ')}</span>`}</div></li>`;};
  const listRows=visible.slice().sort((a,b)=>a.depth-b.depth||b.edge.n-a.edge.n||T(story(a.id).title).localeCompare(T(story(b.id).title)));
  const lists=depth==="all"?Array.from({length:Math.min(maxD,4)},(_,i)=>i+1).map(d=>{const rows=listRows.filter(x=>x.depth===d);
    return `<section class="psd-level"><header><h4><i style="background:${psDegColor(d)}"></i>${psOrd(d)} degree <span>${rows.length}</span></h4><p class="nd">${desc[d]||`Linked through ${d-1} other stories.`}</p></header><ol class="psd-list">${rows.map(item).join("")}</ol></section>`;}).join("")+(maxD>4?`<p class="nd">There are also ${listRows.filter(x=>x.depth>4).length} connections beyond the 4th degree; select an individual degree to inspect them.</p>`:"")
    :`<section class="psd-level"><header><h4><i style="background:${psDegColor(Number(depth))}"></i>${psOrd(Number(depth))} degree <span>${listRows.length}</span></h4><p class="nd">${desc[Number(depth)]||`Linked through ${Number(depth)-1} other stories.`}</p></header><ol class="psd-list">${listRows.map(item).join("")}</ol></section>`;
  return stPanel("Connected stories by degree",`<p class="nd" style="margin:0 0 12px">Two stories are connected when the same person appears in both. Degree measures the shortest path through other stories; it does not establish that the underlying events are related. Line and outline colours show how many distinct people the two stories share.</p>
    <div class="chips" role="group" aria-label="Link through">${modes}</div>
    ${mode==="all"?'<p class="nd" style="margin:-6px 0 12px">Including courts and agencies can connect otherwise unrelated cases. Treat these as shared-entity links, not proof of coordination.</p>':""}
    <div class="chips sg-depth-filters" role="group" aria-label="Filter connection degree">${depthModes}</div>
    <div class="stat-grid small">
      ${stTile("observed","1st degree",byD[0]?byD[0].n:0,"share a person")}
      ${stTile("observed","2nd degree",byD[1]?byD[1].n:0,"through one story")}
      ${stTile("observed","3rd degree and beyond",byD.slice(2).reduce((t,x)=>t+x.n,0),maxD>2?`up to ${psOrd(maxD)} degree`:"none")}
      ${stTile("analytical","Reach within 2 degrees",all.total?`${Math.round(100*within2/all.total)}%`:"–",`${within2} of ${all.total} other stories`)}
      ${stTile("observed","Strongest link",strongest?stPlural(strongest.edge.n,"shared person","shared people"):"–",strongest?esc(clip(sgShort(story(strongest.id)),40)):"")}
    </div>
    <div class="psd-graph">${sgRings(s,graphDeg)}</div>
    <div>${stHbars(byD.slice(0,4).map(x=>({label:`${psOrd(x.d)} degree`,value:x.n,color:psDegColor(x.d)})).concat([{label:"Not connected",value:unreached,color:"#C9CED6"}]))}</div>
    <h4 class="mono-h">${depth==="all"?"Every connected story by degree":`${psOrd(Number(depth))}-degree connected stories`}</h4>${listRows.length?lists:'<div class="empty">No connected stories at this degree.</div>'}`, "observed","psd-panel");
}
function psLegalRows(legal){
  const rows=legal.map(x=>stRow(fmt(x.date)+' <span class="nd">'+esc(clip(T(x.s.title),50))+'</span>',esc(x.status)+(x.source?' <span class="nd"><a href="'+esc(x.source)+'" target="_blank" rel="noopener">Source</a></span>':""))).join("");
  return (rows||'<p class="nd">No dated legal status on record.</p>')+'<p class="nd" style="margin:10px 0 0">Accused is not guilty. Statuses appear only with a date and a source.</p>';
}
function personStatistics(id,win,mode,period){
  win=win||"all";mode=mode||"people";period=period||"all";
  const p=PEOPLE[id],t=today(),idx=psIndex(),recs=(idx.get(id)||[]).slice().sort((a,b)=>a.u.date.localeCompare(b.u.date));
  const entries=personEntries(id);
  const storiesMap=new Map();recs.forEach(r=>storiesMap.set(r.s.id,r.s));
  const stories=[...storiesMap.values()];
  const active=stories.filter(s=>daysBetween(D(lastDate(s)),t)<=90);
  const primary=recs.filter(r=>r.u.person===id).length,sides=entries.filter(e=>e.u.role).length;
  const mentioned=recs.length-primary;
  const quotes=recs.filter(r=>r.u.person===id&&r.u.quote).length;
  const legal=[];STORIES.forEach(s=>(s.personStatuses||[]).forEach(x=>{if(x.person===id&&x.status&&x.date)legal.push(Object.assign({s},x));}));
  legal.sort((a,b)=>b.date.localeCompare(a.date));
  const direct=psDegrees(id,"people").list.filter(x=>x.depth===1).length+psDegrees(id,"all").list.filter(x=>x.depth===1&&PS_INSTITUTION_KINDS.has(PEOPLE[x.id].kind)).length;
  /* window */
  const w=ST_WINDOWS[win],inW=r=>{const age=daysBetween(D(r.u.date),t);return age>=0&&(w==null||age<=w);};
  const wr=recs.filter(inW),wsrc=wr.flatMap(r=>r.u.sources||[]);
  const span=w||Math.max(1,recs.length?daysBetween(D(recs[0].u.date),t):1),perMonth=wr.length/Math.max(span/30.4,1/30.4);
  /* rank among all profiles (analytical) */
  const all=[...idx.entries()].map(([k,v])=>({k,n:v.length,s:psScore(v,"30d")}));
  const rank=[...all].sort((a,b)=>b.s-a.s).findIndex(x=>x.k===id)+1,sizeRank=[...all].sort((a,b)=>b.n-a.n).findIndex(x=>x.k===id)+1;
  /* sources */
  const src=recs.flatMap(r=>r.u.sources||[]),uniq=[...new Map(src.map(x=>[x.u||x.n,x])).values()];
  const pubMap=new Map();src.forEach(x=>{const pb=stPublisher(x);const e=pubMap.get(pb.key)||{p:pb,n:0};e.n++;pubMap.set(pb.key,e);});
  const pubs=[...pubMap.values()].sort((a,b)=>b.n-a.n);
  const conf=["high","medium","low","insufficient"].map(k=>({k,n:recs.filter(r=>stConfidence(r.u)===k).length}));
  const countBy=(arr,fn)=>{const m={};arr.forEach(x=>{const k=fn(x);m[k]=(m[k]||0)+1;});return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([label,value])=>({label:esc(label),value}));};
  const byStatus=countBy(stories,s=>T(STATUS[s.status]));
  const byPlace=countBy(stories,s=>placeOf(s));
  const byYear=countBy(recs,r=>r.u.date.slice(0,4)).sort((a,b)=>a.label.localeCompare(b.label));
  const roleRows=[{label:"Main person in the update",value:primary},{label:"Mentioned",value:mentioned},{label:"Side in a court hearing",value:sides},{label:"Statements quoted",value:quotes},{label:"Reactions",value:recs.filter(r=>r.u.person===id&&r.u.type==="reaction").length}];
  const reactions=publicReactionRecords(recs.map(r=>r.u),"all");
  const chips=[["7d","7 days"],["30d","30 days"],["1y","1 year"],["5y","5 years"],["all","All time"]].map(([k,v])=>`<button type="button" class="chip" data-pswin="${k}" aria-pressed="${k===win}">${v}</button>`).join("");
  const first=recs[0],last=recs[recs.length-1];
  const tl=recs.slice().reverse();
  const tlItem=r=>`<li><span class="t-date">${fmt(r.u.date)}</span><a href="${storyLink(r.s)}#${r.uid}">${esc(T(r.s.title))}</a> <span class="nd">${esc(T(TYPES[r.u.type]||{en:r.u.type}))}${r.u.person===id?" · main person":""}</span></li>`;
  return `<div class="dash ps2" id="person-statistics-dash">
    <nav class="ps-jump" aria-label="Statistics sections">${[["overview","Overview"],["activity","Activity"],["coverage","Where they appear"],["evidence","Evidence"],["connections","Connections"],["timeline","Timeline"]].map(([k,l])=>`<a href="#ps-${k}" data-ps-jump="${k}">${l}</a>`).join("")}</nav>
    <div class="stat-legend"><span class="skind skind-observed">Observed</span> counted from our records <span class="skind skind-analytical">Analytical</span> from our methodology · Counts cover 1value's stories only, not a complete public record. A mention does not imply wrongdoing, endorsement or responsibility.</div>
    <section class="ps-sec" id="ps-overview" aria-labelledby="ps-overview-h"><div class="ps-sec-h"><h3 id="ps-overview-h">Overview</h3><p>What the record adds beyond the numbers at the top of the page.</p></div>
    <div class="stat-grid ps-ov">
      ${stTile("observed","Legal records",legal.length,legal.length?esc(legal[0].status)+" (latest)":"None on record")}
      ${stTile("analytical","Activity score, 30 days",psScore(recs,"30d").toFixed(1),`Rank ${rank} of ${all.length} profiles`)}
      ${stTile("observed","Active stories",active.length,"with an update in the last 90 days")}
      ${stTile("observed","Main person in",primary,`${stPlural(recs.length,"update")} in all · ${mentioned} as a mention`)}
    </div>
    </section>
    <section class="ps-sec" id="ps-activity" aria-labelledby="ps-activity-h"><div class="ps-sec-h"><h3 id="ps-activity-h">Activity</h3><p>How often this person appears, and in what kind of update.</p></div>
    ${stPanel("Activity over time",`<div class="chips" role="group" aria-label="Time window">${chips}</div>
      <div class="stat-grid small">
        ${stTile("observed","Updates",wr.length,stPlural(wsrc.length,"source link"))}
        ${stTile("observed","Frequency",win==="7d"||win==="30d"?`${(perMonth/4.35).toFixed(1)}/wk`:`${perMonth.toFixed(1)}/mo`,"updates involving them")}
        ${stTile("observed","Stories",new Set(wr.map(r=>r.s.id)).size,"with an update in this period")}
        ${stTile("analytical","Activity score",psScore(recs,win).toFixed(1),"")}
      </div>
      <div class="act-split"><div class="chart-box">${stLineChart(wr.map(r=>r.u),win)}</div>${stHbars(Object.keys(TYPES).map(k=>({label:esc(T(TYPES[k])),value:wr.filter(r=>r.u.type===k).length,color:TYPES[k].c})))}</div>`)}
    <section class="spanel ps-record">${personAnalytics(entries,period)}</section>
    </section>
    <section class="ps-sec" id="ps-coverage" aria-labelledby="ps-coverage-h"><div class="ps-sec-h"><h3 id="ps-coverage-h">Where they appear</h3><p>Their role in updates, and the stories, places and years involved.</p></div>
      <div class="ps-masonry">
        ${stPanel("Role in updates",stHbars(roleRows),"observed")}
        ${stPanel("Record span",stRow("First appearance",first?`${fmt(first.u.date)} <span class="nd"><a href="${storyLink(first.s)}#${first.uid}">${esc(clip(T(first.s.title),60))}</a></span>`:ST_ND)+stRow("Latest appearance",last?`${fmt(last.u.date)} <span class="nd"><a href="${storyLink(last.s)}#${last.uid}">${esc(clip(T(last.s.title),60))}</a></span>`:ST_ND)+stRow("Years on record",byYear.length||ST_ND)+stRow("Profile type",esc(STORY_ROLE_LABELS[storyRole(p)]||"Other"))+stRow("Compared with all profiles",`${sizeRank} of ${all.length} by updates ${stKind("analytical")}`),"observed")}
        ${stPanel("Stories by status",byStatus.length?stHbars(byStatus):'<div class="empty">No stories yet.</div>',"observed")}
        ${stPanel("Stories by place",byPlace.length?stHbars(byPlace.slice(0,10)):'<div class="empty">No stories yet.</div>',"observed")}
        ${stPanel("Updates by year",byYear.length?stHbars(byYear):'<div class="empty">No updates yet.</div>',"observed")}
      </div>
    </section>
    <section class="ps-sec" id="ps-evidence" aria-labelledby="ps-evidence-h"><div class="ps-sec-h"><h3 id="ps-evidence-h">Evidence</h3><p>How well the updates about them are sourced, and any dated legal status.</p></div>
      <div class="ps-masonry">
        ${stPanel("Evidence quality",stRow("Updates involving them",recs.length)+stRow("Backed by 2 or more publishers",recs.filter(r=>new Set((r.u.sources||[]).map(x=>stPublisher(x).key)).size>=2).length)+stRow("Source links",`${src.length} <span class="nd">${uniq.length} distinct</span>`)+stRow("Primary sources",uniq.filter(x=>ST_PRIMARY.has(stSourceType(x))).length)+stRow("Independent publishers",pubs.length),"observed")}
        ${stPanel("Legal status",psLegalRows(legal),"observed")}
        ${stPanel("Evidence confidence",stHbars(conf.map(c=>({label:{high:"High",medium:"Medium",low:"Low",insufficient:"Insufficient evidence"}[c.k],value:c.n,color:{high:"#1F7A5A",medium:"#2B5C9E",low:"#B08900",insufficient:"#B3261E"}[c.k]})))+`<p class="nd" style="margin:10px 0 0">Counts updates, not sources. Same criteria as story statistics.</p>`,"analytical")}
        ${stPanel("Media coverage",pubs.length?stHbars(pubs.slice(0,8).map(e=>({label:e.p.m?`<a href="${href(mediaPath(e.p.m))}">${esc(e.p.label)}</a>`:esc(e.p.label),value:e.n}))):'<div class="empty">No sources recorded.</div>',"observed")}
      </div>
    </section>
    <section class="ps-sec" id="ps-connections" aria-labelledby="ps-connections-h"><div class="ps-sec-h"><h3 id="ps-connections-h">Connections</h3><p>People recorded in the same updates, by degree.</p></div>
    ${psNetworkPanel(id,mode)}
    </section>
    <section class="ps-sec" id="ps-timeline" aria-labelledby="ps-timeline-h"><div class="ps-sec-h"><h3 id="ps-timeline-h">Timeline</h3><p>Every dated update about them, newest first.</p></div>
      ${stPanel("Record timeline",tl.length?`<ol class="ps-tl">${tl.slice(0,10).map(tlItem).join("")}</ol>${tl.length>10?`<details class="psd-more"><summary>Show all ${tl.length}</summary><ol class="ps-tl">${tl.slice(10).map(tlItem).join("")}</ol></details>`:""}`:ST_ND,"observed")}
    </section>
  </div>`;
}

function personNetworkSummary(id){
  const deg=psDegrees(id,"people"),c=d=>deg.list.filter(x=>x.depth===d).length,beyond=deg.list.filter(x=>x.depth>3).length;
  return `<section class="person-network-summary"><div><h2>People network</h2><p class="muted">People who appear with this person in the same dated updates, and the people connected to them. Not evidence of a personal or political relationship.</p></div>
    <div class="pns-counts">${[1,2,3].map(d=>`<div><b style="color:${psDegColor(d)}">${c(d)}</b><span>${psOrd(d)} degree</span></div>`).join("")}<div><b>${beyond}</b><span>4th degree and beyond</span></div></div>
    <a class="pns-link" href="#statistics" data-tab="statistics">See every connection by degree <span aria-hidden="true">→</span></a></section>`;
}
/* ---------- A person's role in each story: colour-coded badges and filters ----------
   Legal roles come ONLY from personStatuses (sourced, dated, see src/legal-statuses.js).
   Other roles come from how the person appears in sourced updates. */
const PR_ROLES=[
  {k:"convicted",l:"Convicted",c:"#B3261E",bg:"#FBE9E7",legal:1,help:"Found guilty by a court"},
  {k:"charged",l:"Charged",c:"#B4500C",bg:"#FDEEE2",legal:1,help:"Charge sheet filed; not guilty unless convicted"},
  {k:"accused",l:"Accused",c:"#8A5A12",bg:"#FBF3E6",legal:1,help:"Named in an FIR or complaint; not guilty unless convicted"},
  {k:"acquitted",l:"Acquitted",c:"#1F7A5A",bg:"#E6F4EE",legal:1,help:"Cleared by a court"},
  {k:"discharged",l:"Discharged",c:"#1F7A5A",bg:"#E6F4EE",legal:1,help:"Released from the case by a court"},
  {k:"witness",l:"Witness",c:"#2B5C9E",bg:"#E8EFF9",legal:1,help:"Gave or is listed to give evidence"},
  {k:"complainant",l:"Complainant",c:"#0F6E7A",bg:"#E3F2F3",legal:1,help:"Filed the police complaint"},
  {k:"petitioner",l:"Petitioner",c:"#0F6E7A",bg:"#E3F2F3",legal:1,help:"Filed the court case or petition"},
  {k:"respondent",l:"Respondent",c:"#6B4E9E",bg:"#F0EAFA",legal:1,help:"The court case or petition is against them; not a criminal charge"},
  {k:"victim",l:"Victim",c:"#A23B72",bg:"#F8E8F1",legal:1,help:"Harmed in the events, per the record"},
  {k:"lawyer",l:"Lawyer in court",c:"#5B3FA8",bg:"#ECE7FA",help:"Appeared as a lawyer for one side in a hearing"},
  {k:"court",l:"Side in court",c:"#5B3FA8",bg:"#ECE7FA",help:"Named as a side in a court hearing"},
  {k:"commented",l:"Commented",c:"#0F6E7A",bg:"#E3F2F3",help:"Gave a statement or reaction"},
  {k:"acted",l:"Took action",c:"#1B1F2A",bg:"#E6E8EC",help:"Main person in an event, order or document"},
  {k:"mentioned",l:"Mentioned",c:"#5A6273",bg:"#EEF0F3",help:"Named in an update"}
];
const PR_BY=Object.fromEntries(PR_ROLES.map(r=>[r.k,r]));
function prLegal(s,id){return (s.personStatuses||[]).filter(x=>x.person===id&&x.status).sort((a,b)=>String(b.date).localeCompare(String(a.date)));}
/* A named side in an update: the side's own label decides the role */
function prSideRole(u,side,id){
  if(u.type!=="court")return "commented";
  const l=String(T(side.side)||"").toLowerCase();
  if(/\b(plaintiff|petitioner|applicant|appellant|complainant)\b/.test(l)&&!/^for the\b|appeared for/.test(l))return "petitioner";
  if(/\b(respondent|defendant)\b/.test(l)&&!/^for the\b/.test(l))return "respondent";
  if((PEOPLE[id]&&PEOPLE[id].kind==="lawyer")||/^for the\b|appeared for|advocate|counsel/.test(l))return "lawyer";
  return "court";
}
function personStoryRoles(id,g){
  const keys=new Set(),legal=prLegal(g.s,id),ctx=[];
  if(legal.length){const k=String(legal[0].status).toLowerCase();if(PR_BY[k])keys.add(k);}
  g.entries.forEach(e=>{const u=e.u;
    const side=(u.sides||[]).find(x=>x.person===id);
    if(side){const k=prSideRole(u,side,id);keys.add(k);if(k!=="commented")ctx.push({k,side:T(side.side),date:u.date,n:u.n,head:nhOneLine(u,140)});return;}
    if(u.person===id&&u.type==="reaction")keys.add("commented");
    else if(u.person===id&&PEOPLE[id]&&PEOPLE[id].kind==="lawyer"&&u.type==="court")keys.add("lawyer");
    else if(u.person===id)keys.add("acted");
    else keys.add("mentioned");});
  if(keys.size>1&&keys.has("mentioned"))keys.delete("mentioned");
  return {keys:PR_ROLES.map(r=>r.k).filter(k=>keys.has(k)),legal:legal[0]||null,ctx};
}
const prCtx=(r,s)=>(r.ctx||[]).filter((c,i,a)=>a.findIndex(x=>x.n===c.n)===i).map(c=>`<small class="pr-ctx">${esc(c.side)} · ${fmt(c.date)} · <a href="${storyLink(s)}#update-${c.n}">${esc(c.head)}</a></small>`).join("");
const prBadge=(k,extra)=>{const r=PR_BY[k];return `<span class="pr-badge" style="color:${r.c};background:${r.bg}" title="${esc(r.help)}">${r.legal?"<b>":""}${r.l}${r.legal?"</b>":""}${extra||""}</span>`;};
function renderPerson(id,period,tab,win,netMode,rgExpanded,rgSelected){
  const p = PEOPLE[id]; if (!p) return renderNotFound();
  tab = tab || "profile";
  const tabs = `<nav class="story-tabs" aria-label="Profile sections">${[["profile","Profile and stories"],["statistics","Statistics"]].map(([k,l]) => `<a href="#${k === "profile" ? "profile" : "statistics"}" role="tab" data-tab="${k}" aria-selected="${tab === k}">${l}</a>`).join("")}</nav>`;
  const entries = personEntries(id), groups=personStoryGroups(id);
  const recs=(psIndex().get(id)||[]).slice().sort((x,y)=>x.u.date.localeCompare(y.u.date));
  const indep=personIndependentActivities(id);
  const lastRec=recs[recs.length-1], lastInd=indep[0];
  const latest=lastInd&&(!lastRec||String(lastInd.date)>lastRec.u.date)?{date:lastInd.date,text:T(lastInd.text),link:""}:lastRec?{date:lastRec.u.date,text:nhOneLine(lastRec.u,230),link:storyLink(lastRec.s)+"#"+lastRec.uid,story:T(lastRec.s.title)}:null;
  const top=groups.slice().sort((x,y)=>y.entries.length-x.entries.length)[0];
  const deg=psDegrees(id,"people").list,d=k=>deg.filter(x=>x.depth===k).length;
  const kind=T(KINDS[p.kind]||{en:p.kind});
  const mla=renderMlaDisclosure(id,p);
  const q30=(icon,c,title,text,foot)=>`<div class="sp-30">${nhIcon(icon,c,28)}<b>${title}</b><span>${text}</span>${foot?`<small>${foot}</small>`:""}</div>`;
  const roleRows=groups.map(g=>({g,r:personStoryRoles(id,g)}));
  const roleCount={};roleRows.forEach(x=>x.r.keys.forEach(k=>{roleCount[k]=(roleCount[k]||0)+1;}));
  const storyRow=({g,r})=>{const st=nhStatus(g.s),lg=r.legal;
    return `<li class="pr-row" data-roles="${r.keys.join(" ")}"><div class="pr-row-in"><a class="pr-title" href="${storyLink(g.s)}">${esc(T(g.s.title))}</a>
      <div class="pr-badges">${r.keys.map(k=>prBadge(k)).join("")}</div>
      ${lg?`<p class="pr-legal">${esc(lg.status)} as of ${fmt(lg.date)}${lg.note?` · ${esc(lg.note)}`:""} · <a href="${esc(lg.source)}" target="_blank" rel="noopener">Source</a> · <a href="${storyLink(g.s)}#update-${lg.update}">Update</a></p>`:""}
      ${r.ctx&&r.ctx.length?`<p class="pr-ctxs">${prCtx(r,g.s)}</p>`:""}
      <p class="pr-meta"><span class="pr-dot" style="background:${st.c}"></span>${esc(T(STATUS[g.s.status]||STATUS.ongoing))} · ${stPlural(g.entries.length,"entry","entries")} · last ${fmtDM(g.latest.u.date)}</p></div></li>`;};
  const roleFilters=groups.length>1?`<div class="pr-filters" role="group" aria-label="Filter stories by role"><button type="button" class="nh-chip" data-role-filter="all" aria-pressed="true">All ${groups.length}</button>${PR_ROLES.filter(r=>roleCount[r.k]).map(r=>`<button type="button" class="nh-chip pr-chip" data-role-filter="${r.k}" aria-pressed="false" style="--rc:${r.c};--rb:${r.bg}"><i style="background:${r.c}"></i>${r.l} ${roleCount[r.k]}</button>`).join("")}</div>`:"";
  const legalAny=PR_ROLES.some(r=>r.legal&&roleCount[r.k]);
  const legalRows=roleRows.filter(x=>x.r.legal);
  const roleKey=`<details class="pr-key"><summary>What the colours mean</summary><ul>${PR_ROLES.filter(r=>roleCount[r.k]).map(r=>`<li>${prBadge(r.k)}<span>${esc(r.help)}</span></li>`).join("")}</ul><p>Legal roles (shown in capitals) appear only when one of the story's sourced updates states them, with the date and source.</p></details>`;
  const hero=`    <header class="pp-hero">
      <div class="pp-id">
        <div class="pp-id-top">${avatar(id, 88)}<div class="sp-where"><span class="sp-status" style="background:#ECE7FA;color:#5B3FA8">${esc(kind)}</span><span>Person ID ${p.num}</span></div></div>
        <h1>${esc(T(p.name))}</h1>
        ${T(p.detail) ? `<p class="pp-role">${esc(T(p.detail))}</p>` : ""}
        ${legalRows.length ? `<ul class="pp-legal">${legalRows.map(({g,r})=>`<li>${prBadge(r.keys.find(k=>PR_BY[k]&&PR_BY[k].legal)||r.keys[0])}<a href="${storyLink(g.s)}">${esc(clip(T(g.s.title),70))}</a><span>as of ${fmt(r.legal.date)}</span></li>`).join("")}</ul>${legalRows.some(({r})=>r.keys.some(k=>k==="accused"||k==="charged"||k==="respondent"))?`<p class="pp-legal-note">Accused or charged does not mean guilty.</p>`:""}` : ""}
        ${photoCredit(p.photo)}
        <dl class="pp-facts">
          <div><dt>Stories</dt><dd>${groups.length}</dd></div>
          <div><dt>Updates</dt><dd>${entries.length + indep.length}</dd></div>
          <div><dt>Last seen</dt><dd>${latest ? fmt(latest.date) : "–"}</dd></div>
          <div><dt>Connections</dt><dd>${d(1)}</dd></div>
        </dl>
      </div>
      ${renderPersonRecordTrendPanel(id,entries)}
    </header>`;
  if (tab === "statistics") return `<a href="${href("/people/")}" class="back">${U("backPeople")}</a>
    <article class="storyfull sp pp pp2">${hero}
    ${tabs}<section class="section story-stats" id="statistics" aria-labelledby="pstats-title"><h2 id="pstats-title">Statistics</h2>${personStatistics(id, win, netMode, period)}</section></article>`;
  return `<a href="${href("/people/")}" class="back">${U("backPeople")}</a>
    <article class="storyfull sp pp pp2">
    ${hero}
    ${p.kind === "lawyer" ? `<p class="note">${U("lawyerNote")}</p>` : ""}
    ${latest || top ? `<section class="sp-sec" aria-labelledby="pp-30"><h2 id="pp-30">In 30 seconds</h2><div class="sp-30s">
      ${latest ? q30("clock","#1F7A5A","Latest",esc(clip(latest.text,240)),latest.link ? `<a href="${latest.link}">${fmt(latest.date)} · ${esc(clip(latest.story,60))}</a>` : fmt(latest.date)) : ""}
      ${top ? q30("list","#5B3FA8","Most involved in",`<a href="${storyLink(top.s)}">${esc(T(top.s.title))}</a>`,stPlural(top.entries.length,"entry","entries")) : ""}
      ${q30("people","#2B5C9E","Connections",`${d(1)} people in the same updates, ${d(2)} through one person, ${d(3)} through two.`,`<a href="#statistics" data-tab="statistics">See everyone by degree</a>`)}
    </div></section>` : ""}
    ${tabs}
    ${mla || ""}
    ${p.serviceRecord ? `<section class="person-service-record"><h2>Service record</h2><dl><dt>Service</dt><dd>${esc(p.serviceRecord.service)}</dd>${p.serviceRecord.batch != null && p.serviceRecord.batch !== "" ? `<dt>Batch</dt><dd>${esc(String(p.serviceRecord.batch))}</dd>` : ""}<dt>Posting in source record</dt><dd>${esc(p.serviceRecord.posting)}</dd><dt>Posting date in source</dt><dd>${esc(p.serviceRecord.postingDate)}</dd><dt>Source</dt><dd><a href="${esc(p.serviceRecord.source)}" target="_blank" rel="noopener">${esc(p.serviceRecord.sourceLabel)}</a></dd><dt>Source reference date</dt><dd>${esc(p.serviceRecord.checked)}</dd></dl><p class="muted">Posting details are reproduced as published by the source and may have changed since that date.</p></section>` : "" }
    <section class="sp-sec" aria-labelledby="pp-stories"><div class="nh-head"><h2 id="pp-stories" class="sp-h3">${U("personStories")}</h2><span>${stPlural(groups.length,"story","stories")}</span></div>
      ${groups.length ? `${roleFilters}${roleKey}<ul class="pr-list">${roleRows.map(storyRow).join("")}</ul><p class="pr-none" hidden>No stories with this role.</p>${legalAny ? `<p class="sp-note">Accused or charged does not mean guilty. A person is guilty only if a court convicts them.</p>` : ""}` : `<p class="muted">${U("personNoStories")}</p>`}</section>
    ${renderPersonActivity(id,entries)}
    <section class="person-relationship-section"><div class="person-stories-heading"><div><h2>Relationship map</h2><p>Explore the stories, people and institutions recorded around this profile.</p></div></div>${(()=>{const g=personRelationshipGraph(id,rgExpanded,rgSelected),m=g.match(/<b>(\d+)<\/b> nodes/);if(!m||+m[1]>8)return g;
        /* small map: crop the drawing to its nodes so it is not a tall empty box */
        const vb=g.match(/viewBox="0 0 (\d+) (\d+)"/),rs=[...g.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(r=>r.slice(1).map(Number));
        if(!vb||!rs.length)return g;
        const W=+vb[1],y0=Math.min(...rs.map(r=>r[1]))-70,y1=Math.max(...rs.map(r=>r[1]+r[3]))+70,h=Math.max(260,y1-y0),top=Math.max(0,Math.min(y0,+vb[2]-h));
        return g.replace('class="rg-canvas"','class="rg-canvas rg-small"').replace(vb[0],'viewBox="0 '+Math.round(top)+' '+W+' '+Math.round(h)+'"');})()}</section>
    </article>`;
}

function renderComing(){
  const groups = [["tn","scopeTN"],["national","scopeIN"],["world","scopeWorld"]];
  const total = WATCHLIST.length;
  const filters = [["all","all"],["tn","scopeTN"],["national","scopeIN"],["world","scopeWorld"]];
  return `<h1 class="page-h1">${U("comingTitle")}</h1><p class="lead">${U("comingSub")}</p>
    <section class="coming-tools" aria-label="${U("comingFilterLabel")}">
      <form class="searchbox coming-search" role="search" onsubmit="return false">
        <input id="coming-q" type="search" name="q" placeholder="${U("comingSearchPlaceholder")}" aria-label="${U("comingSearchLabel")}" autocomplete="off">
      </form>
      <div class="filters coming-filters" role="group" aria-label="${U("comingFilterLabel")}">
        ${filters.map(([v,k]) => `<button type="button" data-coming-filter="${v}" aria-pressed="${v==="all"}">${U(k)}</button>`).join("")}
      </div>
      <p class="coming-count" id="coming-count" aria-live="polite">${U("comingShown").replace("{n}", total)}</p>
    </section>
    <p class="notice coming-empty" id="coming-empty" hidden>${U("comingNoMatch")}</p>
    ${groups.map(([sc,k]) => { const list = WATCHLIST.filter(w => w.scope === sc); return list.length ? `<section class="section coming-section" data-coming-group="${sc}"><h2>${U(k)} <span class="muted small">${list.length}</span></h2>
      <ol class="coming">${list.map(w => { const title=T(w.title), check=T(w.check); const search=`${title} ${check} ${w.n}`.toLocaleLowerCase(); return `<li class="coming-item" data-coming-scope="${sc}" data-coming-search="${esc(search)}"><span class="cnum">${w.n}</span><div><div class="ctitle">${esc(title)}</div><div class="small muted">${U("checking")}: ${esc(check)}</div></div></li>`; }).join("")}</ol></section>` : ""; }).join("")}`;
}
function searchIndex(){
  const items = [];
  const both = x => (x && typeof x === "object") ? [x.en, x.ta].filter(Boolean).join(" ") : (x || "");
  STORIES.forEach(s => {
    const ids = updateIds(s);
    items.push({kind:"story", s, text: [s.uid, both(s.title), both(s.summary), both(DISTRICTS[s.district]), both(s.place)].join(" ")});
    s.updates.forEach(u => items.push({kind:"update", s, u, uid: ids.get(u), text: [both(u.text), u.quote ? both(u.quote) : "", both(u.result), (u.sides||[]).map(x => both(x.text)).join(" "), u.person && PEOPLE[u.person] ? both(PEOPLE[u.person].name) : ""].join(" ")}));
  });
  Object.entries(PEOPLE).forEach(([id, p]) => items.push({kind:"person", id, text: [both(p.name), both(p.detail), p.num].join(" ")}));
  if (hasC()) COMPANIES.forEach(c => items.push({kind:"company", c, text: [both(c.name), both(c.about), both(c.products), both(c.hq), both(SECTORS[c.sector]), c.listed ? both(c.listed) : "", c.num].join(" ")}));
  if (hasMv()) MOVIES.forEach(m => items.push({kind:"movie", m, text: [both(m.title), both(m.director), both(m.cast), both(FILM_LANGS[m.lang]), m.num].join(" ")}));
  if (hasM()) MEDIA.forEach(m => items.push({kind:"mediao", m, text: [both(m.name), both(m.owner), both(MEDIA_KINDS[m.kind]), m.num].join(" ")}));
  (typeof WATCHLIST !== "undefined" ? WATCHLIST : []).forEach(w => items.push({kind:"soon", w, text: [both(w.title), both(w.check), w.n].join(" ")}));
  return items;
}
function renderSearchResults(q){
  q = (q || "").trim().toLowerCase();
  if (!q) return "";
  const words = q.split(/\s+/);
  const hits = searchIndex().filter(it => { const t = it.text.toLowerCase(); return words.every(w => t.includes(w)); });
  if (!hits.length) return `<p class="muted">${U("noResults")}</p>`;
  const sec = (title, arr, fn) => arr.length ? `<section class="section"><h2>${title} <span class="muted small">${arr.length}</span></h2><ul class="linklist">${arr.slice(0, 30).map(fn).join("")}</ul></section>` : "";
  const clip2 = t => t.length > 170 ? t.slice(0, 168).replace(/\s+\S*$/, "") + "…" : t;
  return `<p class="small muted">${hits.length} ${U("results")}</p>` +
    sec(U("stories"), hits.filter(h => h.kind === "story"), h => `<li><a href="${storyLink(h.s)}">${esc(T(h.s.title))}</a><span class="muted">${placeOf(h.s)}</span></li>`) +
    sec(U("people"), hits.filter(h => h.kind === "person"), h => `<li class="pwa">${avatar(h.id, 30)}<div><a href="${href(personPath(h.id))}">${esc(T(PEOPLE[h.id].name))}</a><span class="muted">${esc(T(PEOPLE[h.id].detail))}</span></div></li>`) +
    sec(U("companies"), hits.filter(h => h.kind === "company"), h => `<li><a href="${href(companyPath(h.c))}">${esc(T(h.c.name))}</a><span class="muted">${esc(T(SECTORS[h.c.sector]||{en:""}))} · ${esc(T(h.c.hq||{en:""}))}</span></li>`) +
    sec(U("media"), hits.filter(h => h.kind === "mediao"), h => `<li><a href="${href(mediaPath(h.m))}">${esc(T(h.m.name))}</a><span class="muted">${esc(T(MEDIA_KINDS[h.m.kind]))}</span></li>`) +
    sec(U("movies"), hits.filter(h => h.kind === "movie"), h => `<li><a href="${href(moviePath(h.m))}">${esc(T(h.m.title))}</a><span class="muted">${esc(T(FILM_LANGS[h.m.lang]||{en:""}))} · ${fmt(h.m.released)}</span></li>`) +
    sec(U("inUpdates"), hits.filter(h => h.kind === "update"), h => `<li><a href="${storyLink(h.s)}#${h.uid}">${fmt(h.u.date)}: ${esc(T(h.s.title))}</a><span class="muted">${esc(clip2(T(h.u.text) || (h.u.quote ? T(h.u.quote) : "")))}</span></li>`) +
    sec(U("soonHead"), hits.filter(h => h.kind === "soon"), h => `<li><span>${h.w.n}. ${esc(T(h.w.title))}</span><span class="muted">${U("checking")}: ${esc(T(h.w.check))}</span></li>`);
}
function renderSearch(q){
  return `<h1 class="page-h1">${U("searchTitle")}</h1><p class="lead">${U("searchHint")}</p>
    <form class="searchbox" role="search" onsubmit="return false"><input id="q" type="search" name="q" value="${esc(q || "")}" placeholder="${U("searchPlaceholder")}" aria-label="${U("search")}" autocomplete="off"></form>
    <div id="results">${renderSearchResults(q)}</div>`;
}


/* Court Watch: distinguish listings from actual hearings and signed outcomes. */
function renderCourtWatch(){
  const items = (typeof COURT_WATCH !== "undefined" ? COURT_WATCH : []).slice().sort((a,b)=>b.date.localeCompare(a.date)||a.court.localeCompare(b.court));
  const ST = {
    "listed":           ["Listed",            "Outcome not yet confirmed", "cw-st-listed"],
    "hearing-reported": ["Hearing reported",  "Order not yet seen",        "cw-st-heard"],
    "interim-order":    ["Interim order",     "Reported, signed order pending", "cw-st-order"],
    "order-reported":   ["Order reported",    "Signed order not independently verified", "cw-st-order"],
    "bail-granted-reported": ["Bail granted", "Signed order not independently verified", "cw-st-order"],
    "order":            ["Order located",     "Signed-order copy linked", "cw-st-order"],
    "withdrawn":        ["Withdrawn",         "No ruling on merits",       "cw-st-closed"]
  };
  const st = x => ST[x.status] || [x.status, "", "cw-st-listed"];
  const courtCls = c => /supreme/i.test(c) ? "cw-sc" : /madras|madurai/i.test(c) ? "cw-hc" : "cw-oc";
  const ico = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11l3 3 8-8M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9"/></svg>',
    src: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7M10 14L21 3M19 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h5"/></svg>',
    scale: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 006 0L5 7zm14 0l-3 7a4 4 0 006 0l-3-7z"/></svg>'
  };
  const row = x => {
    const linked = x.storyUid && STORIES.find(s=>s.uid===x.storyUid);
    const [lab, sub, cls] = st(x);
    return `<article class="cw-card ${courtCls(x.court)}" data-court-kind="${esc(x.kind)}" data-court-text="${esc([x.court,x.title,x.subject,x.what].join(" ").toLowerCase())}">
      <div class="cw-top"><div class="cw-status ${cls}"><b>${esc(lab)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</div><span class="cw-date">${fmt(x.date)}</span></div>
      <h3 class="cw-title">${esc(x.title)}</h3>
      <p class="cw-subject">${esc(x.subject)}</p>
      <details class="cw-more" open><summary>What we know and what's left to check</summary>
        <p class="cw-what">${esc(x.what)}</p>
        <div class="cw-next">${ico.check}<div><b>Still to check</b>${esc(x.next)}</div></div></details>
      <div class="cw-foot"><div class="cw-srcs">${(x.sources||[]).map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener">${ico.src}${esc(s.n)}</a>`).join("")}</div>
        ${linked ? `<a class="cw-follow" href="${href(storyPath(linked))}">Follow the story →</a>` : ""}</div>
    </article>`;
  };
  const byCourt = list => { const g = {}; list.forEach(x => (g[x.court] = g[x.court] || []).push(x));
    return Object.entries(g).sort((a,b) => (/supreme/i.test(b[0]) - /supreme/i.test(a[0])) || a[0].localeCompare(b[0]))
      .map(([c, xs]) => `<div class="cw-group"><h3 class="cw-gh ${courtCls(c)}">${ico.scale}${esc(c)}<span>${xs.length}</span></h3><div class="cw-list">${xs.map(row).join("")}</div></div>`).join(""); };
  const hearings=items.filter(x=>x.kind==="hearing"), orders=items.filter(x=>x.kind==="order");
  const hDay = hearings.length ? hearings[0].date : "";
  const dayLong = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", {weekday:"long", day:"numeric", month:"long", year:"numeric", timeZone:"UTC"});
  return `<header class="cw-hero">
      <p class="cw-eyebrow">${ico.scale}Court records · Tamil Nadu first</p>
      <h1 class="page-h1">Court Watch</h1>
      <p class="lead">Hearings, orders and pending cases that matter for public accountability. We keep what was <em>listed</em> apart from what a court actually <em>heard</em> and <em>decided</em>.</p>
      <div class="cw-stats">
        <div><b>${hearings.length}</b><span>Listed${hDay ? " · " + fmt(hDay) : ""}</span></div>
        <div><b>${orders.length}</b><span>Recent orders</span></div>
        <div><b>${items.filter(x=>x.storyUid).length}</b><span>Linked to our stories</span></div>
      </div>
      <details class="cw-rule"><summary><b>How to read this page</b> A listing is not a hearing, a news report is not an order, and nothing here is a finding of guilt.</summary>
        <ol class="cw-steps"><li><b>Listed</b>Found in the court's cause list, with case number, bench and item number.</li><li><b>Heard</b>Confirmed from the display board or order sheet that the court took it up.</li><li><b>Ordered</b>The signed order or judgment is read before we record any direction or next date.</li><li><b>Linked</b>Joined to an existing 1value story when it is the same dispute.</li></ol></details>
    </header>
    <div class="cw-controls">
      <div class="cw-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="cw-filter" type="search" placeholder="Search a person, case, court or subject" aria-label="Search cases"></div>
      <div class="cw-buttons" role="group" aria-label="Show"><button type="button" class="is-active" aria-pressed="true" data-cw-filter="all">All</button><button type="button" aria-pressed="false" data-cw-filter="hearing">Listed</button><button type="button" aria-pressed="false" data-cw-filter="order">Orders</button></div>
      <span id="cw-count" class="cw-count">${items.length} matters shown</span>
    </div>
    <section class="cw-section" data-cw-sec><h2>Listed for hearing${hDay ? ` <span>${dayLong(hDay)}</span>` : ""}</h2><p class="muted small">From published cause-list reports. Case numbers and order sheets are still being checked.</p>${byCourt(hearings)}</section>
    <section class="cw-section" data-cw-sec><h2>Recent orders and developments</h2><p class="muted small">Reported developments. The signed order is the final word.</p>${byCourt(orders)}</section>
    <p class="cw-empty muted" hidden>No matters match. Try another name or clear the search.</p>`;
}

function renderAbout(){
  return `<h1 class="page-h1">${U("rules")}</h1><p class="lead">${U("rulesSub")}</p>
    <ol class="rules">${RULES.map(r => `<li>${esc(T(r))}</li>`).join("")}</ol>`;
}

function renderNotFound(){
  return `<h1 class="page-h1">404</h1><p class="lead">${U("notFound")}</p><p><a href="${href("/")}">${U("backStories")}</a></p>`;
}

/* Header, banner and footer (same on every page, per language) */
/* =====================================================
   COMPANIES AND MEDIA
   ===================================================== */
Object.assign(UI, {
  companies:{en:"Companies",ta:"நிறுவனங்கள்"},
  media:{en:"Media Networks",ta:"ஊடகங்கள்"}, mediaNav:{en:"Media Networks",ta:"ஊடகங்கள்"},
  companiesSub:{en:"Companies from Tamil Nadu, India and the world: what they make, how big they are, and the court cases and probes they face. Every figure links to its source.",ta:"தமிழ்நாடு, இந்தியா, உலக நிறுவனங்கள்: அவை என்ன செய்கின்றன, எவ்வளவு பெரியவை, அவை எதிர்கொள்ளும் வழக்குகள், விசாரணைகள். ஒவ்வொரு எண்ணும் அதன் மூலத்துடன் இணைக்கப்பட்டுள்ளது."},
  mediaSub:{en:"Newspapers, TV news channels, news websites and YouTube channels: who owns them, their court cases, and every time 1value cites them.",ta:"நாளிதழ்கள், தொலைக்காட்சிச் செய்தி அலைவரிசைகள், செய்தி இணையதளங்கள், யூடியூப் அலைவரிசைகள்: அவற்றின் உரிமையாளர்கள், வழக்குகள், 1value அவற்றை மேற்கோள் காட்டிய ஒவ்வொரு முறையும்."},
  filterPh:{en:"Filter by name, city or sector",ta:"பெயர், நகரம் அல்லது துறை மூலம் வடிகட்டவும்"},
  product:{en:"Product",ta:"தயாரிப்பு"}, service:{en:"Service",ta:"சேவை"}, allTypes:{en:"Products and services",ta:"தயாரிப்பு, சேவை"},
  allSectors:{en:"All sectors",ta:"அனைத்துத் துறைகள்"}, allLangs:{en:"All languages",ta:"அனைத்து மொழிகள்"},
  colName:{en:"Company",ta:"நிறுவனம்"}, colSector:{en:"Sector",ta:"துறை"}, colHq:{en:"Based in",ta:"தலைமையகம்"},
  colRevenue:{en:"Revenue",ta:"வருவாய்"}, colProfit:{en:"Profit or loss",ta:"லாபம் / நஷ்டம்"}, colEmp:{en:"Employees",ta:"ஊழியர்கள்"},
  colYear:{en:"Year",ta:"ஆண்டு"}, colBasis:{en:"Basis",ta:"அடிப்படை"}, colStatus:{en:"Status",ta:"நிலை"},
  founded:{en:"Founded",ta:"நிறுவப்பட்டது"}, listedL:{en:"Shares",ta:"பங்குகள்"}, groupL:{en:"Group",ta:"குழுமம்"}, typeL:{en:"Type",ta:"வகை"},
  website:{en:"Website",ta:"இணையதளம்"}, ownerL:{en:"Owner",ta:"உரிமையாளர்"}, langL:{en:"Language",ta:"மொழி"}, kindL:{en:"Kind",ta:"வகை"},
  st_active:{en:"Active",ta:"இயங்குகிறது"}, st_closed:{en:"Closed",ta:"மூடப்பட்டது"}, st_merged:{en:"Merged",ta:"இணைக்கப்பட்டது"}, st_insolvency:{en:"In insolvency",ta:"திவால் நடவடிக்கையில்"}, st_check:{en:"Being checked",ta:"சரிபார்க்கப்படுகிறது"},
  figures:{en:"Money and people",ta:"நிதி, ஊழியர்கள்"}, crore:{en:"crore",ta:"கோடி"}, lakhCrore:{en:"lakh crore",ta:"லட்சம் கோடி"},
  noFigures:{en:"No figures yet. We add them only from annual reports, stock exchange filings or company filings, with a link.",ta:"இன்னும் எண்கள் இல்லை. ஆண்டறிக்கைகள், பங்குச் சந்தைத் தாக்கல்கள், நிறுவனத் தாக்கல்களிலிருந்து மட்டுமே இணைப்புடன் சேர்க்கிறோம்."},
  casesH:{en:"Court cases, probes and penalties",ta:"வழக்குகள், விசாரணைகள், அபராதங்கள்"},
  noCases:{en:"None recorded by 1value yet. This does not mean there are none.",ta:"1value இதுவரை எதையும் பதிவு செய்யவில்லை. அப்படி எதுவும் இல்லை என்று பொருளல்ல."},
  storiesH:{en:"In our stories",ta:"எங்கள் செய்திகளில்"},
  notChecked:{en:"Profile not yet checked against sources",ta:"சுயவிவரம் இன்னும் மூலங்களுடன் சரிபார்க்கப்படவில்லை"},
  checkedOn:{en:"Profile checked on",ta:"சுயவிவரம் சரிபார்த்த நாள்"},
  recordH:{en:"Their record on our stories",ta:"எங்கள் செய்திகளில் அவர்களின் பங்கு"},
  recordSub:{en:"Every 1value update that cites this outlet as a source.",ta:"இந்த ஊடகத்தை மூலமாகக் குறிப்பிடும் ஒவ்வொரு 1value புதுப்பிப்பும்."},
  noRecord:{en:"Not cited in our stories yet.",ta:"எங்கள் செய்திகளில் இன்னும் மேற்கோள் காட்டப்படவில்லை."},
  citedIn:{en:"cited {n} times",ta:"{n} முறை மேற்கோள்"}, citedOne:{en:"cited once",ta:"ஒரு முறை மேற்கோள்"},
  latestH:{en:"Their latest stories",ta:"அவர்களின் சமீபத்திய செய்திகள்"},
  mLatestSub:{en:"See what they are reporting now on their own site.",ta:"அவர்கள் தற்போது வெளியிடுவதை அவர்களின் தளத்திலேயே பாருங்கள்."},
  open:{en:"Open",ta:"திற"}, backCompanies:{en:"All companies",ta:"அனைத்து நிறுவனங்கள்"}, backMedia:{en:"All media",ta:"அனைத்து ஊடகங்கள்"},
  companyId:{en:"Company ID",ta:"நிறுவன எண்"}, mediaId:{en:"Media ID",ta:"ஊடக எண்"},
  caseOpen:{en:"Open",ta:"நிலுவையில்"}, caseClosed:{en:"Closed",ta:"முடிந்தது"},
  shown:{en:"{n} shown",ta:"{n} காட்டப்படுகின்றன"}
});
const hasC = () => typeof COMPANIES !== "undefined";
const hasM = () => typeof MEDIA !== "undefined";
const companyPath = c => `/company/${c.num}/${c.slug}/`;
const mediaPath = m => `/media/${m.num}/${m.slug}/`;
const companyByNum = n => hasC() ? COMPANIES.find(c => String(c.num) === String(n)) : null;
const mediaByNum = n => hasM() ? MEDIA.find(m => String(m.num) === String(n)) : null;
const scopeName = sc => U(sc === "tn" ? "scopeTN" : sc === "world" ? "scopeWorld" : "scopeIN");
function money(v){
  if (v === undefined || v === null || v === "") return "";
  const neg = v < 0, a = Math.abs(v);
  const s = a >= 100000 ? `₹${(a/100000).toLocaleString(loc(), {maximumFractionDigits:2})} ${U("lakhCrore")}`
                        : `₹${a.toLocaleString("en-IN", {maximumFractionDigits:2})} ${U("crore")}`;
  return neg ? `−${s}` : s;
}
const num = v => (v === undefined || v === null) ? "" : Number(v).toLocaleString("en-IN");
const latestFig = c => (c.figures || []).slice().sort((a,b) => b.fy.localeCompare(a.fy))[0];
const srcList = arr => (arr || []).map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>`).join(", ");
const checkTag = x => x.checked ? `<span class="pill ok">${U("checkedOn")} ${fmt(x.checked)}</span>` : `<span class="pill">${U("notChecked")}</span>`;
function caseList(cases){
  if (!cases || !cases.length) return `<p class="muted">${U("noCases")}</p>`;
  return `<ul class="linklist">${cases.slice().sort((a,b) => b.date.localeCompare(a.date)).map(x => `<li><strong>${fmt(x.date)}</strong> <span class="pill ${x.status==="closed"?"ok":""}">${U(x.status==="closed"?"caseClosed":"caseOpen")}</span><div>${esc(T(x.text))}</div><span class="muted">${U("source")}: ${srcList(x.sources)}</span></li>`).join("")}</ul>`;
}

function companyRow(c){
  const f = latestFig(c);
  const text = [T(c.name), c.name.en, c.name.ta, T(c.products||{}), T(c.hq||{}), T(SECTORS[c.sector]||{}), c.listed ? c.listed.en : ""].join(" ").toLowerCase();
  return `<tr data-scope="${c.scope}" data-type="${c.type}" data-sector="${c.sector}" data-text="${esc(text)}">
    <td><a href="${href(companyPath(c))}" class="cname">${esc(T(c.name))}</a><span class="muted small block">${esc(T(SECTORS[c.sector]||{en:""}))} · ${U(c.type)}</span>${c.products ? `<span class="small block prod">${esc(T(c.products))}</span>` : ""}</td>
    <td>${esc(T(c.hq||{en:""}))}</td>
    <td class="r">${f && f.revenue !== undefined ? money(f.revenue) : "<span class='muted'>–</span>"}</td>
    <td class="r">${f && f.profit !== undefined ? money(f.profit) : "<span class='muted'>–</span>"}</td>
    <td class="r">${f && f.employees ? num(f.employees) : "<span class='muted'>–</span>"}</td>
    <td>${f ? esc(f.fy) : ""}</td>
    <td><span class="st st-${c.status}">${U("st_" + c.status)}</span></td></tr>`;
}
function renderCompanies(){
  if (!hasC()) return renderNotFound();
  const sectors = [...new Set(COMPANIES.map(c => c.sector))];
  return `<h1 class="page-h1">${U("companies")}</h1><p class="lead">${U("companiesSub")}</p>
    <div class="controls cm">
      <div class="seg" role="group">${[["all","all"],["tn","scopeTN"],["national","scopeIN"],["world","scopeWorld"]].map(([v,k],i) => `<button type="button" data-cscope="${v}" aria-pressed="${i===0}">${U(k)}</button>`).join("")}</div>
      <select id="ctype" aria-label="${U("typeL")}"><option value="all">${U("allTypes")}</option><option value="product">${U("product")}</option><option value="service">${U("service")}</option></select>
      <select id="csector" aria-label="${U("colSector")}"><option value="all">${U("allSectors")}</option>${sectors.map(s => `<option value="${s}">${esc(T(SECTORS[s]||{en:s}))}</option>`).join("")}</select>
      <input id="cq" type="search" placeholder="${U("filterPh")}" aria-label="${U("filterPh")}">
      <span class="spacer"></span><span class="small muted" id="ccount">${U("shown", COMPANIES.length)}</span>
    </div>
    <div class="tablewrap"><table class="ctable"><thead><tr><th>${U("colName")}</th><th>${U("colHq")}</th><th class="r">${U("colRevenue")}</th><th class="r">${U("colProfit")}</th><th class="r">${U("colEmp")}</th><th>${U("colYear")}</th><th>${U("colStatus")}</th></tr></thead>
    <tbody>${COMPANIES.slice().sort((a,b) => (latestFig(b)?.revenue||0) - (latestFig(a)?.revenue||0) || T(a.name).localeCompare(T(b.name))).map(companyRow).join("")}</tbody></table></div>`;
}
function renderCompany(n){
  const c = companyByNum(n); if (!c) return renderNotFound();
  const figs = (c.figures || []).slice().sort((a,b) => b.fy.localeCompare(a.fy));
  const linked = (c.stories || []).map(id => story(id)).filter(Boolean);
  return `<a href="${href("/companies/")}" class="back">${U("backCompanies")}</a>
    <div class="phead2"><div><h1 class="page-h1">${esc(T(c.name))}</h1>${c.about ? `<p class="lead">${esc(T(c.about))}</p>` : ""}
      <p class="small muted">${U("companyId")}: ${c.num} · ${checkTag(c)}</p></div></div>
    <div class="layout">
      <div>
        ${c.products ? `<h2>${U("productsL")}</h2><p class="prodbig">${esc(T(c.products))}</p>` : ""}
        <h2 ${c.products ? 'class="section"' : ""}>${U("figures")}</h2>
        ${figs.length ? `<div class="tablewrap"><table><thead><tr><th>${U("colYear")}</th><th class="r">${U("colRevenue")}</th><th class="r">${U("colProfit")}</th><th class="r">${U("colEmp")}</th><th>${U("colBasis")}</th><th>${U("source")}</th></tr></thead><tbody>
          ${figs.map(f => `<tr><td><strong>${esc(f.fy)}</strong></td><td class="r">${money(f.revenue)}</td><td class="r ${f.profit<0?"neg":""}">${money(f.profit)}</td><td class="r">${num(f.employees)}</td><td class="small">${esc(T(f.basis||{en:""}))}</td><td class="small">${srcList(f.sources)}</td></tr>`).join("")}
          </tbody></table></div>` : `<p class="muted">${U("noFigures")}</p>`}
        <section class="section"><h2>${U("casesH")}</h2>${caseList(c.cases)}</section>
        ${linked.length ? `<section class="section"><h2>${U("storiesH")}</h2><ul class="linklist">${linked.map(s => `<li><a href="${storyLink(s)}">${esc(T(s.title))}</a><span class="muted">${s.uid} · ${placeOf(s)}</span></li>`).join("")}</ul></section>` : ""}
      </div>
      <aside class="panel"><dl style="margin-top:0;border-top:0;padding-top:0">
        <dt>${U("typeL")}</dt><dd>${U(c.type)}</dd>
        <dt>${U("colSector")}</dt><dd>${esc(T(SECTORS[c.sector]||{en:c.sector}))}</dd>
        <dt>${U("colHq")}</dt><dd>${esc(T(c.hq||{en:""}))}</dd>
        ${c.founded ? `<dt>${U("founded")}</dt><dd>${c.founded}</dd>` : ""}
        <dt>${U("colStatus")}</dt><dd><span class="st st-${c.status}">${U("st_" + c.status)}</span></dd>
        ${c.listed ? `<dt>${U("listedL")}</dt><dd>${esc(T(c.listed))}</dd>` : ""}
        ${c.group ? `<dt>${U("groupL")}</dt><dd>${esc(T(c.group))}</dd>` : ""}
        ${c.site ? `<dt>${U("website")}</dt><dd><a href="${esc(c.site)}" target="_blank" rel="noopener">${esc(c.site.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a></dd>` : ""}
      </dl></aside>
    </div>`;
}

function mediaCitations(m){
  const names = (m.match || []).map(x => x.toLowerCase());
  const out = [];
  if (!names.length) return out;
  STORIES.forEach(s => { const ids = updateIds(s); s.updates.forEach(u => {
    if ((u.sources || []).some(x => { const n = String(x.n || "").toLowerCase(); return names.some(k => n === k || n.startsWith(k + " ") || n.startsWith(k + "(")); }))
      out.push({s, u, uid: ids.get(u)});
  }); });
  return out.sort((a,b) => b.u.date.localeCompare(a.u.date));
}
function renderMediaList(){
  if (!hasM()) return renderNotFound();
  const langs = [...new Set(MEDIA.flatMap(m => m.langs || []))];
  return `<h1 class="page-h1">${U("media")}</h1><p class="lead">${U("mediaSub")}</p>
    <div class="controls cm">
      <div class="seg" role="group"><button type="button" data-mkind="all" aria-pressed="true">${U("all")}</button>${Object.keys(MEDIA_KINDS).map(k => `<button type="button" data-mkind="${k}" aria-pressed="false">${esc(T(MEDIA_KINDS[k]))}</button>`).join("")}</div>
      <select id="mlang" aria-label="${U("langL")}"><option value="all">${U("allLangs")}</option>${langs.map(l => `<option value="${l}">${esc(T(LANGS[l]||{en:l}))}</option>`).join("")}</select>
      <input id="mq" type="search" placeholder="${U("filterPh")}" aria-label="${U("filterPh")}">
    </div>
    ${Object.keys(MEDIA_KINDS).map(k => { const list = MEDIA.filter(m => m.kind === k); return list.length ? `<section class="section mgroup" data-group="${k}"><h2>${esc(T(MEDIA_KINDS[k]))} <span class="muted small">${list.length}</span></h2>
      <ul class="mgrid">${list.map(m => { const n = mediaCitations(m).length; return `<li class="mcard" data-kind="${m.kind}" data-langs="${(m.langs||[]).join(" ")}" data-text="${esc([m.name.en, m.name.ta, T(m.owner||{}), T(m.hq||{})].join(" ").toLowerCase())}">
        <a href="${href(mediaPath(m))}" class="cname">${esc(T(m.name))}</a>${m.about ? `<span class="small">${esc(T(m.about))}</span>` : ""}
        <span class="small muted block">${(m.langs||[]).map(l => esc(T(LANGS[l]||{en:l}))).join(", ")}${m.hq ? ` · ${esc(T(m.hq))}` : ""}</span>
        ${m.owner ? `<span class="small block">${U("ownerL")}: ${esc(T(m.owner))}</span>` : ""}
        ${n ? `<span class="pill ok">${n === 1 ? U("citedOne") : U("citedIn", n)}</span>` : ""}</li>`; }).join("")}</ul></section>` : ""; }).join("")}`;
}
function renderMedia(n){
  const m = mediaByNum(n); if (!m) return renderNotFound();
  const cites = mediaCitations(m);
  if (m.kind === "youtube") {
    const source = m.site ? '<a class="btnlink" href="' + esc(m.site) + '" target="_blank" rel="noopener">Open original YouTube channel ↗</a>' : "";
    const archive = (typeof MEDIA_ARCHIVE !== "undefined" && MEDIA_ARCHIVE[m.num]) || null;
    const videos = archive ? archive.videos.slice().sort((a,b) => b.date.localeCompare(a.date)) : [];
    const ranked = videos.filter(v => Number.isFinite(v.vph)).slice().sort((a,b) => b.vph-a.vph).slice(0,3);
    const linkedStories = [...new Set(videos.flatMap(v => (v.segments||[]).map(x => x.storyId).filter(Boolean)))]
      .map(id => STORIES.find(s => s.id === id)).filter(Boolean);
    const segmentCount = videos.reduce((n,v) => n + (v.segments||[]).length, 0);
    const partialTranscriptCount = videos.filter(v => v.transcript === "partial").length;
    const tc = sec => Math.floor(sec/60) + ":" + String(sec%60).padStart(2,"0");
    const videoCards = videos.map(v => {
      const yt = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
      const segments = (v.segments||[]).map(seg => {
        const linked = seg.storyId ? STORIES.find(s => s.id === seg.storyId) : null;
        return '<li><a href="' + yt + '&t=' + seg.start + 's" target="_blank" rel="noopener">' + tc(seg.start) + '–' + tc(seg.end) + ' · ' + esc(seg.title) + '</a>' +
          (linked ? '<span class="block"><a href="' + storyLink(linked) + '">' + esc(T(linked.title)) + ' ↗</a></span>' : '') +
          '<span class="small muted block">' + esc(seg.note||"") + '</span></li>';
      }).join("");
      return '<article class="ma-video"><a class="ma-thumb" href="' + yt + '" target="_blank" rel="noopener"><img src="' + esc(v.thumbnail) + '" alt="" loading="lazy"><span class="ma-duration">' + esc(v.duration) + '</span></a>' +
        '<div class="ma-video-body"><p class="small muted">' + fmt(v.date) + ' · ' + num(v.views) + ' views</p><h3><a href="' + yt + '" target="_blank" rel="noopener">' + esc(v.title) + '</a></h3>' +
        '<p class="small muted">' + num(v.likes) + ' likes · ' + num(v.comments) + ' comments</p>' +
        (segments ? '<div class="ma-segments"><strong>Topics identified from transcript</strong><ul>' + segments + '</ul></div>' :
          '<p class="small muted ma-transcript">' + (v.transcript === "reviewed" ? "Transcript reviewed" : v.transcript === "partial" ? "Tamil transcript retrieved · partial extract; claim review pending" : "Transcript not yet indexed") + '</p>') +
        '</div></article>';
    }).join("");
    const trending = ranked.length ? '<ol class="ma-trending">' + ranked.map(v => '<li><a href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener">' + esc(v.title) + '</a><span class="small muted block">' + num(Math.round(v.vph)) + ' views/hour at snapshot</span></li>').join("") + '</ol><p class="small muted">Point-in-time views-per-hour snapshot; not a measure of editorial importance.</p>' : '<p class="muted">No trend data available.</p>';
    const stories = linkedStories.length ? '<ul class="linklist">' + linkedStories.map(s => '<li><a href="' + storyLink(s) + '">' + esc(T(s.title)) + '</a><span class="muted">' + s.uid + '</span></li>').join("") + '</ul>' : '<p class="muted">No video segments have been linked to 1value stories yet.</p>';
    return '<a href="' + href("/media/") + '" class="back">' + U("backMedia") + '</a>' +
      '<section class="media-profile-head"><div><p class="home-kicker">Media network profile</p><h1 class="page-h1">' + esc(T(m.name)) + '</h1>' +
      (m.about ? '<p class="lead">' + esc(T(m.about)) + '</p>' : '') +
      '<p class="small muted">' + esc((m.langs||[]).map(l=>T(LANGS[l]||{en:l})).join(", ")) + ' · YouTube · ' + U("mediaId") + ': ' + m.num + '</p>' + source + '</div></section>' +
      '<div class="media-profile-grid">' +
      '<section class="panel media-profile-section"><h2>Trending on this channel</h2>' + trending + '</section>' +
      '<section class="panel media-profile-section"><h2>Stories discussed</h2>' + stories + '</section>' +
      '<section class="panel media-profile-section"><h2>Video archive</h2><p class="ma-stat"><strong>' + videos.length + '</strong> political and public-affairs long-form videos <span class="muted">· metadata snapshot ' + (archive ? fmt(archive.snapshotDate) : '') + '</span></p>' +
      '<p class="small muted">Public metadata and view counts are a dated snapshot. Videos open on YouTube; transcript-derived timestamps open the relevant segment. Entertainment and non-current-affairs uploads are excluded.</p></section>' +
      '<section class="panel media-profile-section"><h2>Claims and verification</h2><p class="ma-stat"><strong>' + partialTranscriptCount + '</strong> additional Tamil transcripts retrieved; partial extracts only</p>' +
      '<p class="muted">The pilot video has transcript-based topic segments. These additional transcripts have not yet passed complete claim extraction. <strong>0 claims independently verified.</strong> Transcript retrieval is not fact-checking. Claims will be published only after wording, context and evidence are checked independently. Allegations and commentary will not be presented as established facts.</p><span class="pill">Verification in progress</span></section></div>' +
      '<section class="section media-archive-section"><div class="ma-section-head"><h2>Recent video archive</h2><span class="small muted">' + videos.length + ' videos · ' + segmentCount + ' topic segments indexed</span></div>' +
      '<div class="ma-video-grid">' + (videoCards || '<p class="muted">No videos imported yet.</p>') + '</div>' +
      '<p class="small muted ma-source">Source: ' + esc(archive ? archive.source : "Public channel metadata") + '. View, like and comment counts can change after retrieval.</p></section>' +
      '<section class="section media-record"><h2>' + U("recordH") + '</h2><p class="small muted">' + U("recordSub") + '</p>' +
      (cites.length ? '<ul class="linklist">' + cites.map(e => '<li><a href="' + storyLink(e.s) + '#' + e.uid + '">' + fmt(e.u.date) + ': ' + esc(T(e.s.title)) + '</a><span class="muted">' + esc(clip(T(e.u.text)||"",170)) + '</span></li>').join("") + '</ul>' : '<p class="muted">' + U("noRecord") + '</p>') + '</section>';
  }
  return '<a href="' + href("/media/") + '" class="back">' + U("backMedia") + '</a><h1 class="page-h1">' + esc(T(m.name)) + '</h1>' +
    (m.about ? '<p class="lead">' + esc(T(m.about)) + '</p>' : '') + '<p class="small muted">' + U("mediaId") + ': ' + m.num + ' · ' + checkTag(m) + '</p>' +
    '<div class="layout"><div><h2>' + U("recordH") + '</h2><p class="small muted">' + U("recordSub") + '</p>' +
    (cites.length ? '<ul class="linklist">' + cites.map(e => '<li><a href="' + storyLink(e.s) + '#' + e.uid + '">' + fmt(e.u.date) + ': ' + esc(T(e.s.title)) + '</a></li>').join("") + '</ul>' : '<p class="muted">' + U("noRecord") + '</p>') +
    '<section class="section"><h2>' + U("casesH") + '</h2>' + caseList(m.cases) + '</section></div></div>';
}
function hydrateCompanies(){
  const st = {scope:"all"};
  const apply = () => {
    const t = document.getElementById("ctype").value, s = document.getElementById("csector").value, q = document.getElementById("cq").value.trim().toLowerCase();
    let n = 0;
    document.querySelectorAll(".ctable tbody tr").forEach(tr => {
      const ok = (st.scope === "all" || tr.dataset.scope === st.scope) && (t === "all" || tr.dataset.type === t) && (s === "all" || tr.dataset.sector === s) && (!q || q.split(/\s+/).every(w => tr.dataset.text.includes(w)));
      tr.hidden = !ok; if (ok) n++;
    });
    document.getElementById("ccount").textContent = U("shown", n);
  };
  document.querySelectorAll("[data-cscope]").forEach(b => b.onclick = () => { st.scope = b.dataset.cscope; document.querySelectorAll("[data-cscope]").forEach(x => x.setAttribute("aria-pressed", x === b)); apply(); });
  ["ctype","csector"].forEach(id => document.getElementById(id).onchange = apply);
  document.getElementById("cq").oninput = apply;
}
function hydrateMediaList(){
  const st = {kind:"all"};
  const apply = () => {
    const l = document.getElementById("mlang").value, q = document.getElementById("mq").value.trim().toLowerCase();
    document.querySelectorAll(".mcard").forEach(li => { li.hidden = !((st.kind === "all" || li.dataset.kind === st.kind) && (l === "all" || li.dataset.langs.split(" ").includes(l)) && (!q || q.split(/\s+/).every(w => li.dataset.text.includes(w)))); });
    document.querySelectorAll(".mgroup").forEach(g => { g.hidden = !g.querySelector(".mcard:not([hidden])"); });
  };
  document.querySelectorAll("[data-mkind]").forEach(b => b.onclick = () => { st.kind = b.dataset.mkind; document.querySelectorAll("[data-mkind]").forEach(x => x.setAttribute("aria-pressed", x === b)); apply(); });
  document.getElementById("mlang").onchange = apply; document.getElementById("mq").oninput = apply;
}

/* =====================================================
   HOT NOW AND MOVIES
   ===================================================== */
Object.assign(UI, {
  sinceL:{en:"since it began",ta:"தொடங்கி"}, tookL:{en:"to close",ta:"முடிய"},
  hotNow:{en:"Hot now",ta:"இப்போது பரபரப்பு"},
  followStory:{en:"Follow the full story",ta:"முழுச் செய்தியைப் பின்தொடர"},
  movies:{en:"Movies",ta:"திரைப்படங்கள்"},
  moviesSub:{en:"New Indian films and what critics say. The score is the average of published critics' ratings, out of 5. We do not rate films ourselves, and every rating links to its review.",ta:"புதிய இந்தியத் திரைப்படங்களும் விமர்சகர்களின் கருத்தும். மதிப்பெண் என்பது வெளியான விமர்சகர் மதிப்பீடுகளின் சராசரி (5க்கு). நாங்களே படங்களை மதிப்பிடுவதில்லை; ஒவ்வொரு மதிப்பீடும் அதன் விமர்சனத்துடன் இணைக்கப்பட்டுள்ளது."},
  criticsAvg:{en:"Critics' average",ta:"விமர்சகர் சராசரி"}, fromN:{en:"from {n} critics",ta:"{n} விமர்சகர்களிடமிருந்து"},
  releasedL:{en:"Released",ta:"வெளியீடு"}, directorL:{en:"Director",ta:"இயக்குநர்"}, castL:{en:"Cast",ta:"நடிகர்கள்"}, genreL:{en:"Genre",ta:"வகை"}, runtimeL:{en:"Runtime",ta:"நேரம்"}, mins:{en:"min",ta:"நிமிடம்"},
  whatCritics:{en:"What critics say",ta:"விமர்சகர்கள் சொல்வது"}, ratingsH:{en:"Ratings",ta:"மதிப்பீடுகள்"},
  backMovies:{en:"All movies",ta:"அனைத்துத் திரைப்படங்கள்"}, movieId:{en:"Movie ID",ta:"படம் எண்"},
  productsL:{en:"Main products",ta:"முக்கியத் தயாரிப்புகள்"}
});
const FILM_LANGS = {ta:{en:"Tamil",ta:"தமிழ்"},hi:{en:"Hindi",ta:"இந்தி"},te:{en:"Telugu",ta:"தெலுங்கு"},ml:{en:"Malayalam",ta:"மலையாளம்"},kn:{en:"Kannada",ta:"கன்னடம்"},mr:{en:"Marathi",ta:"மராத்தி"},bn:{en:"Bengali",ta:"வங்காளம்"}};
const hasMv = () => typeof MOVIES !== "undefined";
const moviePath = m => `/movie/${m.num}/${m.slug}/`;
const movieByNum = n => hasMv() ? MOVIES.find(m => String(m.num) === String(n)) : null;
const movieScore = m => { const r = (m.critics || []).map(c => c.r).filter(x => typeof x === "number"); return r.length ? Math.round(r.reduce((a,b) => a + b, 0) / r.length * 10) / 10 : null; };
const scoreBadge = (m, big) => { const sc = movieScore(m); return sc === null ? "" : `<span class="score${big ? " big" : ""}" title="${U("criticsAvg")}"><b>${sc.toFixed(1)}</b><small>/5</small></span>`; };
function hotHtml(){
  if (typeof HOT === "undefined" || !HOT.length) return "";
  const t0 = today();
  const items = HOT.filter(h => daysBetween(D(h.date), t0) <= 3).sort((a,b) => b.date.localeCompare(a.date)).slice(0, 2);
  if (!items.length) return "";
  return `<section class="hot" aria-label="${U("hotNow")}"><h2><span class="hotdot" aria-hidden="true"></span>${U("hotNow")}</h2><div class="hotgrid">${items.map(h => { const st = h.story ? story(h.story) : null;
    return `<article class="hotcard"><div class="small muted">${fmt(h.date)}</div><h3>${st ? `<a href="${storyLink(st)}">${esc(T(h.title))}</a>` : esc(T(h.title))}</h3><p>${esc(T(h.text))}</p>
      <div class="small muted">${U("source")}: ${srcList(h.sources)}${st ? ` · <a href="${storyLink(st)}">${U("followStory")}</a>` : ""}</div></article>`; }).join("")}</div></section>`;
}
function renderMovies(){
  if (!hasMv()) return renderNotFound();
  const list = MOVIES.slice().sort((a,b) => b.released.localeCompare(a.released) || (movieScore(b)||0) - (movieScore(a)||0));
  return `<h1 class="page-h1">${U("movies")}</h1><p class="lead">${U("moviesSub")}</p>
    <ul class="mvlist">${list.map(m => `<li class="mvrow">${scoreBadge(m)}<div>
      <a href="${href(moviePath(m))}" class="cname">${esc(T(m.title))}</a>
      <span class="small muted block">${esc(T(FILM_LANGS[m.lang]||{en:m.lang}))} · ${esc(T(m.genre))} · ${fmt(m.released)} · ${U("directorL")}: ${esc(T(m.director))}</span>
      <p>${esc(T(m.verdict))}</p>
      <span class="small muted">${U("fromN", (m.critics||[]).length)}: ${(m.critics||[]).map(c => `<a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.n)} ${c.r}</a>`).join(", ")}</span>
    </div></li>`).join("")}</ul>`;
}
function renderMovie(n){
  const m = movieByNum(n); if (!m) return renderNotFound();
  return `<a href="${href("/movies/")}" class="back">${U("backMovies")}</a>
    <div class="mvhead">${scoreBadge(m, true)}<div><h1 class="page-h1">${esc(T(m.title))}</h1>
    <p class="small muted">${U("movieId")}: ${m.num} · ${U("criticsAvg")}, ${U("fromN", (m.critics||[]).length)}</p></div></div>
    <div class="layout">
      <div><h2>${U("whatCritics")}</h2><p class="lead" style="margin-top:0">${esc(T(m.verdict))}</p>
        <section class="section"><h2>${U("ratingsH")}</h2><div class="tablewrap"><table><tbody>
        ${(m.critics||[]).map(c => `<tr><td><a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.n)}</a></td><td class="r"><strong>${c.r}</strong> / 5</td></tr>`).join("")}
        </tbody></table></div></section></div>
      <aside class="panel"><dl style="margin-top:0;border-top:0;padding-top:0">
        <dt>${U("langL")}</dt><dd>${esc(T(FILM_LANGS[m.lang]||{en:m.lang}))}${m.dubbed ? `<span class="small muted block">${esc(T(m.dubbed))}</span>` : ""}</dd>
        <dt>${U("releasedL")}</dt><dd>${fmt(m.released)}</dd>
        <dt>${U("genreL")}</dt><dd>${esc(T(m.genre))}</dd>
        <dt>${U("directorL")}</dt><dd>${esc(T(m.director))}</dd>
        <dt>${U("castL")}</dt><dd>${esc(T(m.cast))}</dd>
        ${m.runtime ? `<dt>${U("runtimeL")}</dt><dd>${m.runtime} ${U("mins")}</dd>` : ""}
      </dl></aside>
    </div>`;
}

function renderHeader(page, altHref){
  const storyPage = page === "story" || page === "home";
  const cur = active => active ? ' aria-current="page"' : "";
  return `<div class="wrap top">
    <a href="${href("/")}" class="brand" aria-label="1value home">${logo(false)}<span class="tagline">${U("tagline")}</span></a>
    <nav aria-label="Main navigation">
      <a href="${href("/")}"${cur(storyPage)}>Stories</a>
      <a href="${href("/people/")}"${cur(page==="people" || page==="person")}>People</a>
      <a href="${href("/court-watch/")}"${cur(page==="courtwatch")}>Court Watch</a>
      <a href="${href("/media/")}"${cur(page==="medialist" || page==="media")}>${U("mediaNav")}</a>
      <a href="${href("/about/")}"${cur(page==="about")}>How we work</a>
      <a href="${href("/search/")}"${cur(page==="search")} class="navsearch"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Search</a>
    </nav>
  </div>`;
}

function renderFooter(){
  return `<div class="wrap fgrid">
    <div class="footer-brand"><a href="${href("/")}" class="brand" aria-label="1value home">${logo(true)}</a><p>${U("tagline")}</p></div>
    <div><p class="footer-about">${U("footAbout")}</p><p class="footer-contact">${U("foot")}</p></div>
    <div class="fnav"><a href="${href("/court-watch/")}">Court Watch</a><a href="${href("/people/")}">${U("people")}</a><a href="${href("/about/")}">Editorial standards</a><a href="${href("/coming-up/")}">${U("coming")}</a><a href="mailto:stories@1value.in">Suggest a story</a></div>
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
  if (page === "company") { const c = companyByNum(id); const f = latestFig(c);
    return {path: companyPath(c), type:"profile", title:`${T(c.name)}: ${U("companies")} | 1value`, description: clip(`${T(c.about||{en:""})} ${f && f.revenue ? `${U("colRevenue")} ${f.fy}: ${money(f.revenue)}.` : ""}`, 160),
      jsonld: {"@context":"https://schema.org","@type":"Organization", name: T(c.name), foundingDate: c.founded ? String(c.founded) : undefined, url: c.site, identifier: String(c.num)}}; }
  if (page === "media") { const m = mediaByNum(id);
    return {path: mediaPath(m), type:"profile", title:`${T(m.name)}: ${U("media")} | 1value`, description: clip(`${T(m.name)}. ${T(MEDIA_KINDS[m.kind])}. ${U("recordSub")}`, 160),
      jsonld: {"@context":"https://schema.org","@type":"NewsMediaOrganization", name: T(m.name), url: m.site, identifier: String(m.num)}}; }
  if (page === "movie") { const m = movieByNum(id); const sc = movieScore(m);
    return {path: moviePath(m), type:"article", title:`${T(m.title)} (${T(FILM_LANGS[m.lang]||{en:""})}): ${U("whatCritics")} | 1value`, description: clip(`${sc !== null ? `${U("criticsAvg")} ${sc}/5. ` : ""}${T(m.verdict)}`, 160), published: m.released, modified: m.released,
      jsonld: {"@context":"https://schema.org","@type":"Movie", name: T(m.title), dateCreated: m.released, director: {"@type":"Person", name: T(m.director)}, inLanguage: m.lang}}; }
  if (page === "movies") return {path:"/movies/", type:"website", title:`${U("movies")} | 1value`, description: clip(U("moviesSub"),160)};
  if (page === "companies") return {path:"/companies/", type:"website", title:`${U("companies")} | 1value`, description: clip(U("companiesSub"),160)};
  if (page === "medialist") return {path:"/media/", type:"website", title:`${U("media")} | 1value`, description: clip(U("mediaSub"),160)};
  if (page === "people") return {path:"/people/", type:"website", title:`${U("people")} | 1value`, description: clip(U("peopleSub"),160)};
  if (page === "search") return {path:"/search/", type:"website", title:`${U("search")} | 1value`, description: clip(U("searchHint"),160)};
  if (page === "coming") return {path:"/coming-up/", type:"website", title:`${U("comingTitle")} | 1value`, description: clip(U("comingSub"),160)};
  if (page === "about") return {path:"/about/", type:"website", title:`${U("rules")} | 1value`, description: clip(U("rulesSub"),160)};
  if (page === "courtwatch") return {path:"/court-watch/", type:"website", title:"Court Watch: Tamil Nadu cases and court orders | 1value", description:"Track listed hearings, verified court orders, pending cases and next dates. Listings are not treated as outcomes."};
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
    const state = {scope:"tn", status:"all", district:"all", sort:"recent", limit:Infinity};
    const toList = () => { const el = document.getElementById("all-stories"); if (el) el.scrollIntoView({behavior:"smooth", block:"start"}); };
    const draw = () => {
      app.innerHTML = renderHome(state);
      app.querySelectorAll("[data-scope]").forEach(x => x.onclick = () => { state.scope = x.dataset.scope; state.district = "all"; state.limit = Infinity; draw(); });
      app.querySelectorAll("[data-status]").forEach(x => x.onclick = () => { state.status = x.dataset.status; state.limit = Infinity; draw(); });
      app.querySelectorAll("[data-pick]").forEach(x => x.onclick = () => { const [k, v] = x.dataset.pick.split(":"); if (k === "scope") { state.scope = v; state.status = "all"; } else { state.status = v; state.scope = "all"; } state.district = "all"; state.limit = Infinity; draw(); toList(); });
      const more = app.querySelector("[data-more]"); if (more) more.onclick = () => { state.limit += 15; draw(); };
      const ds = document.getElementById("dist"); if (ds) ds.onchange = e => { state.district = e.target.value; state.limit = Infinity; draw(); };
      const so = document.getElementById("sort"); if (so) so.onchange = e => { state.sort = e.target.value; draw(); };
      loadViews();
    };
    draw();
  }
  if (page === "story") {
    let f = "all", o = "newest", period = "all", tab = location.hash === "#statistics" ? "statistics" : (location.hash === "#investigation" || location.hash === "#questions") ? "investigation" : "story", win = "all", limit = Infinity, sgMode = "people", sgDepth = "all", sgReady = false, rgExpanded = ["s:"+id], rgSelected = "s:"+id;
    if (/^#update-\d+$/.test(location.hash)) limit = 9999;
    const draw = () => { app.innerHTML = renderStory(id, f, o, period, tab, win, limit, sgMode, sgDepth, sgReady, rgExpanded, rgSelected);
      app.querySelectorAll("[data-f]").forEach(x => x.onclick = () => { f = x.dataset.f; draw(); });
      app.querySelectorAll("[data-o]").forEach(x => x.onclick = () => { o = x.dataset.o; draw(); });
      app.querySelectorAll("[data-limit]").forEach(x => x.onclick = () => { limit = 9999; draw(); });
      app.querySelectorAll("[data-stwin]").forEach(x => x.onclick = () => { win = x.dataset.stwin; draw(); });
      app.querySelectorAll("[data-sg-load]").forEach(x => x.onclick = () => { sgReady = true; draw(); });
      app.querySelectorAll("[data-rg-node]").forEach(x => {
        const activate=()=>{const key=x.dataset.rgNode;rgSelected=key;rgExpanded=rgExpanded.includes(key)?rgExpanded.filter(v=>v!==key):[...rgExpanded,key];draw();};
        x.onclick=activate;x.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}};
      });
      app.querySelectorAll("[data-rg-reset]").forEach(x=>x.onclick=()=>{rgExpanded=["s:"+id];rgSelected="s:"+id;draw();});
      app.querySelectorAll("[data-sgmode]").forEach(x => x.onclick = () => { sgMode = x.dataset.sgmode; sgDepth = "all"; draw(); });
      app.querySelectorAll("[data-sgdepth]").forEach(x => x.onclick = () => { sgDepth = x.dataset.sgdepth; draw(); });
      app.querySelectorAll("[data-tab]").forEach(x => x.onclick = e => { e.preventDefault(); if (tab === x.dataset.tab) return; tab = x.dataset.tab;
        history.replaceState(null, "", tab === "statistics" || tab === "investigation" ? "#" + tab : location.pathname + location.search); draw();
        const nav = app.querySelector(".story-tabs"); if (nav && nav.getBoundingClientRect().top < 0) nav.scrollIntoView(); });
      app.querySelectorAll('a[href^="#update-"]').forEach(x => x.addEventListener("click", () => { const want = x.getAttribute("href"); if (!document.getElementById(want.slice(1))) { limit = 9999; f = "all"; draw(); } setTimeout(() => { const el = document.getElementById(want.slice(1)); if (el) { const d = el.querySelector("details"); if (d) d.open = true; el.scrollIntoView({block:"center"}); } }, 0); }));
      const ps=document.getElementById("story-activity-period");if(ps)ps.onchange=()=>{period=ps.value;draw();};
      loadViews(); };
    draw();
    const goToUpdate = () => { if (!/^#update-\d+$/.test(location.hash)) return; if (tab !== "story" || !document.getElementById(location.hash.slice(1))) { tab = "story"; f = "all"; limit = 9999; draw(); }
      const el = document.getElementById(location.hash.slice(1)); if (el) { el.scrollIntoView({block:"center"}); const d = el.querySelector("details"); if (d) d.open = true; const body = el.querySelector(".spt-card"); if (body) body.style.outline = "3px solid var(--violet)"; } };
    window.addEventListener("hashchange", () => { if (/^#update-\d+$/.test(location.hash)) return goToUpdate(); const want = location.hash === "#statistics" ? "statistics" : (location.hash === "#investigation" || location.hash === "#questions") ? "investigation" : "story"; if (want !== tab) { tab = want; draw(); } });
    goToUpdate();
  }
  if (page === "people") {
    let period="all";
    const draw=()=>{
      app.innerHTML=renderPeople(period);
      const sel=document.getElementById("people-period");if(sel)sel.onchange=()=>{period=sel.value;draw();};
      let peopleKind="all";
      const peopleInput=document.getElementById("people-search");
      const peopleRows=[...app.querySelectorAll(".people-ranked-row")];
      const peopleButtons=[...app.querySelectorAll("[data-people-filter]")];
      const peopleCount=document.getElementById("people-result-count");
      const filterPeople=()=>{
        const q=(peopleInput?.value||"").trim().toLocaleLowerCase();let shown=0;
        peopleRows.forEach(row=>{const visible=(peopleKind==="all"||row.dataset.peopleKind===peopleKind)&&(!q||row.dataset.peopleSearch.includes(q));row.hidden=!visible;if(visible)shown++;});
        if(peopleCount)peopleCount.textContent=shown+" people";
        peopleButtons.forEach(b=>b.setAttribute("aria-pressed",b.dataset.peopleFilter===peopleKind?"true":"false"));
      };
      peopleButtons.forEach(b=>b.onclick=()=>{peopleKind=b.dataset.peopleFilter;filterPeople();});
      if(peopleInput)peopleInput.oninput=filterPeople;
    };
    draw();
  }
  if (page === "person") {
    let period="all",tab=location.hash==="#statistics"?"statistics":"profile",win="all",netMode="people",rgExpanded=["p:"+id],rgSelected="p:"+id;
    const draw=()=>{
      app.innerHTML=renderPerson(id,period,tab,win,netMode,rgExpanded,rgSelected);
      app.querySelectorAll("[data-pswin]").forEach(x=>x.onclick=()=>{win=x.dataset.pswin;draw();});
      app.querySelectorAll("[data-netmode]").forEach(x=>x.onclick=()=>{netMode=x.dataset.netmode;draw();});
      app.querySelectorAll("[data-prg-node]").forEach(x=>{
        const activate=()=>{const key=x.dataset.prgNode;rgSelected=key;rgExpanded=rgExpanded.includes(key)?rgExpanded.filter(v=>v!==key):[...rgExpanded,key];draw();};
        x.onclick=activate;x.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}};
      });
      app.querySelectorAll("[data-prg-reset]").forEach(x=>x.onclick=()=>{rgExpanded=["p:"+id];rgSelected="p:"+id;draw();});
      app.querySelectorAll("[data-prg-search]").forEach(x=>x.oninput=()=>{const q=x.value.trim().toLocaleLowerCase();app.querySelectorAll("[data-prg-node]").forEach(n=>{const hit=!q||n.textContent.toLocaleLowerCase().includes(q);n.style.opacity=hit?"1":".16";});});
      app.querySelectorAll("[data-prg-zoom]").forEach(x=>x.onclick=()=>{const svg=app.querySelector(".rg-canvas svg");if(!svg)return;let z=Number(svg.dataset.zoom||1);z=x.dataset.prgZoom==="in"?Math.min(2.4,z*1.2):x.dataset.prgZoom==="out"?Math.max(.45,z/1.2):1;svg.dataset.zoom=String(z);svg.style.transform="scale("+z+")";svg.style.transformOrigin="center top";svg.style.marginBottom=(z-1)*Math.min(svg.clientHeight,680)+"px";});
      app.querySelectorAll("[data-tab]").forEach(x=>x.onclick=e=>{e.preventDefault();if(tab===x.dataset.tab)return;tab=x.dataset.tab;
        history.replaceState(null,"",tab==="statistics"?"#statistics":location.pathname+location.search);draw();
        const nav=app.querySelector(".story-tabs");if(nav&&nav.getBoundingClientRect().top<0)nav.scrollIntoView();});
      const periodSelect=document.getElementById("person-analytics-period");
      if(periodSelect)periodSelect.onchange=()=>{period=periodSelect.value;draw();};
      const roleBtns=[...app.querySelectorAll("[data-role-filter]")],roleRows=[...app.querySelectorAll(".pr-row")],none=app.querySelector(".pr-none");
      roleBtns.forEach(btn=>btn.onclick=()=>{const k=btn.dataset.roleFilter;let shown=0;
        roleRows.forEach(r=>{const v=k==="all"||r.dataset.roles.split(" ").includes(k);r.hidden=!v;if(v)shown++;});
        roleBtns.forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));if(none)none.hidden=shown!==0;});
      const filters=[...app.querySelectorAll("[data-activity-filter]")];
      const cards=[...app.querySelectorAll(".person-activity-item")];
      const empty=app.querySelector(".person-activity-empty");
      filters.forEach(button=>button.addEventListener("click",()=>{
        const selected=button.dataset.activityFilter;
        let shown=0;
        cards.forEach(card=>{
          const visible=selected==="all"||card.dataset.activityKind.split(" ").includes(selected);
          card.hidden=!visible;
          if(visible)shown++;
        });
        filters.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
        if(empty&&cards.length)empty.hidden=shown!==0;
      }));
      app.querySelectorAll("[data-ps-jump]").forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById("ps-"+a.dataset.psJump);if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});
      const periodButtons=[...app.querySelectorAll("[data-record-period]")];
      const charts=[...app.querySelectorAll("[data-record-chart]")];
      periodButtons.forEach(button=>button.addEventListener("click",()=>{
        const period=button.dataset.recordPeriod;
        periodButtons.forEach(b=>{const active=b===button;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
        charts.forEach(chart=>chart.hidden=chart.dataset.recordChart!==period);
      }));
      app.querySelectorAll("[data-record-period-key]").forEach(bar=>bar.addEventListener("click",()=>{
        const key=bar.dataset.recordPeriodKey;
        let shown=0;
        cards.forEach(card=>{const d=card.dataset.activityDate||"";const visible=d.startsWith(key);card.hidden=!visible;if(visible)shown++;});
        filters.forEach(b=>{const active=b.dataset.activityFilter==="all";b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
        if(empty&&cards.length){empty.hidden=shown!==0;if(shown===0)empty.textContent="No activity records match this period.";}
        const timeline=app.querySelector(".person-activity-timeline");if(timeline)timeline.scrollIntoView({behavior:"smooth",block:"start"});
      }));
    };
    draw();
    window.addEventListener("hashchange",()=>{const want=location.hash==="#statistics"?"statistics":"profile";if(want!==tab){tab=want;draw();}});
  }
  if (page === "companies") hydrateCompanies();
  if (page === "medialist") hydrateMediaList();
  if (page === "coming") {
    const input = document.getElementById("coming-q");
    const items = [...app.querySelectorAll(".coming-item")];
    const groups = [...app.querySelectorAll("[data-coming-group]")];
    const buttons = [...app.querySelectorAll("[data-coming-filter]")];
    const count = document.getElementById("coming-count");
    const empty = document.getElementById("coming-empty");
    let scope = "all";
    const draw = () => {
      const query = (input.value || "").trim().toLocaleLowerCase();
      let shown = 0;
      items.forEach(item => {
        const visible = (scope === "all" || item.dataset.comingScope === scope) &&
          (!query || item.dataset.comingSearch.includes(query));
        item.hidden = !visible;
        if (visible) shown++;
      });
      groups.forEach(group => {
        group.hidden = !group.querySelector(".coming-item:not([hidden])");
      });
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.comingFilter === scope)));
      count.textContent = U("comingShown").replace("{n}", shown);
      empty.hidden = shown !== 0;
    };
    buttons.forEach(button => button.addEventListener("click", () => { scope = button.dataset.comingFilter; draw(); }));
    input.addEventListener("input", draw);
    draw();
  }
  if (page === "courtwatch") {
    const cards=[...app.querySelectorAll(".cw-card")], input=document.getElementById("cw-filter"), count=document.getElementById("cw-count"), buttons=[...app.querySelectorAll("[data-cw-filter]")];
    let kind="all";
    if (window.matchMedia && matchMedia("(max-width:760px)").matches) app.querySelectorAll(".cw-more").forEach(d => d.open = false);
    const draw=()=>{const q=(input.value||"").trim().toLocaleLowerCase();let shown=0;cards.forEach(card=>{const visible=(kind==="all"||card.dataset.courtKind===kind)&&(!q||card.dataset.courtText.includes(q));card.hidden=!visible;if(visible)shown++;});
      app.querySelectorAll(".cw-group,[data-cw-sec]").forEach(g=>{g.hidden=!g.querySelector(".cw-card:not([hidden])");});
      const e=app.querySelector(".cw-empty"); if(e) e.hidden=shown>0;
      count.textContent=shown===1?"1 matter shown":shown+" matters shown";};
    buttons.forEach(button=>button.addEventListener("click",()=>{kind=button.dataset.cwFilter;buttons.forEach(b=>{const active=b===button;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});draw();}));
    input.addEventListener("input",draw);draw();
  }
  if (page === "search") {
    const q0 = new URLSearchParams(location.search).get("q") || "";
    app.innerHTML = renderSearch(q0);
    const inp = document.getElementById("q"), res = document.getElementById("results");
    let t; inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => {
      res.innerHTML = renderSearchResults(inp.value);
      const u = new URL(location.href); if (inp.value) u.searchParams.set("q", inp.value); else u.searchParams.delete("q"); history.replaceState(null, "", u);
    }, 150); });
    inp.focus();
  }
}

const api = {STATES, renderCourtWatch, renderMovies, renderMovie, moviePath, renderCompanies, renderCompany, renderMediaList, renderMedia, companyPath, mediaPath, renderSearch, renderComing, renderFooter, storyShortPath, personShortPath, compact, UI, setLang, setBase, setToday, getLang, U, T, esc, href, storyPath, personPath, renderHome, renderStory, renderPeople, renderPerson, renderAbout, renderNotFound, renderHeader, pageMeta, lastDate, firstDate, hydrate};
root.OneValue = api;
if (typeof document !== "undefined" && document.body && document.body.dataset.page) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hydrate); else hydrate();
}
})(typeof window !== "undefined" ? window : globalThis);
