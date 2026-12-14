/* 15 December 2026 editorial audit.
   Existing matters are updated by stable UID. New pages are reserved for distinct cases.
   Allegations remain attributed; FIRs, arrests and chargesheets are not findings of guilt. */

function addAuditUpdate(uid, update) {
  var story = STORIES.find(function (s) { return s.uid === uid; });
  if (!story) return;
  story.updates = story.updates || [];
  var urls = (update.sources || []).map(function (x) { return x.u; });
  if (story.updates.some(function (u) {
    return u.date === update.date && (u.sources || []).some(function (x) { return urls.indexOf(x.u) >= 0; });
  })) return;
  update.n = story.updates.reduce(function (m, u) { return Math.max(m, Number(u.n) || 0); }, 0) + 1;
  story.updates.push(update);
}
function addAuditStory(story) {
  if (STORIES.some(function (s) { return s.id === story.id || s.slug === story.slug; })) return;
  var prefix = story.scope === "in" ? "IN" : "TN";
  var max = STORIES.reduce(function (m, s) {
    var match = new RegExp("^" + prefix + "-2026-(\\\\d{3})$").exec(s.uid || "");
    return match ? Math.max(m, Number(match[1])) : m;
  }, 0);
  story.uid = prefix + "-2026-" + String(max + 1).padStart(3, "0");
  STORIES.push(story);
}

/* VEERAMANI: one consolidated case page; do not create a second page for the fresh FIR. */
addAuditUpdate("TN-2026-003", {
  date:"2026-12-14", type:"court", person:"mhc", mentions:["sit","arun","radhika","veeramani"],
  text:{
    en:"The Madras High Court considered connected petitions and received the SIT's fifth status report. The Additional Public Prosecutor said final reports had been filed in three cases and that appropriate action would be taken against seven police officials accused of failing to act. The Court directed the POCSO court to frame a schedule and conduct the trial day to day without unnecessary adjournments; charges had been framed in one case, with trial then scheduled to begin on 16 December. The Court also asked the Regional Passport Officer to explain why action had not been taken to impound accused K. Prakash Kannaiah's passport despite two non-bailable warrants and a Blue Corner Notice. The hearing was adjourned to 18 December. These are procedural developments; allegations against the accused remain to be tried.",
    ta:"இணைக்கப்பட்ட மனுக்களை விசாரித்த சென்னை உயர் நீதிமன்றம் சிறப்புப் புலனாய்வுக் குழுவின் ஐந்தாவது நிலை அறிக்கையைப் பெற்றது. மூன்று வழக்குகளில் இறுதி அறிக்கைகள் தாக்கல் செய்யப்பட்டுள்ளதாகவும், நடவடிக்கை எடுக்கத் தவறியதாகக் குற்றம் சாட்டப்பட்ட ஏழு காவல் அதிகாரிகள் மீது உரிய நடவடிக்கை எடுக்கப்படும் என்றும் கூடுதல் அரசு வழக்கறிஞர் தெரிவித்தார். தேவையற்ற ஒத்திவைப்புகள் இன்றி நாள்தோறும் விசாரணை நடத்தும் வகையில் விசாரணை அட்டவணை அமைக்க போக்சோ நீதிமன்றத்துக்கு உயர் நீதிமன்றம் உத்தரவிட்டது; ஒரு வழக்கில் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டு, டிசம்பர் 16 அன்று விசாரணை தொடங்கும் என அப்போது தெரிவிக்கப்பட்டது. இரண்டு பிடியாணைகள் மற்றும் ப்ளூ கார்னர் நோட்டீஸ் இருந்தும் குற்றம் சாட்டப்பட்ட கே. பிரகாஷ் கண்ணையாவின் கடவுச்சீட்டை முடக்க ஏன் நடவடிக்கை எடுக்கப்படவில்லை என பிராந்திய கடவுச்சீட்டு அலுவலரிடமும் விளக்கம் கோரப்பட்டது. விசாரணை டிசம்பர் 18க்கு ஒத்திவைக்கப்பட்டது. இவை நடைமுறை முன்னேற்றங்கள் மட்டுமே; குற்றச்சாட்டுகள் விசாரணைக்கு உட்பட்டவை."
  },
  sources:[
    {n:"DT Next, 14 December 2026",u:"https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"},
    {n:"The New Indian Express, 5 December 2026",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Dec/05/madras-hc-seeks-sit-report-on-seven-accused-cops-in-a-week"}
  ]
});

/* KARUR: explicitly preserve the distinction between an announced target date and a court filing. */
(function(){
  var s = STORIES.find(function(x){return x.uid==="TN-2026-002";});
  if (!s) return;
  s.nextStepText = {
    en:"The CBI's reported 7 December target date is not proof that a chargesheet was filed. As of this editorial check, the public reports reviewed did not provide a court-stamped filing receipt, case number or copy of the chargesheet. Keep the filing status as 'not independently confirmed' until the Tiruchirappalli Chief Judicial Magistrate Court record or an official CBI statement establishes it. Then record the filing date, accused named, offences, court and next hearing.",
    ta:"சிபிஐ குற்றப்பத்திரிகையை டிசம்பர் 7 அன்று தாக்கல் செய்யும் என வெளியான செய்தி, அது உண்மையில் நீதிமன்றத்தில் தாக்கல் செய்யப்பட்டதற்கான ஆதாரம் அல்ல. இந்த ஆசிரியர் சரிபார்ப்பின்போது ஆய்வு செய்யப்பட்ட பொதுச் செய்திகளில் நீதிமன்ற முத்திரையிட்ட தாக்கல் ரசீது, வழக்கு எண் அல்லது குற்றப்பத்திரிகை நகல் கிடைக்கவில்லை. திருச்சி தலைமை குற்றவியல் நடுவர் நீதிமன்றப் பதிவு அல்லது சிபிஐயின் அதிகாரப்பூர்வ அறிக்கை உறுதிப்படுத்தும் வரை தாக்கல் நிலையை 'சுயாதீனமாக உறுதிப்படுத்தப்படவில்லை' என வைத்திருக்க வேண்டும். பின்னர் தாக்கல் தேதி, குற்றம் சாட்டப்பட்டோர், சட்டப்பிரிவுகள், நீதிமன்றம், அடுத்த விசாரணை ஆகியவற்றைப் பதிவு செய்ய வேண்டும்."
  };
})();

/* THIRUPARANKUNDRAM: the 15 December hearing was scheduled; do not invent its outcome. */
(function(){
  var s = STORIES.find(function(x){return x.uid==="TN-2026-004";});
  if (!s) return;
  s.nextStepText = {
    en:"The Supreme Court contempt matter was listed for 15 December 2026. The Chief Secretary sought exemption from personal appearance and permission to place selected communications and call-detail records in a sealed cover. The outcome of the 15 December hearing must be taken from the signed Supreme Court order or a reliable report published after the hearing; until then, retain the hearing outcome as unverified.",
    ta:"உச்ச நீதிமன்ற அவமதிப்பு வழக்கு 2026 டிசம்பர் 15 அன்று விசாரணைக்கு பட்டியலிடப்பட்டது. தலைமைச் செயலாளர் நேரில் ஆஜராவதிலிருந்து விலக்கு கோரியதுடன், சில அரசு தொடர்புகள் மற்றும் அழைப்பு விவரப் பதிவுகளை மூடிய உறையில் சமர்ப்பிக்க அனுமதியும் கோரினார். டிசம்பர் 15 விசாரணையின் முடிவு கையொப்பமிட்ட உச்ச நீதிமன்ற உத்தரவு அல்லது விசாரணைக்குப் பிந்தைய நம்பகமான செய்தி மூலம் உறுதிப்படுத்தப்பட வேண்டும்; அதுவரை முடிவை உறுதிப்படுத்தப்படாததாகவே வைத்திருக்க வேண்டும்."
  };
})();

/* VANDALUR: add the High Court's reasoning to the existing escape/recapture tracker. */
addAuditUpdate("TN-2026-039", {
  date:"2026-12-11", type:"court", person:"mhc", mentions:["forest","zoo","t37"],
  text:{
    en:"The Madras High Court said the Forest Department must not act under external pressure in deciding how to handle the escaped T37 tiger. The Court reiterated that the animal should be captured alive and questioned the basis on which a hunting order had been issued before the animal's capture or translocation options were properly assessed. This judicial scrutiny is separate from the administrative inquiry into the escape and does not itself determine individual responsibility.",
    ta:"தப்பியோடிய T37 புலியை கையாள்வதில் வனத்துறை வெளிப்புற அழுத்தத்தின் கீழ் செயல்படக் கூடாது என்று சென்னை உயர் நீதிமன்றம் கூறியது. புலியை உயிருடன் பிடிக்க வேண்டும் என நீதிமன்றம் மீண்டும் வலியுறுத்தியதுடன், பிடித்தல் அல்லது இடமாற்று வாய்ப்புகள் முறையாக மதிப்பிடப்படுவதற்கு முன் வேட்டையாடும் உத்தரவு பிறப்பிக்கப்பட்டதன் அடிப்படையையும் கேள்வி எழுப்பியது. இந்த நீதித்துறை ஆய்வு, புலி தப்பிய சம்பவம் குறித்த நிர்வாக விசாரணையிலிருந்து வேறுபட்டது; இது தனிநபர் பொறுப்பைத் தீர்மானிப்பதில்லை."
  },
  sources:[{n:"LiveLaw, 11 December 2026",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-t37-tiger-escape-no-external-pressure-on-forest-department-562144"}]
});

/* A distinct custodial-death proceeding; this is not the same as the other custodial-death stories. */
addAuditStory({
  id:"akash-delison-custodial-death-bail-procedure", added:"2026-12-15",
  slug:"akash-delison-custodial-death-police-bail-procedure",
  scope:"tn", district:"statewide", status:"court", court:"mhc",
  title:{en:"Akash Delison custodial death: High Court sets aside bail-bond orders for six accused police officers",ta:"ஆகாஷ் டெலிசன் காவல் மரணம்: ஆறு காவல்துறை குற்றஞ்சாட்டப்பட்டோரின் பிணைப் பத்திர உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்தது"},
  summary:{en:"The Madras High Court set aside orders accepting bail bonds from six police personnel accused in the custodial death of Akash Delison, holding that the mandatory victim-hearing procedure under the SC/ST (Prevention of Atrocities) Act had not been followed. The ruling concerns procedure and does not decide the guilt of the accused.",ta:"ஆகாஷ் டெலிசன் காவல் மரண வழக்கில் குற்றம் சாட்டப்பட்ட ஆறு காவல்துறையினரிடமிருந்து பிணைப் பத்திரங்களை ஏற்ற உத்தரவுகளை, எஸ்சி/எஸ்டி வன்கொடுமைத் தடுப்புச் சட்டத்தின் கீழ் பாதிக்கப்பட்ட தரப்பைக் கேட்க வேண்டிய கட்டாய நடைமுறை பின்பற்றப்படவில்லை எனக் கூறி சென்னை உயர் நீதிமன்றம் ரத்து செய்தது. இந்தத் தீர்ப்பு நடைமுறை குறித்தது; குற்றஞ்சாட்டப்பட்டோரின் குற்றத்தைத் தீர்மானிப்பதல்ல."},
  notice:{en:"The order concerns compliance with statutory victim-hearing safeguards. Do not describe the six officers as convicted; the underlying criminal case remains subject to trial.",ta:"இந்த உத்தரவு பாதிக்கப்பட்ட தரப்பைக் கேட்கும் சட்டப் பாதுகாப்பு நடைமுறையைப் பின்பற்றியதா என்பதைக் குறிக்கிறது. ஆறு அதிகாரிகளும் குற்றவாளிகள் எனக் குறிப்பிடக் கூடாது; அடிப்படை குற்றவியல் வழக்கு விசாரணைக்கு உட்பட்டது."},
  updates:[{n:1,date:"2026-12-08",type:"court",person:"mhc",text:{en:"The Madras High Court set aside orders accepting bail bonds from six police personnel accused in the custodial death of Akash Delison because the mandatory notice and hearing requirements under Section 15A of the SC/ST (Prevention of Atrocities) Act had not been complied with. The Court treated the bonds as bail-related proceedings requiring the victim's statutory participation. The ruling is procedural, not a finding of guilt.",ta:"ஆகாஷ் டெலிசன் காவல் மரண வழக்கில் குற்றம் சாட்டப்பட்ட ஆறு காவல்துறையினரின் பிணைப் பத்திரங்களை ஏற்ற உத்தரவுகளை, எஸ்சி/எஸ்டி வன்கொடுமைத் தடுப்புச் சட்டத்தின் பிரிவு 15A-ன் கீழ் கட்டாயமான அறிவிப்பு மற்றும் விசாரணை நடைமுறைகள் பின்பற்றப்படாததால் சென்னை உயர் நீதிமன்றம் ரத்து செய்தது. அந்தப் பிணைப் பத்திர நடவடிக்கைகளில் பாதிக்கப்பட்ட தரப்பின் சட்டப்பூர்வ பங்கேற்பு அவசியம் என நீதிமன்றம் கருதியது. இது நடைமுறைத் தீர்ப்பு; குற்றம் நிரூபிக்கப்பட்ட முடிவு அல்ல."},sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]}],
  questions:[
    {en:"Were the victim and family given the notice and hearing required by Section 15A before the bail bonds were accepted?",ta:"பிணைப் பத்திரங்கள் ஏற்கப்படுவதற்கு முன் பிரிவு 15A கோரும் அறிவிப்பும் விசாரணை வாய்ப்பும் பாதிக்கப்பட்டவருக்கும் குடும்பத்தினருக்கும் வழங்கப்பட்டதா?"},
    {en:"What fresh order will the Special Court pass after the High Court set aside the earlier orders?",ta:"முந்தைய உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்த பிறகு சிறப்பு நீதிமன்றம் என்ன புதிய உத்தரவைப் பிறப்பிக்கும்?"}
  ],
  sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]
});

/* A separate public-accountability matter concerning long-running hill encroachments. */
addAuditStory({
  id:"tiruvannamalai-hill-encroachment-accountability", added:"2026-12-15",
  slug:"tiruvannamalai-hill-encroachment-high-court-probe",
  scope:"tn", district:"tiruvannamalai", status:"court", court:"mhc",
  title:{en:"Tiruvannamalai hill encroachments: High Court orders probe into alleged political protection",ta:"திருவண்ணாமலை மலை ஆக்கிரமிப்புகள்: அரசியல் ஆதரவு குற்றச்சாட்டை விசாரிக்க உயர் நீதிமன்றம் உத்தரவு"},
  summary:{en:"The Madras High Court criticised the authorities for failing over several years to remove encroachments on Tiruvannamalai Hill and directed the investigating authority to identify those responsible. The Court referred to a possible political nexus; that observation is not a finding against any named person.",ta:"திருவண்ணாமலை மலையில் பல ஆண்டுகளாக ஆக்கிரமிப்புகளை அகற்றத் தவறிய அதிகாரிகளை சென்னை உயர் நீதிமன்றம் விமர்சித்து, பொறுப்பானவர்களை அடையாளம் காண விசாரணை அமைப்புக்கு உத்தரவிட்டது. சாத்தியமான அரசியல் தொடர்பு குறித்து நீதிமன்றம் குறிப்பிட்டது; அது பெயரிடப்பட்ட நபருக்கு எதிரான இறுதி குற்றத் தீர்ப்பு அல்ல."},
  notice:{en:"Attribute the Court's observations precisely. Do not identify unnamed persons or treat a suspected nexus as established fact. Track the investigation, land records, notices and removal/compliance orders.",ta:"நீதிமன்றக் கருத்துகளைத் துல்லியமாக அதற்கே உரியவையாகக் குறிப்பிட வேண்டும். பெயரிடப்படாத நபர்களை அடையாளப்படுத்தவோ சந்தேகிக்கப்படும் தொடர்பை நிரூபிக்கப்பட்ட உண்மையாகக் காட்டவோ கூடாது. விசாரணை, நிலப் பதிவுகள், நோட்டீஸ்கள், அகற்றல் மற்றும் அமலாக்க உத்தரவுகளைப் பின்தொடர வேண்டும்."},
  updates:[{n:1,date:"2026-12-11",type:"court",person:"mhc",text:{en:"The Madras High Court criticised the authorities for failing to act on encroachments on Tiruvannamalai Hill over a prolonged period. The Bench said there appeared to be a political nexus and directed the investigating authority to thoroughly identify those responsible. The next step is to obtain the full order, identify the agency tasked with the investigation and record the compliance deadline.",ta:"திருவண்ணாமலை மலையில் நீண்டகாலமாக உள்ள ஆக்கிரமிப்புகள் மீது நடவடிக்கை எடுக்காத அதிகாரிகளை சென்னை உயர் நீதிமன்றம் விமர்சித்தது. அரசியல் தொடர்பு இருக்கக்கூடும் என அமர்வு குறிப்பிட்டு, பொறுப்பானவர்களை முழுமையாக அடையாளம் காண விசாரணை அமைப்புக்கு உத்தரவிட்டது. முழு உத்தரவைப் பெற்று, விசாரணைக்குப் பொறுப்பான அமைப்பு மற்றும் அமலாக்க காலக்கெடுவைப் பதிவு செய்வதே அடுத்த கட்டம்."},sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]}],
  questions:[
    {en:"Which department or investigating agency was specifically directed to identify the encroachers?",ta:"ஆக்கிரமிப்பாளர்களை அடையாளம் காண எந்தத் துறை அல்லது விசாரணை அமைப்புக்கு குறிப்பாக உத்தரவிடப்பட்டது?"},
    {en:"Which officials received earlier complaints, and what action did they record?",ta:"முன்னதாகப் புகார்கள் பெற்ற அதிகாரிகள் யார்; அவர்கள் என்ன நடவடிக்கையைப் பதிவு செய்தனர்?"},
    {en:"What land-survey records establish the encroached areas and the persons responsible?",ta:"ஆக்கிரமிக்கப்பட்ட பகுதிகளையும் பொறுப்பானவர்களையும் எந்த நில அளவைப் பதிவுகள் உறுதிப்படுத்துகின்றன?"}
  ],
  sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]
});

/* Compliance tracker for the earlier High Court direction on micro/nano-plastic warnings. */
addAuditStory({
  id:"microplastic-warning-labels-fssai-compliance", added:"2026-12-15",
  slug:"microplastic-warning-labels-fssai-court-compliance",
  scope:"in", district:"national", status:"court", court:"mhc",
  title:{en:"Microplastic warning labels: High Court warns FSSAI chairperson over non-compliance",ta:"நுண் பிளாஸ்டிக் எச்சரிக்கை லேபிள்கள்: உத்தரவை அமல்படுத்தாதது குறித்து FSSAI தலைவருக்கு உயர் நீதிமன்றம் எச்சரிக்கை"},
  summary:{en:"The Madras High Court warned that contempt action could be initiated against the FSSAI chairperson if an earlier direction requiring warning labels for micro/nano-plastic contamination is not implemented. The precise scope of the original direction, compliance steps and current operative order must be checked from the court record.",ta:"நுண்/நானோ பிளாஸ்டிக் மாசுபாடு குறித்த எச்சரிக்கை லேபிள்களை கட்டாயப்படுத்திய முந்தைய உத்தரவை அமல்படுத்தாவிட்டால் FSSAI தலைவருக்கு எதிராக நீதிமன்ற அவமதிப்பு நடவடிக்கை எடுக்கப்படலாம் என சென்னை உயர் நீதிமன்றம் எச்சரித்தது. அசல் உத்தரவின் வரம்பு, அமலாக்க நடவடிக்கைகள், தற்போதைய செயல்பாட்டு உத்தரவு ஆகியவை நீதிமன்றப் பதிவிலிருந்து சரிபார்க்கப்பட வேண்டும்."},
  notice:{en:"This is a compliance/contempt warning, not a final contempt finding. Do not state that all food products currently carry or must immediately carry a specific label without checking the operative order and FSSAI notification.",ta:"இது உத்தரவு அமலாக்கம் குறித்த எச்சரிக்கை மட்டுமே; இறுதி அவமதிப்பு தீர்ப்பு அல்ல. நடைமுறையிலுள்ள நீதிமன்ற உத்தரவு மற்றும் FSSAI அறிவிப்பைச் சரிபார்க்காமல் அனைத்து உணவுப் பொருட்களிலும் குறிப்பிட்ட லேபிள் ஏற்கெனவே உள்ளது அல்லது உடனடியாக கட்டாயம் எனக் கூறக் கூடாது."},
  updates:[{n:1,date:"2026-12-11",type:"court",person:"mhc",text:{en:"The Madras High Court warned that it could initiate contempt proceedings against the FSSAI chairperson if its earlier direction on mandatory warning labels concerning micro/nano-plastic contamination was not implemented. The exact compliance deadline and the FSSAI's response should be established from the signed order and regulator's filings.",ta:"நுண்/நானோ பிளாஸ்டிக் மாசுபாடு குறித்த கட்டாய எச்சரிக்கை லேபிள் தொடர்பான முந்தைய உத்தரவை அமல்படுத்தாவிட்டால் FSSAI தலைவருக்கு எதிராக நீதிமன்ற அவமதிப்பு நடவடிக்கை தொடங்கப்படலாம் என சென்னை உயர் நீதிமன்றம் எச்சரித்தது. அமலாக்க காலக்கெடு மற்றும் FSSAI-யின் பதில் ஆகியவை கையொப்பமிட்ட உத்தரவு மற்றும் ஒழுங்குமுறை அமைப்பின் மனுக்களிலிருந்து உறுதிப்படுத்தப்பட வேண்டும்."},sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]}],
  questions:[
    {en:"What exact warning wording did the earlier court order require, and for which products?",ta:"முந்தைய நீதிமன்ற உத்தரவு எந்தச் சொற்றொடரிலான எச்சரிக்கையை, எந்தப் பொருட்களுக்கு கோரியது?"},
    {en:"What steps has FSSAI taken, and has it filed a compliance affidavit?",ta:"FSSAI என்ன நடவடிக்கைகள் எடுத்துள்ளது; அமலாக்கப் பிரமாணப் பத்திரம் தாக்கல் செய்துள்ளதா?"},
    {en:"What deadline and enforcement mechanism apply to manufacturers?",ta:"உற்பத்தியாளர்களுக்கு எந்தக் காலக்கெடும் அமலாக்க முறையும் பொருந்தும்?"}
  ],
  sources:[{n:"LiveLaw, Madras High Court Weekly Roundup, 14 December 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}]
});

/* Source-level activity: add only a dated record; no duplicate story page. */
if (typeof PERSON_ACTIVITIES !== "undefined") {
  PERSON_ACTIVITIES.push({
    person:"mhc", date:"2026-12-11", category:"Court order",
    text:{en:"The Madras High Court set aside the bail-bond acceptance orders concerning six police personnel accused in the Akash Delison custodial-death case because statutory victim-hearing safeguards had not been followed.",ta:"ஆகாஷ் டெலிசன் காவல் மரண வழக்கில் குற்றம் சாட்டப்பட்ட ஆறு காவல்துறையினரின் பிணைப் பத்திர உத்தரவுகளை, பாதிக்கப்பட்ட தரப்பைக் கேட்கும் சட்ட நடைமுறை பின்பற்றப்படாததால் சென்னை உயர் நீதிமன்றம் ரத்து செய்தது."},
    sources:[{n:"LiveLaw, Madras High Court Weekly Roundup",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-december-7-to-december-13-2026-562449"}],
    sourceType:"court_report", verification:"reported", storyIds:["akash-delison-custodial-death-bail-procedure"]
  });
}
