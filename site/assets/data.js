/* =====================================================
   2. DATA
   scope: "tn" (Tamil Nadu, needs district), "national" (India) or "world".
   For "national" and "world", add place:{en,ta}, for example the country or region.
   Every text field has {en, ta}.
   Quotes: {orig:"ta" or "en", en, ta, via}. orig = language of the published words.
   sources: [{n: publication name, u: link}]
   Numbers: every person has a fixed "num" (1001, 1002...). Every update has a fixed "n" inside its story (1, 2, 3...).
   Give new people and new updates the next unused number. Never reuse or change a number.
   added: the date a story was first put on 1value. Stories added in the last 7 days show a "New" tag and go to the top.
   photo (people) and image (stories): {src, credit, license, link}. Only photos you have the right to use. See README.
   People: add noindex:true for a private person or someone only accused, so search engines do not index their page.
   ===================================================== */
var DISTRICTS = {
  statewide:{en:"Statewide",ta:"மாநிலம் முழுவதும்"},
  karur:{en:"Karur",ta:"கரூர்"},
  chennai:{en:"Chennai",ta:"சென்னை"},
  madurai:{en:"Madurai",ta:"மதுரை"},
  thoothukudi:{en:"Thoothukudi",ta:"தூத்துக்குடி"},
  nilgiris:{en:"Nilgiris",ta:"நீலகிரி"},
  tiruchirappalli:{en:"Tiruchirappalli",ta:"திருச்சி"}
};

var PEOPLE = {
  perumal:{num:1001,slug:"perumal-murugan",kind:"writer",name:{en:"Perumal Murugan",ta:"பெருமாள் முருகன்"},detail:{en:"Tamil writer",ta:"தமிழ் எழுத்தாளர்"}},
  rajmohan:{num:1002,slug:"a-rajmohan",kind:"politician",name:{en:"A. Rajmohan",ta:"ஏ. ராஜ்மோகன்"},detail:{en:"TVK, School Education Minister",ta:"தவெக, பள்ளிக் கல்வித் துறை அமைச்சர்"}},
  paranthamen:{num:1003,slug:"i-paranthamen",kind:"politician",name:{en:"I. Paranthamen",ta:"இ. பரந்தாமன்"},detail:{en:"DMK, Joint Secretary of the Legal Wing",ta:"திமுக, சட்டப் பிரிவு இணைச் செயலாளர்"}},
  udhay:{num:1004,slug:"udhayanidhi-stalin",kind:"politician",name:{en:"Udhayanidhi Stalin",ta:"உதயநிதி ஸ்டாலின்"},detail:{en:"DMK, Leader of the Opposition",ta:"திமுக, எதிர்க்கட்சித் தலைவர்"}},
  eps:{num:1005,slug:"edappadi-k-palaniswami",kind:"politician",name:{en:"Edappadi K. Palaniswami",ta:"எடப்பாடி கே. பழனிசாமி"},detail:{en:"AIADMK, General Secretary",ta:"அதிமுக, பொதுச் செயலாளர்"}},
  ramasubbu:{num:1006,slug:"v-ramasubbu",kind:"lawyer",name:{en:"V. Ramasubbu",ta:"வ. ராமசுப்பு"},detail:{en:"Advocate from Tirunelveli district, petitioner",ta:"திருநெல்வேலி மாவட்ட வழக்கறிஞர், மனுதாரர்"}},
  palanivel:{num:1007,slug:"kps-palanivel-rajan",kind:"lawyer",name:{en:"K.P.S. Palanivel Rajan",ta:"கே.பி.எஸ். பழனிவேல் ராஜன்"},detail:{en:"Counsel for the petitioner",ta:"மனுதாரர் தரப்பு வழக்கறிஞர்"}},
  ag:{num:1008,slug:"vijay-narayan-advocate-general",kind:"lawyer",name:{en:"Vijay Narayan",ta:"விஜய் நாராயண்"},detail:{en:"Advocate General of Tamil Nadu",ta:"தமிழ்நாடு அரசு தலைமை வழக்கறிஞர் (அட்வகேட் ஜெனரல்)"}},
  madurai:{num:1009,slug:"madras-high-court-madurai-bench",kind:"court",name:{en:"Madurai Bench of the Madras High Court",ta:"சென்னை உயர் நீதிமன்ற மதுரைக் கிளை"},detail:{en:"Justices G.R. Swaminathan and M.D. Sumathi",ta:"நீதிபதிகள் ஜி.ஆர். சுவாமிநாதன், எம்.டி. சுமதி"}},
  mhc:{num:1010,slug:"madras-high-court",kind:"court",name:{en:"Madras High Court, Chennai",ta:"சென்னை உயர் நீதிமன்றம்"},detail:{en:"Principal seat",ta:"முதன்மை அமர்வு"}},
  dvac:{num:1011,slug:"dvac-tamil-nadu",kind:"agency",name:{en:"DVAC",ta:"லஞ்ச ஒழிப்புத் துறை"},detail:{en:"Directorate of Vigilance and Anti-Corruption, Tamil Nadu",ta:"லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம், தமிழ்நாடு"}},
  mohan:{num:1012,slug:"r-mohan-publisher",kind:"publisher",noindex:true,name:{en:"R. Mohan",ta:"ஆர். மோகன்"},detail:{en:"Proprietor, Agal Vilakku Publications. Status: accused, arrested on 16 Nov 2026. Not convicted.",ta:"உரிமையாளர், அகல் விளக்கு பதிப்பகம். நிலை: குற்றம் சாட்டப்பட்டவர், 16 நவ 2026 அன்று கைது. தண்டிக்கப்படவில்லை."}},
  vijay:{num:1013,slug:"c-joseph-vijay",kind:"politician",name:{en:"C. Joseph Vijay",ta:"சி. ஜோசப் விஜய்"},detail:{en:"TVK president. Chief Minister of Tamil Nadu since May 2026. Not named as an accused in the Karur FIR, as the Supreme Court noted on 7 Jul 2026.",ta:"தவெக தலைவர். மே 2026 முதல் தமிழ்நாடு முதலமைச்சர். கரூர் முதல் தகவல் அறிக்கையில் அவர் குற்றம் சாட்டப்பட்டவராகக் குறிப்பிடப்படவில்லை என 7 ஜூலை 2026 அன்று உச்ச நீதிமன்றம் குறிப்பிட்டது."}},
  stalin:{num:1014,slug:"mk-stalin",kind:"politician",name:{en:"M.K. Stalin",ta:"மு.க. ஸ்டாலின்"},detail:{en:"DMK president. Chief Minister of Tamil Nadu until May 2026.",ta:"திமுக தலைவர். மே 2026 வரை தமிழ்நாடு முதலமைச்சர்."}},
  bharathi:{num:1015,slug:"rs-bharathi",kind:"politician",name:{en:"R.S. Bharathi",ta:"ஆர்.எஸ். பாரதி"},detail:{en:"DMK, Organising Secretary",ta:"திமுக, அமைப்புச் செயலாளர்"}},
  senthil:{num:1016,slug:"v-senthil-balaji",kind:"politician",name:{en:"V. Senthil Balaji",ta:"வி. செந்தில் பாலாஜி"},detail:{en:"DMK, former minister",ta:"திமுக, முன்னாள் அமைச்சர்"}},
  singhvi:{num:1017,slug:"abhishek-manu-singhvi",kind:"lawyer",name:{en:"Abhishek Manu Singhvi",ta:"அபிஷேக் மனு சிங்வி"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"}},
  ahmadi:{num:1018,slug:"huzefa-ahmadi",kind:"lawyer",name:{en:"Huzefa Ahmadi",ta:"ஹுசேஃபா அஹமதி"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"}},
  thirumurugan:{num:1019,slug:"theeran-thirumurugan",kind:"lawyer",name:{en:"Theeran Thirumurugan",ta:"தீரன் திருமுருகன்"},detail:{en:"Advocate from Madurai, petitioner in a public interest case",ta:"மதுரை வழக்கறிஞர், பொதுநல வழக்கின் மனுதாரர்"}},
  sc:{num:1020,slug:"supreme-court-of-india",kind:"court",name:{en:"Supreme Court of India",ta:"இந்திய உச்ச நீதிமன்றம்"},detail:{en:"Orders and judgments",ta:"உத்தரவுகள் மற்றும் தீர்ப்புகள்"}},
  cbi:{num:1021,slug:"cbi",kind:"agency",name:{en:"CBI",ta:"சிபிஐ"},detail:{en:"Central Bureau of Investigation",ta:"மத்திய புலனாய்வுப் பிரிவு"}},
  veeramani:{num:1022,slug:"r-veeramani",kind:"company",noindex:true,name:{en:"R. Veeramani",ta:"ஆர். வீரமணி"},detail:{en:"Founder of Gem Granites. Status: accused in POCSO cases, arrested in August 2026. Not convicted.",ta:"ஜெம் கிரானைட்ஸ் நிறுவனர். நிலை: போக்சோ வழக்குகளில் குற்றம் சாட்டப்பட்டவர், ஆகஸ்ட் 2026இல் கைது. தண்டிக்கப்படவில்லை."}},
  nirmal:{num:1023,slug:"r-nirmal-kumar",kind:"politician",name:{en:"R. Nirmal Kumar",ta:"ஆர். நிர்மல் குமார்"},detail:{en:"TVK, Law Minister",ta:"தவெக, சட்டத் துறை அமைச்சர்"}},
  aadhav:{num:1024,slug:"aadhav-arjuna",kind:"politician",name:{en:"Aadhav Arjuna",ta:"ஆதவ் அர்ஜுனா"},detail:{en:"TVK, Public Works Minister",ta:"தவெக, பொதுப்பணித் துறை அமைச்சர்"}},
  elango:{num:1025,slug:"nr-elango",kind:"politician",name:{en:"N.R. Elango",ta:"என்.ஆர். இளங்கோ"},detail:{en:"DMK, Secretary of the Law Wing",ta:"திமுக, சட்டப் பிரிவுச் செயலாளர்"}},
  regupathy:{num:1026,slug:"s-regupathy",kind:"politician",name:{en:"S. Regupathy",ta:"எஸ். ரகுபதி"},detail:{en:"DMK MLA, former Law Minister",ta:"திமுக சட்டமன்ற உறுப்பினர், முன்னாள் சட்டத் துறை அமைச்சர்"}},
  shanmugam:{num:1027,slug:"p-shanmugam",kind:"politician",name:{en:"P. Shanmugam",ta:"பெ. சண்முகம்"},detail:{en:"CPI(M), State Secretary",ta:"சிபிஐ(எம்), மாநிலச் செயலாளர்"}},
  duraimurugan:{num:1028,slug:"duraimurugan",kind:"politician",name:{en:"Duraimurugan",ta:"துரைமுருகன்"},detail:{en:"DMK, General Secretary",ta:"திமுக, பொதுச் செயலாளர்"}},
  ed:{num:1031,slug:"enforcement-directorate",kind:"agency",name:{en:"Enforcement Directorate (ED)",ta:"அமலாக்கத் துறை"},detail:{en:"Central agency that investigates money laundering",ta:"பணமோசடி வழக்குகளை விசாரிக்கும் மத்திய அமைப்பு"}},
  tamilisai:{num:1032,slug:"tamilisai-soundararajan",kind:"politician",name:{en:"Tamilisai Soundararajan",ta:"தமிழிசை சௌந்தரராஜன்"},detail:{en:"BJP leader, former Governor of Telangana",ta:"பாஜக தலைவர், முன்னாள் தெலங்கானா ஆளுநர்"}},
  arlekar:{num:1033,slug:"rajendra-arlekar",kind:"official",name:{en:"Rajendra Arlekar",ta:"ராஜேந்திர அர்லேகர்"},detail:{en:"Governor of Tamil Nadu",ta:"தமிழ்நாடு ஆளுநர்"}},
  goyal:{num:1034,slug:"piyush-goyal",kind:"politician",name:{en:"Piyush Goyal",ta:"பியூஷ் கோயல்"},detail:{en:"BJP, Union Minister",ta:"பாஜக, மத்திய அமைச்சர்"}},
  modi:{num:1035,slug:"narendra-modi",kind:"politician",name:{en:"Narendra Modi",ta:"நரேந்திர மோடி"},detail:{en:"BJP, Prime Minister of India",ta:"பாஜக, இந்தியப் பிரதமர்"}},
  maduraisessions:{num:1036,slug:"first-additional-sessions-court-madurai",kind:"court",name:{en:"First Additional District and Sessions Court, Madurai",ta:"முதலாவது கூடுதல் மாவட்ட அமர்வு நீதிமன்றம், மதுரை"},detail:{en:"Trial court in the Sathankulam case",ta:"சாத்தான்குளம் வழக்கின் விசாரணை நீதிமன்றம்"}},
  nilgirissessions:{num:1037,slug:"nilgiris-district-sessions-court",kind:"court",name:{en:"Nilgiris District Sessions Court, Udhagamandalam",ta:"நீலகிரி மாவட்ட அமர்வு நீதிமன்றம், உதகமண்டலம்"},detail:{en:"Trial court in the Kodanad case",ta:"கொடநாடு வழக்கின் விசாரணை நீதிமன்றம்"}},
  cbcid:{num:1038,slug:"cb-cid-tamil-nadu",kind:"agency",name:{en:"CB-CID, Tamil Nadu Police",ta:"சிபிசிஐடி, தமிழ்நாடு காவல்துறை"},detail:{en:"Crime Branch, Criminal Investigation Department",ta:"குற்றப் புலனாய்வுத் துறை"}},
  ravisankar:{num:1039,slug:"m-ravisankar",kind:"politician",name:{en:"M. Ravisankar",ta:"எம். ரவிசங்கர்"},detail:{en:"TVK MLA from Thuraiyur, Deputy Speaker of the Tamil Nadu Assembly since May 2026",ta:"துறையூர் தவெக சட்டமன்ற உறுப்பினர், மே 2026 முதல் சட்டப்பேரவைத் துணைத் தலைவர்"}},
  annamalai:{num:1040,slug:"k-annamalai",kind:"politician",name:{en:"K. Annamalai",ta:"கே. அண்ணாமலை"},detail:{en:"Founder and chief of We The Leaders",ta:"'வி தி லீடர்ஸ்' நிறுவனர், தலைவர்"}},
  sitv:{num:1029,slug:"sit-veeramani-case",kind:"agency",name:{en:"Special Investigation Team (Veeramani case)",ta:"சிறப்புப் புலனாய்வுக் குழு (வீரமணி வழக்கு)"},detail:{en:"Four-member, all-woman team of the Tamil Nadu Police, formed on 24 Sept 2026",ta:"24 செப் 2026 அன்று அமைக்கப்பட்ட, தமிழ்நாடு காவல்துறையின் நான்கு பெண் அதிகாரிகள் கொண்ட குழு"}},
  pocsoche:{num:1030,slug:"special-pocso-court-chennai",kind:"court",name:{en:"Special Court for POCSO cases, Chennai",ta:"போக்சோ வழக்குகளுக்கான சிறப்பு நீதிமன்றம், சென்னை"},detail:{en:"Trial court for cases under the POCSO Act",ta:"போக்சோ சட்ட வழக்குகளை விசாரிக்கும் நீதிமன்றம்"}},
};

var S = {
  bs:{n:"Business Standard",u:"https://www.business-standard.com/india-news/ai-books-fake-authors-public-money-inside-tamil-nadu-s-library-scam-126111700384_1.html"},
  tnm:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/libraries-of-lies-the-tamil-nadu-scam-involving-fake-authors-stolen-isbns-and-ai-slop"},
  tnmFir:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/library-book-procurement-scam-madras-hc-tells-dvac-to-file-fir"},
  dtRaj:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/ai-book-scam-unfolds-in-more-libraries"},
  dtDmk:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/periyar-arivulagam-library-scam-dmk-says-questionable-books-bought-in-june"},
  south:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/battle-over-dubious-books-tvk-dmk-pass-the-buck-tn-govt-forms-panel-to-inspect-libraries/"},
  dc:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/strict-action-demanded-in-library-scam-2002649"},
  hindu:{n:"The Hindu (video)",u:"https://x.com/the_hindu/status/2119116990170411507"},
  bb:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/madras-high-court-orders-fir-over-fake-ai-generated-books-in-public-libraries"},
  etv10:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/agal-vilakku-publishing-house-bank-account-frozen-over-library-book-procurement-scam-madurai-bench-of-madras-hc-enn26111002873"},
  ll16:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-book-procurement-scam-white-paper-past-20-years-book-procedure-558670"},
  verd:{n:"Verdictum",u:"https://www.verdictum.in/madras-high-court/ramasubbu-v-k-gopal-ias-cont-pmd-no-3763-of-2026-libraries-book-procurement-scam-1625900"},
  ll20:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-book-procurement-scam-contempt-notice-ias-officers-559281"},
  etv20:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/tamil-nadu-library-book-procurement-row-madurai-bench-of-madras-hc-issues-notices-to-three-ias-officers-enn26112006333"}
};

var STORIES = [
 {
  id:"library-books", added:"2026-12-06", uid:"TN-2026-001", slug:"fake-ai-books-public-libraries", scope:"tn", district:"statewide", status:"court", court:"madurai",
  nextHearingText:{en:"About four weeks after 20 Nov 2026. Exact date not yet confirmed.",ta:"20 நவ 2026-லிருந்து சுமார் நான்கு வாரங்கள். சரியான தேதி இன்னும் உறுதிசெய்யப்படவில்லை."},
  title:{en:"Fake and AI-generated books in Tamil Nadu's public libraries",ta:"தமிழ்நாடு பொது நூலகங்களில் போலி, AI மூலம் உருவாக்கப்பட்ட நூல்கள்"},
  summary:{en:"Thousands of books with fictitious authors and false content, allegedly produced with AI, were bought for public libraries, starting with Periyar Arivulagam in Coimbatore. The TVK government blames the previous DMK government. The DMK denies it and says the books arrived after the TVK took office. The Madurai Bench of the High Court is hearing the case, and the DVAC has registered an FIR.",ta:"கற்பனையான ஆசிரியர்களுடனும் தவறான தகவல்களுடனும், AI மூலம் உருவாக்கப்பட்டதாகக் கூறப்படும் ஆயிரக்கணக்கான நூல்கள் பொது நூலகங்களுக்காக வாங்கப்பட்டன. இது கோயம்புத்தூர் பெரியார் அறிவுலகத்தில் தொடங்கியது. முந்தைய திமுக அரசே காரணம் என தவெக அரசு குற்றம் சாட்டுகிறது. திமுக இதை மறுத்து, தவெக ஆட்சிக்கு வந்த பிறகே நூல்கள் வந்தன என்கிறது. உயர் நீதிமன்ற மதுரைக் கிளை வழக்கை விசாரிக்கிறது; லஞ்ச ஒழிப்புத் துறை முதல் தகவல் அறிக்கை பதிவு செய்துள்ளது."},
  updates:[
   {n:1,date:"2026-11-06",type:"event",person:"perumal",role:{en:"Tamil writer",ta:"தமிழ் எழுத்தாளர்"},
    text:{en:"Publishes an essay on his platform Sindhai about books at Periyar Arivulagam, Coimbatore. He points to factual errors, doubtful publishers and authors, and possible AI-generated content, and identifies about 1,800 Agal Vilakku books and over 100 Phoenix books.",ta:"தனது 'சிந்தை' தளத்தில், கோயம்புத்தூர் பெரியார் அறிவுலகத்தில் உள்ள நூல்கள் குறித்துக் கட்டுரை வெளியிடுகிறார். தகவல் பிழைகள், சந்தேகத்துக்குரிய பதிப்பகங்கள் மற்றும் ஆசிரியர்கள், AI மூலம் உருவாக்கப்பட்டிருக்கக்கூடிய உள்ளடக்கம் ஆகியவற்றைச் சுட்டிக்காட்டி, சுமார் 1,800 அகல் விளக்கு நூல்களையும் 100-க்கும் மேற்பட்ட ஃபீனிக்ஸ் நூல்களையும் அடையாளம் காட்டுகிறார்."},
    sources:[S.bs,S.tnm]},
   {n:2,date:"2026-11-07",type:"reaction",person:"rajmohan",role:{en:"School Education Minister, TVK",ta:"பள்ளிக் கல்வித் துறை அமைச்சர், தவெக"},
    text:{en:"At a press meet at Anna Centenary Library, Chennai, he calls it India's first AI scam and blames the previous DMK government. He says the purchase order was issued on 14 February 2026 and payment was released on 14 March 2026, and announces a special committee to inspect other government libraries.",ta:"சென்னை அண்ணா நூற்றாண்டு நூலகத்தில் செய்தியாளர் சந்திப்பில், இதை இந்தியாவின் முதல் AI ஊழல் என்று கூறி, முந்தைய திமுக அரசைக் குற்றம் சாட்டுகிறார். கொள்முதல் ஆணை 14 பிப்ரவரி 2026 அன்று வழங்கப்பட்டதாகவும், 14 மார்ச் 2026 அன்று பணம் விடுவிக்கப்பட்டதாகவும் கூறி, பிற அரசு நூலகங்களை ஆய்வு செய்ய சிறப்புக் குழு அமைக்கப்படும் என அறிவிக்கிறார்."},
    quote:{orig:"en",via:{en:"As reported in English by DT Next",ta:"DT Next ஆங்கிலத்தில் வெளியிட்டபடி"},en:"The scam has unfolded in district libraries located in Cuddalore, Tirunelveli and Tiruchy. This is an AI scam done by the DMK, which the TVK government will thoroughly investigate.",ta:"இந்த ஊழல் கடலூர், திருநெல்வேலி, திருச்சி மாவட்ட நூலகங்களிலும் வெளிப்பட்டுள்ளது. இது திமுக செய்த AI ஊழல்; தவெக அரசு இதை முழுமையாக விசாரிக்கும்."},
    sources:[S.dtRaj,S.south]},
   {n:3,date:"2026-11-07",type:"reaction",person:"paranthamen",role:{en:"Joint Secretary, DMK Legal Wing",ta:"இணைச் செயலாளர், திமுக சட்டப் பிரிவு"},
    text:{en:"The DMK rejects the allegations. He points out that several disputed books carry library stamps dated June 2026, after the DMK left office, and writes to the DVAC alleging corruption by the TVK government in the purchase.",ta:"திமுக குற்றச்சாட்டுகளை மறுக்கிறது. சர்ச்சைக்குரிய பல நூல்களில், திமுக ஆட்சியிலிருந்து விலகிய பிறகான ஜூன் 2026 தேதியிட்ட நூலக முத்திரைகள் உள்ளன எனச் சுட்டிக்காட்டி, இந்தக் கொள்முதலில் தவெக அரசு ஊழல் செய்ததாக லஞ்ச ஒழிப்புத் துறைக்குக் கடிதம் எழுதுகிறார்."},
    sources:[S.dc,S.dtDmk]},
   {n:4,date:"2026-11-07",type:"reaction",person:"eps",role:{en:"General Secretary, AIADMK",ta:"பொதுச் செயலாளர், அதிமுக"},
    text:{en:"In a statement, he calls for an inquiry by a retired High Court judge and says whoever is responsible, from the TVK or the DMK, should be taken to task.",ta:"ஓய்வுபெற்ற உயர் நீதிமன்ற நீதிபதி தலைமையில் விசாரணை வேண்டும் என்றும், தவெக அல்லது திமுக என யார் பொறுப்பாக இருந்தாலும் நடவடிக்கை எடுக்கப்பட வேண்டும் என்றும் அறிக்கையில் கூறுகிறார்."},
    sources:[S.dc]},
   {n:5,date:"2026-11-08",type:"reaction",person:"udhay",role:{en:"Leader of the Opposition, DMK",ta:"எதிர்க்கட்சித் தலைவர், திமுக"},
    text:{en:"Denies large-scale irregularities in buying books and e-books for public libraries. He says he is 100% certain no such scam took place under the DMK government and that he is ready for a proper investigation, as reported by The Hindu.",ta:"பொது நூலகங்களுக்கான நூல்கள் மற்றும் மின்நூல்கள் கொள்முதலில் பெரிய அளவிலான முறைகேடுகள் நடந்ததை மறுக்கிறார். திமுக ஆட்சியில் அத்தகைய ஊழல் எதுவும் நடக்கவில்லை என 100% உறுதியாக இருப்பதாகவும், முறையான விசாரணைக்குத் தயார் என்றும் கூறுகிறார் (தி இந்து செய்தியின்படி)."},
    sources:[S.hindu]},
   {n:6,date:"2026-11-08",type:"event",
    text:{en:"Two research scholars allege discrepancies in ISBNs, authorship and prices in Phoenix books bought for the Kalaignar Centenary Library, Madurai, in 2022. Economist Jean Drèze denies writing a book published under his name.",ta:"2022-ல் மதுரை கலைஞர் நூற்றாண்டு நூலகத்துக்காக வாங்கப்பட்ட ஃபீனிக்ஸ் நூல்களில் ISBN, ஆசிரியர், விலை ஆகியவற்றில் முரண்பாடுகள் இருப்பதாக இரண்டு ஆய்வாளர்கள் குற்றம் சாட்டுகின்றனர். தன் பெயரில் வெளியான ஒரு நூலைத் தான் எழுதவில்லை எனப் பொருளாதார அறிஞர் ஜீன் டிரேஸ் மறுக்கிறார்."},
    sources:[S.tnm,S.bs]},
   {n:7,date:"2026-11-09",type:"event",
    text:{en:"Writers, publishers, researchers and academics, including former judge D. Hariparandhaman, issue a joint statement. They say 1,800 to 2,000 books are allegedly fake and demand an independent inquiry, the procurement records and an audit of libraries. More than 160 people signed, according to Business Standard.",ta:"முன்னாள் நீதிபதி டி. அரிபரந்தாமன் உள்ளிட்ட எழுத்தாளர்கள், பதிப்பாளர்கள், ஆய்வாளர்கள், கல்வியாளர்கள் கூட்டறிக்கை வெளியிடுகின்றனர். 1,800 முதல் 2,000 நூல்கள் போலியானவை எனக் கூறி, சுயாதீன விசாரணை, கொள்முதல் ஆவணங்கள், நூலகத் தணிக்கை ஆகியவற்றைக் கோருகின்றனர். பிசினஸ் ஸ்டாண்டர்டு செய்தியின்படி 160-க்கும் மேற்பட்டோர் கையெழுத்திட்டுள்ளனர்."},
    sources:[S.tnm,S.bs]},
   {n:8,date:"2026-11-10",type:"court",person:"madurai",
    text:{en:"Hearing on a contempt petition alleging that the court's June 2024 order on transparent book procurement was not followed. Justice G.R. Swaminathan remarks that \"heads must roll\".",ta:"வெளிப்படையான நூல் கொள்முதல் குறித்த ஜூன் 2024 உத்தரவு பின்பற்றப்படவில்லை எனக் கூறும் நீதிமன்ற அவமதிப்பு மனு மீதான விசாரணை. \"heads must roll\" (பொறுப்பானவர்கள் பதவி இழக்க வேண்டும்) என நீதிபதி ஜி.ஆர். சுவாமிநாதன் கருத்து தெரிவிக்கிறார்."},
    sides:[
     {person:"ramasubbu",side:{en:"Petitioner",ta:"மனுதாரர்"},text:{en:"Alleges that books were bought for libraries in Coimbatore, Trichy, Salem, Cuddalore and Tirunelveli without following the court's guidelines.",ta:"நீதிமன்ற வழிகாட்டுதல்களைப் பின்பற்றாமல் கோயம்புத்தூர், திருச்சி, சேலம், கடலூர், திருநெல்வேலி நூலகங்களுக்கு நூல்கள் வாங்கப்பட்டதாகக் குற்றம் சாட்டுகிறார்."}},
     {side:{en:"For the state (government counsel)",ta:"அரசு சார்பில் (அரசு வழக்கறிஞர்)"},text:{en:"\"The government is currently conducting an inquiry into this matter. We will submit full details regarding the book procurement by tomorrow.\" (as reported by ETV Bharat)",ta:"\"அரசு இது குறித்து விசாரணை நடத்தி வருகிறது. நூல் கொள்முதல் குறித்த முழு விவரங்களை நாளை சமர்ப்பிப்போம்.\" (ETV பாரத் ஆங்கிலச் செய்தியின் மொழிபெயர்ப்பு)"}}
    ],
    result:{en:"The court directs the DVAC to register an FIR, orders the bank accounts of Agal Vilakku Publication and its proprietor frozen, and directs disciplinary action, including suspension of the officials involved. Adjourned to 11 Nov.",ta:"லஞ்ச ஒழிப்புத் துறை முதல் தகவல் அறிக்கை பதிவு செய்ய வேண்டும், அகல் விளக்கு பதிப்பகம் மற்றும் அதன் உரிமையாளரின் வங்கிக் கணக்குகள் முடக்கப்பட வேண்டும், சம்பந்தப்பட்ட அதிகாரிகள் மீது பணியிடைநீக்கம் உள்ளிட்ட ஒழுங்கு நடவடிக்கை எடுக்கப்பட வேண்டும் என நீதிமன்றம் உத்தரவிடுகிறது. விசாரணை நவம்பர் 11-க்கு ஒத்திவைப்பு."},
    sources:[S.bb,S.etv10,S.tnmFir]},
   {n:9,date:"2026-11-10",type:"reaction",person:"rajmohan",role:{en:"School Education Minister, TVK",ta:"பள்ளிக் கல்வித் துறை அமைச்சர், தவெக"},
    text:{en:"Says all existing book procurement orders will be cancelled and a new procurement policy will be framed.",ta:"தற்போதுள்ள அனைத்து நூல் கொள்முதல் ஆணைகளும் ரத்து செய்யப்படும் என்றும், புதிய கொள்முதல் கொள்கை வகுக்கப்படும் என்றும் கூறுகிறார்."},
    sources:[S.tnm]},
   {n:10,date:"2026-11-11",type:"court",person:"madurai",
    text:{en:"The bench gives the DVAC four days to register the FIR and orders the Director of Public Libraries to submit the names of the officials responsible by 16 Nov.",ta:"முதல் தகவல் அறிக்கை பதிவு செய்ய லஞ்ச ஒழிப்புத் துறைக்கு நான்கு நாட்கள் அவகாசம் அளித்து, பொறுப்பான அதிகாரிகளின் பெயர்களை நவம்பர் 16-க்குள் சமர்ப்பிக்க பொது நூலக இயக்குநருக்கு அமர்வு உத்தரவிடுகிறது."},
    sources:[S.tnm]},
   {n:11,date:"2026-11-11",type:"court",person:"paranthamen",role:{en:"Joint Secretary, DMK Legal Wing",ta:"இணைச் செயலாளர், திமுக சட்டப் பிரிவு"},
    text:{en:"Files a petition in the Madras High Court, Chennai, seeking a DVAC probe into an alleged ₹50 crore misappropriation.",ta:"சுமார் ₹50 கோடி முறைகேடு குறித்து லஞ்ச ஒழிப்புத் துறை விசாரணை கோரி, சென்னை உயர் நீதிமன்றத்தில் மனு தாக்கல் செய்கிறார்."},
    sources:[S.tnm]},
   {n:12,date:"2026-11-14",type:"document",
    text:{en:"Statewide audit: 70,674 books have been removed from public libraries so far, as reported by The News Minute. About 3,000 suspect books at Periyar Arivulagam are boxed and sealed.",ta:"மாநில அளவிலான தணிக்கை: இதுவரை 70,674 நூல்கள் பொது நூலகங்களிலிருந்து அகற்றப்பட்டுள்ளன (தி நியூஸ் மினிட் செய்தியின்படி). பெரியார் அறிவுலகத்தில் சந்தேகத்துக்குரிய சுமார் 3,000 நூல்கள் பெட்டிகளில் அடைத்து முத்திரையிடப்பட்டுள்ளன."},
    sources:[S.tnm]},
   {n:13,date:"2026-11-15",type:"document",person:"dvac",mentions:["mohan"],
    text:{en:"The DVAC registers an FIR naming publisher R. Mohan and unidentified public servants. The same day, the government suspends five senior officials of the Directorate of Public Libraries, and 1,063 books are sealed across 162 Chennai city libraries.",ta:"பதிப்பாளர் ஆர். மோகன் மற்றும் அடையாளம் தெரியாத அரசு ஊழியர்கள் பெயரில் லஞ்ச ஒழிப்புத் துறை முதல் தகவல் அறிக்கை பதிவு செய்கிறது. அதே நாளில், பொது நூலக இயக்ககத்தின் ஐந்து மூத்த அதிகாரிகளை அரசு பணியிடைநீக்கம் செய்கிறது. சென்னை நகரின் 162 நூலகங்களில் 1,063 நூல்கள் முத்திரையிடப்படுகின்றன."},
    sources:[S.bs]},
   {n:14,date:"2026-11-16",type:"event",person:"dvac",mentions:["mohan"],
    text:{en:"The DVAC arrests R. Mohan and searches seven locations. The FIR alleges he ran Agal Vilakku and Phoenix from the same address, submitted 2,339 and 99 titles respectively, and that the two publishers received about ₹1.74 crore. It alleges the books were generated from online sources, including ChatGPT, under fictitious authors. He is accused; the charges have not been proven.",ta:"லஞ்ச ஒழிப்புத் துறை ஆர். மோகனைக் கைது செய்து, ஏழு இடங்களில் சோதனை நடத்துகிறது. அவர் அகல் விளக்கு, ஃபீனிக்ஸ் ஆகிய இரு பதிப்பகங்களையும் ஒரே முகவரியிலிருந்து நடத்தியதாகவும், முறையே 2,339 மற்றும் 99 தலைப்புகளைச் சமர்ப்பித்ததாகவும், இரு பதிப்பகங்களுக்கும் சுமார் ₹1.74 கோடி வழங்கப்பட்டதாகவும் முதல் தகவல் அறிக்கை கூறுகிறது. ChatGPT உள்ளிட்ட இணைய மூலங்களிலிருந்து, கற்பனையான ஆசிரியர் பெயர்களில் நூல்கள் உருவாக்கப்பட்டதாகவும் அது குற்றம் சாட்டுகிறது. அவர் குற்றம் சாட்டப்பட்டவர் மட்டுமே; குற்றச்சாட்டுகள் நிரூபிக்கப்படவில்லை."},
    sources:[S.bs]},
   {n:15,date:"2026-11-16",type:"court",person:"madurai",
    text:{en:"The bench asks the government for a detailed probe and a white paper on how books were bought over the last 20 years and more, and for an affidavit on whether library cess was credited and how it was spent. It observes that custodial interrogation of the bogus publishers is necessary, and says it will close the contempt petition once a binding procedure is issued as a Government Order.",ta:"கடந்த 20 ஆண்டுகளுக்கும் மேலாக நூல்கள் எவ்வாறு வாங்கப்பட்டன என்பது குறித்து விரிவான விசாரணையும் வெள்ளை அறிக்கையும், நூலக வரி வரவு வைக்கப்பட்டதா, எவ்வாறு செலவிடப்பட்டது என்பது குறித்த பிரமாணப் பத்திரமும் அரசிடம் அமர்வு கோருகிறது. போலிப் பதிப்பாளர்களைக் காவலில் வைத்து விசாரிப்பது அவசியம் என்றும், கட்டாய நடைமுறை அரசாணையாக வெளியிடப்பட்டவுடன் அவமதிப்பு மனு முடித்து வைக்கப்படும் என்றும் கூறுகிறது."},
    quote:{orig:"en",via:{en:"From the court's remarks, as reported by LiveLaw",ta:"நீதிமன்றக் கருத்து, LiveLaw வெளியிட்டபடி"},en:"The scam has shaken the conscience of the people of Tamil Nadu. Their faith in the system must be restored.",ta:"இந்த ஊழல் தமிழ்நாட்டு மக்களின் மனசாட்சியை உலுக்கியுள்ளது. அமைப்பின் மீதான அவர்களின் நம்பிக்கை மீட்டெடுக்கப்பட வேண்டும்."},
    sides:[
     {person:"palanivel",side:{en:"For the petitioner",ta:"மனுதாரர் சார்பில்"},text:{en:"Appeared for the petitioner.",ta:"மனுதாரர் சார்பில் ஆஜரானார்."}},
     {person:"ag",side:{en:"For the state",ta:"அரசு சார்பில்"},text:{en:"Appeared for the state, along with the State Public Prosecutor.",ta:"அரசு குற்றவியல் வழக்கறிஞருடன் அரசு சார்பில் ஆஜரானார்."}}
    ],
    result:{en:"Next hearing on 20 Nov.",ta:"அடுத்த விசாரணை நவம்பர் 20."},
    sources:[S.ll16,S.verd]},
   {n:16,date:"2026-11-19",type:"court",person:"mhc",
    text:{en:"A single judge in Chennai hearing the DMK Legal Wing's petition for an FIR decides to wait for the Madurai Bench's decision.",ta:"திமுக சட்டப் பிரிவின் மனுவை விசாரித்த சென்னை உயர் நீதிமன்றத் தனி நீதிபதி, மதுரைக் கிளையின் முடிவுக்காகக் காத்திருக்க முடிவு செய்கிறார்."},
    sources:[S.ll20]},
   {n:17,date:"2026-11-20",type:"court",person:"madurai",
    text:{en:"The bench issues contempt notices to senior IAS officers, including the Principal Secretary of the School Education Department and a former Director of Public Libraries, and says people at the top should take responsibility. Officials facing departmental action may file their own petitions.",ta:"பள்ளிக் கல்வித் துறை முதன்மைச் செயலாளர், முன்னாள் பொது நூலக இயக்குநர் உள்ளிட்ட மூத்த ஐஏஎஸ் அதிகாரிகளுக்கு நீதிமன்ற அவமதிப்பு நோட்டீஸ் அனுப்பி, உயர் பொறுப்பில் உள்ளவர்கள் பொறுப்பேற்க வேண்டும் என அமர்வு கூறுகிறது. துறை நடவடிக்கைக்கு உள்ளான அதிகாரிகள் தனித்தனியே மனு தாக்கல் செய்யலாம்."},
    result:{en:"Adjourned by four weeks. The bench sought all records of book purchases.",ta:"விசாரணை நான்கு வாரங்களுக்கு ஒத்திவைப்பு. நூல் கொள்முதல் தொடர்பான அனைத்து ஆவணங்களையும் அமர்வு கோரியது."},
    sources:[S.ll20,S.etv20]}
  ],
  questions:[
   {status:"open",q:{en:"When were the disputed books actually bought: under the DMK government, as the minister says (order in Feb 2026, payment in Mar 2026), or after June 2026, as the DMK says (library stamp dates)?",ta:"சர்ச்சைக்குரிய நூல்கள் உண்மையில் எப்போது வாங்கப்பட்டன? அமைச்சர் கூறுவது போல் திமுக ஆட்சியிலா (பிப் 2026 ஆணை, மார்ச் 2026 பணம்), அல்லது திமுக கூறுவது போல் ஜூன் 2026-க்குப் பிறகா (நூலக முத்திரை தேதிகள்)?"}},
   {status:"open",q:{en:"Who added titles that were outside the Books Recommendation Committee's list?",ta:"நூல் பரிந்துரைக் குழுவின் பட்டியலில் இல்லாத தலைப்புகளைச் சேர்த்தது யார்?"}},
   {status:"open",q:{en:"Has the government filed the white paper on 20 years of book procurement?",ta:"20 ஆண்டு நூல் கொள்முதல் குறித்த வெள்ளை அறிக்கையை அரசு தாக்கல் செய்ததா?"}},
   {status:"open",q:{en:"How has the library cess been spent?",ta:"நூலக வரி எவ்வாறு செலவிடப்பட்டது?"}},
   {status:"open",q:{en:"Will any public money be recovered?",ta:"பொதுப் பணம் ஏதேனும் மீட்கப்படுமா?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-11-07",status:"pending",what:{en:"A special committee to inspect books in all government libraries",ta:"அனைத்து அரசு நூலகங்களிலும் நூல்களை ஆய்வு செய்ய சிறப்புக் குழு"},note:{en:"A statewide audit is under way. 70,674 books removed by mid-November, according to The News Minute.",ta:"மாநில அளவிலான தணிக்கை நடைபெறுகிறது. நவம்பர் நடுப்பகுதி வரை 70,674 நூல்கள் அகற்றப்பட்டன (தி நியூஸ் மினிட்)."}},
   {by:"rajmohan",announced:"2026-11-10",status:"pending",what:{en:"Cancel existing procurement orders and frame a new procurement policy",ta:"தற்போதைய கொள்முதல் ஆணைகளை ரத்து செய்து புதிய கொள்முதல் கொள்கை வகுத்தல்"},note:{en:"The court wants the new procedure issued as a binding Government Order.",ta:"புதிய நடைமுறை கட்டாய அரசாணையாக வெளியிடப்பட வேண்டும் என நீதிமன்றம் விரும்புகிறது."}}
  ],
  documents:[
   {date:"2026-11-10",url:S.bb.u,title:{en:"Order directing an FIR and freezing of accounts (report by Bar and Bench)",ta:"முதல் தகவல் அறிக்கை, கணக்கு முடக்க உத்தரவு (Bar and Bench செய்தி)"}},
   {date:"2026-11-16",url:S.verd.u,title:{en:"Order seeking a white paper and library cess details (report by Verdictum)",ta:"வெள்ளை அறிக்கை, நூலக வரி விவரங்கள் கோரும் உத்தரவு (Verdictum செய்தி)"}},
   {date:"2026-11-20",url:S.ll20.u,title:{en:"Contempt notices to senior officials (report by LiveLaw)",ta:"மூத்த அதிகாரிகளுக்கு அவமதிப்பு நோட்டீஸ் (LiveLaw செய்தி)"}}
  ],
  related:[]
 }
];

var K = {
  tribune:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/karur-stampede-sc-to-pronounce-order-on-monday-on-petitions-seeking-independent-probe/amp"},
  oneindia:{n:"Oneindia",u:"https://www.oneindia.com/chennai/karur-stampede-timeline-how-a-tvk-rally-turned-deadly-what-followed-7890475.html"},
  dh27:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/karur-stampede-supreme-court-orders-cbi-probe-3762239"},
  llSit:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/vijay-tvk-sit-karur-stampede-lack-of-remorse-305795"},
  tnmSit:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/no-remorse-madras-hc-slams-vijay-tvk-over-karur-stampede-forms-sit"},
  printSit:{n:"ThePrint",u:"https://theprint.in/india/karur-stampede-madras-hc-forms-sit-directs-local-police-to-submit-all-documents-to-team/2756714"},
  dh10:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fkarur-stampede-unable-to-understand-how-this-order-was-passed-supreme-court-reserves-order-on-tvks-plea-challenging-madras-hc-order-to-set-up-sit-3759631"},
  llCbi:{n:"LiveLaw",u:"https://www.livelaw.in/amp/top-stories/supreme-court-orders-cbi-investigation-into-karur-stampede-retired-sc-judge-to-monitor-probe-306666"},
  air:{n:"All India Radio",u:"https://www.newsonair.gov.in/supreme-court-orders-a-cbi-inquiry-into-the-karur-stampede"},
  mano:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2025/10/13/karur-stampede-cbi-investigation-supreme-court.html"},
  em:{n:"Eastern Mirror (IANS)",u:"https://www.easternmirrornagaland.com/karur-stampede-case-cbi-completes-probe-to-file-chargesheet-soon"},
  avenue:{n:"Avenue Mail",u:"https://avenuemail.in/karur-stampede-cbi-completes-probe-chargesheet/"},
  wikiAA:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/Aadhav_Arjuna"},
  dtJul:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/sc-to-hear-on-july-7-plea-alleging-active-influencing-of-witnesses-in-karur-stampede-case"},
  verdJul:{n:"Verdictum",u:"https://www.verdictum.in/amp/supreme-court/refuses-application-seeking-restrain-tamil-nadu-cm-vijay-meeting-karur-stampede-victims-1617274"},
  asiaJul:{n:"Asianet Newsable",u:"https://newsable.asianetnews.com/india/karur-stampede-sc-refuses-dmk-plea-on-witness-tampering-claims-articleshow-tl5cglv"},
  dcJul:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/dmk-urges-sc-appointed-panel-to-prevent-witness-tampering-during-cms-karur-visit-1969585"},
  pioneer:{n:"The Pioneer (PTI)",u:"https://dailypioneer.com/news/slug-lite/madras-hc-quashes-govt-order-on-jobs-for-kin-of-karur-victims-says-it-will-open-floodgates?year=2026"},
  tnmJobs:{n:"The News Minute",u:"https://thenewsminute.com/tamil-nadu/madras-hc-strikes-down-tn-order-granting-jobs-to-karur-stampede-victims-families"},
  llJobs:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-karur-stampede-compassionate-appointment-go-set-aside-543066"},
  bbJobs:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/madras-high-court-quashes-government-jobs-given-to-karur-stampede-victims-families"},
  southJobs:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/madras-hc-quashes-tamil-nadu-govt-order-granting-jobs-to-karur-stampede-victims-families/"},
  tnmStay:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/should-govt-not-give-employment-supreme-court-stays-hc-order-on-jobs-for-karur-stampede-victims"},
  verdStay:{n:"Verdictum",u:"https://www.verdictum.in/app-lite/supreme-court/order-of-hc-on-govt-jobs-to-relatives-of-karur-stampede-victims-1619866?hasShare=1"},
  nbStay:{n:"NewsBytes",u:"https://www.newsbytesapp.com/news/india/sc-clears-jobs-for-karur-victims-by-vijay-government/story"}
};

STORIES.push({
  id:"karur-stampede", added:"2026-12-06", uid:"TN-2026-002", slug:"karur-stampede-tvk-rally", scope:"tn", district:"karur", status:"court", court:"sc",
  nextStepText:{en:"The CBI's chargesheet is reportedly due on 7 Dec 2026 before the Chief Judicial Magistrate Court, Tiruchirappalli. Not officially confirmed.",ta:"சிபிஐ குற்றப்பத்திரிகை 7 டிச 2026 அன்று திருச்சி தலைமை நீதித்துறை நடுவர் நீதிமன்றத்தில் தாக்கல் செய்யப்படும் எனத் தகவல். அதிகாரப்பூர்வமாக உறுதிசெய்யப்படவில்லை."},
  title:{en:"Karur stampede at a TVK rally: 41 dead, CBI probe",ta:"தவெக பேரணியில் கரூர் கூட்ட நெரிசல்: 41 பேர் உயிரிழப்பு, சிபிஐ விசாரணை"},
  summary:{en:"On 27 September 2025, 41 people, including nine children, died in a crush at a TVK rally in Karur addressed by Vijay, who is now Chief Minister. The Supreme Court handed the probe to the CBI under a committee led by a retired judge. Two courts have disagreed over government jobs for the families. The CBI has finished its investigation, and a chargesheet is expected.",ta:"27 செப்டம்பர் 2025 அன்று, தற்போதைய முதலமைச்சர் விஜய் உரையாற்றிய கரூர் தவெக பேரணியில் ஏற்பட்ட கூட்ட நெரிசலில் ஒன்பது குழந்தைகள் உட்பட 41 பேர் உயிரிழந்தனர். ஓய்வுபெற்ற நீதிபதி தலைமையிலான குழுவின் கண்காணிப்பில் விசாரணையை உச்ச நீதிமன்றம் சிபிஐயிடம் ஒப்படைத்தது. குடும்பங்களுக்கான அரசு வேலைகள் குறித்து இரு நீதிமன்றங்கள் மாறுபட்ட முடிவுகளை எடுத்துள்ளன. சிபிஐ விசாரணையை முடித்துள்ளது; குற்றப்பத்திரிகை எதிர்பார்க்கப்படுகிறது."},
  updates:[
   {n:1,date:"2025-09-27",type:"event",
    text:{en:"A crowd crush at a TVK campaign rally in Velusamypuram, Karur, addressed by party president Vijay. Police said about 27,000 people attended against the 10,000 expected. Vijay arrived more than seven hours late. 41 people died, including nine children, and more than 100 were injured.",ta:"கரூர் வேலுசாமிபுரத்தில் கட்சித் தலைவர் விஜய் உரையாற்றிய தவெக பிரச்சாரப் பேரணியில் கூட்ட நெரிசல். எதிர்பார்க்கப்பட்ட 10,000 பேருக்குப் பதிலாக சுமார் 27,000 பேர் கூடியதாகக் காவல்துறை தெரிவித்தது. விஜய் ஏழு மணி நேரத்துக்கும் மேல் தாமதமாக வந்தார். ஒன்பது குழந்தைகள் உட்பட 41 பேர் உயிரிழந்தனர்; 100-க்கும் மேற்பட்டோர் காயமடைந்தனர்."},
    sources:[K.tribune,K.oneindia,K.dh27]},
   {n:2,date:"2025-09-28",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},
    text:{en:"Announces ₹10 lakh for each bereaved family and ₹1 lakh for each injured person. The state also sets up a one-member inquiry commission headed by retired High Court judge Aruna Jagadeesan.",ta:"உயிரிழந்தோர் குடும்பத்துக்குத் தலா ₹10 லட்சமும், காயமடைந்தோருக்குத் தலா ₹1 லட்சமும் அறிவிக்கிறார். ஓய்வுபெற்ற உயர் நீதிமன்ற நீதிபதி அருணா ஜெகதீசன் தலைமையில் ஒருநபர் விசாரணை ஆணையத்தையும் அரசு அமைக்கிறது."},
    sources:[K.oneindia]},
   {n:3,date:"2025-10-03",type:"court",person:"mhc",
    text:{en:"Justice N. Senthilkumar forms a Special Investigation Team under Inspector General Asra Garg and criticises the TVK leadership for leaving the site after the crush. The same day, the Madurai Bench refuses anticipatory bail to two senior TVK functionaries named in the FIR and declines a CBI probe.",ta:"நீதிபதி என். செந்தில்குமார், ஐஜி அஸ்ரா கர்க் தலைமையில் சிறப்புப் புலனாய்வுக் குழுவை அமைத்து, நெரிசலுக்குப் பிறகு இடத்தை விட்டுச் சென்றதற்காக தவெக தலைமையை விமர்சிக்கிறார். அதே நாளில், முதல் தகவல் அறிக்கையில் பெயரிடப்பட்ட இரண்டு மூத்த தவெக நிர்வாகிகளுக்கு மதுரைக் கிளை முன்ஜாமீன் மறுத்து, சிபிஐ விசாரணைக் கோரிக்கையையும் நிராகரிக்கிறது."},
    quote:{orig:"en",via:{en:"From the court, as reported by The News Minute",ta:"நீதிமன்றக் கருத்து, தி நியூஸ் மினிட் வெளியிட்டபடி"},en:"The court cannot close its eyes nor remain a mute spectator or shirk its responsibility.",ta:"நீதிமன்றம் கண்களை மூடிக்கொள்ளவோ, ஊமைப் பார்வையாளராக இருக்கவோ, தன் பொறுப்பிலிருந்து நழுவவோ முடியாது."},
    sources:[K.llSit,K.tnmSit,K.printSit]},
   {n:4,date:"2025-10-10",type:"court",person:"sc",
    text:{en:"The Supreme Court hears the TVK's challenge to the High Court's SIT order, questions how that order was passed, and reserves its decision.",ta:"உயர் நீதிமன்றத்தின் சிறப்புப் புலனாய்வுக் குழு உத்தரவுக்கு எதிரான தவெக மனுவை உச்ச நீதிமன்றம் விசாரித்து, அந்த உத்தரவு எவ்வாறு பிறப்பிக்கப்பட்டது எனக் கேள்வி எழுப்பி, முடிவை ஒத்திவைக்கிறது."},
    sides:[{side:{en:"For the TVK (petitioner)",ta:"தவெக சார்பில் (மனுதாரர்)"},text:{en:"Argued that the High Court's strong observations against the party caused severe prejudice to it and its office-bearers.",ta:"கட்சிக்கு எதிரான உயர் நீதிமன்றத்தின் கடுமையான கருத்துகள், கட்சிக்கும் நிர்வாகிகளுக்கும் கடும் பாதிப்பை ஏற்படுத்தியதாக வாதிட்டது."}}],
    sources:[K.dh10]},
   {n:5,date:"2025-10-13",type:"court",person:"sc",
    text:{en:"The Supreme Court orders a CBI investigation, saying the incident has \"shaken the national conscience\". A three-member committee headed by retired Justice Ajay Rastogi will supervise it, and the state's SIT and inquiry commission are suspended. The court also asks why the TVK was allowed to hold the rally at a venue where the AIADMK had been refused permission.",ta:"இந்தச் சம்பவம் \"தேசத்தின் மனசாட்சியை உலுக்கியுள்ளது\" எனக் கூறி, சிபிஐ விசாரணைக்கு உச்ச நீதிமன்றம் உத்தரவிடுகிறது. ஓய்வுபெற்ற நீதிபதி அஜய் ரஸ்தோகி தலைமையிலான மூவர் குழு அதைக் கண்காணிக்கும்; மாநில அரசின் சிறப்புப் புலனாய்வுக் குழுவும் விசாரணை ஆணையமும் நிறுத்திவைக்கப்படுகின்றன. அதிமுகவுக்கு அனுமதி மறுக்கப்பட்ட அதே இடத்தில் தவெகவுக்கு எப்படி அனுமதி வழங்கப்பட்டது எனவும் நீதிமன்றம் கேட்கிறது."},
    result:{en:"The CBI must file monthly reports with the supervisory committee.",ta:"சிபிஐ மாதந்தோறும் கண்காணிப்புக் குழுவிடம் அறிக்கை சமர்ப்பிக்க வேண்டும்."},
    sources:[K.llCbi,K.air,K.mano,K.oneindia]},
   {n:6,date:"2025-10-13",type:"reaction",person:"vijay",role:{en:"TVK president",ta:"தவெக தலைவர்"},
    text:{en:"After the Supreme Court order, says he hopes \"justice will prevail\", as reported by Oneindia.",ta:"உச்ச நீதிமன்ற உத்தரவுக்குப் பிறகு, \"நீதி வெல்லும்\" என நம்புவதாகக் கூறுகிறார் (ஒன்இந்தியா செய்தியின்படி)."},
    sources:[K.oneindia]},
   {n:7,date:"2026-01-12",type:"event",person:"cbi",mentions:["vijay"],
    text:{en:"Vijay appears before the CBI for questioning. He appears again on 19 January.",ta:"விஜய் விசாரணைக்காக சிபிஐ முன் ஆஜராகிறார். ஜனவரி 19 அன்று மீண்டும் ஆஜராகிறார்."},
    sources:[K.em]},
   {n:8,date:"2026-03-15",type:"event",person:"cbi",mentions:["vijay","senthil"],
    text:{en:"Vijay is questioned a third time, after seeking to postpone a 10 March summons because of election commitments. On 17 March, former minister V. Senthil Balaji is summoned to New Delhi for questioning.",ta:"தேர்தல் பணிகளைக் காரணம் காட்டி மார்ச் 10 அழைப்பாணையைத் தள்ளிவைக்கக் கோரிய பிறகு, விஜய் மூன்றாவது முறையாக விசாரிக்கப்படுகிறார். மார்ச் 17 அன்று முன்னாள் அமைச்சர் வி. செந்தில் பாலாஜி விசாரணைக்காக டெல்லிக்கு அழைக்கப்படுகிறார்."},
    sources:[K.em]},
   {n:9,date:"2026-05-10",type:"event",mentions:["vijay"],
    text:{en:"After the April 2026 Assembly election, the TVK forms the government and Vijay becomes Chief Minister. The CBI investigation, paused during the election, resumes in June.",ta:"ஏப்ரல் 2026 சட்டமன்றத் தேர்தலுக்குப் பிறகு தவெக ஆட்சி அமைக்கிறது; விஜய் முதலமைச்சராகிறார். தேர்தல் காலத்தில் நிறுத்தப்பட்ட சிபிஐ விசாரணை ஜூனில் மீண்டும் தொடங்குகிறது."},
    sources:[K.em,K.wikiAA]},
   {n:10,date:"2026-07-07",type:"court",person:"sc",
    text:{en:"The Supreme Court refuses to entertain a DMK application alleging that TVK ministers were influencing witnesses, which sought to restrain the Chief Minister from meeting victims' families. It notes that Vijay is not named as an accused in the FIR and that the applicant can approach the supervisory committee. The application is withdrawn.",ta:"தவெக அமைச்சர்கள் சாட்சிகளைப் பாதிப்பதாகக் கூறி, பாதிக்கப்பட்ட குடும்பங்களை முதலமைச்சர் சந்திப்பதைத் தடுக்கக் கோரிய திமுக மனுவை ஏற்க உச்ச நீதிமன்றம் மறுக்கிறது. முதல் தகவல் அறிக்கையில் விஜய் குற்றம் சாட்டப்பட்டவராகப் பெயரிடப்படவில்லை என்றும், மனுதாரர் கண்காணிப்புக் குழுவை அணுகலாம் என்றும் குறிப்பிடுகிறது. மனு திரும்பப் பெறப்படுகிறது."},
    sides:[{person:"bharathi",side:{en:"Applicant",ta:"மனுதாரர்"},text:{en:"Represented by Senior Advocate Huzefa Ahmadi, who told the court that witnesses were being \"actively influenced\" by ministers.",ta:"மூத்த வழக்கறிஞர் ஹுசேஃபா அஹமதி வாதிட்டார்; அமைச்சர்களால் சாட்சிகள் \"தீவிரமாகப் பாதிக்கப்படுகின்றனர்\" என நீதிமன்றத்தில் தெரிவித்தார்."}}],
    sources:[K.verdJul,K.asiaJul,K.dtJul]},
   {n:11,date:"2026-07-09",type:"reaction",person:"bharathi",role:{en:"Organising Secretary, DMK",ta:"அமைப்புச் செயலாளர், திமுக"},
    text:{en:"Petitions the Supreme Court's supervisory committee to make sure the Chief Minister's visit to Karur does not influence material witnesses.",ta:"முதலமைச்சரின் கரூர் பயணம் முக்கியச் சாட்சிகளைப் பாதிக்காமல் இருப்பதை உறுதிசெய்யுமாறு, உச்ச நீதிமன்றம் நியமித்த கண்காணிப்புக் குழுவிடம் மனு அளிக்கிறார்."},
    sources:[K.dcJul]},
   {n:12,date:"2026-07-10",type:"event",person:"vijay",role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"On his first visit to Karur as Chief Minister, hands government job appointment orders to family members of those who died (31 according to PTI, 32 according to The News Minute). The High Court had allowed the orders, subject to its final decision.",ta:"முதலமைச்சராக முதல் முறையாகக் கரூர் சென்று, உயிரிழந்தோரின் குடும்ப உறுப்பினர்களுக்கு அரசு வேலை நியமன ஆணைகளை வழங்குகிறார் (பிடிஐ தகவல்படி 31, தி நியூஸ் மினிட் தகவல்படி 32). இறுதி முடிவுக்கு உட்பட்டு ஆணைகளை வழங்க உயர் நீதிமன்றம் அனுமதித்திருந்தது."},
    sources:[K.pioneer,K.tnmJobs]},
   {n:13,date:"2026-07-27",type:"court",person:"madurai",
    text:{en:"Justices C.V. Karthikeyan and R. Sakthivel quash the government orders giving jobs to the families. They hold that the appointments bypass others waiting for government jobs, breach Articles 14 and 16 of the Constitution and would \"open floodgates\", and suggest skill training and livelihood support instead.",ta:"குடும்பங்களுக்கு வேலை வழங்கிய அரசாணைகளை நீதிபதிகள் சி.வி. கார்த்திகேயன், ஆர். சக்திவேல் ரத்து செய்கின்றனர். அரசு வேலைக்காகக் காத்திருக்கும் மற்றவர்களைப் புறக்கணிப்பதால் இந்த நியமனங்கள் அரசியலமைப்பின் 14, 16 பிரிவுகளை மீறுவதாகவும், இதுபோன்ற கோரிக்கைகளுக்கு வழிவகுக்கும் என்றும் கூறி, அதற்குப் பதிலாகத் திறன் பயிற்சி, வாழ்வாதார உதவி வழங்கலாம் எனப் பரிந்துரைக்கின்றனர்."},
    sides:[{person:"thirumurugan",side:{en:"Petitioner",ta:"மனுதாரர்"},text:{en:"Filed the public interest case challenging the government orders.",ta:"அரசாணைகளை எதிர்த்துப் பொதுநல வழக்குத் தொடர்ந்தார்."}}],
    sources:[K.llJobs,K.bbJobs,K.southJobs]},
   {n:14,date:"2026-08-14",type:"court",person:"sc",
    text:{en:"Justices J.B. Pardiwala and K. Vinod Chandran stay the High Court's order, so the jobs continue for now, and question the basis of the challenge to the state's policy. Notice is issued to the original petitioners.",ta:"நீதிபதிகள் ஜே.பி. பார்திவாலா, கே. வினோத் சந்திரன் உயர் நீதிமன்ற உத்தரவுக்குத் தடை விதிக்கின்றனர்; அதனால் தற்போதைக்கு வேலைகள் தொடர்கின்றன. அரசின் கொள்கையை எதிர்த்ததற்கான அடிப்படையையும் அவர்கள் கேள்வி எழுப்புகின்றனர். அசல் மனுதாரர்களுக்கு நோட்டீஸ் அனுப்பப்படுகிறது."},
    sides:[{person:"singhvi",side:{en:"For the state",ta:"அரசு சார்பில்"},text:{en:"Asked why employment should be denied to these families after such a tragedy.",ta:"இத்தகைய துயரத்துக்குப் பிறகு இந்தக் குடும்பங்களுக்கு ஏன் வேலை மறுக்கப்பட வேண்டும் எனக் கேட்டார்."}}],
    result:{en:"Interim stay. The final decision is pending.",ta:"இடைக்காலத் தடை. இறுதி முடிவு நிலுவையில் உள்ளது."},
    sources:[K.tnmStay,K.verdStay,K.nbStay]},
   {n:15,date:"2026-12-02",type:"document",person:"cbi",
    text:{en:"Reports say the CBI has completed its investigation. The final report goes first to the supervisory committee and then to the Supreme Court. A chargesheet is reportedly to be filed on 7 December before the Chief Judicial Magistrate Court in Tiruchirappalli; this comes from sources and is not officially confirmed.",ta:"சிபிஐ விசாரணையை முடித்துள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. இறுதி அறிக்கை முதலில் கண்காணிப்புக் குழுவுக்கும், பின்னர் உச்ச நீதிமன்றத்துக்கும் செல்லும். டிசம்பர் 7 அன்று திருச்சி தலைமை நீதித்துறை நடுவர் நீதிமன்றத்தில் குற்றப்பத்திரிகை தாக்கல் செய்யப்படும் எனத் தகவல்; இது வட்டாரத் தகவல் மட்டுமே, அதிகாரப்பூர்வமாக உறுதிசெய்யப்படவில்லை."},
    sources:[K.em,K.avenue]}
  ],
  questions:[
   {status:"open",q:{en:"What does the CBI's chargesheet say, and who is charged?",ta:"சிபிஐ குற்றப்பத்திரிகையில் என்ன உள்ளது? யார் மீது குற்றம் சாட்டப்படுகிறது?"}},
   {status:"open",q:{en:"Why was the TVK allowed to hold the rally at a venue where the AIADMK had been refused permission, as the Supreme Court asked?",ta:"உச்ச நீதிமன்றம் கேட்டது போல், அதிமுகவுக்கு அனுமதி மறுக்கப்பட்ட இடத்தில் தவெகவுக்கு ஏன் அனுமதி வழங்கப்பட்டது?"}},
   {status:"open",q:{en:"Have all bereaved families received the compensation that was announced?",ta:"அறிவிக்கப்பட்ட இழப்பீடு உயிரிழந்தோரின் அனைத்துக் குடும்பங்களுக்கும் கிடைத்ததா?"}},
   {status:"open",q:{en:"Will the government jobs for the families stand when the Supreme Court gives its final decision?",ta:"உச்ச நீதிமன்றத்தின் இறுதி முடிவில், குடும்பங்களுக்கான அரசு வேலைகள் நிலைக்குமா?"}}
  ],
  promises:[
   {by:"stalin",announced:"2025-09-28",status:"unknown",what:{en:"₹10 lakh for each bereaved family and ₹1 lakh for each injured person",ta:"உயிரிழந்தோர் குடும்பத்துக்குத் தலா ₹10 லட்சம், காயமடைந்தோருக்குத் தலா ₹1 லட்சம்"},note:{en:"We have not found a full public account of the payments.",ta:"வழங்கப்பட்ட தொகை குறித்த முழுமையான பொதுக் கணக்கு எங்களுக்குக் கிடைக்கவில்லை."}},
   {by:"vijay",announced:"2026-07-10",status:"pending",what:{en:"A government job for a member of each bereaved family",ta:"உயிரிழந்தோர் ஒவ்வொரு குடும்பத்திலும் ஒருவருக்கு அரசு வேலை"},note:{en:"Orders handed over on 10 Jul 2026. Quashed by the High Court on 27 Jul; the Supreme Court stayed that ruling on 14 Aug. Final decision pending.",ta:"10 ஜூலை 2026 அன்று ஆணைகள் வழங்கப்பட்டன. 27 ஜூலை அன்று உயர் நீதிமன்றம் ரத்து செய்தது; 14 ஆகஸ்ட் அன்று அந்தத் தீர்ப்புக்கு உச்ச நீதிமன்றம் தடை விதித்தது. இறுதி முடிவு நிலுவையில் உள்ளது."}}
  ],
  documents:[
   {date:"2025-10-13",url:K.llCbi.u,title:{en:"Supreme Court order transferring the probe to the CBI (report by LiveLaw)",ta:"விசாரணையை சிபிஐக்கு மாற்றிய உச்ச நீதிமன்ற உத்தரவு (LiveLaw செய்தி)"}},
   {date:"2026-07-27",url:"https://www.livelaw.in/pdf_upload/2026/07/30/1-690352.pdf",title:{en:"Madurai Bench judgment on the government jobs (full text, PDF)",ta:"அரசு வேலைகள் குறித்த மதுரைக் கிளைத் தீர்ப்பு (முழு உரை, PDF)"}},
   {date:"2026-08-14",url:K.verdStay.u,title:{en:"Supreme Court stay on the High Court ruling (report by Verdictum)",ta:"உயர் நீதிமன்றத் தீர்ப்புக்கு உச்ச நீதிமன்றத் தடை (Verdictum செய்தி)"}}
  ],
  related:[]
});

/* ---------- Story 3: Veeramani POCSO case ----------
   Care: a Madras High Court order (25 Sept 2026) bars publishing videos linked to this case and asks media
   not to go into the facts of the case beyond what the SIT officially releases. Report only court orders,
   official police and SIT actions, and public statements. Never name or describe the survivors. */
var V = {
  tnmArrest:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/chennai-granite-businessman-r-veeramani-arrested-in-2025-pocso-case"},
  tnmGoondas:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/gem-granites-veeramani-two-associates-detained-under-goondas-act"},
  tnmBail:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/veeramani-two-aides-get-statutory-bail-in-pocso-case-over-delay-in-filing-chargesheet"},
  tnmSit:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/four-member-all-woman-sit-formed-to-probe-veeramani-pocso-case"},
  tnmVideos:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/veeramani-case-madras-hc-directs-removal-of-child-abuse-videos-from-tv-social-media-handles"},
  printRow:{n:"ThePrint (PTI)",u:"https://theprint.in/india/row-erupts-over-pocso-case-against-granite-baron-tvk-ministers-accuse-dmk-regime-of-cover-up/3049145/"},
  printEmp:{n:"ThePrint (PTI)",u:"https://theprint.in/india/ex-gem-granites-employee-held-for-concealing-pocso-video-against-industrialist-veeramani/3049792/"},
  printCm:{n:"ThePrint",u:"https://theprint.in/india/ex-employee-of-tamil-nadu-granite-baron-veeramani-arrested-for-withholding-minor-abuse-video/3050231/"},
  printReg:{n:"ThePrint (PTI)",u:"https://theprint.in/india/minister-slams-regupathys-shadowy-evidence-remark-in-veeramani-pocso-case-cites-cover-up-bid/3050019/"},
  printRaj:{n:"ThePrint (PTI)",u:"https://theprint.in/india/min-rajmohan-slams-dmk-leader-regupathy-on-pocso-evidence-in-gem-granites-chief-case/3051433/"},
  printSit:{n:"ThePrint",u:"https://theprint.in/politics/all-woman-sit-to-probe-pocso-case-against-granite-baron-veeramani-hc-warns-media-houses-over-videos/3053815/"},
  printVijay:{n:"ThePrint",u:"https://theprint.in/politics/veeramani-case-tn-cm-vijay-attacks-dmk-accuses-it-of-collusion-with-aiadmk/3053380/"},
  dtReg:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/former-law-minister-regupathy-defends-dmk-over-veeramani-case-attacks-tvk-government"},
  dtRaj:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/veeramani-case-under-cm-vijays-direct-supervision-says-minister-rajmohan"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/proactive-judge-saved-veeramani-case-from-tvks-burial-bid-eps"},
  dtMedia:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-high-court-for-media-restraint-says-victim-safety-key-not-trps"},
  dtCbi:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-refuses-to-transfer-veeramani-pocso-case-probe-to-cbi-says-sit-needs-time"},
  dtSue:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/dmk-can-sue-tvk-ministers-over-veeramani-remarks-says-madras-high-court"},
  dtOfficers:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-seeks-report-on-senior-police-officers-accused-of-shielding-pocso-accused-granite-baron-veeramani"},
  llMedia:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-gem-veeramani-pocso-media-outlets-restrained-publishing-videos-551807"},
  llCbi:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-case-cbi-probe-rejected-552436"},
  llCbi2:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-gem-veeramani-pocso-fresh-plea-cbi-probe-not-entertained-555077"},
  bbMedia:{n:"Bar & Bench",u:"https://www.barandbench.com/news/litigation/madras-high-court-bars-videos-linked-to-pocso-case-against-gem-granites-founder-r-veeramani"},
  mano:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2026/09/23/bizman-veeramani-pocso-investigation.html"},
  dhSecond:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/sit-files-second-chargesheet-in-veeramani-pocso-cases-identifies-18-minor-victims-4231367"},
  tnmSix:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-sit-files-chargesheets-in-six-of-nine-cases"},
  etvOfficers:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/veeramani-pocso-case-madras-hc-asks-sit-to-file-report-on-seven-accused-police-officers-enn26120502071"},
  nmAnnamalai:{n:"The News Mill (ANI)",u:"https://thenewsmill.com/2026/12/annamalai-urges-sit-to-submit-all-gem-veeramani-evidence-to-madras-hc/"}
};

STORIES.push({
  id:"veeramani-pocso", added:"2026-12-07", uid:"TN-2026-003", slug:"veeramani-pocso-case-gem-granites", scope:"tn", district:"chennai", status:"court", court:"mhc",
  nextStepText:{en:"Madras High Court: the SIT must report on the seven police officers by 12 Dec 2026. The hearing on the SIT's delay in filing chargesheets is listed for 14 Dec 2026.",ta:"சென்னை உயர் நீதிமன்றம்: ஏழு காவல் அதிகாரிகள் குறித்த அறிக்கையை 12 டிச 2026க்குள் சிறப்புப் புலனாய்வுக் குழு தாக்கல் செய்ய வேண்டும். குற்றப்பத்திரிகை தாமதம் குறித்த விசாரணை 14 டிச 2026 அன்று பட்டியலிடப்பட்டுள்ளது."},
  title:{en:"Veeramani POCSO case: a closed probe reopened, nine cases and a political fight",ta:"வீரமணி போக்சோ வழக்கு: மூடப்பட்ட விசாரணை மீண்டும் திறப்பு, ஒன்பது வழக்குகள், அரசியல் மோதல்"},
  summary:{en:"Granite businessman R. Veeramani, founder of Gem Granites, is accused in cases of sexual abuse of minor girls in Chennai. A complaint reached the police in October 2025. In February 2026 the police asked to drop the case, but a special court refused and ordered a fresh probe, and he was arrested in August 2026. Nine POCSO cases are now registered, with chargesheets in six, and an all-woman SIT is also examining how the first probe was closed. The TVK government and the DMK blame each other for the delay.",ta:"ஜெம் கிரானைட்ஸ் நிறுவனரான கிரானைட் தொழிலதிபர் ஆர். வீரமணி, சென்னையில் சிறுமிகளுக்கு எதிரான பாலியல் வன்கொடுமை வழக்குகளில் குற்றம் சாட்டப்பட்டுள்ளார். அக்டோபர் 2025இல் காவல்துறைக்குப் புகார் வந்தது. பிப்ரவரி 2026இல் வழக்கைக் கைவிடக் காவல்துறை கோரியது; ஆனால் சிறப்பு நீதிமன்றம் மறுத்து, மீண்டும் விசாரிக்க உத்தரவிட்டது. ஆகஸ்ட் 2026இல் அவர் கைது செய்யப்பட்டார். தற்போது ஒன்பது போக்சோ வழக்குகள் பதிவாகியுள்ளன; ஆறில் குற்றப்பத்திரிகை தாக்கல் செய்யப்பட்டுள்ளது. முதல் விசாரணை எப்படி மூடப்பட்டது என்பதையும் பெண் அதிகாரிகள் கொண்ட சிறப்புப் புலனாய்வுக் குழு ஆராய்கிறது. தாமதத்துக்குத் தவெக அரசும் திமுகவும் ஒன்றையொன்று குற்றம் சாட்டுகின்றன."},
  notice:{en:"The Madras High Court has barred publishing videos linked to this case to protect the children. This page covers only court orders, official police and SIT actions, and public statements. We never name or describe the survivors. Everyone accused is presumed innocent until a court decides.",ta:"குழந்தைகளைப் பாதுகாக்க, இந்த வழக்கு தொடர்பான காணொளிகளை வெளியிடச் சென்னை உயர் நீதிமன்றம் தடை விதித்துள்ளது. இந்தப் பக்கம் நீதிமன்ற உத்தரவுகள், காவல்துறை மற்றும் சிறப்புப் புலனாய்வுக் குழுவின் அதிகாரப்பூர்வ நடவடிக்கைகள், பொது அறிக்கைகள் ஆகியவற்றை மட்டுமே பதிவு செய்கிறது. பாதிக்கப்பட்டவர்களின் பெயரையோ விவரங்களையோ நாங்கள் ஒருபோதும் வெளியிடுவதில்லை. நீதிமன்றம் தீர்ப்பளிக்கும் வரை குற்றம் சாட்டப்பட்ட அனைவரும் நிரபராதிகளாகவே கருதப்படுவர்."},
  updates:[
   {n:1,date:"2025-10-07",type:"document",
    text:{en:"The Anti-Vice Squad of the Greater Chennai Police registers a POCSO case. A child-rights activist had handed over a complaint and a pen drive the day before.",ta:"பெருநகர சென்னை காவல்துறையின் விபச்சாரத் தடுப்புப் பிரிவு போக்சோ வழக்கைப் பதிவு செய்கிறது. முந்தைய நாள் ஒரு குழந்தை உரிமைச் செயற்பாட்டாளர் புகாரையும் ஒரு பென் டிரைவையும் ஒப்படைத்திருந்தார்."},
    sources:[V.tnmArrest,V.printRow]},
   {n:2,date:"2026-08-19",type:"court",person:"pocsoche",
    text:{en:"The special court rejects the \"further action dropped\" report the police had filed in February 2026, which said the child could not be identified. It orders a further investigation, to be completed in four weeks.",ta:"குழந்தையை அடையாளம் காண முடியவில்லை எனக் கூறி, பிப்ரவரி 2026இல் காவல்துறை தாக்கல் செய்த \"மேல் நடவடிக்கை கைவிடப்பட்டது\" அறிக்கையைச் சிறப்பு நீதிமன்றம் நிராகரிக்கிறது. நான்கு வாரங்களில் முடிக்கும்படி மேல் விசாரணைக்கு உத்தரவிடுகிறது."},
    result:{en:"The case is reopened.",ta:"வழக்கு மீண்டும் திறக்கப்படுகிறது."},
    sources:[V.tnmArrest,V.printRaj]},
   {n:3,date:"2026-08-29",type:"event",person:"veeramani",
    text:{en:"Police arrest Veeramani and two of his associates, a woman and her husband. All three are remanded and lodged in Puzhal Central Prison. LiveLaw dates the arrest to 28 August.",ta:"வீரமணியையும் அவரது இரண்டு கூட்டாளிகளான ஒரு பெண்ணையும் அவரது கணவரையும் காவல்துறை கைது செய்கிறது. மூவரும் நீதிமன்றக் காவலில் புழல் மத்தியச் சிறையில் அடைக்கப்படுகின்றனர். கைது 28 ஆகஸ்ட் அன்று நடந்ததாக லைவ்லா குறிப்பிடுகிறது."},
    sources:[V.tnmGoondas,V.tnmBail,V.llCbi]},
   {n:4,date:"2026-09-21",type:"reaction",person:"nirmal",mentions:["aadhav"],role:{en:"Law Minister, TVK",ta:"சட்டத் துறை அமைச்சர், தவெக"},
    text:{en:"Accuses the previous DMK government of failing to act against Veeramani and asks who ordered the probe to be dropped. Public Works Minister Aadhav Arjuna says the earlier police force applied the law differently to different people.",ta:"வீரமணிக்கு எதிராக முந்தைய திமுக அரசு நடவடிக்கை எடுக்கவில்லை எனக் குற்றம் சாட்டி, விசாரணையைக் கைவிட உத்தரவிட்டது யார் எனக் கேட்கிறார். முன்பு காவல்துறை வெவ்வேறு நபர்களுக்கு வெவ்வேறு விதமாகச் சட்டத்தைப் பயன்படுத்தியதாகப் பொதுப்பணித் துறை அமைச்சர் ஆதவ் அர்ஜுனா கூறுகிறார்."},
    sources:[V.printRow]},
   {n:5,date:"2026-09-21",type:"reaction",person:"elango",role:{en:"Law Wing Secretary, DMK",ta:"சட்டப் பிரிவுச் செயலாளர், திமுக"},
    text:{en:"Rejects the cover-up charge. Says the police told the court the probe was deferred until enough evidence was gathered, not dropped. Asks the Law Minister to prove the claim or apologise, and says officers should face action if there is evidence they took bribes.",ta:"மூடிமறைப்புக் குற்றச்சாட்டை மறுக்கிறார். போதுமான ஆதாரம் கிடைக்கும் வரை விசாரணை ஒத்திவைக்கப்பட்டதாகவே காவல்துறை நீதிமன்றத்தில் தெரிவித்தது, கைவிடப்படவில்லை என்கிறார். சட்ட அமைச்சர் தன் குற்றச்சாட்டை நிரூபிக்க வேண்டும் அல்லது மன்னிப்புக் கேட்க வேண்டும் எனவும், அதிகாரிகள் லஞ்சம் பெற்றதற்கு ஆதாரம் இருந்தால் நடவடிக்கை எடுக்கலாம் எனவும் கூறுகிறார்."},
    sources:[V.printRow]},
   {n:6,date:"2026-09-21",type:"reaction",person:"shanmugam",role:{en:"State Secretary, CPI(M)",ta:"மாநிலச் செயலாளர், சிபிஐ(எம்)"},
    text:{en:"Demands a detailed investigation. Says complaints about Veeramani had come up since 2013, under both AIADMK and DMK governments, and were buried each time.",ta:"விரிவான விசாரணை கோருகிறார். 2013 முதல் அதிமுக, திமுக என இரு அரசுகளின் காலத்திலும் வீரமணி குறித்த புகார்கள் எழுந்து, ஒவ்வொரு முறையும் புதைக்கப்பட்டதாகக் கூறுகிறார்."},
    sources:[V.printRow]},
   {n:7,date:"2026-09-21",type:"event",person:"vijay",role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"Calls in the Greater Chennai Police Commissioner for a briefing and tells him to follow every lead in the case.",ta:"பெருநகர சென்னை காவல் ஆணையரை அழைத்து விளக்கம் கேட்டு, வழக்கின் ஒவ்வொரு தடயத்தையும் பின்தொடரும்படி அறிவுறுத்துகிறார்."},
    sources:[V.printCm]},
   {n:8,date:"2026-09-22",type:"event",
    text:{en:"The Central Crime Branch arrests a former Gem Granites employee. A police statement says he kept a video linked to the case and did not report it.",ta:"ஜெம் கிரானைட்ஸ் முன்னாள் ஊழியர் ஒருவரை மத்தியக் குற்றப்பிரிவு கைது செய்கிறது. வழக்கு தொடர்பான காணொளியை வைத்திருந்தும் அதைத் தெரிவிக்கவில்லை என்பதற்காக அவர் கைது செய்யப்பட்டதாகக் காவல்துறை அறிக்கை கூறுகிறது."},
    sources:[V.printEmp,V.mano]},
   {n:9,date:"2026-09-22",type:"reaction",person:"regupathy",role:{en:"DMK MLA, former Law Minister",ta:"திமுக சட்டமன்ற உறுப்பினர், முன்னாள் சட்ட அமைச்சர்"},
    text:{en:"Says the case was not kept pending on purpose and that investigators could not at first identify the people in the video. Says the DMK has no links to Veeramani and will back action against anyone found guilty.",ta:"வழக்கு வேண்டுமென்றே நிலுவையில் வைக்கப்படவில்லை என்றும், காணொளியில் உள்ளவர்களைத் தொடக்கத்தில் விசாரணையாளர்களால் அடையாளம் காண முடியவில்லை என்றும் கூறுகிறார். வீரமணியுடன் திமுகவுக்குத் தொடர்பில்லை என்றும், குற்றவாளி எனக் கண்டறியப்படும் எவர் மீதான நடவடிக்கைக்கும் கட்சி ஆதரவளிக்கும் என்றும் கூறுகிறார்."},
    sources:[V.dtReg,V.printReg]},
   {n:10,date:"2026-09-23",type:"reaction",person:"rajmohan",role:{en:"Minister, TVK",ta:"அமைச்சர், தவெக"},
    text:{en:"Criticises Regupathy's remarks on the evidence, asks who ordered the case closed under the DMK, and says the case is under the Chief Minister's direct supervision.",ta:"ஆதாரம் குறித்த ரகுபதியின் கருத்துகளை விமர்சித்து, திமுக ஆட்சியில் வழக்கை மூட உத்தரவிட்டது யார் எனக் கேட்கிறார். வழக்கு முதலமைச்சரின் நேரடிக் கண்காணிப்பில் உள்ளது என்கிறார்."},
    sources:[V.printRaj,V.dtRaj]},
   {n:11,date:"2026-09-24",type:"event",person:"sitv",
    text:{en:"The Tamil Nadu Police form a four-member, all-woman Special Investigation Team to take over the case and related allegations.",ta:"வழக்கையும் தொடர்புடைய குற்றச்சாட்டுகளையும் விசாரிக்க, நான்கு பெண் அதிகாரிகள் கொண்ட சிறப்புப் புலனாய்வுக் குழுவைத் தமிழ்நாடு காவல்துறை அமைக்கிறது."},
    sources:[V.tnmSit,V.printSit]},
   {n:12,date:"2026-09-25",type:"court",person:"mhc",
    text:{en:"On a petition by the child-rights group Tulir Charitable Trust, the High Court bars media outlets from publishing videos linked to the case, saying they could expose the children and discourage others from coming forward. It declines a wider John Doe order, and directs the SIT to issue a press release on the probe every week.",ta:"குழந்தை உரிமை அமைப்பான துளிர் அறக்கட்டளையின் மனுவின் பேரில், இந்த வழக்கு தொடர்பான காணொளிகளை வெளியிட ஊடகங்களுக்கு உயர் நீதிமன்றம் தடை விதிக்கிறது. அவை குழந்தைகளின் அடையாளத்தை வெளிப்படுத்தி, மற்றவர்கள் முன்வருவதைத் தடுக்கலாம் என்கிறது. பரந்த \"ஜான் டோ\" உத்தரவை மறுத்து, விசாரணை குறித்து வாரந்தோறும் செய்திக் குறிப்பு வெளியிடச் சிறப்புப் புலனாய்வுக் குழுவுக்கு உத்தரவிடுகிறது."},
    result:{en:"Interim order. Media may report the SIT's weekly statements.",ta:"இடைக்கால உத்தரவு. சிறப்புப் புலனாய்வுக் குழுவின் வாராந்திர அறிக்கைகளை ஊடகங்கள் வெளியிடலாம்."},
    sources:[V.llMedia,V.bbMedia,V.dtMedia]},
   {n:13,date:"2026-09-25",type:"reaction",person:"vijay",role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"At a by-election campaign in Madurantakam, says a complaint under the DMK government was buried, challenges M.K. Stalin to speak, and accuses the DMK and AIADMK of acting together.",ta:"மதுராந்தகம் இடைத்தேர்தல் பிரச்சாரத்தில், திமுக ஆட்சியில் ஒரு புகார் புதைக்கப்பட்டதாகக் கூறி, மு.க. ஸ்டாலின் பேச வேண்டும் எனச் சவால் விடுகிறார். திமுகவும் அதிமுகவும் இணைந்து செயல்படுவதாகக் குற்றம் சாட்டுகிறார்."},
    sources:[V.printVijay]},
   {n:14,date:"2026-09-26",type:"reaction",person:"eps",role:{en:"General Secretary, AIADMK",ta:"பொதுச் செயலாளர், அதிமுக"},
    text:{en:"Says the case was registered under the DMK and that the arrest followed the special court's order, not any step by the TVK government. Accuses Vijay of spreading misinformation for votes and points to a photo of Veeramani with a TVK minister.",ta:"வழக்கு திமுக ஆட்சியில் பதிவு செய்யப்பட்டது என்றும், கைது தவெக அரசின் நடவடிக்கையால் அல்ல, சிறப்பு நீதிமன்ற உத்தரவால் நடந்தது என்றும் கூறுகிறார். வாக்குகளுக்காக விஜய் தவறான தகவல் பரப்புவதாகக் குற்றம் சாட்டி, ஒரு தவெக அமைச்சருடன் வீரமணி இருக்கும் புகைப்படத்தைச் சுட்டிக்காட்டுகிறார்."},
    sources:[V.dtEps]},
   {n:15,date:"2026-09-30",type:"court",person:"mhc",
    text:{en:"Justice V. Lakshminarayanan refuses to move the probe to the CBI, saying the SIT, formed only days earlier, needs time, and warns against using a case about children for publicity. The same day, the court tells the state to make sure the videos are removed from TV channels' social media pages.",ta:"சில நாட்களுக்கு முன்புதான் அமைக்கப்பட்ட சிறப்புப் புலனாய்வுக் குழுவுக்கு அவகாசம் தேவை எனக் கூறி, விசாரணையை சிபிஐக்கு மாற்ற நீதிபதி வி. லட்சுமிநாராயணன் மறுக்கிறார். குழந்தைகள் தொடர்பான வழக்கை விளம்பரத்துக்குப் பயன்படுத்தக் கூடாது என எச்சரிக்கிறார். அதே நாளில், தொலைக்காட்சிகளின் சமூக ஊடகப் பக்கங்களிலிருந்து காணொளிகள் நீக்கப்படுவதை உறுதிசெய்யுமாறு அரசுக்கு நீதிமன்றம் உத்தரவிடுகிறது."},
    result:{en:"CBI transfer refused.",ta:"சிபிஐக்கு மாற்றும் கோரிக்கை நிராகரிப்பு."},
    sources:[V.llCbi,V.dtCbi,V.tnmVideos]},
   {n:16,date:"2026-10-01",type:"document",person:"veeramani",
    text:{en:"Preventive detention orders under the Goondas Act are issued against Veeramani and his two associates.",ta:"வீரமணி மற்றும் அவரது இரண்டு கூட்டாளிகள் மீது குண்டர் தடுப்புச் சட்டத்தின் கீழ் தடுப்புக்காவல் உத்தரவுகள் பிறப்பிக்கப்படுகின்றன."},
    sources:[V.tnmGoondas]},
   {n:17,date:"2026-10-05",type:"court",person:"mhc",mentions:["nirmal","aadhav"],
    text:{en:"Justice K. Govindarajan Thilakavadi allows the DMK to file a ₹1 crore defamation suit against ministers Aadhav Arjuna and R. Nirmal Kumar and the TVK IT wing over statements that the DMK shielded Veeramani.",ta:"திமுக வீரமணியைப் பாதுகாத்தது என்ற கருத்துகளுக்காக, அமைச்சர்கள் ஆதவ் அர்ஜுனா, ஆர். நிர்மல் குமார் மற்றும் தவெக தகவல் தொழில்நுட்பப் பிரிவுக்கு எதிராக ₹1 கோடி அவதூறு வழக்குத் தொடர நீதிபதி கே. கோவிந்தராஜன் திலகவதி திமுகவுக்கு அனுமதி அளிக்கிறார்."},
    sides:[{person:"duraimurugan",side:{en:"Plaintiff, for the DMK",ta:"வாதி, திமுக சார்பில்"},text:{en:"Filed the suit as the party's general secretary.",ta:"கட்சியின் பொதுச் செயலாளராக வழக்கைத் தொடர்ந்தார்."}},{side:{en:"For the ministers",ta:"அமைச்சர்கள் சார்பில்"},text:{en:"Argued that two months' notice under Section 80 of the Civil Procedure Code was needed before suing.",ta:"வழக்குத் தொடரும் முன் உரிமையியல் நடைமுறைச் சட்டப் பிரிவு 80இன் கீழ் இரண்டு மாத அறிவிப்பு தேவை என வாதிட்டனர்."}}],
    sources:[V.dtSue]},
   {n:18,date:"2026-10-16",type:"court",person:"mhc",
    text:{en:"Another public interest plea for a CBI probe is dismissed as withdrawn. The court says no valid reason was shown and that the plea appeared aimed at stalling the case.",ta:"சிபிஐ விசாரணை கோரிய மற்றொரு பொதுநல மனு திரும்பப் பெறப்பட்டதாகத் தள்ளுபடி செய்யப்படுகிறது. சரியான காரணம் காட்டப்படவில்லை என்றும், வழக்கைத் தாமதப்படுத்தவே மனு தாக்கல் செய்யப்பட்டதாகத் தெரிகிறது என்றும் நீதிமன்றம் கூறுகிறது."},
    sources:[V.llCbi2]},
   {n:19,date:"2026-11-30",type:"court",person:"pocsoche",mentions:["veeramani"],
    text:{en:"Special Judge S. Padma grants statutory bail to Veeramani and his two associates in the first case, because the chargesheet was not filed within 90 days. They stay in prison because of the other cases, and Veeramani is also held under the Goondas Act. Nine POCSO cases are now registered against them and seven others, and ten people have been arrested.",ta:"90 நாட்களுக்குள் குற்றப்பத்திரிகை தாக்கல் செய்யப்படாததால், முதல் வழக்கில் வீரமணிக்கும் அவரது இரண்டு கூட்டாளிகளுக்கும் சிறப்பு நீதிபதி எஸ். பத்மா சட்டப்பூர்வ ஜாமீன் வழங்குகிறார். மற்ற வழக்குகள் காரணமாக அவர்கள் சிறையிலேயே இருப்பர்; வீரமணி குண்டர் சட்டத்தின் கீழும் தடுப்புக்காவலில் உள்ளார். அவர்கள் உட்பட பத்து பேர் மீது ஒன்பது போக்சோ வழக்குகள் பதிவாகியுள்ளன; பத்து பேர் கைது செய்யப்பட்டுள்ளனர்."},
    sources:[V.tnmBail]},
   {n:20,date:"2026-11-30",type:"court",person:"mhc",mentions:["sitv"],
    text:{en:"Justice V. Lakshminarayanan asks the SIT why it has not filed a chargesheet despite recording witness statements, says it seems more focused on an alleged money trail involving police officers, and notes that the children have not been given counselling. The state says departmental action has begun against officers.",ta:"சாட்சிகளின் வாக்குமூலங்களைப் பதிவு செய்த பிறகும் ஏன் குற்றப்பத்திரிகை தாக்கல் செய்யவில்லை எனச் சிறப்புப் புலனாய்வுக் குழுவிடம் நீதிபதி வி. லட்சுமிநாராயணன் கேட்கிறார். காவல் அதிகாரிகள் தொடர்பான பணப் பரிவர்த்தனைக் குற்றச்சாட்டில்தான் குழு அதிகம் கவனம் செலுத்துவதாகத் தெரிகிறது என்றும், குழந்தைகளுக்கு ஆலோசனை வழங்கப்படவில்லை என்றும் குறிப்பிடுகிறார். அதிகாரிகள் மீது துறைசார் நடவடிக்கை தொடங்கப்பட்டுள்ளதாக அரசு தெரிவிக்கிறது."},
    result:{en:"Next hearing on 14 Dec 2026.",ta:"அடுத்த விசாரணை 14 டிச 2026."},
    sources:[V.tnmBail]},
   {n:21,date:"2026-12-04",type:"court",person:"mhc",mentions:["sitv"],
    text:{en:"Hearing an anticipatory bail plea from one of the accused, whom the SIT alleges received large sums of money and gold from Veeramani while the first probe was pending, Justice N. Ramesh orders the SIT to name the seven police officers involved in the first investigation and its closure, with their ranks and postings. It must also say what action has been taken against them and who approved the closure report.",ta:"முதல் விசாரணை நிலுவையில் இருந்தபோது வீரமணியிடமிருந்து பெருந்தொகையும் தங்கமும் பெற்றதாகச் சிறப்புப் புலனாய்வுக் குழு குற்றம் சாட்டும் ஒரு குற்றம் சாட்டப்பட்டவரின் முன்ஜாமீன் மனுவை விசாரித்த நீதிபதி என். ரமேஷ், முதல் விசாரணையிலும் அதை மூடியதிலும் தொடர்புடைய ஏழு காவல் அதிகாரிகளின் பெயர், பதவி, பணியிடங்களைத் தெரிவிக்குமாறு குழுவுக்கு உத்தரவிடுகிறார். அவர்கள் மீது எடுக்கப்பட்ட நடவடிக்கையையும், மூடல் அறிக்கைக்கு ஒப்புதல் அளித்தவர் யார் என்பதையும் தெரிவிக்க வேண்டும்."},
    result:{en:"SIT status report due on 12 Dec 2026.",ta:"சிறப்புப் புலனாய்வுக் குழுவின் நிலை அறிக்கை 12 டிச 2026க்குள்."},
    sources:[V.dtOfficers,V.etvOfficers]},
   {n:22,date:"2026-11-26",type:"document",person:"sitv",
    text:{en:"Police say the SIT has filed a second chargesheet in the special court. By this point nine cases are registered and ten people arrested, and a Blue Corner Notice has been issued to trace an accused who is absconding.",ta:"சிறப்புப் புலனாய்வுக் குழு சிறப்பு நீதிமன்றத்தில் இரண்டாவது குற்றப்பத்திரிகையைத் தாக்கல் செய்துள்ளதாகக் காவல்துறை தெரிவிக்கிறது. இதுவரை ஒன்பது வழக்குகள் பதிவாகி, பத்து பேர் கைது செய்யப்பட்டுள்ளனர். தலைமறைவான ஒரு குற்றம் சாட்டப்பட்டவரைக் கண்டறிய நீல அறிவிப்பு (புளூ கார்னர் நோட்டீஸ்) வெளியிடப்பட்டுள்ளது."},
    sources:[V.dhSecond]},
   {n:23,date:"2026-12-01",type:"document",person:"sitv",
    text:{en:"In its weekly statement, the SIT says chargesheets have been filed in six of the nine cases, each within the 90-day limit. The statement comes a day after the High Court questioned its delays and the special court granted statutory bail in the first case.",ta:"தனது வாராந்திர அறிக்கையில், ஒன்பது வழக்குகளில் ஆறில் குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டுள்ளதாகவும், ஒவ்வொன்றும் 90 நாள் வரம்புக்குள் தாக்கல் செய்யப்பட்டதாகவும் சிறப்புப் புலனாய்வுக் குழு கூறுகிறது. தாமதம் குறித்து உயர் நீதிமன்றம் கேள்வி எழுப்பி, முதல் வழக்கில் சிறப்பு நீதிமன்றம் சட்டப்பூர்வ ஜாமீன் வழங்கிய மறுநாள் இந்த அறிக்கை வெளியானது."},
    sources:[V.tnmSix]},
   {n:24,date:"2026-12-05",type:"reaction",person:"annamalai",mentions:["sitv"],role:{en:"Founder, We The Leaders",ta:"நிறுவனர், வி தி லீடர்ஸ்"},
    text:{en:"Speaking to reporters in Coimbatore, he asks the SIT to place all its evidence before the High Court, including the names, ranks and probe details of the seven police officers, and says officials who tried to shield the accused should themselves be treated as accused.",ta:"கோயம்புத்தூரில் செய்தியாளர்களிடம் பேசிய அவர், அந்த ஏழு காவல் அதிகாரிகளின் பெயர்கள், பதவிகள், விசாரணை விவரங்கள் உட்பட அனைத்து ஆதாரங்களையும் சிறப்புப் புலனாய்வுக் குழு உயர் நீதிமன்றத்தில் சமர்ப்பிக்க வேண்டும் என்கிறார். குற்றம் சாட்டப்பட்டவர்களைக் காப்பாற்ற முயன்ற அதிகாரிகளையும் குற்றம் சாட்டப்பட்டவர்களாகவே கருத வேண்டும் என்றும் கூறுகிறார்."},
    sources:[V.nmAnnamalai]}
  ],
  questions:[
   {status:"open",q:{en:"Who are the seven police officers, who approved the closure report in February 2026, and what action will they face?",ta:"அந்த ஏழு காவல் அதிகாரிகள் யார்? பிப்ரவரி 2026 மூடல் அறிக்கைக்கு ஒப்புதல் அளித்தவர் யார்? அவர்கள் மீது என்ன நடவடிக்கை எடுக்கப்படும்?"}},
   {status:"open",q:{en:"When will the SIT file chargesheets in the remaining three cases?",ta:"மீதமுள்ள மூன்று வழக்குகளில் சிறப்புப் புலனாய்வுக் குழு எப்போது குற்றப்பத்திரிகை தாக்கல் செய்யும்?"}},
   {status:"open",q:{en:"Why did complaints about Veeramani, reportedly raised since 2013, not lead to action earlier?",ta:"2013 முதல் எழுந்ததாகக் கூறப்படும் வீரமணி குறித்த புகார்கள் ஏன் முன்பே நடவடிக்கைக்கு வழிவகுக்கவில்லை?"}},
   {status:"open",q:{en:"Are the children receiving counselling and support, as the High Court asked?",ta:"உயர் நீதிமன்றம் கேட்டபடி குழந்தைகளுக்கு ஆலோசனையும் உதவியும் வழங்கப்படுகிறதா?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-09-23",status:"pending",what:{en:"The case is under the Chief Minister's direct supervision and no one involved will escape",ta:"வழக்கு முதலமைச்சரின் நேரடிக் கண்காணிப்பில் உள்ளது; தொடர்புடைய யாரும் தப்ப முடியாது"},note:{en:"Chargesheets are still pending, and the High Court has questioned the delay.",ta:"குற்றப்பத்திரிகைகள் இன்னும் நிலுவையில் உள்ளன; தாமதம் குறித்து உயர் நீதிமன்றம் கேள்வி எழுப்பியுள்ளது."}}
  ],
  documents:[
   {date:"2026-09-25",url:V.llMedia.u,title:{en:"High Court order barring videos of the case (report by LiveLaw)",ta:"வழக்குக் காணொளிகளுக்குத் தடை விதித்த உயர் நீதிமன்ற உத்தரவு (LiveLaw செய்தி)"}},
   {date:"2026-09-30",url:V.llCbi.u,title:{en:"High Court refuses a CBI probe (report by LiveLaw)",ta:"சிபிஐ விசாரணைக்கு உயர் நீதிமன்றம் மறுப்பு (LiveLaw செய்தி)"}}
  ],
  related:[]
});

/* ---------- HOT NOW: 1 or 2 big items for the top of the home page ----------
   Keep only items from the last 3 days. Each needs sources. "story" links to a 1value story id. */
var HOT = [
 {date:"2026-12-07",story:"karur-stampede",
  title:{en:"Karur stampede: CBI chargesheet reportedly due today",ta:"கரூர் நெரிசல்: சிபிஐ குற்றப்பத்திரிகை இன்று தாக்கல் எனத் தகவல்"},
  text:{en:"Reports citing sources say the CBI will file its chargesheet before the Chief Judicial Magistrate Court in Tiruchirappalli on 7 December. The agency has not confirmed this.",ta:"டிசம்பர் 7 அன்று திருச்சி தலைமை நீதித்துறை நடுவர் நீதிமன்றத்தில் சிபிஐ குற்றப்பத்திரிகை தாக்கல் செய்யும் என வட்டாரத் தகவல்களை மேற்கோள் காட்டிச் செய்திகள் தெரிவிக்கின்றன. சிபிஐ இதை உறுதிப்படுத்தவில்லை."},
  sources:[{n:"The Week",u:"https://www.theweek.in/news/india/2026/12/04/cbi-investigation-karur-stampede-chargesheet.html"},{n:"Avenue Mail",u:"https://avenuemail.in/karur-stampede-cbi-completes-probe-chargesheet/"}]},
 {date:"2026-12-06",story:"thiruparankundram-lamp",
  title:{en:"PM Modi visits Thiruparankundram amid the Karthigai Deepam lamp dispute",ta:"கார்த்திகை தீப விளக்குச் சர்ச்சைக்கு நடுவே திருப்பரங்குன்றத்தில் பிரதமர் மோடி"},
  text:{en:"Prime Minister Narendra Modi prayed at the Subramaniaswamy temple in Thiruparankundram, Madurai, and said his government would work for a permanent solution to the dispute over lighting the lamp on the hill. The May 17 Movement held black flag protests in Chennai against the visit.",ta:"மதுரை திருப்பரங்குன்றம் சுப்பிரமணிய சுவாமி கோயிலில் பிரதமர் நரேந்திர மோடி வழிபட்டார். மலையில் தீபம் ஏற்றுவது தொடர்பான சர்ச்சைக்கு நிரந்தரத் தீர்வு காணத் தனது அரசு முயலும் என்றார். பிரதமரின் வருகைக்கு எதிராக மே 17 இயக்கம் சென்னையில் கருப்புக்கொடிப் போராட்டம் நடத்தியது."},
  sources:[{n:"India Blooms",u:"https://www.indiablooms.com/news/modi-makes-big-promise-on-tamil-nadus-deepathoon-row-says-will-find-permanent-solution/details"},{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/go-back-modi-chennai-sees-black-flag-protest-ahead-of-pms-thiruparankundram-visit"}]}
];

/* ---------- Story 4: Thiruparankundram lamp dispute ----------
   Care: a religious dispute involving a temple and a dargah on the same hill. Report court orders and what each side says. No side-taking. */
var W = {
  bbReview:{n:"Bar & Bench",u:"https://www.barandbench.com/news/litigation/tamil-nadu-files-review-petition-against-supreme-court-interim-order-allowing-lamp-lighting-at-thiruparannkundram"},
  scoTp:{n:"Supreme Court Observer",u:"https://www.scobserver.in/cases/lighting-of-karthigai-deepam-at-thiruparankundram-hill/"},
  llTp:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-thiruparakundran-s-144-order-quashed-devotees-to-light-lamp-312231"},
  dhTp1:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/deepam-row-india-bloc-likely-to-submit-impeachment-notice-against-tamil-nadu-judge-g-r-swaminathan-3824039"},
  airTp:{n:"News On AIR",u:"https://www.newsonair.gov.in/madras-high-court-upholds-order-allowing-lighting-of-lamp-on-thirupparankundram-hill"},
  dhTp2:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/deepam-row-madras-high-court-upholds-single-judges-ruling-allowing-lighting-of-lamp-on-deepathoon-atop-thiruparankundram-hills-3852910"},
  airGoyal:{n:"News On AIR",u:"https://www.newsonair.gov.in/bjp-welcomes-madras-high-courts-decision-allowing-lighting-of-lamp-on-thirupparankundram-hill/"},
  tnmTpSc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/thiruparankundram-row-sc-stays-madras-hc-order-allows-one-time-deepathoon-lighting"},
  bbTp24:{n:"Bar & Bench",u:"https://www.barandbench.com/news/litigation/couldnt-comply-with-thiruparankundram-deepam-lighting-order-because-of-temple-administration-tn-to-supreme-court"},
  siasatTp:{n:"Siasat",u:"https://www.siasat.com/crpf-takes-over-thirupparankundram-hill-as-deepathoon-to-be-lit-today-3588762/"},
  lawlexTp:{n:"LawLex",u:"https://lawlex.org/news/supreme-court-temple-trustees-suspended-contempt-notices-in-thiruparankundram-lamp-case/30185"},
  wireTp27:{n:"The Wire",u:"https://m.thewire.in/article/law/sc-orders-lamp-to-be-lit-at-thiruparankundram-deepathoon-on-nov-28-suspends-temple-trustees"},
  dhTp28:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/deepam-lit-at-thiruparankundram-hill-in-madurai-following-supreme-court-order-event-passes-off-peacefully-4234855"},
  wireModi:{n:"The Wire",u:"https://m.thewire.in/article/politics/modi-turns-thiruparankundram-deepam-controversy-into-a-political-pitch-in-tamil-nadu"},
  ibModi:{n:"India Blooms",u:"https://www.indiablooms.com/news/modi-makes-big-promise-on-tamil-nadus-deepathoon-row-says-will-find-permanent-solution/details"},
  tnmProtest:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/go-back-modi-chennai-sees-black-flag-protest-ahead-of-pms-thiruparankundram-visit"},
  verdTp27:{n:"Verdictum",u:"https://www.verdictum.in/supreme-court/asks-trustees-thiruparankundram-temple-appear-person-1626610"}
};
STORIES.push({
  id:"thiruparankundram-lamp", added:"2026-12-07", uid:"TN-2026-004", slug:"thiruparankundram-deepathoon-lamp-dispute", scope:"tn", district:"madurai", status:"court", court:"sc",
  nextStepText:{en:"Supreme Court, 15 Dec 2026: contempt hearing. The suspended trustees, the Chief Secretary, the DGP, the Madurai Collector and the temple's Executive Officer have been told to appear in person, according to Verdictum. The final hearing on the appeals is still to come.",ta:"உச்ச நீதிமன்றம், 15 டிச 2026: அவமதிப்பு வழக்கு விசாரணை. பணியிடைநீக்கம் செய்யப்பட்ட அறங்காவலர்கள், தலைமைச் செயலாளர், காவல்துறைத் தலைமை இயக்குநர், மதுரை ஆட்சியர், கோயில் செயல் அலுவலர் ஆகியோர் நேரில் ஆஜராக வேண்டும் என வெர்டிக்டம் தெரிவிக்கிறது. மேல்முறையீடுகளின் இறுதி விசாரணை இன்னும் நடைபெறவில்லை."},
  title:{en:"Thiruparankundram: the fight over where to light the Karthigai Deepam",ta:"திருப்பரங்குன்றம்: கார்த்திகை தீபத்தை எங்கே ஏற்றுவது என்ற சர்ச்சை"},
  summary:{en:"For about a century the Karthigai Deepam on Thiruparankundram hill in Madurai was lit at a mandapam near the Uchipillaiyar temple. Petitioners asked the courts to have it lit at a stone pillar higher up, which they call a Deepathoon, near the Sikandar Badusha dargah. The High Court agreed; the DMK government and then the TVK government did not carry out the order, citing law and order and the temple trustees. The Supreme Court allowed a one-time lighting, and after it was not done, suspended the trustees and had the lamp lit under CRPF security on 28 November 2026.",ta:"சுமார் ஒரு நூற்றாண்டாக மதுரை திருப்பரங்குன்றம் மலையில் கார்த்திகை தீபம் உச்சிப்பிள்ளையார் கோயில் அருகே உள்ள மண்டபத்தில் ஏற்றப்பட்டு வந்தது. சிக்கந்தர் பாதுஷா தர்கா அருகே மேலே உள்ள ஒரு கல் தூணில், அதாவது தீபத்தூணில், அதை ஏற்ற வேண்டும் என மனுதாரர்கள் நீதிமன்றத்தை நாடினர். உயர் நீதிமன்றம் ஏற்றுக்கொண்டது; சட்டம் ஒழுங்கு, கோயில் அறங்காவலர்களைக் காரணம் காட்டி திமுக அரசும் பின்னர் தவெக அரசும் உத்தரவைச் செயல்படுத்தவில்லை. ஒருமுறை மட்டும் ஏற்ற உச்ச நீதிமன்றம் அனுமதித்தது; அது நடக்காததால் அறங்காவலர்களை இடைநீக்கம் செய்து, 28 நவம்பர் 2026 அன்று சிஆர்பிஎஃப் பாதுகாப்புடன் தீபம் ஏற்றச் செய்தது."},
  notice:{en:"The hill has both a Murugan temple and a dargah. 1value records court orders and what each side says, and takes no side on the religious question.",ta:"இந்த மலையில் முருகன் கோயிலும் தர்காவும் உள்ளன. 1value நீதிமன்ற உத்தரவுகளையும் ஒவ்வொரு தரப்பின் கருத்தையும் மட்டுமே பதிவு செய்கிறது; மதம் சார்ந்த கேள்வியில் எந்தப் பக்கமும் சாயவில்லை."},
  updates:[
   {n:1,date:"2025-12-01",type:"court",person:"madurai",
    text:{en:"Justice G.R. Swaminathan holds that the stone pillar is a Deepathoon and directs the temple to light the Karthigai Deepam there, in addition to the customary site near the Uchipillaiyar temple. The petition was filed by Rama Ravikumar and others.",ta:"அந்தக் கல் தூண் ஒரு தீபத்தூண் எனக் கூறி, வழக்கமான உச்சிப்பிள்ளையார் கோயில் அருகே உள்ள இடத்துடன் கூடுதலாக அங்கும் கார்த்திகை தீபம் ஏற்றுமாறு நீதிபதி ஜி.ஆர். சுவாமிநாதன் கோயிலுக்கு உத்தரவிடுகிறார். ராம ரவிக்குமார் உள்ளிட்டோர் மனு தாக்கல் செய்திருந்தனர்."},
    sources:[W.bbReview,W.scoTp]},
   {n:2,date:"2025-12-03",type:"event",
    text:{en:"The lamp is lit only at the customary spot. The judge had allowed the petitioners to light it with CISF protection, but police stop them. The DMK government cites law and order, and a prohibitory order restricts access to the hill.",ta:"வழக்கமான இடத்தில் மட்டுமே தீபம் ஏற்றப்படுகிறது. சிஐஎஸ்எஃப் பாதுகாப்புடன் மனுதாரர்கள் ஏற்ற நீதிபதி அனுமதித்திருந்தும் காவல்துறை அவர்களைத் தடுக்கிறது. சட்டம் ஒழுங்கை திமுக அரசு காரணம் காட்டுகிறது; மலைக்குச் செல்லத் தடை உத்தரவு அமலில் உள்ளது."},
    sources:[W.bbReview,W.dhTp1]},
   {n:3,date:"2025-12-04",type:"court",person:"madurai",
    text:{en:"Justice Swaminathan sets aside the prohibitory order, saying it was issued to get around the court's direction. A division bench upholds his earlier order the same day, and the state takes the matter to the Supreme Court.",ta:"நீதிமன்ற உத்தரவைத் தவிர்க்கவே தடை உத்தரவு பிறப்பிக்கப்பட்டதாகக் கூறி, நீதிபதி சுவாமிநாதன் அதை ரத்து செய்கிறார். அதே நாளில் இரு நீதிபதிகள் அமர்வு அவரது முந்தைய உத்தரவை உறுதி செய்கிறது; அரசு உச்ச நீதிமன்றத்தை நாடுகிறது."},
    sources:[W.llTp,W.scoTp,W.dhTp1]},
   {n:4,date:"2026-01-06",type:"court",person:"madurai",
    text:{en:"Justices G. Jayachandran and K.K. Ramakrishnan dismiss the appeals and uphold the single judge. They hold that the spot with the pillar belongs to the temple, reject the law and order argument, and say the lamp may be lit every year, with the number of people fixed after consulting the Archaeological Survey of India.",ta:"நீதிபதிகள் ஜி. ஜெயச்சந்திரன், கே.கே. ராமகிருஷ்ணன் மேல்முறையீடுகளைத் தள்ளுபடி செய்து தனி நீதிபதியின் உத்தரவை உறுதி செய்கின்றனர். தூண் உள்ள இடம் கோயிலுக்குச் சொந்தமானது என்றும், சட்டம் ஒழுங்கு வாதத்தை ஏற்க முடியாது என்றும், இந்தியத் தொல்லியல் ஆய்வகத்துடன் கலந்தாலோசித்து ஆட்களின் எண்ணிக்கையை நிர்ணயித்து ஆண்டுதோறும் தீபம் ஏற்றலாம் என்றும் கூறுகின்றனர்."},
    sources:[W.airTp,W.dhTp2,W.scoTp]},
   {n:5,date:"2026-01-06",type:"reaction",person:"goyal",role:{en:"Union Minister, BJP",ta:"மத்திய அமைச்சர், பாஜக"},
    text:{en:"Welcomes the ruling and criticises the DMK government for appealing against it, calling it an anti-Hindu mindset.",ta:"தீர்ப்பை வரவேற்று, அதை எதிர்த்து மேல்முறையீடு செய்த திமுக அரசை இந்து விரோத மனப்பான்மை என விமர்சிக்கிறார்."},
    sources:[W.airGoyal]},
   {n:6,date:"2026-01-09",type:"court",person:"madurai",
    text:{en:"In contempt proceedings, Justice Swaminathan records that the Madurai Collector, the Police Commissioner and the temple's Executive Officer did not comply, and says charges will be framed unless they show proper cause.",ta:"அவமதிப்பு வழக்கில், மதுரை ஆட்சியர், காவல் ஆணையர், கோயில் செயல் அலுவலர் ஆகியோர் உத்தரவைப் பின்பற்றவில்லை என நீதிபதி சுவாமிநாதன் பதிவு செய்து, உரிய காரணம் காட்டாவிட்டால் குற்றச்சாட்டுகள் பதிவு செய்யப்படும் என்கிறார்."},
    sources:[W.scoTp]},
   {n:7,date:"2026-11-20",type:"court",person:"sc",
    text:{en:"Justices Aravind Kumar and Vipul M. Pancholi stay the High Court's findings until further orders, but allow a restricted temple team to light the lamp at the pillar on 24 November as a one-time measure that sets no precedent. Worship at the customary sites and access to the dargah must continue.",ta:"நீதிபதிகள் அரவிந்த் குமார், விபுல் எம். பஞ்சோலி உயர் நீதிமன்றத்தின் முடிவுகளுக்கு மறு உத்தரவு வரை தடை விதிக்கின்றனர். ஆனால் முன்னுதாரணம் ஆகாத ஒருமுறை நடவடிக்கையாக, நவம்பர் 24 அன்று தூணில் தீபம் ஏற்ற கோயிலின் வரையறுக்கப்பட்ட குழுவுக்கு அனுமதி அளிக்கின்றனர். வழக்கமான இடங்களில் வழிபாடும் தர்காவுக்குச் செல்லும் வழியும் தொடர வேண்டும்."},
    sources:[W.tnmTpSc,W.bbReview]},
   {n:8,date:"2026-11-24",type:"event",mentions:["vijay"],
    text:{en:"The lamp is again lit only at the customary spot. The TVK government tells the Supreme Court it could not comply because the temple's trustees decided against lighting at the pillar. Petitioners file contempt pleas, one seeking disclosure of any instructions from the Chief Minister or ministers.",ta:"மீண்டும் வழக்கமான இடத்தில் மட்டுமே தீபம் ஏற்றப்படுகிறது. தூணில் ஏற்ற வேண்டாம் எனக் கோயில் அறங்காவலர்கள் முடிவு செய்ததால் உத்தரவைச் செயல்படுத்த முடியவில்லை எனத் தவெக அரசு உச்ச நீதிமன்றத்தில் தெரிவிக்கிறது. மனுதாரர்கள் அவமதிப்பு மனுக்களைத் தாக்கல் செய்கின்றனர்; அவற்றில் ஒன்று முதலமைச்சர் அல்லது அமைச்சர்கள் ஏதேனும் அறிவுறுத்தல் வழங்கினார்களா என்பதை வெளிப்படுத்தக் கோருகிறது."},
    sources:[W.bbTp24,W.siasatTp]},
   {n:9,date:"2026-11-27",type:"court",person:"sc",
    text:{en:"The Supreme Court calls the failure flagrant disobedience. It suspends the temple trustees, appoints retired judges S. Vaidyanathan and V. Parthiban as receivers, hands security of the hill to the CRPF, issues contempt notices to the Chief Secretary, the DGP, the Madurai Collector and temple authorities, and orders the lamp lit on 28 November, with devotees kept at least 50 metres from the dargah.",ta:"இது வெளிப்படையான உத்தரவு மீறல் என உச்ச நீதிமன்றம் கூறுகிறது. கோயில் அறங்காவலர்களை இடைநீக்கம் செய்து, ஓய்வுபெற்ற நீதிபதிகள் எஸ். வைத்தியநாதன், வி. பார்த்திபன் ஆகியோரைப் பொறுப்பாளர்களாக நியமிக்கிறது. மலையின் பாதுகாப்பைச் சிஆர்பிஎஃப்பிடம் ஒப்படைக்கிறது; தலைமைச் செயலாளர், டிஜிபி, மதுரை ஆட்சியர், கோயில் அதிகாரிகளுக்கு அவமதிப்பு நோட்டீஸ் அனுப்புகிறது. தர்காவிலிருந்து குறைந்தது 50 மீட்டர் தொலைவில் பக்தர்களை வைத்து நவம்பர் 28 அன்று தீபம் ஏற்ற உத்தரவிடுகிறது."},
    result:{en:"Contempt notices are not a finding of guilt.",ta:"அவமதிப்பு நோட்டீஸ் குற்றம் உறுதி செய்யப்பட்டதாகப் பொருளல்ல."},
    sources:[W.lawlexTp,W.wireTp27,W.verdTp27]},
   {n:10,date:"2026-11-28",type:"event",
    text:{en:"The lamp is lit at the pillar under the receivers' supervision and CRPF security, and the event passes off peacefully.",ta:"பொறுப்பாளர்களின் கண்காணிப்பிலும் சிஆர்பிஎஃப் பாதுகாப்பிலும் தூணில் தீபம் ஏற்றப்படுகிறது; நிகழ்வு அமைதியாக நடைபெறுகிறது."},
    sources:[W.dhTp28]},
   {n:11,date:"2026-12-06",type:"reaction",person:"modi",role:{en:"Prime Minister, BJP",ta:"பிரதமர், பாஜக"},
    text:{en:"Prays at the Thiruparankundram temple, thanks the Supreme Court and says his government will work for a permanent solution. The May 17 Movement holds black flag protests in Chennai against the visit.",ta:"திருப்பரங்குன்றம் கோயிலில் வழிபட்டு, உச்ச நீதிமன்றத்துக்கு நன்றி தெரிவித்து, நிரந்தரத் தீர்வுக்குத் தனது அரசு முயலும் என்கிறார். அவரது வருகைக்கு எதிராக மே 17 இயக்கம் சென்னையில் கருப்புக்கொடிப் போராட்டம் நடத்துகிறது."},
    sources:[W.ibModi,W.wireModi,W.tnmProtest]}
  ],
  questions:[
   {status:"open",q:{en:"What will the Supreme Court finally decide on whether the pillar is a Deepathoon and who owns that part of the hill?",ta:"அந்தத் தூண் தீபத்தூணா, மலையின் அந்தப் பகுதி யாருக்குச் சொந்தம் என்பதில் உச்ச நீதிமன்றம் இறுதியாக என்ன முடிவு செய்யும்?"}},
   {status:"open",q:{en:"Will the contempt proceedings lead to action against any official?",ta:"அவமதிப்பு நடவடிக்கைகள் எந்த அதிகாரி மீதாவது நடவடிக்கைக்கு வழிவகுக்குமா?"}},
   {status:"open",q:{en:"Who decided not to light the lamp on 24 November, the trustees or the government?",ta:"நவம்பர் 24 அன்று தீபம் ஏற்ற வேண்டாம் என முடிவு செய்தது அறங்காவலர்களா, அரசா?"}}
  ],
  promises:[
   {by:"modi",announced:"2026-12-06",status:"pending",what:{en:"A permanent solution to the Deepathoon dispute",ta:"தீபத்தூண் சர்ச்சைக்கு நிரந்தரத் தீர்வு"},note:{en:"No details given yet.",ta:"இன்னும் விவரங்கள் இல்லை."}}
  ],
  documents:[
   {date:"2026-11-20",url:W.tnmTpSc.u,title:{en:"Supreme Court interim order (report by The News Minute)",ta:"உச்ச நீதிமன்ற இடைக்கால உத்தரவு (தி நியூஸ் மினிட் செய்தி)"}},
   {date:"2026-11-27",url:W.lawlexTp.u,title:{en:"Supreme Court order suspending the trustees (report by LawLex)",ta:"அறங்காவலர்களை இடைநீக்கம் செய்த உச்ச நீதிமன்ற உத்தரவு (LawLex செய்தி)"}}
  ],
  related:[]
});

/* ---------- Story 5: Senthil Balaji cash-for-jobs case ---------- */
var SB = {
  dtArrest:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/supreme-court-grants-bail-to-ex-tn-minister-senthilbalaji-in-money-laundering-case-805187"},
  dhRelease:{n:"Deccan Herald (PTI)",u:"https://deccanherald.com/amp/story/india%2Ftamil-nadu%2Fsenthil-balaji-walks-out-of-puzhal-prison-after-getting-bail-in-pmla-case-3208404"},
  tnmBail:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/major-relief-to-senthil-balaji-sc-grants-bail-after-14-months-of-incarceration"},
  llBail:{n:"LiveLaw",u:"https://www.livelaw.in/amp/top-stories/supreme-court-grants-bail-to-former-tn-minister-senthil-balaji-in-money-laundering-case-270711"},
  printFoisted:{n:"ThePrint (PTI)",u:"https://theprint.in/india/sc-grants-bail-to-senthil-balaji-in-money-laundering-case-ex-min-says-case-foisted/2285947"},
  siasatT:{n:"Siasat",u:"https://www.siasat.com/bjp-slams-india-bloc-for-celebrating-senthil-balajis-bail-3103485/amp/"},
  llChoice:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-hearing-bail-cancellation-plea-against-senthil-balaji-money-laundering-case-290128"},
  tnmChoice:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/resign-as-minister-or-bail-will-be-cancelled-supreme-court-to-senthil-balaji"},
  scoResign:{n:"Supreme Court Observer",u:"https://www.scobserver.in/journal/supreme-court-dismisses-plea-seeking-cancellation-of-senthil-balaji-bail/"},
  dhDisposed:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/supreme-court-declines-to-cancel-senthil-balajis-bail-as-he-no-longer-holds-office-3514950"},
  dhFraud:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fcomplete-fraud-on-judicial-system-supreme-court-raps-tamil-nadu-govt-for-implicating-over-2000-as-accused-in-cash-for-jobs-scam-3654810"},
  tnmSanction:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tn-governor-clears-ed-plea-to-prosecute-senthil-balaji-in-cash-for-jobs-scam-case"},
  pioneerSpp:{n:"The Pioneer",u:"https://dailypioneer.com/news/slug-lite/spp-to-conduct-trial-against-senthil-balaji-tn-to-sc?year=2026"},
  llDefer:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/cash-for-jobs-case-supreme-court-directs-trial-court-to-defer-proceedings-against-ex-tn-minister-senthil-balaji-559942"},
  lcDefer:{n:"Law Chakra",u:"https://lawchakra.in/supreme-court/senthil-balaji-defer-trial/"}
};
STORIES.push({
  id:"senthil-balaji-cash-for-jobs", added:"2026-12-07", uid:"TN-2026-005", slug:"senthil-balaji-cash-for-jobs-case", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"The trial court is to take up the case in the week starting 14 December 2026, as the Supreme Court directed.",ta:"உச்ச நீதிமன்ற உத்தரவுப்படி, 14 டிசம்பர் 2026 தொடங்கும் வாரத்தில் விசாரணை நீதிமன்றம் வழக்கை எடுத்துக்கொள்ளும்."},
  title:{en:"Senthil Balaji cash-for-jobs case: arrest, bail, resignation and a trial that keeps waiting",ta:"செந்தில் பாலாஜி பணம் பெற்று வேலை வழக்கு: கைது, ஜாமீன், ராஜினாமா, காத்திருக்கும் விசாரணை"},
  summary:{en:"V. Senthil Balaji, a DMK leader, is accused of taking money from job seekers for posts in state transport corporations when he was Transport Minister in the AIADMK government (2011 to 2015). The ED arrested him in June 2023 in a money laundering case. He got bail in September 2024, became a minister again, and resigned in April 2025 after the Supreme Court told him to choose between his post and his bail. He says the case was foisted on him. The trial has still not reached the framing of charges.",ta:"திமுக தலைவர் வி. செந்தில் பாலாஜி, அதிமுக அரசில் (2011 முதல் 2015 வரை) போக்குவரத்து அமைச்சராக இருந்தபோது, அரசுப் போக்குவரத்துக் கழகங்களில் வேலைக்காக வேலை தேடுவோரிடம் பணம் பெற்றதாகக் குற்றம் சாட்டப்பட்டுள்ளார். பணமோசடி வழக்கில் ஜூன் 2023இல் அமலாக்கத் துறை அவரைக் கைது செய்தது. செப்டம்பர் 2024இல் ஜாமீன் பெற்று மீண்டும் அமைச்சரானார்; பதவியா ஜாமீனா எனத் தேர்வு செய்யுமாறு உச்ச நீதிமன்றம் கூறியதால் ஏப்ரல் 2025இல் ராஜினாமா செய்தார். வழக்கு தன்மீது புனையப்பட்டது என்கிறார். விசாரணை இன்னும் குற்றச்சாட்டுப் பதிவு நிலையை எட்டவில்லை."},
  notice:{en:"Senthil Balaji is accused, not convicted.",ta:"செந்தில் பாலாஜி குற்றம் சாட்டப்பட்டவர்; தண்டிக்கப்படவில்லை."},
  updates:[
   {n:1,date:"2023-06-14",type:"event",person:"ed",mentions:["senthil"],
    text:{en:"The ED arrests Senthil Balaji, then a minister in the DMK government, under the money laundering law in a case linked to the alleged cash-for-jobs scam in the Transport Department.",ta:"அப்போது திமுக அரசில் அமைச்சராக இருந்த செந்தில் பாலாஜியை, போக்குவரத்துத் துறையில் நடந்ததாகக் கூறப்படும் பணம் பெற்று வேலை மோசடியுடன் தொடர்புடைய வழக்கில், பணமோசடி தடுப்புச் சட்டத்தின் கீழ் அமலாக்கத் துறை கைது செய்கிறது."},
    sources:[SB.dtArrest,SB.dhRelease]},
   {n:2,date:"2024-09-26",type:"court",person:"sc",mentions:["senthil"],
    text:{en:"Justices Abhay S. Oka and Augustine George Masih grant him bail after 471 days in prison, with strict conditions, saying the trial is unlikely to finish soon.",ta:"471 நாட்கள் சிறையில் இருந்த பிறகு, விசாரணை விரைவில் முடிய வாய்ப்பில்லை எனக் கூறி, கடுமையான நிபந்தனைகளுடன் நீதிபதிகள் அபய் எஸ். ஓகா, அகஸ்டின் ஜார்ஜ் மசீ அவருக்கு ஜாமீன் வழங்குகின்றனர்."},
    sources:[SB.tnmBail,SB.llBail,SB.dhRelease]},
   {n:3,date:"2024-09-26",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},
    text:{en:"Welcomes the bail and says even the Emergency did not keep people in prison this long. Senthil Balaji says the case was foisted on him.",ta:"ஜாமீனை வரவேற்று, அவசரநிலைக் காலத்தில்கூட இவ்வளவு நாள் சிறைவாசம் இல்லை என்கிறார். வழக்கு தன்மீது புனையப்பட்டது எனச் செந்தில் பாலாஜி கூறுகிறார்."},
    sources:[SB.printFoisted]},
   {n:4,date:"2024-09-26",type:"reaction",person:"tamilisai",role:{en:"BJP",ta:"பாஜக"},
    text:{en:"Criticises INDIA bloc parties for celebrating, saying the bail is only in the ED case and that he stayed in prison because courts refused bail, not because of the Union government.",ta:"இது அமலாக்கத் துறை வழக்கில் மட்டுமான ஜாமீன் என்றும், நீதிமன்றங்கள் ஜாமீன் மறுத்ததால்தான் அவர் சிறையில் இருந்தார், மத்திய அரசால் அல்ல என்றும் கூறி, கொண்டாடும் இந்தியா கூட்டணிக் கட்சிகளை விமர்சிக்கிறார்."},
    sources:[SB.siasatT]},
   {n:5,date:"2025-04-23",type:"court",person:"sc",mentions:["senthil"],
    text:{en:"Objecting to his return as a minister soon after bail, Justices Oka and Masih tell him to choose between his post and his freedom by 28 April, or the bail will be recalled.",ta:"ஜாமீன் கிடைத்த சிறிது நாளில் அவர் மீண்டும் அமைச்சரானதை ஆட்சேபித்து, ஏப்ரல் 28க்குள் பதவியா சுதந்திரமா எனத் தேர்வு செய்யுமாறும், இல்லையெனில் ஜாமீன் திரும்பப் பெறப்படும் என்றும் நீதிபதிகள் ஓகா, மசீ கூறுகின்றனர்."},
    sources:[SB.llChoice,SB.tnmChoice]},
   {n:6,date:"2025-04-27",type:"event",person:"senthil",
    text:{en:"Resigns as Minister for Electricity and Prohibition to keep his bail.",ta:"ஜாமீனைத் தக்கவைக்க மின்சாரம், மதுவிலக்குத் துறை அமைச்சர் பதவியை ராஜினாமா செய்கிறார்."},
    sources:[SB.scoResign]},
   {n:7,date:"2025-04-28",type:"court",person:"sc",
    text:{en:"The court disposes of the ED's and a witness's pleas to cancel his bail, noting that he no longer holds office.",ta:"அவர் இப்போது பதவியில் இல்லை எனக் குறிப்பிட்டு, ஜாமீனை ரத்து செய்யக் கோரிய அமலாக்கத் துறை, ஒரு சாட்சியின் மனுக்களை நீதிமன்றம் முடித்துவைக்கிறது."},
    sources:[SB.dhDisposed]},
   {n:8,date:"2025-07-29",type:"court",person:"sc",
    text:{en:"Justices Surya Kant and Joymalya Bagchi criticise the state for naming more than 2,000 people, many of them job seekers who paid, as accused, saying this delays the trial, and ask who the brokers, officers and selection committee members were.",ta:"பணம் கொடுத்த வேலை தேடுவோர் உட்பட 2,000க்கும் மேற்பட்டோரைக் குற்றம் சாட்டப்பட்டவர்களாகச் சேர்த்து விசாரணையைத் தாமதப்படுத்துவதாக அரசை நீதிபதிகள் சூர்யா காந்த், ஜாய்மால்யா பக்சி விமர்சித்து, இடைத்தரகர்கள், அதிகாரிகள், தேர்வுக் குழு உறுப்பினர்கள் யார் எனக் கேட்கின்றனர்."},
    sources:[SB.dhFraud]},
   {n:9,date:"2026-06-07",type:"document",person:"arlekar",
    text:{en:"Governor Rajendra Arlekar sanctions the ED's prosecution of Senthil Balaji, as reported on this date.",ta:"செந்தில் பாலாஜி மீது அமலாக்கத் துறை வழக்குத் தொடர ஆளுநர் ராஜேந்திர அர்லேகர் அனுமதி அளிக்கிறார் (இந்தத் தேதியில் வெளியான செய்தியின்படி)."},
    sources:[SB.tnmSanction]},
   {n:10,date:"2026-07-30",type:"court",person:"sc",mentions:["vijay"],
    text:{en:"The TVK government tells the Supreme Court it has appointed a Special Public Prosecutor for the cash-for-jobs trials.",ta:"பணம் பெற்று வேலை வழக்குகளின் விசாரணைக்குச் சிறப்பு அரசு வழக்கறிஞரை நியமித்துள்ளதாகத் தவெக அரசு உச்ச நீதிமன்றத்தில் தெரிவிக்கிறது."},
    sources:[SB.pioneerSpp]},
   {n:11,date:"2026-11-25",type:"court",person:"sc",
    text:{en:"A bench led by Chief Justice Surya Kant tells the trial court to defer proceedings to the week starting 14 December and not take hasty steps such as framing charges before he is heard. The bench remarks that a prosecution should not change with the government in power.",ta:"தலைமை நீதிபதி சூர்யா காந்த் தலைமையிலான அமர்வு, டிசம்பர் 14 தொடங்கும் வாரத்துக்கு விசாரணையைத் தள்ளிவைக்குமாறும், அவர் தரப்பைக் கேட்கும் முன் குற்றச்சாட்டுப் பதிவு போன்ற அவசர நடவடிக்கை எடுக்க வேண்டாம் எனவும் விசாரணை நீதிமன்றத்துக்கு உத்தரவிடுகிறது. ஆட்சியில் உள்ள அரசுக்கு ஏற்ப வழக்குத் தொடரும் முறை மாறக்கூடாது என அமர்வு கருத்துத் தெரிவிக்கிறது."},
    sides:[{side:{en:"For Senthil Balaji",ta:"செந்தில் பாலாஜி சார்பில்"},text:{en:"Senior Advocate Kapil Sibal said the case was listed for framing of charges and asked for it to be deferred.",ta:"வழக்கு குற்றச்சாட்டுப் பதிவுக்குப் பட்டியலிடப்பட்டுள்ளதாகக் கூறி, தள்ளிவைக்க மூத்த வழக்கறிஞர் கபில் சிபல் கோரினார்."}},{side:{en:"For the state",ta:"அரசு சார்பில்"},text:{en:"Said the trial was progressing day to day and the case was not listed for framing of charges.",ta:"விசாரணை நாள்தோறும் நடைபெறுவதாகவும், குற்றச்சாட்டுப் பதிவுக்கு வழக்கு பட்டியலிடப்படவில்லை எனவும் கூறியது."}}],
    sources:[SB.llDefer,SB.lcDefer]}
  ],
  questions:[
   {status:"open",q:{en:"When will charges be framed and the trial begin in earnest?",ta:"குற்றச்சாட்டுகள் எப்போது பதிவு செய்யப்பட்டு, முழுமையான விசாரணை தொடங்கும்?"}},
   {status:"open",q:{en:"Who were the brokers and officers involved, as the Supreme Court asked?",ta:"உச்ச நீதிமன்றம் கேட்டது போல், சம்பந்தப்பட்ட இடைத்தரகர்கள், அதிகாரிகள் யார்?"}},
   {status:"open",q:{en:"What happens to the job seekers named as accused?",ta:"குற்றம் சாட்டப்பட்டவர்களாகச் சேர்க்கப்பட்ட வேலை தேடுவோரின் நிலை என்ன?"}}
  ],
  promises:[], documents:[
   {date:"2024-09-26",url:SB.llBail.u,title:{en:"Supreme Court bail order (report by LiveLaw)",ta:"உச்ச நீதிமன்ற ஜாமீன் உத்தரவு (LiveLaw செய்தி)"}}
  ], related:[]
});

/* ---------- Story 6: Sathankulam custodial deaths ----------
   The nine police personnel were convicted by the trial court; appeals are pending. */
var SK = {
  alj:{n:"Al Jazeera",u:"https://www.aljazeera.com/news/2020/7/2/indian-policemen-arrested-over-custodial-deaths-of-father-and-son"},
  ng:{n:"NewsGram (IANS)",u:"https://www.newsgram.com/india/2026/03/23/sathankulam-custodial-deaths-madurai-court-convicts-9-policemen-in-father-son-murder"},
  ml:{n:"Moneylife",u:"https://moneylife.in/article/sathankulam-horror-a-conviction-and-a-reminder-on-indias-long-march-to-custodial-justice/80112.html"},
  ht:{n:"Hindustan Times (via PressReader)",u:"https://www.pressreader.com/india/hindustan-times-st-noida/20200703/281505048497829"},
  llGuilty:{n:"LiveLaw",u:"https://www.livelaw.in/news-updates/sathankulam-custodial-death-madurai-court-nine-police-officers-found-guilty-527520"},
  nlGuilty:{n:"Newslaundry",u:"https://www.newslaundry.com/2026/07/15/2026/06/25/2026/03/24/sathankulam-horror-9-cops-convicted-for-brutal-father-son-custodial-killing"},
  tnmDeath:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/death-sentence-for-9-cops-who-tortured-and-killed-benniks-and-jeyaraj-in-sathankulam"},
  llDeath:{n:"LiveLaw",u:"https://www.livelaw.in/articles/nine-policemen-sentenced-death-sathankulam-custodial-killings-530281"},
  ntAppeal:{n:"News Today",u:"https://newstodaynet.com/2026/05/02/sathankulam-hc-grants-time-for-appeals-against-death-sentence/"}
};
STORIES.push({
  id:"sathankulam-custodial-deaths", added:"2026-12-07", uid:"TN-2026-006", slug:"sathankulam-custodial-deaths-jayaraj-bennix", scope:"tn", district:"thoothukudi", status:"court", court:"mhc",
  nextStepText:{en:"The Madras High Court must decide the appeals and whether to confirm the death sentences. Next date not yet reported.",ta:"மேல்முறையீடுகள் குறித்தும், மரண தண்டனைகளை உறுதி செய்வது குறித்தும் சென்னை உயர் நீதிமன்றம் முடிவு செய்ய வேண்டும். அடுத்த தேதி இன்னும் வெளியாகவில்லை."},
  title:{en:"Sathankulam custodial deaths: nine police personnel sentenced to death",ta:"சாத்தான்குளம் காவல் மரணங்கள்: ஒன்பது காவலர்களுக்கு மரண தண்டனை"},
  summary:{en:"In June 2020, during the Covid lockdown, shopkeeper P. Jayaraj and his son J. Bennix were taken to Sathankulam police station in Thoothukudi district and died days later after being beaten in custody. The case went to the CBI. In March 2026 a Madurai court convicted nine police personnel of murder, and in April it sentenced all nine to death. Their appeals and the confirmation of the sentences are before the High Court.",ta:"கோவிட் ஊரடங்கின்போது ஜூன் 2020இல், தூத்துக்குடி மாவட்டம் சாத்தான்குளம் காவல் நிலையத்துக்கு அழைத்துச் செல்லப்பட்ட கடைக்காரர் பி. ஜெயராஜும் அவரது மகன் ஜே. பென்னிக்ஸும் காவலில் தாக்கப்பட்டு சில நாட்களில் உயிரிழந்தனர். வழக்கு சிபிஐக்கு மாற்றப்பட்டது. மார்ச் 2026இல் மதுரை நீதிமன்றம் ஒன்பது காவலர்களைக் கொலைக் குற்றவாளிகளாக அறிவித்து, ஏப்ரலில் ஒன்பது பேருக்கும் மரண தண்டனை விதித்தது. அவர்களின் மேல்முறையீடும் தண்டனை உறுதிப்படுத்தலும் உயர் நீதிமன்றத்தில் உள்ளன."},
  updates:[
   {n:1,date:"2020-06-19",type:"event",
    text:{en:"Jayaraj, 59, is taken to Sathankulam police station over an alleged lockdown violation, and his son Bennix, 31, is held when he comes to the station. The CBI later says both were beaten through the night.",ta:"ஊரடங்கு மீறல் எனக் கூறி 59 வயது ஜெயராஜ் சாத்தான்குளம் காவல் நிலையத்துக்கு அழைத்துச் செல்லப்படுகிறார்; காவல் நிலையத்துக்கு வந்த அவரது 31 வயது மகன் பென்னிக்ஸும் பிடித்து வைக்கப்படுகிறார். இருவரும் இரவு முழுவதும் தாக்கப்பட்டதாகச் சிபிஐ பின்னர் கூறுகிறது."},
    sources:[SK.ng,SK.nlGuilty]},
   {n:2,date:"2020-06-23",type:"event",
    text:{en:"Bennix dies on 22 June and Jayaraj the next day. Their deaths set off protests by shopkeepers and national outrage.",ta:"ஜூன் 22 அன்று பென்னிக்ஸும் மறுநாள் ஜெயராஜும் உயிரிழக்கின்றனர். அவர்களின் மரணம் வணிகர்களின் போராட்டங்களுக்கும் நாடு தழுவிய கொந்தளிப்புக்கும் வழிவகுக்கிறது."},
    sources:[SK.alj]},
   {n:3,date:"2020-06-24",type:"court",person:"madurai",
    text:{en:"The Madurai Bench takes up the case on its own and orders steps to preserve evidence, including locking the police station.",ta:"மதுரைக் கிளை தானாக முன்வந்து வழக்கை எடுத்துக்கொண்டு, காவல் நிலையத்தைப் பூட்டுவது உட்பட ஆதாரங்களைப் பாதுகாக்க உத்தரவிடுகிறது."},
    sources:[SK.ml]},
   {n:4,date:"2020-07-02",type:"event",person:"cbcid",
    text:{en:"The CB-CID arrests Inspector S. Sridhar and others while the case awaits transfer to the CBI.",ta:"வழக்கு சிபிஐக்கு மாற்றப்படுவதற்கு முன், ஆய்வாளர் எஸ். ஸ்ரீதர் உள்ளிட்டோரைச் சிபிசிஐடி கைது செய்கிறது."},
    sources:[SK.ht]},
   {n:5,date:"2020-07-07",type:"document",person:"cbi",mentions:["eps"],
    text:{en:"The AIADMK government led by Edappadi K. Palaniswami hands the investigation to the CBI, which later charges ten police personnel. One dies of Covid-19 during the trial.",ta:"எடப்பாடி கே. பழனிசாமி தலைமையிலான அதிமுக அரசு விசாரணையைச் சிபிஐயிடம் ஒப்படைக்கிறது; சிபிஐ பின்னர் பத்து காவலர்கள் மீது குற்றம் சாட்டுகிறது. அவர்களில் ஒருவர் விசாரணையின்போது கோவிட்டால் உயிரிழக்கிறார்."},
    sources:[SK.ml,SK.nlGuilty,SK.alj]},
   {n:6,date:"2026-03-23",type:"court",person:"maduraisessions",
    text:{en:"Judge G. Muthukumaran convicts all nine accused of murder, including Inspector S. Sridhar and Sub-Inspectors P. Raghu Ganesh and K. Balakrishnan, along with head constables and constables of the station.",ta:"ஆய்வாளர் எஸ். ஸ்ரீதர், உதவி ஆய்வாளர்கள் பி. ரகு கணேஷ், கே. பாலகிருஷ்ணன் உட்பட, அந்தக் காவல் நிலையத்தின் தலைமைக் காவலர்கள், காவலர்கள் என ஒன்பது பேரையும் நீதிபதி ஜி. முத்துக்குமரன் கொலைக் குற்றவாளிகளாக அறிவிக்கிறார்."},
    sources:[SK.llGuilty,SK.nlGuilty]},
   {n:7,date:"2026-04-06",type:"court",person:"maduraisessions",
    text:{en:"The court sentences all nine to death and orders them to pay ₹1.40 crore as compensation to the family.",ta:"ஒன்பது பேருக்கும் மரண தண்டனை விதித்து, குடும்பத்துக்கு ₹1.40 கோடி இழப்பீடு வழங்க நீதிமன்றம் உத்தரவிடுகிறது."},
    result:{en:"Death sentences, subject to confirmation by the High Court.",ta:"மரண தண்டனை; உயர் நீதிமன்ற உறுதிப்படுத்தலுக்கு உட்பட்டது."},
    sources:[SK.tnmDeath,SK.llDeath]},
   {n:8,date:"2026-05-02",type:"court",person:"mhc",
    text:{en:"Justices N. Anand Venkatesh and K.K. Ramakrishnan give the convicts time to file appeals and post the matter for 4 June.",ta:"நீதிபதிகள் என். ஆனந்த் வெங்கடேஷ், கே.கே. ராமகிருஷ்ணன் மேல்முறையீடு செய்ய குற்றவாளிகளுக்கு அவகாசம் அளித்து, வழக்கை ஜூன் 4க்குப் பட்டியலிடுகின்றனர்."},
    sources:[SK.ntAppeal]}
  ],
  questions:[
   {status:"open",q:{en:"Will the High Court confirm the death sentences?",ta:"மரண தண்டனைகளை உயர் நீதிமன்றம் உறுதி செய்யுமா?"}},
   {status:"open",q:{en:"Has the family received the ₹1.40 crore compensation?",ta:"₹1.40 கோடி இழப்பீடு குடும்பத்துக்குக் கிடைத்ததா?"}},
   {status:"open",q:{en:"What changed in police custody rules after Sathankulam?",ta:"சாத்தான்குளத்துக்குப் பிறகு காவல் விதிகளில் என்ன மாற்றம் வந்தது?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- Story 7: Kodanad heist and murder case ----------
   Care: do not repeat unproven allegations against named politicians. A court awarded damages to Edappadi K. Palaniswami over such statements. */
var KD = {
  dhHeist:{n:"Deccan Herald",u:"https://www.deccanherald.com/national/south/nilgiris-police-fast-track-kodanad-case-1028412.html"},
  fedSudha:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/kodanad-murder-heist-case-sit-quizzes-jayalalithaas-disowned-foster-son-178700"},
  week:{n:"The Week",u:"https://www.theweek.in/news/india/2025/05/14/kodanand-case-stalin-promises-justice-but-slow-pace-of-trial-raises-concerns.html"},
  tnmCbcid:{n:"The News Minute",u:"https://www.thenewsminute.com/article/kodanad-heist-and-murder-case-intimation-memo-filed-sessions-court-169368"},
  dhDefam:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fedappadi-k-palaniswami-wins-defamation-case-against-brother-of-kodanad-heist-cum-murder-case-accused-3266828"},
  dtNfsl:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/kodanad-murder-cum-heist-case-court-raps-delay-in-securing-forensic-records"}
};
STORIES.push({
  id:"kodanad-heist", added:"2026-12-07", uid:"TN-2026-007", slug:"kodanad-estate-heist-murder-case", scope:"tn", district:"nilgiris", status:"court", court:"district",
  nextStepText:{en:"Trial before the Nilgiris District Sessions Court; the court is waiting for forensic phone data. Next date not yet reported.",ta:"நீலகிரி மாவட்ட அமர்வு நீதிமன்றத்தில் விசாரணை; தொலைபேசித் தடயவியல் தரவுக்காக நீதிமன்றம் காத்திருக்கிறது. அடுத்த தேதி இன்னும் வெளியாகவில்லை."},
  title:{en:"Kodanad heist and murder: nine years on, still no verdict",ta:"கொடநாடு கொள்ளை, கொலை: ஒன்பது ஆண்டுகளாகியும் தீர்ப்பு இல்லை"},
  summary:{en:"In April 2017, months after J. Jayalalithaa's death, a gang broke into her Kodanad estate bungalow in the Nilgiris and a security guard was killed. The alleged prime accused, her former driver C. Kanagaraj, died in a road accident days later. Ten people were charged. Under the DMK government the case was reopened for further investigation and moved to the CB-CID. The trial in Udhagamandalam is still waiting for forensic reports.",ta:"ஜெ. ஜெயலலிதாவின் மறைவுக்குச் சில மாதங்களுக்குப் பிறகு, ஏப்ரல் 2017இல் நீலகிரியில் உள்ள அவரது கொடநாடு எஸ்டேட் பங்களாவில் ஒரு கும்பல் புகுந்தது; ஒரு காவலாளி கொல்லப்பட்டார். முக்கியக் குற்றம் சாட்டப்பட்டவரான அவரது முன்னாள் ஓட்டுநர் சி. கனகராஜ் சில நாட்களில் சாலை விபத்தில் உயிரிழந்தார். பத்து பேர் மீது குற்றப்பத்திரிகை தாக்கல் செய்யப்பட்டது. திமுக ஆட்சியில் மேல் விசாரணைக்காக வழக்கு மீண்டும் திறக்கப்பட்டு சிபிசிஐடிக்கு மாற்றப்பட்டது. உதகமண்டலத்தில் நடக்கும் விசாரணை இன்னும் தடயவியல் அறிக்கைகளுக்காகக் காத்திருக்கிறது."},
  notice:{en:"Edappadi K. Palaniswami has denied any link to the case, and the Madras High Court has awarded him damages against a person who claimed one. 1value does not repeat unproven allegations.",ta:"இந்த வழக்குடன் தனக்கு எந்தத் தொடர்பும் இல்லை என எடப்பாடி கே. பழனிசாமி மறுத்துள்ளார்; அப்படித் தொடர்பு இருப்பதாகக் கூறிய ஒருவருக்கு எதிராக அவருக்குச் சென்னை உயர் நீதிமன்றம் இழப்பீடு வழங்கியுள்ளது. நிரூபிக்கப்படாத குற்றச்சாட்டுகளை 1value மீண்டும் வெளியிடுவதில்லை."},
  updates:[
   {n:1,date:"2017-04-24",type:"event",
    text:{en:"A gang breaks into the Kodanad estate bungalow and a security guard is killed. Days later the alleged prime accused, C. Kanagaraj, a former driver at Jayalalithaa's residence, dies in a road accident. A chargesheet filed in 2017 names ten accused.",ta:"கொடநாடு எஸ்டேட் பங்களாவில் ஒரு கும்பல் புகுகிறது; ஒரு காவலாளி கொல்லப்படுகிறார். சில நாட்களில், முக்கியக் குற்றம் சாட்டப்பட்டவரும் ஜெயலலிதா இல்லத்தின் முன்னாள் ஓட்டுநருமான சி. கனகராஜ் சாலை விபத்தில் உயிரிழக்கிறார். 2017இல் தாக்கல் செய்யப்பட்ட குற்றப்பத்திரிகை பத்து பேரைக் குற்றம் சாட்டப்பட்டவர்களாகக் குறிப்பிடுகிறது."},
    sources:[KD.dhHeist,KD.fedSudha,KD.week]},
   {n:2,date:"2022-10-28",type:"document",person:"cbcid",
    text:{en:"The special public prosecutor informs the Udhagamandalam sessions court that the CB-CID has taken over the case.",ta:"வழக்கைச் சிபிசிஐடி எடுத்துக்கொண்டதாக உதகமண்டலம் அமர்வு நீதிமன்றத்தில் சிறப்பு அரசு வழக்கறிஞர் தெரிவிக்கிறார்."},
    sources:[KD.tnmCbcid]},
   {n:3,date:"2024-11-07",type:"court",person:"mhc",mentions:["eps"],
    text:{en:"Justice R.M.T. Teekaa Raman orders C. Dhanapal, Kanagaraj's elder brother who was also arrested in the case, to pay ₹1.10 crore in damages to Edappadi K. Palaniswami for defamatory statements linking him to the burglary, and bars further such statements.",ta:"இந்த வழக்கில் கைது செய்யப்பட்டவரும் கனகராஜின் அண்ணனுமான சி. தனபால், கொள்ளையுடன் எடப்பாடி கே. பழனிசாமியைத் தொடர்புபடுத்தி அவதூறாகப் பேசியதற்காக அவருக்கு ₹1.10 கோடி இழப்பீடு வழங்குமாறு நீதிபதி ஆர்.எம்.டி. டீக்கா ராமன் உத்தரவிட்டு, இனி அத்தகைய கருத்துகளைக் கூறத் தடை விதிக்கிறார்."},
    sources:[KD.dhDefam]},
   {n:4,date:"2025-03-26",type:"event",person:"cbcid",
    text:{en:"The CB-CID's special team questions V.N. Sudhakaran, a shareholder in the estate, after the High Court asked it to examine 18 people named by arrested suspects. More than 200 people have been questioned.",ta:"கைதானவர்கள் குறிப்பிட்ட 18 பேரை விசாரிக்க உயர் நீதிமன்றம் கூறியதைத் தொடர்ந்து, எஸ்டேட்டின் பங்குதாரரான வி.என். சுதாகரனைச் சிபிசிஐடி சிறப்புக் குழு விசாரிக்கிறது. 200க்கும் மேற்பட்டோர் விசாரிக்கப்பட்டுள்ளனர்."},
    sources:[KD.fedSudha]},
   {n:5,date:"2025-05-14",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},
    text:{en:"Says the accused in the Kodanad case will be brought to justice soon, as in the Pollachi case. The Week reports the trial has made little progress in four years.",ta:"பொள்ளாச்சி வழக்கைப் போல், கொடநாடு வழக்கின் குற்றவாளிகளும் விரைவில் நீதியின் முன் நிறுத்தப்படுவர் என்கிறார். நான்கு ஆண்டுகளில் விசாரணை பெரிதாக முன்னேறவில்லை என தி வீக் செய்தி கூறுகிறது."},
    sources:[KD.week]},
   {n:6,date:"2026-08-14",type:"court",person:"nilgirissessions",
    text:{en:"District Sessions Judge N. Muralidharan asks why the National Forensic Science Laboratory has not yet reported on data from 19 phones and 61 phone towers, seeks a written explanation, and advises the government to appoint a special public prosecutor. The hearing is adjourned to 16 September.",ta:"19 கைபேசிகள், 61 செல்போன் கோபுரங்களின் தரவு குறித்து தேசியத் தடயவியல் ஆய்வகம் ஏன் இன்னும் அறிக்கை தரவில்லை என மாவட்ட அமர்வு நீதிபதி என். முரளிதரன் கேட்டு, எழுத்துப்பூர்வ விளக்கம் கோருகிறார்; சிறப்பு அரசு வழக்கறிஞரை நியமிக்குமாறு அரசுக்கு அறிவுறுத்துகிறார். விசாரணை செப்டம்பர் 16க்கு ஒத்திவைக்கப்படுகிறது."},
    sources:[KD.dtNfsl]}
  ],
  questions:[
   {status:"open",q:{en:"When will the forensic phone data reach the court?",ta:"தடயவியல் தொலைபேசித் தரவு எப்போது நீதிமன்றத்தை அடையும்?"}},
   {status:"open",q:{en:"Has the TVK government appointed a special public prosecutor, as the court advised?",ta:"நீதிமன்றம் அறிவுறுத்தியபடி தவெக அரசு சிறப்பு அரசு வழக்கறிஞரை நியமித்ததா?"}},
   {status:"open",q:{en:"What did the further investigation find, nine years after the crime?",ta:"குற்றம் நடந்து ஒன்பது ஆண்டுகளுக்குப் பிறகு, மேல் விசாரணையில் என்ன கண்டறியப்பட்டது?"}}
  ],
  promises:[],
  documents:[], related:[]
});

/* ---------- Story 8: Deputy Speaker assault allegation ----------
   Care: an allegation, not a finding. Give the Deputy Speaker's response. */
var RS = {
  airDs:{n:"News On AIR",u:"https://newsonair.gov.in/tvk-legislator-jcd-prabhakar-elected-as-tamil-nadu-assembly-speaker/"},
  anProtest:{n:"Asianet Newsable",u:"https://newsable.asianetnews.com/india/dmk-protests-over-alleged-assault-by-tn-deputy-speaker-ravi-shankar-articleshow-0aqodfs"},
  dcVideo:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/video-of-man-assaulted-by-deputy-speaker-goes-viral-2003062"},
  tnmVideo:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/video-of-tn-deputy-speaker-slapping-man-goes-viral-victim-says-incident-misrepresented"},
  aniFresh:{n:"ANI",u:"https://www.aninews.in/news/national/politics/fresh-allegations-levelled-at-tn-assembly-deputy-speaker-by-man-who-claimed-to-have-been-assaulted-by-him20261109144945/"},
  anRajmohan:{n:"Asianet Newsable",u:"https://newsable.asianetnews.com/india/minister-promises-impartial-probe-into-deputy-speaker-assault-claims-articleshow-qwkdlg0"},
  dtSummon:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tn-tvk-mlas-summoned-to-chennai-cm-joseph-vijay-to-chair-key-meeting-on-november-11"},
  pioSummon:{n:"The Pioneer",u:"https://dailypioneer.com/india/vijay-summons-all-tvk-mlas-as-deputy-speaker-assault-row-escalates"},
  pioProtest:{n:"The Pioneer",u:"https://dailypioneer.com/india/dmk-protests-in-thuraiyur-as-assault-row-puts-deputy-speaker-under-pressure"},
  iansHc:{n:"IANS (via HiIndia)",u:"https://hiindia.com/madras-hc-to-hear-today-plea-over-assault-by-tn-assembly-deputy-speaker/"},
  pioHc:{n:"The Pioneer",u:"https://dailypioneer.com/india/thuraiyur-resident-moves-madras-hc-seeking-action-against-deputy-speaker-over-alleged-assault"},
  oiTransfer:{n:"Oneindia Tamil",u:"https://tamil.oneindia.com/news/madurai/madras-high-court-transfers-case-against-deputy-speaker-ravi-shankar-to-special-court-850191.html"},
  nmTransfer:{n:"Newsminimalist",u:"https://www.newsminimalist.com/articles/madurai-court-transfers-karthik-kumars-assault-petition-against-deputy-speaker-to-mp-mla-court-828eda25"}
};
STORIES.push({
  id:"deputy-speaker-assault-allegation", added:"2026-12-07", uid:"TN-2026-008", slug:"deputy-speaker-ravisankar-assault-allegation", scope:"tn", district:"tiruchirappalli", status:"court", court:"mhc",
  nextStepText:{en:"The petition is to be heard by the Madras High Court judge who hears cases involving MPs and MLAs, in Chennai. Date not yet reported."},
  title:{en:"Deputy Speaker Ravisankar and the Thuraiyur assault allegation"},
  summary:{en:"Karthik Kumar, a Thuraiyur resident and TVK member, says Tamil Nadu Assembly Deputy Speaker M. Ravisankar abused and assaulted him on 8 November 2026 when he raised drinking water and garbage problems. A video of the incident spread online. Hours later a second video showed him beside the Deputy Speaker saying it was misrepresented; he later said he was forced to record it. He has gone to the High Court seeking a case against the Deputy Speaker and action against a police inspector. The Deputy Speaker says the incident was a scuffle in a crowd."},
  notice:{en:"This is an allegation. No court has ruled on it, and the Deputy Speaker denies assaulting anyone."},
  updates:[
   {n:1,date:"2026-05-12",type:"event",person:"ravisankar",
    text:{en:"M. Ravisankar, TVK MLA from Thuraiyur in Tiruchirappalli district, is elected unopposed as Deputy Speaker of the Tamil Nadu Assembly."},
    sources:[RS.airDs]},
   {n:2,date:"2026-11-08",type:"event",mentions:["ravisankar"],
    text:{en:"Karthik Kumar of Kannabiran Colony, Thuraiyur, who says he had complained for weeks about drinking water and garbage in his area, approaches the Deputy Speaker at Manachanallur with a petition. He says he was abused and beaten, and he is admitted to the government hospital at Manachanallur. Police record his statement."},
    sources:[RS.anProtest,RS.dcVideo,RS.pioHc]},
   {n:3,date:"2026-11-09",type:"event",person:"ravisankar",
    text:{en:"A video of the incident spreads on social media. Within hours, another video shows Karthik Kumar sitting beside the Deputy Speaker and saying the incident was misrepresented and that a scuffle broke out because of the crowd."},
    sources:[RS.tnmVideo,RS.aniFresh]},
   {n:4,date:"2026-11-09",type:"reaction",person:"rajmohan",role:{en:"Minister, TVK"},
    text:{en:"Says police will hold an impartial inquiry and act if the allegations are found true. DMK spokesperson T.K.S. Elangovan criticises the alleged assault."},
    sources:[RS.anRajmohan]},
   {n:5,date:"2026-11-10",type:"event",mentions:["vijay"],
    text:{en:"Karthik Kumar is moved to Mahatma Gandhi Memorial Government Hospital in Tiruchirappalli and says he was threatened and forced to record the video withdrawing his complaint. Chief Minister Vijay summons all TVK MLAs to Chennai for a meeting on 11 November on the row and on the situation in Kallakurichi."},
    sources:[RS.dtSummon,RS.pioSummon]},
   {n:6,date:"2026-11-11",type:"reaction",
    text:{en:"The DMK's Tiruchirappalli North unit protests near the Thuraiyur bus stand, demanding a case against the Deputy Speaker."},
    sources:[RS.pioProtest,RS.anProtest]},
   {n:7,date:"2026-11-17",type:"court",person:"madurai",
    text:{en:"Karthik Kumar's petition seeking an FIR against the Deputy Speaker, and action against the Manachanallur police inspector for not acting on his complaint, comes up before the Madurai Bench. His lawyer, Pon Murugesan, says his client is being harassed for seeking action."},
    sources:[RS.iansHc]},
   {n:8,date:"2026-12-02",type:"court",person:"madurai",
    text:{en:"After an earlier adjournment at the government's request, the Madurai Bench accepts the state's request to transfer the petition to the court that hears cases involving MPs and MLAs, before Justice Lakshminarayanan in Chennai. The petition says police registered his complaint against unidentified persons instead of the Deputy Speaker."},
    sides:[{side:{en:"Petitioner"},text:{en:"Says he was abused, threatened and assaulted, that an inspector made him record a denial video, and that he and his family face threats."}},{side:{en:"The Deputy Speaker"},text:{en:"Has said the incident was misrepresented on social media and that he and Karthik Kumar work together for the party."}}],
    sources:[RS.oiTransfer,RS.nmTransfer,RS.pioHc]}
  ],
  questions:[
   {status:"open",q:{en:"Will the police register a case naming the Deputy Speaker?"}},
   {status:"open",q:{en:"Who recorded the video in which the complainant withdrew his allegation, and was he pressured?"}},
   {status:"open",q:{en:"Has the TVK taken any party action?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-11-09",status:"pending",what:{en:"An impartial police inquiry, with action if the allegations are true"},note:{en:"The complainant says police have not acted against the Deputy Speaker."}}
  ],
  documents:[], related:[]
});


/* ---- batch-h1.js ---- */
/* ===== Batch h1: five follow-up stories (TN-2026-028, TN-2026-009 to TN-2026-012) =====
   All politicians named as accused here are accused, not convicted. */

Object.assign(DISTRICTS, {
  villupuram:{en:"Villupuram"}
});

Object.assign(PEOPLE, {
  h1_anbil:{num:1100,slug:"anbil-mahesh-poyyamozhi",kind:"politician",noindex:true,name:{en:"Anbil Mahesh Poyyamozhi"},detail:{en:"DMK, former School Education Minister (2021 to 2026). Status: accused in the private school approvals case, arrested on 26 Oct 2026. Not convicted. He denies the allegations."}},
  h1_pcchennai:{num:1101,slug:"special-court-pc-act-chennai",kind:"court",name:{en:"Special Court for Prevention of Corruption Act cases, Chennai"},detail:{en:"Trial court for corruption cases"}},
  h1_ccb:{num:1102,slug:"central-crime-branch-greater-chennai-police",kind:"agency",name:{en:"Central Crime Branch (CCB), Greater Chennai Police"},detail:{en:"Investigating the private school approvals case"}},
  h1_nehru:{num:1103,slug:"kn-nehru",kind:"politician",noindex:true,name:{en:"K.N. Nehru"},detail:{en:"DMK principal secretary, MLA from Tiruchirappalli West, Municipal Administration Minister from 2021 to 2026. Status: named as an accused in two DVAC FIRs. Not convicted."}},
  h1_inbadurai:{num:1104,slug:"is-inbadurai",kind:"politician",name:{en:"I.S. Inbadurai"},detail:{en:"AIADMK, Rajya Sabha member, petitioner in the K.N. Nehru case"}},
  h1_ponmudy:{num:1105,slug:"k-ponmudy",kind:"politician",noindex:true,name:{en:"K. Ponmudy"},detail:{en:"DMK, former minister. Acquitted in the red sand quarrying case on 2 Apr 2026; the state's appeal against the acquittal is pending."}},
  h1_villupuramcourt:{num:1106,slug:"principal-district-court-villupuram",kind:"court",name:{en:"Principal District and Sessions Court, Villupuram"},detail:{en:"Trial court in the red sand quarrying case"}},
  h1_tasmac:{num:1107,slug:"tasmac",kind:"company",name:{en:"TASMAC"},detail:{en:"Tamil Nadu State Marketing Corporation, the state-owned liquor retailer"}}
});

/* ---------- Story TN-2026-028: Anbil Mahesh private school approvals case ---------- */
var H1_1 = {
  tnmAb:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-hc-denies-anticipatory-bail-to-anbil-mahesh-in-alleged-school-approval-racket"},
  week:{n:"The Week",u:"https://www.theweek.in/news/india/2026/10/26/anbil-mahesh-arrested-rivate-schools-scam.html"},
  oneindia:{n:"Oneindia",u:"https://www.oneindia.com/chennai/rs-100-crore-school-approvals-and-party-funds-why-anbil-mahesh-was-arrested-8243261.html"},
  c360:{n:"Careers360 (PTI)",u:"https://news.careers360.com/anbil-mahesh-private-school-approval-fraud-case-tamil-nadu-former-education-minister-booked-rs-100-cr-fir-chennai-crime-branch"},
  aniRemand:{n:"ANI",u:"https://www.aninews.in/news/national/general-news/former-tn-minister-anbil-mahesh-remanded-to-judicial-custody-till-nov-6-in-rs-100-crore-private-school-approval-case20261027023313/"},
  hansStalin:{n:"The Hans India (IANS)",u:"https://www.thehansindia.com/news/cities/chennai/stalin-condemns-former-tn-ministers-arrest-accuses-vijay-govt-of-political-vendetta-1136108"},
  dtAadhav:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/evidence-led-to-arrest-not-vendetta-minister-aadhav-arjuna"},
  dtCustody:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/court-extends-anbil-maheshs-custody-till-november-18"},
  dtBail:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/witnesses-materials-indicate-party-fund-extortion-says-spl-court-denies-anbil-mahesh-bail"},
  pkBail:{n:"Punjab Kesari (IANS)",u:"https://english.punjabkesari.com/india/chennai-special-court-rejects-bail-plea-of-former-dmk-minister-anbil-mahesh-in-school-approval-scam"},
  llNotice:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-anbil-mahesh-bail-plea-state-asked-to-respond-558211"},
  llReserved:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-anbil-mahesh-bail-plea-orders-reserved-561102"},
  bbReserved:{n:"Bar and Bench",u:"https://www.barandbench.com/news/madras-high-court-reserves-verdict-on-former-tn-education-minister-anbil-maheshs-bail-plea-in-corruption-case"},
  minnambalam:{n:"Minnambalam (Tamil)",u:"https://minnambalam.com/high-court-question-in-anbil-mahesh-bail-case"}
};
STORIES.push({
  id:"anbil-mahesh-school-approvals-case", added:"2026-12-07", uid:"TN-2026-028", slug:"anbil-mahesh-private-school-approvals-case", scope:"tn", district:"chennai", status:"court", court:"mhc",
  nextStepText:{en:"The Madras High Court has reserved its order on his bail plea. No date for the verdict has been announced. No chargesheet has been reported yet."},
  title:{en:"Anbil Mahesh and the ₹100 crore private school approvals case: arrest, bail refusals and a pending verdict"},
  summary:{en:"Police allege that during the DMK government, an unregistered private schools association collected about ₹100 crore from private schools by promising government approvals, sometimes calling the money a \"party fund\". The case began with a complaint by a private schools federation, and the association's leader was arrested in June 2026. Former School Education Minister Anbil Mahesh Poyyamozhi was later named as an accused and was arrested on 26 October 2026, hours after the High Court refused him anticipatory bail. A special court refused him bail on 10 November, and the High Court reserved its order on his fresh bail plea on 3 December. He denies the allegations, and the DMK calls the case political vendetta. No chargesheet has been reported so far."},
  notice:{en:"Anbil Mahesh Poyyamozhi and the other people named in this case are accused, not convicted. The ₹100 crore figure is an allegation by the police, not a court finding."},
  updates:[
   {n:1,date:"2026-06-27",type:"event",person:"h1_ccb",
    text:{en:"The Central Crime Branch arrests B.T. Arasakumar, a DMK spokesperson who headed an unregistered body called the Tamil Nadu Private Schools Association. The case began with a complaint from D.C. Ilangovan, secretary of a private schools federation, who said schools paid money for approvals that never came and did not get it back. Arasakumar was later detained under the Goondas Act on 14 July and got statutory bail on 29 September after the police missed the 90-day deadline for a final report."},
    sources:[H1_1.tnmAb,H1_1.week,H1_1.oneindia]},
   {n:2,date:"2026-09-16",type:"event",person:"h1_ccb",mentions:["h1_anbil"],
    text:{en:"The police search nine places in Chennai and Tiruchirappalli, including premises linked to Anbil Mahesh, and seize documents, phones and laptops. They add Prevention of Corruption Act charges and name him in the FIR. A second round of searches follows on 29 September. Police say about 177 schools are linked to the case."},
    sources:[H1_1.c360,H1_1.tnmAb]},
   {n:3,date:"2026-09-17",type:"reaction",person:"h1_anbil",role:{en:"Former School Education Minister, DMK"},
    text:{en:"Says he has \"no guilt and no fear\" and that the seized files were routine material from his time as minister, such as exam results and district reviews. He is summoned for questioning the next day."},
    sources:[H1_1.c360]},
   {n:4,date:"2026-10-01",type:"event",person:"ed",
    text:{en:"The Enforcement Directorate registers a separate money laundering case to trace where the money went."},
    sources:[H1_1.tnmAb,H1_1.week]},
   {n:5,date:"2026-10-26",type:"court",person:"mhc",mentions:["h1_anbil"],
    text:{en:"Justice V. Lakshminarayanan dismisses his anticipatory bail plea, which was argued on 21 October."},
    sides:[{side:{en:"For the state"},text:{en:"The prosecution said custodial questioning was needed, including to trace a co-accused who was absconding at the time."}},{side:{en:"For Anbil Mahesh"},text:{en:"Senior Advocate P. Wilson said police had already searched his premises and questioned him for more than eight hours, and that he had cooperated and would keep doing so."}}],
    sources:[H1_1.tnmAb,H1_1.week]},
   {n:6,date:"2026-10-26",type:"event",person:"h1_ccb",mentions:["h1_anbil"],
    text:{en:"Hours after the High Court order, the police arrest Anbil Mahesh. He is remanded to judicial custody and lodged in Puzhal prison, and police later get short periods of custody to question him. He denies the allegations and has asked the High Court to quash the FIR."},
    sources:[H1_1.week,H1_1.oneindia,H1_1.aniRemand]},
   {n:7,date:"2026-10-26",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Calls the arrest political vendetta by the TVK government, says Anbil Mahesh had cooperated with investigators, and says he will fight the case through the courts."},
    sources:[H1_1.hansStalin,H1_1.week]},
   {n:8,date:"2026-10-27",type:"reaction",person:"aadhav",role:{en:"Minister, TVK government"},
    text:{en:"Says the arrest was based on evidence and was not vendetta, and that the government is also reviewing other departments, starting with highways contracts."},
    sources:[H1_1.dtAadhav]},
   {n:9,date:"2026-11-06",type:"court",person:"h1_pcchennai",mentions:["h1_anbil"],
    text:{en:"The special court extends his judicial custody to 18 November and reserves its order on his bail plea."},
    sources:[H1_1.dtCustody]},
   {n:10,date:"2026-11-10",type:"court",person:"h1_pcchennai",mentions:["h1_anbil"],
    text:{en:"Special Judge L.S. Sathiyamurthy rejects his bail plea. The court says the material on record prima facie points to his involvement, the probe is at an early stage, and some accused are still not in custody."},
    sides:[{side:{en:"For Anbil Mahesh"},text:{en:"The defence said there was no direct evidence against him, his phones were already seized, and it questioned why the estimated amount kept rising in the police's claims."}},{side:{en:"For the prosecution"},text:{en:"Said the investigation was at an early stage and further questioning was needed."}}],
    sources:[H1_1.dtBail,H1_1.pkBail]},
   {n:11,date:"2026-11-12",type:"court",person:"mhc",mentions:["h1_anbil"],
    text:{en:"He moves the High Court for bail. Justice Lakshminarayanan issues notice and asks the state to file its reply by 17 November. His lawyers point out that the co-accused who was absconding has since surrendered."},
    sources:[H1_1.llNotice]},
   {n:12,date:"2026-12-03",type:"court",person:"mhc",mentions:["h1_anbil"],
    text:{en:"After hearing both sides, Justice Lakshminarayanan reserves his order on bail without fixing a date. During the hearing the judge asks what would be gained by keeping him in jail after two rounds of police custody, and whether witnesses were still afraid after the change of government. His petition to quash the FIR is pending before the same judge."},
    sides:[{side:{en:"For the state"},text:{en:"Said the probe was at a crucial stage and he could influence witnesses, though it did not claim he would flee."}},{side:{en:"For Anbil Mahesh"},text:{en:"Senior Advocates Neeraj Kishan Kaul and P. Wilson said bail is the rule, he had spent 37 days in custody and been questioned at length, the evidence was already with the police, and the case is politically motivated."}}],
    sources:[H1_1.llReserved,H1_1.bbReserved,H1_1.minnambalam]}
  ],
  questions:[
   {status:"open",q:{en:"When will the High Court rule on his bail plea and on his petition to quash the FIR?"}},
   {status:"open",q:{en:"When will the police file a chargesheet, and whom will it name?"}},
   {status:"open",q:{en:"What has the ED's money laundering case found so far?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- Story TN-2026-009: K.N. Nehru FIRs based on ED material ---------- */
var H1_2 = {
  llOrder:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tn-dvac-fir-against-minister-kn-nehru-ed-materials-523921"},
  week:{n:"The Week",u:"https://www.theweek.in/news/india/2026/10/29/k-n-nehru-under-dvac-scanner-how-a-legal-battle-unfolded-behind-the-raids.html"},
  tnmFir:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/dvac-registers-fir-against-ex-minister-kn-nehru-in-cash-for-jobs-case"},
  tnmTender:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tamil-nadu-dvac-books-ex-minister-kn-nehru-12-others-over-tender-irregularities"},
  ttSearch:{n:"Telangana Today",u:"https://telanganatoday.com/dvac-searches-nehru-premises-stalin-alleges-political-vendetta"},
  air:{n:"News On AIR",u:"https://newsonair.gov.in/tamil-nadu-dvac-officials-conduct-searches-at-premises-of-former-minister-k-n-nehru/"},
  federal:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/dvac-raids-25-premises-linked-to-kn-nehru-in-tamil-nadu-cash-for-jobs-case-261099"},
  sfSearch:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/dvac-searches-25-locations-in-tamil-nadu-in-alleged-%e2%82%b9634-crore-recruitment-bribery-case-involving-kn-nehru/"},
  sfAll:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/all-the-dmks-men-not-just-anbil-mahesh-10-other-former-ministers-face-corruption-probes/"},
  bbSc:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/supreme-court-rejects-former-tn-minister-kn-nehrus-plea-against-order-for-fir-in-cash-for-jobs-case"},
  etvSc:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/supreme-court-dismisses-petition-filed-by-former-dmk-minister-k-n-nehru-in-cash-for-job-scam-enn26110202886"},
  dtKavi:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/dvac-arrests-kavi-prasad-in-rs-1020-crore-tender-manipulation-case"},
  printKavi:{n:"ThePrint (PTI)",u:"https://theprint.in/india/former-dmk-minister-k-n-nehrus-aide-arrested-by-dvac-in-tender-scam/3110489/"}
};
STORIES.push({
  id:"kn-nehru-ed-material-fir", added:"2026-12-07", uid:"TN-2026-009", slug:"kn-nehru-dvac-fir-ed-material", scope:"tn", district:"tiruchirappalli", status:"ongoing",
  nextStepText:{en:"The DVAC is investigating both cases. No chargesheet has been reported yet."},
  title:{en:"K.N. Nehru and the FIRs built on ED material: jobs and tenders in the Municipal Administration department"},
  summary:{en:"In 2025 the Enforcement Directorate sent the Tamil Nadu police material alleging bribery in jobs and in contracts in the Municipal Administration and Water Supply department, which K.N. Nehru headed as minister from 2021 to 2026. On a plea by AIADMK MP I.S. Inbadurai, the Madras High Court ordered the DVAC in February 2026 to register a case. After the change of government, the DVAC filed an FIR on the jobs allegations in June and a second FIR on tender allegations in September. The courts, including the Supreme Court in November, refused to stop the jobs case. The DVAC has searched his premises twice and arrested an associate in the tender case. Nehru and the DMK say the cases are politically motivated."},
  notice:{en:"K.N. Nehru and the others named in these FIRs are accused, not convicted. The amounts mentioned are allegations by the ED and the DVAC. An FIR is the start of an investigation, not a finding of guilt."},
  updates:[
   {n:1,date:"2026-02-20",type:"court",person:"mhc",mentions:["h1_nehru","h1_inbadurai","ed","dvac"],
    text:{en:"A bench of Chief Justice Manindra Mohan Shrivastava and Justice G. Arul Murugan directs the DVAC to register a case and investigate. In October 2025 the ED had sent the state police chief 232 pages of material alleging a cash-for-jobs racket in the department and asked for action. The court says the material shows a prima facie case and the state was delaying by planning only a preliminary enquiry. The petitioners were K. Athinarayanan and AIADMK MP I.S. Inbadurai."},
    sides:[{side:{en:"For the then DMK government"},text:{en:"The state said it had acted quickly and sent the material to the DVAC, which had started an enquiry under its manual."}}],
    sources:[H1_2.llOrder,H1_2.week]},
   {n:2,date:"2026-06-05",type:"document",person:"dvac",mentions:["h1_nehru"],
    text:{en:"After the TVK government takes office, the DVAC registers the FIR on the jobs allegations. It names Nehru, his brothers N. Ravichandran and K.N. Manivannan, an IAS officer and others. The ED's material alleges bribes of ₹25 lakh to ₹35 lakh per post in recruitment to 2,538 posts. In the meantime, Inbadurai had filed a contempt plea over the delay, and the earlier government had sought a review of the February order."},
    sources:[H1_2.tnmFir,H1_2.week]},
   {n:3,date:"2026-06-05",type:"court",person:"mhc",mentions:["h1_nehru","ag"],
    text:{en:"The High Court stays further action on the FIR until the 23 June hearing. The new government decides to withdraw the previous government's review petition."},
    sides:[{side:{en:"For K.N. Nehru"},text:{en:"His counsel said the FIR broke an earlier assurance that no coercive steps would be taken until pending petitions were heard."}},{side:{en:"For the state"},text:{en:"Advocate General Vijay Narayan said that undertaking was not in his records and the court itself had ordered the FIR on 20 February."}}],
    sources:[H1_2.tnmFir]},
   {n:4,date:"2026-09-04",type:"document",person:"dvac",mentions:["h1_nehru","ed"],
    text:{en:"The DVAC registers a second FIR, on alleged tender rigging, against Nehru and 12 others including his brothers, two former MLAs, contractors and an associate, Kavi Prasad. It is based on a 258-page ED report sent in December 2025, which alleges contracts were fixed for select bidders in return for 7.5% to 10% of their value, with wrongful gains of about ₹1,020 crore."},
    sources:[H1_2.tnmTender,H1_2.printKavi]},
   {n:5,date:"2026-09-05",type:"event",person:"dvac",mentions:["h1_nehru"],
    text:{en:"The DVAC searches premises linked to Nehru, including his home in Tiruchirappalli and places in Chennai."},
    sources:[H1_2.ttSearch,H1_2.air]},
   {n:6,date:"2026-09-05",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Calls the searches politically motivated and an attempt to intimidate the Opposition, and says the party will fight the cases legally."},
    sources:[H1_2.ttSearch]},
   {n:7,date:"2026-09-05",type:"reaction",person:"nirmal",role:{en:"Law Minister, TVK government"},
    text:{en:"Says the searches are a routine legal step based on evidence and complaints, and denies any vendetta."},
    sources:[H1_2.ttSearch]},
   {n:8,date:"2026-10-26",type:"court",person:"mhc",mentions:["h1_nehru","h1_inbadurai"],
    text:{en:"A bench of Chief Justice S.A. Dharmadhikari and Justice G. Arul Murugan dismisses Nehru's review petition against the February order, lets the state withdraw its own review, and closes the contempt case. The court notes that an FIR is only a first step and does not decide guilt. Nehru had argued he was not heard before the February order."},
    sources:[H1_2.week,H1_2.federal]},
   {n:9,date:"2026-10-29",type:"event",person:"dvac",mentions:["h1_nehru"],
    text:{en:"The DVAC searches 25 places linked to Nehru and others in the jobs case, including his homes in Tiruchirappalli and Chennai and premises of his brother Ravichandran. Stalin again calls it vendetta timed before the Tiruchirappalli East by-election. By then Nehru had filed an appeal in the Supreme Court, and the state had filed a caveat there."},
    sources:[H1_2.federal,H1_2.sfSearch,H1_2.week,H1_2.sfAll]},
   {n:10,date:"2026-11-02",type:"court",person:"sc",mentions:["h1_nehru"],
    text:{en:"Justices Dipankar Datta and Sheel Nagu decline to hear Nehru's appeal and find no reason to interfere with the High Court's orders."},
    sides:[{side:{en:"For K.N. Nehru"},text:{en:"His counsel said the High Court order was passed without hearing him."}}],
    result:{en:"The jobs FIR and the DVAC investigation continue."},
    sources:[H1_2.bbSc,H1_2.etvSc]},
   {n:11,date:"2026-11-26",type:"event",person:"dvac",
    text:{en:"The DVAC arrests Kavi Prasad, described as a close associate of Nehru, in the tender case after he appears on summons. Investigators accuse him of acting as a go-between; he had been stopped at Chennai airport in September under a lookout notice. No statement from him or from Nehru was reported."},
    sources:[H1_2.dtKavi,H1_2.printKavi]}
  ],
  questions:[
   {status:"open",q:{en:"When will the DVAC file chargesheets in the jobs case and the tender case?"}},
   {status:"open",q:{en:"Will the DVAC question or arrest K.N. Nehru himself?"}},
   {status:"open",q:{en:"What happens to the candidates who allegedly paid for jobs, and to the 2,538 appointments?"}}
  ],
  promises:[], documents:[
   {date:"2026-02-20",url:H1_2.llOrder.u,title:{en:"Madras High Court order directing the DVAC to register a case (report by LiveLaw)"}}
  ], related:[]
});

/* ---------- Story TN-2026-010: K. Ponmudy red sand quarrying case appeal ---------- */
var H1_3 = {
  scrollSearch:{n:"Scroll",u:"https://scroll.in/latest/1052742/scroll_in"},
  scrollEd:{n:"Scroll",u:"https://scroll.in/latest/1052865/scroll_in"},
  ntAcquit:{n:"News Today",u:"https://newstodaynet.com/2026/04/03/ponmudy-acquitted-in-red-sand-quarry-case/"},
  llNoticeEd:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-ponmudi-pmla-case-quash-plea-notice-issued-551827"},
  sfQuash:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/madras-high-court-quashes-ed-case-against-former-minister-k-ponmudy/"},
  ntQuash:{n:"News Today",u:"https://newstodaynet.com/2026/10/14/hc-quashes-money-laundering-case-against-ponmudy/"},
  nmAppeal:{n:"News Minimalist (summary of The Hindu)",u:"https://www.newsminimalist.com/articles/tamil-nadu-appeals-ponmudy-acquittal-in-indian-rupee2837-crore-red-sand-quarrying-case-82177dfe"},
  llAppeal:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-ponmudi-acquittal-red-sand-mining-case-appeal-filed-559835"},
  llRound:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-weekly-roundup-november-23-to-november-29-2026-560528"}
};
STORIES.push({
  id:"ponmudy-red-sand-appeal", added:"2026-12-07", uid:"TN-2026-010", slug:"ponmudy-red-sand-quarrying-case-appeal", scope:"tn", district:"villupuram", status:"court", court:"mhc",
  nextStepText:{en:"The Madras High Court must first decide whether to excuse the state's 166-day delay in filing the appeal. No next date has been reported."},
  title:{en:"K. Ponmudy red sand quarrying case: acquittal, ED case quashed, and the state's appeal"},
  summary:{en:"A 2012 FIR accused K. Ponmudy, Mines Minister from 2007 to 2011, of giving red sand quarrying licences in Villupuram district to his son and associates, who allegedly dug far more than allowed, causing a loss of about ₹28 crore to the state. The ED built a money laundering case on it and searched his premises in 2023, when he was a DMK minister. On 2 April 2026 a Villupuram court acquitted Ponmudy and six others, citing lack of evidence. In October the High Court quashed the ED case because the main case had ended in acquittal. In November 2026 the state appealed against the acquittal, 166 days late, and the High Court issued notice on its request to excuse the delay."},
  notice:{en:"K. Ponmudy and the others were acquitted by the trial court. The state's appeal is pending, and the allegations remain unproven."},
  updates:[
   {n:1,date:"2023-07-17",type:"event",person:"ed",mentions:["h1_ponmudy"],
    text:{en:"The ED searches premises of Ponmudy, then Higher Education Minister, and his son, MP Gautham Sigamani, in a money laundering case linked to the quarrying licences. Both are taken for questioning. A month earlier the High Court had refused to stay the case on the son's petition."},
    sources:[H1_3.scrollSearch]},
   {n:2,date:"2023-07-17",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Calls the searches a diversion ahead of an Opposition meeting in Bengaluru, says earlier cases against Ponmudy were dismissed, and says he will face this case legally."},
    sources:[H1_3.scrollSearch]},
   {n:3,date:"2023-07-18",type:"event",person:"ed",mentions:["h1_ponmudy"],
    text:{en:"The ED says it seized documents, cash and foreign currency that it calls unexplained, and fixed deposit receipts, during searches at seven places. These are the agency's claims; Ponmudy's response was not reported."},
    sources:[H1_3.scrollEd]},
   {n:4,date:"2026-04-02",type:"court",person:"h1_villupuramcourt",mentions:["h1_ponmudy"],
    text:{en:"Principal District Judge A. Manimozhi acquits all seven accused, including Ponmudy and his son, for lack of evidence. Of 57 prosecution witnesses, 33 turned hostile. The court finds no link between the licences and any illegal gain, and calls the loss figures speculative."},
    result:{en:"All seven accused acquitted."},
    sources:[H1_3.ntAcquit,H1_3.llAppeal,H1_3.nmAppeal]},
   {n:5,date:"2026-09-25",type:"court",person:"mhc",mentions:["h1_ponmudy","ed"],
    text:{en:"A bench of Chief Justice S.A. Dharmadhikari and Justice G. Arul Murugan issues notice to the ED on Ponmudy's plea to quash the money laundering case, which was at the stage of framing charges in a Chennai special court."},
    sides:[{side:{en:"For K. Ponmudy"},text:{en:"Said that once he was acquitted in the main case, the money laundering case could not survive in law."}}],
    sources:[H1_3.llNoticeEd]},
   {n:6,date:"2026-10-13",type:"court",person:"mhc",mentions:["h1_ponmudy","ed"],
    text:{en:"The same bench quashes the ED case against Ponmudy and others, following a Supreme Court ruling that such cases cannot go on after acquittal in the main offence."},
    result:{en:"ED case quashed."},
    sources:[H1_3.sfQuash,H1_3.ntQuash]},
   {n:7,date:"2026-11-25",type:"court",person:"mhc",mentions:["h1_ponmudy"],
    text:{en:"As reported on this date, the state, through Villupuram police, has appealed against the acquittal. Justice V. Lakshminarayanan issues notice to Ponmudy and the other accused on the state's request to excuse a 166-day delay in filing the appeal."},
    sources:[H1_3.llAppeal,H1_3.nmAppeal,H1_3.llRound]}
  ],
  questions:[
   {status:"open",q:{en:"Will the High Court excuse the 166-day delay and admit the appeal?"}},
   {status:"open",q:{en:"If the acquittal is overturned, could the ED's quashed case be revived?"}},
   {status:"open",q:{en:"Why did so many prosecution witnesses turn hostile?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- Story TN-2026-011: TASMAC ED case and the Supreme Court stay ---------- */
var H1_4 = {
  sfHc:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/madras-high-court-rejects-pleas-filed-by-tamil-nadu-and-tasmac-ed-to-continue-probe"},
  weekHc:{n:"The Week",u:"https://www.theweek.in/news/india/2025/04/23/madras-high-court-dismisses-tasmac-plea-against-enforcement-directorate-search-and-seizure-operations.amp.html"},
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/2025_TASMAC_scam"},
  ltWithdraw:{n:"Law Trend",u:"https://lawtrend.in/tamil-nadu-withdraws-pleas-against-ed-from-supreme-court-defers-to-madras-high-court/"},
  bbWithdraw:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/tamil-nadu-withdraws-transfer-petition-supreme-court-ed-vs-tasmac-case"},
  outlookStay:{n:"Outlook",u:"https://www.outlookindia.com/national/supreme-court-stays-ed-investigation-against-tamil-nadus-tasmac-says-ed-crossing-all-limits"},
  dhEps:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fno-smoke-without-fire-says-palaniswami-on-ed-probe-into-tasmac-3556664"},
  bbAbsolute:{n:"Bar and Bench",u:"https://www.barandbench.com/amp/story/news/supreme-court-halts-eds-money-laundering-probe-against-tasmac-pending-decision-on-pmla-review"},
  llExtend:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/wont-it-encroach-upon-states-right-supreme-court-extends-stay-of-ed-investigation-against-tamil-nadus-tasmac-306901"},
  fedOct:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/sc-halts-ed-probe-into-tasmac-citing-overreach-on-state-rights-211478"},
  llRajesh:{n:"LiveLaw",u:"https://www.livelaw.in/amp/top-stories/supreme-court-dismisses-tamil-nadu-businessmans-challenge-to-ed-search-in-tasmac-money-laundering-case-538419"},
  fedSb:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/tasmac-case-senthil-balajji-anticipatory-bail-rejected-hc-251979"},
  ttSb:{n:"Telangana Today",u:"https://telanganatoday.com/sc-grants-interim-anticipatory-bail-to-senthil-balaji-in-tasmac-corruption-case"},
  newsxSb:{n:"NewsX",u:"https://www.newsx.com/india/supreme-court-stays-fir-against-dmk-leader-senthil-balaji-in-tasmac-scam-case-254924/"},
  llReview:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-pmla-review-bench-reconstituted-by-consent-justice-ujjal-bhuyan-nk-singh-replaced-by-justices-joymalya-bagchi-vmohana-546631"}
};
STORIES.push({
  id:"tasmac-ed-case", added:"2026-12-07", uid:"TN-2026-011", slug:"tasmac-ed-money-laundering-case-supreme-court-stay", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"The Supreme Court will take up TASMAC's appeals only after it decides the review of its 2022 PMLA judgment. Until then, its stay on the ED probe against TASMAC stays in place. No date has been fixed."},
  title:{en:"TASMAC ₹1,000 crore ED case: the Supreme Court's stay and the new state case"},
  summary:{en:"In March 2025 the ED searched the headquarters of TASMAC, the state-owned liquor retailer, and alleged that more than ₹1,000 crore was siphoned off through rigged tenders and cash deals. The Madras High Court allowed the probe, but in May 2025 the Supreme Court stayed it, questioning whether the ED was overstepping into the state's area. In October 2025 the court made the stay absolute until it decides the pending review of its 2022 PMLA judgment, and we found no report of the stay being lifted as of 7 December 2026. After the change of government, the DVAC filed its own FIR in July 2026 naming former minister V. Senthil Balaji, partly based on ED documents. The Supreme Court has stayed his arrest in that case."},
  notice:{en:"V. Senthil Balaji and others named in the TASMAC cases are accused, not convicted. The ₹1,000 crore figure is the ED's allegation, not a court finding."},
  updates:[
   {n:1,date:"2025-03-06",type:"event",person:"ed",mentions:["h1_tasmac"],
    text:{en:"The ED begins searches at TASMAC's head office in Chennai, which run until 8 March. TASMAC and the DMK government go to the High Court, calling the searches illegal and saying staff were harassed."},
    sources:[H1_4.sfHc]},
   {n:2,date:"2025-03-13",type:"event",person:"ed",mentions:["h1_tasmac","senthil"],
    text:{en:"The ED alleges that a network of officials and distillery and bottling firms siphoned off more than ₹1,000 crore through manipulated tenders and unaccounted cash. Then minister V. Senthil Balaji says the Centre is using the ED against rival parties ahead of the elections."},
    sources:[H1_4.wiki]},
   {n:3,date:"2025-04-08",type:"court",person:"sc",mentions:["h1_tasmac"],
    text:{en:"The state and TASMAC withdraw their pleas in the Supreme Court to move the case out of the Madras High Court, after the bench says the High Court should decide first."},
    sources:[H1_4.ltWithdraw,H1_4.bbWithdraw]},
   {n:4,date:"2025-04-23",type:"court",person:"mhc",mentions:["h1_tasmac","ed"],
    text:{en:"Justices S.M. Subramaniam and K. Rajasekar dismiss the pleas against the searches. They say money laundering is a crime against the nation and some inconvenience cannot justify cancelling the searches, and allow the ED to continue."},
    sources:[H1_4.sfHc,H1_4.weekHc]},
   {n:5,date:"2025-05-22",type:"court",person:"sc",mentions:["h1_tasmac","ed"],
    text:{en:"A bench of Chief Justice B.R. Gavai and Justice A.G. Masih stays the ED's probe against TASMAC. The Chief Justice says the ED is \"crossing all limits\" and asks how a case can be filed against a corporation and where the main offence is."},
    result:{en:"ED probe against TASMAC stayed."},
    sources:[H1_4.outlookStay]},
   {n:6,date:"2025-05-25",type:"reaction",person:"eps",role:{en:"AIADMK general secretary"},
    text:{en:"Says only a probe can bring out the facts and there is \"no smoke without fire\", but declines to say more because the matter is before the Supreme Court."},
    sources:[H1_4.dhEps]},
   {n:7,date:"2025-10-14",type:"court",person:"sc",mentions:["h1_tasmac","ed"],
    text:{en:"Chief Justice Gavai and Justice K. Vinod Chandran make the stay absolute and say TASMAC's appeals will be heard only after the court decides the review of its 2022 Vijay Madanlal Choudhary judgment on the PMLA. The bench asks what happens to the federal structure if the ED steps into the state's right to investigate."},
    sides:[{side:{en:"For TASMAC and the state"},text:{en:"Said the state's vigilance wing had already filed dozens of FIRs, and objected to the seizure of officers' phones."}},{side:{en:"For the ED"},text:{en:"Said the state's own FIRs were the base offence and its searches found evidence of money laundering."}}],
    sources:[H1_4.bbAbsolute,H1_4.llExtend,H1_4.fedOct]},
   {n:8,date:"2026-06-19",type:"court",person:"sc",
    text:{en:"Chief Justice Surya Kant and Justice V. Mohana dismiss a Chennai businessman's challenge to ED searches at his home in the TASMAC case. TASMAC's own petitions are noted as still pending."},
    sources:[H1_4.llRajesh]},
   {n:9,date:"2026-07-30",type:"court",person:"mhc",mentions:["senthil","dvac"],
    text:{en:"Under the new TVK government, the DVAC has registered an FIR in July naming Senthil Balaji as the main accused over alleged irregularities in TASMAC bar tenders and transport contracts. The FIR relies partly on ED documents, while the Supreme Court's stay on the ED probe remains. Justice G.K. Ilanthiraiyan rejects his plea for anticipatory bail, saying the material shows a prima facie case."},
    sides:[{side:{en:"For Senthil Balaji"},text:{en:"Said the FIR made only general allegations and he had no link to offences by TASMAC officials."}}],
    sources:[H1_4.fedSb]},
   {n:10,date:"2026-07-31",type:"court",person:"sc",mentions:["senthil"],
    text:{en:"A bench of Chief Justice Surya Kant and Justice Joymalya Bagchi stays his arrest, on condition that he cooperates, surrenders his passport and does not influence witnesses, and issues notice to the state. The bench asks why custody is needed in a case resting largely on documents."},
    sides:[{side:{en:"For Senthil Balaji"},text:{en:"Said the FIR was filed after the change of government and copies an ED affidavit from another case."}},{side:{en:"For the state"},text:{en:"Said the allegations are grave and he blocked the FIR while he was minister."}}],
    sources:[H1_4.ttSb,H1_4.newsxSb]},
   {n:11,date:"2026-08-20",type:"court",person:"sc",
    text:{en:"The Supreme Court reconstitutes the bench hearing the PMLA review petitions, on which the TASMAC appeals depend. The bench is to hear objections on whether the reviews can go ahead before the main issues. No ruling on the review was reported as of 7 December 2026."},
    sources:[H1_4.llReview]}
  ],
  questions:[
   {status:"open",q:{en:"When will the Supreme Court decide the PMLA review, and with it the fate of the stay on the ED's TASMAC probe?"}},
   {status:"open",q:{en:"Will the TVK government keep defending TASMAC against the ED, as the earlier government did?"}},
   {status:"open",q:{en:"Where does the DVAC's case against Senthil Balaji stand after the Supreme Court stayed his arrest?"}}
  ],
  promises:[], documents:[], related:["senthil-balaji-cash-for-jobs"]
});

/* ---------- Story TN-2026-012: Election petitions against CM Vijay's Perambur win ---------- */
var H1_5 = {
  bbFour:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/four-election-petitions-filed-before-madras-high-court-challenging-cm-vijays-perambur-win"},
  printShekar:{n:"ThePrint (PTI)",u:"https://theprint.in/india/dmk-candidate-files-plea-in-hc-against-cm-vijays-election-from-perambur-assembly-constituency/2980118/"},
  bbNotice:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/madras-hc-issues-notice-to-cm-vijay-minister-aadhav-arjuna-on-petitions-challenging-their-election-wins"},
  ntFresh:{n:"News Today",u:"https://newstodaynet.com/2026/07/21/perambur-election-case-hc-orders-fresh-notice-to-cm-vijay/"},
  tnmWarn:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/not-bothered-about-personalities-madras-hc-warns-cm-vijay-min-aadhav-arjuna"},
  tnmOct:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-hc-questions-claim-that-vijays-alleged-asset-non-disclosure-can-void-his-election"},
  dtReserve:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-reserves-orders-on-cm-vijays-plea-to-dismiss-perambur-election-petition"},
  bbOrder:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/madras-high-court-refuses-to-reject-election-petition-against-cm-vijays-perambur-win"},
  dtOrder:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/cant-reject-poll-plea-against-vijay-allegations-warrant-full-fledged-trial-says-madras-hc"},
  pioneer:{n:"The Pioneer",u:"https://dailypioneer.com/law-justice/madras-high-court-vijay-perambur-election-petition"},
  dtSc:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/cm-vijay-to-move-supreme-court-against-hc-order-on-perambur-election-petition"},
  uni:{n:"UNI",u:"https://www.uniindia.com/south-india/law-tn-vijay-poll-win-plea/264921"}
};
STORIES.push({
  id:"vijay-perambur-election-petition", added:"2026-12-07", uid:"TN-2026-012", slug:"vijay-perambur-election-petition", scope:"tn", district:"chennai", status:"court", court:"mhc",
  nextStepText:{en:"The High Court is to hear the case again on 16 December 2026, on Vijay's plea to strike out parts of the petition. His lawyers say he will challenge the 27 November order in the Supreme Court."},
  title:{en:"Election petitions against CM Vijay's Perambur win: High Court sends asset case to trial"},
  summary:{en:"Chief Minister C. Joseph Vijay won Perambur in the 2026 Assembly election by 53,715 votes. The defeated DMK candidate R.D. Shekar and voters filed election petitions in the Madras High Court challenging the result. One petition, by voter S. Dinesh, says Vijay's nomination affidavit left out property deals worth tens of crores. Vijay denies this and says the petition lacks basic facts, and that he declared assets of over ₹600 crore. On 27 November 2026 Justice V. Lakshminarayanan refused to reject the petition and said the claims need a full trial. Vijay plans to appeal to the Supreme Court."},
  notice:{en:"The claims in the election petitions are unproven. The High Court has only decided that one petition should go to trial; it has not ruled on whether the claims are true."},
  updates:[
   {n:1,date:"2026-07-03",type:"event",mentions:["vijay"],
    text:{en:"As reported on this date, four election petitions have been filed in the Madras High Court challenging Vijay's Perambur win: one by the DMK runner-up R.D. Shekar and others by voters, including S. Dinesh and T.N. Lakshmi Narasimhan."},
    sources:[H1_5.bbFour]},
   {n:2,date:"2026-07-07",type:"court",person:"mhc",mentions:["vijay","aadhav"],
    text:{en:"Justice V. Lakshminarayanan issues notice to Vijay on the petitions, and to Minister Aadhav Arjuna on petitions against his Villivakkam win. Shekar's petition alleges, among other things, use of children in campaigning, campaigning in places of worship, undisclosed tax dues and spending above the limit. Vijay won with 1,20,365 votes to Shekar's 66,650."},
    sources:[H1_5.printShekar,H1_5.bbNotice]},
   {n:3,date:"2026-07-21",type:"court",person:"mhc",mentions:["vijay"],
    text:{en:"The court orders fresh notice to Vijay and the election officials after being told the first notice was not served."},
    sources:[H1_5.ntFresh]},
   {n:4,date:"2026-08-25",type:"court",person:"mhc",mentions:["vijay","aadhav"],
    text:{en:"The judge warns Vijay and Aadhav Arjuna of costs of ₹50,000 each if they seek more time to file their applications to reject the petitions, noting that election petitions should be decided within six months. Their lawyers promise to file within a day."},
    sources:[H1_5.tnmWarn]},
   {n:5,date:"2026-10-07",type:"court",person:"mhc",mentions:["vijay"],
    text:{en:"Hearing Vijay's plea to reject Dinesh's petition, the judge asks how leaving out about ₹30 crore of assets could sway voters when over ₹600 crore was declared, and whether a candidate can know every detail of an affidavit prepared with an accountant's help."},
    sides:[{side:{en:"For Vijay"},text:{en:"Senior Advocate Gopal Sankaranarayanan said the claims are guesswork without material facts, all assets and tax details were disclosed, and the petition does not show any effect on the result."}},{side:{en:"For the petitioner"},text:{en:"Counsel N.C. Ashok Kumar said whether a false statement was made knowingly can only be tested at trial, and voters have a right to know."}}],
    sources:[H1_5.tnmOct]},
   {n:6,date:"2026-10-08",type:"court",person:"mhc",mentions:["vijay"],
    text:{en:"After further arguments, the judge reserves orders and asks both sides for written submissions by 14 October. The petitioner says a Panruti property was left out and that a Kodaikanal plot is listed as government land in revenue records. Vijay's counsel argues that asset details are different from criminal records, as voters already knew he was wealthy."},
    sources:[H1_5.dtReserve]},
   {n:7,date:"2026-11-27",type:"court",person:"mhc",mentions:["vijay"],
    text:{en:"Justice Lakshminarayanan dismisses Vijay's application and holds that Dinesh's petition shows a valid cause of action. The petition says Vijay did not disclose a January 2026 land purchase in Panruti for ₹30 crore and a February sale of a property in Padi for ₹35 crore. The judge says the importance of these alleged omissions can only be judged at trial."},
    sides:[{side:{en:"For Vijay"},text:{en:"Denied the allegations and said the petition lacked the material facts needed to go to trial."}}],
    result:{en:"The petition goes to trial."},
    sources:[H1_5.bbOrder,H1_5.dtOrder,H1_5.pioneer]},
   {n:8,date:"2026-12-02",type:"court",person:"mhc",mentions:["vijay"],
    text:{en:"Senior Advocate Raju Ramachandran tells the court Vijay will challenge the 27 November order in the Supreme Court. On Vijay's second application, to strike out some paragraphs of the petition, the court asks Dinesh to reply and lists the case on 16 December."},
    sources:[H1_5.dtSc,H1_5.uni]}
  ],
  questions:[
   {status:"open",q:{en:"Will the Supreme Court hear Vijay's appeal, and will it pause the trial?"}},
   {status:"open",q:{en:"What has happened to the other petitions against the Perambur result, including R.D. Shekar's?"}},
   {status:"open",q:{en:"Can the High Court finish the trial within the six months the law expects?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-h2.js ---- */
/* ---------- Batch h2: TN-2026-013 to TN-2026-017 ---------- */

Object.assign(DISTRICTS, {
  kallakurichi:{en:"Kallakurichi"},
  pudukkottai:{en:"Pudukkottai"}
});

Object.assign(PEOPLE, {
  h2_mayawati:{num:1150,slug:"mayawati",kind:"politician",name:{en:"Mayawati"},detail:{en:"BSP national president, former Chief Minister of Uttar Pradesh"}},
  h2_vaiko:{num:1152,slug:"vaiko",kind:"politician",name:{en:"Vaiko"},detail:{en:"MDMK general secretary"}},
  h2_thirumavalavan:{num:1153,slug:"thol-thirumavalavan",kind:"politician",name:{en:"Thol. Thirumavalavan"},detail:{en:"VCK president"}}
});

/* ---------- Story TN-2026-013: Kallakurichi hooch tragedy ---------- */
var H2_1 = {
  dd25:{n:"DD News",u:"https://ddnews.gov.in/en/tamil-nadu-25-dead-and-over-60-hospitalised-in-kallakurichi-after-consuming-illicit-liqour/"},
  dd47:{n:"DD News",u:"https://ddnews.gov.in/en/tamil-nadu-illicit-liquor-case-death-toll-reaches-47-three-accused-sent-to-15-day-judicial-custody/"},
  dtNoCbi:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/kallakurichi-hooch-tragedy-dmk-government-rejects-opposition-demand-for-cbi-probe-791472"},
  dhCbiDemand:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/tamil-nadu-hooch-tragedy-aiadmk-bjp-demand-cbi-probe-3078929"},
  dtAssembly:{n:"DT Next",u:"https://dtnext.in/news/tamilnadu/aiadmk-unable-to-get-over-lok-sabha-poll-whitewash-says-stalin-asks-how-eps-can-seek-cbi-probe-into-kallakurichi-hooch-tragedy-791891"},
  tnmAct:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/after-kallakurichi-tragedy-tamil-nadu-govt-amends-prohibition-act"},
  llCbi:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-cbi-probe-kallakurichi-hooch-tragedy-275732"},
  sfCbi:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/madras-hc-pulls-up-dmk-over-kallakurichi-hooch-tragedy-transfers-probe-to-cbi/"},
  dhSc:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fkallakurichi-hooch-tragedy-supreme-court-dismisses-tn-govts-plea-paves-way-for-cbi-probe-3321796"},
  dtGoondas:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-revokes-goondas-act-slapped-on-kallakurichi-hooch-tragedy-accused-818205"},
  ntCbiField:{n:"News Today",u:"https://newstodaynet.com/2025/01/23/cbi-begins-investigation-into-kallakurichi-hooch-tragedy/"},
  tjBail:{n:"Tamil Janam",u:"https://tamiljanam.com/91377242/"},
  ntCbiJune:{n:"News Today",u:"https://newstodaynet.com/2025/06/27/cbi-speeds-up-probe-into-kallakurichi-hooch-tragedy-case/"},
  etvReport:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/kallakurichi-hooch-tragedy-gokuldas-commission-blames-official-negligence-recommends-action-against-police-revnue-and-prohibition-officers-enn26090806793"},
  tnmReport:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/cordial-and-illegal-nexus-commission-for-kallakurichi-hooch-tragedy-indicts-cops-and-govt-officials"},
  sfReport:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/kallakurichi-hooch-tragedy-gokuldas-commission-recommends-departmental-action-against-officials/"}
};
STORIES.push({
  id:"kallakurichi-hooch-tragedy", added:"2026-12-07", uid:"TN-2026-013", slug:"kallakurichi-hooch-tragedy-2024", scope:"tn", district:"kallakurichi", status:"ongoing",
  nextStepText:{en:"The CBI is investigating. No CBI chargesheet has been reported so far. The government has said it will act on the Gokuldas Commission's recommendations."},
  title:{en:"Kallakurichi hooch tragedy: CBI probe, a commission report and promised action against officials"},
  summary:{en:"In June 2024, people in and around Karunapuram in Kallakurichi district died after drinking illicit liquor mixed with methanol. The Justice B. Gokuldas Commission later put the toll at 70, with 161 more people affected. The DMK government gave the case to the CB-CID and refused a CBI probe, but the Madras High Court moved the case to the CBI in November 2024, and the Supreme Court upheld that order. The commission's report, tabled in the Assembly in September 2026, blamed officials of the police, prohibition and revenue departments. No CBI chargesheet has been reported yet."},
  updates:[
   {n:1,date:"2024-06-20",type:"event",person:"stalin",
    text:{en:"At least 25 people are reported dead and more than 60 are in hospital after drinking illicit liquor in Kallakurichi. Chief Minister M.K. Stalin says those involved have been arrested and action has been taken against officials who failed to stop the sale."},
    sources:[H2_1.dd25]},
   {n:2,date:"2024-06-21",type:"event",person:"stalin",mentions:["annamalai"],
    text:{en:"With the toll at 47, Stalin announces ₹10 lakh for the family of each person who died and ₹50,000 for those in treatment, and sets up a one-man inquiry led by retired High Court judge B. Gokuldas. Three accused are sent to judicial custody. BJP state president K. Annamalai asks Union Home Minister Amit Shah for a CBI probe."},
    sources:[H2_1.dd47]},
   {n:3,date:"2024-06-23",type:"reaction",person:"regupathy",role:{en:"Law Minister, DMK"},
    text:{en:"The government rejects the opposition's demand for a CBI probe. Law Minister S. Regupathy says the government is transparent and the earlier AIADMK government did not order a CBI probe in a similar case either."},
    sources:[H2_1.dtNoCbi]},
   {n:4,date:"2024-06-24",type:"reaction",person:"eps",role:{en:"Leader of the Opposition, AIADMK"},mentions:["annamalai","tamilisai"],
    text:{en:"Edappadi K. Palaniswami says he has no faith in the CB-CID inquiry, seeks a CBI probe and asks the Chief Minister to resign, taking moral responsibility. Annamalai and Tamilisai Soundararajan meet the Governor with the same demand. The toll reaches 57."},
    sources:[H2_1.dhCbiDemand]},
   {n:5,date:"2024-06-25",type:"reaction",person:"stalin",mentions:["eps"],role:{en:"Chief Minister, DMK"},
    text:{en:"AIADMK members are evicted from the Assembly after protests over the tragedy and suspended for a day. Stalin says the AIADMK is trying to divert attention after its Lok Sabha defeat and questions Palaniswami's demand for a CBI probe."},
    sources:[H2_1.dtAssembly]},
   {n:6,date:"2024-06-29",type:"document",
    text:{en:"The Assembly passes an amendment to the Tamil Nadu Prohibition Act, 1937. Where illicit liquor causes deaths, those involved face life imprisonment and a fine of at least ₹10 lakh. Minister S. Muthusamy, who moved the Bill, says the old penalties were too weak to deter offenders."},
    sources:[H2_1.tnmAct]},
   {n:7,date:"2024-11-20",type:"court",person:"mhc",mentions:["cbi","cbcid","regupathy"],
    text:{en:"A bench of Justices D. Krishnakumar and P.B. Balaji moves the probe from the CB-CID to the CBI on petitions including one by the AIADMK, and criticises the state for failing to watch illicit liquor sales despite earlier tragedies. The state had argued that the CB-CID had arrested 24 people and traced the methanol source. Law Minister Regupathy says the government will consult experts about an appeal."},
    result:{en:"Probe transferred to the CBI. The CB-CID must hand over its files."},
    sources:[H2_1.llCbi,H2_1.sfCbi]},
   {n:8,date:"2024-12-17",type:"court",person:"sc",
    text:{en:"Justices J.B. Pardiwala and R. Mahadevan dismiss the Tamil Nadu government's appeal against the CBI transfer, saying the case has links to Puducherry and other places and there is no reason to interfere with the High Court's order."},
    sources:[H2_1.dhSc]},
   {n:9,date:"2025-01-06",type:"court",person:"mhc",
    text:{en:"As reported on this date, a bench of Justices S.M. Subramaniam and N. Jothiraman quashes Goondas Act detention orders against some of the accused sellers. The court remarks that the people arrested were small players and that the real culprits are well-connected people who worked with officials."},
    sources:[H2_1.dtGoondas]},
   {n:10,date:"2025-01-21",type:"event",person:"cbi",
    text:{en:"A 10-member CBI team begins field inquiries in the affected villages, including the house where the liquor was reportedly sold."},
    sources:[H2_1.ntCbiField]},
   {n:11,date:"2025-04-17",type:"court",person:"mhc",mentions:["cbi"],
    text:{en:"The High Court says it will decide bail pleas of two accused only after studying a report filed by the CBI. Reports say 21 people are under arrest."},
    sources:[H2_1.tjBail]},
   {n:12,date:"2025-06-27",type:"event",person:"cbi",
    text:{en:"The CBI is reported to be speeding up its probe into how the liquor was made and who supplied the methanol. No chargesheet is reported."},
    sources:[H2_1.ntCbiJune]},
   {n:13,date:"2026-09-08",type:"document",mentions:["vijay"],
    text:{en:"The Gokuldas Commission report is tabled in the Assembly. It finds that 70 people died and 161 were affected, and blames serious negligence by police, prohibition and revenue officials and a nexus between sellers and some officials. It recommends action against officials who served in the area from May 2023 to June 2024, more compensation, rehabilitation, and a phased move towards prohibition. The TVK government says it accepts the findings and has told departments to act."},
    sources:[H2_1.etvReport,H2_1.tnmReport,H2_1.sfReport]}
  ],
  questions:[
   {status:"open",q:{en:"When will the CBI file its chargesheet, and will it name any officials?"}},
   {status:"open",q:{en:"What action has been taken against the officials named by the Gokuldas Commission?"}},
   {status:"open",q:{en:"Has the extra compensation recommended by the commission been paid?"}}
  ],
  promises:[
   {by:"stalin",announced:"2024-06-21",status:"done",what:{en:"₹10 lakh for each family of the dead and ₹50,000 for each person treated"},note:{en:"The commission's report says these amounts were paid to 70 families and 161 affected people."}},
   {by:"stalin",announced:"2024-06-29",status:"done",what:{en:"Tougher law against illicit liquor"},note:{en:"The Prohibition Act was amended to allow life imprisonment where deaths occur."}},
   {by:"vijay",announced:"2026-09-08",status:"pending",what:{en:"Act on the Gokuldas Commission's recommendations, including action against officials"},note:{en:"No action against named officials has been reported yet."}}
  ],
  documents:[
   {date:"2024-11-20",url:H2_1.llCbi.u,title:{en:"High Court order moving the probe to the CBI (report by LiveLaw)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-014: Vengaivayal water tank case ----------
   Caste-sensitive: neutral wording. The three accused are accused, not convicted. */
var H2_2 = {
  tnmCbcid:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/faeces-mixed-dalits-drinking-water-tamil-nadu-probe-transferred-cb-cid-171991"},
  tnmJudge:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/madras-hc-appoints-retired-judge-probe-vengavayal-caste-crime-176489"},
  llChg:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-vengaivayal-human-feces-in-water-tank-chargesheet-by-cbcid-281927"},
  sf:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/vengaivayal-water-tank-case-from-suspected-caste-crime-to-alleged-personal-motive/"},
  dhReact:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fvengaivayal-case-tamil-nadu-govt-backs-cb-cid-probe-bjp-demands-cbi-probe-3372970"},
  dtVijay:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnaduvengaivayal-vijay-joins-dmks-allies-in-rebuffing-cb-cids-findings-urges-for-hc-monitored-sit-probe-820680"},
  dtTransfer:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/no-motive-under-scst-act-vengaivayal-case-transferred-from-special-court-821604"},
  dtBail:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/bail-to-three-accused-of-vengaivayal-issue-825898"},
  etvBoycott:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/tamil-nadu-assembly-elections-2026-scheduled-caste-villagers-of-vengaivayal-boycott-polls-over-lack-of-justice-in-water-contamination-case-enn26042401301"},
  dtNoCbi:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-dismisses-plea-seeking-cbi-probe-into-vengaivayal"}
};
STORIES.push({
  id:"vengaivayal-water-tank", added:"2026-12-07", uid:"TN-2026-014", slug:"vengaivayal-water-tank-case", scope:"tn", district:"pudukkottai", status:"court", court:"district",
  nextStepText:{en:"The case against three accused is before the Judicial Magistrate Court-II, Pudukkottai. No trial date has been reported."},
  title:{en:"Vengaivayal water tank case: chargesheet disputed, CBI plea rejected, villagers still seek a fresh probe"},
  summary:{en:"In December 2022, human excreta was found in an overhead drinking water tank that served Scheduled Caste families in Vengaivayal village, Pudukkottai district. The CB-CID took over the case in January 2023. In January 2025 it charged three men from the same colony, saying the motive was a personal dispute and not caste. Residents, several political parties and Vijay rejected that finding and asked for a CBI or court-monitored probe. In September 2026 the Madras High Court dismissed a plea for a CBI probe, and the case is with a magistrate court in Pudukkottai."},
  notice:{en:"The three men charged are accused, not convicted. 1value uses neutral wording on caste in this story."},
  updates:[
   {n:1,date:"2022-12-24",type:"event",
    text:{en:"Children from the Scheduled Caste colony in Vengaivayal fall ill and are taken to hospital. After doctors suspect contaminated water, residents find human excreta in the colony's drinking water tank. Police register a case against unknown persons under the SC/ST (Prevention of Atrocities) Act."},
    sources:[H2_2.tnmCbcid]},
   {n:2,date:"2023-01-14",type:"event",person:"cbcid",mentions:["stalin"],
    text:{en:"The DGP transfers the case to the CB-CID. Chief Minister M.K. Stalin had spoken about the case in the Assembly on 11 January, and police said they had questioned about 70 people."},
    sources:[H2_2.tnmCbcid]},
   {n:3,date:"2023-03-29",type:"court",person:"mhc",
    text:{en:"Hearing a public interest petition that sought a CBI probe, a bench of Acting Chief Justice T. Raja and Justice D. Bharatha Chakravarthy appoints retired judge M. Sathyanarayanan as a one-man commission to look into the case."},
    sources:[H2_2.tnmJudge]},
   {n:4,date:"2025-01-24",type:"court",person:"mhc",mentions:["cbcid"],
    text:{en:"The CB-CID tells the High Court it has charged three men from the same colony, saying the act came from personal enmity with the husband of the panchayat president. Petitioners seeking a CBI probe say the chargesheet leaves out offences under the SC/ST Act. The court gives them time to reply."},
    result:{en:"Adjourned to 27 March 2025."},
    sources:[H2_2.llChg,H2_2.sf]},
   {n:5,date:"2025-01-25",type:"reaction",person:"annamalai",mentions:["h2_thirumavalavan","vijay"],role:{en:"BJP state president"},
    text:{en:"The DMK government backs the CB-CID, which says it studied data from 87 mobile towers and nearly 400 witnesses. Annamalai seeks a CBI probe. VCK leader Thol. Thirumavalavan says he suspects three residents were implicated to close the case, and the CPI(M) calls the probe flawed. In the following days, TVK president Vijay asks for a special team supervised by the High Court."},
    sources:[H2_2.dhReact,H2_2.dtVijay]},
   {n:6,date:"2025-02-03",type:"court",
    text:{en:"The Pudukkottai special court for SC/ST cases transfers the case to the Judicial Magistrate Court-II, Pudukkottai, after the prosecution says there is no motive under the SC/ST Act because the accused and the affected families are from the same community."},
    sources:[H2_2.dtTransfer]},
   {n:7,date:"2025-03-11",type:"court",
    text:{en:"The Judicial Magistrate Court-II, Pudukkottai, grants bail to the three accused, who appear in court for the first time. They are told to return to collect copies of the chargesheet."},
    sources:[H2_2.dtBail]},
   {n:8,date:"2026-04-23",type:"event",
    text:{en:"During the Assembly election, voters in Vengaivayal boycott polling, hoist black flags and say justice has not been done. They ask for a fresh and impartial probe."},
    sources:[H2_2.etvBoycott]},
   {n:9,date:"2026-09-16",type:"court",person:"mhc",
    text:{en:"A Division Bench dismisses the plea to move the probe to the CBI, observing that the police have already acted and the CB-CID has filed its chargesheet before the trial court."},
    result:{en:"CBI probe refused."},
    sources:[H2_2.dtNoCbi]}
  ],
  questions:[
   {status:"open",q:{en:"When will the trial of the three accused begin in Pudukkottai?"}},
   {status:"open",q:{en:"What did the one-man commission of Justice M. Sathyanarayanan find, and has its report been made public?"}},
   {status:"open",q:{en:"Will the TVK government act on Vijay's 2025 call for a court-monitored special team, now that he is Chief Minister?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-01-24",url:H2_2.llChg.u,title:{en:"CB-CID tells the High Court about the chargesheet (report by LiveLaw)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-015: Murder of BSP leader K. Armstrong ---------- */
var H2_3 = {
  dhReact:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fbsp-chief-k-armstrongs-murder-opposition-says-law-order-has-sunk-in-tamil-nadu-3095333"},
  tnmMaya:{n:"The News Minute",u:"https://www.thenewsminute.com/news/mayawati-seeks-cbi-probe-into-armstrong-murder-case"},
  tnmHc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-high-court-directs-cbi-to-investigate-bsp-leader-armstrongs-murder"},
  printSc:{n:"ThePrint (PTI)",u:"https://theprint.in/india/sc-stays-madras-hc-order-quashing-chargesheet-in-armstrong-murder-case/2761627/"},
  tnmSc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/supreme-court-stays-transfer-of-former-tn-bsp-head-armstrongs-murder-case-to-cbi"},
  dtBailCancel:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/madras-hc-cancels-bail-of-12-accused-in-armstrong-murder-case"},
  ldStay:{n:"The Law Daily",u:"https://thelawdaily.com/armstrong-murder-case-bail-stay-supreme-court/"},
  sfWithdraw:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/tamil-nadu-withdraws-appeal-in-sc-against-cbi-probe-into-armstrong-murder-case/"},
  dtRecords:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/armstrong-murder-chennai-police-hand-over-records-to-cbi"},
  dtCbiFir:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/cbi-re-registers-armstrong-murder-case-in-chennai"},
  skBail8:{n:"Sekar Reporter (order text)",u:"https://www.sekarreporter.com/amstrong-case-bail-orderthe-court-of-principal-sessions-judge-chennai-present-thiru-b-karthikeyan-b-l-principal-sessions-judge-tuesday-the-8th-day-of-september-2026-crl-m-p-nos-8723-8830-88/"},
  skBail17:{n:"Sekar Reporter (order text)",u:"https://www.sekarreporter.com/amstring-bail-granted-the-court-of-principal-sessions-judge-chennai-present-thiru-b-karthikeyan-b-l-principal-sessions-judge-thursday-the-17th-day-of-september-2026-crl-m-p-nos-9142-9232-9/"},
  sfStatus:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/supreme-court-seeks-fresh-cbi-status-report-in-armstrong-murder-case/"}
};
STORIES.push({
  id:"armstrong-murder", added:"2026-12-07", uid:"TN-2026-015", slug:"bsp-leader-k-armstrong-murder-case", scope:"tn", district:"chennai", status:"court", court:"sc",
  nextStepText:{en:"The CBI is investigating and has not yet filed a final report. The Supreme Court is hearing appeals on bail; it listed the matter for 3 November 2026, and the outcome has not been reported."},
  title:{en:"Murder of BSP leader K. Armstrong: chargesheet quashed, CBI takes over, trial yet to begin"},
  summary:{en:"K. Armstrong, Tamil Nadu president of the Bahujan Samaj Party, was hacked to death near his home in Perambur, Chennai, on 5 July 2024. Chennai police charged about 30 people and said the motive was a gang rivalry linked to the 2023 killing of 'Arcot' Suresh. His family said the probe left out possible political links. In September 2025 the Madras High Court quashed the police chargesheet and moved the case to the CBI. After the TVK government withdrew the state's appeal in July 2026, the CBI took over, and several accused have since got bail because no chargesheet is now before the court."},
  notice:{en:"Everyone named in this case is accused, not convicted."},
  updates:[
   {n:1,date:"2024-07-05",type:"event",
    text:{en:"Armstrong is attacked by a group of men near his home in Perambur, Chennai, and dies. His brother is hurt trying to shield him."},
    sources:[H2_3.tnmHc,H2_3.dhReact]},
   {n:2,date:"2024-07-06",type:"reaction",person:"eps",mentions:["stalin","annamalai","vijay"],role:{en:"Leader of the Opposition, AIADMK"},
    text:{en:"Police arrest eight people, including relatives of 'Arcot' Suresh, and say there is no political motive. Chief Minister M.K. Stalin says the culprits were arrested overnight. Palaniswami says there is no fear of the law in the state, Annamalai questions Stalin's moral right to continue, and Vijay urges the government to keep law and order. Congress and the VCK say the real killers have not been caught."},
    sources:[H2_3.dhReact]},
   {n:3,date:"2024-07-07",type:"reaction",person:"h2_mayawati",role:{en:"BSP national president"},
    text:{en:"Visiting Chennai, Mayawati says the people arrested are not the real culprits and asks the state to hand the case to the CBI."},
    sources:[H2_3.tnmMaya]},
   {n:4,date:"2025-09-24",type:"court",person:"mhc",mentions:["cbi"],
    text:{en:"On a petition by Armstrong's brother K. Immanuvel, Justice P. Velmurugan quashes the police chargesheet against 30 accused and transfers the probe to the CBI. The family had said key witnesses were ignored and political links were not examined."},
    result:{en:"Chargesheet quashed; the CBI is to file a final report within six months."},
    sources:[H2_3.tnmHc,H2_3.printSc]},
   {n:5,date:"2025-10-10",type:"court",person:"sc",
    text:{en:"On the DMK government's appeal, Justices J.K. Maheshwari and N.V. Anjaria stay the quashing of the chargesheet but leave the CBI transfer in force."},
    sources:[H2_3.printSc]},
   {n:6,date:"2025-11-19",type:"court",person:"sc",
    text:{en:"Justices J.K. Maheshwari and Vijay Bishnoi also stay the transfer to the CBI. The state argues the High Court set aside a 7,411-page chargesheet in a casual way. Armstrong's wife says the state is not handing records to the CBI."},
    sources:[H2_3.tnmSc]},
   {n:7,date:"2026-03-12",type:"court",person:"sc",mentions:["mhc"],
    text:{en:"In February, the High Court had cancelled the bail of 12 accused on a plea by Armstrong's wife, saying the case was at the stage of framing charges. A bench of Justices J.K. Maheshwari and Atul S. Chandurkar now stays that cancellation for the time being."},
    sources:[H2_3.ldStay,H2_3.dtBailCancel]},
   {n:8,date:"2026-07-15",type:"court",person:"sc",mentions:["vijay"],
    text:{en:"The TVK government withdraws the state's appeal against the CBI transfer and tells the Supreme Court it will let the CBI investigate. The court allows the withdrawal."},
    sources:[H2_3.sfWithdraw]},
   {n:9,date:"2026-08-06",type:"document",person:"cbi",
    text:{en:"After Chennai police hand over the case records, the CBI re-registers the case at its Special Task Branch in Chennai, and its team later visits the crime scene."},
    sources:[H2_3.dtCbiFir,H2_3.dtRecords]},
   {n:10,date:"2026-09-08",type:"court",
    text:{en:"The Principal Sessions Court, Chennai, grants statutory bail to four accused, saying no chargesheet is now before the court and the 90-day limit for a final report has passed. A second order on 17 September gives bail to five more. The CBI opposed bail, saying its probe is at a critical stage."},
    sources:[H2_3.skBail8,H2_3.skBail17]},
   {n:11,date:"2026-09-23",type:"court",person:"sc",mentions:["cbi"],
    text:{en:"Justices K.V. Viswanathan and Arun Palli ask the CBI for a fresh status report within two weeks. The CBI asks for three more months and seeks cancellation of the accused's bail; the stay on the High Court's bail cancellation continues."},
    result:{en:"Listed for 3 November 2026."},
    sources:[H2_3.sfStatus]}
  ],
  questions:[
   {status:"open",q:{en:"When will the CBI file its final report, and will it look into the political links the family raised?"}},
   {status:"open",q:{en:"What happened at the Supreme Court hearing listed for 3 November 2026?"}},
   {status:"open",q:{en:"When will the trial begin, more than two years after the murder?"}}
  ],
  promises:[],
  documents:[
   {date:"2026-09-08",url:H2_3.skBail8.u,title:{en:"Sessions court bail order (text published by Sekar Reporter)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-016: Thoothukudi Sterlite police firing ---------- */
var H2_4 = {
  sf:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/seven-years-on-justice-eludes-thoothukudi-protesters-firing-victims/"},
  dhReport:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fact-against-17-policemen-for-thoothukudi-police-firing-commission-1154835.html"},
  bsSc:{n:"Business Standard",u:"https://www.business-standard.com/companies/news/sc-dismisses-vedanta-s-review-petition-to-reopen-copper-plant-in-tamil-nadu-124111600361_1.html"},
  tnmDvac:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sterlite-firing-madras-hc-says-officials-acted-in-tandem-with-industrialists-wishes"},
  apniStay:{n:"ApniLaw",u:"https://www.apnilaw.com/news/supreme-court-stays-madras-high-court-order-for-new-investigation-in-thoothukudi-police-firing-case/"},
  dtSign:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/mass-signature-campaign-seeking-reopening-of-sterlite-plant-begins"},
  fedVaiko:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/mdmk-chief-vaiko-cm-vijay-reject-vedanta-green-copper-proposal-247034"},
  dtSep1:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/thoothukudi-firing-madras-hc-seeks-action-taken-report-from-tamil-nadu-government"},
  dtAg:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/sterlite-stir-killings-no-obligation-to-fully-act-on-report-ag-govt-conscience-under-question"},
  skDisposed:{n:"Sekar Reporter",u:"https://www.sekarreporter.com/thoothukudi-police-firing-2018-anti-sterlite-protest-madras-hc-disposes-petitions-justice-c-v-karthikeyan-r-sakthivel-sept-2026/"}
};
STORIES.push({
  id:"thoothukudi-sterlite-firing", added:"2026-12-07", uid:"TN-2026-016", slug:"thoothukudi-sterlite-police-firing-2018", scope:"tn", district:"thoothukudi", status:"ongoing",
  nextStepText:{en:"Disciplinary cases against most of the 21 officials named by the inquiry commission are still pending. The CBI case against one former inspector awaits trial. The plant stays shut while Vedanta pursues a 'green copper' proposal."},
  title:{en:"Thoothukudi Sterlite firing: eight years on, little action against officers and the plant stays shut"},
  summary:{en:"On 22 May 2018, police fired on people marching against the Sterlite copper smelter in Thoothukudi, and 13 people were killed. The state shut the plant permanently six days later, and the Supreme Court upheld the closure in 2024. The Justice Aruna Jagadeesan Commission blamed 17 police personnel, the then Collector and three revenue officials, but the CBI charged only one inspector. The DMK government dropped disciplinary action against three senior officials, and in September 2026 the TVK government told the High Court it would not reopen that decision or pay the extra compensation the commission recommended."},
  updates:[
   {n:1,date:"2018-05-22",type:"event",
    text:{en:"Thousands march to the Thoothukudi Collectorate on the 100th day of protests against the Sterlite plant. Police open fire, and 13 people are killed."},
    sources:[H2_4.sf,H2_4.dhReport]},
   {n:2,date:"2018-05-23",type:"document",
    text:{en:"The state appoints retired judge Aruna Jagadeesan to head a commission of inquiry into the firing."},
    sources:[H2_4.sf]},
   {n:3,date:"2018-05-27",type:"reaction",person:"stalin",role:{en:"Leader of the Opposition, DMK"},
    text:{en:"Stalin asks for ₹1 crore for each family of those killed, to be paid from the ₹100 crore the Supreme Court had fined Sterlite."},
    sources:[H2_4.sf]},
   {n:4,date:"2018-05-28",type:"document",mentions:["eps"],
    text:{en:"The AIADMK government led by Edappadi K. Palaniswami orders the permanent closure of the Sterlite plant under the Water Act."},
    sources:[H2_4.sf]},
   {n:5,date:"2018-08-14",type:"court",person:"mhc",mentions:["cbi","stalin"],
    text:{en:"The probe into the firing is moved from the CB-CID to the CBI on the High Court's orders, and Stalin welcomes the move. The CBI later charges one police officer, Inspector Thirumalai, along with protesters."},
    sources:[H2_4.sf]},
   {n:6,date:"2022-10-19",type:"document",mentions:["eps"],
    text:{en:"As reported on this date, the commission's final report finds the firing was unprovoked. It recommends action against 17 police personnel, including then IG Shailesh Kumar Yadav, DIG Kapil Kumar C. Saratkar and SP P. Mahendran, faults then Collector N. Venkatesh, and recommends raising compensation to ₹50 lakh per family. It calls the then Chief Minister's statement that he learnt of the firing from television incorrect."},
    sources:[H2_4.dhReport]},
   {n:7,date:"2024-02-29",type:"court",person:"sc",
    text:{en:"The Supreme Court dismisses Vedanta's plea to reopen the plant, citing the health and welfare of local residents. It dismisses Vedanta's review petition on 22 October 2024."},
    sources:[H2_4.bsSc]},
   {n:8,date:"2024-07-15",type:"court",person:"madurai",mentions:["dvac","cbi"],
    text:{en:"Hearing a petition by rights activist Henri Tiphagne, Justices S.S. Sundar and N. Senthilkumar criticise the CBI's clean chit to officials and order the DVAC to look into the assets of the 21 officials named in the commission report."},
    sources:[H2_4.tnmDvac]},
   {n:9,date:"2024-08-02",type:"court",person:"sc",
    text:{en:"A bench led by Chief Justice D.Y. Chandrachud stays the High Court's direction for a DVAC probe into the officials' assets."},
    sources:[H2_4.apniStay]},
   {n:10,date:"2026-02-03",type:"event",
    text:{en:"As reported on this date, a group of local workers, transporters and fishers starts a signature campaign to reopen the plant under a 'green copper' plan. Vedanta has gone to the High Court over a proposed green copper unit."},
    sources:[H2_4.dtSign]},
   {n:11,date:"2026-06-17",type:"reaction",person:"h2_vaiko",mentions:["vijay"],role:{en:"MDMK general secretary"},
    text:{en:"Vaiko meets Chief Minister Vijay and asks the government to reject Vedanta's green copper proposal and defend the closure orders in court. No government response is reported."},
    sources:[H2_4.fedVaiko]},
   {n:12,date:"2026-09-01",type:"court",person:"madurai",
    text:{en:"As reported on this date, Justices C.V. Karthikeyan and R. Sakthivel, hearing a plea for criminal cases and balance compensation, ask the Advocate General for the TVK government's view. The state's affidavit says action was dropped against former Collector N. Venkatesh, former IG Shailesh Kumar Yadav and DIG Kapil Kumar C. Saratkar, while proceedings against others are pending."},
    sources:[H2_4.dtSep1]},
   {n:13,date:"2026-09-11",type:"court",person:"madurai",
    text:{en:"As reported on this date, the Advocate General says the state has no legal duty to carry out the commission's recommendations in full. It will not pay the extra ₹25 lakh per family and will not revisit the dropped action against three officials. Later in September, the bench closes the petitions, saying the trial court is the place to challenge the CBI's chargesheet, and hopes the state will pay adequate compensation."},
    sources:[H2_4.dtAg,H2_4.skDisposed]}
  ],
  questions:[
   {status:"open",q:{en:"Will any of the senior officers named by the commission face action?"}},
   {status:"open",q:{en:"When will the trial against the one charged inspector begin?"}},
   {status:"open",q:{en:"How will the TVK government respond to Vedanta's 'green copper' proposal?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});

/* ---------- Story TN-2026-017: Kallakurichi school student death ----------
   The student was a minor. Do not name her or her family. */
var H2_5 = {
  tnmArrest:{n:"The News Minute",u:"https://www.thenewsminute.com/article/kallakurichi-student-death-case-transferred-cbcid-3-school-officials-arrested-165933"},
  tnmPm:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/kallakurichi-student-death-madras-hc-orders-second-post-mortem-165939"},
  tnmBail:{n:"The News Minute",u:"https://www.thenewsminute.com/article/kallakurichi-student-death-madras-hc-grants-bail-five-accused-167228"},
  dhBail:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/kallakurichi-student-death-no-rape-or-murder-its-a-case-of-suicide-hc-1140449.html"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/meeting-leaders-to-get-justice-for-my-daughters-death"},
  dhReopen:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fkallakurichi-student-suicide-tamil-nadu-school-reopens-after-140-days-1168751.html"},
  nbSit:{n:"NewsBytes Tamil",u:"https://tamil.newsbytesapp.com/news/india/requestion-to-investigate-retired-judge-about-kallakurichi-student-death-case-student-mother-filed-new-petition/story"},
  dtAcquit:{n:"DT Next",u:"https://www.dtnext.in/news/city/kallakurichi-student-death-villupuram-court-acquits-2-accused-715767"},
  dkCctv:{n:"Dinakaran",u:"https://www.dinakaran.com/kaniyamur_schoolgirl_caseinvestigation/"},
  etvViolence:{n:"ETV Bharat",u:"https://etvbharat.com/en/!state/chargesheet-filed-against-916-people-over-school-girl-death-case-in-tns-kallakurichi-enn25020804123"},
  vikCpim:{n:"Vikatan",u:"https://www.vikatan.com/government-and-politics/cpim-condemns-cbcid-charge-sheet-on-2022-kallakurichi-violence"}
};
STORIES.push({
  id:"kallakurichi-student-death", added:"2026-12-07", uid:"TN-2026-017", slug:"kallakurichi-school-student-death-2022", scope:"tn", district:"kallakurichi", status:"court", court:"district",
  nextStepText:{en:"The death case is pending before the Kallakurichi court, where the student's mother has challenged the CB-CID's findings. A separate case over the July 2022 violence names 916 accused. No 2026 hearing has been reported."},
  title:{en:"Kallakurichi school student death: four years on, the family still contests the probe"},
  summary:{en:"In July 2022, a Class 12 student was found dead on the hostel premises of a private school at Kaniyamoor near Chinnasalem in Kallakurichi district. Her parents alleged foul play, and on 17 July a protest at the school turned violent. The CB-CID took over the case, and the Madras High Court, granting bail to school staff, observed that the material pointed to suicide. The student's mother has kept challenging the investigation in court. In February 2025 a special team charged 916 people over the violence and named the mother as the first accused, which the CPI(M) condemned."},
  notice:{en:"The student was a minor. 1value does not name her or her family. If you or someone you know is struggling, call the Tamil Nadu health helpline 104 or Tele-MANAS on 14416."},
  updates:[
   {n:1,date:"2022-07-13",type:"event",
    text:{en:"A 17-year-old Class 12 student is found dead on the hostel premises of the private school at Kaniyamoor. The school says it is suicide; her parents allege foul play."},
    sources:[H2_5.tnmArrest,H2_5.dtAcquit]},
   {n:2,date:"2022-07-17",type:"event",person:"cbcid",
    text:{en:"A protest of about 3,000 people at the school turns violent. School buses and police vehicles are set on fire. The DGP moves the death case to the CB-CID, and the school's correspondent, secretary and principal are arrested."},
    sources:[H2_5.tnmArrest]},
   {n:3,date:"2022-07-18",type:"court",person:"mhc",
    text:{en:"Justice N. Satish Kumar orders a second post-mortem by a panel of doctors and tells the state to form special teams to find those behind the violence, calling it apparently organised. He directs that deaths in educational campuses be investigated by the CB-CID."},
    sources:[H2_5.tnmPm]},
   {n:4,date:"2022-08-26",type:"court",person:"mhc",
    text:{en:"Justice G.K. Ilanthiraiyan grants bail to five school staff. Relying on a JIPMER doctors' review of both post-mortem reports, he observes that the material points to suicide and that there is no evidence for the murder charges. He also says asking students to study does not amount to abetment."},
    sources:[H2_5.tnmBail,H2_5.dhBail]},
   {n:5,date:"2022-09-03",type:"reaction",person:"eps",role:{en:"AIADMK leader"},
    text:{en:"The student's parents meet Edappadi K. Palaniswami and give him a petition. Her mother says the two post-mortem reports contradict each other."},
    sources:[H2_5.dtEps]},
   {n:6,date:"2022-12-01",type:"court",person:"mhc",
    text:{en:"The High Court allows the school to reopen after the CB-CID agrees. Classes 9 to 12 later resume in person, more than 140 days after the school closed."},
    sources:[H2_5.dhReopen]},
   {n:7,date:"2023-02-22",type:"court",person:"mhc",
    text:{en:"The student's mother asks the High Court for a special team led by a retired judge, saying the CB-CID probe is unfair and she has not been shown CCTV footage. Police say a final report will follow a forensic report on the student's phone."},
    sources:[H2_5.nbSit]},
   {n:8,date:"2023-05-30",type:"court",
    text:{en:"As reported on this date, a Villupuram court frees two teachers based on the CB-CID's chargesheet. The student's mother continues to seek a fresh probe."},
    sources:[H2_5.dtAcquit]},
   {n:9,date:"2024-05-14",type:"court",
    text:{en:"In the Kallakurichi court, the mother's side asks for the school's CCTV footage and the case files. The prosecution seeks more time, and the hearing is adjourned to 28 May."},
    sources:[H2_5.dkCctv]},
   {n:10,date:"2025-02-07",type:"document",
    text:{en:"The special team files a chargesheet of about 24,000 pages in the violence case, naming 916 people, including 53 juveniles. The student's mother is named as the first accused."},
    sources:[H2_5.etvViolence]},
   {n:11,date:"2025-02-11",type:"reaction",person:"shanmugam",role:{en:"CPI(M) state secretary"},
    text:{en:"P. Shanmugam condemns naming the mother as an accused, says it intimidates the family, and asks for an inquiry by a sitting High Court judge."},
    sources:[H2_5.vikCpim]}
  ],
  questions:[
   {status:"open",q:{en:"Has the Kallakurichi court ruled on the mother's challenge to the CB-CID's findings?"}},
   {status:"open",q:{en:"When will the trial in the violence case begin, and what happens to the charge against the mother?"}},
   {status:"open",q:{en:"Were the CCTV recordings the family asked for ever produced in court?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---- batch-h3.js ---- */
/* ---------- Batch h3: Coimbatore car blast, Ennore ammonia leak, Ennore oil spill, Parandur airport, Chennai Metro Phase 2 ---------- */

Object.assign(DISTRICTS, {
  coimbatore:{en:"Coimbatore",ta:"கோயம்புத்தூர்"},
  kancheepuram:{en:"Kancheepuram",ta:"காஞ்சிபுரம்"}
});

Object.assign(PEOPLE, {
  h3_nia:{num:1201,slug:"national-investigation-agency",kind:"agency",name:{en:"National Investigation Agency (NIA)"},detail:{en:"Central agency that investigates terror cases"}},
  h3_ngt:{num:1202,slug:"ngt-southern-bench",kind:"court",name:{en:"National Green Tribunal, Southern Bench"},detail:{en:"Environmental tribunal sitting in Chennai"}},
  h3_tnpcb:{num:1203,slug:"tamil-nadu-pollution-control-board",kind:"agency",name:{en:"Tamil Nadu Pollution Control Board (TNPCB)"},detail:{en:"State pollution regulator"}},
  h3_meyyanathan:{num:1204,slug:"siva-v-meyyanathan",kind:"politician",name:{en:"Siva V. Meyyanathan"},detail:{en:"DMK, Environment Minister until May 2026"}},
  h3_keerthana:{num:1205,slug:"s-keerthana",kind:"politician",name:{en:"S. Keerthana"},detail:{en:"TVK, Industries Minister"}},
  h3_cmrl:{num:1206,slug:"chennai-metro-rail-limited",kind:"agency",name:{en:"Chennai Metro Rail Limited (CMRL)"},detail:{en:"Builds and runs the Chennai Metro"}},
  h3_coromandel:{num:1207,slug:"coromandel-international",kind:"company",name:{en:"Coromandel International Ltd"},detail:{en:"Murugappa Group fertiliser company with a plant at Ennore"}},
  h3_cpcl:{num:1208,slug:"chennai-petroleum-corporation",kind:"company",name:{en:"Chennai Petroleum Corporation Ltd (CPCL)"},detail:{en:"Public sector refiner with a refinery at Manali, Chennai"}}
});

/* ---------- Story TN-2026-018: Coimbatore car blast (October 2022) ---------- */
var H3_1 = {
  prRec:{n:"ThePrint (ANI)",u:"https://theprint.in/india/tamil-nadu-govt-recommends-nia-probe-in-coimbatore-car-blast/1182972"},
  prNia:{n:"ThePrint",u:"https://theprint.in/india/centre-tasks-nia-with-coimbatore-blast-probe-bjp-targets-dmk-regime/1184515/"},
  tnmPolice:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/coimbatore-blast-tamil-nadu-police-accuse-bjp-s-annamalai-diverting-probe-169393"},
  tnmCs:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/coimbatore-car-bomb-blast-nia-files-chargesheet-against-six-accused-176162"},
  dh14:{n:"Deccan Herald",u:"https://deccanherald.com/india/nia-chargesheets-another-accused-in-2022-isis-inspired-coimbatore-car-bomb-blast-case-2997072"},
  prArr:{n:"ThePrint (PTI)",u:"https://theprint.in/india/nia-arrests-3-more-accused-in-coimbatore-car-bomb-blast-case/2322153/"},
  org4:{n:"Organiser",u:"https://organiser.org/2025/04/19/288250/bharat/tamil-nadu-nia-names-five-more-in-2022-coimbatore-isis-car-bomb-case/"},
  llHc:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-special-court-uapa-cases-central-state-government-response-547644"},
  dtHc:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/set-up-special-nia-courts-in-tamil-nadu-madras-hc-tells-centre"},
  lrHc:{n:"Legal Republic",u:"https://www.legalrepublic.in/high-courts/madras-hc/madras-hc-dismisses-bail-appeal-coimbatore-temple-blast-uapa-accused-exclusive-nia-courts-tamil-nadu/"}
};
STORIES.push({
  id:"coimbatore-car-blast", added:"2026-12-07", uid:"TN-2026-018", slug:"coimbatore-car-blast-2022-nia-case", scope:"tn", district:"coimbatore", status:"court", court:"district",
  nextStepText:{en:"The trial continues before the Special NIA Court at Poonamallee. The Madras High Court is following up on its call for exclusive courts for NIA and UAPA cases in Tamil Nadu."},
  title:{en:"Coimbatore car blast: four years on, the NIA trial is still running"},
  summary:{en:"Early on 23 October 2022, a car carrying gas cylinders exploded in front of the Kottai Sangameswarar temple at Ukkadam, Coimbatore, killing the driver, Jamesha Mubeen. Police found chemicals used to make explosives at his house, and the case was handed to the NIA within days. The NIA says Mubeen was inspired by the Islamic State and that others helped him with the car, explosives and money. By April 2025 it had charge-sheeted 17 accused. The trial before the Special Court at Poonamallee began in 2023 and is still going on; no accused has been convicted."},
  notice:{en:"All living persons named here are accused, not convicted."},
  updates:[
   {n:1,date:"2022-10-23",type:"event",
    text:{en:"At about 4 am, a Maruti 800 car carrying an LPG cylinder explodes near a temple at Ukkadam, Coimbatore. The driver, Jamesha Mubeen, 25, dies. The DGP says police found about 75 kg of potassium nitrate, charcoal, aluminium powder and sulphur at his house."},
    sources:[H3_1.prRec]},
   {n:2,date:"2022-10-25",type:"event",
    text:{en:"Police announce the arrest of five associates of Mubeen, held on the night of 24 October, and add charges under the Unlawful Activities (Prevention) Act (UAPA)."},
    sources:[H3_1.prRec]},
   {n:3,date:"2022-10-26",type:"document",person:"stalin",
    text:{en:"Chief Minister M.K. Stalin recommends that the Union government hand the case to the NIA, citing links across states and international angles, and asks for continued security in Coimbatore."},
    sources:[H3_1.prRec]},
   {n:4,date:"2022-10-27",type:"event",person:"h3_nia",
    text:{en:"The Union government gives the case to the NIA. A sixth man, Afsar Khan, is arrested."},
    sources:[H3_1.prNia]},
   {n:5,date:"2022-10-27",type:"reaction",person:"annamalai",role:{en:"Tamil Nadu BJP president"},
    text:{en:"Says central intelligence sent the state a threat alert on 18 October and asks why the state was caught unprepared."},
    sources:[H3_1.prNia]},
   {n:6,date:"2022-10-27",type:"reaction",person:"senthil",role:{en:"Electricity Minister, DMK"},
    text:{en:"Accuses the BJP of blowing up the incident for political gain and says the NIA should question Annamalai."},
    sources:[H3_1.prNia]},
   {n:7,date:"2022-10-29",type:"reaction",mentions:["annamalai"],role:{en:"Tamil Nadu Police"},
    text:{en:"In a press release, the police say the 18 October alert was a general circular that did not mention Coimbatore, and accuse Annamalai of trying to divert the probe. Annamalai says he will reply point by point."},
    sources:[H3_1.tnmPolice]},
   {n:8,date:"2023-04-20",type:"document",person:"h3_nia",
    text:{en:"The NIA files its first charge sheet against six accused, including Mohammed Thalha, who it says arranged the car, and two cousins of Mubeen who it says prepared the chemicals. Charges are under the IPC, the Explosive Substances Act and the UAPA. Charges against Mubeen were dropped because he died."},
    sources:[H3_1.tnmCs,H3_1.org4]},
   {n:9,date:"2024-04-26",type:"document",person:"h3_nia",
    text:{en:"The NIA files a further charge sheet naming Thaha Naseer, the 14th accused charge-sheeted in the case."},
    sources:[H3_1.dh14]},
   {n:10,date:"2024-10-21",type:"event",person:"h3_nia",
    text:{en:"The NIA arrests three more people, including a former teacher at Kovai Arabic College, and alleges they helped fund the attack. It says 18 people have now been arrested."},
    sources:[H3_1.prArr]},
   {n:11,date:"2025-04-17",type:"document",person:"h3_nia",
    text:{en:"The NIA files its fourth supplementary charge sheet against five more accused on terror-funding charges, taking the total charge-sheeted to 17. It alleges that money from a fake Covid vaccine certificate scheme was used to buy explosives."},
    sources:[H3_1.org4]},
   {n:12,date:"2026-08-27",type:"court",person:"mhc",
    text:{en:"Justices Anita Sumanth and Sunder Mohan dismiss the bail appeal of Mohamed Thalha, in custody since October 2022. Noting that the trial has run since 2023, they ask the Union and state governments to report on setting up two courts that hear only NIA and UAPA cases."},
    result:{en:"Bail refused. Union Home Ministry and state Home Department added as parties; compliance listed for 24 September 2026."},
    sources:[H3_1.llHc,H3_1.dtHc,H3_1.lrHc]}
  ],
  questions:[
   {status:"open",q:{en:"When will the trial at Poonamallee end?"}},
   {status:"open",q:{en:"Will Tamil Nadu get exclusive courts for NIA and UAPA cases, as the High Court asked?"}},
   {status:"open",q:{en:"Has the NIA finished its investigation, or are more charge sheets coming?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- Story TN-2026-019: Ennore ammonia gas leak (December 2023) ---------- */
var H3_2 = {
  dhLeak:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fwatch-ammonia-gas-leak-detected-in-sub-sea-pipe-in-tamil-nadu-2826106"},
  tnmShut:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/chennai-ammonia-gas-leak-tn-govt-shuts-coromandel-international-ltd-temporarily"},
  dtPol:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/politicos-call-for-safety-audit-of-all-industries-in-ennore-757170"},
  dtFish:{n:"DT Next",u:"https://www.dtnext.in/news/city/fisher-associations-urge-cm-stalin-to-shut-coromandel-plant-762214"},
  sfComp:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/chennai-ammonia-leak-firm-asked-to-pay-₹5-92-crore-technical-committee-report-also-suggests-legal-action/"},
  dhAgree:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fammonia-gas-leak-fertiliser-company-agrees-to-pay-rs-592-cr-compensation-says-tamil-nadu-minister-2903964"},
  tnmReserve:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/ammonia-leak-coromandel-seeks-fresh-technical-inspection-ngt-reserves-verdict"},
  tnmReopen:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/ennore-gas-leak-ngt-gives-nod-to-reopen-coromandel-international-places-conditions"},
  tnmPaid:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/after-the-coromandel-ammonia-leak-villagers-in-chennais-ennore-paid-to-quell-resistance"},
  tnmDeny:{n:"The News Minute",u:"https://thenewsminute.com/amp/story/tamil-nadu/coromandel-international-says-they-did-not-give-payouts-to-ennore-residents"},
  tnmTwo:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/two-more-chennai-villages-that-protested-ammonia-leak-get-cash-payouts-but-not-everyone-accepts"},
  dtPil:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/shut-coromandels-ennore-ammonia-plant-seeks-plea-mhc-asks-centre-state-to-respond"}
};
STORIES.push({
  id:"ennore-ammonia-leak", added:"2026-12-07", uid:"TN-2026-019", slug:"ennore-ammonia-gas-leak-coromandel", scope:"tn", district:"chennai", status:"court", court:"mhc",
  nextStepText:{en:"A public interest case seeking permanent closure of the ammonia plant is pending in the Madras High Court, which has asked the Union and state governments to respond. Next date not yet reported."},
  title:{en:"Ennore ammonia leak: plant reopened, residents still want it shut"},
  summary:{en:"Near midnight on 26 December 2023, ammonia leaked from an undersea pipeline of Coromandel International's fertiliser plant at Ennore, Chennai, and dozens of people in nearby fishing villages were taken to hospital. The state shut the plant the next day. A technical committee found the company had broken its consent conditions, and it was told to pay ₹5.92 crore as environmental compensation. In May 2024 the National Green Tribunal allowed the plant to reopen with safety conditions, and it partly resumed work in August 2024. Residents' demand for permanent closure is now before the Madras High Court."},
  updates:[
   {n:1,date:"2023-12-26",type:"event",person:"h3_coromandel",
    text:{en:"Around 11:30 pm, pressure drops in the company's undersea ammonia pipeline and gas spreads into Periyakuppam, Chinnakuppam and nearby hamlets. Residents report breathing trouble, eye irritation and fainting. At least 42 people are admitted to hospital; some reports put the number near 60."},
    sources:[H3_2.dhLeak,H3_2.tnmShut,H3_2.tnmReopen]},
   {n:2,date:"2023-12-27",type:"document",person:"h3_meyyanathan",mentions:["h3_tnpcb","h3_ngt"],
    text:{en:"The state orders the plant shut until further notice. The TNPCB records ammonia in seawater at 49 mg per litre, against a limit of 5, and in the air at 2,090 µg per cubic metre, against a limit of 400. The NGT's Southern Bench takes up the leak on its own. Residents begin protests demanding permanent closure."},
    sources:[H3_2.tnmShut,H3_2.dhLeak]},
   {n:3,date:"2023-12-27",type:"reaction",person:"eps",mentions:["annamalai"],role:{en:"Leader of the Opposition, AIADMK"},
    text:{en:"Says the DMK government ignored his warnings and urges inspections of North Chennai industries. BJP state president K. Annamalai asks whether safety rules were followed in all Ennore factories, and PMK's Anbumani Ramadoss and the CPI(M) seek a wider pollution survey and relief for the affected."},
    sources:[H3_2.dtPol]},
   {n:4,date:"2024-01-19",type:"reaction",role:{en:"Fishermen's associations"},
    text:{en:"More than 10 fishermen's associations petition the Chief Minister's Cell and the Chennai Collector to close the plant for good, warning that a cyclone could damage its 12,500-tonne ammonia storage tank near the shore."},
    sources:[H3_2.dtFish]},
   {n:5,date:"2024-02-05",type:"document",mentions:["h3_tnpcb","h3_coromandel"],
    text:{en:"The state accepts its technical committee's report. The company is told to pay ₹5.92 crore for environmental damage, legal action is recommended for breaking its consent conditions, and it must install ammonia sensors, sirens and automatic shut-off systems and undergo a safety audit. Minister Siva V. Meyyanathan later tells the Assembly the company has agreed to pay."},
    sources:[H3_2.sfComp,H3_2.dhAgree]},
   {n:6,date:"2024-03-05",type:"court",person:"h3_ngt",mentions:["h3_coromandel"],
    text:{en:"The company asks for a fresh technical inspection and permission to reopen, and disputes the estimate that about 68 tonnes leaked in 15 minutes. The bench says the TNPCB, not the tribunal, decides on reopening, and reserves orders."},
    sources:[H3_2.tnmReserve]},
   {n:7,date:"2024-05-21",type:"court",person:"h3_ngt",mentions:["h3_coromandel","h3_tnpcb"],
    text:{en:"Justice Pushpa Sathyanarayana and expert member Satyagopal Korlapati allow the plant to reopen, subject to the technical committee's safety measures and clearances from industrial safety, shipping and maritime authorities before the pipeline is used again. The ₹5.92 crore is to be spent on environmental repair in Ennore."},
    result:{en:"Conditional permission to reopen."},
    sources:[H3_2.tnmReopen]},
   {n:8,date:"2024-08-16",type:"event",person:"h3_coromandel",
    text:{en:"The company partly resumes operations, restarting its acid plants that do not store ammonia, and says it has met the NGT's directions."},
    sources:[H3_2.tnmDeny,H3_2.tnmPaid]},
   {n:9,date:"2024-08-24",type:"reaction",person:"h3_coromandel",
    text:{en:"After The News Minute reports that residents of four villages say they were each given cash to drop their protests, the company calls the claims baseless and untrue and denies making any payouts."},
    sources:[H3_2.tnmPaid,H3_2.tnmDeny]},
   {n:10,date:"2024-09-13",type:"event",
    text:{en:"Village committees in Ernavur Kuppam and VOC Nagar reportedly hand out cash to families who had protested. Many families in VOC Nagar refuse it. A citizens' group asks the state to order an inquiry."},
    sources:[H3_2.tnmTwo]},
   {n:11,date:"2026-01-20",type:"court",person:"mhc",
    text:{en:"Hearing a public interest case by former Tiruvottiyur MLA K. Kuppan seeking the sealing of the ammonia plant, Chief Justice M.M. Shrivastava and Justice G. Arul Murugan direct the Union and state governments to file replies, as reported on this date."},
    sources:[H3_2.dtPil]}
  ],
  questions:[
   {status:"open",q:{en:"Has the ₹5.92 crore been paid and spent on repairing Ennore's environment?"}},
   {status:"open",q:{en:"Was legal action ever taken against the company for breaking its consent conditions?"}},
   {status:"open",q:{en:"Will the High Court order the ammonia plant closed?"}}
  ],
  promises:[], documents:[], related:["ennore-oil-spill"]
});

/* ---------- Story TN-2026-020: Ennore oil spill after Cyclone Michaung (December 2023) ---------- */
var H3_3 = {
  tnmRelief:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/ennore-oil-spill-tn-govt-announces-rs-12500-relief-to-affected-fisherfolk-families"},
  ntBlame:{n:"News Today",u:"https://newstodaynet.com/2023/12/15/tn-govt-blames-cpcl-for-ennore-oil-spillage/"},
  dhDone:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Femergency-oil-spill-recovery-work-in-ennore-completed-tamil-nadu-govt-2820079"},
  icsf:{n:"ICSF (from The Hindu)",u:"https://icsf.net/newss/tamil-nadu-cpcl-to-pay-%E2%82%B97-5-crore-compensation-for-oil-spill-in-ennore/"},
  sf868:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/tn-cm-stalin-announces-₹8-68-crore-in-cash-aid-to-9001-families-hit-by-oil-spill/"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/city/ennore-oil-spill-eps-demands-to-increase-the-compensation-to-fishermen-756659"},
  nlLeft:{n:"Newslaundry",u:"https://www.newslaundry.com/2024/01/08/chennai-oil-spill-despite-promises-no-compensation-for-thousands-of-families-allege-residents"},
  dtWrd:{n:"DT Next",u:"https://www.dtnext.in/news/city/cpcl-leaks-oil-deliberately-alleges-wrd-772580"},
  dt73:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/ennore-oil-spill-tnpcb-seeks-rs-73-crore-compensation-from-cpcl-808631"},
  dt15:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/ennore-creek-oil-spill-pay-rs-74-crore-in-15-days-or-face-strict-action-tnpcb-warns-chennai-petroleum-corp-824869"},
  dtStay:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/ennore-oil-spill-temporary-relief-to-cpcl-as-ngt-issues-stay-against-notice-seeking-rs-73-crore-compensation-826852"},
  dtIit:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/ennore-oil-spill-assessment-by-one-dept-debunked-by-another-of-same-institute-828325"},
  snMangrove:{n:"Social News XYZ (IANS)",u:"https://www.socialnews.xyz/2025/11/16/tn-govt-launches-major-mangrove-push-to-restore-ennore-creek/"}
};
STORIES.push({
  id:"ennore-oil-spill", added:"2026-12-07", uid:"TN-2026-020", slug:"ennore-oil-spill-cyclone-michaung-cpcl", scope:"tn", district:"chennai", status:"ongoing",
  nextStepText:{en:"CPCL's appeal against the ₹73 crore compensation demand is pending before the National Green Tribunal's Southern Bench. No final order has been reported."},
  title:{en:"Ennore oil spill: who pays for the damage after Cyclone Michaung?"},
  summary:{en:"When Cyclone Michaung flooded Chennai on 4 December 2023, oil from Chennai Petroleum Corporation's Manali refinery mixed with floodwater and spread through Ennore Creek and the sea. Fishing stopped and thousands of homes were coated in oil. The state paid cash relief, partly funded by CPCL, and declared emergency cleanup over by 20 December. In 2025 the TNPCB demanded about ₹73 crore from CPCL in compensation, but the National Green Tribunal stayed the demand. Experts from the same institute disagree on how much oil spilled."},
  updates:[
   {n:1,date:"2023-12-04",type:"event",person:"h3_cpcl",
    text:{en:"As Cyclone Michaung floods Chennai, oil from the CPCL refinery at Manali enters floodwater and flows through the Buckingham Canal into Ennore Creek and the sea, spreading over about 20 sq km. Fishing comes to a halt."},
    sources:[H3_3.tnmRelief,H3_3.dhDone]},
   {n:2,date:"2023-12-15",type:"court",person:"h3_ngt",mentions:["h3_cpcl","h3_tnpcb"],
    text:{en:"In the tribunal's own case on the spill, the state holds CPCL responsible and calls it a man-made disaster. A TNPCB interim report says the oil came out through CPCL's south gate after water from Poondi and Puzhal lakes flooded its premises."},
    sources:[H3_3.ntBlame]},
   {n:3,date:"2023-12-20",type:"event",
    text:{en:"The state says emergency recovery is complete after work by about 900 people from 12 December. It reports 105.82 kl of oily water and 393.5 tonnes of oily sludge removed. The next phase is cleaning the mangroves. The NGT had criticised the slow pace."},
    sources:[H3_3.dhDone]},
   {n:4,date:"2023-12-23",type:"document",person:"stalin",mentions:["h3_cpcl"],
    text:{en:"Chief Minister M.K. Stalin orders ₹8.68 crore in relief for about 9,000 families: ₹12,500 per affected fishing family, ₹10,000 per damaged boat and ₹7,500 per affected house. CPCL is to bear about ₹7.53 crore of this."},
    sources:[H3_3.tnmRelief,H3_3.icsf,H3_3.sf868]},
   {n:5,date:"2023-12-25",type:"reaction",person:"eps",role:{en:"Leader of the Opposition, AIADMK"},
    text:{en:"Calls the relief too low, asks for higher compensation for boats and nets, and seeks withdrawal of cases against fishermen arrested during protests."},
    sources:[H3_3.dtEps]},
   {n:6,date:"2024-01-08",type:"reaction",role:{en:"Ennore residents"},
    text:{en:"Residents allege that thousands of affected families were left out of the compensation list."},
    sources:[H3_3.nlLeft]},
   {n:7,date:"2024-03-08",type:"document",person:"h3_ngt",mentions:["h3_cpcl"],
    text:{en:"The state Water Resources Department tells the NGT that CPCL leaks oil through its pipelines during monsoons, and disputes CPCL's claim that reservoir releases flooded its refinery. These are the department's allegations, not findings."},
    sources:[H3_3.dtWrd]},
   {n:8,date:"2024-10-24",type:"court",person:"h3_ngt",mentions:["h3_tnpcb","h3_cpcl"],
    text:{en:"The TNPCB tells the tribunal that CPCL should pay about ₹73 crore: ₹35.43 crore for social and economic damage and ₹38.24 crore for environmental damage. The figure is based on an IIT-Madras estimate that at least 517 tonnes of oil spilled."},
    sources:[H3_3.dt73]},
   {n:9,date:"2025-03-03",type:"document",person:"h3_tnpcb",mentions:["h3_cpcl"],
    text:{en:"The TNPCB tells CPCL to pay ₹73.68 crore within 15 days or face action under the Environment (Protection) Act, which could include closure or power cuts."},
    sources:[H3_3.dt15]},
   {n:10,date:"2025-03-19",type:"court",person:"h3_ngt",mentions:["h3_cpcl"],
    text:{en:"On CPCL's appeal, the tribunal stays the TNPCB notice. To keep the appeal alive, CPCL must deposit half of the ₹38.24 crore environmental damage amount, about ₹19 crore, or give a bank guarantee within four weeks."},
    result:{en:"Interim stay. Hearing posted to 4 June 2025."},
    sources:[H3_3.dtStay]},
   {n:11,date:"2025-03-30",type:"factcheck",
    text:{en:"A report by IIT-Madras's ocean engineering department, submitted to CPCL, puts the spill at 14.48 tonnes and calls the civil engineering department's 517-tonne estimate an overestimate."},
    sources:[H3_3.dtIit]},
   {n:12,date:"2025-11-16",type:"event",
    text:{en:"The Forest Department starts a mangrove restoration project on 15 hectares in Ennore Creek, planting 20,000 saplings in an area hit by industrial pollution and an oil spill."},
    sources:[H3_3.snMangrove]}
  ],
  questions:[
   {status:"open",q:{en:"Will CPCL have to pay the ₹73 crore, and when will the NGT decide?"}},
   {status:"open",q:{en:"How much oil really spilled: 14 tonnes or more than 500?"}},
   {status:"open",q:{en:"Did all affected families get relief?"}}
  ],
  promises:[], documents:[], related:["ennore-ammonia-leak"]
});

/* ---------- Story TN-2026-021: Parandur airport land acquisition ---------- */
var H3_4 = {
  week22:{n:"The Week",u:"https://www.theweek.in/news/india/2022/08/02/chennai-to-get-second-airport-at-approx-rs-20000-crore.html"},
  tnm22:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/chennai-s-second-airport-come-parandur-166396"},
  dhVisit:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/vijay-meets-villagers-protesting-against-chennais-second-airport-at-parandur-takes-aim-at-dmk-3363658"},
  dhAcq:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fland-acquisition-for-new-chennai-airport-accelerates-despite-protests-3790389"},
  dhSpecial:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/govt-declares-parandur-greenfield-airport-as-special-project-activists-cry-foul-3923366"},
  etvJan:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/parandur-airport-central-govt-grants-temporary-environmental-approval-enn26010604801"},
  sfScrap:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/vijay-announces-cancellation-of-parandur-airport-project-in-assembly-several-alternative-locations-identified/"},
  prScrap:{n:"ThePrint",u:"https://theprint.in/politics/vijay-govt-scraps-predecessor-dmks-parandur-airport-project-to-safeguard-villages-livelihoods/3023237/"},
  tnmJoy:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/victory-of-our-protests-parandur-protesters-celebrate-as-cm-vijay-scraps-airport"},
  dtStalin:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/parandur-airport-stalin-slams-cm-vijay-says-tns-interests-cant-be-mortgaged-for-petty-political-considerations"},
  olAnna:{n:"Outlook",u:"https://www.outlookindia.com/national/other-states-would-be-advancing-leaving-us-behind-annamalai-on-pandur-airport-cancellation"},
  oiLand:{n:"Oneindia",u:"https://www.oneindia.com/chennai/what-happens-to-the-land-acquired-for-parandur-airport-after-project-is-dropped-minister-keerthana-8186267.html"},
  sfSipcot:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/days-after-airport-project-cancellation-tn-government-notifies-land-acquisition-near-parandur-for-industrial-park/"},
  dh75:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/75-days-after-scrapping-parandur-chennai-s-second-airport-project-remains-grounded-4212056"},
  dtHc:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/how-can-parandur-airport-project-be-dropped-midway-after-land-acquisition-asks-madras-hc"},
  llHc:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-paradur-airport-discontinue-project-unconstitutional-plea-559257"}
};
STORIES.push({
  id:"parandur-airport", added:"2026-12-07", uid:"TN-2026-021", slug:"parandur-airport-land-acquisition", scope:"tn", district:"kancheepuram", status:"court", court:"mhc",
  nextStepText:{en:"The Madras High Court has issued notice to the state, TIDCO, the Civil Aviation Ministry and the Airports Authority of India on a plea against scrapping the airport. Next date not yet reported."},
  title:{en:"Parandur airport: land bought, project scrapped, case in court"},
  summary:{en:"In August 2022 the DMK government chose Parandur in Kancheepuram district for Chennai's second airport, needing about 5,746 acres from 20 villages. Villagers, led by Ekanapuram, protested for about four years over the loss of farmland, wetlands and homes. By May 2026 about 1,700 acres had been acquired. On 24 August 2026, Chief Minister Vijay of the TVK told the Assembly the project would be dropped and another site found. The DMK and BJP criticised the decision, and a public interest case challenging it is now before the Madras High Court."},
  updates:[
   {n:1,date:"2022-08-02",type:"document",person:"stalin",
    text:{en:"Chief Minister M.K. Stalin announces that Chennai's second airport, with two runways and costing about ₹20,000 crore, will be built at Parandur, one of two sites suggested by the Airports Authority of India. Ekanapuram and nearby villages begin protests that month."},
    sources:[H3_4.week22,H3_4.tnm22,H3_4.dhAcq]},
   {n:2,date:"2025-01-20",type:"event",person:"vijay",role:{en:"TVK president"},
    text:{en:"Vijay, then TVK president, meets the protesting villagers at Parandur after police refuse permission for the protest venue, and criticises the DMK government over the project."},
    sources:[H3_4.dhVisit,H3_4.tnmJoy]},
   {n:3,date:"2026-01-06",type:"court",person:"mhc",
    text:{en:"A bench led by Chief Justice M.M. Shrivastava hears a challenge to the project. The petitioner says the Centre's environmental approval is only provisional and that the state has not inspected the site or held public consultations. Seven Union ministries are added as parties. By then the state had acquired a large share of the private land, offering several times the guideline value, and had declared the airport a special project under a 2023 land consolidation law."},
    sources:[H3_4.etvJan,H3_4.dhAcq,H3_4.dhSpecial]},
   {n:4,date:"2026-08-24",type:"document",person:"vijay",
    text:{en:"Chief Minister Vijay tells the Assembly that the steps taken for the Parandur airport will be abandoned, citing displacement of farmers, loss of farmland and harm to lakes and ponds. He says other sites are being studied and Chennai's Meenambakkam airport will be expanded with the Airports Authority of India."},
    sources:[H3_4.sfScrap,H3_4.prScrap]},
   {n:5,date:"2026-08-24",type:"reaction",role:{en:"Parandur protest committee"},
    text:{en:"Villagers celebrate. Protest committee president G. Subramanian thanks the Chief Minister for saving them from the project."},
    sources:[H3_4.tnmJoy]},
   {n:6,date:"2026-08-24",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Says the decision will set Tamil Nadu back by years and hurt jobs for young people, notes that land acquisition was nearly complete, and objects to the announcement being made without debate."},
    sources:[H3_4.dtStalin]},
   {n:7,date:"2026-08-24",type:"reaction",person:"annamalai",role:{en:"BJP"},
    text:{en:"Urges the state to pick a new site at once, warning that a new airport could take ten years and that other states would move ahead."},
    sources:[H3_4.olAnna]},
   {n:8,date:"2026-08-25",type:"reaction",person:"h3_keerthana",role:{en:"Industries Minister, TVK"},
    text:{en:"Tells the Assembly that land already acquired, about 1,700 acres, could be given to industries that do not harm local livelihoods, while the search for another airport site goes on."},
    sources:[H3_4.oiLand]},
   {n:9,date:"2026-09-01",type:"document",
    text:{en:"A gazette notification starts acquisition of 8.38 hectares at Maduramangalam near Parandur for a SIPCOT industrial park, drawing criticism that the state has opposed an airport on farmland but backs industry in the same area."},
    sources:[H3_4.sfSipcot]},
   {n:10,date:"2026-11-20",type:"court",person:"mhc",mentions:["ag"],
    text:{en:"Chief Justice S.A. Dharmadhikari and Justice G. Arul Murugan hear a public interest case by G. Gouthaman, who says dropping the project was arbitrary and asks that acquired land not be reallotted. The bench remarks orally that an airport cannot depend on the whims of a government. Petitioners say more than ₹680 crore has been spent. Meanwhile, Deccan Herald reports that the Airports Authority has not yet replied to the state's request to study Cheyyur and Gummidipoondi."},
    sides:[{side:{en:"Petitioner"},text:{en:"No technical or economic study was disclosed before the decision."}},{person:"ag",side:{en:"For the state"},text:{en:"Most acquired land is water bodies or farmland, making environmental clearance hard, and a government can correct a wrong decision."}}],
    result:{en:"Notice issued to the state, TIDCO, the Civil Aviation Ministry and the Airports Authority of India."},
    sources:[H3_4.dtHc,H3_4.llHc,H3_4.dh75]}
  ],
  questions:[
   {status:"open",q:{en:"Where will Chennai's second airport be built?"}},
   {status:"open",q:{en:"What will happen to the 1,700 acres already acquired, and to owners who were paid?"}},
   {status:"open",q:{en:"Will the High Court uphold the decision to drop the project?"}}
  ],
  promises:[
   {by:"vijay",announced:"2026-08-24",status:"pending",what:{en:"Find an alternative site for Chennai's second airport after studying its feasibility."},note:{en:"As of November 2026, the Airports Authority had not replied to the state's request to study Cheyyur and Gummidipoondi."}}
  ],
  documents:[], related:[]
});

/* ---------- Story TN-2026-022: Chennai Metro Phase 2 ---------- */
var H3_5 = {
  tnmLetter:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/stalin-writes-to-modi-criticising-delay-in-approvals-of-chennai-metro-rail-project"},
  prFunds:{n:"ThePrint",u:"https://theprint.in/india/dmk-trains-guns-at-centre-over-promised-funds-for-chennai-metro-stalin-seeks-modis-intervention/2286927"},
  dtAnna:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/chennai-metro-rail-phase-ii-annamalai-writes-to-pm-modi-seeks-funds-under-5050-ratio-805769"},
  tnmCab:{n:"The News Minute",u:"https://thenewsminute.com/amp/story/tamil-nadu/union-cabinet-greenlights-rs-63000-crore-chennai-metro-rail-phase-ii-project"},
  bsCab:{n:"Business Standard",u:"https://business-standard.com/india-news/cabinet-okays-rs-63-000-crore-chennai-metro-rail-phase-ii-project-124100301282_1.html"},
  dtSep25:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/chennai-metro-phase-ii-works-in-final-stages-new-routes-to-open-soon-847441"},
  oiDec:{n:"Oneindia",u:"https://www.oneindia.com/chennai/chennai-metro-why-poonamallee-porur-stretch-is-not-opening-in-december-7939205.html"},
  swFeb:{n:"Swarajya",u:"https://swarajyamag.com/news-brief/40-km-of-elevated-corridors-in-chennai-metro-phase-2-targeted-for-completion-by-march-2027-report"},
  prCmrs:{n:"ThePrint (PTI)",u:"https://theprint.in/india/cmrl-gets-safety-nod-for-phase-ii-stretch-poonamallee-porur-line-set-for-launch/2866514"},
  swJul:{n:"Swarajya",u:"https://swarajyamag.com/news-brief/six-stations-on-chennai-metros-poonamallee-vadapalani-corridor-remain-incomplete-despite-safety-clearance"},
  uaProg:{n:"Urban Acres",u:"https://urbanacres.in/chennai-metro-phase-ii-progress-is-54-62-built-how-much-is-actually-passenger-ready/"},
  vrKoy:{n:"Verified.RealEstate",u:"https://community.verified.realestate/article/koyambedu-chennai-trade-centre-metro-trial-run-targeted-for-november-2026/"},
  dtOpen:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/commercial-metro-operations-from-poonamallee-to-vadapalani-will-commence-from-4-pm-on-sunday"},
  uaOpen:{n:"Urban Acres",u:"https://urbanacres.in/chennai-metro-phase-ii-opens-as-porur-poonamallee-services-begin/"},
  swOct:{n:"Swarajya (from The Hindu)",u:"https://swarajyamag.com/news-brief/chennai-metro-misses-another-deadline-as-six-arcot-road-stations-slip-to-march-2027"},
  dtCont:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/porur-vadapalani-metro-services-to-continue-cmrl"}
};
STORIES.push({
  id:"chennai-metro-phase-2", added:"2026-12-07", uid:"TN-2026-022", slug:"chennai-metro-phase-2-progress-delays", scope:"tn", district:"chennai", status:"ongoing",
  nextStepText:{en:"Six unfinished stations on the Poonamallee–Vadapalani line are now expected by March 2027. The Koyambedu–Chennai Trade Centre stretch is in trials. The whole project is due by the end of 2028."},
  title:{en:"Chennai Metro Phase 2: one stretch open, the rest running late"},
  summary:{en:"Phase 2 of the Chennai Metro adds 118.9 km and 128 stations on three corridors at a cost of ₹63,246 crore. The Union Cabinet approved it only in October 2024, after the DMK government complained for years about delays in central funding. The first stretch, Poonamallee to Vadapalani on Arcot Road, opened on 11 October 2026, many months after its first target, and six of its stations are still unfinished. Other stretches have also missed early targets, and CMRL's deadline for the whole project is the end of 2028."},
  updates:[
   {n:1,date:"2024-02-10",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Writes to Prime Minister Modi that Union approval for Phase 2, planned as a 50:50 project like Phase 1, has been pending for over two years, and asks him to step in."},
    sources:[H3_5.tnmLetter]},
   {n:2,date:"2024-09-27",type:"event",person:"stalin",mentions:["modi"],
    text:{en:"Meets Modi in Delhi and seeks central funds. He says the completion deadline has moved from December 2027 to December 2028 because of the state's money constraints; the DMK says the state has spent about ₹17,000 crore so far."},
    sources:[H3_5.prFunds]},
   {n:3,date:"2024-09-30",type:"reaction",person:"annamalai",role:{en:"Tamil Nadu BJP president"},
    text:{en:"Writes to Modi asking the Centre to take a 50% equity share in Phase 2."},
    sources:[H3_5.dtAnna]},
   {n:4,date:"2024-10-03",type:"document",person:"modi",
    text:{en:"The Union Cabinet approves Phase 2: 118.9 km and 128 stations on three corridors, Madhavaram–SIPCOT, Light House–Poonamallee Bypass and Madhavaram–Sholinganallur. Of the ₹63,246 crore cost, the Centre gives ₹7,425 crore, the state ₹22,228 crore, and loans cover the rest."},
    sources:[H3_5.tnmCab,H3_5.bsCab]},
   {n:5,date:"2025-09-23",type:"event",person:"h3_cmrl",
    text:{en:"CMRL aims to open Poonamallee–Porur by December 2025, Porur–Kodambakkam and Koyambedu–Nandanam by June 2026, and the Madhavaram–Sholinganallur line by March 2027."},
    sources:[H3_5.dtSep25]},
   {n:6,date:"2025-12-09",type:"event",person:"h3_cmrl",
    text:{en:"The Poonamallee–Porur opening slips to January 2026 because station entrances are unfinished and Railway Board signalling approval and an RDSO speed certificate are pending."},
    sources:[H3_5.oiDec]},
   {n:7,date:"2026-02-08",type:"event",person:"h3_cmrl",
    text:{en:"New targets are reported: Poonamallee–Vadapalani in February 2026, Koyambedu–Chennai Trade Centre in June 2026, about 40 km of elevated lines by March 2027, and underground sections in 2028."},
    sources:[H3_5.swFeb]},
   {n:8,date:"2026-02-28",type:"document",person:"h3_cmrl",
    text:{en:"The Commissioner of Metro Rail Safety authorises services from Poonamallee Bypass to Porur Junction, with limited, slow trains allowed on to Vadapalani."},
    sources:[H3_5.prCmrs]},
   {n:9,date:"2026-07-27",type:"event",person:"h3_cmrl",
    text:{en:"The Poonamallee–Vadapalani line has safety approval but still has not opened, as no inauguration date has been fixed by the Union government. Six stations are still being built."},
    sources:[H3_5.swJul]},
   {n:10,date:"2026-08-07",type:"document",
    text:{en:"The Union government says it has released ₹14,545.91 crore for Phase 2 since October 2024. CMRL puts overall physical progress at 54.62% as of June 2026."},
    sources:[H3_5.uaProg]},
   {n:11,date:"2026-09-03",type:"event",
    text:{en:"A trial run on the Koyambedu–Chennai Trade Centre stretch, earlier targeted to open in June 2026, is now targeted for November 2026; passenger service is unofficially expected only in early 2027."},
    sources:[H3_5.vrKoy]},
   {n:12,date:"2026-10-11",type:"outcome",person:"modi",mentions:["vijay"],
    text:{en:"Prime Minister Modi and Chief Minister Vijay open the Poonamallee Bypass–Vadapalani line, about 15 km with 11 working stations. Passenger service starts at 4 pm, taking the network from 54 km to 68 km."},
    sources:[H3_5.dtOpen,H3_5.uaOpen]},
   {n:13,date:"2026-10-29",type:"event",person:"h3_cmrl",
    text:{en:"Six Arcot Road stations, including Alapakkam, Valasaravakkam and Saligramam, are reported about ten months behind and now due by March 2027. Reasons given include a labour shortage during the election months and difficult double-decker station work. The Porur–Vadapalani section runs on a provisional approval valid until 31 October."},
    sources:[H3_5.swOct]},
   {n:14,date:"2026-10-31",type:"event",person:"h3_cmrl",
    text:{en:"CMRL denies reports that its approval to run the line has expired and says services will continue as usual."},
    sources:[H3_5.dtCont]}
  ],
  questions:[
   {status:"open",q:{en:"When will the six unfinished Arcot Road stations open?"}},
   {status:"open",q:{en:"When will the next stretches, such as Koyambedu–Chennai Trade Centre, carry passengers?"}},
   {status:"open",q:{en:"Will the whole of Phase 2 be finished by the end of 2028?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-h4.js ---- */
/* =====================================================
   Batch h4: Keeladi report, NEET exemption, Governor and bills,
   Samagra Shiksha funds, Mekedatu dam. English only.
   ===================================================== */
Object.assign(DISTRICTS, {
  sivaganga:{en:"Sivaganga",ta:"சிவகங்கை"}
});

Object.assign(PEOPLE, {
  h4_shekhawat:{num:1250,slug:"gajendra-singh-shekhawat",kind:"politician",name:{en:"Gajendra Singh Shekhawat"},detail:{en:"BJP, Union Minister for Culture and Tourism"}},
  h4_amarnath:{num:1251,slug:"k-amarnath-ramakrishna",kind:"official",name:{en:"K. Amarnath Ramakrishna"},detail:{en:"ASI archaeologist who led the first two seasons of excavation at Keeladi and wrote the 982-page report"}},
  h4_asi:{num:1252,slug:"archaeological-survey-of-india",kind:"agency",name:{en:"Archaeological Survey of India (ASI)"},detail:{en:"Union government body under the Ministry of Culture"}},
  h4_thennarasu:{num:1253,slug:"thangam-thennarasu",kind:"politician",name:{en:"Thangam Thennarasu"},detail:{en:"DMK, Archaeology Minister in the DMK government until May 2026"}},
  h4_ravikumar:{num:1254,slug:"d-ravikumar",kind:"politician",name:{en:"D. Ravikumar"},detail:{en:"VCK, Lok Sabha MP from Villupuram"}},
  h4_arunraj:{num:1255,slug:"kg-arunraj",kind:"politician",name:{en:"K.G. Arunraj"},detail:{en:"TVK, Health Minister of Tamil Nadu"}},
  h4_pradhan:{num:1256,slug:"dharmendra-pradhan",kind:"politician",name:{en:"Dharmendra Pradhan"},detail:{en:"BJP, Union Education Minister until his resignation on 25 July 2026"}},
  h4_murmu:{num:1257,slug:"droupadi-murmu",kind:"official",name:{en:"Droupadi Murmu"},detail:{en:"President of India"}},
  h4_ravi:{num:1258,slug:"rn-ravi",kind:"official",name:{en:"R.N. Ravi"},detail:{en:"Governor of Tamil Nadu from 2021 until March 2026"}},
  h4_wilson:{num:1259,slug:"p-wilson",kind:"lawyer",name:{en:"P. Wilson"},detail:{en:"DMK Rajya Sabha MP and Senior Advocate"}},
  h4_anand:{num:1260,slug:"n-anand",kind:"politician",name:{en:"N. Anand"},detail:{en:"TVK, Minister for Rural Development and Water Resources"}},
  h4_dks:{num:1261,slug:"dk-shivakumar",kind:"politician",name:{en:"D.K. Shivakumar"},detail:{en:"Congress, Chief Minister of Karnataka (earlier Deputy Chief Minister)"}},
  h4_patil:{num:1262,slug:"cr-patil",kind:"politician",name:{en:"C.R. Patil"},detail:{en:"BJP, Union Minister of Jal Shakti"}},
  h4_cwc:{num:1263,slug:"central-water-commission",kind:"agency",name:{en:"Central Water Commission (CWC)"},detail:{en:"Technical body under the Union Ministry of Jal Shakti that appraises dam projects"}},
  h4_chaudhary:{num:1264,slug:"jayant-chaudhary",kind:"politician",name:{en:"Jayant Chaudhary"},detail:{en:"RLD, Union Minister of State for Education"}}
});

/* ---------- Story h4-1: Keeladi excavation report ---------- */
var H4_1 = {
  etvJun:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/keezhadi-excavation-report-asi-to-conduct-on-site-review-director-general-confirms-enn26062702500"},
  dtLs:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/asi-hasnt-requested-any-revised-report-on-keezhadi-centre-840806"},
  printShek:{n:"ThePrint",u:"https://theprint.in/politics/another-round-of-centre-south-clash-as-union-minister-says-keeladi-report-needs-scientific-validation/2653741/"},
  dhTransfer:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Farchaeologist-who-discovered-keeladi-transferred-yet-again-third-time-in-9-months-3590488"},
  wireJul:{n:"The Wire",u:"https://m.thewire.in/article/history/amarnath-ramakrishna-keeladi-excavation-asi-revision-politics"},
  printDmk:{n:"ThePrint (PTI)",u:"https://theprint.in/india/dmk-vows-to-not-allow-parliament-to-function-if-asi-report-on-keeladi-is-not-released/2662367/"},
  dhParties:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fbjp-and-aiadmk-isolate-themselves-on-keeladi-issue-3599196"},
  printAug:{n:"ThePrint",u:"https://theprint.in/india/asi-to-publish-controversial-keezhadi-excavation-report-but-along-with-questions-by-domain-experts/2717391"},
  tnmEval:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/keeladi-findings-ambiguous-and-incomplete-says-asi-report-to-archaeologist-amarnath"},
  dhNote:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india/tamil-nadu/keeladi-archaeologist-k-amarnath-ramakrishna-demands-release-of-report-rejects-asis-critical-evaluation-3886935"},
  wireTvk:{n:"The Wire",u:"https://m.thewire.in/article/history/keezhadi-excavations-tvk-minister-says-no-compromise-wont-accept-nep"},
  sfJun:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/asi-to-re-examine-ramakrishnas-crucial-keezhadi-report-at-site-says-vck-mp/"},
  printJun:{n:"ThePrint",u:"https://theprint.in/feature/asi-keezhadi-excavation-report-committee/2972380/"},
  dh11:{n:"Deccan Herald",u:"https://deccanherald.com/india/tamil-nadu/keeladis-11th-phase-reveals-new-industrial-unit-and-water-systems-4082586"},
  dcAug:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/archaeologist-amarnath-says-govt-must-release-keeladi-report-1981494"},
  orgSep:{n:"Organiser",u:"https://organiser.org/2026/09/23/382300/bharat/keeladi-report-was-not-scientifically-validated-asi-credibility-cannot-be-compromised-for-political-aims-shekhawat/"}
};
STORIES.push({
  id:"keeladi-asi-report", added:"2026-12-07", uid:"TN-2026-023", slug:"keeladi-excavation-asi-report", scope:"tn", district:"sivaganga", status:"ongoing",
  nextStepText:{en:"An ASI internal committee is to re-examine the report at the Keeladi site. No date for publication has been announced."},
  title:{en:"Keeladi: the ASI excavation report that is still not published"},
  summary:{en:"Archaeologist K. Amarnath Ramakrishna led the ASI's first two seasons of digging at Keeladi in Sivaganga district in 2014-15 and 2015-16, and submitted a 982-page report in January 2023. The report places the earliest phase of the settlement between the 8th and 5th centuries BCE. The ASI and the Union Culture Ministry say experts found gaps in the dating and documentation and asked him to revise it; he has refused, saying his findings are sound. Tamil Nadu parties, first the DMK and now the TVK government, have asked the Centre to publish the report. As of the latest reports, the ASI report has not been published and an on-site review was announced in June 2026."},
  updates:[
   {n:1,date:"2024-02-27",type:"court",
    text:{en:"The Madras High Court orders that the report on the first two excavation seasons be published within nine months. That deadline passed in November 2024 without publication. The report had been submitted by Amarnath Ramakrishna in January 2023."},
    sources:[H4_1.etvJun]},
   {n:2,date:"2025-05-29",type:"event",person:"h4_asi",mentions:["h4_amarnath"],
    text:{en:"The Union Ministry of Culture says the excavator has not made the corrections suggested by experts to the draft report. The ASI had asked Ramakrishna in May to rework the report."},
    sources:[H4_1.dtLs,H4_1.dhParties]},
   {n:3,date:"2025-06-10",type:"reaction",person:"h4_shekhawat",role:{en:"Union Culture Minister, BJP"},
    text:{en:"Says the Keeladi findings need more scientific validation before they can be officially recognised, and that the report is not technically well supported. He asks for more data and evidence and warns against politicising the issue."},
    sources:[H4_1.printShek]},
   {n:4,date:"2025-06-10",type:"reaction",person:"h4_thennarasu",role:{en:"Tamil Nadu Archaeology Minister, DMK"},
    text:{en:"Responds that history will not wait for petty politics and asks why the Union government is reluctant to accept that Tamil Nadu had an ancient civilisation."},
    sources:[H4_1.printShek]},
   {n:5,date:"2025-06-17",type:"event",person:"h4_asi",mentions:["h4_amarnath"],
    text:{en:"An official order moves Ramakrishna out of ASI headquarters in New Delhi to the National Mission on Monuments and Antiquities in Greater Noida. Deccan Herald reports it is his third transfer in nine months. The Union government later tells Parliament the transfers are routine."},
    sources:[H4_1.dtLs,H4_1.dhTransfer,H4_1.wireJul]},
   {n:6,date:"2025-06-18",type:"reaction",mentions:["stalin"],role:{en:"DMK"},
    text:{en:"The DMK, then in power in Tamil Nadu, says it will not let Parliament function unless the ASI releases the report, and holds a protest in Madurai. Deccan Herald reports that the AIADMK avoided a clear stand at the time, while the BJP backed the Centre's call for more evidence."},
    sources:[H4_1.printDmk,H4_1.dhParties]},
   {n:7,date:"2025-08-09",type:"event",person:"h4_asi",
    text:{en:"ThePrint reports that the ASI plans to put the report on its website as a soft copy, with questions from domain experts attached at the end, and that this would not be the final version. In Parliament, the Culture Minister had said experts wanted the period names changed and found the 8th to 5th century BCE dating not justified."},
    sources:[H4_1.printAug]},
   {n:8,date:"2025-12-19",type:"event",person:"h4_shekhawat",mentions:["h4_amarnath"],
    text:{en:"Shekhawat tells Parliament that publication is pending because the archaeologist has not responded. Days later the ASI's 114-page evaluation by a five-member committee becomes public; it calls key findings ambiguous and incomplete and asks for revised terms and more scientific analysis."},
    sources:[H4_1.tnmEval]},
   {n:9,date:"2026-02-03",type:"reaction",person:"h4_amarnath",role:{en:"Archaeologist, author of the report"},
    text:{en:"In a four-page note, rejects the ASI's evaluation as mechanical rather than factual and asks for the report to be released at once. He also suggests the evaluation may have been written with AI help, which the ASI has not accepted."},
    sources:[H4_1.dhNote]},
   {n:10,date:"2026-06-04",type:"reaction",person:"rajmohan",role:{en:"School Education and Archaeology Minister, TVK government"},
    text:{en:"Says the new TVK government will not compromise on Keeladi and will press the Union government to make the excavation reports public, adding that the TVK, DMK and AIADMK agree on this."},
    sources:[H4_1.wireTvk]},
   {n:11,date:"2026-06-24",type:"document",person:"h4_asi",mentions:["h4_ravikumar"],
    text:{en:"In a letter to VCK MP D. Ravikumar, ASI Director General Yadubir Singh Rawat says a five-member internal committee led by Joint Director General Nandini Bhattacharya Sahu will re-examine the report at the Keeladi site before it is published. The letter says deficiencies were pointed out to the author and not accepted."},
    sources:[H4_1.sfJun,H4_1.printJun,H4_1.etvJun]},
   {n:12,date:"2026-07-22",type:"event",
    text:{en:"Separately, the 11th phase of the Tamil Nadu Archaeology Department's own digging at Keeladi is reported to have found an industrial unit, three water management systems in one trench, gold items and ivory dice. The state has run the excavations since the fourth phase."},
    sources:[H4_1.dh11,H4_1.dhNote]},
   {n:13,date:"2026-08-23",type:"reaction",person:"h4_amarnath",role:{en:"Archaeologist, author of the report"},
    text:{en:"Says at an event in Thanjavur that he has already submitted the report and that public debate can begin only when the government releases it."},
    sources:[H4_1.dcAug]},
   {n:14,date:"2026-09-20",type:"reaction",person:"h4_shekhawat",role:{en:"Union Culture Minister, BJP"},
    text:{en:"Says the report is incomplete and cannot be published until it is scientifically validated, and that the Centre would gladly promote the findings once they pass that process. He accuses the previous DMK government of politicising the issue. As of the latest reports, the report remains unpublished."},
    sources:[H4_1.orgSep]}
  ],
  questions:[
   {status:"open",q:{en:"When will the ASI publish the Keeladi report, and in what form?"}},
   {status:"open",q:{en:"What did the ASI's on-site committee find, and will its findings be made public?"}},
   {status:"open",q:{en:"Will the Madras High Court's 2024 direction to publish the report be enforced?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-06-04",status:"pending",what:{en:"Press the Union government to make the Keeladi excavation reports public"},note:{en:"No published report as of the latest reports."}}
  ],
  documents:[
   {date:"2026-06-24",url:H4_1.sfJun.u,title:{en:"ASI letter on on-site review of the report (report by The South First)"}}
  ],
  related:[]
});

/* ---------- Story h4-2: NEET exemption ---------- */
var H4_2 = {
  c360Bill:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-govt-bring-bill-seeking-exemption-from-neet-today-says-cm-stalin/amp"},
  c360Gov:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-governor-rn-ravi-returns-govt-bill-seeking-neet-exemption-for-state-says-its-against-interest-of-rural-students/amp"},
  c360Again:{n:"Careers360",u:"https://news.careers360.com/neet-tamil-nadu-assembly-again-adopts-anti-neet-bill-bjp-stages-walks-out/amp"},
  fedApr:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/tn-anti-neet-bill-declined-says-stalin-by-centre-180056"},
  scrollApr:{n:"Scroll",u:"https://scroll.in/latest/1081017/dark-chapter-in-federalism-says-cm-stalin-as-president-withholds-assent-to-tamil-nadus-neet-bill"},
  c360Meet:{n:"Careers360",u:"https://news.careers360.com/cm-mk-stalin-led-meet-decides-intensify-legal-fight-against-neet-aiadmk-bjp-boycott-deliberations/amp"},
  bbSuit:{n:"Bar & Bench",u:"https://www.barandbench.com/news/tamil-nadu-moves-supreme-court-after-president-withholds-assent-to-anti-neet-bill"},
  tnmSuit:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tn-moves-supreme-court-after-president-withholds-assent-to-anti-neet-bill"},
  orgRef:{n:"Organiser",u:"https://organiser.org/2025/11/21/326823/politics/tamil-nadu-supreme-court-answers-14-questions-on-articles-200-and-201-verdict-impacts-challenge-on-neet-bill/"},
  airCancel:{n:"News On AIR",u:"https://newsonair.gov.in/neet-under-graduate-exam-cancelled-over-paper-leak-allegations-cbi-probe-ordered/"},
  tnmReexam:{n:"The News Minute",u:"https://www.thenewsminute.com/news/neet-ug-2026-re-examination-scheduled-for-june-21-announces-nta"},
  tnmVijay:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/vijay-renews-demand-to-scrap-neet-after-2026-exam-cancellation"},
  printVijay:{n:"ThePrint",u:"https://theprint.in/india/neet-paper-leak-cancellation-proof-of-structural-flaws-abolish-test-says-tn-cm/2930402/"},
  btPradhan:{n:"Business Today",u:"https://www.businesstoday.in/india/story/dharmendra-pradhan-resigns-says-decision-taken-to-protect-students-future-amid-neet-row-545225-2026-07-25"},
  csrNirmal:{n:"The CSR Journal",u:"https://thecsrjournal.in/tn-minister-pradhans-exit-a-student-win-but-banning-neet-is-the-true-solution/"},
  printState:{n:"ThePrint",u:"https://theprint.in/india/education/why-tamil-nadus-ruling-tvk-wants-education-back-from-concurrent-to-state-list-amid-neet-row/2996155/"},
  dtStalin:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/wont-stop-until-centre-scraps-neet-asserts-dmk-chief-stalin"},
  aniRes:{n:"ANI",u:"https://aninews.in/news/national/politics/resolution-against-neet-exam-passed-in-tamil-nadu-assembly-dmk-aiadmk-support-move20260811133516/"},
  orgRes:{n:"Organiser",u:"https://organiser.org/2026/08/12/374698/bharat/tamil-nadu-tvk-govt-passes-assembly-resolution-urging-centre-to-abolish-neet-and-withdraw-proposed-fcra-amendment/"},
  dcNov:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/vijay-govt-firm-on-abolishing-neet-2001735"},
  c360Nov:{n:"Careers360",u:"https://news.careers360.com/nilekani-led-task-force-calls-on-cm-vijay-tamil-nadu-demands-scrapping-neet-ug-pg/amp"}
};
STORIES.push({
  id:"neet-exemption-tn", added:"2026-12-07", uid:"TN-2026-024", slug:"tamil-nadu-neet-exemption-bill", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"Tamil Nadu's suit in the Supreme Court against the President's refusal of assent is pending. The TVK government has also put its case to the Union task force on exam reforms."},
  title:{en:"NEET exemption: Tamil Nadu's long fight to admit medical students on Class 12 marks"},
  summary:{en:"Tamil Nadu wants to admit students to medical courses on Class 12 marks instead of the national NEET test, saying NEET hurts rural, Tamil-medium and poorer students. The Assembly passed an exemption bill in 2021 and again in 2022, but the President withheld assent in 2025, on the Union government's advice. The DMK government then filed a suit in the Supreme Court. After the NEET-UG 2026 exam was cancelled over an alleged paper leak, the new TVK government renewed the demand, and the Assembly unanimously asked the Centre to abolish NEET in August 2026, with only the BJP opposing. The Union government has not agreed to exempt the state."},
  updates:[
   {n:1,date:"2021-09-13",type:"event",person:"stalin",
    text:{en:"The Assembly passes the DMK government's bill to admit students to undergraduate medical courses on Class 12 marks, following a study by a committee led by retired judge A.K. Rajan."},
    sources:[H4_2.c360Bill,H4_2.bbSuit]},
   {n:2,date:"2022-02-08",type:"event",mentions:["h4_ravi"],
    text:{en:"After Governor R.N. Ravi returns the bill, saying it goes against the interest of rural students, the Assembly adopts it again. The BJP walks out. The bill is then sent to the President."},
    sources:[H4_2.c360Gov,H4_2.c360Again]},
   {n:3,date:"2025-04-04",type:"event",person:"stalin",mentions:["h4_murmu"],
    text:{en:"Chief Minister Stalin tells the Assembly that the Union government has declined consent and the President has withheld assent to the bill. He calls it a dark chapter in federalism and says the fight is not over."},
    sources:[H4_2.fedApr,H4_2.scrollApr]},
   {n:4,date:"2025-04-09",type:"event",person:"stalin",
    text:{en:"A meeting of legislature parties chaired by Stalin decides to step up the legal fight against NEET. The AIADMK and the BJP stay away from the meeting."},
    sources:[H4_2.c360Meet]},
   {n:5,date:"2025-11-15",type:"court",person:"sc",mentions:["h4_wilson"],
    text:{en:"Tamil Nadu files a suit in the Supreme Court asking it to declare the withholding of assent unconstitutional and to treat the bill as having received assent, or to send it back to the President. It says assent was refused on the Union government's advice without reasons. Senior Advocate P. Wilson appears for the state."},
    sources:[H4_2.bbSuit,H4_2.tnmSuit]},
   {n:6,date:"2025-11-20",type:"court",person:"sc",
    text:{en:"In its opinion on the President's reference, a five-judge bench rules out deemed assent and fixed timelines for the President and Governors. Organiser, which is critical of the state, says this makes the main relief in Tamil Nadu's NEET suit unlikely; the state has not withdrawn the suit."},
    sources:[H4_2.orgRef]},
   {n:7,date:"2026-05-12",type:"event",
    text:{en:"The NEET-UG 2026 exam, held on 3 May, is cancelled over alleged paper leak and a CBI probe is ordered. The National Testing Agency later fixes a re-exam for 21 June."},
    sources:[H4_2.airCancel,H4_2.tnmReexam]},
   {n:8,date:"2026-05-13",type:"reaction",person:"vijay",role:{en:"Chief Minister, TVK"},
    text:{en:"Says the cancellation shows serious structural flaws in NEET and asks the Union government to scrap it and let states fill their quota seats in MBBS, BDS and AYUSH courses on Class 12 marks."},
    sources:[H4_2.tnmVijay,H4_2.printVijay]},
   {n:9,date:"2026-07-25",type:"event",person:"h4_pradhan",mentions:["nirmal"],
    text:{en:"Union Education Minister Dharmendra Pradhan resigns amid the NEET protests, saying he is putting students first and citing the CBI probe and a move to a computer-based test. TVK minister Nirmal Kumar welcomes the exit but says only abolishing NEET will solve the problem. The TVK has also asked for education to be moved back to the State List, with a special concurrent list as an interim step."},
    sources:[H4_2.btPradhan,H4_2.csrNirmal,H4_2.printState]},
   {n:10,date:"2026-07-25",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Says Pradhan's resignation is only the start and the DMK will keep opposing NEET until it is abolished."},
    sources:[H4_2.dtStalin]},
   {n:11,date:"2026-08-11",type:"event",person:"h4_arunraj",
    text:{en:"The Assembly passes a resolution moved by Health Minister K.G. Arunraj asking the Centre to abolish NEET and amend central laws so the state can admit students on Class 12 marks. The DMK, AIADMK, Congress, PMK, DMDK and Left parties support it."},
    sides:[{side:{en:"For the resolution"},text:{en:"Arunraj said NEET goes against social justice, equality and state rights. AIADMK MLA O.S. Manian said his party remains firmly against NEET."}},{side:{en:"BJP"},text:{en:"BJP MLA M. Bhojarajan argued that NEET gives students hope, suggested state-run coaching instead, and walked out without voting."}}],
    sources:[H4_2.aniRes,H4_2.orgRes]},
   {n:12,date:"2026-11-04",type:"event",person:"vijay",
    text:{en:"Meets the Union government's High-Level Task Force on Examination Reforms, chaired by Nandan Nilekani, and argues that Class 12 board marks should be the only basis for admission to professional and undergraduate courses. No decision on an exemption has been reported."},
    sources:[H4_2.dcNov,H4_2.c360Nov]}
  ],
  questions:[
   {status:"open",q:{en:"How will the Supreme Court deal with Tamil Nadu's suit after its opinion that there is no deemed assent?"}},
   {status:"open",q:{en:"Will the TVK government pass a fresh exemption bill, and would it face the same fate?"}},
   {status:"open",q:{en:"What will the Nilekani task force recommend on entrance exams?"}}
  ],
  promises:[
   {by:"vijay",announced:"2026-05-13",status:"pending",what:{en:"Get NEET abolished and medical admissions based on Class 12 marks"},note:{en:"Assembly resolution passed on 11 Aug 2026; the Union government has not agreed."}}
  ],
  documents:[
   {date:"2025-11-15",url:H4_2.bbSuit.u,title:{en:"Tamil Nadu's suit against withholding of assent (report by Bar & Bench)"}}
  ],
  related:[]
});

/* ---------- Story h4-3: The Governor and the state's bills ---------- */
var H4_3 = {
  scoSum:{n:"Supreme Court Observer",u:"https://www.scobserver.in/reports/pendency-of-bills-before-tamil-nadu-governor-judgement-summary/"},
  airJudg:{n:"News On AIR",u:"https://www.newsonair.gov.in/sc-tn-governor-r-n-ravi-acted-illegal-erroneous-on-re-adopted-bills/"},
  siasatStalin:{n:"Siasat",u:"https://www.siasat.com/stalin-hails-sc-verdict-on-guv-assent-to-bills-as-historic-3204621/amp/"},
  sfLeaders:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/leaders-hail-historic-sc-verdict-call-for-tn-governor-ravis-resignation-gets-louder"},
  tnmRef:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/news/can-governors-delay-bills-indefinitely-president-murmu-asks-supreme-court-to-clarify"},
  airOpinion:{n:"News On AIR",u:"https://newsonair.gov.in/supreme-court-rules-no-timelines-for-governors-on-bills/"},
  fedOpinion:{n:"The Federal",u:"https://thefederal.com/the-federal-focus/president-governors-cant-sit-on-bills-indefinitely-but-timelines-cant-be-fixed-sc-217025"},
  printStalin:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-cm-stalin-says-no-rest-until-amending-constitution-to-fix-timelines-for-governors/2789152"},
  onmWalk:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2026/01/20/tamil-nadu-assembly-session-national-anthem-row-governor-skips-house.html"},
  scrollWalk:{n:"Scroll",u:"https://scroll.in/latest/1090107/tamil-nadu-governor-walks-out-assembly-alleges-his-mic-was-switched-off"},
  printMeet:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-cm-vijay-calls-on-governor-arlekar/3073165/"},
  dtMinisters:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tvk-congress-ministers-urge-tn-guv-to-clear-pending-prosecution-cases-against-dmk-leaders"},
  dtMadurai:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tn-governor-arlekars-madurai-review-kicks-up-overreach-storm"},
  printAssent:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-guv-gives-assent-to-12-bills/3046794/"},
  dcVarsity:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/governor-refers-bill-on-varsities-to-president-1988657"}
};
STORIES.push({
  id:"tn-governor-bills", added:"2026-12-07", uid:"TN-2026-025", slug:"tamil-nadu-governor-bills-assent-dispute", scope:"tn", district:"statewide", status:"ongoing",
  nextStepText:{en:"The Private Universities (Amendment) Bill 2026 awaits the President's decision. No fresh dispute over bills has been reported under the TVK government."},
  title:{en:"The Governor and Tamil Nadu's bills: from a Supreme Court battle to quick assent"},
  summary:{en:"Under the DMK government, Governor R.N. Ravi held back many bills passed by the Assembly, and the state went to the Supreme Court. On 8 April 2025 the court held that his handling of 10 bills was illegal and treated them as having received assent. The President then asked the court for its opinion, and in November 2025 a five-judge bench said courts cannot fix timelines or grant deemed assent, though Governors cannot sit on bills indefinitely. Rajendra Arlekar became Governor in March 2026, and after the TVK government took office he assented to 12 of its first 13 bills within days. Some friction remains, such as over his review meeting with officials in Madurai."},
  updates:[
   {n:1,date:"2023-11-20",type:"court",person:"sc",mentions:["h4_ravi"],
    text:{en:"In the state's petition filed on 31 October 2023, the Supreme Court is told that the Governor has withheld assent to 10 bills. The Assembly had re-passed them in a special sitting, and the Governor then reserved them for the President. On 10 November the court had called the delay a matter of serious concern."},
    sources:[H4_3.scoSum]},
   {n:2,date:"2025-04-08",type:"court",person:"sc",mentions:["h4_ravi"],
    text:{en:"Justices J.B. Pardiwala and R. Mahadevan hold that the Governor's withholding of the 10 re-passed bills and reserving them for the President was illegal. Using Article 142, they treat the bills as having received assent, and set time limits for Governors and a three-month period for the President to decide reserved bills."},
    sources:[H4_3.scoSum,H4_3.airJudg]},
   {n:3,date:"2025-04-08",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Calls the verdict historic and a victory for all state governments. Several parties renew calls for the Governor to resign."},
    sources:[H4_3.siasatStalin,H4_3.sfLeaders]},
   {n:4,date:"2025-05-13",type:"document",person:"h4_murmu",
    text:{en:"Acting on the Union government's advice, the President refers 14 questions to the Supreme Court under Article 143, including whether courts can set timelines for Governors and the President when the Constitution sets none."},
    sources:[H4_3.tnmRef]},
   {n:5,date:"2025-11-20",type:"court",person:"sc",
    text:{en:"A five-judge bench says courts cannot impose timelines on Governors or the President and there is no deemed assent. It also says Governors cannot delay bills indefinitely, and courts may step in on prolonged, unexplained inaction."},
    sources:[H4_3.airOpinion,H4_3.fedOpinion]},
   {n:6,date:"2025-11-21",type:"reaction",person:"stalin",mentions:["h4_wilson"],role:{en:"Chief Minister, DMK"},
    text:{en:"Says there will be no rest until the Constitution is amended to fix timelines for Governors, and that the opinion does not affect the April 2025 judgment. DMK MP P. Wilson says the opinion is advisory and not a binding judgment."},
    sources:[H4_3.printStalin]},
   {n:7,date:"2026-01-20",type:"event",person:"h4_ravi",mentions:["stalin"],
    text:{en:"Governor Ravi leaves the Assembly without reading the customary address for the fourth year running, citing disrespect to the national anthem and saying his microphone was switched off. The DMK government calls it an insult to the House."},
    sources:[H4_3.onmWalk,H4_3.scrollWalk]},
   {n:8,date:"2026-03-12",type:"event",person:"arlekar",
    text:{en:"Rajendra Arlekar, then Governor of Kerala, is sworn in as Governor of Tamil Nadu, succeeding Ravi, ahead of the Assembly election."},
    sources:[H4_3.printMeet]},
   {n:9,date:"2026-07-02",type:"event",person:"arlekar",
    text:{en:"Chairs a review meeting with senior Madurai officials on schemes, health and policing, and says at a college event that Lok Bhavan would step in if no one restores the Vaigai river. Critics, including Madurai MP S. Venkatesan of the CPI(M), say this strays into the elected government's domain. Lok Bhavan had earlier described visits by TVK ministers seeking sanction to prosecute former DMK ministers as courtesy calls."},
    sources:[H4_3.dtMadurai,H4_3.dtMinisters]},
   {n:10,date:"2026-09-18",type:"event",person:"arlekar",mentions:["vijay"],
    text:{en:"The Governor assents to 12 of the 13 bills passed in the TVK government's first session, which ended on 8 September. He reserves the Tamil Nadu Private Universities (Amendment) Bill 2026, which relaxes land rules for private universities, for the President."},
    sources:[H4_3.printAssent,H4_3.dcVarsity]},
   {n:11,date:"2026-10-15",type:"event",person:"vijay",mentions:["arlekar"],
    text:{en:"Chief Minister Vijay calls on Governor Arlekar at Lok Bhavan. Arlekar's charge is now limited to Tamil Nadu after a new Governor was named for Kerala on 12 October."},
    sources:[H4_3.printMeet]}
  ],
  questions:[
   {status:"open",q:{en:"Will the President clear the Private Universities (Amendment) Bill 2026?"}},
   {status:"open",q:{en:"Will the Centre appoint a full-time Governor for Tamil Nadu, and will relations stay smooth?"}},
   {status:"open",q:{en:"Will Parliament take up any constitutional change to fix timelines for Governors, as the DMK demands?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-04-08",url:H4_3.scoSum.u,title:{en:"Supreme Court judgment summary (Supreme Court Observer)"}}
  ],
  related:[]
});

/* ---------- Story h4-4: Three-language policy and Samagra Shiksha funds ---------- */
var H4_4 = {
  airLetter:{n:"News On AIR",u:"https://www.newsonair.gov.in/dharmendra-pradhan-urges-tamil-nadu-cm-to-sign-mou-for-pm-shri-scheme"},
  printLs:{n:"ThePrint (PTI)",u:"https://theprint.in/india/lok-sabha-union-minister-pradhan-accuses-tn-govt-of-u-turn-on-nep-dmk-protests/2541737"},
  c360Unciv:{n:"Careers360",u:"https://news.careers360.com/pm-shri-nep-education-minister-dharmendra-pradhan-tamil-nadu-mp-uncivilised-dmk-kanimozhi-lok-sabha-parliament/amp"},
  bsStalin:{n:"Business Standard",u:"https://www.business-standard.com/politics/tn-cm-slams-pradhan-for-arrogance-tells-him-to-control-his-tongue-125031000982_1.html"},
  lcSuit:{n:"Law Chakra",u:"https://lawchakra.in/supreme-court/tamil-nadu-moves-supreme-court-nep/"},
  dhUrgent:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fsc-refuses-urgent-listing-of-tns-plea-accusing-centre-of-withholding-funds-under-samagra-shikhsa-scheme-3577381"},
  fedRte:{n:"The Federal",u:"https://thefederal.com/the-federal-focus/tamil-nadu-rte-nep-2020-209685"},
  tnmNotice:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sc-asks-centre-to-respond-to-tamil-nadus-plea-seeking-release-of-samagra-shiksha-funds"},
  dtNotice:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/samagara-shikksha-respond-to-tns-plea-for-funds-centre-told-853199"},
  c360Four:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-ssa-4-percent-funds-allocated-in-2025-26-samagra-shiksha-abhiyan-lok-sabha-education-ministry"},
  tnmTvk:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tvk-govt-rules-out-shift-from-tamil-nadus-two-language-formula"},
  wireTvk:{n:"The Wire",u:"https://m.thewire.in/article/education/union-govt-stalls-rs-3500-crore-for-two-years-but-tamil-nadu-holds-firm-on-two-language-policy"},
  dcDeny:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/tamil-nadu-centre-denies-withholding-samagra-shiksha-funds-in-full-1972514"},
  c360Jul:{n:"Careers360",u:"https://news.careers360.com/samagra-shiksha-abhiyan-ssa-pm-shri-funds-held-states-school-education-ministry-5-yrs-2025-26-ncert-tamil-nadu-kerala-west-bengal"},
  khaleej:{n:"Khaleej Times",u:"https://www.khaleejtimes.com/world/asia/india-new-education-minister-pralhad-joshi-neet-protests"},
  deatCong:{n:"Deatomize (summary of The Hindu)",u:"https://portal.deatomize.com/language-news/congress-ties-tn-fund-freeze-to-three-language-policy-row"}
};
STORIES.push({
  id:"samagra-shiksha-funds", added:"2026-12-07", uid:"TN-2026-026", slug:"samagra-shiksha-funds-three-language-policy", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"Supreme Court: Tamil Nadu's suit for release of Samagra Shiksha funds and its plea for interim release are pending. No hearing date reported."},
  title:{en:"Samagra Shiksha funds: the school money held up over PM SHRI and three languages"},
  summary:{en:"Samagra Shiksha is the main central scheme for school education, with the Union government paying 60 percent. The Centre has linked release of the money to states signing an agreement to join PM SHRI schools under the National Education Policy, which Tamil Nadu has refused, saying it would mean a three-language formula and Hindi. Tamil Nadu says over Rs 2,000 crore a year has been held back since 2024-25 and has sued in the Supreme Court. The Centre says it has not withheld funds in full and released about Rs 714 crore for the RTE part after a court case. The new TVK government has kept the two-language policy, and the main funds have not been released as of the latest reports."},
  updates:[
   {n:1,date:"2024-08-30",type:"document",person:"h4_pradhan",mentions:["stalin"],
    text:{en:"Union Education Minister Dharmendra Pradhan writes to Chief Minister Stalin urging the state to sign the PM SHRI agreement. The state had asked on 6 July 2024 to change a clause in the draft agreement; no deal was reached."},
    sources:[H4_4.airLetter,H4_4.lcSuit]},
   {n:2,date:"2025-03-10",type:"reaction",person:"h4_pradhan",role:{en:"Union Education Minister, BJP"},
    text:{en:"Tells the Lok Sabha that Tamil Nadu had agreed to sign the PM SHRI agreement and then backed out, and that the DMK is harming students' future. DMK MPs protest and the House is disrupted; he later withdraws the word uncivilised, which he had used for Tamil Nadu MPs."},
    sources:[H4_4.printLs,H4_4.c360Unciv]},
   {n:3,date:"2025-03-10",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Accuses Pradhan of arrogance and tells him to control his tongue, as the state keeps its refusal to sign the PM SHRI agreement."},
    sources:[H4_4.bsStalin]},
   {n:4,date:"2025-06-09",type:"court",person:"sc",mentions:["h4_wilson"],
    text:{en:"The Supreme Court declines to list urgently the state's suit, filed in May under Article 131, which seeks Rs 2,291.30 crore with interest and a declaration that NEP and PM SHRI do not bind the state without its agreement. The court says it can be heard after the summer break."},
    sources:[H4_4.dhUrgent,H4_4.lcSuit]},
   {n:5,date:"2025-10-02",type:"event",
    text:{en:"After the Supreme Court issued notice on the state's appeal over RTE reimbursements, the Centre agrees to release about Rs 700 crore for the RTE component of Samagra Shiksha for 2024-25 and 2025-26. Tamil Nadu restarts RTE admissions."},
    sources:[H4_4.fedRte]},
   {n:6,date:"2025-11-14",type:"court",person:"sc",
    text:{en:"The Supreme Court asks the Union government to file its written statement within eight weeks, and says the state's plea for interim release of Rs 2,151.59 crore will be listed after three weeks. The state says the money was withheld only because Hindi is not compulsory in its schools."},
    sources:[H4_4.tnmNotice,H4_4.dtNotice]},
   {n:7,date:"2025-12-03",type:"document",
    text:{en:"Figures given in the Lok Sabha show that of Rs 1,896.42 crore allocated for Tamil Nadu for 2025-26, only Rs 87.79 crore had been released by then."},
    sources:[H4_4.c360Four]},
   {n:8,date:"2026-05-19",type:"reaction",person:"rajmohan",role:{en:"School Education Minister, TVK government"},
    text:{en:"After his first review meeting, says the two-language policy of Tamil and English will continue and the TVK government will not yield to indirect pressure. He says the state will study PM SHRI's conditions before deciding, and that the funds not received for two years are a huge loss for students."},
    sources:[H4_4.tnmTvk,H4_4.wireTvk]},
   {n:9,date:"2026-07-20",type:"reaction",person:"h4_chaudhary",role:{en:"Union Minister of State for Education"},
    text:{en:"Replying to DMK MP Dayanidhi Maran, denies that Rs 3,284 crore has been withheld for not implementing NEP. He says Rs 713.99 crore was released under the RTE component, Rs 624.19 crore is approved for 2026-27, and Tamil Nadu is the only state yet to sign the PM SHRI agreement. He says releases depend on scheme norms such as utilisation certificates."},
    sources:[H4_4.dcDeny,H4_4.c360Jul]},
   {n:10,date:"2026-08-27",type:"reaction",role:{en:"Tamil Nadu Congress"},
    text:{en:"The Tamil Nadu Congress president writes to the new Union Education Minister, Pralhad Joshi, who replaced Pradhan in July, asking for unconditional release of pending funds. He says Rs 5,109 crore has been held back over three years, citing state figures; this has not been independently checked."},
    sources:[H4_4.deatCong,H4_4.khaleej]}
  ],
  questions:[
   {status:"open",q:{en:"Has the Union government filed its reply in the Supreme Court, and when will the plea for interim release be heard?"}},
   {status:"open",q:{en:"Will the TVK government sign the PM SHRI agreement on any terms, or keep refusing?"}},
   {status:"open",q:{en:"How much of the Samagra Shiksha money for 2024-25 to 2026-27 has actually reached Tamil Nadu?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-05-19",status:"pending",what:{en:"Keep the two-language policy and not yield to pressure over funds"},note:{en:"Policy unchanged as of the latest reports."}}
  ],
  documents:[
   {date:"2025-11-14",url:H4_4.tnmNotice.u,title:{en:"Supreme Court order seeking the Centre's reply (report by The News Minute)"}}
  ],
  related:[]
});

/* ---------- Story h4-5: Mekedatu dam ---------- */
var H4_5 = {
  llSc:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-rejects-tamil-nadus-plea-against-mekadatu-dam-proposal-in-karnataka-as-premature-cauvery-309789"},
  tnmSc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sc-refuses-to-entertain-tamil-nadus-plea-against-karnatakas-mekedatu-dam-project"},
  dhDpr:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fkarnataka-government-to-submit-new-dpr-on-mekedatu-to-water-commission-3802569"},
  itvMay:{n:"India TV",u:"https://www.indiatvnews.com/tamil-nadu/news-vijay-writes-to-pm-modi-over-mekedatu-dam-construction-what-is-this-dispute-between-tamil-nadu-karnataka-2026-05-26-1042539"},
  nmNov:{n:"The NewsMill",u:"https://thenewsmill.com/2026/11/tamil-nadu-submits-memorandum-to-centre-opposing-karnatakas-mekedatu-dam-project/"},
  salarRes:{n:"Salar News",u:"https://salarnews.in/national-news/details/49356"},
  etvNov:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/in-letter-to-pm-modi-on-mekedatu-dam-vijay-insists-no-approval-without-consent-of-cauvery-co-basin-states-enn26110704525"},
  snxSep:{n:"Social News XYZ (IANS)",u:"https://www.socialnews.xyz/2026/09/28/karnataka-govt-seeks-early-clearance-for-mekedatu-project/"},
  nmKar:{n:"The NewsMill",u:"https://thenewsmill.com/2026/11/karnataka-cm-seeks-centres-clearance-for-mekedatu-and-withdrawal-of-kasturirangan-report/"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/edappadi-k-palaniswami-urges-cm-vijay-to-raise-mekedatu-issue-with-congress-high-command-during-delhi-visit"},
  aniNov:{n:"ANI",u:"https://aninews.in/news/national/politics/tamil-nadu-urges-centre-not-to-grant-any-approval-for-karnataka8217s-mekedatu-dam-project20261118184508/"}
};
STORIES.push({
  id:"mekedatu-dam", added:"2026-12-07", uid:"TN-2026-027", slug:"mekedatu-dam-cauvery-dispute", scope:"tn", district:"statewide", status:"ongoing",
  nextStepText:{en:"The Central Water Commission is appraising Karnataka's detailed project report, submitted on 13 August 2026. Tamil Nadu's cases before the National Green Tribunal and the Supreme Court are pending."},
  title:{en:"Mekedatu dam: Karnataka seeks clearance, Tamil Nadu asks the Centre to say no"},
  summary:{en:"Karnataka plans a Rs 16,745 crore reservoir at Mekedatu on the Cauvery near the Tamil Nadu border, to store 67.16 TMC of water, supply drinking water to Bengaluru and generate 400 MW of power. Tamil Nadu says it would hold back water due to the state under the Cauvery tribunal award and the Supreme Court's 2018 judgment, and that no project should go ahead without the consent of all basin states. In November 2025 the Supreme Court called Tamil Nadu's challenge premature, since only permission to prepare a project report had been given. Karnataka submitted a fresh report to the Central Water Commission in August 2026. No approval for the dam has been reported, and the TVK government, the DMK and the AIADMK all oppose it."},
  updates:[
   {n:1,date:"2025-11-13",type:"court",person:"sc",
    text:{en:"A bench led by Chief Justice B.R. Gavai declines Tamil Nadu's pleas against the Central Water Commission's 2018 permission to prepare a project report, calling them premature. It says expert bodies, including the Cauvery Water Management Authority, must examine the report first, and Tamil Nadu may challenge any approval. It warns Karnataka to keep releasing water as directed."},
    sides:[{side:{en:"Tamil Nadu"},text:{en:"Said the reservoir, upstream of the Biligundlu measuring point, would harm delta farmers and water releases."}},{side:{en:"Karnataka"},text:{en:"Said the 2018 judgment does not bar the project if it delivers 177.25 TMC to Tamil Nadu and gets the required permissions."}}],
    sources:[H4_5.llSc,H4_5.tnmSc]},
   {n:2,date:"2025-11-19",type:"reaction",person:"h4_dks",role:{en:"Deputy Chief Minister of Karnataka, Congress"},
    text:{en:"Says Karnataka will prepare a new project report for the Central Water Commission, as the earlier one was rejected, and will set up a project office in Ramanagara."},
    sources:[H4_5.dhDpr]},
   {n:3,date:"2026-05-26",type:"document",person:"vijay",mentions:["modi"],
    text:{en:"Writes to Prime Minister Modi asking that the Jal Shakti Ministry and the Central Water Commission reject Karnataka's project report and that Karnataka not start any project without the consent of the other basin states. The letter follows Shivakumar's remark that work would begin once the revised report is cleared."},
    sources:[H4_5.itvMay]},
   {n:4,date:"2026-05-27",type:"court",
    text:{en:"Tamil Nadu files an application before the National Green Tribunal against the project."},
    sources:[H4_5.nmNov,H4_5.etvNov]},
   {n:5,date:"2026-06-19",type:"event",person:"vijay",mentions:["udhay","eps"],
    text:{en:"The Assembly unanimously passes a resolution moved by Chief Minister Vijay opposing any approval for the dam."},
    sides:[{side:{en:"DMK"},text:{en:"Leader of the Opposition Udhayanidhi Stalin backs it, asks that the issue be treated as a new dispute with a new tribunal, and seeks an all-party delegation to the Centre."}},{side:{en:"AIADMK"},text:{en:"Edappadi K. Palaniswami backs it and says his party will support all legal steps to stop the project."}},{side:{en:"Congress"},text:{en:"Supports the resolution in Tamil Nadu, while the Congress government in Karnataka pushes the project."}}],
    sources:[H4_5.salarRes]},
   {n:6,date:"2026-08-03",type:"court",person:"sc",
    text:{en:"Tamil Nadu files a writ petition in the Supreme Court seeking withdrawal of the Jal Shakti Ministry's December 2025 guidelines on project reports for Cauvery irrigation projects."},
    sources:[H4_5.nmNov,H4_5.etvNov]},
   {n:7,date:"2026-08-13",type:"document",person:"h4_cwc",
    text:{en:"Karnataka submits the detailed project report, with a compliance report, to the Central Water Commission, which begins appraising it."},
    sources:[H4_5.snxSep]},
   {n:8,date:"2026-09-28",type:"event",person:"h4_dks",mentions:["h4_patil"],
    text:{en:"Now Karnataka Chief Minister, Shivakumar hands Union Jal Shakti Minister C.R. Patil a letter asking for quick appraisal and clearance of the Rs 16,745 crore project, citing drinking water, irrigation and drought needs."},
    sources:[H4_5.snxSep]},
   {n:9,date:"2026-11-07",type:"document",person:"vijay",mentions:["modi"],
    text:{en:"Writes again to the Prime Minister, after reports that Karnataka's Chief Minister met Union ministries and that a central team visited the dam site. He calls any review of the report without Tamil Nadu's consent inappropriate and asks that no approval be given unless it fits the tribunal award and the Supreme Court judgment."},
    sources:[H4_5.etvNov]},
   {n:10,date:"2026-11-13",type:"reaction",person:"h4_dks",role:{en:"Chief Minister of Karnataka, Congress"},
    text:{en:"At an event in Mysuru attended by Prime Minister Modi, urges the Centre to speed up pending clearances for the drinking water project, saying the Supreme Court has already backed it."},
    sources:[H4_5.nmKar]},
   {n:11,date:"2026-11-15",type:"reaction",person:"eps",role:{en:"AIADMK general secretary"},
    text:{en:"Urges Vijay to raise Mekedatu with the Congress leadership during his Delhi visit, saying Karnataka's claims that it can build the dam without permission could harm delta farming and drinking water."},
    sources:[H4_5.dtEps]},
   {n:12,date:"2026-11-18",type:"event",person:"h4_anand",mentions:["h4_patil","aadhav"],
    text:{en:"Water Resources Minister N. Anand gives Patil a memorandum asking the Centre not to consider Karnataka's report and to tell Karnataka not to start any new Cauvery project without all basin states' consent. Minister Aadhav Arjuna says Patil assured them no decision would be taken on the report; the Union ministry has not publicly confirmed this. No approval for the dam has been reported."},
    sources:[H4_5.nmNov,H4_5.aniNov]}
  ],
  questions:[
   {status:"open",q:{en:"Will the Central Water Commission and the Cauvery Water Management Authority clear Karnataka's report?"}},
   {status:"open",q:{en:"What will the National Green Tribunal and the Supreme Court decide on Tamil Nadu's pending cases?"}},
   {status:"open",q:{en:"Will the Union government take a public position on the dam?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-11-13",url:H4_5.llSc.u,title:{en:"Supreme Court order on Tamil Nadu's Mekedatu pleas (report by LiveLaw)"}}
  ],
  related:[]
});


/* ---- batch-h5.js ---- */
/* ---- Batch h5: five national stories (NEET-UG 2026 leak, AI171 crash, Pahalgam attack, Manipur, Waqf Act) ---- */

Object.assign(PEOPLE, {
  h5_nta:{num:1300,slug:"national-testing-agency",kind:"agency",name:{en:"National Testing Agency (NTA)"},detail:{en:"Central agency that conducts NEET-UG and other national entrance exams"}},
  h5_rahul:{num:1302,slug:"rahul-gandhi",kind:"politician",name:{en:"Rahul Gandhi"},detail:{en:"Congress, Leader of the Opposition in the Lok Sabha"}},
  h5_kharge:{num:1303,slug:"mallikarjun-kharge",kind:"politician",name:{en:"Mallikarjun Kharge"},detail:{en:"Congress president, Leader of the Opposition in the Rajya Sabha"}},
  h5_neetcourt:{num:1304,slug:"special-court-rouse-avenue-neet-case",kind:"court",name:{en:"Special Fast Track Court, Rouse Avenue, Delhi"},detail:{en:"Special Judge Ajay Gupta. Trial court in the NEET-UG 2026 paper leak case"}},
  h5_aaib:{num:1305,slug:"aaib-india",kind:"agency",name:{en:"Aircraft Accident Investigation Bureau (AAIB)"},detail:{en:"Indian body that investigates air accidents"}},
  h5_mehta:{num:1306,slug:"tushar-mehta",kind:"lawyer",name:{en:"Tushar Mehta"},detail:{en:"Solicitor General of India"}},
  h5_bhushan:{num:1307,slug:"prashant-bhushan",kind:"lawyer",name:{en:"Prashant Bhushan"},detail:{en:"Advocate, Supreme Court"}},
  h5_shah:{num:1309,slug:"amit-shah",kind:"politician",name:{en:"Amit Shah"},detail:{en:"BJP, Union Home Minister"}},
  h5_niacourt:{num:1310,slug:"special-nia-court-jammu",kind:"court",name:{en:"Special NIA Court, Jammu"},detail:{en:"Special Judge Prem Sagar. Trial court in the Pahalgam attack case"}},
  h5_khemchand:{num:1311,slug:"yumnam-khemchand-singh",kind:"politician",name:{en:"Yumnam Khemchand Singh"},detail:{en:"BJP. Chief Minister of Manipur since 4 Feb 2026"}},
  h5_biren:{num:1312,slug:"n-biren-singh",kind:"politician",name:{en:"N. Biren Singh"},detail:{en:"BJP. Chief Minister of Manipur until Feb 2025"}},
  h5_rijiju:{num:1313,slug:"kiren-rijiju",kind:"politician",name:{en:"Kiren Rijiju"},detail:{en:"BJP, Union Minister of Minority Affairs and Parliamentary Affairs"}},
  h5_owaisi:{num:1314,slug:"asaduddin-owaisi",kind:"politician",name:{en:"Asaduddin Owaisi"},detail:{en:"AIMIM president, Hyderabad MP, one of the petitioners against the Waqf Amendment Act"}},
  h5_sibal:{num:1315,slug:"kapil-sibal",kind:"lawyer",name:{en:"Kapil Sibal"},detail:{en:"Senior Advocate, Supreme Court"}},
  h5_mohol:{num:1316,slug:"murlidhar-mohol",kind:"politician",name:{en:"Murlidhar Mohol"},detail:{en:"BJP, Minister of State for Civil Aviation"}},
  h5_joshi:{num:1317,slug:"pralhad-joshi",kind:"politician",name:{en:"Pralhad Joshi"},detail:{en:"BJP, Union Minister. Given charge of the Education Ministry in July 2026"}}
});

/* ===================== IN-2026-001: NEET-UG 2026 paper leak ===================== */
var h5_1 = {
  etvCharges:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/neet-ug-2026-paper-leak-case-delhi-court-orders-framing-of-charges-against-14-accused-enn26111802227"},
  printOppn:{n:"ThePrint",u:"https://theprint.in/india/rahul-leading-charge-oppn-tears-into-bjp-over-neet-ug-2026-cancellation-demands-nta-be-dissolved/2929058/"},
  wireReexam:{n:"The Wire",u:"https://m.thewire.in/article/education/neet-2026-re-examination-on-june-21-minister-pradhan-says-exam-to-be-computer-based-from-next-year"},
  outlookCancel:{n:"Outlook",u:"https://www.outlookindia.com/national/neet-ug-2026-exam-cancelled-re-exam-scheduled-for-june-21-by-nta"},
  tnmReexam:{n:"The News Minute",u:"https://www.thenewsminute.com/news/neet-ug-2026-re-examination-scheduled-for-june-21-announces-nta"},
  fpjStalin:{n:"Free Press Journal",u:"https://www.freepressjournal.in/amp/education/neet-itself-is-a-scam-mk-stalin-reacts-strongly-to-neet-ug-2026-cancellation-over-paper-leak-allegations"},
  tnmVijay:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/vijay-renews-demand-to-scrap-neet-after-2026-exam-cancellation"},
  dtVijay:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/neet-paper-leak-cancellation-proof-of-structural-flaws-says-tn-cm-vijay"},
  manoSc:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2026/05/25/neet-ug-2026-paper-leak-supreme-court-seeks-nta-reply-says-it-hasn-t-learnt-lesson.html"},
  c360Result:{n:"Careers360",u:"https://news.careers360.com/re-neet-ug-2026-result-declared-11-21-lakh-qualify-scorecard-cut-off-rank-list-neet-nta-nic-in"},
  airResult:{n:"News On AIR",u:"https://newsonair.gov.in/nta-announces-neet-ug-2026-re-exam-results/"},
  outlookCbt:{n:"Outlook (PTI)",u:"https://www.outlookindia.com/national/2027-neet-ug-plan-computer-based-test-to-be-spread-over-6-days-across-more-than-1000-centres"},
  lbSc:{n:"LawBeat",u:"https://lawbeat.in/top-stories/neet-ug-2026-govt-going-10-extra-miles-on-nta-reforms-sg-tushar-mehta-tells-supreme-court-1615379"},
  pioResign:{n:"The Pioneer",u:"https://dailypioneer.com/news/pradhan-resigns-as-education-minister"},
  c360Charge:{n:"Careers360",u:"https://news.careers360.com/neet-ug-2026-paper-leak-cbi-chargesheet-nta-security-lapses-no-frisking-cctv-gaps"},
  gsSupp:{n:"Gujarat Samachar",u:"https://english.gujaratsamachar.com/news/national/neet-ug-paper-leak-cbi-chargesheet-52218757571"},
  pioSupp:{n:"The Pioneer",u:"https://dailypioneer.com/india/cbi-files-supplementary-chargesheet-in-neet-ug-paper-leak-no-official-named"},
  lbCharges:{n:"LawBeat",u:"https://lawbeat.in/amp/news-updates/neet-ug-2026-paper-leak-delhi-court-orders-charges-against-14-including-three-nta-subject-experts-1652836"},
  repBail:{n:"Republic",u:"https://www.republicworld.com/education/neet-ug-paper-leak-case-kulkarni-seeks-regular-bail-after-framing-of-charges-court-calls-for-a-reply-from-cbi-2026-11-25-141818"},
  tribBail:{n:"The Tribune",u:"https://www.tribuneindia.com/news/delhi/neet-paper-leak-delhi-court-seeks-cbis-response-on-kulkarnis-bail-plea"}
};

STORIES.push({
  id:"neet-ug-2026-paper-leak", added:"2026-12-07", uid:"IN-2026-001", slug:"neet-ug-2026-paper-leak", scope:"national", place:{en:"New Delhi"}, status:"court", court:"district",
  nextStepText:{en:"Trial before the special court at Rouse Avenue, Delhi, with daily hearings since 25 Nov 2026. A bail plea by one accused subject expert was listed for 1 Dec 2026; the outcome is not yet reported."},
  title:{en:"NEET-UG 2026 paper leak: exam cancelled, 14 on trial, exam to go computer-based"},
  summary:{en:"The NEET-UG medical entrance exam held on 3 May 2026 for about 22.8 lakh candidates was cancelled on 12 May after its questions leaked, and the CBI took over the case. A re-exam was held on 21 June. The CBI has charged 14 people, including three subject experts engaged by the National Testing Agency, and says it found no government or NTA official involved. Education Minister Dharmendra Pradhan resigned in July after weeks of protests, and the Centre says NEET will become a computer-based test from 2027. A Delhi special court framed charges in November 2026 and the trial is under way."},
  updates:[
   {n:1,date:"2026-05-03",type:"event",person:"h5_nta",
    text:{en:"NEET-UG 2026 is held in pen-and-paper mode at 5,432 centres for about 22.79 lakh candidates. Soon after, reports emerge that a 'guess paper' circulated before the exam closely matched the real questions."},
    sources:[h5_1.printOppn,h5_1.wireReexam]},
   {n:2,date:"2026-05-12",type:"outcome",person:"h5_nta",mentions:["cbi"],
    text:{en:"The NTA cancels the exam over alleged paper-leak irregularities and says it will be held again. The CBI registers a case the same day and later searches 92 locations."},
    result:{en:"Exam cancelled; CBI probe begins."},
    sources:[h5_1.wireReexam,h5_1.etvCharges,h5_1.outlookCancel]},
   {n:3,date:"2026-05-12",type:"reaction",person:"h5_rahul",mentions:["h4_pradhan"],role:{en:"Leader of the Opposition, Congress"},
    text:{en:"Calls the leak a crime against the future of young people and blames the BJP government. Leaders of the AAP, TMC, RJD, AIMIM and Shiv Sena (UBT) also attack the Centre, and the RJD demands that the NTA be dismantled. Education Minister Dharmendra Pradhan does not take media questions that day."},
    sources:[h5_1.printOppn]},
   {n:4,date:"2026-05-12",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Says on X that NEET itself is a scam and must be abolished, and asks for MBBS admissions based on Class 12 marks. He also opposes a re-exam, saying it will cause more delay and confusion."},
    sources:[h5_1.fpjStalin]},
   {n:5,date:"2026-05-13",type:"reaction",person:"vijay",role:{en:"Chief Minister of Tamil Nadu, TVK"},
    text:{en:"Says the cancellation shows serious structural flaws in NEET. Urges the Centre to scrap it and let states fill MBBS, BDS and AYUSH seats in the state quota using Class 12 marks, saying the exam hurts rural, government-school and Tamil-medium students."},
    sources:[h5_1.tnmVijay,h5_1.dtVijay]},
   {n:6,date:"2026-05-15",type:"event",person:"h4_pradhan",mentions:["h5_nta"],
    text:{en:"The NTA fixes the re-exam for 21 June 2026 and waives the fee. Pradhan says NEET will move to a computer-based test from next year, calling OMR sheets the root cause of the leak."},
    sources:[h5_1.wireReexam,h5_1.tnmReexam]},
   {n:7,date:"2026-05-25",type:"court",person:"sc",mentions:["h5_nta"],
    text:{en:"Hearing petitions by doctors' bodies including FAIMA and the United Doctors Front, a bench of Justices P.S. Narasimha and Alok Aradhe issues notice to the NTA and says it is sad the agency has not learnt its lesson. It asks K. Radhakrishnan, who headed the 2024 reform committee, to file an affidavit on what has been done."},
    sources:[h5_1.manoSc]},
   {n:8,date:"2026-06-21",type:"event",person:"h5_nta",
    text:{en:"The re-exam is held. In the results declared in July, about 11.21 lakh candidates qualify."},
    sources:[h5_1.c360Result,h5_1.airResult]},
   {n:9,date:"2026-07-08",type:"event",mentions:["h5_nta"],
    text:{en:"PTI reports, citing sources, that NEET-UG 2027 will be a computer-based test held over at least six days at more than 1,000 centres. The detailed plan is still being finalised."},
    sources:[h5_1.outlookCbt]},
   {n:10,date:"2026-07-24",type:"court",person:"sc",mentions:["h5_mehta"],
    text:{en:"Solicitor General Tushar Mehta tells the court the government is going 'ten extra miles' on reforms and may go beyond the Radhakrishnan committee's advice. The bench criticises 'ad hocism', asks for a concrete computer-based testing plan with cyber-security safeguards, and says it will monitor the reforms."},
    sources:[h5_1.lbSc]},
   {n:11,date:"2026-07-25",type:"event",person:"h4_pradhan",mentions:["h5_joshi","modi"],
    text:{en:"Pradhan resigns as Education Minister after weeks of student protests in Delhi, saying he had taken responsibility for the leak from the start. Pralhad Joshi is given charge of the ministry on the Prime Minister's advice."},
    sources:[h5_1.pioResign]},
   {n:12,date:"2026-07-28",type:"document",person:"cbi",
    text:{en:"The CBI files its chargesheet against 13 accused, including three subject experts engaged by the NTA. It says weak security let the experts reach full sets of confidential questions: no frisking, no dedicated CCTV control room, and footage kept for only 20 to 25 days."},
    sources:[h5_1.c360Charge,h5_1.gsSupp]},
   {n:13,date:"2026-10-14",type:"document",person:"cbi",
    text:{en:"The CBI files a supplementary chargesheet naming a 14th accused, a man from Nanded arrested on 2 September. Officials say no government or NTA official has been named, as the probe found no such involvement."},
    sources:[h5_1.pioSupp,h5_1.gsSupp]},
   {n:14,date:"2026-11-18",type:"court",person:"h5_neetcourt",
    text:{en:"Special Judge Ajay Gupta orders charges to be framed against all 14 accused under the Bharatiya Nyaya Sanhita, the Prevention of Corruption Act, the Public Examinations (Prevention of Unfair Means) Act and the Copyright Act. Daily hearings are set from 25 November."},
    result:{en:"Case goes to trial."},
    sources:[h5_1.etvCharges,h5_1.lbCharges]},
   {n:15,date:"2026-11-25",type:"court",person:"h5_neetcourt",mentions:["cbi"],
    text:{en:"One of the accused subject experts seeks regular bail after charges are framed, and the court asks the CBI to reply. The CBI relies on 360 witnesses, 422 documents and 43 material objects. The bail plea is listed for 1 December."},
    sources:[h5_1.repBail,h5_1.tribBail]}
  ],
  questions:[
   {status:"open",q:{en:"Will the trial establish how the experts were able to take questions out, and will anyone at the NTA be held responsible for the security lapses?"}},
   {status:"open",q:{en:"Will NEET-UG 2027 actually be held as a computer-based test, and with what safeguards?"}},
   {status:"open",q:{en:"What will the Supreme Court do with the Centre's NTA reform plan?"}}
  ],
  promises:[
   {by:"h4_pradhan",announced:"2026-05-15",status:"pending",what:{en:"NEET will move to computer-based testing from next year"},note:{en:"Reports in July 2026 describe a plan for a six-day computer-based exam in 2027. Pradhan has since resigned; the exam has not yet been held."}}
  ],
  documents:[],
  related:[]
});

/* ===================== IN-2026-002: Air India Flight 171 crash ===================== */
var h5_2 = {
  bsComp:{n:"Business Standard",u:"https://www.business-standard.com/finance/personal-finance/air-india-crash-what-families-of-victims-can-expect-in-compensation-125061300303_1.html"},
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/Air_India_Flight_171"},
  wireYear:{n:"The Wire",u:"https://m.thewire.in/article_pdf/government/a-year-after-crash-killed-260-we-still-dont-know-why-the-engines-stopped"},
  dhPrelim:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/aaib-publishes-preliminary-report-on-air-india-plane-crash-3626806"},
  dhNaidu:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/dont-jump-to-conclusions-civil-aviation-minister-on-ai171-crash-probe-report-3627217"},
  llSc:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-air-india-plane-crash-pil-for-independent-court-monitored-probe-304669"},
  dhSc:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/irresponsible-builds-media-narrative-sc-miffed-over-selective-release-of-ai-plane-crash-report-3738834"},
  tribFather:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/no-one-is-blaming-your-son-sc-tells-father-of-crashed-ai-jet-pilot"},
  wireWaiver:{n:"The Wire",u:"https://m.thewire.in/article/government/air-india-asks-ahmedabad-crash-victims-families-to-wave-right-to-legal-action-to-claim-compensation/amp"},
  airAnniv:{n:"News On AIR",u:"https://newsonair.gov.in/aaib-says-final-report-on-ai-171-crash-will-be-released-upon-completion-of-all-investigative-activities/"},
  orgDraft:{n:"Organiser",u:"https://organiser.org/2026/07/15/369908/bharat/air-india-ai-171-crash-probe-enters-final-phase-draft-investigation-report-likely-by-october-aaib-tells-supreme-court/"},
  ngParl:{n:"NewsGram",u:"https://www.newsgram.com/accidents/2026/07/30/ai-171-flight-crash-fuel-control-switch-no-fault-parliament-update"},
  ngNov:{n:"NewsGram",u:"https://www.newsgram.com/accidents/2026/11/18/air-india-ai-171-crash-final-report-delay-petition-sc"},
  dhNov:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/ahmedabad-air-india-crash-probe-at-fag-end-centre-tells-supreme-court-seeks-3-weeks-to-wrap-up-4222960"},
  printNov:{n:"ThePrint",u:"https://theprint.in/india/probe-into-ahmedabad-air-india-crash-in-final-stages-centre-tells-sc/3102345/"},
  itvNov:{n:"India TV",u:"https://www.indiatvnews.com/news/india/air-india-crash-probe-in-final-stages-aaib-cites-statutory-prohibition-on-sharing-cockpit-recordings-2026-11-18-1059773"}
};

STORIES.push({
  id:"air-india-171-crash", added:"2026-12-07", uid:"IN-2026-002", slug:"air-india-flight-171-crash-ahmedabad", scope:"national", state:"gujarat", place:{en:"Ahmedabad, Gujarat"}, status:"court", court:"sc",
  nextStepText:{en:"On 18 Nov 2026 the Centre told the Supreme Court the AAIB final report needs two to three more weeks. The court said it would take the case up again after about two weeks; no date has been confirmed."},
  title:{en:"Air India Flight 171 crash: 18 months on, the final report is still awaited"},
  summary:{en:"On 12 June 2025, Air India Flight 171, a Boeing 787-8 bound for London Gatwick, crashed seconds after take-off from Ahmedabad, killing 260 people; one passenger survived. The AAIB's preliminary report found that both engine fuel control switches moved to 'cutoff' just after lift-off, but did not say why. The final report, first expected by October 2026, has not yet been published. The Supreme Court is hearing petitions for an independent probe, including one by the 91-year-old father of the captain. The Tata group has paid ₹1 crore to nearly all families, while some families object to a waiver attached to the final compensation offer."},
  updates:[
   {n:1,date:"2025-06-12",type:"event",
    text:{en:"Air India Flight 171 crashes onto a medical college hostel area shortly after take-off from Ahmedabad. 241 of the 242 people on board and 19 people on the ground die. The Tata group announces ₹1 crore for the family of each person killed."},
    sources:[h5_2.bsComp,h5_2.wireYear,h5_2.wiki]},
   {n:2,date:"2025-07-12",type:"document",person:"h5_aaib",
    text:{en:"The AAIB releases its 15-page preliminary report. It says both fuel control switches moved from 'run' to 'cutoff' about three seconds after lift-off, cutting fuel to both engines. It does not explain why they moved, and does not say which pilot spoke in the cockpit recording. Civil Aviation Minister K. Ram Mohan Naidu asks people not to jump to conclusions before the final report."},
    sources:[h5_2.dhPrelim,h5_2.ngNov,h5_2.dhNaidu]},
   {n:3,date:"2025-09-22",type:"court",person:"sc",mentions:["h5_bhushan"],
    text:{en:"Hearing a petition by the aviation safety group Safety Matters Foundation, argued by Prashant Bhushan, Justices Surya Kant and N. Kotiswar Singh call the selective release of the preliminary findings 'unfortunate' and the media reporting on pilot error irresponsible. The court issues notice to the Centre on the plea for an independent expert probe."},
    sources:[h5_2.llSc,h5_2.dhSc]},
   {n:4,date:"2025-11-07",type:"court",person:"sc",
    text:{en:"Hearing a petition by the captain's 91-year-old father, who seeks an independent probe, Justices Surya Kant and Joymalya Bagchi tell him nobody is blaming his son and that the preliminary report makes no suggestion of pilot fault. Notice goes to the Centre, the DGCA and the AAIB."},
    sources:[h5_2.tribFather]},
   {n:5,date:"2026-06-10",type:"event",
    text:{en:"The Wire reports that Air India's final settlement offer asks families to sign a document waiving all present and future claims against the airline, Boeing, engine makers, the Union government and others. A family member writes to the Tata chairman asking for the waiver to be dropped. Air India says there is no deadline or pressure, the wording is standard, and it has paid ₹1 crore to nearly all families."},
    sources:[h5_2.wireWaiver]},
   {n:6,date:"2026-06-12",type:"document",person:"h5_aaib",
    text:{en:"On the first anniversary, the AAIB says the final report will be released only after all investigative work and an international review are complete. It says the aim is safety, not blame, and asks the public to avoid speculation."},
    sources:[h5_2.airAnniv]},
   {n:7,date:"2026-07-15",type:"court",person:"h5_aaib",mentions:["sc"],
    text:{en:"In an affidavit in the Supreme Court, the AAIB says a draft final report is expected by October 2026. It says cockpit voice recordings cannot be shared or made public under the 2025 accident investigation rules."},
    sources:[h5_2.orgDraft]},
   {n:8,date:"2026-07-29",type:"reaction",person:"h5_mohol",role:{en:"Minister of State for Civil Aviation"},
    text:{en:"Tells the Rajya Sabha that Boeing's tests in Seattle, ordered by the DGCA, found no abnormality in the fuel control switch's structure or locking mechanism. Says the wider thrust control module examination is still going on and denies that the report is delayed."},
    sources:[h5_2.ngParl]},
   {n:9,date:"2026-11-18",type:"court",person:"sc",mentions:["h5_mehta","h5_bhushan"],
    text:{en:"With the October target missed, the Centre tells the court the probe is at its 'fag end' and asks for two to three more weeks. Solicitor General Tushar Mehta denies any deliberate delay, saying parts had to be examined by manufacturers. Bhushan objects that three of the five investigators are from the DGCA."},
    sides:[{person:"h5_mehta",side:{en:"For the Centre"},text:{en:"The delay is due to component tests abroad and international rules; the report is nearly ready."}},{person:"h5_bhushan",side:{en:"For the petitioners"},text:{en:"The repeated delays and the make-up of the investigation team raise doubts about its independence."}}],
    result:{en:"Matter to be heard again after about two weeks."},
    sources:[h5_2.ngNov,h5_2.dhNov,h5_2.printNov,h5_2.itvNov]}
  ],
  questions:[
   {status:"open",q:{en:"When will the AAIB publish its final report, and will it explain why the fuel switches moved?"}},
   {status:"open",q:{en:"Will the Supreme Court order an independent probe?"}},
   {status:"open",q:{en:"Will Air India drop the legal waiver from its final compensation offer to families?"}}
  ],
  promises:[
   {by:"h5_aaib",announced:"2026-07-15",status:"missed",what:{en:"Draft final report expected by October 2026"},note:{en:"On 18 Nov 2026 the Centre asked the Supreme Court for two to three more weeks."}}
  ],
  documents:[],
  related:[]
});

/* ===================== IN-2026-003: Pahalgam terror attack ===================== */
var h5_3 = {
  n24:{n:"News24",u:"https://news24online.com/india/pahalgam-attack-anniversary-one-year-after-what-investigation-has-eevealed-so-far/812935/"},
  outlook19:{n:"Outlook",u:"https://www.outlookindia.com/national/from-pahalgam-to-operation-sindoor-19-days-that-brought-india-pakistan-to-the-edge"},
  tribAll:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/pahalgam-attack-govt-admits-to-lapses-gets-oppn-backing-on-action-at-all-party-meeting"},
  dhKharge:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fpahalgam-terror-attack-raised-pms-absence-at-all-party-meet-expressed-support-for-whatever-action-govt-takes-kharge-3509431"},
  airArrest:{n:"News On AIR",u:"https://www.newsonair.gov.in/nia-arrests-2-for-harbouring-pakistani-lashkar-terrorists-in-pahalgam-attack-case"},
  tnmMahadev:{n:"The News Minute",u:"https://www.thenewsminute.com/news/terrorists-behind-pahalgam-attack-killed-in-operation-mahadev-amit-shah"},
  wireShah:{n:"The Wire",u:"https://thewire.in/government/amid-allegations-of-inaction-in-pahalgam-probe-shah-announces-killing-of-attackers-in-parliament"},
  printCs:{n:"ThePrint",u:"https://theprint.in/india/pahalgam-attack-case-nia-files-chargesheet-against-6-people-let/2806305/"},
  dhCs:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/jammu-and-kashmir/pahalgam-terror-attack-nia-files-chargesheet-against-7-accused-including-pakistan-let-handler-3831782"},
  airCs:{n:"News On AIR",u:"https://www.newsonair.gov.in/nia-files-chargesheet-in-pahalgam-terror-attack-case"},
  orgCharges:{n:"Organiser",u:"https://organiser.org/2026/05/05/352003/bharat/pahalgam-terror-attack-nia-court-frames-charges-against-pakistani-let-handler-sajid-jatt-local-accomplices/"},
  opSaeed:{n:"The Open Press",u:"https://theopenpress.in/article/nia-hafiz-saeed-supplementary-chargesheet-pahalgam-terror-attack"},
  nkSaeed:{n:"News Karnataka",u:"https://newskarnataka.com/india/nia-names-hafiz-saeed-in-pahalgam-attack-chargesheet/06072026/"},
  itvNbw:{n:"India TV",u:"https://www.indiatvnews.com/news/india/hafiz-saeed-to-face-trial-in-absentia-in-pahalgam-terror-attack-case-as-nia-court-issues-non-bailable-warrant-in-jammu-and-kashmir-2026-07-14-1048169"},
  lbNbw:{n:"LawBeat",u:"https://lawbeat.in/news-updates/pahalgam-attack-case-nia-court-issues-non-bailable-warrant-against-lashkar-e-taiba-chief-hafiz-saeed-1612710"},
  khNbw:{n:"Kashmir Horizon",u:"https://thekashmirhorizon.com/2026/07/14/pahalgam-terror-attack-case-jammu-nia-court-issues-non-bailable-warrant-against-hafiz-saeed/"}
};

STORIES.push({
  id:"pahalgam-terror-attack", added:"2026-12-07", uid:"IN-2026-003", slug:"pahalgam-terror-attack-nia-case", scope:"national", state:"jammu-kashmir", place:{en:"Pahalgam, Jammu and Kashmir"}, status:"court", court:"district",
  nextStepText:{en:"The case is before the Special NIA Court in Jammu. The court has issued a warrant against Lashkar-e-Taiba chief Hafiz Saeed and a trial in his absence is expected. No next date has been reported."},
  title:{en:"Pahalgam terror attack: NIA chargesheets name LeT, TRF and Hafiz Saeed"},
  summary:{en:"On 22 April 2025, gunmen killed 26 people at the Baisaran meadow near Pahalgam. India put the Indus Waters Treaty on hold and launched Operation Sindoor against targets in Pakistan and Pakistan-occupied Kashmir on 7 May 2025. The three attackers were killed by security forces in Operation Mahadev in July 2025, and two local men were arrested for sheltering them. The NIA's 1,597-page chargesheet blames the Lashkar-e-Taiba and its proxy, The Resistance Front, and a supplementary chargesheet in July 2026 named LeT chief Hafiz Saeed. The case is before a special court in Jammu."},
  updates:[
   {n:1,date:"2025-04-22",type:"event",
    text:{en:"Gunmen open fire on tourists at Baisaran meadow near Pahalgam, killing 26 people."},
    sources:[h5_3.n24,h5_3.outlook19]},
   {n:2,date:"2025-04-23",type:"event",
    text:{en:"The Cabinet Committee on Security decides to hold the Indus Waters Treaty in abeyance until Pakistan ends support for cross-border terrorism."},
    sources:[h5_3.outlook19]},
   {n:3,date:"2025-04-24",type:"reaction",person:"h5_kharge",mentions:["modi"],role:{en:"Congress president"},
    text:{en:"At an all-party meeting, the government briefs leaders and reportedly accepts that there were security lapses. Opposition parties back any action the government takes. Kharge says he raised the Prime Minister's absence from the meeting."},
    sources:[h5_3.tribAll,h5_3.dhKharge]},
   {n:4,date:"2025-05-07",type:"event",
    text:{en:"India launches Operation Sindoor on the night of 7 to 8 May, with strikes on sites in Pakistan and Pakistan-occupied Kashmir. After days of conflict, both sides agree to stop firing from 5 pm on 10 May."},
    sources:[h5_3.outlook19,h5_3.n24]},
   {n:5,date:"2025-06-22",type:"event",person:"h3_nia",
    text:{en:"The NIA arrests two local men from Pahalgam under the UAPA, accusing them of knowingly sheltering the three gunmen in a seasonal hut before the attack. The agency says they identified the attackers as Pakistani nationals linked to the Lashkar-e-Taiba."},
    sources:[h5_3.airArrest]},
   {n:6,date:"2025-07-29",type:"reaction",person:"h5_shah",role:{en:"Union Home Minister"},
    text:{en:"Tells the Lok Sabha, during the Operation Sindoor debate, that the three terrorists behind the attack have been killed in Operation Mahadev near Srinagar. Opposition members had questioned the progress of the probe."},
    sources:[h5_3.tnmMahadev,h5_3.wireShah]},
   {n:7,date:"2025-12-15",type:"document",person:"h3_nia",mentions:["h5_niacourt"],
    text:{en:"The NIA files a 1,597-page chargesheet in the special court in Jammu. It names the Lashkar-e-Taiba and The Resistance Front, Pakistan-based handler Sajid Jatt, the three dead attackers and the two arrested local men, and invokes the charge of waging war against India."},
    sources:[h5_3.printCs,h5_3.dhCs,h5_3.airCs]},
   {n:8,date:"2026-07-06",type:"document",person:"h3_nia",
    text:{en:"The NIA files a supplementary chargesheet naming Hafiz Saeed, individually and as head of the LeT and TRF, under the Bharatiya Nyaya Sanhita and the UAPA, with added digital and forensic evidence."},
    sources:[h5_3.opSaeed,h5_3.nkSaeed]},
   {n:9,date:"2026-07-08",type:"court",person:"h5_niacourt",
    text:{en:"Special Judge Prem Sagar issues an open-dated non-bailable warrant against Hafiz Saeed. Since he is in Pakistan, a trial in his absence is likely. Earlier, as reported in May 2026, the court had framed charges against the handler, who is being tried in absentia, and against the two local men for harbouring."},
    sources:[h5_3.itvNbw,h5_3.lbNbw,h5_3.khNbw,h5_3.orgCharges]}
  ],
  questions:[
   {status:"open",q:{en:"When will the trial of the two arrested local men begin hearing witnesses?"}},
   {status:"open",q:{en:"Can the accused in Pakistan, including Hafiz Saeed and Sajid Jatt, ever be brought before the court?"}},
   {status:"open",q:{en:"What security changes were made after the lapses the government reportedly accepted?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});

/* ===================== IN-2026-004: Manipur violence ===================== */
var h5_4 = {
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/2023%E2%80%932026_Manipur_conflict"},
  bsOath:{n:"Business Standard",u:"https://www.business-standard.com/india-news/bjp-s-y-khemchand-singh-takes-oath-as-manipur-cm-two-deputy-cms-126020401427_1.html"},
  airRevoke:{n:"News On AIR",u:"https://www.newsonair.gov.in/presidents-rule-revoked-in-manipur/"},
  dh175:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fmanipur%2F175-killed-1108-injured-in-four-months-of-manipur-violence-police-2686963"},
  orgSc:{n:"Organiser",u:"https://organiser.org/2023/08/07/188357/bharat/manipur/manipur-violence-sc-appoints-officer-to-oversee-cbi-probe-three-former-female-judges-to-look-at-remedial-measures/"},
  bbSc:{n:"Bar & Bench",u:"https://barandbench.com/amp/story/news/litigation/manipur-violence-supreme-court-constitutes-all-women-judicial-committee-probe-cbi-sits"},
  dhTransfer:{n:"Deccan Herald",u:"https://deccanherald.com/india/manipur/sc-transfers-cbi-cases-related-to-manipur-violence-to-assam-asks-gauhati-hc-cji-to-nominate-trial-judges-2660541"},
  manoTransfer:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2023/08/25/manipur-violence-supreme-court-orders-transfer-cbi-cases-assam.html"},
  bsBiren:{n:"Business Standard",u:"https://www.business-standard.com/bs-decoded/manipur-crisis-biren-singh-resigns-political-turmoil-125021000565_1.html"},
  airPr:{n:"News On AIR",u:"https://www.newsonair.gov.in/presidents-rule-imposed-in-manipur/"},
  wirePr:{n:"The Wire",u:"https://thewire.in/government/manipur-comes-under-presidents-rule"},
  tnmModi:{n:"The News Minute",u:"https://www.thenewsminute.com/news/pm-modi-visits-manipur-over-two-years-after-deadly-ethnic-violence"},
  hpIdp:{n:"Hindustan Pioneer",u:"https://hindustanpioneer.com/news/manipur-cm-says-36000-idps-resettled-24000-still-in-relief-camps/"},
  btIdp:{n:"Borok Times",u:"https://boroktimes.com/manipur-36000-out-of-60000-displaced-persons-resettled-says-cm/"},
  dsNov:{n:"The Daily Star (Reuters)",u:"https://www.thedailystar.net/news/world/news/five-killed-indias-manipur-4313171"},
  erUkhrul:{n:"Eurasia Review (SATP)",u:"https://www.eurasiareview.com/01122026-manipur-ukhrul-on-the-edge-analysis/"}
};

STORIES.push({
  id:"manipur-violence", added:"2026-12-07", uid:"IN-2026-004", slug:"manipur-violence-relief-camps-return", scope:"national", state:"manipur", place:{en:"Imphal, Manipur"}, status:"ongoing",
  nextStepText:{en:"About 24,000 people were still in relief camps in September 2026. Watch for progress on resettlement and on the CBI cases being tried in Assam, and for steps after fresh killings in Ukhrul in November 2026."},
  title:{en:"Manipur violence: three and a half years on, 24,000 still in relief camps"},
  summary:{en:"Ethnic violence broke out in Manipur on 3 May 2023. At least 260 people have been killed and about 60,000 displaced, according to official figures. The Supreme Court set up a committee of former judges to oversee relief and moved the CBI cases to Assam for trial. Chief Minister N. Biren Singh resigned in February 2025 and the state was under President's Rule for about a year, until a new government under Yumnam Khemchand Singh took office on 4 February 2026. In September 2026 the government said about 36,000 displaced people had returned home and about 24,000 were still in camps, while fresh violence has been reported in some districts."},
  notice:{en:"This is a sensitive story about a conflict between communities. We report only official figures, court orders, government actions and public statements, and we do not assign blame to any community. Everyone accused is presumed innocent until a court decides."},
  updates:[
   {n:1,date:"2023-05-03",type:"event",
    text:{en:"Violence breaks out after a rally in the state, in a dispute linked to a demand for Scheduled Tribe status. By September 2023, police count 175 deaths and 1,108 people injured."},
    sources:[h5_4.dh175,h5_4.bsOath,h5_4.wiki]},
   {n:2,date:"2023-08-07",type:"court",person:"sc",
    text:{en:"The Supreme Court sets up a committee of three former High Court judges, headed by Justice Gita Mittal, to look into relief, rehabilitation and compensation, and appoints a former police chief to oversee the CBI and police investigations."},
    sources:[h5_4.orgSc,h5_4.bbSc]},
   {n:3,date:"2023-08-25",type:"court",person:"sc",mentions:["cbi"],
    text:{en:"A bench led by Chief Justice D.Y. Chandrachud transfers the trials of all Manipur violence cases being investigated by the CBI to Assam, and asks the Chief Justice of the Gauhati High Court to designate courts to hear them."},
    sources:[h5_4.dhTransfer,h5_4.manoTransfer]},
   {n:4,date:"2025-02-09",type:"event",person:"h5_biren",
    text:{en:"Chief Minister N. Biren Singh resigns."},
    sources:[h5_4.bsBiren]},
   {n:5,date:"2025-02-13",type:"event",
    text:{en:"President's Rule is imposed in Manipur under Article 356 on the Governor's report, and the Assembly is kept in suspended animation."},
    sources:[h5_4.airPr,h5_4.wirePr]},
   {n:6,date:"2025-09-13",type:"event",person:"modi",
    text:{en:"Prime Minister Modi makes his first visit to the state since the violence began. He meets displaced people in Churachandpur and Imphal, appeals for peace, and the government lists over 7,000 houses approved for displaced people and a special package."},
    sources:[h5_4.tnmModi]},
   {n:7,date:"2025-09-13",type:"reaction",person:"h5_kharge",role:{en:"Congress president"},
    text:{en:"Calls the short visit tokenism, says the Prime Minister should have visited earlier, and says violence continued even under President's Rule."},
    sources:[h5_4.tnmModi]},
   {n:8,date:"2026-02-04",type:"event",person:"h5_khemchand",
    text:{en:"President's Rule is revoked and Yumnam Khemchand Singh of the BJP is sworn in as Chief Minister, with Nemcha Kipgen of the BJP and L. Dikho of the Naga People's Front as Deputy Chief Ministers. Reports at the time put the death toll at at least 260."},
    sources:[h5_4.airRevoke,h5_4.bsOath]},
   {n:9,date:"2026-09-03",type:"document",person:"h5_khemchand",
    text:{en:"Replying to a debate in the Assembly, the Chief Minister says about 36,000 of some 60,000 displaced people have returned home and about 24,000 remain in relief camps. He says about 59,000 receive monthly financial help, and the state is working on livelihood support and trauma care."},
    result:{en:"About 24,000 people still in relief camps."},
    sources:[h5_4.hpIdp,h5_4.btIdp]},
   {n:10,date:"2026-11-14",type:"event",person:"h5_khemchand",
    text:{en:"After four civilians are killed in an ambush on NH-202 in Ukhrul district on 13 November, the Chief Minister holds a security review and orders combing operations. Who carried out the attack has not been confirmed. Earlier, police reported five men killed in two separate incidents in Noney and Kangpokpi districts around 1 November."},
    sources:[h5_4.erUkhrul,h5_4.dsNov]}
  ],
  questions:[
   {status:"open",q:{en:"When will the remaining 24,000 people in relief camps be able to return home safely?"}},
   {status:"open",q:{en:"How far have the CBI cases moved to courts in Assam progressed, and how many have reached a verdict?"}},
   {status:"open",q:{en:"What will be done to stop the fresh violence reported in Ukhrul, Noney and Kangpokpi districts?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});

/* ===================== IN-2026-005: Waqf Amendment Act 2025 ===================== */
var h5_5 = {
  printPass:{n:"ThePrint (PTI)",u:"https://theprint.in/india/parliament-passes-waqf-amendment-bill-2025-after-rs-nod/2577503"},
  scrollRs:{n:"Scroll",u:"https://scroll.in/latest/1080986/rajya-sabha-passes-waqf-amendment-bill-with-128-votes-in-favour-95-against"},
  printAssent:{n:"ThePrint",u:"https://theprint.in/india/waqf-bill-gets-presidents-assent/2579798"},
  airAssent:{n:"News On AIR",u:"https://www.newsonair.gov.in/president-droupadi-murmu-gives-assent-to-waqf-amendment-act-2025/"},
  verdForce:{n:"Verdictum",u:"https://www.verdictum.in/amp/news/central-government-issued-a-notification-that-waqf-amendment-act-2025-has-come-into-force-today-1573649"},
  printForce:{n:"ThePrint",u:"https://theprint.in/india/waqf-amendment-act-comes-into-force/2582731"},
  tribApr17:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/sc-gives-govt-week-to-reply-after-it-vows-not-to-denotify-waqf-assets"},
  airApr17:{n:"News On AIR",u:"https://www.newsonair.gov.in/no-fresh-waqf-appointments-under-amended-act-till-may-5-sc"},
  scoMay22:{n:"Supreme Court Observer",u:"https://www.scobserver.in/reports/constitutionality-of-waqf-amendment-act-day-5-provisions-not-glaringly-unconstitutional-interim-stay-unnecessary-says-union/"},
  leafletMay:{n:"The Leaflet",u:"https://theleaflet.in/supreme-court/challenge-to-the-waqf-amendment-as-sc-reserves-interim-order-a-look-back-on-three-days-of-arguments"},
  bbMay22:{n:"Bar & Bench",u:"https://www.barandbench.com/news/waqf-amendment-act-supreme-court-reserves-verdict-on-plea-for-stay"},
  tnmSep15:{n:"The News Minute",u:"https://www.thenewsminute.com/news/sc-refuses-to-suspend-entire-waqf-act-stays-contentious-provisions"},
  sccSep15:{n:"SCC Online",u:"https://www.scconline.com/blog/post/2025/09/15/supreme-court-landmark-verdict-waqf-amendment-act-2025/"},
  printReact:{n:"ThePrint (PTI)",u:"https://theprint.in/india/sc-order-on-waqf-muslim-bodies-welcome-putting-on-hold-certain-provisions-but-disappointed-with-refusal-to-stay-entire-law/2744080"},
  scrollReact:{n:"Scroll",u:"https://scroll.in/latest/1086619/win-for-constitutional-values-opposition-on-sc-staying-provisions-of-waqf-act"},
  bbUmeed:{n:"Bar & Bench",u:"https://www.barandbench.com/news/go-to-tribunal-supreme-court-declines-to-extend-time-for-waqf-registration-refuses-to-examine-umeed-portal-issues"},
  airUmeed:{n:"News On AIR",u:"https://www.newsonair.gov.in/sc-refuses-pleas-to-extend-6-month-deadline-for-waqf-properties-registration"},
  bbOct:{n:"Bar & Bench",u:"https://www.barandbench.com/news/supreme-court-to-hear-waqf-amendment-case-on-november-4-after-petitioners-flag-change-in-status-of-properties"},
  weekNov:{n:"The Week (PTI)",u:"https://www.theweek.in/wire-updates/national/2026/11/03/sc-posts-pleas-challenging-validity-of-waqf-amendment-act-2025-to-january-21-next-year.html"},
  millatNov:{n:"Millat Times",u:"https://millattimes.com/supreme-court-postpones-hearing-on-waqf-amendment-act-petitions-to-jan-21-2027/"},
  ltNov:{n:"Law Trend",u:"https://lawtrend.in/supreme-court-fixes-january-21-hearing-on-waqf-amendment-act-challenges-directs-completion-of-pleadings-by-december-31/"}
};

STORIES.push({
  id:"waqf-amendment-act-2025", added:"2026-12-07", uid:"IN-2026-005", slug:"waqf-amendment-act-2025-supreme-court", scope:"national", place:{en:"New Delhi"}, status:"court", court:"sc",
  nextStepText:{en:"Supreme Court: all parties must finish their pleadings by 31 Dec 2026. Final hearing on the validity of the Act is listed for 21 Jan 2027. No final verdict yet; the September 2025 interim order stays in force."},
  title:{en:"Waqf Amendment Act 2025: interim stay on some provisions, final verdict still pending"},
  summary:{en:"Parliament passed the Waqf (Amendment) Act in April 2025, changing how waqf properties (Muslim religious and charitable endowments) are created, registered and managed. The government says the law brings transparency and protects the poor, while petitioners, including Muslim bodies and opposition MPs, say it violates religious freedom and lets the state take over waqf property. On 15 September 2025 the Supreme Court refused to stay the whole Act but put some provisions on hold. The court has not yet given its final verdict, and the case is listed for hearing on 21 January 2027."},
  updates:[
   {n:1,date:"2025-04-04",type:"event",person:"h5_rijiju",
    text:{en:"Parliament passes the Waqf (Amendment) Bill. The Lok Sabha votes 288 to 232 early on 3 April, and the Rajya Sabha 128 to 95 early on 4 April after a debate of more than 13 hours."},
    sides:[{person:"h5_rijiju",side:{en:"Government"},text:{en:"Waqf boards are statutory bodies; non-Muslims will be a small minority on them; the Bill includes the Joint Parliamentary Committee's suggestions and will help poor Muslims and women."}},{side:{en:"Opposition (INDIA bloc)"},text:{en:"The Bill is unconstitutional, targets Muslims, and removes protection for 'waqf by user' properties; some asked for it to be withdrawn or sent back to committee."}}],
    sources:[h5_5.printPass,h5_5.scrollRs]},
   {n:2,date:"2025-04-05",type:"document",
    text:{en:"President Droupadi Murmu gives assent, and the Bill becomes law."},
    sources:[h5_5.printAssent,h5_5.airAssent]},
   {n:3,date:"2025-04-08",type:"document",
    text:{en:"The Centre issues a notification bringing the Act into force from 8 April 2025. Many petitions challenging it are filed in the Supreme Court, including one by Asaduddin Owaisi."},
    mentions:["h5_owaisi"],
    sources:[h5_5.verdForce,h5_5.printForce]},
   {n:4,date:"2025-04-17",type:"court",person:"sc",mentions:["h5_mehta"],
    text:{en:"The Centre assures the court that, until the next hearing, no waqf property, including waqf by user, will be denotified and no appointments will be made to waqf councils or boards. The court gives the Centre a week to reply."},
    sources:[h5_5.tribApr17,h5_5.airApr17]},
   {n:5,date:"2025-05-22",type:"court",person:"sc",mentions:["h5_sibal","h5_mehta"],
    text:{en:"After three days of arguments, a bench of Chief Justice B.R. Gavai and Justice A.G. Masih reserves its order on interim relief."},
    sides:[{person:"h5_sibal",side:{en:"For the petitioners"},text:{en:"The provisions are vague and arbitrary and amount to a 'creeping acquisition' of waqf property, causing harm that cannot be undone."}},{person:"h5_mehta",side:{en:"For the Centre"},text:{en:"Waqf is a form of charity, not an essential practice of Islam, so the state can regulate it; registration has been required for decades; nothing in the law is so clearly unconstitutional that it must be stayed."}}],
    sources:[h5_5.scoMay22,h5_5.leafletMay,h5_5.bbMay22]},
   {n:6,date:"2025-09-15",type:"court",person:"sc",
    text:{en:"In an interim order, the court refuses to stay the whole Act, saying laws are presumed valid. It puts on hold the rule that a person must have practised Islam for five years to create a waqf, and the power of a government officer to decide whether disputed property is government land. It caps non-Muslim members at four on the Central Waqf Council and three on State Waqf Boards. It says these are only first views."},
    result:{en:"Partial stay; the rest of the Act stays in force."},
    sources:[h5_5.tnmSep15,h5_5.sccSep15]},
   {n:7,date:"2025-09-15",type:"reaction",person:"h5_rijiju",role:{en:"Union Minister of Minority Affairs"},
    text:{en:"Welcomes the order as a very good sign for democracy and says the Act benefits the whole Muslim community. The BJP points out that the Act as a whole was not stayed."},
    sources:[h5_5.printReact]},
   {n:8,date:"2025-09-15",type:"reaction",person:"h5_owaisi",role:{en:"AIMIM president, petitioner"},
    text:{en:"Owaisi hopes for an early final verdict on the whole law. The All India Muslim Personal Law Board calls the order incomplete and unsatisfactory and continues to demand repeal. Jamiat Ulema-e-Hind calls it partial relief. Congress and other opposition parties welcome the stay."},
    sources:[h5_5.printReact,h5_5.scrollReact]},
   {n:9,date:"2025-12-01",type:"court",person:"sc",
    text:{en:"The court declines a general extension of the six-month deadline to upload waqf property details on the UMEED portal, and tells applicants to approach waqf tribunals for more time."},
    sources:[h5_5.bbUmeed,h5_5.airUmeed]},
   {n:10,date:"2026-11-03",type:"court",person:"sc",
    text:{en:"After petitioners pressed for an early hearing, saying the status of properties was changing, a bench of Justices M.M. Sundresh and P.B. Varale lists the final hearing for 21 January 2027. It orders all pleadings to be completed by 31 December 2026 and allows applicants to file separate petitions within two weeks."},
    result:{en:"Final hearing on 21 Jan 2027."},
    sources:[h5_5.weekNov,h5_5.millatNov,h5_5.ltNov,h5_5.bbOct]}
  ],
  questions:[
   {status:"open",q:{en:"Will the Supreme Court uphold the Act, strike it down, or change parts of it in its final verdict?"}},
   {status:"open",q:{en:"What happens to waqf properties that could not be registered on the UMEED portal in time?"}},
   {status:"open",q:{en:"Will the provisions stayed in September 2025 stay on hold until the final verdict?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---- batch-h6.js ---- */
/* ===== Batch h6: five national and world stories (English only) ===== */
Object.assign(PEOPLE, {
  h6_siddaramaiah:{num:1350,slug:"siddaramaiah",kind:"politician",name:{en:"Siddaramaiah"},detail:{en:"Congress, Chief Minister of Karnataka"}},
  h6_karhc:{num:1351,slug:"karnataka-high-court",kind:"court",name:{en:"Karnataka High Court"},detail:{en:"High Court of Karnataka, Bengaluru"}},
  h6_yogi:{num:1352,slug:"yogi-adityanath",kind:"politician",name:{en:"Yogi Adityanath"},detail:{en:"BJP, Chief Minister of Uttar Pradesh"}},
  h6_akhilesh:{num:1353,slug:"akhilesh-yadav",kind:"politician",name:{en:"Akhilesh Yadav"},detail:{en:"Samajwadi Party president, Lok Sabha MP"}},
  h6_allahabadhc:{num:1354,slug:"allahabad-high-court",kind:"court",name:{en:"Allahabad High Court"},detail:{en:"High Court of Uttar Pradesh, Prayagraj"}},
  h6_pinarayi:{num:1355,slug:"pinarayi-vijayan",kind:"politician",name:{en:"Pinarayi Vijayan"},detail:{en:"CPI(M), Chief Minister of Kerala until May 2026"}},
  h6_keralahc:{num:1356,slug:"kerala-high-court",kind:"court",name:{en:"Kerala High Court"},detail:{en:"High Court of Kerala, Kochi"}},
  h6_siddique:{num:1357,slug:"t-siddique",kind:"politician",name:{en:"T. Siddique"},detail:{en:"Congress, Kerala Agriculture Minister and Kalpetta MLA"}},
  h6_jaffnamc:{num:1358,slug:"jaffna-magistrates-court",kind:"court",name:{en:"Jaffna Magistrate's Court"},detail:{en:"Court supervising the Chemmani excavation, Sri Lanka"}},
  h6_turk:{num:1359,slug:"volker-turk",kind:"official",name:{en:"Volker Türk"},detail:{en:"UN High Commissioner for Human Rights"}},
  h6_mea:{num:1360,slug:"ministry-of-external-affairs",kind:"agency",name:{en:"Ministry of External Affairs (MEA)"},detail:{en:"Government of India"}},
});

/* ---------- h6 Story 1: Bengaluru stadium stampede ---------- */
var H6_1 = {
  air6:{n:"All India Radio News",u:"https://www.newsonair.gov.in/chinnaswamy-stampede-karnataka-cm-announces-suspension-of-bengaluru-police-commissioner"},
  hawkComp:{n:"The Hawk (IANS)",u:"https://www.thehawk.in/news/sports/chinnaswamy-stampede-case-ktaka-govt-increases-compensation-amount-to-rs-25-lakh"},
  hawkRel:{n:"The Hawk (IANS)",u:"https://www.thehawk.in/news/india/stampede-case-karnataka-hc-orders-release-of-rcb-dna-firm-staffers-asks-them-to-surrender-passports"},
  manoRel:{n:"Onmanorama",u:"https://www.onmanorama.com/sports/cricket/2025/06/12/chinnaswamy-stampede-bengaluru-rcb-celebrations-karnataka-hc-interim-release.amp.html"},
  bbBar:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/chinnaswamy-stampede-karnataka-high-court-bars-police-from-filing-chargesheet-against-rcb-others-for-now"},
  bsBar:{n:"Business Standard",u:"https://www.business-standard.com/amp/india-news/karnataka-high-court-rcb-bengaluru-stampede-chargesheet-police-case-125070800900_1.html"},
  dhCab:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/karnataka/chinnaswamy-stadium-stampede-karnataka-cabinet-accepts-justice-dcunhas-report-3646246"},
  airCab:{n:"All India Radio News",u:"https://www.newsonair.gov.in/karnataka-govt-blames-rcb-for-chinnaswamy-stampede"},
  printChit:{n:"ThePrint",u:"https://theprint.in/politics/giving-itself-clean-chit-karnataka-govt-accepts-dcunha-panel-report-on-chinnaswamy-stadium-stamped/2698709/"},
  tnmRevoke:{n:"The News Minute",u:"https://www.thenewsminute.com/karnataka/bengaluru-stampede-karnataka-govt-revokes-suspension-of-four-cops"},
  southRevoke:{n:"The South First",u:"https://thesouthfirst.com/karnataka/chinnaswamy-stampede-karnataka-revokes-suspension-of-4-officers-including-dayanand-ips"},
  tnmBill:{n:"The News Minute",u:"https://www.thenewsminute.com/karnataka/karnataka-crowd-control-bill-sent-to-house-committee-after-bjp-opposition"},
  bbDna:{n:"Bar and Bench",u:"https://www.barandbench.com/amp/story/news/chinnaswamy-stampede-karnataka-high-court-dismisses-dnas-plea-against-judicial-commission-report"},
  tnmNoCs:{n:"The News Minute",u:"https://www.thenewsminute.com/karnataka/rcb-remembers-stampede-victims-with-11-empty-seats-at-ipl-but-no-chargesheet-yet"},
  southIpl:{n:"The South First",u:"https://thesouthfirst.com/karnataka/months-after-11-deaths-ipl-set-for-chinnaswamy-return-accountability-and-safety-questions-remain/"},
  repWin:{n:"Republic World",u:"https://www.republicworld.com/india/celebrate-indoors-year-after-chinnaswamy-stampede-horror-bengaluru-police-ask-fans-to-tone-down-festivities-after-rcb-s-second-win-2026-05-31-126416"},
  tnmClear:{n:"The News Minute",u:"https://www.thenewsminute.com/karnataka/former-bengaluru-police-commissioner-dayananda-cleared-in-chinnaswamy-stampede-case"},
  dnaClear:{n:"DNA India",u:"https://www.dnaindia.com/india/report-chinnaswamy-stampede-case-ex-bengaluru-police-commissioner-two-ips-officers-get-clean-chit-3216167"}
};
STORIES.push({
  id:"bengaluru-stadium-stampede", added:"2026-12-07", uid:"IN-2026-006", slug:"bengaluru-chinnaswamy-stadium-stampede-rcb", scope:"national", state:"karnataka", place:{en:"Bengaluru, Karnataka"}, status:"court", court:"otherhc",
  nextStepText:{en:"The Karnataka High Court has yet to decide the petitions by RCB, KSCA and DNA Entertainment to quash the FIRs. Until it does, the CID cannot file its chargesheet."},
  title:{en:"Bengaluru stadium stampede at RCB celebrations: 11 dead, chargesheet still blocked"},
  summary:{en:"On 4 June 2025, 11 people died in a crush outside M. Chinnaswamy Stadium in Bengaluru as crowds gathered to celebrate RCB's first IPL title. The Karnataka government suspended the city police chief and other officers, and the police arrested RCB and event firm staff. A one-man commission under retired judge John Michael D'Cunha blamed the organisers and the police, and the cabinet decided to take legal action against RCB, KSCA and DNA Entertainment. The suspended officers were later reinstated, and in July 2026 the departmental inquiry against three IPS officers was dropped. The criminal case is stuck because the High Court has barred a chargesheet until it decides petitions to quash the FIRs."},
  updates:[
   {n:1,date:"2025-06-04",type:"event",
    text:{en:"A day after RCB won its first IPL title, huge crowds gather outside M. Chinnaswamy Stadium for a victory celebration. A crush at the gates kills 11 people and injures more than 50."},
    sources:[H6_1.air6,H6_1.tnmNoCs]},
   {n:2,date:"2025-06-05",type:"event",person:"h6_siddaramaiah",
    text:{en:"Chief Minister Siddaramaiah suspends Bengaluru Police Commissioner B. Dayananda and four other officers, orders the arrest of representatives of RCB, event manager DNA Entertainment and the Karnataka State Cricket Association (KSCA), and announces a one-man judicial inquiry under retired High Court judge John Michael D'Cunha. An FIR is registered for offences including culpable homicide not amounting to murder. BJP MP Sambit Patra demands the resignation of the Chief Minister and his deputy."},
    sources:[H6_1.air6]},
   {n:3,date:"2025-06-07",type:"event",person:"h6_siddaramaiah",
    text:{en:"Raises the compensation for each of the 11 bereaved families from ₹10 lakh to ₹25 lakh. Union Minister H.D. Kumaraswamy and the state BJP had demanded ₹50 lakh per family."},
    sources:[H6_1.hawkComp]},
   {n:4,date:"2025-06-12",type:"court",person:"h6_karhc",
    text:{en:"The High Court orders the interim release of RCB marketing head Nikhil Sosale and three DNA Entertainment staff who were arrested in the case, and asks them to surrender their passports. Their lawyers had argued the arrests were made on the Chief Minister's instructions, which the state denied. The CID has taken over the investigation."},
    sources:[H6_1.hawkRel,H6_1.manoRel]},
   {n:5,date:"2025-07-08",type:"court",person:"h6_karhc",
    text:{en:"Hearing petitions by RCB, DNA and others to quash the FIRs, the High Court allows the investigation to continue but bars the police from filing a chargesheet without its permission."},
    sources:[H6_1.bbBar,H6_1.bsBar]},
   {n:6,date:"2025-07-17",type:"document",
    text:{en:"The state cabinet accepts the D'Cunha Commission report, submitted on 10 July, and decides to take civil and criminal action against named office-bearers of RCB, KSCA and DNA Entertainment, and to start departmental inquiries against five police officers. In a status report to the High Court, the government says the organisers held the event without consulting the police or getting permissions. Critics, as reported by ThePrint, said the report gave the government itself a clean chit."},
    sources:[H6_1.dhCab,H6_1.airCab,H6_1.printChit]},
   {n:7,date:"2025-07-28",type:"event",
    text:{en:"The government revokes the suspension of B. Dayananda, Shekhar H. Tekkannavar, C. Balakrishna and A.K. Girish, \"pending\" disciplinary proceedings. The suspension of IPS officer Vikash Kumar Vikash had earlier been quashed by the Central Administrative Tribunal; the state appealed that order."},
    sources:[H6_1.tnmRevoke,H6_1.southRevoke]},
   {n:8,date:"2025-08-21",type:"reaction",
    text:{en:"The Karnataka Crowd Control Bill, drafted after the stampede, is sent to a House Committee after BJP objections. Opposition Leader R. Ashoka says it was drafted mainly to show the High Court and could be misused; Home Minister G. Parameshwara agrees to exempt religious and government events."},
    sources:[H6_1.tnmBill]},
   {n:9,date:"2025-11-21",type:"court",person:"h6_karhc",
    text:{en:"A division bench dismisses DNA Entertainment's plea against the commission report. DNA had argued that crowd control outside the stadium was the job of the police and that it had been made a scapegoat. The state said the criminal case is independent of the commission."},
    sources:[H6_1.bbDna]},
   {n:10,date:"2026-03-03",type:"court",person:"h6_karhc",
    text:{en:"Justice M. Nagaprasanna says no chargesheet can be filed until the court decides the petitions by RCB, KSCA and DNA to quash the FIRs. The CID says it is ready to file. As IPL 2026 begins, RCB keeps 11 seats empty in memory of the dead and has announced ₹25 lakh for each family."},
    sources:[H6_1.tnmNoCs,H6_1.southIpl]},
   {n:11,date:"2026-05-31",type:"event",
    text:{en:"RCB wins its second IPL title in Ahmedabad. Bengaluru Police Commissioner Seemanth Kumar Singh asks fans not to celebrate on the streets and to celebrate indoors."},
    sources:[H6_1.repWin]},
   {n:12,date:"2026-07-14",type:"outcome",
    text:{en:"The state drops the departmental inquiry against former police commissioner B. Dayananda, Vikash Kumar Vikash and Shekhar H. Tekkannavar, based on their written defence. Tekkannavar is given a warning to act responsibly."},
    sources:[H6_1.tnmClear,H6_1.dnaClear]}
  ],
  questions:[
   {status:"open",q:{en:"When will the High Court decide the petitions to quash the FIRs, and will the CID's chargesheet be filed?"}},
   {status:"open",q:{en:"Why have the officers blamed by the commission faced no departmental action?"}},
   {status:"open",q:{en:"Will the crowd control law, sent to a House Committee in August 2025, be passed?"}}
  ],
  promises:[
   {by:"h6_siddaramaiah",announced:"2025-06-07",status:"unknown",what:{en:"₹25 lakh compensation for each of the 11 bereaved families"},note:{en:"We have not found a public account of the payments."}}
  ],
  documents:[], related:[]
});

/* ---------- h6 Story 2: Maha Kumbh stampede ---------- */
var H6_2 = {
  bt:{n:"Business Today",u:"https://www.businesstoday.in/india/story/maha-kumbh-stampede-30-killed-60-injured-cm-announces-rs-25-lakh-ex-gratia-for-kin-of-deceased-462494-2025-01-29"},
  dh30:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/uttar-pradesh/maha-kumbh-2025-up-police-confirms-30-killed-in-stampede-60-injured-3378362"},
  nl:{n:"Newslaundry",u:"https://www.newslaundry.com/amp/story/2025%2F01%2F29%2Fkumbh-stampede-opposition-criticises-mismanagement-up-cm-says-ignore-rumours"},
  llSc:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/mahakumbh-mela-stampede-supreme-court-refuses-to-entertain-pil-against-up-govt-allows-petitioner-to-approach-high-court-282769"},
  bbSc:{n:"Bar and Bench",u:"https://www.barandbench.com/news/litigation/supreme-court-rejects-pil-on-maha-kumbh-stampede-asks-petitioner-to-move-high-court"},
  scroll:{n:"Scroll",u:"https://scroll.in/latest/1078730/bjp-government-hiding-actual-toll-in-maha-kumbh-stampede-alleges-akhilesh-yadav"},
  wire:{n:"The Wire",u:"https://thewire.in/politics/people-said-dont-do-post-mortem-yogi-addresses-maha-kumbh-stampedes-at-up-assembly"},
  llScope:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/allahabad-high-court/allahabad-high-court-maha-kumbh-stampede-inquire-loss-life-property-up-govt-judicial-commission-scope-284794"},
  dhScope:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/uttar-pradesh/maha-kumbh-stampede-judicial-commission-to-probe-all-three-stampedes-says-up-govt-3419736"},
  outlook:{n:"Outlook",u:"https://www.outlookindia.com/national/yogi-adityanath-denies-hiding-kumbh-stampede-deaths-supports-sambhal-cops-remark-on-holi-friday-namaz"},
  llApathy:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/allahabad-high-court/allahabad-high-court-up-govt-mahakumbh-stampede-apathy-compensation-delay-data-deceased-294414"},
  scrollApathy:{n:"Scroll",u:"https://scroll.in/latest/1083295/shows-apathy-allahabad-hc-raps-up-government-for-delay-in-disbursing-kumbh-stampede-compensation"},
  southBbc:{n:"The South First",u:"https://thesouthfirst.com/news/maha-kumbh-stampede-bbc-report-claims-at-least-82-dead-against-official-count-of-37/"},
  federalBbc:{n:"The Federal",u:"https://thefederal.com/category/states/north/uttar-pradesh/maha-kumbh-stampede-up-govt-under-lens-again-over-death-toll-191464"},
  ll30:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/allahabad-high-court/allahabad-high-court-mahakumbh-stampede-30day-deadline-compensation-victim-520715"},
  dh30day:{n:"Deccan Herald (PTI)",u:"https://www.deccanherald.com/india/uttar-pradesh/allahabad-high-court-refuses-to-further-delay-compensation-claim-of-kumbh-mela-stampede-victims-husband-3877001"}
};
STORIES.push({
  id:"maha-kumbh-stampede", added:"2026-12-07", uid:"IN-2026-007", slug:"maha-kumbh-stampede-prayagraj-inquiry", scope:"national", state:"uttar-pradesh", place:{en:"Prayagraj, Uttar Pradesh"}, status:"court", court:"otherhc",
  nextStepText:{en:"The three-member judicial commission's final report is still pending, nearly two years after the crush. The Allahabad High Court is hearing compensation claims in the meantime."},
  title:{en:"Maha Kumbh stampede in Prayagraj: inquiry report still not public"},
  summary:{en:"In the early hours of 29 January 2025, crowds broke through barricades near the Sangam in Prayagraj on Mauni Amavasya, the busiest bathing day of the Maha Kumbh. The Uttar Pradesh government first gave a toll of 30 and later 37. A BBC Hindi investigation counted at least 82 deaths. A three-member judicial commission led by retired judge Harsh Kumar was set up the same day; its tenure has been extended and, as of the latest reports we found, its final report has not been made public. The Allahabad High Court has criticised the state over delays in paying compensation."},
  updates:[
   {n:1,date:"2025-01-29",type:"event",person:"h6_yogi",
    text:{en:"Between 1 and 2 am, crowds break barricades near the Sangam and fall on people waiting to bathe. Police confirm 30 dead and 60 injured nearly 15 hours later. Chief Minister Yogi Adityanath announces ₹25 lakh for each bereaved family and a judicial commission led by retired judge Harsh Kumar, with former DGP V.K. Gupta and a retired IAS officer."},
    sources:[H6_2.bt,H6_2.dh30]},
   {n:2,date:"2025-01-29",type:"reaction",
    text:{en:"Opposition parties blame poor crowd management and VIP arrangements. The Chief Minister asks people to ignore rumours."},
    sources:[H6_2.nl]},
   {n:3,date:"2025-02-03",type:"court",person:"sc",
    text:{en:"Chief Justice Sanjiv Khanna and Justice P.V. Sanjay Kumar refuse to hear a PIL seeking action against officials and national crowd safety rules, calling the incident unfortunate. They note that a judicial commission is already at work and let the petitioner approach the Allahabad High Court."},
    sources:[H6_2.llSc,H6_2.bbSc]},
   {n:4,date:"2025-02-04",type:"reaction",person:"h6_akhilesh",role:{en:"Samajwadi Party president"},
    text:{en:"Tells the Lok Sabha that the government is hiding the real death toll, asks for the figures to be placed before the House and demands strict action against those responsible."},
    sources:[H6_2.scroll]},
   {n:5,date:"2025-02-20",type:"reaction",person:"h6_yogi",role:{en:"Chief Minister, BJP"},
    text:{en:"In the Assembly, as reported on this date, the Chief Minister puts the toll from the Mauni Amavasya stampedes at 37, not 30."},
    sources:[H6_2.wire]},
   {n:6,date:"2025-02-24",type:"court",person:"h6_allahabadhc",
    text:{en:"The state tells a bench of Chief Justice Arun Bhansali and Justice Kshitij Shailendra that it has widened the commission's remit to include loss of life and property and coordination between the Mela, district and health authorities. The commission's tenure is extended by a month from 1 March."},
    sources:[H6_2.llScope,H6_2.dhScope]},
   {n:7,date:"2025-03-08",type:"reaction",person:"h6_yogi",role:{en:"Chief Minister, BJP"},
    text:{en:"Denies that his government hid deaths, saying the priority was treating the injured and clearing the Sangam area."},
    sources:[H6_2.outlook]},
   {n:8,date:"2025-06-06",type:"court",person:"h6_allahabadhc",
    text:{en:"A vacation bench says the state's stand on an unpaid compensation claim shows \"apathy\". It asks for affidavits listing all deaths and the medical handling of bodies from 28 January to the end of the Mela, and details of compensation claims paid and pending."},
    sources:[H6_2.llApathy,H6_2.scrollApathy]},
   {n:9,date:"2025-06-10",type:"factcheck",
    text:{en:"A BBC Hindi investigation, based on interviews with more than 100 families in 11 states, counts at least 82 deaths, against the official 37. It reports that some families got ₹5 lakh in cash without official recognition of a stampede death. The state did not respond to the BBC, the report says."},
    sources:[H6_2.southBbc,H6_2.federalBbc]},
   {n:10,date:"2026-01-27",type:"court",person:"h6_allahabadhc",
    text:{en:"Justices Ajit Kumar and Swarupama Chaturvedi order the commission and the Mela authority to decide a victim's husband's compensation claim within 30 days. The state said the commission's timeline had been extended to hear dependants who came forward late. The court refused to wait for the final report, which is still pending."},
    sources:[H6_2.ll30,H6_2.dh30day]}
  ],
  questions:[
   {status:"open",q:{en:"When will the judicial commission's final report be submitted and made public?"}},
   {status:"open",q:{en:"How many people actually died, and will families of uncounted victims get the ₹25 lakh?"}},
   {status:"open",q:{en:"Will any official be held responsible for the crowd management failures?"}}
  ],
  promises:[
   {by:"h6_yogi",announced:"2025-01-29",status:"unknown",what:{en:"₹25 lakh for each bereaved family"},note:{en:"The High Court found delays in some payments; the full payment record is not public."}}
  ],
  documents:[], related:[]
});

/* ---------- h6 Story 3: Wayanad landslide rehabilitation ---------- */
var H6_3 = {
  alj:{n:"Al Jazeera",u:"https://www.aljazeera.com/features/2024/8/2/bring-him-back-hope-meets-loss-in-indian-villages-hit-by-landslides"},
  mano2y:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/07/30/unfinished-promises-wayanad-tragedy-rehabilitation-lag.html"},
  dhLoan:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fkerala%2Fcentre-sanctions-rs-530-crore-loan-for-wayanad-rehabilitation-to-be-utilised-by-march-31-3406335"},
  tnmStone:{n:"The News Minute",u:"https://www.thenewsminute.com/kerala/kerala-cm-lays-foundation-stone-for-township-to-rehabilitate-wayanad-landslide-victims"},
  airStone:{n:"All India Radio News",u:"https://www.newsonair.gov.in/kerala-foundation-stone-of-township-laid-for-wayanand-survivors"},
  fedLoan:{n:"The Federal",u:"https://thefederal.com/category/states/south/kerala/kerala-high-court-slams-union-government-loan-waiver-wayanad-landslide-survivors-210746"},
  manoLoan:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2025/10/08/wayanad-landslides-loan-waiver.html"},
  manoOpen:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/03/01/wayanad-model-township-project-first-phase-inauguration.html"},
  manoMonsoon:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/03/01/wayanad-landslide-rehabilitation-inauguration.html"},
  week:{n:"The Week (PTI)",u:"https://www.theweek.in/wire-updates/national/2026/03/01/wayanad-landslide-survivors-move-into-new-homes-as-kerala-cm-opens-model-township.html"},
  manoNotReady:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/03/28/wayanad-township-project-beneficiaries-unable-to-move-to-houses.html"},
  manoUlccs:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/04/30/wayanad-township-project-ulccs-first-phase-complete.html"},
  dcSid:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/kerala/wayanad-township-houses-to-be-completed-by-oct-31-minister-t-siddique-1986375"},
  printSid:{n:"ThePrint (PTI)",u:"https://theprint.in/india/keralam-minister-siddique-says-wayanad-township-houses-on-schedule-to-be-completed-by-oct-31/3039036/"},
  mano149:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/10/31/wayanad-township-149-beneficiaries-allotted-houses-in-second-phase.html"},
};
STORIES.push({
  id:"wayanad-landslide-rehabilitation", added:"2026-12-07", uid:"IN-2026-008", slug:"wayanad-landslide-rehabilitation-township", scope:"national", state:"kerala", place:{en:"Kalpetta, Wayanad, Kerala"}, status:"ongoing",
  nextStepText:{en:"The 149 second-phase houses are expected to be handed over after construction work finishes; the last reported deadline was 30 November 2026."},
  title:{en:"Wayanad landslide rehabilitation: 177 families in new homes, hundreds still waiting"},
  summary:{en:"On 30 July 2024, landslides at Mundakkai and Chooralmala in Wayanad killed 298 people, including 32 missing people later declared dead. Kerala began building a model township of about 410 houses on the Elstone estate near Kalpetta. The first 178 houses were opened on 1 March 2026, and 177 families have moved in. A second phase of 149 houses was allotted in October 2026 and is due to be handed over in December. Survivors say livelihood grants, shop owners' compensation and loan relief are still incomplete."},
  updates:[
   {n:1,date:"2024-07-30",type:"event",
    text:{en:"Landslides before dawn wipe out large parts of Mundakkai, Chooralmala and Punchirimattom in Meppadi panchayat. The final toll is 298, including 32 missing people later declared dead. More than 1,200 houses are destroyed."},
    sources:[H6_3.alj,H6_3.mano2y,H6_3.fedLoan]},
   {n:2,date:"2025-02-14",type:"event",
    text:{en:"The Centre sanctions an interest-free 50-year loan of ₹529.5 crore for 16 rehabilitation projects, to be used by 31 March. Kerala Finance Minister K.N. Balagopal calls the deadline impractical and says the state expected a grant; the Congress calls it an \"eye-wash\"."},
    sources:[H6_3.dhLoan]},
   {n:3,date:"2025-03-27",type:"event",person:"h6_pinarayi",
    text:{en:"Chief Minister Pinarayi Vijayan lays the foundation stone for the township on 64 hectares taken from Elstone Tea Estate. Each family gets a 1,000 sq ft house on seven cents, built by the Uralungal Labour Contract Co-operative Society. Families who opt out get ₹15 lakh. He criticises the Centre for not giving grant aid."},
    sources:[H6_3.tnmStone,H6_3.airStone]},
   {n:4,date:"2025-10-08",type:"court",person:"h6_keralahc",
    text:{en:"Justices Raja Vijayaraghavan V. and K.V. Jayachandran say the Union government has \"failed\" the people of Kerala by refusing to waive survivors' loans. They stay bank recovery action and ask 12 banks whether they will waive loans. The Centre says no law lets it order banks to write off loans."},
    sources:[H6_3.fedLoan,H6_3.manoLoan]},
   {n:5,date:"2026-03-01",type:"event",person:"h6_pinarayi",
    text:{en:"Opens the first phase of 178 houses and promises that all survivors will get township houses before the next monsoon. The township plans 410 houses for about 1,662 people."},
    sources:[H6_3.manoOpen,H6_3.manoMonsoon,H6_3.week]},
   {n:6,date:"2026-03-28",type:"factcheck",
    text:{en:"Weeks after the launch, Onmanorama reports that families still cannot move into the 178 houses because work is unfinished. The builder reports the first phase complete at the end of April."},
    sources:[H6_3.manoNotReady,H6_3.manoUlccs]},
   {n:7,date:"2026-07-30",type:"reaction",
    text:{en:"On the second anniversary, now under the new UDF government, 178 families have moved in and 157 more houses are under construction. Survivors and local leaders point to unpaid compensation for shop owners, incomplete ₹2 lakh livelihood grants and an unpublished final beneficiary list. A former Meppadi panchayat president blames the previous LDF government for delays."},
    sources:[H6_3.mano2y]},
   {n:8,date:"2026-09-10",type:"reaction",person:"h6_siddique",role:{en:"Agriculture Minister and Kalpetta MLA, Congress"},
    text:{en:"Denies that work is slow and says construction will be finished by 31 October, with amenities by December. He says the beneficiary list is being reviewed with the State Disaster Management Authority."},
    sources:[H6_3.dcSid,H6_3.printSid]},
   {n:9,date:"2026-10-31",type:"event",mentions:["h6_siddique"],
    text:{en:"Second-phase houses are allotted to 149 families by draw of lots at Meppadi, in the presence of Revenue Minister A.P. Anilkumar and T. Siddique. Construction is now due by 30 November, and the daily allowance for families is extended until December."},
    sources:[H6_3.mano149]}
  ],
  questions:[
   {status:"open",q:{en:"When will every eligible family have a house, and is the final beneficiary list public?"}},
   {status:"open",q:{en:"Will survivors' bank loans be waived?"}},
   {status:"open",q:{en:"When will shop owners and others who lost their livelihoods be compensated?"}}
  ],
  promises:[
   {by:"h6_pinarayi",announced:"2026-03-01",status:"missed",what:{en:"Township houses for all survivors before the next monsoon"},note:{en:"By the second anniversary on 30 Jul 2026 only the first 178 houses were occupied. The second phase is due in December 2026."}}
  ],
  documents:[], related:[]
});

/* ---------- h6 Story 4: Chemmani mass grave, Jaffna ----------
   Care: the remains include children. Do not describe them in detail. */
var H6_4 = {
  tgTurk:{n:"Tamil Guardian",u:"https://www.tamilguardian.com/node/953261"},
  tgTurk2:{n:"Tamil Guardian",u:"https://www.tamilguardian.com/node/953252"},
  icj:{n:"International Commission of Jurists",u:"https://www.icj.org/sri-lanka-icj-urges-international-oversight-and-victim-centred-investigation-into-chemmani-mass-grave-in-compliance-with-international-law-and-standards/"},
  jurist:{n:"JURIST",u:"https://www.jurist.org/features/2025/07/31/sri-lanka-must-allow-international-investigation-into-chemmani-mass-grave-icj-warns/"},
  hrw:{n:"Human Rights Watch",u:"https://www.hrw.org/news/2025/10/06/un-extends-evidence-gathering-mandate-for-sri-lanka-war-crimes"},
  tnm:{n:"The News Minute",u:"https://www.thenewsminute.com/news/the-questions-posed-by-over-500-human-remains-found-at-sri-lankas-chemmani-mass-grave"},
  cp:{n:"Counterpoint",u:"https://counterpoint.lk/chemmani-mass-grave-yields-515-human-skeletons-after-101-days/"},
  tgInterim:{n:"Tamil Guardian",u:"https://www.tamilguardian.com/index.php/content/chemmani-burials-may-be-epidemic-or-disaster-says-archaeologists-interim-report"},
  morning:{n:"The Morning",u:"https://www.themorning.lk/articles/4PFVh8shrxAJDUQvZcAL"},
  lnw:{n:"Lanka News Web (Sunday Times)",u:"https://lankanewsweb.net/archives/291369/chemmani-is-a-burial-ground-not-a-mass-grave-report/"},
  tgCourt:{n:"Tamil Guardian",u:"https://www.tamilguardian.com/content/jaffna-court-finds-no-reason-somadevas-latest-chemmani-report-contradict-his-earlier-ones"},
  jm:{n:"Jaffna Monitor",u:"https://www.jaffnamonitor.com/featured/chemmani-magistrate-says-court-need-not-rely-on-archaeologists-report/"},
  tgDec:{n:"Tamil Guardian",u:"https://www.tamilguardian.com/content/forensic-examinations-chemmani-mass-grave-remains-begin-7-december"},
  lnDec:{n:"Lanka Newspapers",u:"https://www.lankanewspapers.com/2026/12/04/chemmani-mass-grave-forensic-examination-of-skeletal-remains-to-begin-on-7-december"},
  wiki:{n:"Wikipedia (background)",u:"https://en.wikipedia.org/wiki/Chemmani_mass_graves"}
};
STORIES.push({
  id:"chemmani-mass-grave", added:"2026-12-07", uid:"WD-2026-001", slug:"chemmani-mass-grave-jaffna-sri-lanka", scope:"world", place:{en:"Jaffna, Sri Lanka"}, status:"court", court:"foreign",
  nextStepText:{en:"Forensic examination of the adult remains runs from 7 to 17 December 2026. The Jaffna Magistrate's Court sits on 14 December to decide the next steps."},
  title:{en:"Chemmani mass grave in Jaffna: nearly 600 bodies found, no one identified"},
  summary:{en:"Chemmani, near Jaffna, came to wide notice in 1998 when a soldier sentenced to death said hundreds of bodies were buried there; a 1999 excavation found 15 and a case against military personnel ended in 2006. In February 2025, construction workers found remains again at the Sindhupathi cemetery, and court-supervised digging began in May 2025. By late 2026, remains of close to 600 people had been recovered, including children. No victim has been identified and no one has been charged. Tamil families and rights groups want an international investigation; the Sri Lankan government says the process should stay domestic."},
  notice:{en:"This story concerns remains that include children. We do not describe them in detail."},
  updates:[
   {n:1,date:"2025-06-25",type:"event",person:"h6_turk",
    text:{en:"UN human rights chief Volker Türk visits the excavation site during his Sri Lanka visit. Ending the visit the next day, he repeats calls for accountability, repeal of the Prevention of Terrorism Act and return of military-held land."},
    sources:[H6_4.tgTurk,H6_4.tgTurk2]},
   {n:2,date:"2025-07-31",type:"reaction",
    text:{en:"The International Commission of Jurists urges Sri Lanka to allow international oversight of the excavation and a victim-centred investigation that meets international standards."},
    sources:[H6_4.icj,H6_4.jurist]},
   {n:3,date:"2025-10-06",type:"reaction",
    text:{en:"The UN Human Rights Council extends the mandate of its project that gathers evidence of serious crimes in Sri Lanka. At the session, Foreign Minister Vijitha Herath said outside involvement would cause divisions and that the Chemmani probe was free of government interference. In September, Sri Lanka's Human Rights Commission had said the burials were reasonably likely to be unlawful."},
    sources:[H6_4.hrw,H6_4.tnm]},
   {n:4,date:"2026-08-12",type:"document",
    text:{en:"After a break from September 2025 when funds ran out, digging resumed in April 2026 with an allocation of 21 million Sri Lankan rupees. By 9 August, 515 sets of remains had been found. Personal items such as a school bag, bangles and toys were recovered. The CID told the court in July it had not yet established whether a crime took place. DNA identification has not begun."},
    sources:[H6_4.tnm,H6_4.cp]},
   {n:5,date:"2026-10-21",type:"document",
    text:{en:"Archaeologist Raj Somadeva files an interim report covering 110 days of digging and the remains of close to 600 people. It does not say how, when or why they died, or who buried them, and does not rule out unlawful killing. It suggests an epidemic or natural disaster as a possibility, though it names no such event in Jaffna."},
    sources:[H6_4.tgInterim]},
   {n:6,date:"2026-10-23",type:"reaction",
    text:{en:"The Democratic Tamil National Alliance calls for an international investigation and accuses the government of shielding the security forces. The EPDP urges President Anura Kumara Dissanayake to make sure every explanation is tested scientifically."},
    sources:[H6_4.morning]},
   {n:7,date:"2026-11-01",type:"court",person:"h6_jaffnamc",
    text:{en:"Families of the disappeared file a motion challenging the interim report, noting that it drops the term \"mass grave\" used in Somadeva's three earlier reports. The report says the site, with 584 skeletons and coins dated 1920 to 1994, could be a formal burial ground."},
    sources:[H6_4.lnw]},
   {n:8,date:"2026-11-20",type:"court",person:"h6_jaffnamc",
    text:{en:"Magistrate S. Lenin Kumar rules, as reported on this date, that the court need not rely on Somadeva's latest report to decide future action, as no reasonable explanation was given for why it differs from the earlier ones."},
    sources:[H6_4.tgCourt,H6_4.jm]},
   {n:9,date:"2026-12-03",type:"court",person:"h6_jaffnamc",
    text:{en:"The court sets out how four Judicial Medical Officers will examine the remains, starting with adults, from 7 to 17 December. Children's remains have not yet been examined. The next hearing is on 14 December."},
    sources:[H6_4.tgDec,H6_4.lnDec]}
  ],
  questions:[
   {status:"open",q:{en:"Will DNA testing be done so families can identify the dead?"}},
   {status:"open",q:{en:"Will the government allow international experts to take part in the investigation?"}},
   {status:"open",q:{en:"Will anyone be charged, unlike after the 1999 excavation?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- h6 Story 5: Indians trafficked to scam centres ---------- */
var H6_5 = {
  airCam:{n:"All India Radio News",u:"https://newsonair.gov.in/cambodia-67-indian-nationals-rescued-from-fraudulent-job-offers"},
  scroll549:{n:"Scroll",u:"https://scroll.in/latest/1080190/scroll_in"},
  arab:{n:"Arab News (Reuters)",u:"https://www.arabnews.com/node/2620681/world"},
  star:{n:"The Star",u:"https://www.thestar.com.my/aseanplus/aseanplus-news/2025/10/29/india-plans-repatriation-of-500-nationals-who-fled-myanmar-scam-centre-thai-prime-minister-says"},
  print270:{n:"ThePrint",u:"https://theprint.in/diplomacy/iaf-brings-back-270-indians-who-fled-to-thailand-to-escape-myanmar-cyber-scam-hub/2778696"},
  trib270:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/india-airlifts-270-nationals-from-thailand-who-fled-myanmars-cyber-scam-hub"},
  scroll7k:{n:"Scroll",u:"https://scroll.in/latest/1090539/nearly-7000-indians-rescued-from-cambodia-myanmar-laos-cybercrime-compounds-since-2022-centre"},
  airCam200:{n:"All India Radio News",u:"https://www.newsonair.gov.in/cambodia-govt-comes-down-heavily-on-200-suspected-scam-centres/"},
  malay:{n:"Malay Mail",u:"https://malaymail.com/news/world/2026/02/11/cambodia-says-it-has-closed-almost-200-scam-centres-in-fraud-crackdown/208882"},
  abc:{n:"ABC News (Australia)",u:"https://www.abc.net.au/news/2026-03-12/cambodia-says-it-will-shut-down-scam-centres-by-end-of-april/106444574"},
  scrollNia:{n:"Scroll",u:"https://scroll.in/latest/1092918/scroll_in"},
  dcNia:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/nation/cambodia-cyber-fraud-trafficking-case-nia-chargesheets-five-1957170"},
  the420:{n:"The420.in",u:"https://the420.in/india-myanmar-cyber-scam-compounds-rescue-digital-slavery/"},
  lokmat:{n:"Lokmat Times (IANS)",u:"https://www.lokmattimes.com/international/over-2400-indians-repatriated-from-myanmar-cyber-scam-compounds-150-still-trapped-mea"},
  dcCbi:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/amp/nation/cbi-nabs-cyber-slavery-agent-1980562"},
  mlCbi:{n:"Moneylife",u:"https://www.moneylife.in/article/cbi-arrests-hisar-agent-in-cyber-slavery-network-trafficking-indians-to-myanmar-cambodia-scam-compounds/81410.html"},
  mill:{n:"The NewsMill",u:"https://thenewsmill.com/2026/11/social-media-job-scams-trap-indians-in-myanmar-cybercrime-warns-i4c/"}
};
STORIES.push({
  id:"indians-scam-centres-myanmar-cambodia", added:"2026-12-07", uid:"WD-2026-002", slug:"indians-trafficked-scam-centres-myanmar-cambodia", scope:"world", place:{en:"Myanmar and Cambodia"}, status:"ongoing",
  nextStepText:{en:"The Centre has not given a full count of Indians still held in scam compounds. Trials of the agents charged by the NIA and CBI are pending."},
  title:{en:"Indians trafficked to scam centres in Myanmar and Cambodia: thousands rescued, agents on trial"},
  summary:{en:"Indians lured by fake job offers, often through social media, have been taken to compounds in Myanmar, Cambodia and Laos and forced to run online frauds. The Centre says 6,998 Indians were rescued from the three countries between 2022 and 2025, but it does not know how many remain. After Myanmar's military raided the KK Park compound in October 2025, hundreds of Indians fled to Thailand and were flown home on Air Force planes. The MEA said in June 2026 that about 150 Indians were still trapped in Myanmar. The NIA and CBI have charged and arrested several recruitment agents, but an alleged kingpin is still absconding."},
  updates:[
   {n:1,date:"2024-10-02",type:"event",
    text:{en:"The Indian Embassy in Phnom Penh, working with Cambodian police, brings home 67 Indians trapped in cyber fraud operations. It says it has helped more than 1,000 Indians return from Cambodia since January 2022."},
    sources:[H6_5.airCam]},
   {n:2,date:"2025-03-10",type:"event",
    text:{en:"After a Thai crackdown on compounds along the Myanmar border, Indian Air Force planes fly 549 Indians home from Mae Sot in Thailand over two days."},
    sources:[H6_5.scroll549]},
   {n:3,date:"2025-10-29",type:"event",
    text:{en:"Thailand's Prime Minister says India will fly home about 500 of its nationals who fled into Thailand after Myanmar's military raided the KK Park scam compound near Myawaddy."},
    sources:[H6_5.arab,H6_5.star]},
   {n:4,date:"2025-11-06",type:"event",
    text:{en:"Two IAF aircraft bring back 270 Indians, including 26 women, from Mae Sot. More than 1,500 people from 28 countries had crossed into Thailand from the compound."},
    sources:[H6_5.print270,H6_5.trib270]},
   {n:5,date:"2026-02-05",type:"document",person:"h6_mea",
    text:{en:"Replying to a question from Trinamool MP Saket Gokhale, Minister of State Kirti Vardhan Singh tells Parliament that 6,998 Indians were rescued from 2022 to 2025: 2,533 from Cambodia, 2,297 from Laos and 2,168 from Myanmar. He says the number still stranded is not known, and that people reach the centres through fraudulent agents."},
    sources:[H6_5.scroll7k]},
   {n:6,date:"2026-02-11",type:"event",
    text:{en:"Cambodia says it has shut down nearly 200 suspected scam centres in its crackdown."},
    sources:[H6_5.airCam200,H6_5.malay]},
   {n:7,date:"2026-03-12",type:"event",
    text:{en:"Cambodia says it aims to close all scam centres by the end of April. It reports sending home almost 10,000 workers from 23 countries, with fewer than 1,000 still waiting."},
    sources:[H6_5.abc]},
   {n:8,date:"2026-05-17",type:"court",person:"h3_nia",
    text:{en:"As reported on this date, the NIA files a chargesheet before a special court in Patna against five people accused of trafficking Indians to cyber fraud firms in Cambodia. The alleged kingpin is absconding; three others were arrested in February."},
    sources:[H6_5.scrollNia,H6_5.dcNia]},
   {n:9,date:"2026-06-01",type:"document",person:"h6_mea",
    text:{en:"The MEA says more than 2,400 Indians have been brought back from scam compounds in Myanmar and that about 150 are still trapped there."},
    sources:[H6_5.the420,H6_5.lokmat]},
   {n:10,date:"2026-08-19",type:"event",person:"cbi",
    text:{en:"The CBI arrests an agent from the Hisar area, accused of sending at least four people to scam compounds in 2025. His phone reportedly showed links to recruiters in Myanmar and Cambodia. Searches in May and June had led to three other arrests."},
    sources:[H6_5.dcCbi,H6_5.mlCbi]},
   {n:11,date:"2026-11-26",type:"event",
    text:{en:"The Indian Cyber Crime Coordination Centre (I4C) warns job seekers about social media offers of work in Bangkok that end in Myanmar compounds, and asks them to verify employers and agents. MEA figures cited with the alert show 4,395 Indians rescued from Cambodia, Laos and Myanmar in 2025 alone."},
    sources:[H6_5.mill]}
  ],
  questions:[
   {status:"open",q:{en:"How many Indians are still held in scam compounds in Myanmar, Cambodia and Laos?"}},
   {status:"open",q:{en:"Will the absconding alleged kingpin in the NIA case be caught?"}},
   {status:"open",q:{en:"What is being done about the thousands of unregistered recruiting agents?"}}
  ],
  promises:[], documents:[], related:[]
});
