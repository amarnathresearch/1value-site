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
  chennai:{en:"Chennai",ta:"சென்னை"}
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
  etvOfficers:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/veeramani-pocso-case-madras-hc-asks-sit-to-file-report-on-seven-accused-police-officers-enn26120502071"}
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
    sources:[V.tnmSix]}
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
 {date:"2026-12-06",
  title:{en:"PM Modi visits Thiruparankundram amid the Karthigai Deepam lamp dispute",ta:"கார்த்திகை தீப விளக்குச் சர்ச்சைக்கு நடுவே திருப்பரங்குன்றத்தில் பிரதமர் மோடி"},
  text:{en:"Prime Minister Narendra Modi prayed at the Subramaniaswamy temple in Thiruparankundram, Madurai, and said his government would work for a permanent solution to the dispute over lighting the lamp on the hill. The May 17 Movement held black flag protests in Chennai against the visit.",ta:"மதுரை திருப்பரங்குன்றம் சுப்பிரமணிய சுவாமி கோயிலில் பிரதமர் நரேந்திர மோடி வழிபட்டார். மலையில் தீபம் ஏற்றுவது தொடர்பான சர்ச்சைக்கு நிரந்தரத் தீர்வு காணத் தனது அரசு முயலும் என்றார். பிரதமரின் வருகைக்கு எதிராக மே 17 இயக்கம் சென்னையில் கருப்புக்கொடிப் போராட்டம் நடத்தியது."},
  sources:[{n:"India Blooms",u:"https://www.indiablooms.com/news/modi-makes-big-promise-on-tamil-nadus-deepathoon-row-says-will-find-permanent-solution/details"},{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/go-back-modi-chennai-sees-black-flag-protest-ahead-of-pms-thiruparankundram-visit"}]}
];
