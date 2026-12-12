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
  tiruchirappalli:{en:"Tiruchirappalli",ta:"திருச்சி"},
  sivagangai:{en:"Sivagangai",ta:"சிவகங்கை"}
};

var PEOPLE = {
  perumal:{num:1001,slug:"perumal-murugan",kind:"writer",name:{en:"Perumal Murugan",ta:"பெருமாள் முருகன்"},detail:{en:"Tamil writer",ta:"தமிழ் எழுத்தாளர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Perumal%20murugan.jpg",credit:"Sreejithkoiloth",license:"CC BY-SA 4.0",link:"https://commons.wikimedia.org/wiki/File:Perumal_murugan.jpg"}},
  rajmohan:{num:1002,slug:"a-rajmohan",kind:"politician",name:{en:"A. Rajmohan",ta:"ஏ. ராஜ்மோகன்"},detail:{en:"TVK, School Education Minister",ta:"தவெக, பள்ளிக் கல்வித் துறை அமைச்சர்"}},
  paranthamen:{num:1003,slug:"i-paranthamen",kind:"politician",name:{en:"I. Paranthamen",ta:"இ. பரந்தாமன்"},detail:{en:"DMK, Joint Secretary of the Legal Wing",ta:"திமுக, சட்டப் பிரிவு இணைச் செயலாளர்"}},
  udhay:{num:1004,slug:"udhayanidhi-stalin",kind:"politician",name:{en:"Udhayanidhi Stalin",ta:"உதயநிதி ஸ்டாலின்"},detail:{en:"DMK, Leader of the Opposition",ta:"திமுக, எதிர்க்கட்சித் தலைவர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Udhayanidhi%20Stalin.jpg",credit:"Dhanukumar Nagappa",license:"CC0 1.0",link:"https://commons.wikimedia.org/wiki/File:DHANUKUMAR_with_UDHAYANIDHI_Stalin.jpg"}},
  eps:{num:1005,slug:"edappadi-k-palaniswami",kind:"politician",name:{en:"Edappadi K. Palaniswami",ta:"எடப்பாடி கே. பழனிசாமி"},detail:{en:"AIADMK, General Secretary",ta:"அதிமுக, பொதுச் செயலாளர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/EdappadiK%20Palaniswami.jpg",credit:"Jaishink",license:"CC BY-SA 4.0",link:"https://commons.wikimedia.org/wiki/File:EdappadiK_Palaniswami.jpg"}},
  ramasubbu:{num:1006,slug:"v-ramasubbu",kind:"lawyer",name:{en:"V. Ramasubbu",ta:"வ. ராமசுப்பு"},detail:{en:"Advocate from Tirunelveli district, petitioner",ta:"திருநெல்வேலி மாவட்ட வழக்கறிஞர், மனுதாரர்"}},
  palanivel:{num:1007,slug:"kps-palanivel-rajan",kind:"lawyer",name:{en:"K.P.S. Palanivel Rajan",ta:"கே.பி.எஸ். பழனிவேல் ராஜன்"},detail:{en:"Counsel for the petitioner",ta:"மனுதாரர் தரப்பு வழக்கறிஞர்"}},
  ag:{num:1008,slug:"vijay-narayan-advocate-general",kind:"lawyer",name:{en:"Vijay Narayan",ta:"விஜய் நாராயண்"},detail:{en:"Advocate General of Tamil Nadu",ta:"தமிழ்நாடு அரசு தலைமை வழக்கறிஞர் (அட்வகேட் ஜெனரல்)"}},
  madurai:{num:1009,slug:"madras-high-court-madurai-bench",kind:"court",name:{en:"Madurai Bench of the Madras High Court",ta:"சென்னை உயர் நீதிமன்ற மதுரைக் கிளை"},detail:{en:"Justices G.R. Swaminathan and M.D. Sumathi",ta:"நீதிபதிகள் ஜி.ஆர். சுவாமிநாதன், எம்.டி. சுமதி"}},
  mhc:{num:1010,slug:"madras-high-court",kind:"court",name:{en:"Madras High Court, Chennai",ta:"சென்னை உயர் நீதிமன்றம்"},detail:{en:"Principal seat",ta:"முதன்மை அமர்வு"}},
  dvac:{num:1011,slug:"dvac-tamil-nadu",kind:"agency",name:{en:"DVAC",ta:"லஞ்ச ஒழிப்புத் துறை"},detail:{en:"Directorate of Vigilance and Anti-Corruption, Tamil Nadu",ta:"லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம், தமிழ்நாடு"}},
  mohan:{num:1012,slug:"r-mohan-publisher",kind:"publisher",noindex:true,name:{en:"R. Mohan",ta:"ஆர். மோகன்"},detail:{en:"Proprietor, Agal Vilakku Publications. Status: accused, arrested on 16 Nov 2026. Not convicted.",ta:"உரிமையாளர், அகல் விளக்கு பதிப்பகம். நிலை: குற்றம் சாட்டப்பட்டவர், 16 நவ 2026 அன்று கைது. தண்டிக்கப்படவில்லை."}},
  vijay:{num:1013,slug:"c-joseph-vijay",kind:"politician",name:{en:"C. Joseph Vijay",ta:"சி. ஜோசப் விஜய்"},detail:{en:"TVK president · Chief Minister of Tamil Nadu since May 2026",ta:"தவெக தலைவர் · மே 2026 முதல் தமிழ்நாடு முதலமைச்சர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/C._Joseph_Vijay.jpg",credit:"KiranSaphoto",license:"CC BY-SA 4.0",link:"https://commons.wikimedia.org/wiki/File:C._Joseph_Vijay.jpg"}},
  stalin:{num:1014,slug:"mk-stalin",kind:"politician",name:{en:"M.K. Stalin",ta:"மு.க. ஸ்டாலின்"},detail:{en:"DMK president. Chief Minister of Tamil Nadu until May 2026.",ta:"திமுக தலைவர். மே 2026 வரை தமிழ்நாடு முதலமைச்சர்."},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/MK_Stalin.jpg",credit:"Vice President’s Secretariat, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:MK_Stalin.jpg"}},
  bharathi:{num:1015,slug:"rs-bharathi",kind:"politician",name:{en:"R.S. Bharathi",ta:"ஆர்.எஸ். பாரதி"},detail:{en:"DMK, Organising Secretary",ta:"திமுக, அமைப்புச் செயலாளர்"}},
  senthil:{num:1016,slug:"v-senthil-balaji",kind:"politician",name:{en:"V. Senthil Balaji",ta:"வி. செந்தில் பாலாஜி"},detail:{en:"DMK, former minister",ta:"திமுக, முன்னாள் அமைச்சர்"}},
  singhvi:{num:1017,slug:"abhishek-manu-singhvi",kind:"lawyer",name:{en:"Abhishek Manu Singhvi",ta:"அபிஷேக் மனு சிங்வி"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Abhishek%20Manu%20Singhvi%20at%20the%20India%20Economic%20Summit%202008.jpg",credit:"World Economic Forum / Norbert Schiller",license:"CC BY-SA 2.0",link:"https://commons.wikimedia.org/wiki/File:Abhishek_Manu_Singhvi_at_the_India_Economic_Summit_2008.jpg"}},
  ahmadi:{num:1018,slug:"huzefa-ahmadi",kind:"lawyer",name:{en:"Huzefa Ahmadi",ta:"ஹுசேஃபா அஹமதி"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"}},
  thirumurugan:{num:1019,slug:"theeran-thirumurugan",kind:"lawyer",name:{en:"Theeran Thirumurugan",ta:"தீரன் திருமுருகன்"},detail:{en:"Advocate from Madurai, petitioner in a public interest case",ta:"மதுரை வழக்கறிஞர், பொதுநல வழக்கின் மனுதாரர்"}},
  sc:{num:1020,slug:"supreme-court-of-india",kind:"court",name:{en:"Supreme Court of India",ta:"இந்திய உச்ச நீதிமன்றம்"},detail:{en:"Orders and judgments",ta:"உத்தரவுகள் மற்றும் தீர்ப்புகள்"}},
  cbi:{num:1021,slug:"cbi",kind:"agency",name:{en:"CBI",ta:"சிபிஐ"},detail:{en:"Central Bureau of Investigation",ta:"மத்திய புலனாய்வுப் பிரிவு"}},
  veeramani:{num:1022,slug:"r-veeramani",kind:"company",noindex:true,name:{en:"R. Veeramani",ta:"ஆர். வீரமணி"},detail:{en:"Founder of Gem Granites. Status: accused in POCSO cases, arrested in August 2026. Not convicted.",ta:"ஜெம் கிரானைட்ஸ் நிறுவனர். நிலை: போக்சோ வழக்குகளில் குற்றம் சாட்டப்பட்டவர், ஆகஸ்ட் 2026இல் கைது. தண்டிக்கப்படவில்லை."}},
  nirmal:{num:1023,slug:"r-nirmal-kumar",kind:"politician",name:{en:"R. Nirmal Kumar",ta:"ஆர். நிர்மல் குமார்"},detail:{en:"TVK, Law Minister",ta:"தவெக, சட்டத் துறை அமைச்சர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/CTR_Nirmal_Kumar.jpg",credit:"Nirmalraja",license:"CC BY-SA 4.0",link:"https://commons.wikimedia.org/wiki/File:CTR_Nirmal_Kumar.jpg"}},
  aadhav:{num:1024,slug:"aadhav-arjuna",kind:"politician",name:{en:"Aadhav Arjuna",ta:"ஆதவ் அர்ஜுனா"},detail:{en:"TVK, Public Works Minister",ta:"தவெக, பொதுப்பணித் துறை அமைச்சர்"}},
  elango:{num:1025,slug:"nr-elango",kind:"politician",name:{en:"N.R. Elango",ta:"என்.ஆர். இளங்கோ"},detail:{en:"DMK, Secretary of the Law Wing",ta:"திமுக, சட்டப் பிரிவுச் செயலாளர்"}},
  regupathy:{num:1026,slug:"s-regupathy",kind:"politician",name:{en:"S. Regupathy",ta:"எஸ். ரகுபதி"},detail:{en:"DMK MLA, former Law Minister",ta:"திமுக சட்டமன்ற உறுப்பினர், முன்னாள் சட்டத் துறை அமைச்சர்"}},
  shanmugam:{num:1027,slug:"p-shanmugam",kind:"politician",name:{en:"P. Shanmugam",ta:"பெ. சண்முகம்"},detail:{en:"CPI(M), State Secretary",ta:"சிபிஐ(எம்), மாநிலச் செயலாளர்"}},
  duraimurugan:{num:1028,slug:"duraimurugan",kind:"politician",name:{en:"Duraimurugan",ta:"துரைமுருகன்"},detail:{en:"DMK, General Secretary",ta:"திமுக, பொதுச் செயலாளர்"}},
  ed:{num:1031,slug:"enforcement-directorate",kind:"agency",name:{en:"Enforcement Directorate (ED)",ta:"அமலாக்கத் துறை"},detail:{en:"Central agency that investigates money laundering",ta:"பணமோசடி வழக்குகளை விசாரிக்கும் மத்திய அமைப்பு"}},
  tamilisai:{num:1032,slug:"tamilisai-soundararajan",kind:"politician",name:{en:"Tamilisai Soundararajan",ta:"தமிழிசை சௌந்தரராஜன்"},detail:{en:"BJP leader, former Governor of Telangana",ta:"பாஜக தலைவர், முன்னாள் தெலங்கானா ஆளுநர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Tamilisai_Soundararajan_with_her_book_%22Suvai_Migu_Theneer_Thuligal%22.jpg",credit:"Prime Minister’s Office, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:Tamilisai_Soundararajan_with_her_book_%22Suvai_Migu_Theneer_Thuligal%22.jpg"}},
  arlekar:{num:1033,slug:"rajendra-arlekar",kind:"official",name:{en:"Rajendra Arlekar",ta:"ராஜேந்திர அர்லேகர்"},detail:{en:"Governor of Tamil Nadu",ta:"தமிழ்நாடு ஆளுநர்"}},
  goyal:{num:1034,slug:"piyush-goyal",kind:"politician",name:{en:"Piyush Goyal",ta:"பியூஷ் கோயல்"},detail:{en:"BJP, Union Minister",ta:"பாஜக, மத்திய அமைச்சர்"}},
  modi:{num:1035,slug:"narendra-modi",kind:"politician",name:{en:"Narendra Modi",ta:"நரேந்திர மோடி"},detail:{en:"BJP, Prime Minister of India",ta:"பாஜக, இந்தியப் பிரதமர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/The%20official%20portrait%20of%20Shri%20Narendra%20Damodardas%20Modi.jpg",credit:"Prime Minister’s Office, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:The_official_portrait_of_Shri_Narendra_Damodardas_Modi.jpg"}},
  maduraisessions:{num:1036,slug:"first-additional-sessions-court-madurai",kind:"court",name:{en:"First Additional District and Sessions Court, Madurai",ta:"முதலாவது கூடுதல் மாவட்ட அமர்வு நீதிமன்றம், மதுரை"},detail:{en:"Trial court in the Sathankulam case",ta:"சாத்தான்குளம் வழக்கின் விசாரணை நீதிமன்றம்"}},
  nilgirissessions:{num:1037,slug:"nilgiris-district-sessions-court",kind:"court",name:{en:"Nilgiris District Sessions Court, Udhagamandalam",ta:"நீலகிரி மாவட்ட அமர்வு நீதிமன்றம், உதகமண்டலம்"},detail:{en:"Trial court in the Kodanad case",ta:"கொடநாடு வழக்கின் விசாரணை நீதிமன்றம்"}},
  cbcid:{num:1038,slug:"cb-cid-tamil-nadu",kind:"agency",name:{en:"CB-CID, Tamil Nadu Police",ta:"சிபிசிஐடி, தமிழ்நாடு காவல்துறை"},detail:{en:"Crime Branch, Criminal Investigation Department",ta:"குற்றப் புலனாய்வுத் துறை"}},
  ravisankar:{num:1039,slug:"m-ravisankar",kind:"politician",name:{en:"M. Ravisankar",ta:"எம். ரவிசங்கர்"},detail:{en:"TVK MLA from Thuraiyur, Deputy Speaker of the Tamil Nadu Assembly since May 2026",ta:"துறையூர் தவெக சட்டமன்ற உறுப்பினர், மே 2026 முதல் சட்டப்பேரவைத் துணைத் தலைவர்"}},
  annamalai:{num:1040,slug:"k-annamalai",kind:"politician",name:{en:"K. Annamalai",ta:"கே. அண்ணாமலை"},detail:{en:"Founder and chief of We The Leaders",ta:"'வி தி லீடர்ஸ்' நிறுவனர், தலைவர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/K._Annamalai_at_padayatra.jpg",credit:"TamizhanEditor",license:"CC0 1.0",link:"https://commons.wikimedia.org/wiki/File:K._Annamalai_at_padayatra.jpg"}},
  sitv:{num:1029,slug:"sit-veeramani-case",kind:"agency",name:{en:"Special Investigation Team (Veeramani case)",ta:"சிறப்புப் புலனாய்வுக் குழு (வீரமணி வழக்கு)"},detail:{en:"Four-member, all-woman team of the Tamil Nadu Police, formed on 24 Sept 2026",ta:"24 செப் 2026 அன்று அமைக்கப்பட்ட, தமிழ்நாடு காவல்துறையின் நான்கு பெண் அதிகாரிகள் கொண்ட குழு"}},
  pocsoche:{num:1030,slug:"special-pocso-court-chennai",kind:"court",name:{en:"Special Court for POCSO cases, Chennai",ta:"போக்சோ வழக்குகளுக்கான சிறப்பு நீதிமன்றம், சென்னை"},detail:{en:"Trial court for cases under the POCSO Act",ta:"போக்சோ சட்ட வழக்குகளை விசாரிக்கும் நீதிமன்றம்"}},
  saideepak:{num:1041,slug:"j-sai-deepak",kind:"lawyer",name:{en:"J. Sai Deepak",ta:"ஜே. சாய் தீபக்"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"}},
  trramesh:{num:1042,slug:"tr-ramesh",kind:"activist",name:{en:"T.R. Ramesh",ta:"டி.ஆர். ரமேஷ்"},aliases:["TR Ramesh","T R Ramesh"],detail:{en:"Temple activist · President, Temple Worshippers Society",ta:"கோயில் உரிமைகள் செயற்பாட்டாளர் · கோயில் வழிபாட்டாளர் சங்கத் தலைவர்"}},
  hrce:{num:1043,slug:"hindu-religious-and-charitable-endowments-department-tamil-nadu",kind:"agency",name:{en:"Hindu Religious and Charitable Endowments Department, Tamil Nadu",ta:"தமிழ்நாடு இந்து சமய அறநிலையத் துறை"},aliases:["HR&CE Department","HR&CE","Hindu Religious and Charitable Endowments Department"],detail:{en:"Tamil Nadu government department responsible for the administration of Hindu religious institutions and endowments",ta:"இந்து சமய அறநிலையங்கள் மற்றும் கோயில் நிர்வாகத்துக்குப் பொறுப்பான தமிழ்நாடு அரசுத் துறை"}}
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
  fir:{n:"Tamil Nadu Directorate of Vigilance and Anti-Corruption — official FIR",u:"https://www.dvac.tn.gov.in/pdf/FIR/2026/04-2026%20CC%20V.pdf"},
  nie24:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/24/tamil-nadu-procurement-policy-to-buy-books-for-libraries-not-followed-in-last-three-years"},
  ll25:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tn-library-scam-ips-officer-asked-submit-periodical-status-reports-559995"},
  etv20:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/tamil-nadu-library-book-procurement-row-madurai-bench-of-madras-hc-issues-notices-to-three-ias-officers-enn26112006333"},
  karurDec7:{n:"TV9 Tamil",u:"https://www.tv9tamilnews.com/tamil-nadu/karur-stampede-case-cbi-likely-to-file-chargesheet-today-or-tomorrow-in-trichy-court-125700.html"},
  sathankulamJul16:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Jul/16/sathankulam-custodial-death-case-madras-hc-permits-death-row-convict-to-argue-appeal"},
  sathankulamAug24:{n:"Daily Thanthi",u:"https://www.dailythanthi.com/amp/story/news/tamilnadu/court-grants-permission-to-raghu-ganeshsentenced-to-death-in-the-sathankulam-caseto-attend-his-fathers-funeral"},
};

var STORIES = [
 {
  id:"library-books", added:"2026-12-06", uid:"TN-2026-001", slug:"fake-ai-books-public-libraries", scope:"tn", district:"statewide", status:"court", court:"madurai",
  nextHearingText:{en:"The Madurai Bench contempt matter was adjourned by four weeks from 20 November; the exact next listing date has not been independently confirmed. In the separate Chennai petition, Justice V. Lakshminarayanan has listed the next hearing for 10 December, by when IPS officer G. Venkataraman is to report on the library purchases, according to Dinamalar.",ta:"மதுரைக் கிளையின் அவமதிப்பு வழக்கு 20 நவம்பரிலிருந்து நான்கு வாரங்களுக்கு ஒத்திவைக்கப்பட்டது; அடுத்த விசாரணைத் தேதி தனியாக உறுதிப்படுத்தப்படவில்லை. தனியான சென்னை மனுவின் அடுத்த விசாரணையை நீதிபதி வி. லட்சுமிநாராயணன் டிசம்பர் 10-க்குப் பட்டியலிட்டுள்ளார்; அதற்குள் ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமன் நூல் கொள்முதல் குறித்து அறிக்கை அளிக்க வேண்டும் (தினமலர் செய்தியின்படி)."},
  title:{en:"Fake and AI-generated books in Tamil Nadu's public libraries",ta:"தமிழ்நாடு பொது நூலகங்களில் போலி, AI மூலம் உருவாக்கப்பட்ட நூல்கள்"},
  summary:{en:"Tamil Nadu’s DVAC is investigating alleged irregularities in public-library book procurement, including books with fictitious author names, questionable ISBNs and misleading or copied content. Its 15 November FIR says 1,857 books were ordered from two publishers for Periyar Arivulagam in February 2026, received later that month and in March, and that ₹1.74 crore was paid to the publishers for supplies across multiple libraries. The political dispute includes claims about when books were stamped or entered into libraries; those dates should not be treated as proof of when purchase orders were placed or deliveries made. The Madurai Bench is hearing a contempt petition, while a separate Chennai petition is monitoring the criminal investigation.",ta:"பொது நூலகங்களுக்கான நூல் கொள்முதலில், கற்பனையான ஆசிரியர் பெயர்கள், சந்தேகத்துக்குரிய ISBN எண்கள், தவறான அல்லது நகலெடுக்கப்பட்ட உள்ளடக்கம் உள்ளிட்ட முறைகேடுகள் நடந்ததாகக் கூறப்படுவதை தமிழ்நாடு லஞ்ச ஒழிப்புத் துறை விசாரிக்கிறது. நவம்பர் 15ஆம் தேதி பதிவு செய்யப்பட்ட அதன் முதல் தகவல் அறிக்கையின்படி, பெரியார் அறிவுலகத்திற்காக இரண்டு பதிப்பகங்களிடமிருந்து 2026 பிப்ரவரியில் 1,857 நூல்கள் ஆர்டர் செய்யப்பட்டு, அதே மாதத்திலும் மார்ச் மாதத்திலும் பெறப்பட்டன; பல நூலகங்களுக்கு வழங்கப்பட்ட நூல்களுக்காக ₹1.74 கோடி செலுத்தப்பட்டதாகவும் கூறுகிறது. நூல்கள் நூலகத்தில் முத்திரையிடப்பட்ட அல்லது பதிவுசெய்யப்பட்ட தேதிகள் குறித்து அரசியல் விவாதம் உள்ளது; அவற்றை கொள்முதல் ஆணை அல்லது விநியோகத் தேதிக்கான சான்றாகக் கருதக்கூடாது. மதுரைக் கிளையில் அவமதிப்பு மனு விசாரிக்கப்படுகிறது; தனியான சென்னை மனுவில் குற்றவியல் விசாரணை கண்காணிக்கப்படுகிறது."},
    notice:{en:"The allegations concern procurement, authorship, ISBNs, content and possible use of AI. They remain matters for investigation and court proceedings; the existence of an FIR, interim directions or contempt notices does not establish criminal guilt. Political claims about which administration was responsible are disputed. A book being AI-assisted is not by itself proof of fraud; the relevant questions include false attribution, fabricated content, procurement compliance and misuse of public funds."},
  nextStepText:{en:"Two developments need checking next: whether IPS officer G. Venkataraman's first status report is placed before the Chennai bench at the hearing listed for 10 December (per Dinamalar), and the exact listing and orders in the Madurai Bench contempt matter adjourned by four weeks from 20 November. Also verify whether the State has issued the promised binding procurement Government Order and filed the requested white paper and library-cess accounts."},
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
    sources:[S.bs,S.fir]},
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
    text:{en:"The Madurai Bench issues contempt notices to School Education Department Principal Secretary Chandra Mohan and former Director of Public Libraries Jayanthi over alleged non-compliance with its earlier procurement-transparency directions. The notices are part of contempt proceedings; they are not findings of criminal guilt.",ta:"கொள்முதல் வெளிப்படைத்தன்மை குறித்த முந்தைய உத்தரவுகளைப் பின்பற்றவில்லை என்ற குற்றச்சாட்டில், பள்ளிக் கல்வித் துறை முதன்மைச் செயலாளர் சந்திர மோகன் மற்றும் முன்னாள் பொது நூலக இயக்குநர் ஜெயந்தி ஆகியோருக்கு மதுரைக் கிளை நீதிமன்ற அவமதிப்பு நோட்டீஸ் அனுப்புகிறது. இவை அவமதிப்பு நடவடிக்கையின் ஒரு பகுதி; குற்றவியல் குற்றம் நிரூபிக்கப்பட்டதாகாது."},
    result:{en:"The contempt matter was adjourned by four weeks. The exact next listing date should be checked against the court cause list.",ta:"அவமதிப்பு வழக்கு நான்கு வாரங்களுக்கு ஒத்திவைக்கப்பட்டது. அடுத்த விசாரணைத் தேதியை நீதிமன்ற வழக்குப் பட்டியலில் சரிபார்க்க வேண்டும்."},
    sources:[S.ll20,S.etv20]},
   {n:18,date:"2026-11-24",type:"court",person:"mhc",
    text:{en:"In the separate Chennai petition filed by DMK Legal Wing joint secretary I. Paranthaman, the State told the High Court that the book-procurement policy had not been followed for three years. DVAC told the court that ₹1.74 crore had been paid to four publishers, including Agal Vilakku and Phoenix, and that ₹20.20 lakh in their bank accounts had been frozen. Investigators had seized records and directed libraries to remove books supplied by the publishers.",ta:"திமுக சட்டப் பிரிவு இணைச் செயலாளர் ஐ. பரந்தாமன் தாக்கல் செய்த தனியான சென்னை மனுவில், கடந்த மூன்று ஆண்டுகளாக நூல் கொள்முதல் கொள்கை பின்பற்றப்படவில்லை என அரசு உயர் நீதிமன்றத்தில் தெரிவித்தது. அகல் விளக்கு, ஃபீனிக்ஸ் உள்ளிட்ட நான்கு பதிப்பகங்களுக்கு ₹1.74 கோடி செலுத்தப்பட்டதாகவும், அவற்றின் வங்கிக் கணக்குகளில் ₹20.20 லட்சம் முடக்கப்பட்டதாகவும் லஞ்ச ஒழிப்புத் துறை நீதிமன்றத்தில் தெரிவித்தது. விசாரணையாளர்கள் ஆவணங்களைக் கைப்பற்றியிருந்தனர்; அந்தப் பதிப்பகங்கள் வழங்கிய நூல்களை அகற்ற நூலகங்களுக்கு அறிவுறுத்தப்பட்டிருந்தது."},
    sources:[S.nie24]},
   {n:19,date:"2026-11-25",type:"court",person:"mhc",
    text:{en:"In the same Chennai criminal-investigation monitoring petition, Justice V. Lakshminarayan asked senior IPS officer G. Venkataraman to examine the case materials and submit periodic status reports. The DVAC Director was directed to cooperate, and the first report was sought within two weeks. The court also examined three books placed before it; the judge said their contents raised concerns and that AI generation was a possibility, not a proven finding.",ta:"அதே சென்னை குற்றவியல் விசாரணை கண்காணிப்பு மனுவில், வழக்கு ஆவணங்களை ஆய்வு செய்து அவ்வப்போது நிலை அறிக்கைகள் சமர்ப்பிக்க மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமனை நீதிபதி வி. லட்சுமிநாராயணன் கேட்டுக்கொண்டார். லஞ்ச ஒழிப்புத் துறை இயக்குநர் ஒத்துழைக்க வேண்டும் என்றும், முதல் அறிக்கை இரண்டு வாரங்களுக்குள் சமர்ப்பிக்கப்பட வேண்டும் என்றும் உத்தரவிடப்பட்டது. நீதிமன்றத்தில் வைக்கப்பட்ட மூன்று நூல்களையும் நீதிபதி ஆய்வு செய்து, அவற்றின் உள்ளடக்கம் கவலை அளிப்பதாகவும் AI மூலம் உருவாக்கப்பட்டிருக்கலாம் என்றும் குறிப்பிட்டார்; அது நிரூபிக்கப்பட்ட முடிவு அல்ல."},
    sources:[S.ll25]},
   {n:20,date:"2026-11-26",type:"court",mentions:["mohan","dvac"],
    text:{en:"Special court judge L.S. Sathyamoorthy grants the DVAC three days' police custody of publisher R. Mohan, arrested on 16 November, for questioning. He remains an accused; nothing has been proven.",ta:"16 நவம்பர் அன்று கைது செய்யப்பட்ட பதிப்பாளர் ஆர். மோகனை விசாரிக்க, லஞ்ச ஒழிப்புத் துறைக்கு மூன்று நாள் காவல் அனுமதியைச் சிறப்பு நீதிமன்ற நீதிபதி எல்.எஸ். சத்தியமூர்த்தி வழங்குகிறார். அவர் குற்றம் சாட்டப்பட்டவர் மட்டுமே; எதுவும் நிரூபிக்கப்படவில்லை."},
    sources:[{n:"Oneindia Tamil",u:"https://tamil.oneindia.com/news/chennai/court-grants-police-custody-of-agal-vilakku-publisher-mohan-in-book-procurement-scam-case-848425.html"}]}
  ],
  questions:[
   {status:"open",q:{en:"What do the purchase orders, delivery records, payment records and later library-stamp dates show—and how do they differ across the libraries?",ta:"கொள்முதல் ஆணைகள், விநியோகப் பதிவுகள், பணம் செலுத்திய பதிவுகள், பின்னர் நூலக முத்திரை தேதிகள் ஆகியவை என்ன காட்டுகின்றன? வெவ்வேறு நூலகங்களில் அவை எவ்வாறு மாறுகின்றன?"}},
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
  hinduTamil:{n:"Hindu Tamil Thisai",u:"https://www.hindutamil.in/amp/story/story/news/tamilnadu/karur-stampede-cbi-files-charge-sheet-with-supreme-court-monitored-committee"},
  dinamani:{n:"Dinamani",u:"https://www.dinamani.com/tamilnadu/2026/Dec/02/karur-stampede-charge-sheet-ready-to-be-filed-in-court-on-dec-7"},
  scOrder:{n:"Supreme Court of India",u:"https://api.sci.gov.in/supremecourt/2025/58048/58048_2025_4_1501_64960_Judgement_13-Oct-2025.pdf"},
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
  nextStepText:{en:"The next step is to verify whether the CBI actually filed the chargesheet in the Tiruchirappalli court. Reports on the morning of 7 December said filing was expected on 7 or 8 December, but the 7 December report also said the case was not listed that day. The filing had still not been confirmed by any report or official statement found by 8 December; Dinamalar reported that the CBI planned to file the chargesheet in the Tiruchirappalli Chief Judicial Magistrate Court by 12 December.",ta:"திருச்சி நீதிமன்றத்தில் சிபிஐ உண்மையில் குற்றப்பத்திரிகை தாக்கல் செய்ததா என்பதை உறுதிப்படுத்துவதே அடுத்த கட்டம். டிசம்பர் 7 காலை வெளியான செய்திகள் 7 அல்லது 8ஆம் தேதி தாக்கல் செய்யப்படலாம் என்றன; அதே நாளில் வழக்கு பட்டியலில் இல்லை என்றும் ஒரு செய்தி குறிப்பிட்டது. இந்தப் புதுப்பிப்புக்காகச் சரிபார்த்த ஆதாரங்களில் தாக்கல் உறுதிப்படுத்தப்படவில்லை."},
  title:{en:"Karur stampede at a TVK rally: 41 dead, CBI probe",ta:"தவெக பேரணியில் கரூர் கூட்ட நெரிசல்: 41 பேர் உயிரிழப்பு, சிபிஐ விசாரணை"},
  summary:{en:"On 27 September 2025, 41 people, including nine children, died in a crush at a TVK rally in Karur addressed by Vijay, who is now Chief Minister. The Supreme Court transferred the probe to the CBI and appointed a supervisory committee led by a retired judge. The Madras High Court quashed government job orders for victims' families; the Supreme Court later stayed that ruling, with the final decision pending. The CBI has completed its investigation and reportedly submitted its chargesheet to the supervisory committee; filing in the trial court was still unconfirmed as of 7 December.",ta:"27 செப்டம்பர் 2025 அன்று, தற்போதைய முதலமைச்சர் விஜய் உரையாற்றிய கரூர் தவெக பேரணியில் ஏற்பட்ட கூட்ட நெரிசலில் ஒன்பது குழந்தைகள் உட்பட 41 பேர் உயிரிழந்தனர். விசாரணையை சிபிஐக்கு மாற்றி, ஓய்வுபெற்ற நீதிபதி தலைமையிலான மேற்பார்வைக் குழுவை உச்ச நீதிமன்றம் அமைத்தது. உயிரிழந்தோரின் குடும்பங்களுக்கு அரசு வேலை வழங்கிய உத்தரவுகளை சென்னை உயர் நீதிமன்றம் ரத்து செய்தது; பின்னர் அந்தத் தீர்ப்புக்கு உச்ச நீதிமன்றம் இடைக்காலத் தடை விதித்தது. இறுதி முடிவு இன்னும் நிலுவையில் உள்ளது. சிபிஐ விசாரணையை முடித்து, குற்றப்பத்திரிகையை மேற்பார்வைக் குழுவிடம் சமர்ப்பித்ததாகச் செய்திகள் தெரிவிக்கின்றன; டிசம்பர் 7 நிலவரப்படி விசாரணை நீதிமன்றத்தில் தாக்கல் செய்தது உறுதிப்படுத்தப்படவில்லை."},
    notice:{en:"The CBI investigation and any chargesheet must be distinguished from a court finding of guilt. The reported 7 December filing date was not officially confirmed in the reports checked that morning. Do not infer that any named person is an accused, or that the chargesheet has been filed, until the court record or an official agency statement is available."},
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
    sources:[K.scOrder,K.llCbi,K.air,K.mano,K.oneindia]},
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
    text:{en:"Reports say the CBI has completed its investigation and prepared a chargesheet. At this stage, reports described submission to the Supreme Court-appointed supervisory committee for review before the next court step; the expected date for filing in the Tiruchirappalli court was reported as 7 December, but was not an official confirmation.",ta:"சிபிஐ விசாரணையை முடித்து குற்றப்பத்திரிகையைத் தயாரித்துள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. இந்தக் கட்டத்தில், அடுத்த நீதிமன்ற நடவடிக்கைக்கு முன் உச்ச நீதிமன்றம் நியமித்த மேற்பார்வைக் குழுவின் ஆய்வுக்காக அது சமர்ப்பிக்கப்படும் எனச் செய்திகள் கூறின. திருச்சி நீதிமன்றத்தில் டிசம்பர் 7 அன்று தாக்கல் செய்யப்படும் என எதிர்பார்க்கப்பட்டாலும், அது அதிகாரப்பூர்வ உறுதிப்படுத்தல் அல்ல."},
    sources:[K.em,K.avenue]},
    {n:17,date:"2026-12-03",type:"document",person:"cbi",
      text:{en:"Hindu Tamil and Dinamani reported that the CBI had submitted its chargesheet to the Supreme Court-appointed supervisory committee, headed by retired Justice Ajay Rastogi. They said filing before the Chief Judicial Magistrate Court in Tiruchirappalli was still expected. Submission to the supervisory committee should not be confused with filing in the trial court."},
      sources:[K.hinduTamil,K.dinamani]},
    {n:16,date:"2026-12-07",type:"document",
      text:{en:"TV9 Tamil reported on the morning of 7 December that the CBI was expected to file its chargesheet in the Tiruchirappalli court either that day or the following day. The report also said the case was not listed in that day's court schedule and described online filing as a possibility. The filing itself was not independently confirmed in the reports checked for this update; the expected date must not be treated as proof that the chargesheet was filed."},
      sources:[S.karurDec7]},
    {n:18,date:"2026-09-27",type:"reaction",person:"vijay",
      text:{en:"At the first anniversary of the Karur rally stampede, bereaved families gathered at a memorial near the bus stand and paid tribute to those who died. The New Indian Express reported that relatives continued to describe grief and unanswered questions despite receiving financial assistance; some called for justice and closure. The Times of India also reported that Chief Minister C. Joseph Vijay described the incident as a wound that did not heal and a pain that did not fade. Karur MP S. Jothimani said the families' grief remained unresolved. These are reported family and political responses, not a survey of public opinion."},
      sources:[{n:"The New Indian Express — one year on, victims' families still seek answers, 28 September 2026",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Sep/28/one-year-on-karur-victims-kin-still-wait-for-answers"},{n:"The Times of India — first anniversary remembrance and family accounts, 27 September 2026",u:"https://timesofindia.indiatimes.com/city/trichy/a-year-on-kin-of-karur-stampede-victims-left-with-unanswered-questions/articleshow/134524712.cms"}],
      publicReaction:{intensity:8.0,emotions:{anger:4.5,anticipation:5.0,joy:0.0,trust:2.5,fear:3.0,surprise:1.5,sadness:9.5,disgust:2.5},basis:"Qualitative coding of bereaved families' statements and the first-anniversary memorial reported by The New Indian Express and The Times of India, 27–28 September 2026; not a representative poll.",evidence:"Families gathered for a memorial and described continuing grief, unanswered questions and a need for justice and closure. One parent said the loss continued to weigh on the family; another said the tragedy should never happen again and that justice should prevail. The accounts support a high sadness signal and a continuing demand for accountability, but do not justify generalising these emotions to every resident or all people following the case."}}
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
  verdTp27:{n:"Verdictum",u:"https://www.verdictum.in/supreme-court/asks-trustees-thiruparankundram-temple-appear-person-1626610"},
  cnbcSai:{n:"CNBC-TV18",u:"https://www.youtube.com/watch?v=0mXAyeUu4ag"},
  tnmTrustees:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sc-orders-deepathoon-lamp-to-be-lit-at-thiruparankundram-on-nov-28-suspends-temple-trustees"},
  nieTrustees:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Nov/27/sc-orders-deepathoon-lamp-lighting-on-nov-28-suspends-temple-trustees"},
  scOrder27:{n:"Supreme Court of India — order dated 27 November 2026",u:"https://api.sci.gov.in/supremecourt/2025/70554/70554_2025_11_60_76494_Order_27-Nov-2026.pdf"}
};
STORIES.push({
  id:"thiruparankundram-lamp", added:"2026-12-07", uid:"TN-2026-004", slug:"thiruparankundram-deepathoon-lamp-dispute", scope:"tn", district:"madurai", status:"court", court:"sc",
  nextStepText:{en:"Supreme Court, 9 Dec 2026: hearing on the dargah committee's application about its Urs, which begins on 10 December. Supreme Court, 15 Dec 2026: contempt hearing. The suspended trustees, the Chief Secretary, the DGP, the Madurai Collector and the temple's Executive Officer have been told to appear in person, according to Verdictum. The final hearing on the appeals is still to come.",ta:"உச்ச நீதிமன்றம், 9 டிச 2026: டிசம்பர் 10 அன்று தொடங்கும் உரூஸ் விழா தொடர்பான தர்கா குழுவின் மனு மீது விசாரணை. உச்ச நீதிமன்றம், 15 டிச 2026: அவமதிப்பு வழக்கு விசாரணை. பணியிடைநீக்கம் செய்யப்பட்ட அறங்காவலர்கள், தலைமைச் செயலாளர், காவல்துறைத் தலைமை இயக்குநர், மதுரை ஆட்சியர், கோயில் செயல் அலுவலர் ஆகியோர் நேரில் ஆஜராக வேண்டும் என வெர்டிக்டம் தெரிவிக்கிறது. மேல்முறையீடுகளின் இறுதி விசாரணை இன்னும் நடைபெறவில்லை."},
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
   {n:13,date:"2026-11-27",type:"reaction",person:"saideepak",
    text:{en:"The composition and eligibility of the temple's newly appointed Board of Trustees become a separate point of dispute. In the Supreme Court hearing, Senior Advocate J. Sai Deepak argues that the trustees were statutory appointments made by the State under the Tamil Nadu HR&CE Act on 13 November, only eleven days before the festival, and that the temple board was not independent of the government. In a CNBC-TV18 interview the same day, he responds to a question about reports concerning one trustee's religious affiliation and calls for the trustees' removal and prosecution of those responsible for the appointments. Separately, Solicitor General Tushar Mehta tells the Court that the appointees were not believers, according to contemporaneous court reporting.",ta:"கோயிலின் புதிதாக நியமிக்கப்பட்ட அறங்காவலர் குழுவின் அமைப்பும் தகுதியும் தனி சர்ச்சையாகின்றன. உச்ச நீதிமன்ற விசாரணையில், தமிழ்நாடு இந்து சமய அறநிலையச் சட்டத்தின் கீழ் நவம்பர் 13 அன்று — திருவிழாவுக்கு பதினொரு நாட்களுக்கு முன்பு — அரசு அறங்காவலர்களை நியமித்ததாகவும், கோயில் குழு அரசிலிருந்து சுயாதீனமானதல்ல என்றும் மூத்த வழக்கறிஞர் ஜே. சாய் தீபக் வாதிடுகிறார். அதே நாளில் CNBC-TV18 நேர்காணலில், ஓர் அறங்காவலரின் மத அடையாளம் குறித்த செய்திகளைப் பற்றிய கேள்விக்குப் பதிலளித்த அவர், அறங்காவலர்களை நீக்கவும் நியமனத்துக்குப் பொறுப்பானவர்களை வழக்குத் தொடரவும் கோருகிறார். தனியாக, நியமிக்கப்பட்டவர்கள் நம்பிக்கையாளர்கள் அல்ல எனச் சொலிசிட்டர் ஜெனரல் துஷார் மேத்தா நீதிமன்றத்தில் தெரிவித்ததாக அன்றைய செய்தி அறிக்கைகள் கூறுகின்றன."},
    sides:[{side:{en:"J. Sai Deepak, counsel for a petitioner",ta:"மனுதாரர் தரப்பு வழக்கறிஞர் ஜே. சாய் தீபக்"},text:{en:"Argued that the trustees were State appointees under the HR&CE Act and questioned the reported religious affiliation of one trustee in a separate interview."}},{side:{en:"Solicitor General Tushar Mehta",ta:"சொலிசிட்டர் ஜெனரல் துஷார் மேத்தா"},text:{en:"Told the Supreme Court that the trustees were not believers, as reported by The New Indian Express and Verdictum."}},{side:{en:"What the Court decided",ta:"நீதிமன்றம் எடுத்த முடிவு"},text:{en:"The Supreme Court suspended the Board in the contempt proceedings over the alleged non-compliance with its 20 November order. The 27 November order does not make a finding about any trustee's religion or decide an individual's eligibility on that ground."}}],
    sources:[W.cnbcSai,W.tnmTrustees,W.nieTrustees,W.verdTp27,W.scOrder27]},
   {n:9,date:"2026-11-27",type:"court",person:"sc",
    text:{en:"The Supreme Court calls the failure flagrant disobedience. It suspends the temple trustees, appoints retired judges S. Vaidyanathan and V. Parthiban as receivers, hands security of the hill to the CRPF, issues contempt notices to the Chief Secretary, the DGP, the Madurai Collector and temple authorities, and orders the lamp lit on 28 November, with devotees kept at least 50 metres from the dargah.",ta:"இது வெளிப்படையான உத்தரவு மீறல் என உச்ச நீதிமன்றம் கூறுகிறது. கோயில் அறங்காவலர்களை இடைநீக்கம் செய்து, ஓய்வுபெற்ற நீதிபதிகள் எஸ். வைத்தியநாதன், வி. பார்த்திபன் ஆகியோரைப் பொறுப்பாளர்களாக நியமிக்கிறது. மலையின் பாதுகாப்பைச் சிஆர்பிஎஃப்பிடம் ஒப்படைக்கிறது; தலைமைச் செயலாளர், டிஜிபி, மதுரை ஆட்சியர், கோயில் அதிகாரிகளுக்கு அவமதிப்பு நோட்டீஸ் அனுப்புகிறது. தர்காவிலிருந்து குறைந்தது 50 மீட்டர் தொலைவில் பக்தர்களை வைத்து நவம்பர் 28 அன்று தீபம் ஏற்ற உத்தரவிடுகிறது."},
    result:{en:"Contempt notices are not a finding of guilt.",ta:"அவமதிப்பு நோட்டீஸ் குற்றம் உறுதி செய்யப்பட்டதாகப் பொருளல்ல."},
    sources:[W.lawlexTp,W.wireTp27,W.verdTp27]},
   {n:10,date:"2026-11-28",type:"event",
    text:{en:"The lamp is lit at the pillar under the receivers' supervision and CRPF security, and the event passes off peacefully.",ta:"பொறுப்பாளர்களின் கண்காணிப்பிலும் சிஆர்பிஎஃப் பாதுகாப்பிலும் தூணில் தீபம் ஏற்றப்படுகிறது; நிகழ்வு அமைதியாக நடைபெறுகிறது."},
    sources:[W.dhTp28]},
   {n:11,date:"2026-12-06",type:"reaction",person:"modi",role:{en:"Prime Minister, BJP",ta:"பிரதமர், பாஜக"},
    text:{en:"Prays at the Thiruparankundram temple, thanks the Supreme Court and says his government will work for a permanent solution. The May 17 Movement holds black flag protests in Chennai against the visit.",ta:"திருப்பரங்குன்றம் கோயிலில் வழிபட்டு, உச்ச நீதிமன்றத்துக்கு நன்றி தெரிவித்து, நிரந்தரத் தீர்வுக்குத் தனது அரசு முயலும் என்கிறார். அவரது வருகைக்கு எதிராக மே 17 இயக்கம் சென்னையில் கருப்புக்கொடிப் போராட்டம் நடத்துகிறது."},
    sources:[W.ibModi,W.wireModi,W.tnmProtest,{n:"The Week — residents, traders and political reactions",u:"https://www.theweek.in/news/india/2026/12/05/explainer-thiruparankundram-temple-deepathoon-dispute.html"}],
    publicReaction:{intensity:6.3,emotions:{anger:6.5,anticipation:4.0,joy:4.5,trust:3.0,fear:5.5,surprise:4.0,sadness:3.0,disgust:3.0},basis:"Qualitative coding of reported responses in The Week (5 December 2026) and The News Minute (6 December 2026); not a representative poll.",evidence:"The reports describe sharply different reactions: some devotees celebrated the lamp lighting; May 17 Iyakkam staged a black-flag protest against the Prime Minister’s visit; and residents and local traders expressed concern that political contestation and heavy security could damage longstanding communal harmony. The Week also records residents who supported the ritual but worried about the effect on local peace. These are specific reported voices and organised actions, not a measure of all residents or either religious community."}},
   {n:12,date:"2026-12-07",type:"reaction",person:"stalin",mentions:["vijay","modi"],role:{en:"DMK president",ta:"திமுக தலைவர்"},
    text:{en:"In a post on X, he says it was not proper for the Prime Minister to comment on a matter pending before the Supreme Court, and asks when Chief Minister Vijay will state the TVK government's position on Thiruparankundram and on delimitation. VCK leader Thol. Thirumavalavan questions the timing of the visit, after the Karthigai festival, and says it could revive disputes over the dargah; VCK's Vanni Arasu accuses the BJP of using religious symbols to divide people.",ta:"உச்ச நீதிமன்றத்தில் நிலுவையில் உள்ள விவகாரம் குறித்துப் பிரதமர் கருத்து தெரிவித்தது முறையல்ல என எக்ஸ் தளப் பதிவில் கூறும் அவர், திருப்பரங்குன்றம், தொகுதி மறுவரையறை குறித்து தவெக அரசின் நிலைப்பாட்டை முதலமைச்சர் விஜய் எப்போது தெரிவிப்பார் எனக் கேட்கிறார். கார்த்திகைத் திருநாள் முடிந்த பிறகு நடந்த இந்தப் பயணத்தின் நேரத்தைக் கேள்வி எழுப்பும் விசிக தலைவர் தொல். திருமாவளவன், இது தர்கா தொடர்பான சர்ச்சைகளை மீண்டும் கிளப்பக்கூடும் என்கிறார்; மதச் சின்னங்களைப் பயன்படுத்தி மக்களைப் பிரிப்பதாக விசிகவின் வன்னி அரசு பாஜகவைக் குற்றம் சாட்டுகிறார்."},
    sources:[{n:"Vikatan",u:"https://www.vikatan.com/government-and-politics/stalin-slams-cm-vijay-for-thiruparankundram-issue-and-delimitation"},{n:"Dainik Jagran",u:"https://english.dainikjagranmpcg.com/national/pm-modi-conducts-aerial-darshan-of-deepathoon-promises-permanent-solution/article-49463"}]},
   {n:14,date:"2026-12-07",type:"event",
    text:{en:"A peace meeting called by the Madurai district administration at the Thirumangalam RDO office, with police, CRPF and dargah representatives, ends without agreement on the dargah's plan to hoist its flag on the Kallathi tree on the hill on the night of 10 December, at the start of its annual Urs. Officials reportedly said the flag should not be tied to the disputed tree without permission from the authorities concerned; the dargah says the custom is centuries old and that it will seek the Collector's permission. Hindu Makkal Katchi and other Hindu groups oppose the plan, saying the tree is the temple's sacred tree, and have petitioned the court-appointed receivers.",ta:"மதுரை மாவட்ட நிர்வாகம் திருமங்கலம் வருவாய்க் கோட்டாட்சியர் அலுவலகத்தில் காவல்துறை, மத்திய ரிசர்வ் காவல் படை, தர்கா பிரதிநிதிகளுடன் நடத்திய அமைதிக் கூட்டம் உடன்பாடின்றி முடிகிறது. ஆண்டு உரூஸ் விழாவின் தொடக்கமாக டிசம்பர் 10 இரவு மலையில் உள்ள கல்லத்தி மரத்தில் கொடியேற்ற தர்கா திட்டமிட்டுள்ளது. உரிய அதிகாரிகளின் அனுமதியின்றி சர்ச்சைக்குரிய மரத்தில் கொடி கட்டக் கூடாது என அதிகாரிகள் கூறியதாகத் தெரிகிறது. இந்த வழக்கம் நூற்றாண்டுகள் பழமையானது என்றும், ஆட்சியரிடம் அனுமதி கோரப்போவதாகவும் தர்கா தரப்பு கூறுகிறது. அந்த மரம் கோயிலின் தல விருட்சம் எனக் கூறி இந்து மக்கள் கட்சி உள்ளிட்ட இந்து அமைப்புகள் இத்திட்டத்தை எதிர்க்கின்றன; நீதிமன்றம் நியமித்த நிர்வாகிகளிடம் மனு அளித்துள்ளன."},
    sources:[{n:"India.com",u:"https://www.india.com/news/india/after-deepam-row-thiruparankundram-hill-sees-fresh-tension-over-dargahs-flag-hoisting-plan-on-kallathi-tree-8551258/"}]},
   {n:15,date:"2026-12-08",type:"court",person:"sc",mentions:["ahmadi"],
    text:{en:"Senior Advocate Huzefa Ahmadi, for the Sikandar Badusha Dargah committee, mentions an application before Justices Aravind Kumar and Vipul M. Pancholi seeking directions that the Urs starting on 10 December be held without obstruction. He says the CRPF referred the dargah to the Archaeological Survey of India for permission to hoist its flag, and that the court's 20 November order said the dargah's religious functions should not be obstructed. The bench agrees to hear the application on 9 December, Dynamite News reports.",ta:"சிக்கந்தர் பாதுஷா தர்கா நிர்வாகக் குழுவுக்காக மூத்த வழக்கறிஞர் ஹுசேஃபா அஹமதி, நீதிபதிகள் அரவிந்த் குமார், விபுல் எம். பஞ்சோலி அமர்வில் ஒரு மனுவைக் குறிப்பிடுகிறார். டிசம்பர் 10 அன்று தொடங்கும் உரூஸ் விழா தடையின்றி நடக்க உத்தரவிட வேண்டும் என அது கோருகிறது. கொடியேற்ற அனுமதிக்கு இந்தியத் தொல்லியல் துறையை அணுகுமாறு மத்திய ரிசர்வ் காவல் படை கூறியதாகவும், தர்காவின் மதச் சடங்குகளுக்குத் தடை கூடாது என நவம்பர் 20 உத்தரவு கூறியதாகவும் அவர் வாதிடுகிறார். மனுவை டிசம்பர் 9 அன்று விசாரிக்க அமர்வு ஒப்புக்கொண்டதாக டைனமைட் நியூஸ் தெரிவிக்கிறது."},
    sources:[{n:"Dynamite News",u:"https://www.dynamitenews.com/national/supreme-court-thiruparankundram-dargah-urs-december-9"}]},
    {n:16,date:"2026-12-11",type:"reaction",
      text:{en:"Following the Supreme Court's 10 December order restricting flag-hoisting at the disputed site, the dargah management kept the ceremonial flag inside the mosque. The Times of India reported that a sit-in at the foothills mosque entered its second day and that worshippers gathered outside mosques across Tamil Nadu after Friday prayers, raising slogans and displaying placards against the verdict. The New Indian Express had reported the statewide protest call on 10 December. These are documented actions by participating organisations and worshippers, not evidence of the views of all Muslims or residents."},
      sources:[{n:"The Times of India — statewide protests and sit-in, 11 December 2026",u:"https://timesofindia.indiatimes.com/city/madurai/dargah-urges-tn-govt-to-seek-review-of-sc-order/articleshow/136662800.cms"},{n:"The New Indian Express — protest call, 10 December 2026",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/10/thirupparankundram-row-mosques-across-tamil-nadu-to-stage-protests-after-friday-prayers"}],
      publicReaction:{intensity:7.0,emotions:{anger:7.5,anticipation:5.0,joy:0.0,trust:2.5,fear:2.5,surprise:3.0,sadness:3.0,disgust:3.5},basis:"Qualitative coding of reported organised protests and the dargah management's public response in The Times of India (11 December 2026) and The New Indian Express (10 December 2026); not a representative survey.",evidence:"The reports document a statewide protest call, worshippers gathering outside mosques after Friday prayers with slogans and placards opposing the ruling, and a continuing sit-in at the foothills mosque. The dargah secretary called for government intervention and said the agitation would continue until judicial relief was secured. These actions support a strong, organised expression of anger and opposition among participating groups; they do not establish the views of all Muslims, Hindus or Thiruparankundram residents."}}
  ],
  questions:[
   {status:"open",q:{en:"What will the Supreme Court finally decide on whether the pillar is a Deepathoon and who owns that part of the hill?",ta:"அந்தத் தூண் தீபத்தூணா, மலையின் அந்தப் பகுதி யாருக்குச் சொந்தம் என்பதில் உச்ச நீதிமன்றம் இறுதியாக என்ன முடிவு செய்யும்?"}},
   {status:"open",q:{en:"Will the contempt proceedings lead to action against any official?",ta:"அவமதிப்பு நடவடிக்கைகள் எந்த அதிகாரி மீதாவது நடவடிக்கைக்கு வழிவகுக்குமா?"}},
   {status:"open",q:{en:"Will the dargah be allowed to hoist its flag on the Kallathi tree for its Urs, and on whose permission?",ta:"உரூஸ் விழாவுக்குக் கல்லத்தி மரத்தில் கொடியேற்ற தர்காவுக்கு அனுமதி கிடைக்குமா, யார் அனுமதி தருவார்கள்?"},note:{en:"The Supreme Court is to hear the dargah committee's application on 9 Dec.",ta:"தர்கா குழுவின் மனுவை உச்ச நீதிமன்றம் டிச 9 அன்று விசாரிக்க உள்ளது."}},
   {status:"open",q:{en:"Who decided not to light the lamp on 24 November, the trustees or the government?",ta:"நவம்பர் 24 அன்று தீபம் ஏற்ற வேண்டாம் என முடிவு செய்தது அறங்காவலர்களா, அரசா?"}},
   {status:"open",q:{en:"What evidence, if any, supports the reported claim about one trustee's religious affiliation?",ta:"ஓர் அறங்காவலரின் மத அடையாளம் குறித்த செய்திக் கூற்றுக்கு ஏதேனும் ஆதாரம் உள்ளதா?"}},
   {status:"open",q:{en:"What do the applicable law and temple rules require for trustee eligibility, and did the appointing authority verify each appointee?",ta:"அறங்காவலர் தகுதிக்கு பொருந்தும் சட்டமும் கோயில் விதிகளும் என்ன கூறுகின்றன? நியமன அதிகாரி ஒவ்வொருவரின் தகுதியையும் சரிபார்த்தாரா?"}}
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
  ntAppeal:{n:"News Today",u:"https://newstodaynet.com/2026/05/02/sathankulam-hc-grants-time-for-appeals-against-death-sentence/"},
  nieAppealsJun:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Jun/05/sathankulam-case-two-convicts-yet-to-file-appeal-hearing-deferred"},
  nieConviction:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Mar/23/madurai-court-convicts-9-policemen-in-sathankulam-father-son-custodial-death-case"},
  nieReferenceApr:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Apr/25/sathankulam-case-madurai-bench-of-the-madras-hc-issues-notice-to-nine-cops-on-death-row"},
  nieSentence:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Apr/06/sathankulam-father-son-custodial-death-case-court-awards-death-penalty-to-all-nine-cops"},
  dinSentence:{n:"Dinamani",u:"https://www.dinamani.com/tamilnadu/2026/Apr/06/sathankulam-case-full-details-of-the-sentences-handed-down-to-9-individuals"},
  dailyThanthiAug:{n:"Daily Thanthi",u:"https://www.dailythanthi.com/amp/story/news/tamilnadu/court-grants-permission-to-raghu-ganeshsentenced-to-death-in-the-sathankulam-caseto-attend-his-fathers-funeral"}
};
STORIES.push({
  id:"sathankulam-custodial-deaths", added:"2026-12-07", uid:"TN-2026-006", slug:"sathankulam-custodial-deaths-jayaraj-bennix", scope:"tn", district:"thoothukudi", status:"court", court:"mhc",
  nextStepText:{en:"The Madras High Court must decide the appeals and whether to confirm the death sentences. Next date not yet reported.",ta:"மேல்முறையீடுகள் குறித்தும், மரண தண்டனைகளை உறுதி செய்வது குறித்தும் சென்னை உயர் நீதிமன்றம் முடிவு செய்ய வேண்டும். அடுத்த தேதி இன்னும் வெளியாகவில்லை."},
  title:{en:"Sathankulam custodial deaths: nine police personnel sentenced to death",ta:"சாத்தான்குளம் காவல் மரணங்கள்: ஒன்பது காவலர்களுக்கு மரண தண்டனை"},
  summary:{en:"In June 2020, during the Covid lockdown, shopkeeper P. Jayaraj and his son J. Bennix were taken to Sathankulam police station in Thoothukudi district and died days later after being beaten in custody. The case went to the CBI. In March 2026 a Madurai court convicted nine police personnel of murder, and in April it sentenced all nine to death. Their appeals and the confirmation of the sentences are before the High Court.",ta:"கோவிட் ஊரடங்கின்போது ஜூன் 2020இல், தூத்துக்குடி மாவட்டம் சாத்தான்குளம் காவல் நிலையத்துக்கு அழைத்துச் செல்லப்பட்ட கடைக்காரர் பி. ஜெயராஜும் அவரது மகன் ஜே. பென்னிக்ஸும் காவலில் தாக்கப்பட்டு சில நாட்களில் உயிரிழந்தனர். வழக்கு சிபிஐக்கு மாற்றப்பட்டது. மார்ச் 2026இல் மதுரை நீதிமன்றம் ஒன்பது காவலர்களைக் கொலைக் குற்றவாளிகளாக அறிவித்து, ஏப்ரலில் ஒன்பது பேருக்கும் மரண தண்டனை விதித்தது. அவர்களின் மேல்முறையீடும் தண்டனை உறுதிப்படுத்தலும் உயர் நீதிமன்றத்தில் உள்ளன."},
    notice:{en:"The nine police personnel were convicted and sentenced by the trial court, but the death sentences are not final or executable unless confirmed by the High Court. The appeals and mandatory death-sentence reference remain separate appellate proceedings. A grant of temporary or emergency leave to a convict does not alter the conviction, sentence or appeal status."},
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
    text:{en:"The AIADMK government led by Edappadi K. Palaniswami formally transfers the investigation to the CBI, which takes over on this date. Ten police personnel had been arrested during the state investigation; Special Sub-Inspector Pauldurai later died of Covid-19 in August 2020. The CBI filed its chargesheet against the remaining nine on 25 September 2020.",ta:"எடப்பாடி கே. பழனிசாமி தலைமையிலான அதிமுக அரசு விசாரணையை சிபிஐக்கு ஒப்படைக்கிறது; அன்றே சிபிஐ விசாரணையை ஏற்கிறது. மாநில விசாரணையின்போது பத்து காவலர்கள் கைது செய்யப்பட்டிருந்தனர். சிறப்பு உதவி ஆய்வாளர் பால்துரை 2020 ஆகஸ்டில் கோவிட் தொற்றால் உயிரிழந்தார். மீதமிருந்த ஒன்பது பேருக்கு எதிராக 2020 செப்டம்பர் 25 அன்று சிபிஐ குற்றப்பத்திரிகை தாக்கல் செய்தது."},
    sources:[SK.ml,SK.nlGuilty,SK.alj,SK.nieConviction]},
   {n:6,date:"2026-03-23",type:"court",person:"maduraisessions",
    text:{en:"Judge G. Muthukumaran convicts all nine accused of murder, including Inspector S. Sridhar and Sub-Inspectors P. Raghu Ganesh and K. Balakrishnan, along with head constables and constables of the station.",ta:"ஆய்வாளர் எஸ். ஸ்ரீதர், உதவி ஆய்வாளர்கள் பி. ரகு கணேஷ், கே. பாலகிருஷ்ணன் உட்பட, அந்தக் காவல் நிலையத்தின் தலைமைக் காவலர்கள், காவலர்கள் என ஒன்பது பேரையும் நீதிபதி ஜி. முத்துக்குமரன் கொலைக் குற்றவாளிகளாக அறிவிக்கிறார்."},
    sources:[SK.llGuilty,SK.nlGuilty]},
   {n:7,date:"2026-04-06",type:"court",person:"maduraisessions",
    text:{en:"The court sentences all nine to death. News reports differ in how they describe the financial penalty: The New Indian Express reported an overall fine of ₹1 crore, while LiveLaw reported ₹1.40 crore as total compensation payable to the family. The precise amount and its components should be checked against the sentencing order before being stated as settled.",ta:"ஒன்பது பேருக்கும் நீதிமன்றம் மரண தண்டனை விதிக்கிறது. நிதி அபராதம் குறித்து செய்திகளில் வேறுபாடு உள்ளது: மொத்த அபராதம் ₹1 கோடி என தி நியூ இந்தியன் எக்ஸ்பிரஸ் செய்தி வெளியிட்டது; குடும்பத்துக்கு ₹1.40 கோடி இழப்பீடு என லைவ்லா குறிப்பிட்டது. தண்டனை உத்தரவைச் சரிபார்க்காமல் துல்லியமான தொகையை உறுதியானதாகக் குறிப்பிடக் கூடாது."},
    result:{en:"Death sentences, subject to confirmation by the High Court.",ta:"மரண தண்டனை; உயர் நீதிமன்ற உறுதிப்படுத்தலுக்கு உட்பட்டது."},
    sources:[SK.tnmDeath,SK.llDeath,SK.nieSentence,SK.dinSentence]},
   {n:8,date:"2026-04-24",type:"court",person:"mhc",
    text:{en:"After the trial court referred the nine death sentences for confirmation, the Madurai Bench issued notice to the convicts and asked whether they had filed appeals against their convictions and sentences. The reference hearing was adjourned to 30 April. This began the High Court's confirmation proceedings; it was not a decision to confirm the sentences.",ta:"விசாரணை நீதிமன்றம் ஒன்பது மரண தண்டனைகளையும் உறுதிப்படுத்தலுக்காக அனுப்பியதைத் தொடர்ந்து, மதுரைக் கிளை குற்றவாளிகளுக்கு நோட்டீஸ் அனுப்பி, தண்டனைகளுக்கு எதிராக மேல்முறையீடு செய்துள்ளனரா எனக் கேட்டது. உறுதிப்படுத்தல் வழக்கு ஏப்ரல் 30க்கு ஒத்திவைக்கப்பட்டது. இது உயர் நீதிமன்ற உறுதிப்படுத்தல் நடவடிக்கையின் தொடக்கம் மட்டுமே; தண்டனைகளை உறுதி செய்த தீர்ப்பு அல்ல."},
    sources:[SK.nieReferenceApr]},
   {n:9,date:"2026-04-30",type:"court",person:"mhc",
    text:{en:"Justices N. Anand Venkatesh and K.K. Ramakrishnan grant the nine convicts time to file appeals against their convictions and death sentences, and post the matter to 4 June. This is a procedural adjournment, not a decision on the appeals or the death-sentence reference.",ta:"நீதிபதிகள் என். ஆனந்த் வெங்கடேஷ், கே.கே. ராமகிருஷ்ணன் ஒன்பது குற்றவாளிகளும் தங்கள் தண்டனை மற்றும் மரண தண்டனைக்கு எதிராக மேல்முறையீடு செய்ய அவகாசம் அளித்து, வழக்கை ஜூன் 4க்கு ஒத்திவைக்கின்றனர். இது நடைமுறை ஒத்திவைப்பு மட்டுமே; மேல்முறையீடுகள் அல்லது மரண தண்டனை உறுதிப்படுத்தல் குறித்த முடிவு அல்ல."},
    sources:[SK.ntAppeal,SK.nieReferenceApr]},
    {n:10,date:"2026-06-04",type:"court",
      text:{en:"At the hearing, the High Court was told that seven of the nine convicts had filed appeals. Former inspector S. Sridhar, who intended to argue in person, and constable X. Thomas Francis had not yet filed theirs. The bench adjourned the matter to 15 June and urged them to file promptly. The death-sentence reference remained pending."},
      sources:[SK.nieAppealsJun]},
    {n:11,date:"2026-07-16",type:"court",
      text:{en:"The Madras High Court bench hearing the nine appeals and the death-sentence reference permitted former inspector S. Sridhar to argue his appeal in person on 27 July. The court also sought a Registry report on appointing a senior advocate to assist in the death-sentence proceedings and directed the CBI to complete its arguments between 20 and 24 July. These were procedural directions, not a decision on the appeals or confirmation of the sentences."},
      sources:[S.sathankulamJul16]},
    {n:12,date:"2026-08-24",type:"court",
      text:{en:"The Madurai Bench granted P. Raghu Ganesh, one of the nine convicts, two days of emergency leave to attend his father's funeral, with police escort and a direction to return to Madurai Central Prison. The order concerned temporary leave only; it did not decide his appeal or the High Court's death-sentence reference."},
      sources:[S.sathankulamAug24,SK.dailyThanthiAug]}
  ],
  questions:[
   {status:"open",q:{en:"Will the High Court confirm the death sentences?",ta:"மரண தண்டனைகளை உயர் நீதிமன்றம் உறுதி செய்யுமா?"}},
   {status:"open",q:{en:"What exact fine or compensation did the sentencing order impose, and has the family received it?",ta:"தண்டனை உத்தரவில் துல்லியமாக எவ்வளவு அபராதம் அல்லது இழப்பீடு விதிக்கப்பட்டது? அது குடும்பத்துக்குக் கிடைத்ததா?"}},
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
  nmTransfer:{n:"Newsminimalist",u:"https://www.newsminimalist.com/articles/madurai-court-transfers-karthik-kumars-assault-petition-against-deputy-speaker-to-mp-mla-court-828eda25"},
  dcRecords:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/madras-hc-seeks-records-of-assault-charge-against-deputy-speaker-2008724"}
};
STORIES.push({
  id:"deputy-speaker-assault-allegation", added:"2026-12-07", uid:"TN-2026-008", slug:"deputy-speaker-ravisankar-assault-allegation", scope:"tn", district:"tiruchirappalli", status:"court", court:"mhc",
  nextStepText:{en:"Justice V. Lakshminarayanan in Chennai has asked for all documents on the closed complaint and will hear the petition again in December; reports give the next date as the 15th or the 17th."},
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
   {n:9,date:"2026-11-27",type:"court",person:"madurai",mentions:["ravisankar"],
    text:{en:"Justice Thilagavathy of the Madurai Bench directs the state to produce all records relating to the petition, after the government seeks time to file its response, as reported by Deccan Chronicle on 28 November. The petition also asks for action against the Manachanallur police inspector, whom the petitioner accuses of pressing him to record the denial video. The matter is adjourned to 1 December.",ta:"மனு தொடர்பான அனைத்து ஆவணங்களையும் தாக்கல் செய்யுமாறு மதுரைக் கிளை நீதிபதி திலகவதி அரசுக்கு உத்தரவிடுகிறார்; பதில் தாக்கல் செய்ய அரசு அவகாசம் கேட்டது (டெக்கான் க்ரோனிக்கல், நவம்பர் 28). மறுப்பு வீடியோ பதிவு செய்ய தன்னை நிர்ப்பந்தித்ததாக மனுதாரர் குற்றம் சாட்டும் மணச்சநல்லூர் காவல் ஆய்வாளர் மீதும் நடவடிக்கை கோரப்படுகிறது. வழக்கு டிசம்பர் 1-க்கு ஒத்திவைக்கப்படுகிறது."},
    sources:[RS.dcRecords]},
   {n:8,date:"2026-12-02",type:"court",person:"madurai",
    text:{en:"After an earlier adjournment at the government's request, the Madurai Bench accepts the state's request to transfer the petition to the court that hears cases involving MPs and MLAs, before Justice Lakshminarayanan in Chennai. The petition says police registered his complaint against unidentified persons instead of the Deputy Speaker."},
    sides:[{side:{en:"Petitioner"},text:{en:"Says he was abused, threatened and assaulted, that an inspector made him record a denial video, and that he and his family face threats."}},{side:{en:"The Deputy Speaker"},text:{en:"Has said the incident was misrepresented on social media and that he and Karthik Kumar work together for the party."}}],
    sources:[RS.oiTransfer,RS.nmTransfer,RS.pioHc]},
   {n:10,date:"2026-12-07",type:"court",person:"mhc",mentions:["ravisankar"],
    text:{en:"The petition comes up before Justice V. Lakshminarayanan in Chennai. The state says police closed Karthik Kumar's complaint after an Additional Superintendent of Police's inquiry found no prima facie case. After reading the file, the judge says there appear to be grounds, asks why no FIR was registered, and remarks that police must act against ruling-party MLAs just as they do against MLAs of other parties. He orders all documents relating to the complaint to be filed.",ta:"சென்னையில் நீதிபதி வி. லட்சுமிநாராயணன் முன் மனு விசாரணைக்கு வருகிறது. கூடுதல் காவல் கண்காணிப்பாளர் நடத்திய விசாரணையில் முகாந்திரம் இல்லை எனக் கண்டறியப்பட்டதால் கார்த்திக் குமாரின் புகார் முடித்து வைக்கப்பட்டதாக அரசு கூறுகிறது. கோப்பைப் படித்த நீதிபதி, முகாந்திரம் இருப்பதாகத் தெரிகிறது எனக் கூறி, ஏன் முதல் தகவல் அறிக்கை பதிவு செய்யப்படவில்லை எனக் கேட்கிறார். பிற கட்சி எம்எல்ஏக்களுக்கு எதிராக நடவடிக்கை எடுப்பது போலவே ஆளுங்கட்சி எம்எல்ஏக்களுக்கு எதிராகவும் காவல்துறை நடவடிக்கை எடுக்க வேண்டும் எனக் குறிப்பிட்டு, புகார் தொடர்பான அனைத்து ஆவணங்களையும் தாக்கல் செய்ய உத்தரவிடுகிறார்."},
    result:{en:"Adjourned. Reports differ on the next date (the 15th or the 17th; the month is not stated).",ta:"ஒத்திவைப்பு. அடுத்த தேதி குறித்துச் செய்திகள் வேறுபடுகின்றன (15 அல்லது 17; மாதம் குறிப்பிடப்படவில்லை)."},
    sources:[{n:"Oneindia Tamil",u:"https://tamil.oneindia.com/news/chennai/high-court-says-no-one-should-be-shielded-calls-for-equal-action-against-ruling-and-opposition-mlas-851529.html"},{n:"Daily Thanthi",u:"https://www.dailythanthi.com/news/tamilnadu/action-against-ruling-party-mlas-like-other-parties-chennai-high-court-opinion"}]}
  ],
  questions:[
   {status:"open",q:{en:"Will the police register a case naming the Deputy Speaker?"},note:{en:"On 7 Dec the state told the High Court the complaint had been closed for lack of a prima facie case; the judge questioned why no FIR was filed."}},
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
    sources:[H3_4.dtHc,H3_4.llHc,H3_4.dh75]},
   {n:11,date:"2026-12-02",type:"event",person:"h3_keerthana",
    text:{en:"After meeting Union Civil Aviation Minister K. Ram Mohan Naidu in New Delhi, as reported on 2 and 3 December, the state's Industries Minister says the Airports Authority of India will send a technical team to study two other shortlisted sites: Cheyyur in Chengalpattu district and Manellore near Gummidipoondi in Tiruvallur district. She proposes a joint panel of the AAI, the ministry and state agencies. No dates for the visits have been announced."},
    sources:[{n:"DT Next",u:"https://www.dtnext.in/news/chennai/aai-to-conduct-feasibility-studies-for-chennais-second-airport-at-two-sites"},{n:"Swarajya",u:"https://swarajyamag.com/news-brief/chennais-second-airport-gains-momentum-as-centre-clears-feasibility-study-at-two-sites"}]}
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
  nextStepText:{en:"About 24,000 people were still in relief camps in September 2026. Watch for progress on resettlement and on the CBI cases being tried in Assam, for steps after fresh killings in Ukhrul in November 2026, and for any response to displaced people's demand for a resettlement roadmap by 22 December 2026."},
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
    sources:[h5_4.erUkhrul,h5_4.dsNov]},
   {n:11,date:"2026-11-29",type:"event",
    text:{en:"Thousands of displaced people march in Imphal, organised by the Apex Committee of Meitei IDPs, and send a memorandum to the Prime Minister through Governor Ajay Kumar Bhalla. They demand a time-bound resettlement roadmap by 22 December, compensation, and the return of displaced Kuki families too, and warn of agitation if no roadmap comes."},
    sources:[{n:"Imphal Times",u:"https://www.imphaltimes.com/news/idps-march-after-three-years-in-relief-camps-demand-resettlement-roadmap-by-december-22/"}]},
   {n:12,date:"2026-12-04",type:"document",
    text:{en:"The NIA files a chargesheet before its special court in Thoubal over the abduction of Naga civilians in Kangpokpi district on 13 May 2026, in which six men were killed. It names ten accused, four arrested and six wanted, under the BNS, the UAPA and the Arms Act. They are accused; nothing has been proven."},
    sources:[{n:"ThePrint",u:"https://theprint.in/ground-reports/the-days-are-empty-in-manipur-naga-families-remain-stuck-in-relief-camps-6-months-after-killings/3117581/"}]},
   {n:13,date:"2026-12-06",type:"event",person:"h5_khemchand",
    text:{en:"The Chief Minister reviews law and order and the resettlement of displaced people with NDA MLAs. The state has paid ₹1,000 each by direct transfer to 58,863 displaced people, more than ₹5.88 crore from the State Emergency Fund."},
    sources:[{n:"Nation Press",u:"https://nationpress.com/all/manipur-cm-reviews-idp-resettlement-with-nda-mlas"}]}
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
  nwAnth:{n:"Newswire",u:"https://www.newswire.lk/2026/12/04/chemmani-mass-grave-case-jaffna-magistrate-orders-forensic-anthropology-report/"},
  wiki:{n:"Wikipedia (background)",u:"https://en.wikipedia.org/wiki/Chemmani_mass_graves"}
};
STORIES.push({
  id:"chemmani-mass-grave", added:"2026-12-07", uid:"WD-2026-001", slug:"chemmani-mass-grave-jaffna-sri-lanka", scope:"world", place:{en:"Jaffna, Sri Lanka"}, status:"court", court:"foreign",
  nextStepText:{en:"Forensic examination of the adult remains runs from 7 to 17 December 2026. The Jaffna Magistrate's Court sits on 14 December to decide the next steps, reportedly including carbon dating and DNA identification."},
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
    sources:[H6_4.tgDec,H6_4.lnDec]},
   {n:10,date:"2026-12-04",type:"document",person:"h6_jaffnamc",
    text:{en:"Newswire reports that at an administrative meeting on 19 November chaired by Magistrate S. Lenin Kumar, the Jaffna Judicial Medical Officer was told to go ahead with a forensic anthropology report, for which funds had already been approved. In a statement on 2 December, Sri Lanka's Office on Missing Persons said decisions should not rest on a single report and called for forensic anthropology and studies of the site's history to be combined. The 14 December meeting is expected to take up carbon dating and DNA identification.",ta:"நவம்பர் 19 அன்று நீதவான் எஸ். லெனின் குமார் தலைமையில் நடைபெற்ற நிர்வாகக் கூட்டத்தில், ஏற்கனவே நிதி ஒதுக்கப்பட்ட தடயவியல் மானுடவியல் அறிக்கையைத் தயாரிக்க யாழ்ப்பாண சட்ட மருத்துவ அதிகாரிக்கு அறிவுறுத்தப்பட்டதாக நியூஸ்வயர் தெரிவிக்கிறது. ஒரே ஓர் அறிக்கையை வைத்து முடிவெடுக்கக் கூடாது என்றும், தடயவியல் மானுடவியலையும் அந்த இடத்தின் வரலாற்று ஆய்வையும் இணைத்து மேற்கொள்ள வேண்டும் என்றும் இலங்கையின் காணாமல் போனோர் அலுவலகம் டிசம்பர் 2 அறிக்கையில் கூறியது. டிசம்பர் 14 கூட்டத்தில் கார்பன் காலக்கணிப்பும் டிஎன்ஏ அடையாளம் காணலும் விவாதிக்கப்படும் என எதிர்பார்க்கப்படுகிறது."},
    sources:[H6_4.nwAnth]},
   {n:11,date:"2026-12-07",type:"event",person:"h6_jaffnamc",
    text:{en:"A forensic anthropology team, Dr Selliah Pranavan, Dr Tharanga De Silva and Dr K.A. Kiriella, begins a ten-day examination of selected skeletal remains at the University of Jaffna's medical faculty, to estimate age, sex, height and cause of death. Officials of the Office on Missing Persons and the police CID attend, and access is restricted by court order. A lawyer for the families says two skeletons were examined on the first day."},
    sources:[{n:"Newswire",u:"https://www.newswire.lk/2026/12/07/forensic-anthropologists-begin-10-day-examination-of-chemmani-mass-grave/"}]}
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


/* ---- batch-hrce.js ---- */
/* ---------- HR&CE temple-book publishing and distribution investigation ---------- */
var HRCE_BOOKS = {
  tender2023:{n:"Tamil Nadu HR&CE Department — printing tender (13 Jan 2023)",u:"https://hrce.tn.gov.in/resources/docs/hrcescroll_doc/52/document_1.pdf"},
  portal:{n:"Tamil Nadu HR&CE — publication portal",u:"https://publication.hrce.tn.gov.in/"},
  eoi2026:{n:"Tamil Nadu HR&CE Department — creative-agency EOI (5 Jun 2026)",u:"https://hrce.tn.gov.in/resources/docs/hrcescroll_doc/247/document_1.pdf"},
  transport:{n:"Tamil Nadu eProcurement — Transporting Books Supply tender",u:"https://tntenders.gov.in/nicgep/app?component=%24DirectLink&page=FrontEndTenderDetails&service=direct&session=T&sp=SQ%2FKoUYT0Z3RKt0pBtA6SB%2BSJge%2FMOuBR%2BaAsI38I%2Bs4%3D"},
  hinduTamil:{n:"Hindu Tamil Thisai",u:"https://www.hindutamil.in/news/tamilnadu/hrce-department-floats-tender-to-distribute-spiritual-books-to-203-temples-in-tn"},
  commune:{n:"The Commune (report quoting the legal notice)",u:"https://thecommunemag.com/another-book-publishing-scam-in-tn-temple-activist-tr-ramesh-issues-legal-notice-to-hrce-over-%E2%82%B98-94-crore-temple-funds-misuse/"},
  act:{n:"India Code — Tamil Nadu Hindu Religious and Charitable Endowments Act, 1959",u:"https://www.indiacode.nic.in/bitstream/123456789/13275/1/TNHR%26CE%20ACT%2C%201959%20-%20revised%20and%20updated.pdf"}
};

STORIES.push({
  id:"hrce-temple-books", added:"2026-12-09", uid:"TN-2026-042", slug:"tamil-nadu-temple-book-publishing-funds-and-distribution", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu's temple-book programme: where did the money go, and what happened to the books?"},
  summary:{en:"Tamil Nadu's Hindu Religious and Charitable Endowments (HR&CE) Department has run a temple-book publishing programme and issued tenders for printing and distribution. In October 2026, Hindu Tamil Thisai reported that 11,27,500 books across 493 titles were ready for distribution to book stalls at 203 temples. In November 2026, a legal notice was reported to allege that ₹8.94 crore had been drawn from the Common Good Fund and that 11.27 lakh copies across 1,016 titles remained unsold. Those figures and the allegation have not been independently verified here. The department's transport tender shows an intended distribution exercise; it does not prove how many books were delivered, sold or left in storage. The legal question is also open: Section 97 of the Tamil Nadu HR&CE Act permits the Common Good Fund to be used for specified purposes, including purposes under Section 66. The available record does not establish that this publishing programme was unlawful or that funds were misappropriated."},
  notice:{en:"This is an open investigation into public records and an allegation made in a reported legal notice. The ₹8.94 crore figure, the claim that 11.27 lakh books were unsold, the title counts and allegations about contracts have not been independently established. A large inventory, by itself, is not proof of corruption or waste. The legal notice itself has not been obtained for direct examination. The 493-title figure in the October distribution report and the 1,016-title figure attributed to the notice may refer to different scopes or stages; the available sources do not explain the difference. The 2023 printing tender is evidence that a public tender was issued, so it would be inaccurate to say that no printing tender existed."},
  nextStepText:{en:"Obtain the full text of G.O. (Ms.) No. 93 dated 8 April 2022, the RTI reply said to support the ₹8.94 crore figure, the programme's audited accounts, printing work orders and award details, and the transport tender's award and proof-of-delivery records. Reconcile title-wise print quantities with stock, temple receipts, sales, returns and unsold copies. Seek and publish the HR&CE Department's response before drawing conclusions about legality, contracts or financial misuse."},
  updates:[
    {n:1,date:"2023-01-13",type:"document",
     text:{en:"The HR&CE Department publishes Tender Reference No. 57715/W2 for selecting an agency to print books on a rate-contract basis for three years. The tender document lists 108 titles at that stage and says quantities may vary with demand. This is evidence that a public printing tender was issued; the available document does not, by itself, identify the successful bidder or establish how much work was ultimately awarded."},
     sources:[HRCE_BOOKS.tender2023]},
    {n:2,date:"2026-06-05",type:"document",
     text:{en:"The department issues a separate expression of interest inviting creative agencies to develop coffee-table books about heritage temples, including content development, editing, design and translation. The EOI describes a separate heritage-publication exercise; it does not establish the selection or contracting history of the earlier religious-book programme."},
     sources:[HRCE_BOOKS.eoi2026]},
    {n:3,date:"2026-09-30",type:"document",
     text:{en:"The Tamil Nadu eProcurement portal lists an HR&CE tender titled 'Transporting Books Supply'. It describes transporting departmental spiritual books to 203 temple book-sale outlets across Tamil Nadu. The listed estimated tender value is ₹25 lakh and the period of work is 60 days. A tender describes intended work, not proof that delivery was completed."},
     sources:[HRCE_BOOKS.transport]},
    {n:4,date:"2026-10-15",type:"event",
     text:{en:"Hindu Tamil Thisai reports that 11,27,500 books across 493 titles, weighing about 182 tonnes, were ready for distribution to book stalls at 203 temples. It reports that the stock was held at locations in Kilpauk, Royapettah and an Agatheeswarar temple marriage hall, and that the tender required delivery within 15 days of loading. This is a reported stock and distribution plan, not an audited count of unsold books or proof of final delivery."},
     sources:[HRCE_BOOKS.hinduTamil,HRCE_BOOKS.transport]},
    {n:5,date:"2026-11-23",type:"event",
     text:{en:"The Commune reports that temple activist T.R. Ramesh issued a legal notice to the Tamil Nadu government and HR&CE Department. The report attributes to the notice claims that ₹8.94 crore had been drawn from the Common Good Fund, that 11.27 lakh copies across 1,016 titles remained unsold, and that the programme's authority, procurement and contracts required scrutiny. The Commune also reproduces a claim that G.O. (Ms.) No. 93 dated 8 April 2022 authorised the publication division. The notice and underlying RTI response have not been obtained for independent examination, and these claims are not findings by a court or an investigating agency."},
     sources:[HRCE_BOOKS.commune]},
    {n:6,date:"2026-12-09",type:"factcheck",
     text:{en:"The statutory text complicates the claim that the Common Good Fund can only be used for physical temple repairs. Section 97 says the fund may be created from contributions voluntarily made by religious institutions from surplus funds or by any person, for renovation and preservation, promotion and propagation of religious tenets, and purposes specified in Section 66. Whether this particular publishing programme falls within those purposes, and whether the required procedures and accounts were followed, cannot be decided from the Act alone. No independent record located for this entry establishes the alleged ₹8.94 crore misuse or identifies the printing contractor who received the claimed work."},
     sources:[HRCE_BOOKS.act,HRCE_BOOKS.tender2023,HRCE_BOOKS.commune]}
  ]
});


/* ---- batch-i1.js ---- */
/* ===== Batch i1: four public-interest stories researched to 7 Dec 2026 =====
   Sources are article/document URLs. Dates are used only where the source gives an exact date.
   English-only records; existing story IDs and URL slugs are left unchanged.
*/

Object.assign(PEOPLE, {
  i1_gcc:{num:1400,slug:"greater-chennai-corporation",kind:"agency",name:{en:"Greater Chennai Corporation"},detail:{en:"Municipal administration responsible for Chennai's stormwater drains and civic works"}},
  i1_cag:{num:1401,slug:"comptroller-and-auditor-general-of-india",kind:"agency",name:{en:"Comptroller and Auditor General of India"},detail:{en:"Constitutional audit institution; audited Chennai flood management"}},
  i1_aai:{num:1402,slug:"airports-authority-of-india",kind:"agency",name:{en:"Airports Authority of India"},detail:{en:"Central government authority responsible for airport infrastructure"}},
  i1_gagandeep:{num:1403,slug:"gagandeep-singh-bedi",kind:"official",name:{en:"Gagandeep Singh Bedi"},detail:{en:"Tamil Nadu government Additional Chief Secretary; chaired the 2026 Chennai monsoon-preparedness review"}},
  i1_sameeran:{num:1404,slug:"g-s-sameeran",kind:"official",name:{en:"G S Sameeran"},detail:{en:"Greater Chennai Corporation Commissioner"}},
  i1_uniongov:{num:1405,slug:"union-government-of-india",kind:"agency",name:{en:"Union government of India"},detail:{en:"Central government; responsible for the delimitation bills and national water-management framework"}},
  i1_lok:{num:1406,slug:"lok-sabha",kind:"agency",name:{en:"Lok Sabha"},detail:{en:"Lower House of the Parliament of India"}},
  i1_rajya:{num:1407,slug:"rajya-sabha",kind:"agency",name:{en:"Rajya Sabha"},detail:{en:"Upper House of the Parliament of India"}},
  i1_lawmin:{num:1408,slug:"ministry-of-law-and-justice",kind:"agency",name:{en:"Ministry of Law and Justice"},detail:{en:"Union ministry responsible for the delimitation legislation"}},
  i1_cwma:{num:1409,slug:"cauvery-water-management-authority",kind:"agency",name:{en:"Cauvery Water Management Authority (CWMA)"},detail:{en:"Authority established to implement the Cauvery water-sharing framework"}},
  i1_cwrc:{num:1410,slug:"cauvery-water-regulation-committee",kind:"agency",name:{en:"Cauvery Water Regulation Committee (CWRC)"},detail:{en:"Committee that monitors and regulates Cauvery water releases"}},
  i1_ndsa:{num:1411,slug:"national-dam-safety-authority",kind:"agency",name:{en:"National Dam Safety Authority (NDSA)"},detail:{en:"National statutory authority responsible for dam-safety oversight"}},
  i1_balraj:{num:1412,slug:"balraj-joshi",kind:"official",name:{en:"Balraj Joshi"},detail:{en:"Former NHPC chairman and managing director; chairman of the Mullaperiyar comprehensive safety evaluation panel"}},
  i1_mons:{num:1413,slug:"mons-joseph",kind:"politician",name:{en:"Mons Joseph"},detail:{en:"Kerala Water Resources Minister; Kerala Congress (Joseph)"}},
  i1_james:{num:1414,slug:"james-wilson",kind:"official",name:{en:"James Wilson"},detail:{en:"Kerala government's adviser on interstate water disputes"}},
  i1_kerala:{num:1415,slug:"government-of-kerala",kind:"agency",name:{en:"Government of Kerala"},detail:{en:"State government; dam-site jurisdiction at Mullaperiyar and Cauvery basin stakeholder"}},
  i1_tn:{num:1416,slug:"government-of-tamil-nadu",kind:"agency",name:{en:"Government of Tamil Nadu"},detail:{en:"State government; operator of Mullaperiyar dam and Cauvery basin stakeholder"}},
  i1_karnataka:{num:1417,slug:"government-of-karnataka",kind:"agency",name:{en:"Government of Karnataka"},detail:{en:"State government and Cauvery basin stakeholder"}},
  i1_puducherry:{num:1418,slug:"government-of-puducherry",kind:"agency",name:{en:"Government of Puducherry"},detail:{en:"Union Territory administration and Cauvery basin stakeholder"}},
  i1_eci:{num:1419,slug:"election-commission-of-india",kind:"agency",name:{en:"Election Commission of India"},detail:{en:"Constitutional body; provides information on delimitation commissions"}},
  i1_govt:{num:1420,slug:"government-of-india",kind:"agency",name:{en:"Government of India"},detail:{en:"Union government and constitutional administration"}},
  i1_gjassembly:{num:1421,slug:"gujarat-legislative-assembly",kind:"agency",name:{en:"Gujarat Legislative Assembly"},detail:{en:"State legislature; announced a special sitting to consider ratification of the 132nd Amendment Bill"}},
  i1_balrajpanel:{num:1422,slug:"mullaperiyar-independent-expert-panel",kind:"agency",name:{en:"Mullaperiyar Independent Panel of Experts"},detail:{en:"Five-member panel constituted by the National Dam Safety Authority on 6 January 2026 to conduct a comprehensive dam-safety evaluation"}}
});

var I1 = {
  cag:{n:"Comptroller and Auditor General of India",u:"https://cag.gov.in/ag1/tamil-nadu/en/audit-report/details/45722"},
  cagPdf:{n:"Comptroller and Auditor General of India",u:"https://saiindia.gov.in/uploads/download_audit_report/2017/Report_No_4_of_2017_-_Performance_Audit_of_Flood_Management_and_Response_in_Chennai_and_its_Suburban_Area.pdf"},
  gcc:{n:"Greater Chennai Corporation",u:"https://www.chennaicorporation.gov.in/gcc/department/storm-water/"},
  gccBond:{n:"Greater Chennai Corporation",u:"https://chennaicorporation.gov.in/council/resolution/Council%20Resolution%2029.10.2024.pdf"},
  tnieFeb:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/chennai/88-of-swd-works-finished-claims-gcc-denizens-flag-inconsistencies"},
  tnieAug:{n:"The New Indian Express",u:"https://www.newindianexpress.com/cities/chennai/2026/Aug/30/september-deadline-for-finishing-desilting-drain-works-in-chennai"},
  dtSep:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/chennai/only-5-of-swd-works-remain-says-greater-chennai-corporation"},
  tnieRain:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Oct/18/chennai-hit-by-cloudburst-like-rain-1st-300-mm-event-of-northeast-monsoon"},
  tnieReview:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Oct/19/tn-cm-reviews-rain-relief-work-asks-ministers-to-return-to-city"},
  airport:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/incomplete-swd-works-leave-chennai-airport-at-risk-of-inundation"},
  gccResume:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/chennai/monsoon-recedes-greater-chennai-corporation-lifts-ban-on-road-cut"},

  amendment42:{n:"The Gazette of India",u:"https://bombayhighcourt.gov.in/bhc/libweb/misc/coi/constitution/act/ACT/C042Act.pdf"},
  amendment84:{n:"Election Commission of India",u:"https://www.eci.gov.in/eci-backend/public/api/download?url=LMAhAK6sOPBp%2FNFF0iRfXbEB1EVSLT41NNLRjYNJJP1KivrUxbfqkDatmHy12e%2FzVx8fLfn2ReU7TfrqYobgIkUUk1%2FbEz08TZsBJYa7KYiD6fc5WP82eVqGNz6rwrpO6%2F6MY7V%2BPcBWH7VSs7beLi2nK52HV9N%2BrRh75NpLfdyaMyreWFqwnJitGD6vl96zZk5eO54dSTNI2e5obuRelQ%3D%3D"},
  delimitationEci:{n:"Election Commission of India",u:"https://www.eci.gov.in/delimitation-2002"},
  amendment87:{n:"Parliament of India",u:"https://eparlib.sansad.in/bitstream/123456789/63/1/Constitution_Amendment_India_LS_2008.pdf"},
  womenAct:{n:"Sansad",u:"https://sansad.in/getFile/BillsTexts/LSBillTexts/PassedBothHouses/const%20128th%20amend104202340415PM.pdf?source=legislation"},
  bill131:{n:"PRS Legislative Research",u:"https://prsindia.org/billtrack/the-constitution-131st-amendment-bill-2026"},
  withdrawal:{n:"Sansad",u:"https://sansad.in/getFile/dms/fetch/81aab012-c5f0-4653-997b-a57eb5415033?source=dsp2"},
  bill132:{n:"PRS Legislative Research",u:"https://prsindia.org/billtrack/the-constitution-132nd-amendment-bill-2026"},
  billSecond:{n:"PRS Legislative Research",u:"https://prsindia.org/billtrack/the-delimitation-second-bill-2026"},
  ratify:{n:"Akashvani News",u:"https://newsonair.gov.in/rajya-sabha-secretariat-seeks-ratification-of-132nd-constitution-amendment-bill-by-states/"},
  gujarat:{n:"The Indian Express",u:"https://indianexpress.com/article/cities/ahmedabad/in-special-session-on-dec-10-state-assembly-to-discuss-ratify-132nd-constitutional-amendment-bill-10993933/"},

  cauveryTribunal:{n:"Supreme Court of India",u:"https://api.sci.gov.in/jonew/judis/12741.pdf"},
  cauveryAward:{n:"Ministry of Jal Shakti",u:"https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=93648"},
  cauvery2018:{n:"Supreme Court of India",u:"https://api.sci.gov.in/supremecourt/2007/11993/11993_2007_Judgement_16-Feb-2018.pdf"},
  cauveryScheme:{n:"India Code",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=1541735&lang=2&reg=48"},
  cauvery2026:{n:"Supreme Court of India",u:"https://api.sci.gov.in/supremecourt/2026/46527/46527_2026_2_1502_76378_Judgement_20-Nov-2026.pdf"},

  mullLease:{n:"Supreme Court of India",u:"https://api.sci.gov.in/jonew/judis/41511.pdf"},
  mull2014:{n:"Supreme Court of India",u:"https://api.sci.gov.in/jonew/judis/41511.pdf"},
  damSafetyAct:{n:"India Code",u:"https://www.indiacode.nic.in/bitstream/123456789/17002/1/A202141.pdf"},
  mull2022:{n:"Supreme Court of India",u:"https://api.sci.gov.in/supremecourt/2020/17414/17414_2020_3_301_34940_Order_08-Apr-2022.pdf"},
  mullPanel:{n:"Ministry of Jal Shakti, Rajya Sabha",u:"https://sansad.in/getFile/annex/271/AU878_NFP6mv.pdf?source=pqars"},
  mullJune:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/kerala/2026/Jun/26/centre-directs-kerala-govt-to-nominate-new-representative-for-mullaperiyar-dam-safety-panel"},
  mullSep1:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/kerala/2026/Sep/01/mullaperiyar-dam-safety-evaluation-to-start-on-september-1"},
  mullSep2:{n:"Onmanorama",u:"https://www.onmanorama.com/news/kerala/2026/09/02/mullaperiyar-dam-safety-inspection-report.amp.html"},
  mullSep3:{n:"Hindusthan Samachar",u:"https://english.hindusthansamachar.in/Encyc/2026/9/3/Kerala-seeks-Mullaperiyar-safe.php"},
  mullSep29:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/kerala/2026/Sep/29/mullaperiyar-dam-keralam-seeks-fresh-safety-review"}
};

/* ---------- TN-2026-029: Chennai flood preparedness ---------- */
STORIES.push({
  id:"chennai-flood-preparedness", added:"2026-12-07", uid:"TN-2026-029", slug:"chennai-flood-preparedness-stormwater-drains",
  scope:"tn", district:"chennai", status:"ongoing",
  nextStepText:{en:"The Greater Chennai Corporation lifted its monsoon road-cutting restrictions from 7 December 2026 so pending stormwater-drain and road-restoration works can resume. No final date for completion of every citywide drainage package has been reported."},
  title:{en:"Chennai flood preparedness: stormwater drains, monsoon flooding and unfinished works"},
  summary:{en:"Chennai has expanded its stormwater-drain network after repeated monsoon flooding, with the CAG's audit of the 2015 floods identifying weak drainage coverage, missing links and delayed desilting. In 2026, the corporation reported substantial progress across several drainage programmes, but heavy October rain caused fresh waterlogging and a separate airport drainage project remained incomplete. The corporation lifted its monsoon road-cutting restrictions on 7 December, allowing pending works to resume."},
  notice:{en:"Drainage progress figures refer to different schemes and network scopes. They should not be added together or treated as one citywide completion percentage. Flooding at a particular location does not by itself establish which agency or project caused it."},
  updates:[
    {n:1,date:"2017-06-22",type:"document",person:"i1_cag",
      text:{en:"The Comptroller and Auditor General sent its performance audit on flood management and response in Chennai and its suburban areas to the Tamil Nadu government. The audit examined the November–December 2015 floods, including planning, waterbody management, encroachments, drainage, disaster response and monitoring."},
      sources:[I1.cag,I1.cagPdf]},
    {n:2,date:"2018-07-09",type:"document",person:"i1_cag",
      text:{en:"The CAG report was tabled in the Tamil Nadu Legislative Assembly. It identified inadequate stormwater-drain coverage, poor design, missing network links and delays in desilting as factors that had contributed to flooding in 2015."},
      sources:[I1.cag,I1.cagPdf]},
    {n:3,date:"2024-10-29",type:"document",person:"i1_gcc",
      text:{en:"A Greater Chennai Corporation council resolution recorded progress on the Kosasthalaiyar Basin integrated stormwater-drain project. It said 573 km of the planned 769-km network had been completed and proposed a municipal bond to help fund the remaining work. This was one basin-specific project, not the entire Chennai drainage network."},
      sources:[I1.gccBond]},
    {n:4,date:"2026-02-23",type:"reaction",person:"i1_gcc",
      text:{en:"The corporation said about 1,235 km of a 1,398-km stormwater-drain programme had been completed, with around 88% progress. Residents and civic observers raised concerns about drains that were not properly connected. The figures and the concerns were reported by DT Next."},
      sources:[I1.tnieFeb]},
    {n:5,date:"2026-08-30",type:"reaction",person:"i1_gagandeep",mentions:["i1_gcc"],
      text:{en:"At a monsoon-preparedness review, officials were directed to complete desilting and related works by the end of September. The official release cited work across 1,671 km of drains and 1.1 lakh silt catch pits, and said the corporation had identified 207 vulnerable locations. The government allocated ₹100 crore for preparedness measures."},
      sources:[I1.tnieAug]},
    {n:6,date:"2026-09-24",type:"reaction",person:"i1_gcc",
      text:{en:"The corporation told DT Next that about 1,314 km of a 1,385-km stormwater-drain programme had been completed, or around 95%. The remaining work was targeted for the end of September. The report described separate projects under different funding schemes, so this figure is not directly comparable with every other published drainage total."},
      sources:[I1.dtSep]},
    {n:7,date:"2026-10-18",type:"event",person:"i1_gcc",
      text:{en:"Intense northeast-monsoon rain caused waterlogging across parts of Chennai, particularly in the north. The New Indian Express reported that some neighbourhoods received more than 150 mm in a few hours and two rainfall stations crossed 300 mm cumulative rainfall since the onset of the monsoon."},
      sources:[I1.tnieRain]},
    {n:8,date:"2026-10-18",type:"reaction",person:"i1_gagandeep",mentions:["i1_sameeran"],
      text:{en:"Chief Minister C Joseph Vijay reviewed rain relief and flood-prevention operations at the corporation's control centre. Officials reported 219 flood-prone locations, 1,189 vehicles and machines kept on standby, and 217 relief centres ready. These were preparedness figures reported by the corporation, not a finding that all flood risks had been eliminated."},
      sources:[I1.tnieReview]},
    {n:9,date:"2026-11-05",type:"event",person:"i1_aai",
      text:{en:"A DT Next report found that the stormwater-drain project at Chennai airport remained incomplete. Of the planned 4.3-km network, 2.3 km had been completed and about 2 km remained. The project had been launched in June 2025 and was originally expected to finish by December 2025."},
      sources:[I1.airport]},
    {n:10,date:"2026-12-07",type:"reaction",person:"i1_sameeran",mentions:["i1_gcc"],
      text:{en:"The Greater Chennai Corporation lifted restrictions on road-cutting work after the northeast monsoon rainfall receded. Chennai Metro Rail, the water and sewerage board and the electricity utility can resume pending road-cutting, stormwater-drain construction and road-restoration work, subject to safety barricades."},
      sources:[I1.gccResume]}
  ],
  questions:[
    {status:"open",q:{en:"How many kilometres of the current stormwater-drain programme are actually complete, using one consistent definition of the network?"}},
    {status:"open",q:{en:"Which of the 207 vulnerable locations still depend on pumps or temporary measures rather than permanent drainage links?"}},
    {status:"open",q:{en:"When will the remaining Chennai airport drainage work be completed?"}},
    {status:"open",q:{en:"Will an independent review identify why waterlogging persisted in parts of Chennai during the October 2026 rainfall?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- IN-2026-009: Delimitation and Lok Sabha seats ---------- */
STORIES.push({
  id:"lok-sabha-delimitation-2026", added:"2026-12-07", uid:"IN-2026-009", slug:"lok-sabha-delimitation-seat-redistribution",
  scope:"national", place:{en:"India"}, status:"ongoing",
  nextStepText:{en:"Six states had ratified by 8 December 2026: Assam, Bihar, Manipur, Andhra Pradesh and Madhya Pradesh on 7 December, and Maharashtra on 8 December. Further special sittings were reported for Rajasthan and Meghalaya (9 December), Gujarat and Odisha (10 December), and Sikkim, Tripura and Nagaland (11 December); Tamil Nadu is reportedly likely to take it up in January. The Constitution (132nd Amendment) Bill needs ratification by at least 14 of the 28 State Legislatures and then Presidential assent before it becomes law.",ta:"8 டிசம்பர் 2026 வரை ஆறு மாநிலங்கள் ஒப்புதல் அளித்துள்ளன: அசாம், பிகார், மணிப்பூர், ஆந்திரப் பிரதேசம், மத்தியப் பிரதேசம் (7 டிசம்பர்), மகாராஷ்டிரா (8 டிசம்பர்). ராஜஸ்தான், மேகாலயா (9 டிசம்பர்), குஜராத், ஒடிசா (10 டிசம்பர்), சிக்கிம், திரிபுரா, நாகாலாந்து (11 டிசம்பர்) ஆகியவற்றில் சிறப்பு அமர்வுகள் நடைபெறும் எனச் செய்திகள் கூறுகின்றன. தமிழ்நாடு ஜனவரியில் இதை எடுத்துக்கொள்ளலாம் எனக் கூறப்படுகிறது. அரசியலமைப்பு (132ஆவது திருத்த) மசோதா சட்டமாக, 28 மாநிலச் சட்டமன்றங்களில் குறைந்தது 14 ஒப்புதல் அளித்து, பின்னர் குடியரசுத் தலைவர் ஒப்புதல் தர வேண்டும்."},
  title:{en:"Lok Sabha delimitation: Parliament passes revised bills, state ratification begins"},
  summary:{en:"The 2026 delimitation debate concerns how parliamentary and Assembly constituencies will be redrawn and how many seats each state will receive. Parliament passed a revised package in December 2026, including a proposed 50% increase in seats and a freeze on the relative share of states in Lok Sabha seats until 2051. The constitutional amendment is not yet law: at least half of the State Legislatures must ratify it before it can be sent to the President for assent."},
  notice:{en:"The 50% increase and the proposed seat arrangements are provisions of bills, not an implemented constituency map. No state-specific final seat allocation should be presented as settled until the constitutional process and delimitation exercise are completed."},
  updates:[
    {n:1,date:"1976-12-18",type:"document",person:"i1_uniongov",
      text:{en:"The Constitution (42nd Amendment) Act received Presidential assent. It introduced a freeze on the readjustment of seats among states based on population, using the 1971 Census as the reference. The relevant provisions came into force on 3 January 1977."},
      sources:[I1.amendment42]},
    {n:2,date:"2002-02-21",type:"document",person:"i1_uniongov",
      text:{en:"The Constitution (84th Amendment) Act received Presidential assent. It extended the freeze on the allocation of Lok Sabha seats among states until publication of the first Census after 2026."},
      sources:[I1.amendment84]},
    {n:3,date:"2002-07-12",type:"event",person:"i1_eci",
      text:{en:"The Delimitation Commission was constituted under the Delimitation Act, 2002. Its task was to redraw parliamentary and Assembly constituency boundaries using the 2001 Census, without changing the state-wise allocation of Lok Sabha seats."},
      sources:[I1.delimitationEci]},
    {n:4,date:"2003-06-22",type:"document",person:"i1_uniongov",
      text:{en:"The Constitution (87th Amendment) Act received Presidential assent. It allowed constituency boundaries within states to be redrawn using the 2001 Census while retaining the state-wise allocation of Lok Sabha seats based on the 1971 Census."},
      sources:[I1.amendment87]},
    {n:5,date:"2023-09-28",type:"document",person:"i1_uniongov",
      text:{en:"The Constitution (106th Amendment) Act received Presidential assent. It provided for one-third reservation for women in the Lok Sabha and State Assemblies, with implementation linked to a subsequent Census and delimitation process."},
      sources:[I1.womenAct]},
    {n:6,date:"2026-04-16",type:"document",person:"i1_lawmin",
      text:{en:"The Union government introduced the Constitution (131st Amendment) Bill, 2026, along with two related delimitation bills. The package proposed expanding the size of legislatures and linking women's reservation to the proposed delimitation exercise."},
      sources:[I1.bill131]},
    {n:7,date:"2026-04-17",type:"event",person:"i1_lok",
      text:{en:"The Lok Sabha voted down the Constitution (131st Amendment) Bill. The bill received 298 votes in favour and 230 against, failing to secure the required special majority. The two related bills were not proceeded with."},
      sources:[I1.bill131,I1.withdrawal]},
    {n:8,date:"2026-11-30",type:"document",person:"i1_lawmin",
      text:{en:"The earlier April bills were withdrawn and a revised three-bill package was introduced in the Lok Sabha: the Constitution (132nd Amendment) Bill, the Delimitation (Second) Bill and the Union Territories Laws (Amendment) Second Bill. The revised package proposed a 50% increase in Lok Sabha and State Assembly seats, a freeze on each state's relative share until 2051, and delimitation based on the latest published Census, then the 2011 Census."},
      sources:[I1.bill132,I1.billSecond,I1.withdrawal]},
    {n:9,date:"2026-12-01",type:"event",person:"i1_lok",
      text:{en:"The Lok Sabha passed the Constitution (132nd Amendment) Bill by 363 votes to 166. The bill had secured the special majority required in that House, but still required approval by the Rajya Sabha and ratification by at least half of the State Legislatures."},
      sources:[I1.bill132]},
    {n:10,date:"2026-12-03",type:"event",person:"i1_rajya",
      text:{en:"The Rajya Sabha passed the Constitution (132nd Amendment) Bill by 177 votes to 65. The two related bills also cleared Parliament. The constitutional amendment still required ratification by at least 14 State Legislatures and Presidential assent."},
      sources:[I1.bill132,I1.billSecond]},
    {n:11,date:"2026-12-05",type:"reaction",person:"i1_rajya",
      text:{en:"The Rajya Sabha Secretariat asked State Legislatures to ratify the Constitution (132nd Amendment) Bill. The Union government said the amendment would be submitted to the President only after the required number of states had ratified it."},
      sources:[I1.ratify]},
    {n:12,date:"2026-12-07",type:"reaction",person:"i1_gjassembly",
      text:{en:"Gujarat announced a special Legislative Assembly sitting for 10 December to consider ratification of the 132nd Amendment. The announcement is a scheduled debate and vote, not a completed ratification."},
      sources:[I1.gujarat]},
    {n:13,date:"2026-12-07",type:"event",
      text:{en:"The Legislative Assemblies of Assam, Bihar, Manipur, Andhra Pradesh and Madhya Pradesh passed resolutions ratifying the Constitution (132nd Amendment) Bill, each by voice vote, according to ETV Bharat. Opposition members objected in several Houses: in Bihar the RJD sought a division and Leader of the Opposition Tejashwi Yadav opposed the resolution; in Assam and Manipur Congress members spoke against it, saying they backed women's reservation but not the seat increase; in Madhya Pradesh Congress walked out; and the YSRCP boycotted the Andhra Pradesh session. At least nine more state ratifications are still needed."},
      sources:[{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/assam-assembly-delimitation-bill-women-quota-passed-by-parliament-enn26120702960"},{n:"ThePrint (PTI)",u:"https://theprint.in/india/assam-assembly-passes-resolution-to-ratify-delimitation-linked-womens-reservation-bill/3119637/"},{n:"ThePrint (PTI)",u:"https://theprint.in/india/manipur-assembly-passes-resolution-to-ratify-132nd-constitutional-amendment/3119717/"},{n:"Punjab Kesari (IANS)",u:"https://english.punjabkesari.com/india/bihar-assembly-passes-resolution-ratifying-132nd-constitutional-amendment-on-delimitation-through-voice-votes"}]},
    {n:14,date:"2026-12-06",type:"reaction",
      text:{en:"In Tamil Nadu, the state government and the ruling TVK had not announced an official position on ratification, DT Next reported. Assembly officials said no official communication had been received and no special session was proposed; some TVK leaders said the party opposed the bill, while DMK president M.K. Stalin said the DMK backed it after receiving written assurances. Officials quoted by NationPress said the Assembly was likely to take up ratification in its January session."},
      sources:[{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre"},{n:"NationPress",u:"https://www.nationpress.com/national/tn-to-take-up-delimitation-bills-in-january"}]},
    {n:15,date:"2026-12-07",type:"event",
      text:{en:"On the first day of the Maharashtra Legislature's winter session in Nagpur, Deputy Chief Minister Sunetra Pawar tabled the resolution to ratify the 132nd Amendment. Both Houses debated it, but the day ended without a vote, which was put off to 8 December. Congress's Vijay Wadettiwar raised the delayed Census and safeguards for OBC, SC and ST representation; Shiv Sena (UBT) members questioned how the expanded Assembly's boundaries would be drawn. The NCP (SP) backed the resolution in the state, according to The Open Press. The result of the vote had not been reported when this update was written."},
      sources:[{n:"ITDC India ePress",u:"https://itdcindia.com/maharashtra-assembly-witnesses-heated-delimitation-debate/"},{n:"The Open Press",u:"https://theopenpress.in/article/maharashtra-delimitation-bill-132nd-amendment-vote-likely-today-8-december"}]},
    {n:16,date:"2026-12-08",type:"event",
      text:{en:"The Maharashtra Legislative Assembly passes the resolution ratifying the Constitution (132nd Amendment) Bill on the second day of the Nagpur winter session. PTI reports it was carried by voice vote; ANI reports Speaker Rahul Narwekar declared it passed by a majority. Congress and Shiv Sena (UBT) opposed it, and UNI reports opposition protests in the House. Chief Minister Devendra Fadnavis said the change would strengthen democracy and give women their share of representation, accused Congress and Shiv Sena (UBT) of missing a historic opportunity, and thanked the NCP (SP) for its support. India TV describes Maharashtra as the sixth state to ratify. No report checked confirms a separate vote in the Legislative Council.",ta:"நாக்பூர் குளிர்காலக் கூட்டத்தொடரின் இரண்டாம் நாளில், அரசியலமைப்பு (132ஆவது திருத்த) மசோதாவுக்கு ஒப்புதல் அளிக்கும் தீர்மானத்தை மகாராஷ்டிரா சட்டப்பேரவை நிறைவேற்றுகிறது. குரல் வாக்கெடுப்பில் நிறைவேறியதாக PTI-யும், பெரும்பான்மையுடன் நிறைவேறியதாகச் சபாநாயகர் ராகுல் நார்வேகர் அறிவித்ததாக ANI-யும் கூறுகின்றன. காங்கிரஸ், சிவசேனா (UBT) எதிர்த்தன; அவையில் எதிர்க்கட்சிகள் போராட்டம் நடத்தியதாக UNI கூறுகிறது. இந்த மாற்றம் ஜனநாயகத்தை வலுப்படுத்தும், பெண்களுக்கு உரிய பிரதிநிதித்துவம் தரும் என்று முதலமைச்சர் தேவேந்திர ஃபட்னவிஸ் கூறினார்; காங்கிரஸும் சிவசேனாவும் (UBT) வரலாற்று வாய்ப்பைத் தவறவிட்டதாகக் குற்றம் சாட்டி, ஆதரவளித்த தேசியவாத காங்கிரஸுக்கு (SP) நன்றி தெரிவித்தார். ஒப்புதல் அளித்த ஆறாவது மாநிலம் மகாராஷ்டிரா என இந்தியா டிவி குறிப்பிடுகிறது. சட்ட மேலவையில் தனியாக வாக்கெடுப்பு நடந்ததை, சரிபார்த்த எந்தச் செய்தியும் உறுதிப்படுத்தவில்லை."},
      sources:[{n:"ThePrint (PTI)",u:"https://theprint.in/india/maharashtra-assembly-passes-resolution-to-ratify-bill-linked-to-delimitation-and-womens-quota/3120913/"},{n:"Free Press Journal (ANI)",u:"https://www.freepressjournal.in/mumbai/maha-assembly-ratifies-132nd-constitutional-amendment-bill-cm-fadnavis-slams-congress-shiv-sena-ubt"},{n:"UNI",u:"https://www.uniindia.com/west-india/assembly-maha-delimitation-bill/270045"},{n:"India TV",u:"https://www.indiatvnews.com/maharashtra/maharashtra-assembly-ratifies-delimitation-linked-women-s-reservation-bill-becomes-sixth-state-to-back-it-2026-12-08-1061373"}]},
    {n:17,date:"2026-12-10",type:"reaction",person:"thirumavalavan",
      text:{en:"VCK president Thol. Thirumavalavan leads a protest against the Delimitation Bill at Egmore in Chennai. The Times of India reports that nearly 1,200 VCK functionaries took part and raised slogans against the BJP and RSS. Thirumavalavan argued that the proposal threatened India's diversity and could weaken minority political representation. This records an organised party demonstration and its stated concerns, not a measure of public opinion across Tamil Nadu."},
      sources:[{n:"The Times of India — VCK protest against the Delimitation Bill, 12 December 2026",u:"https://timesofindia.indiatimes.com/city/chennai/thiruma-says-delimitation-bill-part-of-rss-bjps-one-nation-one-culture-agenda/articleshow/136665239.cms"}],
      publicReaction:{intensity:6.5,emotions:{anger:7.0,anticipation:5.0,joy:0.0,trust:2.5,fear:4.0,surprise:2.0,sadness:2.0,disgust:4.0},basis:"Qualitative coding of an organised VCK demonstration and the concerns stated by its leader, reported by The Times of India on 12 December 2026; not a representative poll.",evidence:"The report says nearly 1,200 VCK functionaries demonstrated at Egmore and raised slogans against the BJP and RSS. Thirumavalavan argued that the delimitation proposal threatened India's diversity and could weaken minority representation. The score reflects the intensity and stated concerns of this organised protest only; it should not be read as the view of all Tamil Nadu residents or all opposition supporters."}}
  ],
  questions:[
    {status:"open",q:{en:"Which State Legislatures will ratify the 132nd Amendment, and when will 14 approvals be reached?"}},
    {status:"open",q:{en:"Will Tamil Nadu's Legislative Assembly support or oppose the constitutional amendment?"}},
    {status:"open",q:{en:"When will the President give assent, if the required state ratifications are secured?"}},
    {status:"open",q:{en:"How will the Delimitation Commission resolve the interaction between the proposed 50% increase and constituency-boundary rules?"}},
    {status:"open",q:{en:"What final seat allocation and constituency boundaries will be notified for each state?"}}
  ],
  promises:[], documents:[], related:[]
});

/* ---------- IN-2026-010: Cauvery water releases ---------- */
STORIES.push({
  id:"cauvery-water-releases", added:"2026-12-07", uid:"IN-2026-010", slug:"cauvery-water-sharing-releases-tamil-nadu-karnataka",
  scope:"national", place:{en:"Cauvery basin: Tamil Nadu, Karnataka, Kerala and Puducherry"}, status:"ongoing",
  nextStepText:{en:"The CWMA and CWRC continue to monitor the water-sharing schedule and reservoir flows. No next court hearing or specific new release direction was identified in the sources checked as of 7 December 2026."},
  title:{en:"Cauvery water dispute: Supreme Court leaves release monitoring to the CWMA"},
  summary:{en:"The Cauvery dispute involves Tamil Nadu, Karnataka, Kerala and Puducherry. The Supreme Court's 2018 judgment set the operative allocation framework and the Centre established the CWMA and CWRC to oversee releases. In November 2026, the Supreme Court rejected Tamil Nadu's applications for further directions, after noting that Karnataka said the initial shortfall had been made good and that the CWMA had found no backlog shortfall. Monitoring remains with the designated authorities."},
  notice:{en:"The November 2026 judgment concerns the applications before the Court and the record available for the 2026 irrigation year. It does not remove the states' underlying water-sharing obligations or resolve future distress-year disputes."},
  updates:[
    {n:1,date:"1990-06-02",type:"document",person:"i1_uniongov",mentions:["i1_tn","i1_karnataka","i1_kerala","i1_puducherry"],
      text:{en:"The Union government constituted the Cauvery Water Disputes Tribunal to adjudicate the interstate dispute involving Tamil Nadu, Karnataka, Kerala and the Union Territory of Puducherry."},
      sources:[I1.cauveryTribunal]},
    {n:2,date:"1991-06-25",type:"court",person:"sc",
      text:{en:"The tribunal issued an interim order directing Karnataka to ensure that 205 TMC of water was available in Tamil Nadu's Mettur reservoir over a water year. Karnataka challenged aspects of the interim arrangement, and the dispute continued through further proceedings."},
      sources:[I1.cauvery2018]},
    {n:3,date:"2007-02-05",type:"document",person:"i1_uniongov",
      text:{en:"The Cauvery Water Disputes Tribunal delivered its final award. It allocated 419 TMC to Tamil Nadu, 270 TMC to Karnataka, 30 TMC to Kerala and 7 TMC to Puducherry, alongside separate provisions for environmental protection and unavoidable flows to the sea."},
      sources:[I1.cauveryAward,I1.cauvery2018]},
    {n:4,date:"2013-02-19",type:"document",person:"i1_uniongov",
      text:{en:"The Union government published the tribunal's final award in the Gazette of India. Under the Inter-State River Water Disputes Act, publication gave the award the force of an order or decree of the Supreme Court."},
      sources:[I1.cauveryAward]},
    {n:5,date:"2018-02-16",type:"court",person:"sc",
      text:{en:"The Supreme Court modified the tribunal's allocation. Karnataka's share was increased from 270 TMC to 284.75 TMC, while Tamil Nadu's share was reduced from 419 TMC to 404.25 TMC. Kerala's 30 TMC and Puducherry's 7 TMC allocations were retained."},
      sides:[
        {side:{en:"Tamil Nadu"},text:{en:"Sought to preserve the allocation made by the tribunal and raised concerns about the impact of Karnataka's projects and water use."}},
        {side:{en:"Karnataka"},text:{en:"Sought a larger allocation, including for drinking and domestic requirements."}},
        {side:{en:"Supreme Court"},text:{en:"Modified the allocations, increasing Karnataka's share by 14.75 TMC and reducing Tamil Nadu's share by the same amount."}}
      ],
      result:{en:"The Supreme Court's modified allocation became the operative framework for sharing Cauvery water."},
      sources:[I1.cauvery2018]},
    {n:6,date:"2018-06-01",type:"document",person:"i1_uniongov",
      text:{en:"The Union government notified the Cauvery Water Management Scheme, establishing the CWMA and CWRC to oversee and regulate implementation of the tribunal's award as modified by the Supreme Court."},
      sources:[I1.cauveryScheme,I1.cauvery2026]},
    {n:7,date:"2026-07-14",type:"reaction",person:"i1_tn",mentions:["i1_cwma"],
      text:{en:"Tamil Nadu wrote to the CWMA seeking directions for Karnataka to release water from its reservoirs and make good an alleged shortfall. The state cited a rainfall deficit during the 2026 irrigation year."},
      sources:[I1.cauvery2026]},
    {n:8,date:"2026-07-30",type:"document",person:"i1_cwma",mentions:["i1_cwrc","i1_karnataka"],
      text:{en:"At its 54th meeting, the CWMA directed Karnataka to ensure releases from the Krishnaraja Sagara and Kabini reservoirs so that flows of 3,500 cusecs would be recorded at Billigundulu for 15 days, starting on 29 July. It also called on the basin states to conserve water and manage reservoirs carefully."},
      sources:[I1.cauvery2026]},
    {n:9,date:"2026-09-24",type:"document",person:"i1_cwma",mentions:["i1_cwrc","i1_karnataka"],
      text:{en:"At its 58th meeting, the CWMA concluded that there was no backlog shortfall in the water releases. It issued further directions for Karnataka to maintain the stipulated daily average flows, with compliance to be monitored by the CWMA and CWRC."},
      sources:[I1.cauvery2026]},
    {n:10,date:"2026-11-20",type:"court",person:"sc",mentions:["i1_tn","i1_karnataka","i1_cwma","i1_cwrc"],
      text:{en:"The Supreme Court dismissed Tamil Nadu's applications seeking directions on water releases and alleged shortfalls. The Court noted Karnataka's submission that an initial deficit had been made good after rainfall improved in Wayanad, and that Tamil Nadu had acknowledged this position in its response. It also relied on the CWMA's September finding that there was no backlog shortfall. The Court left disputed calculations and routine monitoring to the CWMA and CWRC. A separate DMK application was dismissed because the party was not a party to the original tribunal proceedings."},
      sides:[
        {side:{en:"Tamil Nadu"},text:{en:"Argued that Karnataka had not complied with CWMA directions and that a shortfall remained in the 2026 irrigation year."}},
        {side:{en:"Karnataka"},text:{en:"Said the initial shortfall had been made good through subsequent releases and that the annual release schedule could account for temporary deficits."}},
        {side:{en:"Supreme Court"},text:{en:"Dismissed the applications, finding that the designated expert authorities were already monitoring the releases and should assess disputed flow calculations."}}
      ],
      result:{en:"No additional release direction was issued by the Supreme Court. Monitoring remained with the CWMA and CWRC."},
      sources:[I1.cauvery2026]}
  ],
  questions:[
    {status:"open",q:{en:"Will the CWMA and CWRC publish the reservoir and Billigundulu flow data needed to independently verify compliance?"}},
    {status:"open",q:{en:"How will the authorities determine distress-year adjustments if rainfall and inflows remain deficient?"}},
    {status:"open",q:{en:"Will the annual allocations be met in the 2026–27 water year?"}},
    {status:"open",q:{en:"Will the four basin governments agree on a more predictable process for handling future shortages?"}}
  ],
  promises:[], documents:[], related:["mekedatu-dam"]
});

/* ---------- IN-2026-011: Mullaperiyar dam safety ---------- */
STORIES.push({
  id:"mullaperiyar-dam-safety", added:"2026-12-07", uid:"IN-2026-011", slug:"mullaperiyar-dam-safety-review-kerala-tamil-nadu",
  scope:"national", state:"kerala", place:{en:"Idukki, Kerala; interstate implications for Tamil Nadu"}, status:"ongoing",
  nextStepText:{en:"The comprehensive dam-safety evaluation is subject to a statutory December 2026 completion timeline, according to the Union government's July parliamentary answer. No final report or confirmed submission date was found in the sources checked as of 7 December 2026."},
  title:{en:"Mullaperiyar dam safety: expert review underway amid Kerala–Tamil Nadu differences"},
  summary:{en:"Mullaperiyar dam is located in Kerala and operated by Tamil Nadu under a long-term lease arrangement. The Supreme Court's 2014 judgment allowed the reservoir level to be raised to 142 feet and established a supervisory committee; a fresh comprehensive safety evaluation was later directed under the Dam Safety Act framework. An NDSA expert panel began its field assessment in September 2026. Kerala has submitted technical objections and sought a rigorous review, while Tamil Nadu's position has been that the dam can continue operating with maintenance and strengthening."},
  notice:{en:"The 2014 Supreme Court ruling addressed the evidence and issues before it at that time; it should not be described as a guarantee of future safety. Kerala's safety concerns and Tamil Nadu's position are competing state submissions, not final findings of the 2026 expert panel. The 27 July 2026 Rajya Sabha answer lists five members of the NDSA-appointed Independent Panel of Experts. Some September reports describe a six-member supervisory committee or inspection group and give different membership descriptions. The sources checked do not clearly reconcile whether these are the same body or separate arrangements, so the reported six-member group is not treated here as the formal NDSA panel composition."},
  updates:[
    {n:1,date:"1886-10-29",type:"document",person:"i1_tn",mentions:["i1_kerala"],
      text:{en:"The governments of Travancore and the Madras Presidency executed a 999-year lease agreement concerning the Periyar lands and water. The agreement later became the basis for Tamil Nadu's rights to operate the Mullaperiyar dam, which is located in present-day Kerala."},
      sources:[I1.mullLease]},
    {n:2,date:"2014-05-07",type:"court",person:"sc",mentions:["i1_tn","i1_kerala"],
      text:{en:"The Supreme Court ruled in the interstate dispute and allowed the Mullaperiyar reservoir level to be restored to 142 feet. It held that Kerala's legislation restricting the level to 136 feet could not override the Court's earlier decision. The Court also provided for a three-member supervisory committee with representatives from the Centre, Kerala and Tamil Nadu."},
      sides:[
        {side:{en:"Tamil Nadu"},text:{en:"Argued that the dam had been strengthened and that it should be allowed to operate at the 142-foot level."}},
        {side:{en:"Kerala"},text:{en:"Raised concerns about dam safety and downstream risk, and opposed raising the reservoir level."}},
        {side:{en:"Supreme Court"},text:{en:"Allowed restoration to 142 feet and established a supervisory committee to monitor safety and implementation."}}
      ],
      result:{en:"The 142-foot operating level was permitted, subject to the supervisory and safety arrangements set out by the Court."},
      sources:[I1.mull2014]},
    {n:3,date:"2021-12-13",type:"document",person:"i1_uniongov",
      text:{en:"The Dam Safety Act, 2021 received Presidential assent. It created a national framework for the surveillance, inspection, maintenance and safety oversight of specified dams, including Mullaperiyar."},
      sources:[I1.damSafetyAct]},
    {n:4,date:"2022-04-08",type:"court",person:"sc",mentions:["i1_ndsa","i1_tn","i1_kerala"],
      text:{en:"The Supreme Court considered the new Dam Safety Act and the existing supervisory arrangements for Mullaperiyar. It addressed the need for the statutory National Dam Safety Authority structure and a comprehensive safety evaluation, while maintaining interim oversight arrangements during the transition."},
      sides:[
        {side:{en:"Tamil Nadu"},text:{en:"Raised issues concerning the statutory safety framework and its responsibilities as the dam owner and operator."}},
        {side:{en:"Kerala"},text:{en:"Sought effective oversight and a comprehensive assessment of the dam's safety."}},
        {side:{en:"Supreme Court"},text:{en:"Directed the statutory safety framework to be put in place and provided for a comprehensive safety evaluation under the applicable law."}}
      ],
      sources:[I1.mull2022]},
    {n:5,date:"2026-01-06",type:"document",person:"i1_ndsa",mentions:["i1_balrajpanel"],
      text:{en:"The National Dam Safety Authority constituted a five-member Independent Panel of Experts to carry out the Comprehensive Dam Safety Evaluation of Mullaperiyar. The panel was chaired by former NHPC chairman and managing director Balraj Joshi."},
      sources:[I1.mullPanel]},
    {n:6,date:"2026-06-25",type:"reaction",person:"i1_ndsa",mentions:["i1_kerala","i1_balrajpanel"],
      text:{en:"The NDSA wrote to Kerala asking the state to nominate an independent expert to represent it on the Mullaperiyar evaluation panel. The request followed the replacement of a Kerala-nominated member who, according to the Union government's later explanation, had said he could not continue for personal reasons. Kerala had objected to the way the replacement was handled."},
      sources:[I1.mullPanel,I1.mullJune]},
    {n:7,date:"2026-07-27",type:"document",person:"i1_uniongov",mentions:["i1_ndsa","i1_kerala","i1_balrajpanel"],
      text:{en:"The Ministry of Jal Shakti told the Rajya Sabha that the panel had been constituted on 6 January, that the Kerala-nominated member had expressed an inability to continue, and that a replacement expert had been nominated. The answer listed five members and said the comprehensive evaluation had a statutory completion timeline of December 2026."},
      sources:[I1.mullPanel]},
    {n:8,date:"2026-09-02",type:"event",person:"i1_balraj",mentions:["i1_balrajpanel","i1_ndsa"],
      text:{en:"The five-member NDSA-appointed expert panel completed the first phase of its field evaluation at Mullaperiyar. The inspection covered the main dam, gallery and Baby Dam, and examined structural condition and seismic vulnerability. Panel chairman Balraj Joshi said further inspections would be decided after a meeting with representatives of Kerala and Tamil Nadu."},
      sources:[I1.mullPanel,I1.mullSep2]},
    {n:9,date:"2026-09-03",type:"reaction",person:"i1_james",mentions:["i1_kerala","i1_balrajpanel"],
      text:{en:"Kerala's adviser on interstate water disputes said the state wanted the evaluation to follow the terms of reference fixed in August 2025. Kerala said it had submitted concerns covering hydrological safety, structural condition, seismic risk, seepage and the need for detailed examination."},
      sources:[I1.mullSep3]},
    {n:10,date:"2026-09-29",type:"reaction",person:"i1_kerala",mentions:["i1_balrajpanel","i1_tn"],
      text:{en:"The New Indian Express reported that Kerala's chief engineer (interstate water) submitted a detailed note to a six-member committee described in the report as an independent supervisory committee. Kerala cited differences between earlier IIT Roorkee and Central Water Commission assessments and objected to the 142-foot rule-curve level. The July parliamentary answer separately lists a five-member NDSA-appointed expert panel; the available reports do not clearly explain the relationship between the two committee descriptions. These are Kerala's submissions, not findings of the safety evaluation."},
      sources:[I1.mullSep29]}
  ],
  questions:[
    {status:"open",q:{en:"What are the final findings of the NDSA panel's structural, hydrological and seismic evaluation?"}},
    {status:"open",q:{en:"Did the panel accept Kerala's request to re-examine differences between earlier technical assessments?"}},
    {status:"open",q:{en:"What additional maintenance or strengthening work will Tamil Nadu be permitted or required to carry out?"}},
    {status:"open",q:{en:"Will the panel's report be submitted within the December 2026 statutory timeline?"}},
    {status:"open",q:{en:"Will Kerala and Tamil Nadu agree on a long-term safety and water-management arrangement?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-i2.js ---- */
/* ===== Savukku Shankar legal proceedings tracker, researched to 7 Dec 2026 =====
   Multiple distinct matters are tracked separately. Allegations are attributed to the prosecution/complainants;
   bail, detention and quashing decisions are not findings of guilt. Appeal status is not inferred.
*/
Object.assign(PEOPLE, {
  savukku:{num:1423,slug:"a-shankar-savukku-shankar",kind:"writer",name:{en:"A. Shankar (Savukku Shankar)"},detail:{en:"YouTuber and political commentator; subject of multiple separate criminal and contempt proceedings"}},
  savukku_police:{num:1424,slug:"tamil-nadu-police",kind:"agency",name:{en:"Tamil Nadu Police"},detail:{en:"State police force involved in investigations and prosecutions discussed in this tracker"}}
});

var SAVUKKU_SOURCES = {
  contempt:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2022/Nov/11/youtubers-jail-term-suspended-but-tn-cops-arrest-him-in-four-cases-2517503.html"},
  contemptBail:{n:"LiveLaw",u:"https://www.livelaw.in/news-updates/madras-high-court-grants-bail-to-youtuber-activist-savukku-shankar-after-suspesion-of-sentence-by-sc-214699"},
  contemptClosed:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/madurai/hc-disposes-of-contempt-proceedings-against-savukku-shankar/amp_articleshow/132749527.cms"},
  fir16:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-stays-action-against-youtuber-savukku-shankar-in-16-tn-police-firs-266717"},
  sc2025:{n:"Supreme Court of India",u:"https://www.sci.gov.in/sci-get-pdf/?diary_no=362012024&from=latest_judgements_order&order_date=2025-02-24&type=j"},
  ndpsCharge:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2024/Jul/05/savukku-shankar-charge-sheeted-in-ganja-case"},
  ndpsDetention:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/youtuber-savukku-shankar-detained-under-goondas-act-in-ganja-case/articleshow/112474908.cms"},
  ndpsWarrant:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/madurai/savukku-shankar-arrested-after-court-issues-non-bailable-warrant/articleshow/116408120.cms"},
  scJan:{n:"Supreme Court order (PDF)",u:"https://s3.courtbook.in/2026/01/Savukku_Shankar_order_-1-1.pdf"},
  interimBail:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Dec/26/madras-hc-grants-interim-bail-to-youtuber-savukku-shankar-pulls-up-state-for-curtailing-personal-liberty"},
  arrestApr:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/absconding-youtuber-held-in-andhra/articleshow/130123046.cms"},
  goondasRevoked:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/May/21/tn-govt-revokes-goondas-act-against-savukku-shankar-orders-his-immediate-release"},
  stoneBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-attempt-to-murder-case-bail-granted-534070"},
  stoneStay:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/savukku-shankar-case-madras-high-court-restrains-police-from-filing-final-report"},
  extortionBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-bail-extortion-case-534970"},
  extortionOrder:{n:"Madras High Court order (PDF via LiveLaw)",u:"https://www.livelaw.in/pdf_upload/2026/11/19/savukku-shankar-v-the-state-713117.pdf"},
  extortionReport:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-extortion-case-refused-to-quash-559106"},
  newsreaderConviction:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/savukku-shankar-gets-3-year-jail-term-in-defamation-case-filed-by-former-newsreader"},
  newsreaderOther:{n:"India Today",u:"https://www.indiatoday.in/india/tamil-nadu/story/savukku-shankar-sentenced-3-years-chennai-remarks-sun-tv-newsreader-3005960-2026-09-29"}
};

/* ---------- TN-2026-030: Savukku Shankar legal proceedings ---------- */
STORIES.push({
  id:"savukku-shankar-cases", added:"2026-12-07", uid:"TN-2026-030", slug:"savukku-shankar-cases-courts-arrests-conviction",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: an overview of separate court cases and proceedings"},
  summary:{en:"A. Shankar, known as Savukku Shankar, has been involved in several distinct legal proceedings. They include the 2024 interview-related FIR cluster, a separate Theni NDPS prosecution, the 2025 extortion case, a 2026 case alleging an attack on police personnel, a case arising from a former newsreader's 2013 complaint that resulted in a 2026 conviction, and a 2022 criminal-contempt proceeding that was disposed of in July 2026. These are not one case and should not be counted as a single set of allegations. Four matters have separate trackers linked below; the NDPS and contempt proceedings remain concise historical sections here."},
  nextStepText:{en:"Use the connected case trackers for the latest verified procedural position in the interview-related FIRs, extortion prosecution, police-assault case and former-newsreader case. The current trial status of the Theni NDPS case and the appeal/sentence-suspension status following the September 2026 conviction remain to be verified."},
  notice:{en:"This is a person-level overview, not a complete case register. Each proceeding has its own allegations, legal basis, court record and outcome. The 37/38-case figures reported in 2025–26 are dated snapshots and must not be presented as a current case count. Allegations are attributed to complainants or the prosecution; Shankar's denials and legal submissions are noted where reported. Bail is not acquittal, preventive detention is not a criminal conviction, and refusal to quash a charge sheet is not a finding of guilt. The former newsreader complainant is not named here."},
  updates:[
    {n:1,date:"2022-09-15",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court sentenced Shankar to six months' simple imprisonment for criminal contempt over remarks about corruption in the higher judiciary."},
      sources:[SAVUKKU_SOURCES.contempt]},
    {n:2,date:"2022-11-11",type:"court",person:"sc",mentions:["savukku","mhc"],
      text:{en:"The Supreme Court suspended the six-month contempt sentence pending appeal and directed the Madras High Court to fix conditions for release. Suspension of sentence was not an acquittal."},
      sources:[SAVUKKU_SOURCES.contempt,SAVUKKU_SOURCES.contemptBail]},
    {n:3,date:"2024-05-04",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Coimbatore police arrested Shankar over remarks allegedly made about women police personnel in a YouTube interview. Multiple related FIRs followed in different districts. Separately, Theni police registered an NDPS case after alleging that ganja was found in a vehicle associated with him. These proceedings have different legal bases and are tracked separately."},
      sources:[SAVUKKU_SOURCES.fir16,SAVUKKU_SOURCES.ndpsCharge]},
    {n:5,date:"2025-02-24",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court directed that investigations in 15 FIRs arising from the same interview be transferred to Coimbatore Cyber Crime Police Station and examined with the primary Coimbatore case. It said a Tiruchirappalli FIR related to a different incident should continue separately. The order did not decide the merits."},
      sources:[SAVUKKU_SOURCES.sc2025]},
    {n:6,date:"2024-07-05",type:"document",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police filed a charge sheet in the Theni NDPS case, alleging possession of 409 grams of ganja. The case remained separate from the interview-related FIRs. A later court-status listing identified the matter as pending trial; a current hearing status has not been verified."},
      sources:[SAVUKKU_SOURCES.ndpsCharge]},
    {n:8,date:"2024-12-17",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"A Madurai NDPS special court issued a non-bailable warrant after Shankar failed to appear for a hearing, and police arrested him. Reports said he had previously received conditional bail in July 2024. A subsequent report said the court granted conditional bail again after the December arrest."},
      sources:[SAVUKKU_SOURCES.ndpsWarrant,{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2024/Dec/25/savukku-shankar-granted-conditional-bail-in-ganja-case"}]},
    {n:10,date:"2025-12-13",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police arrested Shankar in connection with complaints concerning alleged extortion from a film producer. Shankar denied the allegations and described the case as malicious. This prosecution is separate from the interview-related FIRs and the NDPS case."},
      sources:[SAVUKKU_SOURCES.interimBail,SAVUKKU_SOURCES.extortionReport]},
    {n:13,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"After the interim-bail period in the extortion case expired and Shankar did not surrender, police arrested him in Ongole, Andhra Pradesh. A separate case was then registered over an alleged attack on police personnel while he was being transported to Puzhal prison."},
      sources:[SAVUKKU_SOURCES.arrestApr,SAVUKKU_SOURCES.stoneBail]},
    {n:14,date:"2026-04-09",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"A separate preventive-detention order was issued against Shankar under the Tamil Nadu Goondas Act. This was not a conviction in any of the criminal cases."},
      sources:[SAVUKKU_SOURCES.goondasRevoked]},
    {n:15,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police registered a separate case alleging that Shankar and others attacked escorting personnel and pelted stones during his transport after the Ongole arrest. Shankar disputed the prosecution account. The case is not part of the 2025 extortion prosecution."},
      sources:[SAVUKKU_SOURCES.stoneBail,SAVUKKU_SOURCES.stoneStay]},
    {n:16,date:"2026-05-13",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted conditional bail to Shankar in the separate case alleging an attack on police personnel. Bail did not decide the merits of the allegations."},
      sources:[SAVUKKU_SOURCES.stoneBail]},
    {n:17,date:"2026-05-20",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted bail to Shankar in the 2025 extortion case after noting that the investigation was complete and a charge sheet had been filed. The case continued; bail was not an acquittal."},
      sources:[SAVUKKU_SOURCES.extortionBail]},
    {n:18,date:"2026-05-21",type:"reaction",person:"savukku_police",mentions:["savukku"],
      text:{en:"The Tamil Nadu government revoked the preventive-detention order under the Goondas Act after the Advisory Board found insufficient grounds for continued detention. The revocation did not terminate the separate criminal prosecutions."},
      sources:[SAVUKKU_SOURCES.goondasRevoked]},
    {n:19,date:"2026-06-01",type:"court",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"The Madras High Court restrained police from filing a final report in the separate police-assault/attempt-to-murder case until disposal of Shankar's petition seeking to quash that FIR. The petition was listed for further hearing on 19 June 2026; a later outcome was not verified."},
      sources:[SAVUKKU_SOURCES.stoneStay]},
    {n:20,date:"2026-07-31",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court disposed of the suo motu criminal-contempt proceedings initiated in 2022, stating that no further orders were required. The earlier six-month sentence had been suspended by the Supreme Court in November 2022."},
      sources:[SAVUKKU_SOURCES.contemptClosed]},
    {n:21,date:"2026-09-29",type:"court",person:"egmoremagistrate",mentions:["savukku"],
      text:{en:"An Egmore magistrate court convicted Shankar in a separate case arising from a former newsreader's 2013 complaint and imposed imprisonment and a ₹20,000 fine. Media reports differ on whether the effective prison term was three years total or three years under each of two provisions. Shankar was reportedly given 30 days to appeal; the appeal and sentence-suspension status were not established by 7 December 2026."},
      sources:[SAVUKKU_SOURCES.newsreaderConviction,SAVUKKU_SOURCES.newsreaderOther]},
    {n:22,date:"2026-11-04",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court dismissed Shankar's petition to quash the charge sheet in the Adambakkam extortion case and directed the trial court to complete the trial within six months from receipt of the order. The dismissal is not a conviction; Shankar may raise his defence before the trial court."},
      sources:[SAVUKKU_SOURCES.extortionOrder,SAVUKKU_SOURCES.extortionReport]}
  ],
  questions:[
    {status:"open",q:{en:"Has Shankar filed an appeal against the 29 September 2026 conviction, and has any court suspended the sentence pending appeal?"}},
    {status:"open",q:{en:"What is the current procedural status of the 2025 extortion case after the High Court refused to quash its charge sheet on 4 November 2026?"}},
    {status:"open",q:{en:"What happened to the petition seeking to quash the separate case alleging an attack on police personnel, and was the restraint on filing a final report later modified?"}},
    {status:"open",q:{en:"What is the current status of the Theni NDPS case and its trial after the 2024 charge sheet, bail and non-bailable warrant proceedings?"}},
    {status:"open",q:{en:"What is the final appellate status of the 2022 criminal-contempt sentence, after the Supreme Court suspended it and the Madras High Court disposed of the contempt proceedings in July 2026?"}},
    {status:"open",q:{en:"What is the present case-by-case count of pending FIRs, charge sheets, trials, appeals and closed proceedings? The 37-case figure in the January 2026 Supreme Court record is a dated snapshot, not a current total."}}
  ],
  promises:[], documents:[], related:[
    {id:"savukku-interview-firs",why:{en:"Connected FIRs arising from the 2024 interview"}},
    {id:"savukku-extortion-case",why:{en:"Separate 2025 extortion prosecution"}},
    {id:"savukku-police-assault-case",why:{en:"Separate 2026 case alleging an attack on police personnel"}},
    {id:"savukku-newsreader-case",why:{en:"Separate case arising from the former newsreader's complaint and 2026 conviction"}}
  ]
});


/* ---- batch-i3.js ---- */
/* ===== TN-2026-031: Tamil Nadu free bus travel for women =====
   Researched to 7 Dec 2026. Distinguishes the original Vidiyal Payanam scheme
   from the expanded Vettri Payanam rollout. Ridership figures are reported
   passenger volumes, not verified counts of unique individual beneficiaries.
*/
Object.assign(PEOPLE, {
  transport_dept:{num:1425,slug:"tamil-nadu-transport-department",kind:"agency",name:{en:"Tamil Nadu Transport Department"},detail:{en:"State department responsible for public transport policy and oversight of state transport undertakings"}}
});

var WOMEN_BUS_SOURCES = {
  launch:{n:"Tamil Arasu, Government of Tamil Nadu",u:"https://www.tamildigitallibrary.in/admin/assets/periodicals/TVA_PRL_0030822/TVA_PRL_0030822_Tamil_Arasu_Vol_51_no_10_11_2021.pdf#page=6"},
  cag:{n:"Citizen consumer and civic Action Group (CAG)",u:"https://www.cag.org.in/sites/default/files/database/Fair%20Fares_Towards_Gender-Inclusive-Public-Transport.pdf"},
  cagSummary:{n:"CAG — Fair Fares study",u:"https://www.cag.org.in/database/fair-fares-towards-gender-inclusive-public-transport"},
  budget2025:{n:"Tamil Nadu Budget 2025–26",u:"https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf#page=66"},
  interimBudget:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Feb/18/rs-4000-crore-set-aside-for-free-govt-bus-ride-scheme"},
  policyNote:{n:"Transport Department Policy Note 2026–27 (hosted copy)",u:"https://essaaracademy.in/policy-notes/transport"},
  expansion:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Aug/25/tn-government-expands-free-bus-travel-for-women-to-deluxe-mofussil-buses"},
  review:{n:"Tamil Nadu government press release, 21 September 2026 (reproduced)",u:"https://tntrack.org/ta/activities/a1009/"},
  launchExpanded:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Oct/02/cm-vijay-launches-expanded-vettri-payanam-scheme-84-lakh-women-to-benefit-daily"},
  launchExpanded2:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/cm-vijay-rides-76b-to-kick-off-vettri-payanam-20"},
  clarification:{n:"Tamil Nadu Transport Department press release No. 947, 30 October 2026 (reproduced)",u:"https://tntrack.org/activities/a1250/"}
};

STORIES.push({
  id:"women-free-bus-travel-tamil-nadu", added:"2026-12-07", uid:"TN-2026-031", slug:"tamil-nadu-free-bus-travel-women-vidiyal-vettri-payanam",
  scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu's free bus travel scheme for women: Vidiyal Payanam to Vettri Payanam"},
  summary:{en:"Tamil Nadu began free travel for women on ordinary government buses in May 2021. The programme, widely known as Vidiyal Payanam, was expanded on 2 October 2026 under the name Vettri Payanam to cover additional urban and mofussil services. The government says the expansion increased daily women and transgender passenger volumes. The scale of the benefit, the cost to the public finances, the quality of bus services and the longer-term effects on women's mobility remain important questions."},
  notice:{en:"Ridership figures in government statements are reported passenger volumes or journeys, not necessarily unique people. The 2026 expansion changed which bus categories were eligible. Pre-expansion and post-expansion figures should not be compared without checking their dates, passenger categories and measurement methods. The ₹6,000-crore annual cost was an estimate announced for the expanded scheme; it is not the same as audited expenditure."},
  nextStepText:{en:"The next useful evidence is a published post-expansion monthly series showing journeys by bus category, reimbursements paid to transport corporations and service performance. No independently audited post-expansion outcome assessment was identified in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2021-05-07",type:"document",person:"i1_tn",
      text:{en:"The Tamil Nadu government issued orders for free travel by women, including working women and students in higher education, on ordinary-fare buses operated by state transport corporations. The government said the additional cost to transport corporations would be reimbursed as a subsidy. The facility was scheduled to begin the following day."},
      sources:[WOMEN_BUS_SOURCES.launch]},
    {n:2,date:"2021-05-08",type:"event",person:"i1_tn",
      text:{en:"Free travel began on ordinary-fare government buses across Tamil Nadu. The original scheme was later widely referred to as Vidiyal Payanam. Eligibility was linked to the category of bus, rather than being a general free-travel pass for every government bus service."},
      sources:[WOMEN_BUS_SOURCES.launch,WOMEN_BUS_SOURCES.budget2025]},
    {n:3,date:"2024-02-20",type:"document",person:"i1_cag",
      text:{en:"Citizen consumer and civic Action Group published its Fair Fares study, based on a survey of 3,000 women across six Tamil Nadu cities. The study reported that women saved money on transport and that many used the savings for household needs, food and education. Its findings describe the surveyed women and should not be treated as a statewide administrative count or a causal evaluation of every outcome."},
      sources:[WOMEN_BUS_SOURCES.cag,WOMEN_BUS_SOURCES.cagSummary]},
    {n:4,date:"2025-03-14",type:"document",person:"i1_tn",
      text:{en:"The Tamil Nadu Budget for 2025–26 allocated ₹3,600 crore as subsidy for Vidiyal Payanam. This was a budget allocation, not a statement of final expenditure or the total economic value of all journeys."},
      sources:[WOMEN_BUS_SOURCES.budget2025]},
    {n:5,date:"2026-02-18",type:"document",person:"i1_tn",
      text:{en:"The 2026–27 interim budget increased the allocation for the free bus travel scheme from ₹3,600 crore to ₹4,000 crore. The announcement preceded the later expansion to additional bus categories in October."},
      sources:[WOMEN_BUS_SOURCES.interimBudget]},
    {n:6,date:"2026-08-23",type:"document",person:"transport_dept",
      text:{en:"The Transport Department's 2026–27 policy note recorded 1,023.18 crore zero-fare journeys by women up to 23 August 2026. It reported an average of 71.70 lakh women travelling daily on the then-eligible ordinary services and listed ₹3,999 crore as the 2026–27 budget estimate for the scheme. These figures describe the pre-expansion arrangement."},
      sources:[WOMEN_BUS_SOURCES.policyNote]},
    {n:7,date:"2026-08-24",type:"reaction",person:"vijay",mentions:["transport_dept"],
      text:{en:"Chief Minister C. Joseph Vijay announced in the Legislative Assembly that the free-travel facility would be expanded under the name Vettri Payanam from 2 October. The announced categories included urban Express, Limited Stop Service (LSS) and Deluxe buses, Mofussil Ordinary buses, and Ghat Ordinary services on routes exceeding 40 km. The government estimated an annual cost of about ₹6,000 crore. This was an announcement of the planned expansion, not evidence that the expanded service had already begun."},
      sources:[WOMEN_BUS_SOURCES.expansion]},
    {n:8,date:"2026-09-21",type:"document",person:"transport_dept",
      text:{en:"A government review of launch preparations said the expanded scheme would cover 12,692 buses. The release described integration of electronic ticketing machines and planned trial runs ahead of the October launch. The bus count was a pre-launch operational figure."},
      sources:[WOMEN_BUS_SOURCES.review]},
    {n:9,date:"2026-10-02",type:"event",person:"vijay",mentions:["transport_dept"],
      text:{en:"The government launched Vettri Payanam. The expanded categories included urban Express, LSS and Deluxe services, Mofussil Ordinary buses and Ghat Ordinary services on routes exceeding 40 km. The New Indian Express reported that 12,692 buses were included and that long-distance SETC services remained excluded. DT Next reported a count of 12,695 buses. The difference between the published counts has not been reconciled in the sources checked."},
      sources:[WOMEN_BUS_SOURCES.launchExpanded,WOMEN_BUS_SOURCES.launchExpanded2]},
    {n:10,date:"2026-10-30",type:"document",person:"transport_dept",
      text:{en:"In press release No. 947, the Transport Department said 12,695 of the 19,413 buses scheduled to operate daily were covered by Vettri Payanam. It reported that average daily women and transgender passenger volume had risen from 72.64 lakh before the expansion to 89.99 lakh after its implementation, an increase of 17.35 lakh or 23.88%. The release also said the state provided monthly subsidies and advances to support transport corporations. These are departmental figures; the release did not provide a detailed underlying dataset or an independent audit of the claimed increase."},
      sources:[WOMEN_BUS_SOURCES.clarification,WOMEN_BUS_SOURCES.launchExpanded2]}
  ],
  questions:[
    {status:"open",q:{en:"How many journeys have been made each month since the 2 October expansion, broken down by bus category, district and passenger category? Are the reported daily passenger totals journeys rather than unique individuals?"}},
    {status:"open",q:{en:"How much has the government actually reimbursed transport corporations since the expansion, and how does this compare with the announced annual estimate of about ₹6,000 crore and the pre-expansion 2026–27 budget allocation of ₹3,999 crore?"}},
    {status:"open",q:{en:"Are eligible buses sufficiently frequent, accessible and reliable, particularly on rural and hill routes? Published ridership totals alone do not establish service quality."}},
    {status:"open",q:{en:"What evidence is available on changes in women's access to work, education, healthcare and public spaces after the expansion, beyond self-reported savings and passenger counts?"}},
    {status:"open",q:{en:"Why do the published launch reports give slightly different covered-bus totals—12,692 and 12,695—and has the department issued a reconciled figure?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-i4.js ---- */
/* ===== Savukku Shankar: separate case trackers =====
   Researched to 7 Dec 2026. These stories separate distinct proceedings;
   no allegation is treated as a finding unless a court has convicted.
*/
Object.assign(PEOPLE, {
  egmoremagistrate:{num:1426,slug:"egmore-additional-chief-metropolitan-magistrate-court",kind:"court",name:{en:"Egmore Additional Chief Metropolitan Magistrate Court"},detail:{en:"Trial court in the case arising from the former newsreader's complaint"}}
});

var SAVUKKU_CASE_SOURCES = {
  interviewScStay:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-stays-action-against-youtuber-savukku-shankar-in-16-tn-police-firs-266717"},
  interviewScOrder:{n:"Supreme Court of India",u:"https://www.sci.gov.in/sci-get-pdf/?diary_no=362012024&from=latest_judgements_order&order_date=2025-02-24&type=j"},
  interviewTransfer:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Apr/11/15-cases-against-savukku-transferred-to-coimbatore"},
  interviewStatus:{n:"Madras High Court order and case-status report (reproduced)",u:"https://www.casemine.com/judgement/in/689a477adadf1f758a9cbbf9"},
  scJan:{n:"Supreme Court order (PDF)",u:"https://s3.courtbook.in/2026/01/Savukku_Shankar_order_-1-1.pdf"},
  extortionInterim:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Dec/26/madras-hc-grants-interim-bail-to-youtuber-savukku-shankar-pulls-up-state-for-curtailing-personal-liberty"},
  extortionArrest:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/absconding-youtuber-held-in-andhra/articleshow/130123046.cms"},
  extortionBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-bail-extortion-case-534970"},
  extortionOrder:{n:"Madras High Court order (PDF via LiveLaw)",u:"https://www.livelaw.in/pdf_upload/2026/11/19/savukku-shankar-v-the-state-713117.pdf"},
  extortionReport:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-extortion-case-refused-to-quash-559106"},
  assaultBail:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/May/14/madras-hc-grants-bail-to-youtuber-savukku-shankar-in-attempt-to-murder-case"},
  assaultRestraint:{n:"LiveLaw",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-savukku-shankar-attempt-to-murder-case-no-final-report-536448"},
  assaultRestraint2:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/savukku-shankar-case-madras-high-court-restrains-police-from-filing-final-report"},
  newsreaderTNM:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/savukku-shankar-gets-3-year-jail-term-in-defamation-case-filed-by-former-newsreader"},
  newsreaderTOI:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/youtuber-savukku-shankar-sentenced-to-three-years-of-rigorous-imprisonment/amp_articleshow/134600040.cms"},
  newsreaderNDTV:{n:"NDTV",u:"https://www.ndtv.com/india-news/youtuber-savukku-shankar-gets-3-years-jail-in-2013-defamation-threat-case-12116860"}
};

/* TN-2026-032: connected interview-related FIRs */
STORIES.push({
  id:"savukku-interview-firs", added:"2026-12-07", uid:"TN-2026-032", slug:"savukku-shankar-women-police-interview-firs",
  scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Savukku Shankar: FIRs arising from the 2024 interview about women police personnel"},
  summary:{en:"This tracker follows the connected police cases arising from a May 2024 YouTube interview in which A. Shankar, known as Savukku Shankar, allegedly made derogatory remarks about women police personnel. Multiple FIRs were registered in different districts. The Supreme Court later directed 15 related investigations to be transferred to Coimbatore and considered together with the primary Coimbatore case. A separate Tiruchirappalli FIR was identified as arising from a different incident and is not included in this cluster."},
  notice:{en:"This is one connected case cluster, not a claim that every FIR is identical or that all proceedings have the same status. The Supreme Court's transfer order did not decide the merits. A July 2025 police status report reproduced in a later Madras High Court proceeding is a dated snapshot of a broader set of cases against Shankar; it must not be treated as the current status of this cluster. Allegations remain allegations unless proved in court."},
  nextStepText:{en:"The next step is to establish the current case-by-case status of Crime No.123/2024 and the 15 transferred matters: which charge sheets or closure reports were filed, which matters reached trial, and whether any later orders modified the Supreme Court's directions. The latest reliable consolidated status located for this tracker is dated July 2025."},
  updates:[
    {n:1,date:"2024-05-04",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Coimbatore cybercrime police arrested Shankar over remarks allegedly made about women police personnel during a YouTube interview. Police registered a primary case in Coimbatore, followed by multiple FIRs in other districts arising from the same interview."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScStay]},
    {n:2,date:"2024-08-14",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court stayed coercive action in 16 FIRs said to arise from the interview. The interim protection did not quash the FIRs or determine whether the allegations were true."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScStay]},
    {n:3,date:"2025-02-24",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court directed that investigations in 15 specified FIRs be transferred to Coimbatore Cyber Crime Police Station, with the evidence examined alongside the primary Coimbatore case, Crime No.123/2024. It clarified that it was not commenting on the merits or directing how the investigation should be conducted. A Tiruchirappalli FIR identified as relating to a different incident was to continue separately."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScOrder]},
    {n:4,date:"2025-04-11",type:"document",person:"savukku_police",mentions:["savukku"],
      text:{en:"The New Indian Express reported that police had transferred the 15 related cases to Coimbatore and registered fresh FIRs there to implement the Supreme Court's direction. The report also said a charge sheet had been filed in the primary Coimbatore case. This was a report of police action, not a final judicial finding."},
      sources:[SAVUKKU_CASE_SOURCES.interviewTransfer]},
    {n:5,date:"2025-07-29",type:"document",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"A police status report placed before the Madras High Court in a separate writ petition listed 38 cases against Shankar at that time: 13 under investigation, 24 at trial stage and one closed as 'Mistake of Fact'. The list included the primary Coimbatore interview case and other unrelated proceedings. These figures describe the wider case portfolio on that date, not the current status or count of this interview-related cluster."},
      sources:[SAVUKKU_CASE_SOURCES.interviewStatus]},
    {n:6,date:"2026-01-16",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"In a related challenge to the Madras High Court's 2025 directions for completing investigations and trials across multiple cases, the Supreme Court set aside the fixed deadlines. The order removed those prescribed time limits; it did not quash the underlying FIRs or decide their merits."},
      sources:[SAVUKKU_CASE_SOURCES.scJan]}
  ],
  questions:[
    {status:"open",q:{en:"What is the present trial status of the primary Coimbatore case, Crime No.123/2024?"}},
    {status:"open",q:{en:"For each of the 15 transferred FIRs, were charge sheets or closure reports filed, and in which courts are the cases now pending?"}},
    {status:"open",q:{en:"Did any later court order alter the Supreme Court's February 2025 transfer and joint-investigation directions?"}},
    {status:"open",q:{en:"What is the current status of the separate Tiruchirappalli FIR that the Supreme Court said arose from a different incident?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-033: 2025 extortion prosecution */
STORIES.push({
  id:"savukku-extortion-case", added:"2026-12-07", uid:"TN-2026-033", slug:"savukku-shankar-extortion-case-film-producer",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: the 2025 extortion case involving a film producer"},
  summary:{en:"This tracker follows the criminal case arising from a film producer's complaint that A. Shankar, known as Savukku Shankar, demanded money after publishing videos about a film and forcibly took cash during a meeting. Shankar denied the allegations and argued that the prosecution was malicious. The Madras High Court refused to quash the charge sheet in November 2026 and directed the trial court to complete the trial within six months."},
  notice:{en:"The account of the alleged demand and taking of money comes from the prosecution version recorded in the High Court order; it is not an established fact. Shankar disputed the occurrence and alleged malicious prosecution. Bail does not mean acquittal, and the High Court's refusal to quash the charge sheet is not a finding of guilt. The trial is the forum for testing the evidence."},
  nextStepText:{en:"The immediate next step is the trial in P.R.C. No.39 of 2026 before the Judicial Magistrate No.II, Alandur. The Madras High Court directed completion within six months from receipt of its 4 November 2026 order. The actual trial schedule and compliance with that direction remain to be verified."},
  updates:[
    {n:1,date:"2025-06-24",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"The Madras High Court's later order records the prosecution allegation that Shankar published interviews and videos on 24 and 25 June 2025 concerning the film Red and Follow, and that the producer contacted him seeking removal of the videos. The court order records this as the prosecution case, not as a finding."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder]},
    {n:2,date:"2025-07-01",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"According to the prosecution account reproduced in the High Court order, the producer and another person visited Shankar's office carrying ₹1 lakh, which Shankar allegedly snatched after demanding ₹10 lakh over the phone. An FIR was registered as Crime No.377/2025 at Adambakkam police station. Shankar disputed the allegations."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder]},
    {n:3,date:"2025-12-13",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police arrested Shankar in connection with the extortion complaint. The prosecution alleged that money had been demanded to remove online content; Shankar denied wrongdoing and described the case as malicious."},
      sources:[SAVUKKU_CASE_SOURCES.extortionInterim,SAVUKKU_CASE_SOURCES.extortionReport]},
    {n:4,date:"2025-12-26",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted Shankar three months' interim bail on medical grounds, from 26 December 2025 to 25 March 2026. The relief was interim bail, not an acquittal or termination of the prosecution."},
      sources:[SAVUKKU_CASE_SOURCES.extortionInterim]},
    {n:5,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"After the interim-bail period expired on 25 March and Shankar did not surrender, police arrested him in Ongole, Andhra Pradesh. News reports connected the arrest to the extortion proceedings and the failure to surrender after bail expired."},
      sources:[SAVUKKU_CASE_SOURCES.extortionArrest]},
    {n:6,date:"2026-05-20",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted bail to Shankar in the extortion case after noting that the investigation was complete and a charge sheet had been filed. The court imposed conditions, including daily appearance before the investigating police."},
      sources:[SAVUKKU_CASE_SOURCES.extortionBail]},
    {n:7,date:"2026-11-04",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court dismissed Shankar's petition to quash the charge sheet in Crime No.377/2025, taken cognizance as P.R.C. No.39/2026. It held that the specific allegations and disputed witness evidence had to be tested at trial, and directed the trial court to complete the trial within six months from receipt of the order. The court did not decide guilt."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder,SAVUKKU_CASE_SOURCES.extortionReport]}
  ],
  questions:[
    {status:"open",q:{en:"When will the trial in P.R.C. No.39/2026 begin, and what hearings have taken place since the High Court's November 2026 order?"}},
    {status:"open",q:{en:"Has the trial court received the High Court order and what date is being used to calculate the six-month completion direction?"}},
    {status:"open",q:{en:"What evidence will be tested at trial concerning the alleged demand, the meeting and the ₹1 lakh said to have been taken?"}},
    {status:"open",q:{en:"What are the current bail conditions, and have any later applications sought to vary them?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-034: 2026 police-assault / attempt-to-murder FIR */
STORIES.push({
  id:"savukku-police-assault-case", added:"2026-12-07", uid:"TN-2026-034", slug:"savukku-shankar-police-assault-attempt-murder-case",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: the 2026 case alleging an attack on police personnel"},
  summary:{en:"A separate case was registered after A. Shankar, known as Savukku Shankar, was arrested in Ongole, Andhra Pradesh, and was being transported to Puzhal prison in April 2026. Police alleged that Shankar and others attacked escorting personnel and pelted stones. Shankar disputed the prosecution account. The Madras High Court granted him conditional bail and later restrained police from filing a final report while his petition to quash the FIR was pending."},
  notice:{en:"The alleged attack is the prosecution's account and has not been established by a trial verdict in the sources checked. Shankar disputed the allegations. The charge described in reports as attempt to murder is an allegation in the FIR, not a conviction. Bail and an interim restraint on filing a final report do not decide the merits."},
  nextStepText:{en:"The last located procedural report is the Madras High Court's 1 June 2026 interim direction restraining police from filing a final report until disposal of Shankar's quashing petition, Crl.O.P. No.11817 of 2026. The petition was listed for 19 June 2026; a later order or updated case status was not established in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police registered a separate case after Shankar was arrested in Ongole and was being transported to Puzhal prison. The prosecution alleged that he and others attacked escorting police personnel and pelted stones. Shankar disputed the account. The FIR included an attempt-to-murder charge among other allegations."},
      sources:[SAVUKKU_CASE_SOURCES.assaultBail,SAVUKKU_CASE_SOURCES.assaultRestraint]},
    {n:2,date:"2026-05-13",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted Shankar conditional bail in the separate case alleging an attack on police personnel. The court considered the period of custody and the circumstances argued by both sides; bail did not determine whether the alleged incident occurred."},
      sources:[SAVUKKU_CASE_SOURCES.assaultBail]},
    {n:3,date:"2026-06-01",type:"court",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"The Madras High Court directed police not to file a final report until disposal of Shankar's petition seeking to quash the FIR, Crl.O.P. No.11817 of 2026. The prosecution sought time to file a status report, and the matter was listed for 19 June 2026. No later outcome was verified in the sources checked to 7 December 2026."},
      sources:[SAVUKKU_CASE_SOURCES.assaultRestraint,SAVUKKU_CASE_SOURCES.assaultRestraint2]}
  ],
  questions:[
    {status:"open",q:{en:"What happened at the 19 June 2026 listing of Crl.O.P. No.11817 of 2026, and has the quashing petition since been decided?"}},
    {status:"open",q:{en:"Does the 1 June restraint on filing a final report remain in force, or has it been modified or vacated?"}},
    {status:"open",q:{en:"Have police filed a final report or charge sheet, and what offences remain in the case?"}},
    {status:"open",q:{en:"What are the current bail conditions and has the trial court taken cognizance?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-035: 2013 former-newsreader complaint and 2026 conviction */
STORIES.push({
  id:"savukku-newsreader-case", added:"2026-12-07", uid:"TN-2026-035", slug:"savukku-shankar-former-newsreader-case-conviction",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: conviction in the case arising from a former newsreader's complaint"},
  summary:{en:"A Chennai magistrate court convicted A. Shankar, known as Savukku Shankar, on 29 September 2026 in a case arising from a former newsreader's 2013 complaint about online publications and related allegations. The court imposed a prison sentence and a fine. Reports differ on whether the imprisonment should be described as three years in total or three years under each of two provisions, and whether the terms run concurrently or consecutively. The appeal and sentence-suspension status was not established in the sources checked to 7 December 2026."},
  notice:{en:"This is a separate case from the interview-related FIRs and other proceedings in the person-level tracker. The complainant is not named here. News reports describe the conviction and sentence differently: some report a three-year term, while The Times of India reports three years under each of two provisions and says the trial court did not specify whether the terms run concurrently or consecutively. The sentencing order and any appeal order are needed before stating the effective prison term as settled. The conviction is a court finding at trial, subject to appeal."},
  nextStepText:{en:"The next step is to obtain the magistrate court's judgment and sentencing order, then verify whether an appeal was filed within the 30-day period reported by the media and whether the sentence was suspended pending appeal. No appeal outcome was established in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2026-09-29",type:"court",person:"egmoremagistrate",mentions:["savukku"],
      text:{en:"The Egmore Additional Chief Metropolitan Magistrate court convicted Shankar in a case arising from a former newsreader's 2013 complaint and imposed imprisonment and a fine of ₹20,000. The News Minute reported a three-year sentence under IPC Section 509 and Section 4 of the Tamil Nadu Prohibition of Harassment of Women Act. The Times of India reported three years under each provision and said the order did not specify whether the terms would run concurrently or consecutively. Reports said Shankar was given 30 days to appeal. The precise effective sentence and any suspension must be checked against the court order."},
      sources:[SAVUKKU_CASE_SOURCES.newsreaderTNM,SAVUKKU_CASE_SOURCES.newsreaderTOI,SAVUKKU_CASE_SOURCES.newsreaderNDTV]}
  ],
  questions:[
    {status:"open",q:{en:"What exact sentence did the magistrate impose under each provision, and did the court order the terms to run concurrently or consecutively?"}},
    {status:"open",q:{en:"Was an appeal filed within the reported 30-day period, and in which appellate court?"}},
    {status:"open",q:{en:"Was the sentence suspended or bail granted pending appeal?"}},
    {status:"open",q:{en:"Can the full judgment and sentencing order be obtained from the Egmore court or the appellate court?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});


/* ---- batch-i5.js ---- */
/* India story: forged High Court orders used to trigger website-blocking directions.
   Reporting checked through 8 December 2026. Keep the distinction clear:
   the websites were betting-related; the central public-interest issue is the
   use of forged judicial documents in a government blocking process. */
Object.assign(PEOPLE, {
  fakeorders_dot:{num:1431,slug:"department-of-telecommunications",kind:"agency",storyRole:"government",name:{en:"Department of Telecommunications (DoT)"},detail:{en:"Union government department that issued the website-blocking directions"}},
  fakeorders_allahabad:{num:1432,slug:"allahabad-high-court",kind:"court",storyRole:"court",name:{en:"Allahabad High Court"},detail:{en:"The court whose name appeared on one of the forged orders"}},
  fakeorders_rajasthan:{num:1433,slug:"rajasthan-high-court",kind:"court",storyRole:"court",name:{en:"Rajasthan High Court"},detail:{en:"The court whose name appeared on one of the forged orders"}},
  fakeorders_pmo:{num:1434,slug:"prime-ministers-office",kind:"agency",storyRole:"government",name:{en:"Prime Minister's Office"},detail:{en:"The Prime Minister's Office"}},
  fakeorders_meity:{num:1435,slug:"ministry-of-electronics-and-information-technology",kind:"agency",storyRole:"government",name:{en:"Ministry of Electronics and Information Technology"},detail:{en:"Union ministry asked to examine how forged orders were produced and circulated"}},
  fakeorders_prayagrajpolice:{num:1436,slug:"prayagraj-police",kind:"agency",storyRole:"agency",name:{en:"Prayagraj Police"},detail:{en:"Police investigating the complaint filed by the Allahabad High Court"}}
});

var FAKE_ORDERS_S = {
  reutersNov11:{n:"Reuters",u:"https://www.reuters.com/world/india/india-ordered-website-takedowns-fake-court-orders-reuters-finds-police-launch-2026-11-11/"},
  reutersNov12:{n:"Hindustan Times (Reuters)",u:"https://www.hindustantimes.com/india-news/india-probes-website-blocks-based-on-forged-court-orders-police-seek-logs-101794480692966.html"},
  reutersNov14:{n:"Reuters",u:"https://www.reuters.com/world/modi-summons-telecom-secretary-over-website-takedowns-sources-say-2026-11-14/"},
  reutersDec2:{n:"Reuters",u:"https://www.reuters.com/legal/litigation/india-weighs-system-authenticate-court-orders-after-forgeries-led-website-blocks-2026-12-02/"},
  printDec2:{n:"ThePrint",u:"https://theprint.in/judiciary/exclusive-behind-a-website-takedown-there-could-very-well-be-a-fake-court-order-govt-admits-verification-gap-to-sc/3113556/"},
  ndtvNov12:{n:"NDTV",u:"https://www.ndtv.com/india-news/fake-court-orders-seals-how-fraudsters-got-129-websites-blocked-department-of-telecom-high-court-12315546"}
};

STORIES.push({
  id:"fake-court-orders-website-blocks",
  added:"2026-12-08",
  uid:"IN-2026-012",
  slug:"india-fake-court-orders-129-website-blocks",
  scope:"national",
  place:{en:"India"},
  status:"open",
  title:{en:"Fake High Court orders led to blocking directions for 129 websites"},
  summary:{en:"India's Department of Telecommunications issued two directions to internet providers in July and September 2026, covering 129 betting-related websites. The directions relied on purported orders from the Rajasthan and Allahabad High Courts. Reuters later found that neither order appeared in the courts' records; the courts' own checks found the documents were not genuine. The Allahabad High Court filed a police complaint, and investigations followed. The government is now considering a way to authenticate court orders before acting on them. The websites' subject matter does not remove the wider concern: a forged judicial document was able to enter a government process that can restrict access to online services. Who created the documents, how they passed verification, and what safeguards will change remain unanswered."},
  notice:{en:"The two documents were described as forged after checks with the respective High Courts; they were not genuine judicial orders. The 129 websites were betting-related. This story does not suggest that the websites were lawful or that their operators were entitled to remain online. The public-interest issue being tracked is the authenticity check before government blocking directions are issued. Reuters reported that it could not establish who created the documents or whether AI was used."},
  nextStepText:{en:"Watch for the outcome of the Prayagraj police investigation, the DoT's internal review, and the verification mechanism being considered by the government. The November 16 inter-ministerial meeting asked MeitY to examine how forged orders are produced and circulated and recommend fixes. No publicly reported arrests or completed verification system had been confirmed in the sources checked through 8 December 2026."},
  updates:[
    {n:1,date:"2026-07-21",type:"document",person:"fakeorders_dot",mentions:["fakeorders_rajasthan"],
     text:{en:"The Department of Telecommunications issues a blocking direction to internet providers covering 34 betting-related websites. The direction relies on a purported Rajasthan High Court order sent to the department by email. The Rajasthan High Court later tells Reuters that the document appears fraudulent and is not on its court server."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:2,date:"2026-09-02",type:"document",person:"fakeorders_dot",mentions:["fakeorders_allahabad"],
     text:{en:"The Department of Telecommunications issues a second blocking direction, this time covering 95 betting-related websites and relying on a purported Allahabad High Court order. The High Court later checks its records and finds no such case or order. The document also carried a QR code that did not verify the order on the court's own system."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:3,date:"2026-11-06",type:"event",person:"fakeorders_allahabad",mentions:["fakeorders_prayagrajpolice"],
     text:{en:"After the Allahabad High Court's internal checks, its Joint Registrar (Civil) files a police complaint in Prayagraj against unknown persons over the forged document. Police register a case involving alleged cheating and forgery."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:4,date:"2026-11-11",type:"document",person:"fakeorders_dot",
     text:{en:"Reuters publishes its investigation, reporting that the two purported High Court orders were not genuine and had been used as the basis for blocking directions covering 129 websites. Police say an investigation has begun; Reuters reports that no arrests have been made. The agency says it could not determine who created the documents or whether AI was involved."},
     sources:[FAKE_ORDERS_S.reutersNov11]},
    {n:5,date:"2026-11-12",type:"event",person:"fakeorders_dot",mentions:["fakeorders_prayagrajpolice"],
     text:{en:"Reuters reports that the telecoms ministry has opened an inquiry into how the blocking directions were issued and that police have sought ministry records as part of their investigation. The review is intended to examine the procedures used before website-blocking directions are sent to internet providers."},
     sources:[FAKE_ORDERS_S.reutersNov12]},
    {n:6,date:"2026-11-14",type:"event",person:"fakeorders_pmo",mentions:["fakeorders_dot"],
     text:{en:"Reuters reports that the Prime Minister's Office summoned the telecommunications secretary to explain how the department acted on the purported court orders. The telecoms ministry's internal review is also under way."},
     sources:[FAKE_ORDERS_S.reutersNov14]},
    {n:7,date:"2026-11-16",type:"document",person:"fakeorders_meity",
     text:{en:"Minutes of an inter-ministerial committee meeting record a direction to the IT ministry to examine how forged orders are produced and circulated and to recommend remedies. The Attorney General also questions the Department of Telecommunications about the risk of acting on forged documents. The minutes are reported by ThePrint and Reuters in December."},
     sources:[FAKE_ORDERS_S.printDec2,FAKE_ORDERS_S.reutersDec2]},
    {n:8,date:"2026-12-02",type:"document",person:"fakeorders_meity",mentions:["fakeorders_dot"],
     text:{en:"Reuters reports that the government is considering a mechanism to authenticate court orders used for content takedowns. The report says the November 16 committee asked the IT ministry to identify how the forgeries were made and distributed and propose safeguards. The mechanism is under consideration; it is not yet a completed or implemented system."},
     sources:[FAKE_ORDERS_S.reutersDec2]}
  ],
  questions:[
    {status:"open",q:{en:"Who created the forged Rajasthan and Allahabad High Court documents, and who sent them to the Department of Telecommunications?"}},
    {status:"open",q:{en:"What checks did the Department of Telecommunications perform before issuing the two blocking directions?"}},
    {status:"open",q:{en:"What has the Prayagraj police investigation established, and have any arrests been made?"}},
    {status:"open",q:{en:"Will the government introduce a mandatory way to verify court orders directly with the issuing court before blocking websites?"}},
    {status:"open",q:{en:"Will the new safeguards cover other government notices and police communications, not only court orders?"}},
    {status:"open",q:{en:"Were the blocking directions and the underlying documents removed or corrected on the Department of Telecommunications website?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---- batch-i6.js ---- */
/* India story: challenge to the 2023 law governing Election Commissioner appointments.
   Researched through 8 December 2026. The Supreme Court has not decided the
   constitutional validity of the law; the next merits hearing is listed for
   19 January 2027. Do not conflate this with the separate challenge to
   Section 16 immunity provisions. */
Object.assign(PEOPLE, {
  cec_eci:{num:1437,slug:"election-commission-of-india",kind:"agency",storyRole:"government",name:{en:"Election Commission of India"},detail:{en:"Constitutional authority responsible for superintendence, direction and control of elections"}},
  cec_adr:{num:1438,slug:"association-for-democratic-reforms",kind:"company",storyRole:"company",name:{en:"Association for Democratic Reforms (ADR)"},detail:{en:"Petitioner challenging the 2023 appointment law"}},
  cec_lokprahari:{num:1439,slug:"lok-prahari",kind:"company",storyRole:"company",name:{en:"Lok Prahari"},detail:{en:"Petitioner challenging the 2023 appointment law"}},
  cec_union:{num:1440,slug:"union-of-india",kind:"agency",storyRole:"government",name:{en:"Union of India"},detail:{en:"Respondent defending the 2023 legislation"}},
  cec_jayathakur:{num:1441,slug:"jaya-thakur",kind:"politician",storyRole:"other",name:{en:"Jaya Thakur"},detail:{en:"Madhya Pradesh Congress leader and petitioner in the challenge"}}
});

var CEC_APPOINTMENT_S = {
  anoop:{n:"Supreme Court of India — Anoop Baranwal judgment",u:"https://indian-supreme-court-judgments.s3.ap-south-1.amazonaws.com/data/pdf/year%3D2023/english/2023_9_1_245_EN.pdf"},
  act:{n:"India Code — 2023 Act, Section 7",u:"https://www.indiacode.nic.in/indiacode/bitstream/123456789/19721/1/a2023-49.pdf"},
  actSection:{n:"India Code — Section 7, selection committee",u:"https://indiacode.ecourtsindia.com/chief-election-commissioner-other-election-commissioners-appointment-conditions/section/7/"},
  prs:{n:"PRS Legislative Research — Bill analysis",u:"https://prsindia.org/billtrack/the-chief-election-commissioner-and-other-election-commissioners-appointment-conditions-of-service-and-term-of-office-bill-2023"},
  split:{n:"The Indian Express — September 2026 split verdict",u:"https://indianexpress.com/article/legal-news/supreme-court-split-verdict-petition-election-commission-appointment-constitution-bench-10890533/"},
  background:{n:"The Indian Express — Constitution Bench hearing background",u:"https://indianexpress.com/article/legal-news/supreme-court-five-judge-constitution-bench-cec-ec-appointment-law-december-8-10993143/"},
  todaySC:{n:"Supreme Court Observer — 8 December 2026 update",u:"https://www.scobserver.in/reports/eci-appointments-act-2023-constitution-bench-rejects-recall-pleas-over-justice-s-c-sharmas-alleged-conflict-of-interest/"},
  todayIE:{n:"The Indian Express — 8 December 2026 update",u:"https://indianexpress.com/article/legal-news/supreme-court-rejects-plea-recall-september-23-split-verdict-constitutional-validity-of-2023-law-on-cec-ec-appointment-10996816/"}
};

STORIES.push({
  id:"cec-appointment-law",
  added:"2026-12-08",
  uid:"IN-2026-013",
  slug:"who-chooses-indias-election-commissioners-2023-law",
  scope:"national",
  place:{en:"India"},
  status:"court",
  court:"sc",
  title:{en:"Who chooses India's Election Commissioners? The challenge to the 2023 law"},
  summary:{en:"A constitutional challenge is pending against the law that changed the committee recommending India's Chief Election Commissioner and other Election Commissioners. In March 2023, the Supreme Court had directed that appointments be recommended by a committee comprising the Prime Minister, the Lok Sabha Leader of Opposition and the Chief Justice of India, until Parliament made a law. Parliament's 2023 Act replaced the Chief Justice with a Union Cabinet Minister nominated by the Prime Minister. Petitioners say the change gives the executive undue influence over appointments and threatens the Election Commission's independence. On 8 December 2026, a five-judge Constitution Bench rejected applications seeking recall of the earlier reference order and listed the main constitutional challenge for 19 January 2027. The law's validity has not yet been decided."},
  notice:{en:"This tracker concerns the constitutional validity of the appointment framework in the 2023 Act, particularly the selection committee under Section 7. The Supreme Court's 8 December 2026 order did not decide whether the law is constitutional. The case is pending. Arguments about executive influence and institutional independence are the petitioners' claims; the Union government has defended Parliament's authority to legislate on appointments. Do not confuse this case with separate proceedings challenging Section 16 of the same Act, which concerns protection from legal proceedings."},
  nextStepText:{en:"The five-judge Constitution Bench has listed the main challenge for 19 January 2027. The next update should record the hearing, the questions raised by the judges, any interim directions and the next date. The central unresolved issue is whether Parliament's replacement of the Chief Justice of India with a Union Cabinet Minister nominated by the Prime Minister is constitutionally valid."},
  updates:[
    {n:1,date:"2023-03-02",type:"court",person:"sc",mentions:["cec_eci"],
      text:{en:"In Anoop Baranwal v. Union of India, a five-judge Supreme Court Bench held that, until Parliament enacted a law governing appointments, the President should appoint the Chief Election Commissioner and Election Commissioners on the recommendation of a committee comprising the Prime Minister, the Lok Sabha Leader of Opposition (or leader of the largest opposition party where no recognised Leader of Opposition exists) and the Chief Justice of India. The direction was an interim framework pending legislation, not a permanent amendment to the Constitution."},
      sources:[CEC_APPOINTMENT_S.anoop,CEC_APPOINTMENT_S.prs]},
    {n:2,date:"2023-12-28",type:"document",person:"cec_union",mentions:["cec_eci"],
      text:{en:"Parliament enacted the Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023. Section 7 provides for a selection committee consisting of the Prime Minister, the Lok Sabha Leader of Opposition and a Union Cabinet Minister nominated by the Prime Minister. The Chief Justice of India is not a member of this statutory committee."},
      sources:[CEC_APPOINTMENT_S.act,CEC_APPOINTMENT_S.actSection]},
    {n:3,date:"2024-02-02",type:"document",person:"cec_eci",mentions:["cec_union"],
      text:{en:"The 2023 Act came into force. Its appointment framework replaced the interim committee arrangement laid down in Anoop Baranwal. Petitioners including the Association for Democratic Reforms and Lok Prahari challenged the legislation, arguing that the new committee structure compromises the Election Commission's independence."},
      sources:[CEC_APPOINTMENT_S.actSection,CEC_APPOINTMENT_S.prs,CEC_APPOINTMENT_S.background]},
    {n:4,date:"2026-09-23",type:"court",person:"sc",mentions:["cec_union","cec_adr","cec_lokprahari"],
      text:{en:"A two-judge Supreme Court Bench delivered a split verdict on whether the challenge should be referred to a Constitution Bench. Justice Dipankar Datta considered a larger-bench reference unnecessary and expressed concern about the independence of the selection process; Justice S.C. Sharma favoured reference because the Act's constitutional validity had not been authoritatively decided. The matter was placed before the Chief Justice for constitution of a larger Bench."},
      sources:[CEC_APPOINTMENT_S.split,CEC_APPOINTMENT_S.background]},
    {n:5,date:"2026-12-08",type:"court",person:"sc",mentions:["cec_union","cec_adr","cec_lokprahari","cec_jayathakur"],
      text:{en:"A five-judge Constitution Bench rejected applications seeking recall of the September 2026 reference order. The applications raised an objection concerning Justice S.C. Sharma's participation in the earlier proceedings. The Bench declined to reopen that procedural issue and listed the main challenge to the 2023 Act for hearing on 19 January 2027. It did not decide the law's constitutional validity."},
      sources:[CEC_APPOINTMENT_S.todaySC,CEC_APPOINTMENT_S.todayIE]}
  ],
  questions:[
    {status:"open",q:{en:"Will the Supreme Court uphold or strike down Section 7 of the 2023 Act?"}},
    {status:"open",q:{en:"Does replacing the Chief Justice of India with a Union Cabinet Minister nominated by the Prime Minister compromise the Election Commission's constitutional independence?"}},
    {status:"open",q:{en:"What constitutional standard will the five-judge Bench apply when reviewing Parliament's appointment framework?"}},
    {status:"open",q:{en:"Will the Court issue any interim directions before deciding the validity of the law?"}},
    {status:"open",q:{en:"If the provision is found unconstitutional, what appointment process will apply and from what date?"}},
    {status:"open",q:{en:"What reasons will the Court give for its final decision, and how will those reasons affect future appointments?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---- batch-i7.js ---- */
/* Vandalur escaped tiger story. Reporting checked through 8 December 2026.
   Distinguish the 8 Dec written hunting authorisation from the later interim
   High Court direction prioritising tranquilisation and live capture. The
   tiger had been involved in reported fatal human-wildlife encounters in
   Gudalur; do not use "man-eater" as an established classification. */
Object.assign(DISTRICTS, {
  chengalpattu:{en:"Chengalpattu",ta:"செங்கல்பட்டு"}
});

Object.assign(PEOPLE, {
  vandalur_forest:{num:1442,slug:"tamil-nadu-forest-department",kind:"agency",storyRole:"government",name:{en:"Tamil Nadu Forest Department"},detail:{en:"Department leading the search and capture operation for the escaped tiger"}},
  vandalur_aazp:{num:1443,slug:"arignar-anna-zoological-park",kind:"agency",storyRole:"government",name:{en:"Arignar Anna Zoological Park (Vandalur Zoo)"},detail:{en:"Government zoo and operator of the Wildlife Rescue and Rehabilitation Centre from which T37 escaped"}},
  vandalur_pfci:{num:1444,slug:"people-for-cattle-in-india",kind:"company",storyRole:"company",name:{en:"People for Cattle in India (PFCI)"},detail:{en:"Animal-welfare organisation whose lawyers sought urgent High Court intervention"}},
  vandalur_ranjith:{num:1445,slug:"r-v-ranjithkumar",kind:"politician",storyRole:"government",name:{en:"R. V. Ranjithkumar"},detail:{en:"Tamil Nadu Minister for Forests"}},
  vandalur_cww:{num:1446,slug:"chief-wildlife-warden-tamil-nadu",kind:"agency",storyRole:"government",name:{en:"Chief Wildlife Warden, Tamil Nadu"},detail:{en:"Statutory wildlife authority whose 8 December hunting authorisation was challenged before the High Court"}}
});

var VANDALUR_S = {
  dipr:{n:"Tamil Nadu DIPR press release (reproduced by TNTrack)",u:"https://tntrack.org/activities/a1476/"},
  ieCapture:{n:"The Indian Express",u:"https://indianexpress.com/article/india/vandalur-zoo-escaped-tiger-t37-spotted-camera-cctv-footage-10994986/lite/"},
  ieLatches:{n:"The Indian Express — enclosure security investigation",u:"https://indianexpress.com/article/india/damaged-latches-dense-scrub-why-recapturing-escaped-tiger-t37-vandalur-zoo-chennai-is-difficult-10995718/lite/"},
  ieRoad:{n:"The Indian Express — 8 December road sighting",u:"https://indianexpress.com/article/india/chennai-tiger-road-spotted-schools-shut-traffic-diverted-vandalur-zoo-10996174/lite/"},
  nie:{n:"The New Indian Express — 8 December operation and wildlife law",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/08/vandalur-tiger-steps-onto-highway-govt-moves-to-form-technical-panel-as-shooting-remains-last-resort"},
  toiCourt:{n:"The Times of India — 8 December High Court intervention",u:"https://timesofindia.indiatimes.com/city/chennai/do-not-kill-missing-tiger-t37-capture-it-alive-madras-hc-tells-tamil-nadu/articleshow/136556607.cms"},
  ieTamilCourt:{n:"The Indian Express Tamil — High Court directs live capture",u:"https://tamil.indianexpress.com/tamilnadu/madras-high-court-orders-authorities-to-capture-escaped-vandalur-tiger-t-37-alive-prohibits-shooting-12877065"},
  ptI:{n:"PTI / ThePrint — 8 December search update",u:"https://theprint.in/india/escaped-tiger-strays-onto-vandalur-road-darts-back-to-forest-search-intensified/3120613/"},
  newsonair:{n:"Akashvani News — initial alert and capture background",u:"https://newsonair.gov.in/alert-issued-in-areas-near-vandalur-zoo-after-tiger-escapes/"}
};

STORIES.push({
  id:"vandalur-tiger-escape",
  added:"2026-12-08",
  uid:"TN-2026-039",
  slug:"vandalur-tiger-escape-t37-capture-alive",
  scope:"tn",
  district:"chengalpattu",
  status:"court",
  court:"mhc",
  title:{en:"Vandalur tiger escape: hunt order halted as Madras High Court directs live capture"},
  summary:{en:"A 12-year-old male tiger, identified as T37 or GFD-22, escaped from the Wildlife Rescue and Rehabilitation Centre at Arignar Anna Zoological Park, Vandalur, on 5 December 2026. The tiger had been captured in Gudalur in September after two fatal human-wildlife encounters were reported there in August; a technical assessment found its worn canine teeth and physical condition made release into the wild unsuitable. On 8 December, after the tiger was sighted on the Vandalur–Kelambakkam Road, the Principal Chief Conservator of Forests and Chief Wildlife Warden issued written permission to hunt it on the zoo director's request. Later that day, the Madras High Court criticised the authorisation for not first assessing whether capture or tranquilisation was feasible and directed authorities to make all efforts to tranquilise and capture the tiger. The Court said lethal action could be considered only in inevitable, extreme circumstances. At the latest report checked on 8 December night, the tiger had not been captured."},
  notice:{en:"The tiger is identified in reports as T37 / GFD-22. It was captured in Gudalur after two fatal human-wildlife encounters in August 2026; the circumstances of those encounters and the animal's classification should not be overstated. The 8 December hunting permission was a written authorisation by the Principal Chief Conservator of Forests and Chief Wildlife Warden following a request from the zoo director. The Madras High Court then passed an interim direction prioritising tranquilisation and live capture. This is not a blanket ruling that lethal action can never be taken: the Court said extreme steps could be considered only in inevitable circumstances. Reports about damaged enclosure latches and a possibly unsecured gate are preliminary accounts, not final findings."},
  nextStepText:{en:"As of the latest report checked on 8 December 2026 night, T37 remained uncaptured and the search was continuing. Track whether it is captured alive, the veterinary assessment and where it will be housed or released; whether the technical committee is constituted; what the official inquiry establishes about the enclosure latch, gate and surveillance; and whether any responsibility is fixed for the escape or the hunting authorisation. The next court listing, if any, should be added only after it is confirmed."},
  updates:[
    {n:1,date:"2026-09-18",type:"event",person:"vandalur_forest",mentions:["vandalur_aazp"],
      text:{en:"Forest officials capture the 12-year-old male tiger in Gudalur in the Nilgiris after a 29-day operation. The capture follows two fatal human-wildlife encounters involving plantation workers in August 2026, according to subsequent reporting. The circumstances of the encounters remain important when assessing the animal's risk; the label 'man-eater' should not be treated as a formal finding without the underlying assessment."},
      sources:[VANDALUR_S.ieLatches,VANDALUR_S.newsonair]},
    {n:2,date:"2026-09-19",type:"event",person:"vandalur_aazp",mentions:["vandalur_forest"],
      text:{en:"The tiger is transferred to the Wildlife Rescue and Rehabilitation Centre at Arignar Anna Zoological Park, Vandalur. Reporting says a technical assessment found its worn canine teeth and physical condition made it unsuitable for release into the wild, so it was brought to the centre for rehabilitation and monitoring."},
      sources:[VANDALUR_S.ieRoad,VANDALUR_S.ieLatches]},
    {n:3,date:"2026-12-05",type:"event",person:"vandalur_aazp",mentions:["vandalur_forest"],
      text:{en:"The 12-year-old male tiger, identified by the authorities as GFD-22 and also reported as T37, is found missing from its enclosure. The Tamil Nadu Directorate of Information and Public Relations says the zoo management initiated safety measures and intensive search operations immediately. Five specialised teams comprising veterinarians, biologists, forest staff and animal keepers are deployed with drones, tranquillising equipment and other rescue tools. The zoo is closed and nearby areas are alerted."},
      sources:[VANDALUR_S.dipr,VANDALUR_S.newsonair]},
    {n:4,date:"2026-12-06",type:"event",person:"vandalur_forest",mentions:["vandalur_aazp"],
      text:{en:"Thermal-drone and camera-trap sightings place the tiger inside the wooded perimeter of the rehabilitation centre. The Indian Express reports an initial thermal-drone detection in the early hours and a further camera sighting later that morning. Officials continue to say that the animal is being tracked for safe capture."},
      sources:[VANDALUR_S.ieCapture]},
    {n:5,date:"2026-12-07",type:"event",person:"vandalur_forest",mentions:["vandalur_aazp"],
      text:{en:"The search expands, with more than 100 forest personnel, police and specialist teams involved, additional cameras and a larger capture cage brought from Gudalur. The Indian Express reports that sources familiar with the facility said two layers of enclosure latches may have been poorly maintained; preliminary checks were also examining possible damage to a latch or whether another gate had been left unsecured. The exact escape sequence had not been established. Zoo officials said a breach in the outer compound wall had been sealed."},
      sources:[VANDALUR_S.ieLatches,VANDALUR_S.ieCapture]},
    {n:6,date:"2026-12-08",type:"event",person:"vandalur_forest",mentions:["vandalur_ranjith","vandalur_aazp"],
      text:{en:"At about 5.45 am, the tiger is reported on the Vandalur–Kelambakkam Road near the Advanced Institute of Wildlife Conservation, briefly disrupting traffic before returning to the wooded area. Authorities divert traffic, close the affected road stretch and declare a holiday for schools and colleges in Vandalur taluk. Residents in surrounding areas are advised to remain indoors. The Forest Minister later says the animal has returned to the wooded area. No public injuries are reported in the accounts checked."},
      sources:[VANDALUR_S.ieRoad,VANDALUR_S.nie,VANDALUR_S.ptI,{n:"India Today — residents near the forest boundary",u:"https://www.indiatoday.in/cities/chennai/story/vandalur-tiger-escape-live-updates-rescue-operation-chennai-highway-3056524-2026-12-08"}],
    publicReaction:{intensity:5.2,emotions:{anger:2.0,anticipation:4.0,joy:0.0,trust:5.5,fear:7.0,surprise:4.0,sadness:1.0,disgust:0.5},basis:"Qualitative coding of resident accounts reported by India Today on 8 December 2026; not a representative survey.",evidence:"India Today quoted residents living close to the forest boundary. One shopkeeper said locals were apprehensive and a little scared; another household described restricting movement after dark and keeping windows locked, while also saying police presence gave them confidence. This supports a clear but localised fear response alongside some trust in the response operation; it does not establish the feelings of all Vandalur residents."}},
    {n:7,date:"2026-12-08",type:"document",person:"vandalur_cww",mentions:["vandalur_aazp","vandalur_forest"],
      text:{en:"The Principal Chief Conservator of Forests and Chief Wildlife Warden issues written permission to hunt the tiger under Section 11(1)(a) of the Wildlife (Protection) Act, 1972, following a request from the Arignar Anna Zoological Park director. The written authorisation becomes the subject of an urgent court mention later that day. The legal provision allows lethal action only subject to statutory conditions, including the authority's satisfaction that capture, tranquilisation or translocation is not feasible."},
      sources:[VANDALUR_S.toiCourt,VANDALUR_S.nie]},
    {n:8,date:"2026-12-08",type:"court",person:"mhc",mentions:["vandalur_cww","vandalur_forest","vandalur_aazp","vandalur_pfci"],
      text:{en:"After an urgent mention by lawyers Anusha Peri and Ashwini for People for Cattle in India, a Division Bench of Justices N. Sathish Kumar and G. K. Muthukumaar intervenes. The Court says the hunting authorisation appears to have been passed mechanically without the Principal Chief Conservator of Forests first satisfying himself that tranquilisation or capture was not feasible. It directs that all efforts must first be made to tranquilise and capture the tiger. The Bench says hunting may be considered only in inevitable, extreme circumstances and warns that senior wildlife officials would be responsible if the animal is harmed. The Advocate General tells the Court that the government's first priority is live capture. This is an interim direction, not a final decision on every possible emergency scenario."},
      sources:[VANDALUR_S.toiCourt,VANDALUR_S.ieTamilCourt]},
    {n:9,date:"2026-12-08",type:"event",person:"vandalur_forest",mentions:["vandalur_aazp"],
      text:{en:"By the latest report checked on the night of 8 December, the tiger has not yet been captured. The search continues with forest personnel, police, veterinary teams and specialist support. The immediate outcome of the Court's direction—whether T37 is captured alive and what happens after veterinary assessment—remains unconfirmed."},
      sources:[VANDALUR_S.toiCourt,VANDALUR_S.ptI]},
    {n:10,date:"2026-12-08",type:"reaction",mentions:["vandalur_forest"],
      text:{en:"DMK spokesperson and advocate Saravanan Annadurai criticises the state government because the tiger had not been caught three days after it escaped, and notes that the High Court has directed that it be captured alive. No response from the government to this criticism was found in the reports checked."},
      sources:[{n:"Dynamite News",u:"https://dynamitenews.com/national/dmk-leader-slams-tamil-nadu-govt-over-escaped-vandalur-tiger-seeks-transparency-in-investment-claims"}]}
  ],
  questions:[
    {status:"open",q:{en:"Has T37 been captured alive, and what did the veterinary examination find?"}},
    {status:"open",q:{en:"Where will the tiger be kept or released after capture, given the earlier assessment that it was unsuitable for release into the wild?"}},
    {status:"open",q:{en:"What exactly failed in the enclosure: the primary latch, the secondary latch, another gate, or more than one security measure?"}},
    {status:"open",q:{en:"Was there CCTV coverage of the enclosure building, and why were the relevant latches or gates not identified as defective earlier?"}},
    {status:"open",q:{en:"Who inspected and signed off on the enclosure's security before the escape, and will an independent inquiry identify responsibility?"}},
    {status:"open",q:{en:"What evidence did the Chief Wildlife Warden rely on to authorise hunting before capture or tranquilisation had been ruled out as feasible?"}},
    {status:"open",q:{en:"Has the technical committee recommended under the NTCA procedure been formally constituted, and who are its members?"}},
    {status:"open",q:{en:"What further directions, if any, will the Madras High Court issue, and will the court receive a report on the capture operation?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---- batch-j1.js ---- */
/* ===== TN-2026-036: Sulur child sexual assault and murder case =====
   Researched to 7 Dec 2026 (watchlist item 12).
   Care: the victim is a child. Never name her, her family, her school or her exact locality, and never describe
   the abuse or her injuries. The two men are referred to only as "the two men" / "the first and second accused";
   they are private persons, so they are not named. Report court steps, police actions and public statements only. */
Object.assign(PEOPLE, {
  j1_pocsocbe:{num:1427,slug:"special-pocso-court-coimbatore",kind:"court",name:{en:"Special Court for POCSO cases, Coimbatore",ta:"போக்சோ சிறப்பு நீதிமன்றம், கோவை"},detail:{en:"Judge K. Hariharan. Trial court in the Sulur case",ta:"நீதிபதி கே. ஹரிஹரன். சூலூர் வழக்கின் விசாரணை நீதிமன்றம்"}}
});

var J1_SULUR = {
  etv:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/tamil-nadu-two-men-found-guilty-in-sexual-assault-and-murder-of-10-year-old-girl-near-sulur-enn26112706038"},
  dtGuilty:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/sulur-child-rape-murder-two-found-guilty-quantum-of-punishment-on-dec-4"},
  dtDefer:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/coimbatore-court-defers-verdict-in-sulur-rape-and-murder-case-to-dec-10"},
  tnmSentence:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/coimbatore-child-rape-murder-first-accused-gets-death-second-life-term"},
  dtSentence:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/double-death-for-prime-accused-double-life-for-accomplice-in-sulur-child-rape-and-murder-case"},
  uniSentence:{n:"UNI",u:"https://www.uniindia.com/south-india/law-tn-pocso-case-10ms49/272885"},
  pioneer:{n:"The Pioneer",u:"https://dailypioneer.com/law-justice/coimbatore-pocso-court-convicts-two-men-in-sulur-minors-rape-and-murder"},
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/Sulur_rape_and_murder_case"}
};

STORIES.push({
  id:"sulur-child-murder-case", added:"2026-12-07", uid:"TN-2026-036", slug:"sulur-child-sexual-assault-murder-case-coimbatore",
  scope:"tn", district:"coimbatore", status:"court",
  title:{en:"Sulur child sexual assault and murder case: death sentence for one man, life term for the other"},
  summary:{en:"In May 2026, a 10-year-old girl went missing near Sulur in Coimbatore district and was found dead the next day. Police arrested two men from the neighbourhood and filed a chargesheet within about three weeks. The case became a political issue in the first weeks of the new TVK government. On 27 November 2026, the Special POCSO Court in Coimbatore convicted both men. On 10 December 2026 the court sentenced the first convicted man to death and the second to life imprisonment. The death sentence must be confirmed by the Madras High Court, and the defence has said it will appeal.",ta:"மே 2026-இல் கோவை மாவட்டம் சூலூர் அருகே 10 வயதுச் சிறுமி காணாமல் போய், மறுநாள் உயிரிழந்த நிலையில் கண்டெடுக்கப்பட்டார். அதே பகுதியைச் சேர்ந்த இருவரைக் கைது செய்த காவல்துறை, சுமார் மூன்று வாரங்களில் குற்றப்பத்திரிகை தாக்கல் செய்தது. புதிய தவெக அரசின் முதல் வாரங்களில் இந்த வழக்கு அரசியல் விவாதமானது. 27 நவம்பர் 2026 அன்று கோவை போக்சோ சிறப்பு நீதிமன்றம் இருவரையும் குற்றவாளிகள் என அறிவித்தது. அரசுத் தரப்பு மரண தண்டனையும், எதிர்த் தரப்பு ஆயுள் தண்டனையும் கோரியுள்ளன; டிசம்பர் 10 அன்று தண்டனை அறிவிக்கப்பட உள்ளது."},
  notice:{en:"The victim is a child. 1value does not name her or her family, does not give her locality, and does not describe the offence. The two convicted men are not named here. Their defence has said it will challenge the conviction in the High Court.",ta:"பாதிக்கப்பட்டவர் ஒரு குழந்தை. அவரது பெயரையோ குடும்பத்தையோ வசிப்பிடத்தையோ 1value வெளியிடுவதில்லை; குற்றத்தை விவரிப்பதில்லை. தண்டிக்கப்பட்ட இருவரின் பெயர்களும் இங்கு இல்லை. தீர்ப்பை உயர் நீதிமன்றத்தில் எதிர்க்கப் போவதாக அவர்கள் தரப்பு வழக்கறிஞர்கள் கூறியுள்ளனர்."},
  nextStepText:{en:"The death sentence goes to the Madras High Court for confirmation. The defence has said it will appeal the convictions. No High Court date has been reported yet."},
  updates:[
   {n:1,date:"2026-05-21",type:"event",
    text:{en:"A 10-year-old girl goes missing near her home near Sulur in Coimbatore district. After a search, her family complains to the Sulur police, who register a missing-person case.",ta:"கோவை மாவட்டம் சூலூர் அருகே 10 வயதுச் சிறுமி வீட்டருகே காணாமல் போகிறார். தேடிய பிறகு குடும்பத்தினர் சூலூர் காவல் நிலையத்தில் புகார் அளிக்கின்றனர்; காணாமல் போனதாக வழக்குப் பதிவு செய்யப்படுகிறது."},
    sources:[J1_SULUR.etv,J1_SULUR.dtGuilty]},
   {n:2,date:"2026-05-22",type:"event",
    text:{en:"Her body is found the next day not far from the area, and a post-mortem is ordered.",ta:"மறுநாள் அப்பகுதிக்கு அருகே அவரது உடல் கண்டெடுக்கப்படுகிறது; உடற்கூறாய்வுக்கு உத்தரவிடப்படுகிறது."},
    sources:[J1_SULUR.etv,J1_SULUR.dtGuilty]},
   {n:3,date:"2026-05-23",type:"event",
    text:{en:"Police arrest two men, aged 35 and 31, who live in the same neighbourhood, and they are remanded in judicial custody. At this stage they are accused, not convicted.",ta:"அதே பகுதியில் வசிக்கும் 35, 31 வயதுடைய இருவரைக் காவல்துறை கைது செய்கிறது; அவர்கள் நீதிமன்றக் காவலில் அடைக்கப்படுகின்றனர். இந்தக் கட்டத்தில் அவர்கள் குற்றம் சாட்டப்பட்டவர்கள் மட்டுமே."},
    sources:[J1_SULUR.etv,J1_SULUR.pioneer]},
   {n:4,date:"2026-05-23",type:"reaction",person:"vijay",role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"Expresses shock at the killing and orders a probe, according to reports collected on Wikipedia's page on the case.",ta:"கொலை குறித்து அதிர்ச்சி தெரிவித்து விசாரணைக்கு உத்தரவிடுகிறார் (விக்கிப்பீடியா பக்கத்தில் தொகுக்கப்பட்ட செய்திகளின்படி)."},
    sources:[J1_SULUR.wiki]},
   {n:5,date:"2026-05-31",type:"reaction",person:"udhay",mentions:["eps"],role:{en:"Leader of the Opposition, DMK",ta:"எதிர்க்கட்சித் தலைவர், திமுக"},
    text:{en:"Lists this case among what he calls 30 major crimes in the first 12 days of the new government. AIADMK general secretary Edappadi K. Palaniswami says the government did not act quickly enough on the family's complaint. Both statements are as summarised on Wikipedia's page on the case.",ta:"புதிய அரசின் முதல் 12 நாட்களில் நடந்ததாக அவர் குறிப்பிடும் 30 பெரிய குற்றங்களில் இந்த வழக்கையும் சேர்க்கிறார். குடும்பத்தின் புகாரின் மீது அரசு விரைந்து செயல்படவில்லை என அதிமுக பொதுச் செயலாளர் எடப்பாடி கே. பழனிசாமி கூறுகிறார். இரு கருத்துகளும் விக்கிப்பீடியா பக்கத்தில் சுருக்கப்பட்டபடி."},
    sources:[J1_SULUR.wiki]},
   {n:6,date:"2026-06-10",type:"document",
    text:{en:"Police file an 819-page chargesheet, about three weeks after the case was registered, relying on CCTV footage and other material evidence.",ta:"வழக்குப் பதிவு செய்து சுமார் மூன்று வாரங்களில், சிசிடிவி காட்சிகள் உள்ளிட்ட சான்றுகளுடன் 819 பக்கக் குற்றப்பத்திரிகையைக் காவல்துறை தாக்கல் செய்கிறது."},
    sources:[J1_SULUR.pioneer,J1_SULUR.etv]},
   {n:7,date:"2026-06-24",type:"court",person:"j1_pocsocbe",
    text:{en:"The trial begins before Judge K. Hariharan of the Special POCSO Court in Coimbatore.",ta:"கோவை போக்சோ சிறப்பு நீதிமன்ற நீதிபதி கே. ஹரிஹரன் முன் விசாரணை தொடங்குகிறது."},
    sources:[J1_SULUR.pioneer]},
   {n:8,date:"2026-11-27",type:"court",person:"j1_pocsocbe",
    text:{en:"The court convicts both men. The first accused is found guilty of murder, kidnapping and offences under the POCSO Act, among other charges; the second of criminal conspiracy, kidnapping, abetment and destroying evidence, among other charges, as reported by The Pioneer. The court examined 68 prosecution witnesses and 221 documents. The verdict, first set for 16 November, had been moved to this date. The judge reserves the sentence to 4 December and asks for Social Welfare Department and probation reports on the two men.",ta:"நீதிமன்றம் இருவரையும் குற்றவாளிகள் என அறிவிக்கிறது. முதல் குற்றவாளி கொலை, கடத்தல், போக்சோ சட்டக் குற்றங்கள் உள்ளிட்டவற்றிலும், இரண்டாவது குற்றவாளி குற்றச் சதி, கடத்தல், உடந்தை, சான்றுகளை அழித்தல் உள்ளிட்டவற்றிலும் குற்றவாளிகள் என தி பயனியர் தெரிவிக்கிறது. 68 அரசுத் தரப்புச் சாட்சிகளும் 221 ஆவணங்களும் ஆய்வு செய்யப்பட்டன. நவம்பர் 16 என முதலில் குறிக்கப்பட்ட தீர்ப்பு இந்தத் தேதிக்கு மாற்றப்பட்டிருந்தது. தண்டனையை டிசம்பர் 4-க்கு ஒத்திவைத்த நீதிபதி, இருவர் குறித்தும் சமூக நலத் துறை, நன்னடத்தை அலுவலர் அறிக்கைகளைக் கேட்கிறார்."},
    sides:[
     {side:{en:"Prosecution",ta:"அரசுத் தரப்பு"},text:{en:"Special Public Prosecutor K.R. Sankaran conducted the case.",ta:"சிறப்பு அரசு வழக்கறிஞர் கே.ஆர். சங்கரன் வழக்கை நடத்தினார்."}},
     {side:{en:"Defence",ta:"எதிர்த் தரப்பு"},text:{en:"Said it would challenge the conviction in the Madras High Court. The second accused denied any involvement, as reported by ETV Bharat and The Pioneer.",ta:"தீர்ப்பைச் சென்னை உயர் நீதிமன்றத்தில் எதிர்க்கப் போவதாகக் கூறியது. தனக்குத் தொடர்பில்லை என இரண்டாவது குற்றவாளி மறுத்ததாக ஈடிவி பாரத், தி பயனியர் தெரிவிக்கின்றன."}}
    ],
    result:{en:"Convicted. Sentence reserved to 4 December.",ta:"குற்றவாளிகள். தண்டனை டிசம்பர் 4-க்கு ஒத்திவைப்பு."},
    sources:[J1_SULUR.dtGuilty,J1_SULUR.etv,J1_SULUR.pioneer]},
   {n:9,date:"2026-12-04",type:"court",person:"j1_pocsocbe",
    text:{en:"The court hears arguments on the sentence after the Social Welfare Department files its reports, and defers the pronouncement to 10 December.",ta:"சமூக நலத் துறை அறிக்கைகள் தாக்கல் செய்யப்பட்ட பிறகு தண்டனை குறித்த வாதங்களைக் கேட்ட நீதிமன்றம், தீர்ப்பை டிசம்பர் 10-க்கு ஒத்திவைக்கிறது."},
    sides:[
     {side:{en:"Prosecution",ta:"அரசுத் தரப்பு"},text:{en:"K.R. Sankaran sought the death penalty for both men, citing the 2012 Delhi gang-rape case and a 2010 child murder case in Coimbatore.",ta:"கே.ஆர். சங்கரன் இருவருக்கும் மரண தண்டனை கோரினார்; 2012 டெல்லி கூட்டுப் பாலியல் வன்கொடுமை வழக்கையும், 2010 கோவை சிறுவர் கொலை வழக்கையும் சுட்டினார்."}},
     {side:{en:"Defence",ta:"எதிர்த் தரப்பு"},text:{en:"Counsel D. Sasikumar argued for life imprisonment instead.",ta:"வழக்கறிஞர் டி. சசிகுமார் அதற்குப் பதிலாக ஆயுள் தண்டனை வழங்குமாறு வாதிட்டார்."}}
    ],
    result:{en:"Sentence to be pronounced on 10 December.",ta:"டிசம்பர் 10 அன்று தண்டனை அறிவிக்கப்படும்."},
    sources:[J1_SULUR.dtDefer]},
   {n:10,date:"2026-12-10",type:"outcome",person:"j1_pocsocbe",
    text:{en:"Judge K. Hariharan sentences the first convicted man to death and the second to life imprisonment, calling it a rarest of rare case. Special Public Prosecutor K.R. Sankaran calls the verdict historic. The death sentence must be confirmed by the Madras High Court before it can be carried out."},
    sources:[J1_SULUR.tnmSentence,J1_SULUR.dtSentence,J1_SULUR.uniSentence]}
  ],
  questions:[
      {status:"open",q:{en:"Will the two men appeal, and how will the Madras High Court rule?",ta:"இருவரும் மேல்முறையீடு செய்வார்களா? சென்னை உயர் நீதிமன்றம் என்ன முடிவெடுக்கும்?"}},
   {status:"open",q:{en:"Has the family received compensation under the POCSO rules?",ta:"போக்சோ விதிகளின்படி குடும்பத்துக்கு இழப்பீடு கிடைத்ததா?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-j2.js ---- */
/* ===== TN-2026-037: Anna University campus sexual assault case (December 2024) =====
   Researched to 8 Dec 2026 (watchlist item 16).
   Care: the survivor is a student. Never name her or anyone with her, never give details that could identify her,
   and never describe the assault. The convicted man is a private person, so he is referred to only as "the convicted man"
   or "the accused" (before the verdict). Report court steps, police and government actions and public statements only. */
Object.assign(PEOPLE, {
  j2_mahilache:{num:1428,slug:"mahila-court-chennai",kind:"court",name:{en:"Mahila Court, Chennai",ta:"மகளிர் நீதிமன்றம், சென்னை"},detail:{en:"Judge M. Rajalakshmi. Trial court in the Anna University case",ta:"நீதிபதி எம். ராஜலட்சுமி. அண்ணா பல்கலைக்கழக வழக்கின் விசாரணை நீதிமன்றம்"}},
  j2_ncw:{num:1429,slug:"national-commission-for-women",kind:"agency",name:{en:"National Commission for Women (NCW)",ta:"தேசிய மகளிர் ஆணையம்"},detail:{en:"Statutory body of the Union government. Chairperson: Vijaya Rahatkar",ta:"மத்திய அரசின் சட்டப்பூர்வ அமைப்பு. தலைவர்: விஜயா ரஹத்கர்"}}
});

var J2_AU = {
  print25:{n:"ThePrint",u:"https://theprint.in/india/owner-of-a-biryani-stall-arrested-for-sexually-assaulting-student-of-chennais-anna-university/2418699"},
  dtLife:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/anna-university-sexual-assault-case-gnanasekaran-gets-life-sentence-must-serve-minimum-30-years-835705"},
  dhWhip:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fstudent-sexual-assault-case-annamalai-stages-whiplash-agitation-3333599"},
  llSit:{n:"LiveLaw",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-anna-university-sexual-assault-case-sit-279567"},
  tnmSit:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-hc-condemns-victim-blaming-fir-in-anna-uni-sexual-assault-case-orders-compensation"},
  tnmNcw:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/ncw-team-to-visit-chennai-to-probe-sexual-assault-case-at-anna-university"},
  dtNcw:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/anna-university-sexual-assault-ncw-member-calls-for-better-campus-access-control-more-checks-of-cctv-cameras-817502"},
  dtSir:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/anna-univ-sexual-assault-case-aiadmk-puts-up-who-is-that-sir-posters-across-tamil-nadu-817193"},
  tnmVijay:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/disturbing-breakdown-in-law-and-order-actor-vijay-on-anna-uni-sexual-assault"},
  tnmAssembly:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/anna-university-sexual-assault-case-reaches-tn-assembly-aiadmk-members-evicted"},
  tnmStalin:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/dmk-sympathiser-not-member-says-mk-stalin-on-anna-university-rape-accused"},
  llSc:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/anna-university-sexual-assault-case-supreme-court-stays-madras-hcs-directions-against-tamil-nadu-police-over-fir-leak-282081"},
  dtAudit:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/anna-univ-sexual-assault-case-third-party-security-audit-of-campuses-817660"},
  tnmCs:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sit-files-chargesheet-in-anna-university-sexual-assault-case"},
  printSir:{n:"ThePrint",u:"https://theprint.in/india/anna-university-rape-case-the-sir-who-was-never-unmasked-to-a-rare-quick-conviction/2646284"},
  dtVijay:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/vijay-flays-dmk-govt-over-anna-university-sexual-assault-case-verdict-835246"},
  llLife:{n:"LiveLaw",u:"https://www.livelaw.in/news-updates/chennai-court-anna-university-sexual-assault-case-sole-accused-life-imprisonment-of-minimum-30-years-294023"},
  dtNoSir:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/there-was-no-sirgnanasekar-acted-alonemahila-court-835770"},
  dhLife:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fanna-university-sexual-assault-case-convict-gnanasekaran-gets-life-imprisonment-3567330"},
  dtNcwJul:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/ncw-chief-reviews-safety-measures-at-anna-university-months-after-sexual-assault-incident-841309"},
  dtQuarterly:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/tn-heis-to-conduct-mandatory-safety-audit-once-every-three-months-855494"},
  tnmGoondas:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-hc-revokes-goondas-act-against-convict-in-anna-university-sexual-assault-case"},
  llGoondas:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-anna-university-sexual-assault-case-deention-order-revoked-513388"}
};

STORIES.push({
  id:"anna-university-sexual-assault-case", added:"2026-12-08", uid:"TN-2026-037", slug:"anna-university-campus-sexual-assault-case-2024",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Anna University campus sexual assault case: a quick conviction, the 'sir' question and campus safety",ta:"அண்ணா பல்கலைக்கழக வளாகப் பாலியல் வன்கொடுமை வழக்கு: விரைவான தண்டனை, 'அந்த சார்' கேள்வி, வளாகப் பாதுகாப்பு"},
  summary:{en:"In December 2024 a student complained that she had been sexually assaulted on the Anna University campus in Chennai. A man was arrested within a day. The leak of the FIR, which carried her personal details, led the Madras High Court to form an all-woman Special Investigation Team, and the case became a major political issue, with the AIADMK asking 'Who is that sir?' about a person the accused allegedly spoke to by phone. In June 2025 the Mahila Court in Chennai sentenced the convicted man to life imprisonment with a minimum of 30 years, and held that no other person was involved. The defence said it would appeal. What remains to follow is any appeal, accountability for the FIR leak, and whether promised campus safety measures are in place.",ta:"டிசம்பர் 2024-இல், சென்னை அண்ணா பல்கலைக்கழக வளாகத்தில் தான் பாலியல் வன்கொடுமைக்கு உள்ளானதாக ஒரு மாணவி புகார் அளித்தார். ஒரு நாளுக்குள் ஒருவர் கைது செய்யப்பட்டார். மாணவியின் தனிப்பட்ட விவரங்களுடன் முதல் தகவல் அறிக்கை கசிந்ததால், சென்னை உயர் நீதிமன்றம் பெண் அதிகாரிகள் மட்டும் கொண்ட சிறப்புப் புலனாய்வுக் குழுவை அமைத்தது. குற்றம் சாட்டப்பட்டவர் தொலைபேசியில் பேசியதாகக் கூறப்பட்ட ஒருவரைக் குறித்து 'யார் அந்த சார்?' என அதிமுக கேள்வி எழுப்ப, வழக்கு பெரும் அரசியல் பிரச்சினையானது. ஜூன் 2025-இல் சென்னை மகளிர் நீதிமன்றம் தண்டிக்கப்பட்டவருக்குக் குறைந்தது 30 ஆண்டுகள் கொண்ட ஆயுள் தண்டனை விதித்து, வேறு யாருக்கும் தொடர்பில்லை எனத் தீர்ப்பளித்தது. மேல்முறையீடு செய்யப்போவதாக எதிர்த் தரப்பு கூறியது. மேல்முறையீடு, முதல் தகவல் அறிக்கை கசிவுக்கான பொறுப்பு, உறுதியளிக்கப்பட்ட வளாகப் பாதுகாப்பு நடவடிக்கைகள் ஆகியவை தொடர்ந்து கவனிக்க வேண்டியவை."},
  notice:{en:"The survivor is not named, and nothing that could identify her is published. The offence is not described. The convicted man is a private person and is not named here.",ta:"பாதிக்கப்பட்டவரின் பெயரோ அவரை அடையாளம் காட்டக்கூடிய விவரங்களோ வெளியிடப்படுவதில்லை. குற்றம் விவரிக்கப்படுவதில்லை. தண்டிக்கப்பட்டவர் தனிநபர் என்பதால் அவர் பெயர் இங்கு குறிப்பிடப்படவில்லை."},
  nextStepText:{en:"The defence said in June 2025 that it would appeal the conviction. No report confirming that an appeal was filed or heard in the Madras High Court has been found, and no court date is pending as far as published reports show.",ta:"தண்டனையை எதிர்த்து மேல்முறையீடு செய்யப்போவதாக ஜூன் 2025-இல் எதிர்த் தரப்பு கூறியது. சென்னை உயர் நீதிமன்றத்தில் மேல்முறையீடு தாக்கல் செய்யப்பட்டதாகவோ விசாரிக்கப்பட்டதாகவோ உறுதிப்படுத்தும் செய்தி எதுவும் கிடைக்கவில்லை; வெளியான செய்திகளின்படி நிலுவையில் உள்ள நீதிமன்றத் தேதி எதுவும் இல்லை."},
  updates:[
   {n:1,date:"2024-12-24",type:"event",
    text:{en:"A student of Anna University, Chennai, complains to the police that she was sexually assaulted on the campus the previous evening. The case is registered at the Kotturpuram All Women Police Station.",ta:"சென்னை அண்ணா பல்கலைக்கழக மாணவி ஒருவர், முந்தைய நாள் மாலை வளாகத்தில் தான் பாலியல் வன்கொடுமைக்கு உள்ளானதாகக் காவல்துறையில் புகார் அளிக்கிறார். கோட்டூர்புரம் அனைத்து மகளிர் காவல் நிலையத்தில் வழக்குப் பதிவு செய்யப்படுகிறது."},
    sources:[J2_AU.print25,J2_AU.dtLife]},
   {n:2,date:"2024-12-25",type:"event",
    text:{en:"Police arrest a man who ran a food stall near the campus, identified with the help of CCTV footage. Higher Education Minister Govi Chezhian says steps will be taken and that the incident is being politicised; BJP state president K. Annamalai criticises the state of law and order.",ta:"சிசிடிவி காட்சிகளின் உதவியுடன் அடையாளம் காணப்பட்ட, வளாகம் அருகே உணவுக் கடை நடத்தி வந்த ஒருவரைக் காவல்துறை கைது செய்கிறது. நடவடிக்கை எடுக்கப்படும் என்றும் இந்தச் சம்பவம் அரசியலாக்கப்படுகிறது என்றும் உயர்கல்வித் துறை அமைச்சர் கோவி. செழியன் கூறுகிறார்; சட்டம்-ஒழுங்கு நிலையை பாஜக மாநிலத் தலைவர் கே. அண்ணாமலை விமர்சிக்கிறார்."},
    sources:[J2_AU.print25]},
   {n:3,date:"2024-12-27",type:"reaction",person:"annamalai",role:{en:"BJP state president",ta:"பாஜக மாநிலத் தலைவர்"},
    text:{en:"After vowing a day earlier not to wear footwear until the DMK is out of power, he whips himself outside his home in Coimbatore in protest, citing among other things the leak of the FIR.",ta:"திமுக ஆட்சியிலிருந்து அகற்றப்படும் வரை காலணி அணியப்போவதில்லை என முந்தைய நாள் அறிவித்த அவர், முதல் தகவல் அறிக்கை கசிவு உள்ளிட்டவற்றைக் கண்டித்து, கோவையில் தனது வீட்டின் முன் தன்னைச் சாட்டையால் அடித்துக்கொண்டு போராடுகிறார்."},
    sources:[J2_AU.dhWhip]},
   {n:4,date:"2024-12-28",type:"court",person:"mhc",
    text:{en:"A bench of Justices S.M. Subramaniam and V. Lakshminarayanan forms a Special Investigation Team of three women IPS officers to probe the case and the FIR leak. It calls the wording of the FIR victim-blaming, finds lapses by the police and the university, criticises the Chennai Police Commissioner for holding a press meet on the case, and orders ₹25 lakh interim compensation, free education and protection for the student. The state attributes the leak to a technical glitch during the switch to the new criminal laws.",ta:"நீதிபதிகள் எஸ்.எம். சுப்பிரமணியம், வி. லட்சுமிநாராயணன் அமர்வு, வழக்கையும் முதல் தகவல் அறிக்கை கசிவையும் விசாரிக்க மூன்று பெண் ஐபிஎஸ் அதிகாரிகள் கொண்ட சிறப்புப் புலனாய்வுக் குழுவை அமைக்கிறது. அறிக்கையின் வாசகம் பாதிக்கப்பட்டவரையே குற்றம் சாட்டும் வகையில் உள்ளது என்றும், காவல்துறை, பல்கலைக்கழகம் இரண்டிலும் குறைபாடுகள் உள்ளன என்றும் கூறி, வழக்கு குறித்துச் செய்தியாளர் சந்திப்பு நடத்திய சென்னை காவல் ஆணையரை விமர்சிக்கிறது. மாணவிக்கு ₹25 லட்சம் இடைக்கால இழப்பீடு, இலவசக் கல்வி, பாதுகாப்பு வழங்க உத்தரவிடுகிறது. புதிய குற்றவியல் சட்டங்களுக்கு மாறியபோது ஏற்பட்ட தொழில்நுட்பக் கோளாறே கசிவுக்குக் காரணம் என அரசு கூறுகிறது."},
    sources:[J2_AU.llSit,J2_AU.tnmSit]},
   {n:5,date:"2024-12-29",type:"event",person:"j2_ncw",
    text:{en:"A two-member fact-finding team of the National Commission for Women, formed the previous day, visits the campus. NCW member Mamta Kumari later recommends tighter control of entry and more frequent checks of CCTV cameras.",ta:"முந்தைய நாள் அமைக்கப்பட்ட தேசிய மகளிர் ஆணையத்தின் இருவர் உண்மை அறியும் குழு வளாகத்தைப் பார்வையிடுகிறது. வளாக நுழைவைக் கடுமையாகக் கட்டுப்படுத்தவும், சிசிடிவி கேமராக்களை அடிக்கடி சோதிக்கவும் ஆணைய உறுப்பினர் மம்தா குமாரி பின்னர் பரிந்துரைக்கிறார்."},
    sources:[J2_AU.tnmNcw,J2_AU.dtNcw]},
   {n:6,date:"2024-12-30",type:"reaction",person:"eps",role:{en:"General Secretary, AIADMK",ta:"பொதுச் செயலாளர், அதிமுக"},
    text:{en:"The AIADMK holds protests across the state and puts up 'Who is that sir?' posters, based on an allegation that the accused spoke by phone to another person during the incident. Palaniswami demands a CBI probe. Police say the call was staged to intimidate, and the DMK denies that the accused is a party member.",ta:"சம்பவத்தின்போது குற்றம் சாட்டப்பட்டவர் வேறொருவருடன் தொலைபேசியில் பேசியதாகக் கூறப்படும் குற்றச்சாட்டை முன்வைத்து, அதிமுக மாநிலம் முழுவதும் போராட்டங்கள் நடத்தி 'யார் அந்த சார்?' சுவரொட்டிகளை ஒட்டுகிறது. சிபிஐ விசாரணை வேண்டும் என பழனிசாமி கோருகிறார். அந்த அழைப்பு மிரட்டுவதற்காக நடிக்கப்பட்டது எனக் காவல்துறை கூறுகிறது; குற்றம் சாட்டப்பட்டவர் கட்சி உறுப்பினர் அல்ல என திமுக மறுக்கிறது."},
    sources:[J2_AU.dtSir]},
   {n:7,date:"2024-12-30",type:"reaction",person:"vijay",role:{en:"TVK president",ta:"தவெக தலைவர்"},
    text:{en:"Releases a handwritten letter calling the case a sign of a breakdown in law and order, and meets Governor R.N. Ravi with a petition on the safety of women.",ta:"இந்த வழக்கு சட்டம்-ஒழுங்கு சீர்குலைவைக் காட்டுகிறது எனக் கையால் எழுதிய கடிதத்தை வெளியிட்டு, பெண்கள் பாதுகாப்பு குறித்த மனுவுடன் ஆளுநர் ஆர்.என். ரவியைச் சந்திக்கிறார்."},
    sources:[J2_AU.tnmVijay]},
   {n:8,date:"2025-01-06",type:"event",mentions:["eps"],
    text:{en:"AIADMK MLAs led by Palaniswami enter the Assembly wearing 'Yaar Antha Sir?' badges and are removed from the House.",ta:"பழனிசாமி தலைமையில் அதிமுக சட்டமன்ற உறுப்பினர்கள் 'யார் அந்த சார்?' பேட்ஜ் அணிந்து சட்டப்பேரவைக்கு வருகின்றனர்; அவர்கள் அவையிலிருந்து வெளியேற்றப்படுகின்றனர்."},
    sources:[J2_AU.tnmAssembly]},
   {n:9,date:"2025-01-08",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},
    text:{en:"Tells the Assembly that the accused was a DMK sympathiser, not a member, and was arrested within hours. He blames the National Informatics Centre's system for the FIR leak and says the 'sir' question is for the SIT to examine.",ta:"குற்றம் சாட்டப்பட்டவர் திமுக ஆதரவாளர், உறுப்பினர் அல்ல என்றும், சில மணி நேரங்களில் கைது செய்யப்பட்டார் என்றும் சட்டப்பேரவையில் கூறுகிறார். முதல் தகவல் அறிக்கை கசிவுக்கு தேசிய தகவலியல் மையத்தின் அமைப்பைக் காரணம் காட்டி, 'சார்' கேள்வியைச் சிறப்புப் புலனாய்வுக் குழு ஆராயும் என்கிறார்."},
    sources:[J2_AU.tnmStalin]},
   {n:10,date:"2025-01-27",type:"court",person:"sc",
    text:{en:"Justices B.V. Nagarathna and Satish Chandra Sharma stay the parts of the High Court order that blamed police officers and made adverse remarks over the FIR leak, on the state's appeal. The SIT probe continues.",ta:"அரசின் மேல்முறையீட்டில், காவல் அதிகாரிகளைக் குற்றம் சாட்டிய, முதல் தகவல் அறிக்கை கசிவு குறித்து எதிர்மறைக் கருத்துகள் தெரிவித்த உயர் நீதிமன்ற உத்தரவின் பகுதிகளுக்கு நீதிபதிகள் பி.வி. நாகரத்னா, சதீஷ் சந்திர சர்மா தடை விதிக்கின்றனர். சிறப்புப் புலனாய்வுக் குழு விசாரணை தொடர்கிறது."},
    sources:[J2_AU.llSc]},
   {n:11,date:"2025-01-31",type:"document",
    text:{en:"After a meeting with vice-chancellors, the Higher Education Department directs third-party security audits of campuses, biometric control of outside workers, restricted entry and working systems against sexual harassment, as reported by DT Next.",ta:"துணைவேந்தர்களுடனான கூட்டத்துக்குப் பிறகு, வளாகங்களில் மூன்றாம் தரப்புப் பாதுகாப்புத் தணிக்கை, வெளிப் பணியாளர்களுக்குப் பயோமெட்ரிக் கட்டுப்பாடு, கட்டுப்படுத்தப்பட்ட நுழைவு, பாலியல் துன்புறுத்தலுக்கு எதிரான அமைப்புகள் ஆகியவற்றை உயர்கல்வித் துறை அறிவுறுத்துகிறது (DT Next செய்தியின்படி)."},
    sources:[J2_AU.dtAudit]},
   {n:12,date:"2025-02-24",type:"document",
    text:{en:"The SIT files its chargesheet before the Saidapet Metropolitan Magistrate Court, relying on electronic evidence, CCTV footage and witness statements.",ta:"மின்னணுச் சான்றுகள், சிசிடிவி காட்சிகள், சாட்சிகளின் வாக்குமூலங்கள் அடிப்படையில், சைதாப்பேட்டை பெருநகர நடுவர் நீதிமன்றத்தில் சிறப்புப் புலனாய்வுக் குழு குற்றப்பத்திரிகை தாக்கல் செய்கிறது."},
    sources:[J2_AU.tnmCs,J2_AU.printSir]},
   {n:13,date:"2025-05-28",type:"court",person:"j2_mahilache",
    text:{en:"After a trial that ran from 7 March to 22 May, the Mahila Court in Chennai finds the accused guilty on all charges. The next day, TVK president Vijay welcomes the verdict and credits the High Court's intervention rather than the DMK government.",ta:"மார்ச் 7 முதல் மே 22 வரை நடந்த விசாரணைக்குப் பிறகு, குற்றம் சாட்டப்பட்டவர் அனைத்துக் குற்றச்சாட்டுகளிலும் குற்றவாளி எனச் சென்னை மகளிர் நீதிமன்றம் தீர்ப்பளிக்கிறது. மறுநாள், தீர்ப்பை வரவேற்ற தவெக தலைவர் விஜய், இதற்கு திமுக அரசை அல்லாமல் உயர் நீதிமன்றத்தின் தலையீட்டைக் காரணமாகக் குறிப்பிடுகிறார்."},
    sources:[J2_AU.printSir,J2_AU.dtVijay]},
   {n:14,date:"2025-06-02",type:"outcome",person:"j2_mahilache",mentions:["stalin","eps"],
    text:{en:"Judge M. Rajalakshmi sentences the convicted man to life imprisonment, with a minimum of 30 years without remission, and a fine of ₹90,000. On the 'sir' question, the court holds that he used the word only to make the student believe he was university staff, and that no other person was involved, citing evidence that his phone was in flight mode and that no calls came in. Stalin welcomes the verdict; Palaniswami asks how the government concluded so early that there was only one accused. The defence says it will appeal.",ta:"நீதிபதி எம். ராஜலட்சுமி, தண்டிக்கப்பட்டவருக்குக் குறைந்தது 30 ஆண்டுகள் தண்டனைக் குறைப்பின்றி ஆயுள் தண்டனையும் ₹90,000 அபராதமும் விதிக்கிறார். 'சார்' கேள்வி குறித்து, தான் பல்கலைக்கழக ஊழியர் என மாணவியை நம்பவைக்கவே அவர் அச்சொல்லைப் பயன்படுத்தினார் என்றும், வேறு யாருக்கும் தொடர்பில்லை என்றும், அவரது கைபேசி விமானப் பயன்முறையில் இருந்தது, அழைப்புகள் எதுவும் வரவில்லை என்ற சான்றுகளைச் சுட்டிக்காட்டி நீதிமன்றம் கூறுகிறது. தீர்ப்பை ஸ்டாலின் வரவேற்கிறார்; ஒருவர் மட்டுமே குற்றவாளி என அரசு இவ்வளவு முன்கூட்டியே எப்படி முடிவு செய்தது எனப் பழனிசாமி கேள்வி எழுப்புகிறார். மேல்முறையீடு செய்யப்போவதாக எதிர்த் தரப்பு கூறுகிறது."},
    sources:[J2_AU.llLife,J2_AU.dtNoSir,J2_AU.dhLife]},
   {n:15,date:"2025-07-26",type:"event",person:"j2_ncw",
    text:{en:"NCW chairperson Vijaya Rahatkar reviews safety at Anna University. The university reports internal complaints committees, a safety audit with student input, signboards at isolated spots, police–student messaging groups and a procedure for visitors.",ta:"அண்ணா பல்கலைக்கழகத்தில் பாதுகாப்பு நடவடிக்கைகளைத் தேசிய மகளிர் ஆணையத் தலைவர் விஜயா ரஹத்கர் ஆய்வு செய்கிறார். உள் புகார்க் குழுக்கள், மாணவர் பங்கேற்புடன் பாதுகாப்புத் தணிக்கை, தனிமையான இடங்களில் அறிவிப்புப் பலகைகள், காவல்துறை-மாணவர் செய்திக் குழுக்கள், பார்வையாளர் நடைமுறை ஆகியவற்றைப் பல்கலைக்கழகம் தெரிவிக்கிறது."},
    sources:[J2_AU.dtNcwJul]},
   {n:16,date:"2025-12-05",type:"document",
    text:{en:"DT Next reports, citing an official, that all higher education institutions in Tamil Nadu must audit campus security, including CCTV coverage, every three months with the local police and publish the report.",ta:"தமிழ்நாட்டின் அனைத்து உயர்கல்வி நிறுவனங்களும் சிசிடிவி உள்ளிட்ட வளாகப் பாதுகாப்பை மூன்று மாதங்களுக்கு ஒருமுறை உள்ளூர்க் காவல்துறையுடன் தணிக்கை செய்து அறிக்கையை வெளியிட வேண்டும் என ஓர் அதிகாரியை மேற்கோள் காட்டி DT Next தெரிவிக்கிறது."},
    sources:[J2_AU.dtQuarterly]},
   {n:17,date:"2025-12-15",type:"court",person:"mhc",
    text:{en:"A Division Bench quashes the preventive detention order under the Goondas Act against the convicted man, on a petition by his mother, because he is already serving the life sentence.",ta:"தண்டிக்கப்பட்டவர் ஏற்கெனவே ஆயுள் தண்டனை அனுபவித்து வருவதால், அவரது தாயின் மனுவின் பேரில், குண்டர் சட்டத்தின் கீழ் பிறப்பிக்கப்பட்ட தடுப்புக் காவல் உத்தரவை இரு நீதிபதிகள் அமர்வு ரத்து செய்கிறது."},
    sources:[J2_AU.tnmGoondas,J2_AU.llGoondas]}
  ],
  questions:[
   {status:"open",q:{en:"Was an appeal against the conviction actually filed in the Madras High Court, and what is its status?",ta:"தண்டனையை எதிர்த்து சென்னை உயர் நீதிமன்றத்தில் மேல்முறையீடு உண்மையில் தாக்கல் செய்யப்பட்டதா? அதன் நிலை என்ன?"}},
   {status:"open",q:{en:"What happened to the state's Supreme Court appeal over the FIR-leak findings, and was anyone held responsible for the leak?",ta:"முதல் தகவல் அறிக்கை கசிவு குறித்த கண்டறிதல்களுக்கு எதிரான அரசின் உச்ச நீதிமன்ற மேல்முறையீடு என்ன ஆனது? கசிவுக்கு யாராவது பொறுப்பாக்கப்பட்டார்களா?"}},
   {status:"open",q:{en:"Was the ₹25 lakh interim compensation paid in full? Reports differ.",ta:"₹25 லட்சம் இடைக்கால இழப்பீடு முழுமையாக வழங்கப்பட்டதா? செய்திகள் வேறுபடுகின்றன."}},
   {status:"open",q:{en:"Are the quarterly campus safety audits actually being done and published?",ta:"மூன்று மாதத்துக்கு ஒருமுறை வளாகப் பாதுகாப்புத் தணிக்கை உண்மையில் நடத்தப்பட்டு வெளியிடப்படுகிறதா?"}}
  ],
  promises:[], documents:[
   {date:"2024-12-28",url:J2_AU.llSit.u,title:{en:"High Court order forming the SIT (report by LiveLaw)",ta:"சிறப்புப் புலனாய்வுக் குழு அமைக்கும் உயர் நீதிமன்ற உத்தரவு (LiveLaw செய்தி)"}},
   {date:"2025-06-02",url:J2_AU.llLife.u,title:{en:"Mahila Court sentence (report by LiveLaw)",ta:"மகளிர் நீதிமன்றத் தண்டனை (LiveLaw செய்தி)"}}
  ], related:[]
});


/* ---- batch-j3.js ---- */
/* ===== TN-2026-038: Pollachi sexual assault case (2019) =====
   Researched to 8 Dec 2026 (watchlist item 17).
   Care: the survivors are women who were sexually abused and filmed. Never name them, never give details that could
   identify them, and never describe the offences. The nine convicted men are private persons and are not named here;
   refer to them as "the accused" (before the verdict) or "the convicted men" / "a convicted man". Their past party links
   are reported only because the case became a political issue and the reports say so. Report court steps, agency
   actions and public statements only. */
Object.assign(PEOPLE, {
  j3_mahilacbe:{num:1430,slug:"mahila-court-coimbatore",kind:"court",name:{en:"Mahila Court, Coimbatore",ta:"மகளிர் நீதிமன்றம், கோயம்புத்தூர்"},detail:{en:"Judge R. Nandhini Devi. Trial court in the Pollachi case",ta:"நீதிபதி ஆர். நந்தினி தேவி. பொள்ளாச்சி வழக்கின் விசாரணை நீதிமன்றம்"}}
});

var J3_PL = {
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/2019_Pollachi_sexual_assault_case"},
  etvTimeline:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/!state/pollachi-sexual-assault-case-verdict-varying-life-sentences-for-accused-based-on-crime-severity-enn25051303850"},
  tribune:{n:"The Tribune",u:"https://www.tribuneindia.com/news/india/life-sentence-for-9-convicts-in-tamil-nadus-pollachi-sexual-assault-case"},
  south:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/pollachi-2019-sexual-assault-case-coimbatore-mahila-court-convicts-all-nine-accused/"},
  weekReax:{n:"The Week (PTI)",u:"https://www.theweek.in/wire-updates/national/2025/05/13/mds10-tn-ld-sexual-assault.html"},
  etvPol:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/!bharat/pollachi-sex-offenders-sentenced-to-life-imprisonment-by-mahila-court-verdict-triggers-political-bickerings-enn25051305991"},
  ntEps:{n:"News Today",u:"https://newstodaynet.com/2025/05/15/eps-credits-aiadmk-for-key-role-in-pollachi-case-verdict/"},
  dtAppeal:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/pollachi-case-convict-challenges-sentence-at-madras-high-court-853889"}
};

STORIES.push({
  id:"pollachi-sexual-assault-case", added:"2026-12-08", uid:"TN-2026-038", slug:"pollachi-sexual-assault-case-2019",
  scope:"tn", district:"coimbatore", status:"court",
  title:{en:"Pollachi sexual assault case: nine men jailed for life, one appeal admitted",ta:"பொள்ளாச்சி பாலியல் வன்கொடுமை வழக்கு: ஒன்பது பேருக்கு ஆயுள் தண்டனை, ஒரு மேல்முறையீடு ஏற்பு"},
  summary:{en:"In February 2019 a complaint in Pollachi, Coimbatore district, led to the arrest of men accused of sexually abusing and filming several young women. The case became a major political issue in Tamil Nadu, and the then AIADMK government handed it to the CBI in March 2019. Three more men, described as former AIADMK functionaries, were arrested in 2021. On 13 May 2025 the Mahila Court in Coimbatore convicted all nine accused and sentenced them to life imprisonment until death, and ordered ₹85 lakh in compensation to eight women. The DMK and the AIADMK each claimed the verdict vindicated them. In November 2025 the Madras High Court admitted a delayed appeal by one convicted man. What remains to follow is the appeal, any further appeals, and whether the compensation has reached the survivors.",ta:"2019 பிப்ரவரியில், கோயம்புத்தூர் மாவட்டம் பொள்ளாச்சியில் அளிக்கப்பட்ட ஒரு புகாரைத் தொடர்ந்து, பல இளம் பெண்களைப் பாலியல் ரீதியாகத் துன்புறுத்தி வீடியோ எடுத்ததாகக் குற்றம் சாட்டப்பட்டவர்கள் கைது செய்யப்பட்டனர். இந்த வழக்கு தமிழ்நாட்டில் பெரும் அரசியல் பிரச்சினையானது; அப்போதைய அதிமுக அரசு 2019 மார்ச்சில் வழக்கை சிபிஐயிடம் ஒப்படைத்தது. முன்னாள் அதிமுக நிர்வாகிகள் எனக் குறிப்பிடப்பட்ட மேலும் மூவர் 2021-இல் கைது செய்யப்பட்டனர். 2025 மே 13 அன்று கோயம்புத்தூர் மகளிர் நீதிமன்றம் ஒன்பது பேரையும் குற்றவாளிகள் எனத் தீர்ப்பளித்து, சாகும் வரை ஆயுள் தண்டனை விதித்தது; எட்டுப் பெண்களுக்கு மொத்தம் ₹85 லட்சம் இழப்பீடு வழங்கவும் உத்தரவிட்டது. தீர்ப்பு தங்கள் நிலைப்பாட்டை உறுதிப்படுத்துகிறது என திமுகவும் அதிமுகவும் தனித்தனியே கூறின. 2025 நவம்பரில், தண்டிக்கப்பட்ட ஒருவர் தாமதமாகத் தாக்கல் செய்த மேல்முறையீட்டை சென்னை உயர் நீதிமன்றம் ஏற்றுக்கொண்டது. மேல்முறையீட்டு விசாரணை, மற்றவர்களின் மேல்முறையீடுகள், இழப்பீடு பாதிக்கப்பட்டவர்களைச் சென்றடைந்ததா என்பவை தொடர்ந்து கவனிக்க வேண்டியவை."},
  notice:{en:"The survivors are not named, and nothing that could identify them is published. The offences are not described. The convicted men are private persons and are not named here. One appeal against the conviction is pending in the Madras High Court.",ta:"பாதிக்கப்பட்டவர்களின் பெயர்களோ அவர்களை அடையாளம் காட்டக்கூடிய விவரங்களோ வெளியிடப்படவில்லை. குற்றச் செயல்கள் விவரிக்கப்படவில்லை. தண்டிக்கப்பட்டவர்கள் தனிநபர்கள் என்பதால் அவர்களின் பெயர்கள் இங்கு குறிப்பிடப்படவில்லை. தண்டனையை எதிர்த்த ஒரு மேல்முறையீடு சென்னை உயர் நீதிமன்றத்தில் நிலுவையில் உள்ளது."},
  nextStepText:{en:"A Madras High Court bench of Justices N. Sathish Kumar and M. Jothiraman condoned the delay in one convicted man's appeal in November 2025 and the appeal was expected to be listed for hearing. No hearing date or appeals by the other eight have been reported in the sources checked.",ta:"தண்டிக்கப்பட்ட ஒருவரின் மேல்முறையீட்டில் ஏற்பட்ட தாமதத்தை நீதிபதிகள் என். சதீஷ் குமார், எம். ஜோதிராமன் அமர்வு 2025 நவம்பரில் மன்னித்தது; மேல்முறையீடு விசாரணைக்குப் பட்டியலிடப்படும் எனக் கூறப்பட்டது. விசாரணைத் தேதியோ மற்ற எட்டுப் பேரின் மேல்முறையீடுகளோ, பார்க்கப்பட்ட செய்திகளில் குறிப்பிடப்படவில்லை."},
  updates:[
   {n:1,date:"2019-02-24",type:"event",
    text:{en:"After a young woman's complaint, Pollachi police register an FIR against four men and arrest them. A fifth man later surrenders before a court.",ta:"ஓர் இளம் பெண் அளித்த புகாரின் பேரில், பொள்ளாச்சி காவல்துறை நான்கு பேர் மீது முதல் தகவல் அறிக்கை பதிவு செய்து அவர்களைக் கைது செய்கிறது. பின்னர் ஐந்தாவது நபர் நீதிமன்றத்தில் சரணடைகிறார்."},
    sources:[J3_PL.etvTimeline,J3_PL.wiki]},
   {n:2,date:"2019-03-12",type:"document",
    text:{en:"The Tamil Nadu government, then led by the AIADMK, transfers the case to the CBI amid complaints that politically connected people were involved. The case had first been handled by the local police and then the CB-CID.",ta:"அரசியல் தொடர்புடையவர்கள் சம்பந்தப்பட்டுள்ளனர் என்ற புகார்களுக்கு நடுவே, அப்போதைய அதிமுக தலைமையிலான தமிழ்நாடு அரசு வழக்கை சிபிஐயிடம் ஒப்படைக்கிறது. அதற்கு முன் உள்ளூர் காவல்துறையும் பின்னர் சிபிசிஐடியும் வழக்கை விசாரித்தன."},
    sources:[J3_PL.etvTimeline,J3_PL.tribune,J3_PL.wiki]},
   {n:3,date:"2019-03-12",type:"event",
    text:{en:"Protests spread across the state. The DMK holds a large protest led by MP Kanimozhi. The same day, police arrest a Pollachi town functionary of the AIADMK for allegedly threatening and attacking the complainant's brother; he is expelled from the party and released on bail three days later. He is not one of the nine later convicted.",ta:"மாநிலம் முழுவதும் போராட்டங்கள் பரவுகின்றன. எம்.பி. கனிமொழி தலைமையில் திமுக பெரிய போராட்டம் நடத்துகிறது. அதே நாளில், புகார் அளித்தவரின் சகோதரரை மிரட்டித் தாக்கியதாகக் கூறப்படும் வழக்கில், பொள்ளாச்சி நகர அதிமுக நிர்வாகி ஒருவரைக் காவல்துறை கைது செய்கிறது; அவர் கட்சியிலிருந்து நீக்கப்பட்டு, மூன்று நாட்களுக்குப் பிறகு பிணையில் விடுவிக்கப்படுகிறார். பின்னர் தண்டிக்கப்பட்ட ஒன்பது பேரில் அவர் இல்லை."},
    sources:[J3_PL.wiki]},
   {n:4,date:"2019-04-28",type:"document",person:"cbi",
    text:{en:"The CBI registers two FIRs in the case.",ta:"இந்த வழக்கில் சிபிஐ இரண்டு முதல் தகவல் அறிக்கைகளைப் பதிவு செய்கிறது."},
    sources:[J3_PL.etvTimeline,J3_PL.wiki]},
   {n:5,date:"2019-05-21",type:"document",person:"cbi",
    text:{en:"The CBI files its first chargesheet. Reports differ on the details: ETV Bharat gives 21 May, while Wikipedia, citing Scroll, says a chargesheet against five accused was filed on 24 May. The Madras High Court orders the trial to be held in a separate room in the Coimbatore court complex.",ta:"சிபிஐ தனது முதல் குற்றப்பத்திரிகையைத் தாக்கல் செய்கிறது. விவரங்களில் செய்திகள் வேறுபடுகின்றன: ETV பாரத் மே 21 எனக் கூறுகிறது; ஸ்க்ரோல் செய்தியை மேற்கோள் காட்டி, ஐந்து பேருக்கு எதிரான குற்றப்பத்திரிகை மே 24 அன்று தாக்கல் செய்யப்பட்டதாக விக்கிப்பீடியா கூறுகிறது. கோயம்புத்தூர் நீதிமன்ற வளாகத்தில் தனி அறையில் விசாரணை நடத்த சென்னை உயர் நீதிமன்றம் உத்தரவிடுகிறது."},
    sources:[J3_PL.etvTimeline,J3_PL.wiki]},
   {n:6,date:"2021-01-05",type:"event",person:"cbi",
    text:{en:"Acting on a survivor's statement, the CBI arrests three more men, described in reports as AIADMK functionaries. The AIADMK expels one of them the next day.",ta:"பாதிக்கப்பட்ட ஒருவரின் வாக்குமூலத்தின் அடிப்படையில், அதிமுக நிர்வாகிகள் எனச் செய்திகளில் குறிப்பிடப்பட்ட மேலும் மூவரை சிபிஐ கைது செய்கிறது. மறுநாள் அவர்களில் ஒருவரை அதிமுக கட்சியிலிருந்து நீக்குகிறது."},
    sources:[J3_PL.etvTimeline,J3_PL.tribune,J3_PL.wiki]},
   {n:7,date:"2021-08-11",type:"court",person:"mhc",
    text:{en:"The Madras High Court directs that the trial be completed within six months. Two days later the CBI arrests a ninth accused.",ta:"விசாரணையை ஆறு மாதங்களுக்குள் முடிக்க சென்னை உயர் நீதிமன்றம் உத்தரவிடுகிறது. இரண்டு நாட்களுக்குப் பிறகு ஒன்பதாவது நபரை சிபிஐ கைது செய்கிறது."},
    sources:[J3_PL.etvTimeline]},
   {n:8,date:"2021-11-12",type:"court",
    text:{en:"Charges are framed against all nine accused.",ta:"ஒன்பது பேர் மீதும் குற்றச்சாட்டுகள் பதிவு செய்யப்படுகின்றன."},
    sources:[J3_PL.etvTimeline]},
   {n:9,date:"2023-02-24",type:"court",person:"j3_mahilacbe",
    text:{en:"Examination of witnesses begins before Judge R. Nandhini Devi. The accused appear by video link from Salem Central Prison. The survivors' identities are protected during the trial, according to the prosecution.",ta:"நீதிபதி ஆர். நந்தினி தேவி முன்பு சாட்சிகள் விசாரணை தொடங்குகிறது. குற்றம் சாட்டப்பட்டவர்கள் சேலம் மத்திய சிறையிலிருந்து காணொலி மூலம் ஆஜராகின்றனர். விசாரணையின்போது பாதிக்கப்பட்டவர்களின் அடையாளம் பாதுகாக்கப்பட்டதாக அரசுத் தரப்பு கூறுகிறது."},
    sources:[J3_PL.etvTimeline,J3_PL.tribune]},
   {n:10,date:"2025-04-28",type:"court",person:"j3_mahilacbe",
    text:{en:"The trial concludes and the court fixes 13 May for the verdict. About 48 witnesses and more than 200 documents were examined, and none of the eight women who testified turned hostile, according to the CBI's prosecutors.",ta:"விசாரணை நிறைவடைகிறது; தீர்ப்புக்கு மே 13-ஐ நீதிமன்றம் நிர்ணயிக்கிறது. சுமார் 48 சாட்சிகளும் 200-க்கும் மேற்பட்ட ஆவணங்களும் ஆய்வு செய்யப்பட்டன; சாட்சியம் அளித்த எட்டுப் பெண்களில் யாரும் பிறழ் சாட்சியாக மாறவில்லை என சிபிஐ தரப்பு வழக்கறிஞர்கள் கூறுகின்றனர்."},
    sources:[J3_PL.etvTimeline,J3_PL.tribune,J3_PL.south]},
   {n:11,date:"2025-05-13",type:"court",person:"j3_mahilacbe",
    text:{en:"The court convicts all nine men of gang rape and related offences and sentences each to life imprisonment until death, with the number of life terms ranging from one to five depending on the cases in which each was found guilty. It orders a total of ₹85 lakh in compensation to eight women and imposes fines. Three of the convicted men are described as former AIADMK functionaries. CBI Special Public Prosecutor Surendra Mohan welcomes the verdict.",ta:"கூட்டுப் பாலியல் வன்கொடுமை உள்ளிட்ட குற்றங்களில் ஒன்பது பேரையும் குற்றவாளிகள் எனத் தீர்மானித்து, ஒவ்வொருவருக்கும் சாகும் வரை ஆயுள் தண்டனை விதிக்கிறது; ஒவ்வொருவரும் குற்றவாளியாகக் காணப்பட்ட வழக்குகளின் எண்ணிக்கைக்கு ஏற்ப ஒன்று முதல் ஐந்து ஆயுள் தண்டனைகள் விதிக்கப்படுகின்றன. எட்டுப் பெண்களுக்கு மொத்தம் ₹85 லட்சம் இழப்பீடு வழங்கவும் உத்தரவிட்டு, அபராதமும் விதிக்கிறது. தண்டிக்கப்பட்டவர்களில் மூவர் முன்னாள் அதிமுக நிர்வாகிகள் எனக் குறிப்பிடப்படுகின்றனர். சிபிஐ சிறப்பு அரசு வழக்கறிஞர் சுரேந்திர மோகன் தீர்ப்பை வரவேற்கிறார்."},
    sources:[J3_PL.tribune,J3_PL.south,J3_PL.etvTimeline]},
   {n:12,date:"2025-05-13",type:"reaction",
    text:{en:"The verdict sets off an exchange between the two main Dravidian parties.",ta:"தீர்ப்பு இரு முக்கிய திராவிடக் கட்சிகளுக்கு இடையே வாக்குவாதத்தைத் தூண்டுகிறது."},
    sides:[
     {person:"stalin",side:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},text:{en:"Welcomes the verdict on X, saying justice has been done for crimes that included an AIADMK functionary, and says the AIADMK 'Sirs' who tried to shield the guilty should be ashamed.",ta:"அதிமுக நிர்வாகி உள்ளிட்டோர் செய்த குற்றங்களுக்கு நீதி கிடைத்துள்ளது என எக்ஸ் தளத்தில் தீர்ப்பை வரவேற்று, குற்றவாளிகளைக் காப்பாற்ற முயன்ற அதிமுக 'சார்'கள் வெட்கப்பட வேண்டும் என்கிறார்."}},
     {person:"eps",side:{en:"Leader of the Opposition, AIADMK",ta:"எதிர்க்கட்சித் தலைவர், அதிமுக"},text:{en:"Says on X that all the culprits were arrested under his government, that he did not shield anyone and that he ordered a neutral CBI probe, which delivered justice. He also criticises the DMK government's record on women's safety.",ta:"குற்றவாளிகள் அனைவரும் தனது ஆட்சியில் கைது செய்யப்பட்டனர், யாரையும் தான் காப்பாற்றவில்லை, நடுநிலையான சிபிஐ விசாரணைக்கு உத்தரவிட்டதால் நீதி கிடைத்தது என எக்ஸ் தளத்தில் கூறுகிறார். பெண்கள் பாதுகாப்பில் திமுக அரசின் செயல்பாட்டையும் விமர்சிக்கிறார்."}}
    ],
    sources:[J3_PL.weekReax,J3_PL.etvPol]},
   {n:13,date:"2025-05-15",type:"reaction",person:"eps",mentions:["regupathy"],role:{en:"Leader of the Opposition, AIADMK",ta:"எதிர்க்கட்சித் தலைவர், அதிமுக"},
    text:{en:"Repeats that the verdict resulted from action taken during the AIADMK government and asks what role the DMK government played. Minister S. Regupathy replies that the AIADMK shielded the accused and acted only under pressure from the DMK and others.",ta:"அதிமுக ஆட்சியில் எடுக்கப்பட்ட நடவடிக்கைகளின் விளைவே இந்தத் தீர்ப்பு என மீண்டும் கூறி, இதில் திமுக அரசின் பங்கு என்ன எனக் கேட்கிறார். அதிமுக குற்றம் சாட்டப்பட்டவர்களைக் காப்பாற்றியது என்றும், திமுக உள்ளிட்டோரின் அழுத்தத்தால் மட்டுமே நடவடிக்கை எடுத்தது என்றும் அமைச்சர் எஸ். ரகுபதி பதிலளிக்கிறார்."},
    sources:[J3_PL.ntEps]},
   {n:14,date:"2025-11-20",type:"court",person:"mhc",
    text:{en:"One of the nine convicted men has appealed to the Madras High Court against his conviction and sentence. Because the appeal was filed after the time limit, he also sought condonation of the delay, which a bench of Justices N. Sathish Kumar and M. Jothiraman allows. The appeal is expected to be listed for hearing, DT Next reports.",ta:"தண்டிக்கப்பட்ட ஒன்பது பேரில் ஒருவர், தனது தண்டனையை எதிர்த்து சென்னை உயர் நீதிமன்றத்தில் மேல்முறையீடு செய்துள்ளார். கால வரம்புக்குப் பிறகு தாக்கல் செய்யப்பட்டதால் தாமதத்தை மன்னிக்கவும் கோரினார்; நீதிபதிகள் என். சதீஷ் குமார், எம். ஜோதிராமன் அமர்வு அதை ஏற்கிறது. மேல்முறையீடு விரைவில் விசாரணைக்குப் பட்டியலிடப்படும் என DT Next தெரிவிக்கிறது."},
    sources:[J3_PL.dtAppeal]}
  ],
  questions:[
   {status:"open",q:{en:"When will the Madras High Court hear the admitted appeal, and have any of the other eight convicted men appealed?",ta:"ஏற்கப்பட்ட மேல்முறையீட்டை சென்னை உயர் நீதிமன்றம் எப்போது விசாரிக்கும்? மற்ற எட்டுப் பேரில் யாராவது மேல்முறையீடு செய்துள்ளனரா?"}},
   {status:"open",q:{en:"Has the ₹85 lakh court-ordered compensation been paid to the eight women, and by whom? Reports differ on whether the state or the district legal services authority is to pay.",ta:"நீதிமன்றம் உத்தரவிட்ட ₹85 லட்சம் இழப்பீடு எட்டுப் பெண்களுக்கும் வழங்கப்பட்டதா? யார் வழங்க வேண்டும் என்பதில் (அரசா, மாவட்ட சட்டப் பணிகள் ஆணைக் குழுவா) செய்திகள் வேறுபடுகின்றன."}},
   {status:"open",q:{en:"Was anyone held responsible for the 2019 disclosure of a survivor's identity, for which the High Court ordered ₹25 lakh compensation, according to Wikipedia?",ta:"விக்கிப்பீடியா தகவலின்படி, ₹25 லட்சம் இழப்பீடு வழங்க உயர் நீதிமன்றம் உத்தரவிட்ட, 2019-இல் பாதிக்கப்பட்ட ஒருவரின் அடையாளம் வெளியான விவகாரத்துக்கு யாராவது பொறுப்பாக்கப்பட்டார்களா?"}}
  ],
  promises:[], documents:[
   {date:"2025-05-13",url:J3_PL.tribune.u,title:{en:"Mahila Court verdict and sentence (report by The Tribune)",ta:"மகளிர் நீதிமன்றத் தீர்ப்பு மற்றும் தண்டனை (தி ட்ரிப்யூன் செய்தி)"}}
  ], related:["anna-university-sexual-assault-case"]
});


/* ---- batch-j4.js ---- */
/* ===== TN-2026-040: Katchatheevu island =====
   Researched to 8 Dec 2026 (watchlist item 36).
   Care: this is a diplomatic and political dispute. Give India's, Sri Lanka's and each Tamil Nadu party's positions
   as stated, without calling any side right. Do not say India "ceded" or "gave away" the island as a fact: the Union
   government's stated position (2014) is that no Indian territory was ceded because the area was disputed. Fishermen
   who are arrested are private persons and are not named. */
Object.assign(DISTRICTS, {
  ramanathapuram:{en:"Ramanathapuram",ta:"ராமநாதபுரம்"}
});

Object.assign(PEOPLE, {
  j4_akd:{num:1447,slug:"anura-kumara-dissanayake",kind:"politician",name:{en:"Anura Kumara Dissanayake",ta:"அநுர குமார திசாநாயக்க"},detail:{en:"President of Sri Lanka",ta:"இலங்கை ஜனாதிபதி"}},
  j4_herath:{num:1448,slug:"vijitha-herath",kind:"politician",name:{en:"Vijitha Herath",ta:"விஜித ஹேரத்"},detail:{en:"Foreign Minister of Sri Lanka",ta:"இலங்கை வெளியுறவு அமைச்சர்"}},
  j4_jaishankar:{num:1449,slug:"s-jaishankar",kind:"politician",name:{en:"S. Jaishankar",ta:"எஸ். ஜெய்சங்கர்"},detail:{en:"BJP, Union Minister of External Affairs",ta:"பாஜக, மத்திய வெளியுறவுத் துறை அமைச்சர்"}},
  j4_ag:{num:1450,slug:"r-venkataramani",kind:"lawyer",name:{en:"R. Venkataramani",ta:"ஆர். வெங்கடரமணி"},detail:{en:"Attorney General for India",ta:"இந்திய அரசின் தலைமை வழக்கறிஞர் (அட்டர்னி ஜெனரல்)"}}
});

var J4_KT = {
  wiki:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/Katchatheevu"},
  hinduModi:{n:"The Hindu (PressReader)",u:"https://www.pressreader.com/india/the-hindu-erode-9WW6/20240401/282939570306386"},
  dhRes:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/tamil-nadu-assembly-passes-resolution-seeking-retrieval-of-katchatheevu-islet-3473824"},
  etvRes:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/!bharat/retrieve-katchatheevu-from-sri-lanka-tamil-nadu-assembly-adopts-resolution-to-solve-fishermen-issue-enn25040203578"},
  printLease:{n:"ThePrint (PTI)",u:"https://theprint.in/india/take-katchatheevu-on-99-year-lease-from-sri-lanka-vijay-urges-modi/2578501/"},
  cgHerath:{n:"Colombo Gazette",u:"https://colombogazette.com/2025/08/27/sri-lanka-dismisses-vijays-demand-to-reclaim-katchatheevu"},
  airVisit:{n:"All India Radio",u:"https://www.newsonair.gov.in/sri-lankan-president-anura-kumara-dissanayake-visits-kachchatheevu-island"},
  ftVisit:{n:"Daily FT",u:"https://www.ft.lk/news/President-visits-Katchatheevu-Island/56-781153"},
  dhVisit:{n:"Deccan Herald",u:"https://www.deccanherald.com/world/sri-lankan-president-anura-kumara-dissanayake-visits-katchatheevu-says-will-protect-countrys-territory-3707760"},
  printFish:{n:"ThePrint (PTI)",u:"https://theprint.in/india/nine-indian-fishermen-arrested-by-sri-lankan-navy-tn-cm-urges-jaishankar-to-intervene/3014160/"},
  dmSc:{n:"Daily Mirror, Sri Lanka (The New Indian Express)",u:"https://www.dailymirror.lk/breaking-news/Katchatheevu-Row-India-SC-urges-fishermen-to-avoid-Sri-Lankan-waters/108-351975"}
};

STORIES.push({
  id:"katchatheevu", added:"2026-12-08", uid:"TN-2026-040", slug:"katchatheevu-island-dispute",
  scope:"tn", district:"ramanathapuram", status:"court", court:"sc",
  title:{en:"Katchatheevu: the islet, the fishermen and a Supreme Court case that is still open",ta:"கச்சத்தீவு: தீவு, மீனவர்கள், இன்னும் முடியாத உச்ச நீதிமன்ற வழக்கு"},
  summary:{en:"Katchatheevu is a small, uninhabited islet of about 285 acres in the Palk Strait, between Rameswaram and northern Sri Lanka. Under a 1974 agreement India accepted it as Sri Lankan territory, and a 1976 agreement restricted each country's fishermen from fishing in the other's waters. Tamil Nadu parties have long demanded its return, saying it would protect the state's fishermen, who are regularly arrested by the Sri Lankan Navy. The Union government said in 2014 that no Indian territory was ceded because the area had been disputed and never demarcated. Sri Lanka says the island is its territory and the matter is settled. Petitions in the Supreme Court of India challenging the agreements, the first filed by the Tamil Nadu government in 2011, were last heard in October 2026 and adjourned to February 2027.",ta:"கச்சத்தீவு, ராமேஸ்வரத்துக்கும் வட இலங்கைக்கும் இடையே பாக் நீரிணையில் உள்ள சுமார் 285 ஏக்கர் பரப்புள்ள, மக்கள் வசிக்காத சிறு தீவு. 1974 ஒப்பந்தத்தின் கீழ் இதை இலங்கையின் பகுதியாக இந்தியா ஏற்றுக்கொண்டது; 1976 ஒப்பந்தம் இரு நாட்டு மீனவர்களும் மற்ற நாட்டின் கடல் பகுதியில் மீன்பிடிப்பதைக் கட்டுப்படுத்தியது. இலங்கைக் கடற்படையால் அடிக்கடி கைது செய்யப்படும் தமிழக மீனவர்களைப் பாதுகாக்க இந்தத் தீவைத் திரும்பப் பெற வேண்டும் என்று தமிழகக் கட்சிகள் நீண்ட காலமாகக் கோருகின்றன. அந்தப் பகுதி சர்ச்சைக்குரியதாக இருந்ததாலும் எல்லை வரையறுக்கப்படாததாலும் இந்தியப் பகுதி எதுவும் விட்டுக்கொடுக்கப்படவில்லை என்று மத்திய அரசு 2014இல் கூறியது. தீவு தன்னுடையது, விவகாரம் முடிந்துவிட்டது என்பது இலங்கையின் நிலைப்பாடு. இந்த ஒப்பந்தங்களை எதிர்த்து, 2011இல் தமிழக அரசு தொடங்கி தாக்கல் செய்யப்பட்ட மனுக்கள் உச்ச நீதிமன்றத்தில் கடைசியாக அக்டோபர் 2026இல் விசாரிக்கப்பட்டு, பிப்ரவரி 2027க்கு ஒத்திவைக்கப்பட்டன."},
  notice:{en:"The status of Katchatheevu is a matter between two governments and is also before the Supreme Court of India. 1value reports each side's stated position and does not take a view on who is right.",ta:"கச்சத்தீவின் நிலை இரு அரசுகளுக்கு இடையிலான விவகாரம்; இந்திய உச்ச நீதிமன்றத்திலும் நிலுவையில் உள்ளது. ஒவ்வொரு தரப்பின் அறிவிக்கப்பட்ட நிலைப்பாட்டை மட்டுமே 1value வெளியிடுகிறது; யார் சரி என்று கருத்துக் கூறவில்லை."},
  nextHearingText:{en:"The Supreme Court adjourned the Katchatheevu petitions to February 2027 at its hearing on 6 October 2026, according to a New Indian Express report carried by Daily Mirror. An exact date has not been reported.",ta:"6 அக்டோபர் 2026 விசாரணையில், கச்சத்தீவு மனுக்களை உச்ச நீதிமன்றம் பிப்ரவரி 2027க்கு ஒத்திவைத்தது (டெய்லி மிரர் வெளியிட்ட நியூ இந்தியன் எக்ஸ்பிரஸ் செய்தியின்படி). சரியான தேதி வெளியாகவில்லை."},
  nextStepText:{en:"Watch for the Supreme Court hearing in February 2027, any reply from the External Affairs Ministry to Chief Minister Vijay's letters, and any resumption of talks between Indian and Sri Lankan fishermen.",ta:"பிப்ரவரி 2027 உச்ச நீதிமன்ற விசாரணை, முதல்வர் விஜய்யின் கடிதங்களுக்கு வெளியுறவு அமைச்சகத்தின் பதில், இந்திய–இலங்கை மீனவர் பேச்சுவார்த்தை மீண்டும் தொடங்குவது ஆகியவற்றைக் கவனிக்க வேண்டும்."},
  updates:[
   {n:1,date:"2024-03-31",type:"reaction",person:"modi",mentions:["annamalai"],role:{en:"Prime Minister, BJP",ta:"பிரதமர், பாஜக"},
    text:{en:"Ahead of the 2024 Lok Sabha election, the Prime Minister posts on X about a news report based on RTI replies obtained by K. Annamalai, then the BJP's Tamil Nadu president. He says the Congress gave away Katchatheevu without care. The Hindu notes that the Congress and the DMK are allies in Tamil Nadu. Days later, Sri Lanka's then Foreign Minister Ali Sabry says there is no need to reopen a matter settled 50 years ago, according to Wikipedia's summary of the reports.",ta:"2024 மக்களவைத் தேர்தலுக்கு முன், அப்போதைய பாஜக தமிழக தலைவர் கே. அண்ணாமலை தகவல் அறியும் உரிமைச் சட்டத்தின் கீழ் பெற்ற பதில்களை அடிப்படையாகக் கொண்ட செய்தியைக் குறிப்பிட்டு, பிரதமர் எக்ஸ் தளத்தில் பதிவிடுகிறார். காங்கிரஸ் கச்சத்தீவை அலட்சியமாக விட்டுக்கொடுத்தது என்கிறார். காங்கிரஸும் திமுகவும் தமிழகத்தில் கூட்டணிக் கட்சிகள் என்று தி இந்து குறிப்பிடுகிறது. சில நாட்களில், 50 ஆண்டுகளுக்கு முன் முடிந்த விவகாரத்தை மீண்டும் திறக்க வேண்டியதில்லை என்று இலங்கையின் அப்போதைய வெளியுறவு அமைச்சர் அலி சப்ரி கூறுகிறார் (விக்கிப்பீடியா தொகுப்பின்படி)."},
    sources:[J4_KT.hinduModi,J4_KT.wiki]},
   {n:2,date:"2025-04-02",type:"document",person:"stalin",role:{en:"Chief Minister, DMK",ta:"முதலமைச்சர், திமுக"},
    text:{en:"The Tamil Nadu Assembly unanimously adopts a resolution, moved by the government led by Chief Minister M.K. Stalin, urging the Centre to review the 1974 agreement and retrieve Katchatheevu. The AIADMK and the BJP support it. The resolution also asks the Prime Minister, due to visit Sri Lanka, to secure the release of detained fishermen and their boats. Stalin says Sri Lankan Navy action against Tamil Nadu fishermen has continued despite the change of government in Sri Lanka.",ta:"முதலமைச்சர் மு.க. ஸ்டாலின் தலைமையிலான அரசு கொண்டுவந்த தீர்மானத்தை தமிழக சட்டப்பேரவை ஒருமனதாக நிறைவேற்றுகிறது. 1974 ஒப்பந்தத்தை மறுபரிசீலனை செய்து கச்சத்தீவை மீட்க வேண்டும் என மத்திய அரசை அது வலியுறுத்துகிறது. அதிமுகவும் பாஜகவும் ஆதரிக்கின்றன. இலங்கை செல்லவிருக்கும் பிரதமர், சிறைப்பட்ட மீனவர்களையும் படகுகளையும் விடுவிக்க வேண்டும் என்றும் தீர்மானம் கோருகிறது. இலங்கையில் ஆட்சி மாறிய பிறகும் தமிழக மீனவர்கள் மீதான இலங்கைக் கடற்படை நடவடிக்கை தொடர்கிறது என்று ஸ்டாலின் கூறுகிறார்."},
    sources:[J4_KT.dhRes,J4_KT.etvRes]},
   {n:3,date:"2025-04-04",type:"reaction",person:"vijay",role:{en:"TVK president",ta:"தவெக தலைவர்"},
    text:{en:"In a statement, Vijay says retrieving Katchatheevu is the only permanent solution and, until then, asks the Prime Minister to take the islet on a 99-year lease from Sri Lanka during his visit there. He blames the DMK for the 1974 agreement, calls the Assembly resolution an eyewash aimed at the 2026 election, and accuses the Centre of treating Tamil Nadu's fishermen less favourably than Gujarat's.",ta:"கச்சத்தீவை மீட்பதே நிரந்தரத் தீர்வு என்றும், அதுவரை இலங்கையிடமிருந்து 99 ஆண்டு குத்தகைக்குப் பெற வேண்டும் என்றும், இலங்கைப் பயணத்தின்போது பிரதமர் இதைச் செய்ய வேண்டும் என்றும் விஜய் அறிக்கையில் கூறுகிறார். 1974 ஒப்பந்தத்துக்கு திமுகவைக் குற்றம் சாட்டி, சட்டப்பேரவைத் தீர்மானம் 2026 தேர்தலை நோக்கிய கண்துடைப்பு என்கிறார். குஜராத் மீனவர்களை விட தமிழக மீனவர்களை மத்திய அரசு பாரபட்சமாக நடத்துகிறது என்றும் குற்றம் சாட்டுகிறார்."},
    sources:[J4_KT.printLease]},
   {n:4,date:"2025-08-27",type:"reaction",person:"j4_herath",role:{en:"Foreign Minister of Sri Lanka",ta:"இலங்கை வெளியுறவு அமைச்சர்"},
    text:{en:"Responding to Vijay's renewed demand that India reclaim the island, Sri Lanka's Foreign Minister says Katchatheevu belongs to Sri Lanka and will remain so. He says such statements from Tamil Nadu are made with elections in mind and that India has made no diplomatic move to reclaim it.",ta:"தீவை இந்தியா மீட்க வேண்டும் என்ற விஜய்யின் கோரிக்கைக்குப் பதிலளித்த இலங்கை வெளியுறவு அமைச்சர், கச்சத்தீவு இலங்கைக்குச் சொந்தமானது, அப்படியே இருக்கும் என்கிறார். தமிழகத்திலிருந்து வரும் இத்தகைய கூற்றுகள் தேர்தலை மனதில் வைத்துச் சொல்லப்படுகின்றன என்றும், அதை மீட்க இந்தியா எந்த ராஜதந்திர நடவடிக்கையும் எடுக்கவில்லை என்றும் கூறுகிறார்."},
    sources:[J4_KT.cgHerath]},
   {n:5,date:"2025-09-01",type:"event",person:"j4_akd",role:{en:"President of Sri Lanka",ta:"இலங்கை ஜனாதிபதி"},
    text:{en:"During a tour of the Northern Province, President Dissanayake makes an inspection visit to Katchatheevu, accompanied by ministers and the Navy's northern commander. He visits St Antony's shrine on the islet and says his government will not compromise on the country's sovereignty and territory. Indian reports link the visit to Vijay's recent remarks.",ta:"வட மாகாணப் பயணத்தின்போது, அமைச்சர்களும் கடற்படையின் வடக்குப் பிராந்தியத் தளபதியும் உடன்வர, ஜனாதிபதி திசாநாயக்க கச்சத்தீவுக்கு ஆய்வுப் பயணம் மேற்கொள்கிறார். தீவில் உள்ள புனித அந்தோனியார் ஆலயத்துக்குச் சென்று, நாட்டின் இறையாண்மையிலும் நிலப்பரப்பிலும் தனது அரசு சமரசம் செய்யாது என்கிறார். இந்தப் பயணத்தை விஜய்யின் அண்மைக் கருத்துகளுடன் இந்திய ஊடகங்கள் தொடர்புபடுத்துகின்றன."},
    sources:[J4_KT.airVisit,J4_KT.ftVisit,J4_KT.dhVisit]},
   {n:6,date:"2026-08-13",type:"reaction",person:"vijay",mentions:["j4_jaishankar"],role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"After the Sri Lankan Navy detains nine fishermen from Ramanathapuram district who were reportedly fishing off Katchatheevu, and seizes their boat, Chief Minister Vijay writes to External Affairs Minister S. Jaishankar seeking urgent diplomatic steps for their release. PTI reports that 49 Indian fishermen were then in Sri Lankan custody and that this was the second such arrest in August. A Rameswaram fishermen's association calls for bilateral fishermen's talks to resume.",ta:"கச்சத்தீவு அருகே மீன்பிடித்துக் கொண்டிருந்ததாகக் கூறப்படும் ராமநாதபுரம் மாவட்ட மீனவர்கள் ஒன்பது பேரை இலங்கைக் கடற்படை பிடித்து, படகைக் கைப்பற்றிய பிறகு, அவர்களை விடுவிக்க அவசர ராஜதந்திர நடவடிக்கை கோரி வெளியுறவு அமைச்சர் எஸ். ஜெய்சங்கருக்கு முதல்வர் விஜய் கடிதம் எழுதுகிறார். அப்போது 49 இந்திய மீனவர்கள் இலங்கைக் காவலில் இருந்ததாகவும், இது ஆகஸ்டில் இரண்டாவது கைது என்றும் பிடிஐ தெரிவிக்கிறது. இருதரப்பு மீனவர் பேச்சுவார்த்தையை மீண்டும் தொடங்க வேண்டும் என்று ராமேஸ்வரம் மீனவர் சங்கம் கோருகிறது."},
    sources:[J4_KT.printFish]},
   {n:7,date:"2026-10-06",type:"court",person:"sc",
    text:{en:"A bench of Justices Sanjay Kumar and Sanjeev Sachdeva hears the batch of petitions challenging the 1974 and 1976 agreements. The judges remark orally that Tamil Nadu fishermen should be made aware that they must not cross into Sri Lankan waters around Katchatheevu.",ta:"1974, 1976 ஒப்பந்தங்களை எதிர்க்கும் மனுக்களை நீதிபதிகள் சஞ்சய் குமார், சஞ்சீவ் சச்தேவா அமர்வு விசாரிக்கிறது. கச்சத்தீவைச் சுற்றியுள்ள இலங்கைக் கடல் பகுதிக்குள் செல்லக்கூடாது என்பது குறித்து தமிழக மீனவர்களுக்கு விழிப்புணர்வு ஏற்படுத்த வேண்டும் என நீதிபதிகள் வாய்மொழியாகக் கருத்து தெரிவிக்கின்றனர்."},
    sides:[
     {person:"j4_ag",side:{en:"For the Union government",ta:"மத்திய அரசு சார்பில்"},text:{en:"Says the government is aware of the issues and will act, but does not want to discuss talks with Sri Lanka on the treaty, as India does not want to harm the relationship. He also says pollution has reduced fish stocks on the Indian side.",ta:"அரசு பிரச்சினைகளை அறிந்துள்ளது, நடவடிக்கை எடுக்கும் என்கிறார்; ஆனால் உறவைப் பாதிக்க இந்தியா விரும்பாததால், ஒப்பந்தம் குறித்த இலங்கையுடனான பேச்சுவார்த்தை பற்றிப் பேச விரும்பவில்லை என்கிறார். இந்தியப் பகுதியில் மாசுபாட்டால் மீன்வளம் குறைந்துள்ளது என்றும் கூறுகிறார்."}},
     {side:{en:"For Tamil Nadu (Additional Advocates General)",ta:"தமிழக அரசு சார்பில் (கூடுதல் அட்வகேட் ஜெனரல்கள்)"},text:{en:"Say the fishermen do not cause pollution and that the issue must be settled by the Union government with Sri Lanka, citing the Chief Minister's recent letter seeking the release of detained fishermen.",ta:"மீனவர்கள் மாசுபாட்டை ஏற்படுத்துவதில்லை என்றும், இந்த விவகாரத்தை மத்திய அரசு இலங்கையுடன் பேசித் தீர்க்க வேண்டும் என்றும் கூறி, சிறைப்பட்ட மீனவர்களை விடுவிக்கக் கோரும் முதல்வரின் அண்மைக் கடிதத்தைக் குறிப்பிடுகின்றனர்."}},
     {person:"h4_wilson",side:{en:"Senior Advocate in the case",ta:"வழக்கில் ஆஜரான மூத்த வழக்கறிஞர்"},text:{en:"Argues that giving effect to the agreement would require amending the First Schedule of the Constitution.",ta:"ஒப்பந்தத்தை நடைமுறைப்படுத்த அரசமைப்பின் முதல் அட்டவணையைத் திருத்த வேண்டும் என்று வாதிடுகிறார்."}}
    ],
    result:{en:"Adjourned to February 2027.",ta:"பிப்ரவரி 2027க்கு ஒத்திவைப்பு."},
    sources:[J4_KT.dmSc]}
  ],
  questions:[
   {status:"open",q:{en:"Will the Supreme Court decide whether the 1974 and 1976 agreements needed Parliament's approval or a constitutional amendment?",ta:"1974, 1976 ஒப்பந்தங்களுக்கு நாடாளுமன்ற ஒப்புதலோ அரசமைப்புத் திருத்தமோ தேவையா என்பதை உச்ச நீதிமன்றம் முடிவு செய்யுமா?"}},
   {status:"open",q:{en:"Has the TVK government made a formal request to the Centre on Katchatheevu since taking office, and has the Centre replied?",ta:"ஆட்சிக்கு வந்த பிறகு கச்சத்தீவு குறித்து தவெக அரசு மத்திய அரசிடம் முறையான கோரிக்கை வைத்ததா? மத்திய அரசு பதிலளித்ததா?"}},
   {status:"open",q:{en:"How many Tamil Nadu fishermen and boats are now held in Sri Lanka?",ta:"தற்போது இலங்கையில் எத்தனை தமிழக மீனவர்களும் படகுகளும் பிடிக்கப்பட்டுள்ளன?"}},
   {status:"open",q:{en:"Will talks between Indian and Sri Lankan fishermen's groups, or the governments' joint working group on fisheries, resume?",ta:"இந்திய–இலங்கை மீனவர் அமைப்புகளுக்கிடையேயான பேச்சுவார்த்தை அல்லது மீன்பிடி குறித்த அரசுகளின் கூட்டுப் பணிக்குழு மீண்டும் கூடுமா?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-j5.js ---- */
/* ===== TN-2026-041: Tamil Nadu fishermen arrested by Sri Lanka =====
   Researched to 9 Dec 2026 (watchlist item 37).
   Care: arrested fishermen are private persons and are never named, nor are boat owners or boat numbers.
   Report each arrest as the Sri Lankan Navy's accusation (for example, crossing the maritime boundary);
   do not state as fact that the fishermen fished illegally unless a court has found so.
   Counts of fishermen and boats held differ by source and date; always say whose figure it is and for what date.
   The diplomatic dispute over the islet itself is in the Katchatheevu story (TN-2026-040). */

var J5_FS = {
  adaderana:{n:"Ada Derana",u:"https://adaderana.lk/news/cmsk4su700006356pwvhks2yj"},
  printAug:{n:"ThePrint (PTI)",u:"https://theprint.in/india/nine-indian-fishermen-arrested-by-sri-lankan-navy-tn-cm-urges-jaishankar-to-intervene/3014160/"},
  dtOct:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/find-constructive-solution-to-fishers-issue-cm-vijay-urges-pm-modi"},
  pioneerOct:{n:"The Daily Pioneer",u:"https://dailypioneer.com/news/cm-vijay-writes-to-jaishankar-seeks--release-of-20-fishermen-from-sri-lanka"},
  fiNov:{n:"Fisheries India",u:"https://fisheriesindia.com/2026/11/8-rameswaram-fishers-freed-1-still-in-lankan-jail.html"},
  ianNov:{n:"Social News XYZ (IANS)",u:"https://www.socialnews.xyz/2026/11/01/seven-tamil-nadu-fishermen-apprehended-by-sri-lankan-navy/"},
  ntDec3:{n:"News Today",u:"https://newstodaynet.com/2026/12/03/24-tamil-nadu-karaikal-fishermen-arrested-by-sri-lankan-navy/"},
  ianDec3:{n:"Social News XYZ (IANS)",u:"https://www.socialnews.xyz/2026/12/02/sri-lankan-navy-arrests-17-indian-fishermen-seizes-boats-near-delft-island"},
  bsDec7:{n:"Bombay Samachar",u:"https://english.bombaysamachar.com/india-news/srilankan-navy-arrested-tamilnadu-fishermen/"}
};

STORIES.push({
  id:"tn-fishermen-sri-lanka-arrests", added:"2026-12-09", uid:"TN-2026-041", slug:"tamil-nadu-fishermen-arrested-by-sri-lanka",
  scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu fishermen arrested by Sri Lanka: who is held, and what is being done",ta:"இலங்கையால் கைது செய்யப்படும் தமிழக மீனவர்கள்: யார் பிடியில் உள்ளனர், என்ன நடவடிக்கை?"},
  summary:{en:"Fishermen from Ramanathapuram, Pudukkottai, Nagapattinam, Mayiladuthurai and Karaikal in Puducherry are regularly detained by the Sri Lankan Navy in the Palk Strait, usually accused of crossing the International Maritime Boundary Line. Their boats are seized, they are produced before courts in northern Sri Lanka and are usually released later, though boats are often kept. The Union government told Parliament that 27 Tamil Nadu fishermen and 249 boats were held as of 31 July 2026. Since then there have been further arrests in October, November and December 2026, and Chief Minister Vijay has written to the External Affairs Minister seeking their release. This page tracks each reported arrest, release and official step.",
   ta:"ராமநாதபுரம், புதுக்கோட்டை, நாகப்பட்டினம், மயிலாடுதுறை மற்றும் புதுச்சேரியின் காரைக்கால் மீனவர்கள் பாக் நீரிணையில் இலங்கைக் கடற்படையால் அடிக்கடி பிடிக்கப்படுகின்றனர். பெரும்பாலும் சர்வதேசக் கடல் எல்லையைத் தாண்டியதாகக் குற்றம் சாட்டப்படுகிறது. படகுகள் பறிமுதல் செய்யப்பட்டு, மீனவர்கள் வட இலங்கை நீதிமன்றங்களில் ஆஜர்படுத்தப்படுகின்றனர்; பொதுவாகப் பின்னர் விடுவிக்கப்படுகின்றனர், ஆனால் படகுகள் பல நேரங்களில் திருப்பித் தரப்படுவதில்லை. 31 ஜூலை 2026 நிலவரப்படி 27 தமிழக மீனவர்களும் 249 படகுகளும் இலங்கையின் பிடியில் இருந்ததாக மத்திய அரசு நாடாளுமன்றத்தில் தெரிவித்தது. அதன் பிறகும் அக்டோபர், நவம்பர், டிசம்பர் 2026இல் கைதுகள் நடந்துள்ளன; மீனவர்களை விடுவிக்கக் கோரி முதல்வர் விஜய் வெளியுறவு அமைச்சருக்குக் கடிதம் எழுதியுள்ளார். ஒவ்வொரு கைது, விடுதலை, அரசு நடவடிக்கையையும் இந்தப் பக்கம் பதிவு செய்கிறது."},
  notice:{en:"Arrested fishermen are private persons, so 1value does not name them. An arrest records the Sri Lankan Navy's accusation, not a finding by any court. Figures for fishermen and boats held differ between sources; each is given with its date and source.",ta:"கைது செய்யப்பட்ட மீனவர்கள் தனிநபர்கள் என்பதால் 1value அவர்களின் பெயர்களை வெளியிடுவதில்லை. கைது என்பது இலங்கைக் கடற்படையின் குற்றச்சாட்டு மட்டுமே; எந்த நீதிமன்றத்தின் முடிவும் அல்ல. பிடியில் உள்ள மீனவர்கள், படகுகள் எண்ணிக்கை ஆதாரத்துக்கு ஆதாரம் மாறுபடுகிறது; ஒவ்வொன்றும் அதன் தேதி, ஆதாரத்துடன் தரப்பட்டுள்ளது."},
  nextStepText:{en:"The 24 fishermen arrested on 3 December and the 15 arrested on the night of 7 December are to be produced before courts in northern Sri Lanka; remand and release dates have not yet been reported. No updated official count of fishermen and boats held has been published since the Union government's figure for 31 July 2026.",ta:"டிசம்பர் 3 அன்று கைதான 24 மீனவர்களும், டிசம்பர் 7 இரவு கைதான 15 மீனவர்களும் வட இலங்கை நீதிமன்றங்களில் ஆஜர்படுத்தப்பட உள்ளனர்; காவல் நீட்டிப்பு, விடுதலை தேதிகள் இன்னும் வெளியாகவில்லை. 31 ஜூலை 2026 நிலவரத்துக்குப் பிறகு, பிடியில் உள்ள மீனவர்கள், படகுகள் குறித்த புதிய அதிகாரப்பூர்வ எண்ணிக்கை வெளியிடப்படவில்லை."},
  updates:[
   {n:1,date:"2026-08-08",type:"document",person:"j4_jaishankar",role:{en:"Union Minister of External Affairs, BJP",ta:"மத்திய வெளியுறவு அமைச்சர், பாஜக"},
    text:{en:"In a statement in Parliament reported on 8 August, the External Affairs Minister says 27 Tamil Nadu fishermen and 249 fishing boats were in Sri Lankan custody as of 31 July 2026. The figures given show 526 Tamil Nadu fishermen and 72 boats apprehended in 2024, 317 fishermen and 43 boats in 2025, and 119 fishermen and 17 boats in 2026 up to July. The government says it treats the issue on humanitarian and livelihood grounds and has spent over ₹1.84 crore on legal aid and repatriation in the last three financial years.",
     ta:"ஆகஸ்ட் 8 அன்று வெளியான செய்தியின்படி, 31 ஜூலை 2026 நிலவரப்படி 27 தமிழக மீனவர்களும் 249 மீன்பிடிப் படகுகளும் இலங்கையின் பிடியில் உள்ளதாக வெளியுறவு அமைச்சர் நாடாளுமன்றத்தில் தெரிவிக்கிறார். 2024இல் 526 மீனவர்களும் 72 படகுகளும், 2025இல் 317 மீனவர்களும் 43 படகுகளும், 2026 ஜூலை வரை 119 மீனவர்களும் 17 படகுகளும் பிடிக்கப்பட்டதாக அவர் அளித்த எண்ணிக்கைகள் காட்டுகின்றன. இதை மனிதாபிமான, வாழ்வாதார அடிப்படையில் அணுகுவதாகவும், கடந்த மூன்று நிதியாண்டுகளில் சட்ட உதவி, தாயகம் திரும்புதலுக்காக ₹1.84 கோடிக்கு மேல் செலவிட்டதாகவும் அரசு கூறுகிறது."},
    sources:[J5_FS.adaderana]},
   {n:2,date:"2026-08-13",type:"reaction",person:"vijay",mentions:["j4_jaishankar"],role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"After nine fishermen from Ramanathapuram district are detained and their boat seized, the Chief Minister writes to the External Affairs Minister seeking urgent diplomatic steps for their release. PTI reports that 49 Indian fishermen were then in Sri Lankan custody and that this was the second such arrest that month.",
     ta:"ராமநாதபுரம் மாவட்டத்தைச் சேர்ந்த ஒன்பது மீனவர்கள் பிடிக்கப்பட்டு, அவர்களின் படகு பறிமுதல் செய்யப்பட்ட பிறகு, அவர்களை விடுவிக்க உடனடி ராஜதந்திர நடவடிக்கை கோரி முதல்வர் வெளியுறவு அமைச்சருக்குக் கடிதம் எழுதுகிறார். அப்போது 49 இந்திய மீனவர்கள் இலங்கையின் பிடியில் இருந்ததாகவும், அந்த மாதத்தில் இது இரண்டாவது கைது என்றும் பிடிஐ தெரிவிக்கிறது."},
    sources:[J5_FS.printAug]},
   {n:3,date:"2026-10-05",type:"reaction",person:"vijay",mentions:["j4_jaishankar"],role:{en:"Chief Minister, TVK",ta:"முதலமைச்சர், தவெக"},
    text:{en:"Two days after nine Rameswaram fishermen are arrested near Delft Island (Neduntheevu) on 3 October and their mechanised boat seized, the Chief Minister writes again to the External Affairs Minister. He seeks the release of 20 Tamil Nadu fishermen and 270 fishing boats held in Sri Lanka, says the arrests cause anxiety among fishermen, and asks the Centre to restructure the India–Sri Lanka Joint Working Group on fisheries. The figures of 20 fishermen and 270 boats are the state government's.",
     ta:"அக்டோபர் 3 அன்று நெடுந்தீவு அருகே ராமேஸ்வரம் மீனவர்கள் ஒன்பது பேர் கைது செய்யப்பட்டு அவர்களின் விசைப்படகு பறிமுதல் செய்யப்பட்ட இரண்டு நாட்களுக்குப் பிறகு, முதல்வர் மீண்டும் வெளியுறவு அமைச்சருக்குக் கடிதம் எழுதுகிறார். இலங்கையில் பிடிக்கப்பட்டுள்ள 20 தமிழக மீனவர்களையும் 270 படகுகளையும் விடுவிக்கக் கோருகிறார்; கைதுகள் மீனவர்களிடையே அச்சத்தை ஏற்படுத்துவதாகக் கூறி, மீன்வளம் குறித்த இந்திய–இலங்கை கூட்டுப் பணிக்குழுவை மாற்றியமைக்குமாறு மத்திய அரசைக் கேட்கிறார். 20 மீனவர்கள், 270 படகுகள் என்பது மாநில அரசின் எண்ணிக்கை."},
    sources:[J5_FS.dtOct,J5_FS.pioneerOct]},
   {n:4,date:"2026-10-30",type:"court",
    text:{en:"A Sri Lankan court reportedly releases eight of the nine Rameswaram fishermen arrested on 3 October. They are handed to Indian High Commission officials and flown from Colombo to Chennai, reaching on 5 November. The ninth, the boat's operator, is reportedly sentenced to three months as a repeat offender and remains in jail in Jaffna. These details come from a fisheries news site that cites several Indian outlets.",
     ta:"அக்டோபர் 3 அன்று கைதான ஒன்பது ராமேஸ்வரம் மீனவர்களில் எட்டு பேரை இலங்கை நீதிமன்றம் விடுவித்ததாகக் கூறப்படுகிறது. அவர்கள் இந்தியத் தூதரக அதிகாரிகளிடம் ஒப்படைக்கப்பட்டு, கொழும்பிலிருந்து விமானம் மூலம் நவம்பர் 5 அன்று சென்னை வந்தடைகின்றனர். ஒன்பதாவது நபரான படகோட்டி, மீண்டும் அதே குற்றம் சாட்டப்பட்டவர் என்பதால் மூன்று மாதச் சிறைத் தண்டனை பெற்று யாழ்ப்பாணச் சிறையில் இருப்பதாகக் கூறப்படுகிறது. இந்த விவரங்கள் பல இந்திய ஊடகங்களை மேற்கோள் காட்டும் மீன்வளச் செய்தித் தளத்திலிருந்து பெறப்பட்டவை."},
    sources:[J5_FS.fiNov]},
   {n:5,date:"2026-11-01",type:"event",
    text:{en:"Seven fishermen from Rameswaram and Thangachimadam in Ramanathapuram district are detained at about 1 am between Katchatheevu and North Mannar, and their boat is taken to a Sri Lankan naval port. They were among those who set out on 398 fishing tokens issued the previous day. They are reportedly remanded until 13 November and held in Vavuniya prison. A fishermen's association says it will call a meeting of all associations.",
     ta:"ராமநாதபுரம் மாவட்டம் ராமேஸ்வரம், தங்கச்சிமடத்தைச் சேர்ந்த ஏழு மீனவர்கள் அதிகாலை சுமார் 1 மணிக்கு கச்சத்தீவுக்கும் வடக்கு மன்னாருக்கும் இடையே பிடிக்கப்படுகின்றனர்; அவர்களின் படகு இலங்கைக் கடற்படைத் துறைமுகத்துக்குக் கொண்டு செல்லப்படுகிறது. முந்தைய நாள் வழங்கப்பட்ட 398 மீன்பிடி அனுமதிச்சீட்டுகளில் புறப்பட்டவர்களில் அவர்களும் அடங்குவர். அவர்கள் நவம்பர் 13 வரை நீதிமன்றக் காவலில் வைக்கப்பட்டு வவுனியா சிறையில் அடைக்கப்பட்டதாகக் கூறப்படுகிறது. அனைத்து மீனவர் சங்கங்களின் கூட்டத்தைக் கூட்டப்போவதாக ஒரு மீனவர் சங்கம் கூறுகிறது."},
    sources:[J5_FS.ianNov,J5_FS.fiNov]},
   {n:6,date:"2026-12-03",type:"event",
    text:{en:"The Sri Lankan Navy detains 24 fishermen in two separate incidents in the early hours, according to Fisheries Department officials. Seventeen, 15 from Karaikal and two from Nagapattinam, are held on one mechanised boat near Delft Island and taken to Kankesanthurai harbour, accused of crossing the maritime boundary. Seven others from Mayiladuthurai district are intercepted at sea and their vessels and catch seized. Fishermen's associations ask the Union and state governments to act.",
     ta:"மீன்வளத் துறை அதிகாரிகளின் தகவல்படி, அதிகாலையில் இரண்டு தனித்தனிச் சம்பவங்களில் 24 மீனவர்களை இலங்கைக் கடற்படை பிடிக்கிறது. காரைக்காலைச் சேர்ந்த 15 பேரும் நாகப்பட்டினத்தைச் சேர்ந்த இருவரும் என 17 பேர், கடல் எல்லையைத் தாண்டியதாகக் குற்றம் சாட்டப்பட்டு, ஒரு விசைப்படகுடன் நெடுந்தீவு அருகே பிடிக்கப்பட்டு காங்கேசன்துறை துறைமுகத்துக்குக் கொண்டு செல்லப்படுகின்றனர். மயிலாடுதுறை மாவட்டத்தைச் சேர்ந்த மற்ற ஏழு பேர் நடுக்கடலில் தடுத்து நிறுத்தப்பட்டு, அவர்களின் படகுகளும் மீன்களும் பறிமுதல் செய்யப்படுகின்றன. மத்திய, மாநில அரசுகள் நடவடிக்கை எடுக்க வேண்டும் என மீனவர் சங்கங்கள் கோருகின்றன."},
    sources:[J5_FS.ntDec3,J5_FS.ianDec3]},
   {n:7,date:"2026-12-07",type:"event",
    text:{en:"Late at night, a joint Sri Lankan Navy and Coast Guard operation off Delft Island detains 15 more fishermen and one trawler with its gear. The Sri Lankan Navy says the trawler crossed the maritime boundary and was bottom trawling. Nine of the men are from the Karaikal region, five from Mayiladuthurai and one from Nagapattinam. They are handed to the Jaffna Fisheries Inspector for legal proceedings.",
     ta:"நள்ளிரவு நேரத்தில், நெடுந்தீவு அருகே இலங்கைக் கடற்படையும் கடலோரக் காவல் படையும் இணைந்து நடத்திய நடவடிக்கையில் மேலும் 15 மீனவர்களும், வலைகளுடன் ஒரு இழுவைப் படகும் பிடிக்கப்படுகின்றனர். அந்தப் படகு கடல் எல்லையைத் தாண்டி அடிமட்ட இழுவை மீன்பிடிப்பில் ஈடுபட்டதாக இலங்கைக் கடற்படை கூறுகிறது. இவர்களில் ஒன்பது பேர் காரைக்கால் பகுதியையும், ஐந்து பேர் மயிலாடுதுறையையும், ஒருவர் நாகப்பட்டினத்தையும் சேர்ந்தவர்கள். சட்ட நடவடிக்கைக்காக அவர்கள் யாழ்ப்பாண மீன்வள ஆய்வாளரிடம் ஒப்படைக்கப்படுகின்றனர்."},
    sources:[J5_FS.bsDec7]}
  ],
  questions:[
   {status:"open",q:{en:"How many Tamil Nadu and Puducherry fishermen, and how many boats, are held in Sri Lanka today?",ta:"இன்று இலங்கையில் எத்தனை தமிழக, புதுச்சேரி மீனவர்களும் எத்தனை படகுகளும் பிடியில் உள்ளன?"},note:{en:"The last official figure found is the Union government's: 27 fishermen and 249 boats as of 31 July 2026.",ta:"கிடைத்த கடைசி அதிகாரப்பூர்வ எண்ணிக்கை மத்திய அரசினுடையது: 31 ஜூலை 2026 நிலவரப்படி 27 மீனவர்கள், 249 படகுகள்."}},
   {status:"open",q:{en:"When will the fishermen arrested on 3 and 7 December be released, and will their boats be returned?",ta:"டிசம்பர் 3, 7 அன்று கைதான மீனவர்கள் எப்போது விடுவிக்கப்படுவார்கள்? அவர்களின் படகுகள் திருப்பித் தரப்படுமா?"}},
   {status:"open",q:{en:"Were the seven fishermen remanded until 13 November released?",ta:"நவம்பர் 13 வரை காவலில் வைக்கப்பட்ட ஏழு மீனவர்கள் விடுவிக்கப்பட்டார்களா?"}},
   {status:"open",q:{en:"Has the Centre replied to the Chief Minister's letters, and will the India–Sri Lanka Joint Working Group on fisheries meet again?",ta:"முதல்வரின் கடிதங்களுக்கு மத்திய அரசு பதிலளித்ததா? மீன்வளம் குறித்த இந்திய–இலங்கை கூட்டுப் பணிக்குழு மீண்டும் கூடுமா?"}}
  ],
  promises:[], documents:[], related:["katchatheevu"]
});


/* ---- batch-k1.js ---- */
/* First researched batch from the Coming Up list.
   Checked through 9 December 2026. Shortlist numbers are editorial references,
   not permanent story IDs. Each page keeps its own UID and canonical slug. */

var COMING_UP_S1 = {
  tvkManifesto:{n:"TVK / official manifesto",u:"https://tvkvijay.com/en/manifesto"},
  tvkLaunch:{n:"TNTrack — Tamil Nadu DIPR Press Release No. 002 (10 May 2026)",u:"https://tntrack.org/activities/a28/"},
  tvkVetri:{n:"TNTrack — Tamil Nadu Legislative Assembly Release No. 14 (24 August 2026)",u:"https://tntrack.org/activities/a851/"},
  tvkLaunchVetri:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Oct/02/cm-vijay-launches-expanded-vettri-payanam-scheme-84-lakh-women-to-benefit-daily"},
  tvkTracker:{n:"TNTrack — 2026 manifesto ledger (third-party classification)",u:"https://tntrack.org/ta/manifesto/"},
  magBudget:{n:"Tamil Nadu Budget 2025–26",u:"https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf"},
  magNov:{n:"Tamil Nadu DIPR Press Release No. 1088 (18 November 2026), reproduced by TNTrack",u:"https://tntrack.org/ta/activities/a1383/"},
  magNews:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu"},
  whitePaper:{n:"White Paper on the Fiscal Management of Tamil Nadu (2026)",u:"https://maha0001.github.io/tn-fiscal-whitepaper-2026/TN_White_Paper_English-2026.pdf"},
  governor:{n:"Tamil Nadu Governor's Address to the 17th Legislative Assembly (18 June 2026)",u:"https://cms.neva.gov.in/NeVA/TN/FileStructures/Notices/33fa1a90-953c-4cd9-8c74-c8c810315571.pdf#page=35"},
  budgetDate:{n:"Tamil Nadu Legislative Assembly — Budget presentation record",u:"https://tnla.neva.gov.in/"},
  prsBudget:{n:"PRS Legislative Research — Tamil Nadu Budget Analysis 2026–27",u:"https://prsindia.org/budgets/states/tamil-nadu-budget-analysis-2026-27"},
  nfprc:{n:"NFPRC Foundation — Tamil Nadu Revised Budget Analysis 2026–27",u:"https://nfprc.org/publications/tamil-nadu-revised-budget-analysis-2026-27.html"},
  hcOrder:{n:"Madras High Court order in Crl.OP(MD) No.11066 of 2026 (10 November 2026)",u:"https://www.livelaw.in/pdf_upload/2026/11/10/shahul-hameed-v-state-of-tn-710759.pdf"},
  hcReport:{n:"LiveLaw — 2,423 corruption cases pending; High Court asks State to examine special courts (10 November 2026)",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-corruption-cases-pending-state-setup-special-courts-558032"},
  nieCourts:{n:"The New Indian Express — High Court asks State to consider special courts (13 November 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/13/consider-setting-up-special-courts-to-try-corruption-cases-across-tn-hc"},
  dvac:{n:"Tamil Nadu Directorate of Vigilance and Anti-Corruption — official press releases",u:"https://www.dvac.tn.gov.in/Press_Release_tm.html"}
};

STORIES.push({
  id:"tvk-election-promises",
  added:"2026-12-09",
  uid:"TN-2026-043",
  slug:"tvk-government-election-promises-implementation-tracker",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"TVK government's election promises: what has been implemented?"},
  summary:{en:"Tamilaga Vettri Kazhagam released its 2026 Assembly election manifesto on 16 April. After taking office in May, the new government began issuing orders and later announced and launched schemes linked to the manifesto. This tracker follows the commitments against government orders, budget allocations and evidence of delivery. A promise is not counted as fulfilled merely because it has been announced, renamed or given a budget line."},
  notice:{en:"The party manifesto is the primary record of what was promised. Third-party websites divide the manifesto into different numbers of individual commitments; those counts are editorial classifications, not an official government total. This page records developments that can be tied to dated primary documents. It does not yet claim to have classified every manifesto sentence. Status labels will be assigned promise by promise only when there is evidence of implementation, not just an announcement."},
  nextStepText:{en:"The next step is a complete promise-by-promise ledger linked to the original manifesto, each relevant Government Order, budget provision and delivery evidence. The government should also publish implementation rules, eligibility conditions, expenditure and beneficiary data for major schemes."},
  updates:[
    {n:1,date:"2026-04-16",type:"document",
      text:{en:"TVK released its 2026 Assembly election manifesto. The party's official manifesto is the baseline for this tracker. Media summaries highlight commitments including monthly assistance for homemakers, free LPG cylinders, free electricity, employment support and expanded welfare programmes; the exact wording and conditions must be taken from the manifesto itself."},
      sources:[COMING_UP_S1.tvkManifesto]},
    {n:2,date:"2026-05-10",type:"document",
      text:{en:"After taking office, Chief Minister C. Joseph Vijay signed three Government Order files that the government described as implementing manifesto commitments. The press release listed free electricity support for eligible domestic consumers, a statewide Singa Penn special task force for women's safety and 65 Anti-Narcotic Task Force police stations. The announcement establishes that orders were signed; implementation, staffing, coverage and outcomes require separate evidence."},
      sources:[COMING_UP_S1.tvkLaunch]},
    {n:3,date:"2026-08-24",type:"document",
      text:{en:"The Chief Minister announced the Vettri Payanam expansion in the Legislative Assembly under Rule 110, extending free travel for women and transgender passengers to additional categories of government buses from 2 October. The government estimated an annual cost of about ₹6,000 crore. At this stage it was an announced future expansion, not yet an operating scheme."},
      sources:[COMING_UP_S1.tvkVetri]},
    {n:4,date:"2026-10-02",type:"event",
      text:{en:"The expanded Vettri Payanam scheme was launched. The New Indian Express reported that the expansion covered Express, Limited Stop, Deluxe, Mofussil Ordinary and Ghat Ordinary services, with about 12,692 buses included and an expected daily reach of around 84.32 lakh women. These are launch-period government estimates, not an independently audited count of unique beneficiaries."},
      sources:[COMING_UP_S1.tvkLaunchVetri,COMING_UP_S1.tvkVetri]},
    {n:5,date:"2026-12-09",type:"document",
      text:{en:"A third-party public ledger, TNTrack, lists and classifies manifesto commitments by reported status. Its count and labels are useful leads for further checking, but they are not an official government audit. 1value will not adopt a completion percentage from a third-party tracker without checking the underlying Government Orders and delivery records."},
      sources:[COMING_UP_S1.tvkTracker]}
  ],
  questions:[
    {status:"open",q:{en:"What is the complete, exact list of manifesto commitments, and how should compound promises be counted without inflating or understating the total?"}},
    {status:"open",q:{en:"For each commitment, has a Government Order been issued, have rules and eligibility criteria been published, and has delivery actually begun?"}},
    {status:"open",q:{en:"Which promises have measurable outcomes, such as beneficiaries served, jobs created, payments made or services delivered, rather than only a budget allocation?"}},
    {status:"open",q:{en:"Has the government formally withdrawn, reduced or materially changed any manifesto commitment? If so, where is that decision recorded?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"magalir-urimai-thogai",
  added:"2026-12-09",
  uid:"TN-2026-044",
  slug:"magalir-urimai-thogai-monthly-payment-beneficiaries",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"Magalir Urimai Thogai: monthly payments, eligibility and coverage"},
  summary:{en:"Tamil Nadu's Magalir Urimai Thogai scheme provides eligible women with ₹1,000 a month. The scheme began in September 2023 and continued under the government that took office in May 2026. The latest official clarification located for this tracker says the November 2026 instalment was credited to 1,29,97,568 beneficiaries. This is a separate existing scheme; it should not be confused with TVK's manifesto promise of ₹2,500 a month for homemakers."},
  notice:{en:"The number of payments or beneficiary bank accounts is not necessarily the number of unique women who have received the scheme over its lifetime. Government statements describe current enrolled beneficiaries and routine eligibility verification. The official clarification disputes reports of mass removal among Phase 2 beneficiaries; this page records that as the department's position, not as an independently audited finding."},
  nextStepText:{en:"The next evidence needed is a month-by-month official beneficiary series, district-wise additions and removals, reasons for ineligibility, rejected-application appeals, payment failures and audited expenditure. The ₹1,000 scheme must be tracked separately from the manifesto's proposed ₹2,500 scheme."},
  updates:[
    {n:1,date:"2023-09-15",type:"event",
      text:{en:"Tamil Nadu launched Magalir Urimai Thogai, providing eligible women with monthly assistance of ₹1,000. The programme was introduced by the previous state government and became a major recurring welfare transfer."},
      sources:[COMING_UP_S1.magBudget]},
    {n:2,date:"2025-03-14",type:"document",
      text:{en:"The Tamil Nadu Budget for 2025–26 recorded the scheme's ₹1,000 monthly benefit and an allocation of ₹13,807 crore, with the government reporting approximately 1.15 crore beneficiaries. A budget allocation is not the same as audited final expenditure."},
      sources:[COMING_UP_S1.magBudget]},
    {n:3,date:"2026-11-14",type:"document",
      text:{en:"The Social Security Scheme Directorate said the November 2026 instalment of ₹1,000 was credited on 14 November to 1,29,97,568 beneficiaries. The date was one day earlier than the usual 15th-of-the-month schedule."},
      sources:[COMING_UP_S1.magNov]},
    {n:4,date:"2026-11-18",type:"reaction",
      text:{en:"In Press Release No. 1088, the Directorate rejected reports that about half of the 17 lakh Phase 2 beneficiaries had been removed. It said no mass removal drive had taken place and that routine monthly cross-checks apply to all beneficiaries, including those who have died, become ineligible or opted out. This is the department's official account; beneficiary-level data and an independent audit were not included in the release."},
      sources:[COMING_UP_S1.magNov]}
  ],
  questions:[
    {status:"open",q:{en:"How many women received the ₹1,000 payment in each month since the scheme began, and how many were added, removed or reinstated?"}},
    {status:"open",q:{en:"What are the district-wise reasons for rejected applications and removals, and what appeal or grievance process is available?"}},
    {status:"open",q:{en:"How much was actually spent each year, compared with the budget allocation, and were all eligible payments made on time?"}},
    {status:"open",q:{en:"How will the existing ₹1,000 scheme relate to the separate manifesto commitment of ₹2,500 per month for homemakers? Has the latter been formally approved and funded?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tamil-nadu-state-debt",
  added:"2026-12-09",
  uid:"TN-2026-045",
  slug:"tamil-nadu-debt-white-paper-budget-liabilities",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"Tamil Nadu's debt: what the White Paper and budgets show"},
  summary:{en:"Tamil Nadu's 2026 White Paper on fiscal management said the State's direct outstanding debt had reached about ₹10 lakh crore by 31 March 2026, nearly double the ₹5.13 lakh crore recorded on 1 April 2021. It also highlighted interest payments and the revenue deficit. A broader figure of about ₹13.18 lakh crore includes guarantees and public-sector undertaking liabilities; it is not the same measure as direct government debt. The TVK government's first revised budget was presented on 5 August 2026."},
  notice:{en:"Debt figures must be compared using the same definition and date. Direct outstanding debt, total outstanding liabilities, contingent guarantees and debt held by state public-sector undertakings are different measures. The ₹13.18 lakh crore figure in the White Paper is a broader fiscal-exposure measure and must not be presented as directly comparable with the ₹10 lakh crore direct-debt figure."},
  nextStepText:{en:"The next step is to reconcile the White Paper's figures with the audited Finance Accounts and the 2026–27 Revised Budget, then follow actual borrowing, interest payments, guarantees invoked, PSU liabilities and year-end outcomes. Budget estimates should be replaced with audited actuals when they become available."},
  updates:[
    {n:1,date:"2026-06-16",type:"document",
      text:{en:"The State government released a White Paper on fiscal management. It said direct outstanding debt had risen from ₹5.13 lakh crore on 1 April 2021 to about ₹10 lakh crore by 31 March 2026, with a debt-to-GSDP ratio of 28.3% for 2025–26 (pre-actual estimate). It reported interest payments of ₹67,050 crore and a revenue deficit of ₹78,324 crore, or 2.2% of GSDP. The White Paper also discussed a broader fiscal exposure figure that includes guarantees and public-sector undertaking debt."},
      sources:[COMING_UP_S1.whitePaper,COMING_UP_S1.governor]},
    {n:2,date:"2026-08-05",type:"document",
      text:{en:"Finance Minister N. Marie Wilson presented the TVK government's first Revised Budget for 2026–27. PRS Legislative Research's analysis of the budget records a projected revenue deficit of ₹55,775 crore (1.4% of GSDP) for 2026–27 and a fiscal deficit target of 3% of GSDP. These are budget estimates, not final audited results."},
      sources:[COMING_UP_S1.budgetDate,COMING_UP_S1.prsBudget]},
    {n:3,date:"2026-12-09",type:"document",
      text:{en:"A later analysis of the revised budget reports outstanding debt of about ₹10.99 lakh crore, or 27% of projected GSDP, for 2026–27. This is a budget-year estimate and uses a different date and accounting basis from the White Paper's 31 March 2026 figure. It should not be read as proof that the debt stock has already reached that amount."},
      sources:[COMING_UP_S1.nfprc]}
  ],
  questions:[
    {status:"open",q:{en:"What do the latest audited Finance Accounts show for direct debt, total liabilities, guarantees and public-sector undertaking debt, each reported separately?"}},
    {status:"open",q:{en:"How much of the ₹13.18 lakh crore broader exposure consists of guarantees, PSU borrowings and other contingent liabilities, and what portion is likely to fall on the State?"}},
    {status:"open",q:{en:"Did the 2026–27 budget estimates for revenue deficit, fiscal deficit and borrowing remain on track during the year?"}},
    {status:"open",q:{en:"What share of revenue receipts is now committed to interest payments, salaries and pensions, and how much remains for capital investment?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tamil-nadu-corruption-cases-special-courts",
  added:"2026-12-09",
  uid:"TN-2026-046",
  slug:"tamil-nadu-pending-corruption-cases-special-courts",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"madurai",
  title:{en:"Tamil Nadu's pending corruption cases: are special courts enough?"},
  summary:{en:"The Madras High Court has drawn attention to the backlog of Prevention of Corruption Act cases in Tamil Nadu. A court record cited 2,423 pending cases statewide as of 30 June 2026. Eight exclusive Special Courts were functioning, while cases in the remaining districts were being handled by other designated courts. In November, the Madurai Bench asked the State, in consultation with the High Court, to examine whether additional exclusive Special Courts were needed based on district-wise pendency and workload."},
  notice:{en:"The 2,423 figure is a court-reported pendency snapshot dated 30 June 2026, not a live count. The existence of eight Special Courts does not mean every district has an exclusive court. A direction to examine the need for more courts is not an order that 30 new courts have already been established. Accused persons are not guilty unless convicted."},
  nextStepText:{en:"Track the State's response to the 10 November 2026 order, any consultation with the High Court, district-wise pendency, new court notifications, staffing and prosecution capacity, and disposal times. The DVAC's case and conviction releases should be kept separate from the court's total pending-case count."},
  updates:[
    {n:1,date:"2026-02-18",type:"document",
      text:{en:"The State government issued G.O.Ms.No.87 upgrading the eight existing exclusive Special Courts for Prevention of Corruption Act cases to the cadre of District Judge. This upgraded the cadre of those courts; it did not create exclusive Special Courts in every district."},
      sources:[COMING_UP_S1.hcOrder]},
    {n:2,date:"2026-06-30",type:"document",
      text:{en:"A report submitted by the Madras High Court Registrar General recorded 2,423 Prevention of Corruption Act cases pending across Tamil Nadu as of 30 June 2026. It also recorded 61 pending cases in Puducherry. The report said eight Special Courts were functioning in Tamil Nadu and that cases in the remaining 30 districts were being tried by Principal District and Sessions Judges."},
      sources:[COMING_UP_S1.hcOrder]},
    {n:3,date:"2026-11-10",type:"court",
      text:{en:"In Crl.OP(MD) No.11066 of 2026, the Madurai Bench asked the State to examine, in consultation with the High Court, whether exclusive Special Courts should be established in districts where they were not functioning. The Court said district-wise pendency and workload should guide the decision and also addressed the need for adequate prosecuting personnel. This was a direction to examine and take appropriate steps where warranted, not confirmation that new courts had already been set up."},
      sources:[COMING_UP_S1.hcOrder,COMING_UP_S1.hcReport]},
    {n:4,date:"2026-11-13",type:"reaction",
      text:{en:"The New Indian Express reported the High Court's request that the State consider setting up exclusive Special Courts in the remaining districts. The report reiterated that eight districts had such courts and that the Statewide pendency was nearly 2,423 cases, based on the court's earlier snapshot."},
      sources:[COMING_UP_S1.nieCourts]}
  ],
  questions:[
    {status:"open",q:{en:"Has the State filed a response explaining whether it will establish additional exclusive Special Courts, and what district-wise criteria will it use?"}},
    {status:"open",q:{en:"What is the current district-wise pendency, broken down by investigation, charge-sheet filing, trial and appeal stage?"}},
    {status:"open",q:{en:"Are the eight existing Special Courts adequately staffed with judges, prosecutors and support staff?"}},
    {status:"open",q:{en:"How many Prevention of Corruption Act cases were disposed of during 2026, and how many resulted in conviction, acquittal or discharge?"}}
  ],
  promises:[],documents:[],related:[]
});


/* ---- batch-k10.js ---- */
/* Tenth researched batch from Coming Up: shortlist items 83–85 and 87.
   Checked through 9 December 2026. Nimisha Priya's execution postponement is not a pardon;
   the UBT MPs' merger recognition remains under challenge; Sterling Biotech's settlement
   is separated from the distinct SEBI complaint and recovery figures; and Sri Lanka's
   domestic steps are compared with the UN's independent assessment. */
var COMING_UP_S10 = {
  nimishaSC:{n:"LiveLaw — Supreme Court adjourns plea concerning Nimisha Priya sine die (24 March 2026)",u:"https://www.livelaw.in/amp/top-stories/supreme-court-adjourns-plea-against-nimisha-priyas-execution-sine-die-527642"},
  nimishaOct:{n:"Onmanorama — Centre tells Supreme Court execution is stayed and a new mediator is involved (16 October 2025)",u:"https://www.onmanorama.com/news/kerala/2025/10/16/nimisha-priya-yemen-new-mediator.html"},
  nimishaMEA:{n:"DD News — MEA says execution was deferred and India remains engaged (1 August 2025)",u:"https://ddnews.gov.in/en/india-extending-all-possible-assistance-in-touch-with-friendly-govts-mea-on-nimisha-priya-case/"},
  shivMerger:{n:"The Telegraph / PTI — Speaker recognises merger of six UBT MPs with Shinde faction (4 December 2026)",u:"https://www.telegraphindia.com/india/supreme-court-defers-plea-against-merger-of-six-shiv-sena-ubt-mps-with-shinde-faction-to-december-15/cid/2192744"},
  shivSC:{n:"LiveLaw — Supreme Court adjourns challenge to merger of six UBT MPs to 15 December (4 December 2026)",u:"https://www.livelaw.in/top-stories/supreme-court-adjourns-plea-challenging-merger-of-6-ubt-mps-with-shinde-sena-to-december-15-561206"},
  shivOct:{n:"LiveLaw — Supreme Court lists merger challenge for final disposal in December (27 October 2026)",u:"https://www.livelaw.in/amp/top-stories/ls-speaker-doesnt-appear-in-ubt-plea-against-shivsena-mps-merger-supreme-court-lists-matter-for-final-disposal-556130"},
  sterlingSC:{n:"Supreme Court of India — W.P.(Crl.) Nos. 37/2020 and 48/2020, settlement and quashing directions (19 November 2025)",u:"https://www.scobserver.in/cases/sterling-biotech-sandesara-brothers-settlement/"},
  sterlingDelhi:{n:"Hindustan Times — Delhi court closes covered cases after Supreme Court settlement compliance (24 December 2025)",u:"https://www.hindustantimes.com/india-news/delhi-court-quashes-all-cases-against-sandesera-brothers-101766518470546.html"},
  sterlingPMLA:{n:"ANI / WebIndia123 — PMLA court orders consequential release of assets and withdrawal of coercive measures (30 January 2026)",u:"https://news.webindia123.com/news/articles/india/20260130/4410723.html"},
  sterlingSCMar:{n:"The Economic Times — Supreme Court orders proportional release of ₹5,100 crore to lender banks (25 March 2026)",u:"https://economictimes.indiatimes.com/markets/stocks/news/sterling-biotech-sc-orders-release-of-rs-5100-crore-to-banks/articleshow/129789236.cms"},
  sterlingSCObserver:{n:"Supreme Court Observer — Supreme Court compounds final SEBI complaint after ₹45.7 lakh payment (29 April 2026)",u:"https://www.scobserver.in/journal/who-can-pay-for-a-clean-chit/"},
  sterlingED:{n:"Enforcement Directorate — Annual Report 2025–26, Sterling Biotech / Sandesara Group",u:"https://www.enforcementdirectorate.gov.in/media/annual-report/acc55bfe-2f96-4947-9dc5-0784ad140d0c_annual%20report%202025%2026.pdf"},
  sriUNRes:{n:"UN Digital Library — Human Rights Council Resolution 60/1 on Sri Lanka (6 October 2025)",u:"https://digitallibrary.un.org/record/4090542"},
  sriUNReport:{n:"OHCHR — A/HRC/63/18, update on human rights and accountability in Sri Lanka (3 September 2026)",u:"https://www.ohchr.org/en/documents/country-reports/ahrc6318-sri-lanka-un-human-rights-report-urges-robust-accountability-and"},
  sriUNSpeech:{n:"OHCHR — Deputy High Commissioner statement to the 63rd Human Rights Council session (8 September 2026)",u:"https://www.ohchr.org/en/statements-and-speeches/2026/09/sri-lanka-needs-greater-momentum-change-says-deputy-high"},
  sriGov:{n:"Sri Lanka Ministry of Foreign Affairs — Government response on reconciliation and accountability at the 63rd Human Rights Council (8 September 2026)",u:"https://www.mfa.gov.lk/en/news/sri-lanka-highlights-progressive-reforms-and-constructive-engagement-responding-office-high"}
};

STORIES.push({
  id:"nimisha-priya-yemen-death-sentence-negotiations", added:"2026-12-09", uid:"TN-2026-079",
  slug:"nimisha-priya-yemen-death-sentence-execution-stay-blood-money-talks", scope:"national", place:{en:"Sana'a, Yemen",ta:"சனா, யேமன்"}, status:"court",
  title:{en:"Nimisha Priya in Yemen: execution postponed, negotiations continue without a pardon"},
  summary:{en:"Kerala nurse Nimisha Priya was convicted in Yemen in connection with the death of her Yemeni business partner and sentenced to death. Yemen's Supreme Judicial Council rejected her final appeal in 2023. An execution that had been expected in July 2025 was postponed by Yemeni authorities, with no new date announced. In October 2025, the Union government told the Supreme Court that the execution remained stayed and a new mediator had become involved. On 24 March 2026, the Supreme Court adjourned the petition seeking India's diplomatic intervention sine die, recording that negotiations were under way and allowing the parties to seek early listing if circumstances changed. As of 9 December 2026, no public source checked confirms a pardon, commutation or release."},
  notice:{en:"The execution postponement is not a pardon or a commutation of the death sentence. Under the process discussed by the parties, clemency may depend on the victim's family granting forgiveness, potentially in return for blood money. The Union government has described the matter as sensitive and has said the family-to-family decision is distinct from India's diplomatic assistance. Public reports about negotiation progress are not a substitute for an official Yemeni order."},
  nextStepText:{en:"Watch for an official Yemeni order changing the sentence, a confirmed agreement with the victim's family, or a fresh Supreme Court listing if negotiations stall. Seek confirmation from the Ministry of External Affairs and the family before reporting any new execution date or claimed pardon."},
  updates:[
    {n:1,date:"2018-01-01",type:"court",text:{en:"A Yemeni court convicted Nimisha Priya in connection with the death of her business partner. The case proceeded under Yemeni criminal law and later resulted in a death sentence."},sources:[COMING_UP_S10.nimishaMEA]},
    {n:2,date:"2023-11-01",type:"court",text:{en:"Yemen's Supreme Judicial Council rejected Priya's final appeal against the death sentence, according to the Ministry of External Affairs' subsequent public statements. The sentence remained in force."},sources:[COMING_UP_S10.nimishaMEA]},
    {n:3,date:"2025-07-15",type:"document",text:{en:"Yemeni authorities postponed the execution that had been scheduled for July 16. No fresh date was announced. The postponement created time for further efforts to seek forgiveness from the victim's family."},sources:[COMING_UP_S10.nimishaMEA]},
    {n:4,date:"2025-10-16",type:"court",text:{en:"The Union government informed the Supreme Court that the execution remained stayed and that a new mediator had entered the negotiations. The Court adjourned the petition to January 2026, leaving the parties free to seek an earlier hearing if circumstances required."},sources:[COMING_UP_S10.nimishaOct]},
    {n:5,date:"2026-03-24",type:"court",text:{en:"The Supreme Court adjourned the petition sine die after being informed that negotiations were under way. The Court allowed the parties to seek relisting if circumstances changed. This did not alter the Yemeni sentence or establish that a blood-money agreement had been reached."},sources:[COMING_UP_S10.nimishaSC]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"No later official Yemeni decision, confirmed pardon, commutation or release was located in the public sources checked. The last confirmed Indian court development remains the Supreme Court's 24 March 2026 order adjourning the petition sine die."},sources:[COMING_UP_S10.nimishaSC,COMING_UP_S10.nimishaMEA]}
  ],
  questions:[
    {status:"open",q:{en:"Has the family of Talal Abdo Mahdi agreed to pardon Priya, with or without a blood-money settlement?"}},
    {status:"open",q:{en:"Has Yemen issued any fresh order on the death sentence or set a new execution date?"}},
    {status:"open",q:{en:"Who is the current mediator, and has a formal negotiation proposal been accepted by both families?"}},
    {status:"open",q:{en:"Has the Supreme Court petition been relisted after the 24 March 2026 sine-die adjournment?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"shiv-sena-ubt-six-mps-merger-supreme-court", added:"2026-12-09", uid:"TN-2026-080",
  slug:"shiv-sena-ubt-six-mps-merger-shinde-faction-speaker-supreme-court", scope:"national", place:{en:"New Delhi and Maharashtra, India",ta:"புதுடெல்லி மற்றும் மகாராஷ்டிரா"}, status:"court", court:"sc",
  title:{en:"Shiv Sena (UBT) MPs merger: Supreme Court to hear challenge to Speaker's recognition"},
  summary:{en:"Six Lok Sabha MPs elected on Shiv Sena (UBT) tickets joined the Eknath Shinde-led Shiv Sena in July 2026. Lok Sabha Speaker Om Birla recognised their merger with the Shinde faction, changing the parliamentary strength of the two rival groups. UBT MP Arvind Ganpat Sawant challenged the Speaker's decision in the Supreme Court. The Court issued notice in July and sought the Speaker's response. On 4 December 2026, the matter was adjourned to 15 December after the Solicitor General appeared for the Speaker and the petitioner's counsel disputed whether a substantive reply had been filed. No final Supreme Court ruling has been delivered."},
  notice:{en:"The Speaker's recognition is an administrative/parliamentary decision under challenge; the Supreme Court has not yet upheld or set it aside. The merger of six MPs does not by itself decide the separate Maharashtra Assembly disqualification proceedings involving MLAs. This tracker concerns the Lok Sabha MPs and the Speaker's decision only."},
  nextStepText:{en:"Follow the 15 December 2026 Supreme Court hearing, verify the Speaker's written response and any interim directions, and record whether the Court decides the merger's validity or sends the matter back to the Speaker. Do not combine this case with the Assembly-level Shiv Sena disqualification litigation."},
  updates:[
    {n:1,date:"2026-07-18",type:"event",text:{en:"Lok Sabha Speaker Om Birla recognised the merger of six Shiv Sena (UBT) MPs with the Eknath Shinde-led Shiv Sena ahead of the Monsoon Session. The move reduced the UBT group in the Lok Sabha from nine MPs to three and increased the Shinde-led group's strength to thirteen."},sources:[COMING_UP_S10.shivMerger]},
    {n:2,date:"2026-07-22",type:"court",text:{en:"UBT MP Arvind Ganpat Sawant challenged the Speaker's recognition before the Supreme Court. The petition questioned whether the Speaker could recognise the merger of the six MPs with the Shinde faction."},sources:[COMING_UP_S10.shivSC]},
    {n:3,date:"2026-10-27",type:"court",text:{en:"The Supreme Court fixed the petition for final disposal on 8 December after noting that the Speaker had not entered appearance despite notice being served in July. The Court did not grant interim relief and sought to move the case to a final hearing."},sources:[COMING_UP_S10.shivOct]},
    {n:4,date:"2026-12-04",type:"court",text:{en:"The Supreme Court adjourned the challenge to 15 December 2026. The Solicitor General appeared for the Speaker and said a response had been filed; the petitioner's counsel disputed that it was on record and sought a final hearing. The Court did not decide the merits at this sitting."},sources:[COMING_UP_S10.shivSC,COMING_UP_S10.shivMerger]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Speaker's written response been placed on the Supreme Court record before the 15 December hearing?"}},
    {status:"open",q:{en:"Will the Supreme Court decide the legality of the merger recognition or remit the issue to the Speaker for a reasoned decision?"}},
    {status:"open",q:{en:"What constitutional and Tenth Schedule principles govern a merger of elected MPs after the election, rather than a merger of the original political party?"}},
    {status:"open",q:{en:"Does the decision affect only Lok Sabha party recognition, or will it have any separate consequence for party symbols and organisational control?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sterling-biotech-sandesara-settlement-and-regulatory-closure", added:"2026-12-09", uid:"TN-2026-081",
  slug:"sterling-biotech-sandesara-5100-crore-settlement-sebi-proceedings", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"court", court:"sc",
  title:{en:"Sterling Biotech settlement: ₹5,100 crore payment, case closures and the questions over deterrence"},
  summary:{en:"Sterling Biotech and its promoters, the Sandesara brothers, faced investigations and prosecutions over alleged bank-loan fraud and related market offences. In November 2025, the Supreme Court accepted a proposal under which the promoters would deposit ₹5,100 crore as a full and final settlement with lender banks and investigating agencies, subject to compliance. The Court subsequently quashed the proceedings covered by its order after the payment was made. Delhi courts closed the covered CBI and ED matters, and the Enforcement Directorate's 2025–26 annual report recorded total recovery of ₹9,799.63 crore from direct repayments, asset liquidation and the settlement. The last SEBI criminal complaint was separately compounded by the Supreme Court in April 2026 after a ₹45.7 lakh payment. The case raises a wider question about the use of negotiated settlements to end long-running criminal and regulatory proceedings."},
  notice:{en:"The ₹5,100 crore settlement was a court-approved resolution of proceedings covered by the Supreme Court's orders; it is not a criminal conviction. Recovery figures of ₹9,799.63 crore combine multiple sources and should not be equated with the ₹5,100 crore final deposit alone. The Supreme Court's April 2026 compounding of the last SEBI complaint was a separate legal step. Criticism of the settlement's deterrent effect is an argument about policy and public interest, not a judicial finding that the settlement was unlawful."},
  nextStepText:{en:"Track the final distribution of recovered funds to lender banks, the implementation of asset-release and travel-restriction directions, and the exact scope of the Supreme Court's quashing and compounding orders. For the deterrence question, compare the total recovery with the original claims, the amount of any penalties, and whether any individuals or entities outside the settlement remain subject to prosecution."},
  updates:[
    {n:1,date:"2017-10-01",type:"event",text:{en:"The CBI and Enforcement Directorate began proceedings relating to alleged fraud involving bank credit facilities obtained by Sterling Biotech and its promoters. The investigations alleged falsified records, diversion of loan funds and related market transactions. These allegations were not findings of guilt."},sources:[COMING_UP_S10.sterlingED]},
    {n:2,date:"2025-11-19",type:"court",text:{en:"The Supreme Court accepted a settlement proposal under which the Sandesara promoters would deposit ₹5,100 crore as full and final payment towards covered lender claims and proceedings. The quashing of proceedings was conditional on deposit and compliance with the Court's directions."},sources:[COMING_UP_S10.sterlingSC]},
    {n:3,date:"2025-12-17",type:"document",text:{en:"The promoters deposited approximately ₹5,111 crore in compliance with the Supreme Court's settlement conditions. The Court's compliance order then gave effect to the quashing of the proceedings covered by its November order."},sources:[COMING_UP_S10.sterlingDelhi,COMING_UP_S10.sterlingSC]},
    {n:4,date:"2025-12-24",type:"court",text:{en:"A Delhi court closed the covered CBI, ED, SFIO and related proceedings against the Sandesara brothers after recording compliance with the Supreme Court's settlement order. It discharged the bonds and sureties in those proceedings. The order applied to the cases covered by the Supreme Court's directions."},sources:[COMING_UP_S10.sterlingDelhi]},
    {n:5,date:"2026-01-30",type:"court",text:{en:"A PMLA special court directed the ED to implement consequential relief, including release of seized or frozen assets and withdrawal of coercive measures, after recording that the Supreme Court's quashing order had attained finality. The order concerned implementation of the settlement and closure."},sources:[COMING_UP_S10.sterlingPMLA]},
    {n:6,date:"2026-03-23",type:"court",text:{en:"The Supreme Court directed that ₹5,100 crore deposited in its registry be distributed proportionately to lender banks and asked the Solicitor General to obtain instructions on the separate SEBI proceedings involving the promoters."},sources:[COMING_UP_S10.sterlingSCMar]},
    {n:7,date:"2026-04-02",type:"court",text:{en:"The Supreme Court told SEBI that the November 2025 order covered all proceedings against the promoters once the settlement amount was deposited and asked the regulator to close its proceedings or explain why they should continue. The Court sought a further update."},sources:[COMING_UP_S10.sterlingSCMar]},
    {n:8,date:"2026-04-13",type:"court",text:{en:"The Supreme Court recorded payment of a final demand draft of ₹45.7 lakh and compounded the remaining SEBI criminal complaint under Section 24A of the SEBI Act. The Supreme Court Observer reported that the recovery proceedings were also closed. This was the last separate regulatory step identified in the sources checked."},sources:[COMING_UP_S10.sterlingSCObserver]},
    {n:9,date:"2026-04-15",type:"document",text:{en:"The Enforcement Directorate's 2025–26 annual report recorded total restitution of ₹9,799.63 crore to claimants, comprising direct repayments, asset liquidation and the settlement deposit. The figure is the agency's recovery total and is not the same as the final ₹5,100 crore deposit alone."},sources:[COMING_UP_S10.sterlingED]}
  ],
  questions:[
    {status:"open",q:{en:"Has the ₹5,100 crore settlement been fully distributed among the secured lender banks, and what amount did each bank receive?"}},
    {status:"open",q:{en:"Have all asset attachments, lookout notices, Red Corner Notices and extradition requests covered by the orders been withdrawn?"}},
    {status:"open",q:{en:"Which proceedings, if any, against other accused persons or entities were not covered by the Supreme Court's settlement orders?"}},
    {status:"open",q:{en:"What independent assessment has been made of the settlement's deterrent effect compared with the original alleged fraud and the total recovery?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sri-lanka-war-accountability-missing-persons-unhrc", added:"2026-12-09", uid:"TN-2026-082",
  slug:"sri-lanka-war-accountability-enforced-disappearances-unhrc", scope:"world", place:{en:"Sri Lanka",ta:"இலங்கை"}, status:"ongoing",
  title:{en:"Sri Lanka war accountability: UN scrutiny continues as families still seek answers on the disappeared"},
  summary:{en:"Seventeen years after the end of Sri Lanka's civil war, accountability for alleged violations by all parties and the fate of tens of thousands of disappeared people remain unresolved. The UN Human Rights Council adopted Resolution 60/1 in October 2025, continuing its scrutiny and evidence-preservation work. In September 2026, the UN High Commissioner for Human Rights reported some progress in selected post-war cases, including investigations into political killings and enforced disappearances, but said accountability for crimes under international law during the war remained absent. The Deputy High Commissioner told the Council that the Office of Missing Persons had reported resolving 32 cases, while the fate and whereabouts of tens of thousands remained unknown and public confidence in the office was low. Sri Lanka's government defended domestic mechanisms and rejected the external evidence-gathering mechanism. This tracker follows investigations, missing-person cases, mass-grave inquiries, reparations and UN decisions."},
  notice:{en:"The UN's evidence-preservation and accountability mechanisms do not themselves prosecute individuals or issue criminal convictions. Sri Lanka's government disputes the external mechanism and argues for nationally owned processes. Figures reported by the Office of Missing Persons as 'resolved' should not automatically be read as confirmed findings of death or disclosure of fate; the definition and case-level outcomes require scrutiny. Allegations against any party to the conflict remain subject to evidence and due process."},
  nextStepText:{en:"Track the next Human Rights Council resolution and OHCHR reporting cycle; verify the case-level meaning of the 32 OMP 'resolved' files; and monitor prosecutions, mass-grave exhumations, land releases and reparations. The core test is whether families receive credible, independently verifiable information about the fate and whereabouts of their relatives."},
  updates:[
    {n:1,date:"2009-05-18",type:"event",text:{en:"Sri Lanka's armed conflict ended in May 2009. The post-war period left unresolved allegations of serious violations by multiple parties, large numbers of enforced-disappearance cases and continuing demands from families for truth and accountability."},sources:[COMING_UP_S10.sriUNReport]},
    {n:2,date:"2017-09-27",type:"document",text:{en:"The Human Rights Council established the Office of Missing Persons under Sri Lankan law in 2017. Its work has remained a central domestic mechanism for tracing missing persons, but families and civil-society groups have questioned its independence, resources and ability to obtain cooperation from security agencies."},sources:[COMING_UP_S10.sriUNSpeech]},
    {n:3,date:"2025-10-06",type:"document",text:{en:"The Human Rights Council adopted Resolution 60/1 on promoting reconciliation, accountability and human rights in Sri Lanka. The resolution continued international scrutiny and the UN's work to preserve evidence of serious violations for possible future accountability processes."},sources:[COMING_UP_S10.sriUNRes]},
    {n:4,date:"2026-09-03",type:"document",text:{en:"OHCHR published report A/HRC/63/18 covering October 2025 to July 2026. It noted some investigations and prosecutions in selected cases, but said promises of legal and institutional reforms risked stalling and that failures to investigate and prosecute crimes under international law allegedly committed during the armed conflict persisted."},sources:[COMING_UP_S10.sriUNReport]},
    {n:5,date:"2026-09-08",type:"document",text:{en:"The UN Deputy High Commissioner told the 63rd Human Rights Council session that the Office of Missing Persons had reported resolving 32 cases, but the fate and whereabouts of tens of thousands of disappeared people remained unknown. She said public confidence in the OMP was low and called for independence, witness protection and cooperation from state agencies. The Sri Lankan government, in its response, rejected Resolution 60/1's external evidence-gathering mechanism and defended nationally owned processes."},sources:[COMING_UP_S10.sriUNSpeech,COMING_UP_S10.sriGov]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"The latest UN assessment located remains the September 2026 report and statements to the Human Rights Council. No public evidence was located that the government had established a fully independent accountability mechanism or resolved the wider fate of the disappeared. The next international checkpoint is the Council's subsequent reporting and review cycle."},sources:[COMING_UP_S10.sriUNReport,COMING_UP_S10.sriUNSpeech]}
  ],
  questions:[
    {status:"open",q:{en:"What does the Office of Missing Persons count as a 'resolved' case, and can families verify the fate and whereabouts in each of the 32 cases?"}},
    {status:"open",q:{en:"Have the UN's evidence-preservation and accountability mechanisms received sufficient access and cooperation from Sri Lankan authorities?"}},
    {status:"open",q:{en:"What progress has been made in mass-grave investigations, forensic identification, witness protection and prosecutions of emblematic cases?"}},
    {status:"open",q:{en:"Will Sri Lanka establish an independent public prosecutor and truth-seeking mechanism, and how will victims' families participate?"}}
  ],
  promises:[], documents:[], related:[]
});


/* ---- batch-k11.js ---- */
/* Eleventh researched batch from Coming Up: shortlist items 89–92.
   Checked through 9 December 2026. Russian recruitment figures are reported as the MEA
   stated them, with unexplained totals flagged; the India-US framework is not treated
   as a signed deal; H-1B litigation is tracked across conflicting courts; and national
   Gulf labour complaint totals are not misrepresented as Tamil Nadu-only data. */
var COMING_UP_S11 = {
  russiaMEA:{n:"DD News — MEA briefing: 325 Indians believed recruited, 140 discharged, 122 still serving (4 December 2026)",u:"https://www.youtube.com/watch?v=EP93dGdQE7Y"},
  russiaNE:{n:"The New Indian Express — 325 Indians believed recruited into Russian Army; nine confirmed missing (4 December 2026)",u:"https://www.newindianexpress.com/india/2026/Dec/04/325-indians-believed-recruited-into-russian-army-122-still-serving-nine-confirmed-missing-mea"},
  russiaAdvisory:{n:"Ministry of External Affairs — Advisory warning against dubious recruitment offers for Russian Armed Forces (30 September 2026)",u:"https://www.mea.gov.in/press-releases.htm?dtl/40113/Advisory_for_Indian_nationals_regarding_offers_to_join_Russian_Armed_Forces"},
  russiaPutin:{n:"Prime Minister's Office — India-Russia joint statement on PM Modi's visit (9 July 2024)",u:"https://www.pmindia.gov.in/en/news_updates/india-russia-joint-statement-following-the-visit-of-prime-minister-to-russia/"},
  tradeFramework:{n:"Government of India and United States — Joint Statement on framework for an Interim Trade Agreement (7 February 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224783&lang=2&reg=48"},
  tradeDec3:{n:"Press Information Bureau, Ministry of Commerce — India-US BTA discussions in New Delhi (3 December 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2345030&lang=1&reg=24"},
  tradeDec8:{n:"Hindustan Times — Foreign Secretary says further progress in India-US trade negotiations (8 December 2026)",u:"https://www.hindustantimes.com/india-news/india-us-made-further-progress-in-negotiations-for-bilateral-trade-agreement-says-foreign-secretary-vikram-misri-101796750585695-amp.html"},
  tradeReuters:{n:"Reuters — USTR says 17% tariff cap if trade deal is reached; 25% otherwise (25 November 2026)",u:"https://finance.yahoo.com/economy/policy/articles/us-cap-india-tariff-17-180038546.html"},
  h1bProclamation:{n:"Federal Register — Presidential Proclamation extending the $100,000 H-1B payment restriction (23 September 2026)",u:"https://www.govinfo.gov/content/pkg/FR-2026-09-23/pdf/2026-19554.pdf"},
  h1bOriginal:{n:"White House — Presidential Proclamation 10973 establishing the $100,000 H-1B payment (19 September 2025)",u:"https://www.whitehouse.gov/presidential-actions/2025/09/restriction-on-entry-of-certain-nonimmigrant-workers/"},
  h1bFirstCircuit:{n:"US Court of Appeals for the First Circuit — Order denying stay in State of California v Mullin (24 July 2026)",u:"https://www.courthousenews.com/wp-content/uploads/2026/07/no-stay-on-h-1b-visa-fee-injunction.pdf"},
  h1bReuters:{n:"Reuters — California federal judge blocks $100,000 H-1B fee implementation (30 September 2026)",u:"https://www.investing.com/news/economy-news/second-judge-blocks-trumps-100000-fee-for-new-h1b-worker-visas-4926131"},
  h1bTracker:{n:"Passim — Litigation tracker for the $100,000 H-1B payment, refreshed 8 December 2026",u:"https://passimai.com/litigation/issues/h1b-fee/"},
  gulfRS:{n:"Rajya Sabha, Ministry of External Affairs — Answer on exploitation of Indian workers in Gulf countries (6 August 2026)",u:"https://sansad.in/getFile/annex/271/AU2173_uaskt5.pdf?source=pqars"},
  gulfLegal:{n:"Tamil Nadu Commissionerate of Rehabilitation and Welfare of Non-Resident Tamils — Pravasi Legal Aid Scheme",u:"https://nrtamils.tn.gov.in/en/schemes/legal-services/"},
  gulfVanitha:{n:"The New Indian Express — Indian Embassy assists Tamil Nadu worker in Kuwait; local agent booked (4 September 2026)",u:"https://www.newindianexpress.com/world/2026/Sep/04/indian-embassy-in-kuwait-rescues-tamil-nadu-domestic-worker-after-torture-allegations"},
  gulfPrema:{n:"DT Next — Kumbakonam woman rescued from Kuwait and returns to Chennai (8 September 2026)",u:"https://www.dtnext.in/news/tamilnadu/kumbakonam-woman-rescued-from-kuwait-reaches-city-cautions-against-agents"},
  gulfEmbassy:{n:"Embassy of India, Riyadh — Redressal of labour disputes and worker support channels",u:"https://www.eoiriyadh.gov.in/page/redressal-of-labour-disputes/"}
};

STORIES.push({
  id:"indians-recruited-russian-armed-forces-release-missing", added:"2026-12-09", uid:"TN-2026-083",
  slug:"indians-recruited-russian-army-discharge-missing-return-status", scope:"world", place:{en:"Russia and Ukraine",ta:"ரஷ்யா மற்றும் உக்ரைன்"}, status:"ongoing",
  title:{en:"Indians recruited into the Russian Army: 140 discharged, 122 still serving and nine missing"},
  summary:{en:"The Ministry of External Affairs said on 4 December 2026 that 325 Indian nationals were believed to have been recruited into the Russian armed forces. India had secured early discharge for 140; 122 were still with the Russian military, including nine whom Russian authorities had classified as missing. The government continued to press Moscow for the release and whereabouts of those still serving and urged Indians to avoid recruitment offers from unregistered agents. The latest briefing did not explain the remaining 63 people in the total, and the nine missing must not be treated as confirmed dead. This tracker follows discharge, repatriation, missing-person clarification, deaths and accountability for recruitment agents."},
  notice:{en:"The 325 figure is the MEA's estimate of nationals believed recruited, not a final verified roll. The 140 discharged and 122 still serving account for 262; the 51 deaths reported earlier and the nine missing are not mutually exclusive in the briefing's arithmetic. The ministry did not give a full reconciliation of all 325 on 4 December. A person classified as missing by Russian authorities is not automatically confirmed dead."},
  nextStepText:{en:"Obtain a reconciled, anonymised list from the MEA showing recruited, discharged, repatriated, dead, missing and unresolved cases. Track the release of the 122 still serving, identification and return of remains, compensation to families, and prosecution of agents who allegedly misled recruits with civilian-job offers."},
  updates:[
    {n:1,date:"2024-07-09",type:"document",text:{en:"During Prime Minister Narendra Modi's visit to Moscow, India raised the issue of Indian nationals who had been recruited into the Russian armed forces and sought their early discharge and return. The joint statement recorded that the two sides would work to facilitate the return of Indian nationals serving in the Russian military."},sources:[COMING_UP_S11.russiaPutin]},
    {n:2,date:"2025-07-01",type:"document",text:{en:"India continued to report progress in securing the release of nationals recruited into the Russian military and warned against fraudulent recruitment offers. The number of cases rose as more families approached Indian authorities."},sources:[COMING_UP_S11.russiaNE]},
    {n:3,date:"2026-09-30",type:"document",text:{en:"The Ministry of External Affairs issued a fresh advisory warning Indians against offers to join the Russian armed forces through non-public entities, including unregistered voluntary groups. It cautioned against promises of financial benefits or later release through government intervention."},sources:[COMING_UP_S11.russiaAdvisory]},
    {n:4,date:"2026-12-04",type:"document",text:{en:"MEA spokesperson Randhir Jaiswal said 325 Indians were believed to have been recruited; 140 had secured early discharge and 122 remained with the Russian Army. Of those 122, nine had been classified as missing by Russian authorities. The ministry said it was seeking their whereabouts and the release of the remaining nationals. It did not give a complete breakdown of the remaining 63 in the 325 total."},sources:[COMING_UP_S11.russiaMEA,COMING_UP_S11.russiaNE]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"The latest public update located remains the 4 December MEA briefing. It does not confirm the fate of the nine missing people or explain the remaining difference between the 325 believed recruited and the 140 discharged plus 122 still serving. India continues to seek updates from Moscow."},sources:[COMING_UP_S11.russiaNE,COMING_UP_S11.russiaAdvisory]}
  ],
  questions:[
    {status:"open",q:{en:"Can the MEA reconcile all 325 cases into discharged, repatriated, dead, missing and still-serving categories without double-counting?"}},
    {status:"open",q:{en:"What is the status and last known location of each of the nine people classified as missing by Russian authorities?"}},
    {status:"open",q:{en:"How many of the 140 discharged have physically returned to India, and how many remain in Russia awaiting travel documents or exit formalities?"}},
    {status:"open",q:{en:"How many recruitment agents or intermediaries have been arrested or prosecuted in India for allegedly misleading citizens into military service?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"india-us-bilateral-trade-agreement-tariffs", added:"2026-12-09", uid:"TN-2026-084",
  slug:"india-us-trade-deal-bilateral-agreement-tariffs-status", scope:"world", place:{en:"India and United States",ta:"இந்தியா மற்றும் அமெரிக்கா"}, status:"ongoing",
  title:{en:"India–US trade deal: negotiations advance, but tariff terms are not final"},
  summary:{en:"India and the United States have been negotiating a bilateral trade agreement after a February 2026 framework for an interim deal. The framework referred to an 18% reciprocal tariff rate for originating Indian goods, subject to the agreement's terms and successful conclusion. Subsequent US legal and policy changes altered the tariff environment, and in November the US Trade Representative said the rate could be capped at 17% if a deal were reached, or rise to 25% without one. The two sides held talks in New Delhi from 30 November to 2 December. On 8 December, India's Foreign Secretary said further progress had been made, but no signed agreement or final product-by-product tariff schedule had been announced. This tracker follows negotiations, tariff measures, market access and implementation."},
  notice:{en:"The February joint statement was a framework for an interim agreement, not a completed treaty. The 17% and 25% figures reported in November were statements by the US Trade Representative about possible outcomes, not rates already applied under a signed deal. US court rulings on emergency tariffs and later Section 301 investigations have changed the legal basis and negotiating context. Product-specific rates, exclusions and effective dates must be checked against the final text and customs notices."},
  nextStepText:{en:"Watch for publication and signature of the interim agreement, the final tariff schedule by product, and implementing notifications from both governments. Track whether Section 301 investigations are concluded or used to impose separate duties, and whether Indian exporters receive predictable market access rather than temporary tariff relief."},
  updates:[
    {n:1,date:"2025-08-27",type:"event",text:{en:"The United States escalated tariffs on Indian imports during the trade dispute, with additional duties linked to India's purchases of Russian oil. The resulting tariff burden affected exporters and increased pressure for a negotiated framework."},sources:[COMING_UP_S11.tradeFramework]},
    {n:2,date:"2026-02-07",type:"document",text:{en:"India and the United States announced a framework for an Interim Trade Agreement. The joint statement said the US would apply an 18% reciprocal tariff rate to originating Indian goods, including textiles and apparel, subject to the agreement's terms and successful conclusion. The broader bilateral trade agreement negotiations were to continue."},sources:[COMING_UP_S11.tradeFramework]},
    {n:3,date:"2026-02-20",type:"court",text:{en:"The US Supreme Court invalidated the use of emergency powers for the sweeping reciprocal tariffs. The US administration subsequently relied on other statutory measures, including a temporary baseline tariff and Section 301 investigations. This changed the legal basis for tariffs but did not itself conclude the India-US trade negotiations."},sources:[COMING_UP_S11.tradeReuters]},
    {n:4,date:"2026-11-25",type:"reaction",text:{en:"US Trade Representative Jamieson Greer said the US would cap tariffs on Indian imports at 17% if a trade deal were reached, while the rate could rise to 25% if there were no agreement. India said it was examining a US Section 301 notice and that trade concerns should be addressed through the ongoing bilateral negotiations."},sources:[COMING_UP_S11.tradeReuters]},
    {n:5,date:"2026-12-03",type:"document",text:{en:"A US Trade Representative delegation held discussions in New Delhi from 30 November to 2 December to advance the bilateral trade agreement. The Ministry of Commerce described the talks as positive and forward-looking and said both sides continued to seek a balanced and mutually beneficial outcome."},sources:[COMING_UP_S11.tradeDec3]},
    {n:6,date:"2026-12-08",type:"reaction",text:{en:"Foreign Secretary Vikram Misri said India and the US had made further progress in negotiations and were working to conclude key issues, including the US Section 301 investigation. He did not say that the deal would be signed during the Prime Minister's visit to the United States on 14–15 December."},sources:[COMING_UP_S11.tradeDec8]}
  ],
  questions:[
    {status:"open",q:{en:"Will the two governments sign the interim trade agreement in December 2026, and when will its text be published?"}},
    {status:"open",q:{en:"What final tariff rates and exclusions will apply to India's major export sectors, including textiles, steel, pharmaceuticals and electronics?"}},
    {status:"open",q:{en:"What is the outcome of the US Section 301 investigation, and can it impose additional tariffs even if an interim agreement is signed?"}},
    {status:"open",q:{en:"What concessions has India made on agriculture, market access, digital trade and non-tariff barriers, and what safeguards remain?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"us-h1b-100000-payment-court-challenges", added:"2026-12-09", uid:"TN-2026-085",
  slug:"h1b-100000-fee-court-challenges-appeals-employer-impact", scope:"world", place:{en:"United States",ta:"அமெரிக்கா"}, status:"court",
  title:{en:"US $100,000 H-1B fee: implementation blocked in two courts, appeals still pending"},
  summary:{en:"The US administration introduced a $100,000 payment requirement for certain new H-1B petitions involving workers outside the United States. The policy triggered multiple lawsuits. In June 2026, a federal court in Massachusetts vacated the agencies' implementation policies; the First Circuit denied the government's request to stay that ruling in July. In September, a federal court in California separately vacated and enjoined the agency policies, while a Washington, DC court had upheld the fee in a different case. A September 2026 presidential proclamation extended the underlying restriction for another 12 months, but the conflicting court rulings left enforcement uncertain. As of 8 December, appeals were pending in the First, Ninth and DC Circuits, with a First Circuit argument scheduled for 7 January 2027. The issue is particularly consequential for Indian professionals and employers."},
  notice:{en:"The legal position is not a simple nationwide final invalidation. Two district courts have set aside agency implementation policies, while another court upheld the payment. Appeals remain pending. The September 2026 proclamation continues the underlying presidential restriction, but the ability of agencies to collect the payment is affected by the injunctions. The fee is not a routine H-1B filing fee and should not be confused with standard USCIS charges."},
  nextStepText:{en:"Track the First Circuit hearing on 7 January 2027, the Ninth Circuit briefing due 18 December 2026 and the DC Circuit appeal. Employers and applicants should rely on current USCIS guidance and court orders rather than assume either that the payment is universally collectible or that the proclamation has been permanently struck down."},
  updates:[
    {n:1,date:"2025-09-19",type:"document",text:{en:"The US President issued a proclamation requiring a $100,000 payment to accompany certain new H-1B petitions for workers outside the United States. The restriction took effect on 21 September 2025 and included national-interest exceptions."},sources:[COMING_UP_S11.h1bProclamation]},
    {n:2,date:"2025-12-23",type:"court",text:{en:"A federal district court in Washington, DC upheld the payment requirement in a challenge brought by the US Chamber of Commerce. This produced a different outcome from later challenges in Massachusetts and California."},sources:[COMING_UP_S11.h1bTracker]},
    {n:3,date:"2026-06-08",type:"court",text:{en:"The US District Court for the District of Massachusetts vacated the agency actions implementing the $100,000 payment, finding that the agencies had exceeded their authority and violated the Administrative Procedure Act. The ruling was challenged by the federal government."},sources:[COMING_UP_S11.h1bFirstCircuit,COMING_UP_S11.h1bTracker]},
    {n:4,date:"2026-07-24",type:"court",text:{en:"The US Court of Appeals for the First Circuit denied the government's motion to stay the Massachusetts ruling pending appeal. The vacatur therefore remained in effect while the appeal proceeded."},sources:[COMING_UP_S11.h1bFirstCircuit]},
    {n:5,date:"2026-09-23",type:"document",text:{en:"A presidential proclamation extended the underlying $100,000 entry restriction for another 12 months, to September 2027 unless changed or invalidated. The proclamation did not resolve the separate litigation over whether the agencies could lawfully implement and collect the payment."},sources:[COMING_UP_S11.h1bProclamation]},
    {n:6,date:"2026-09-30",type:"court",text:{en:"A federal district court in California separately vacated the agencies' implementation policies and barred enforcement pending the required rulemaking. The ruling created another injunction against implementation, while the DC court's contrary ruling remained part of the litigation landscape."},sources:[COMING_UP_S11.h1bReuters,COMING_UP_S11.h1bTracker]},
    {n:7,date:"2026-12-08",type:"document",text:{en:"The litigation tracker, refreshed on 8 December, listed appeals pending in the First, Ninth and DC Circuits. It recorded a First Circuit oral argument for 7 January 2027 and a Ninth Circuit answering brief due on 18 December 2026. The conflicting lower-court outcomes mean the final nationwide legal position remains unsettled."},sources:[COMING_UP_S11.h1bTracker]}
  ],
  questions:[
    {status:"open",q:{en:"Will the First Circuit uphold or reverse the Massachusetts court's vacatur at the 7 January 2027 hearing?"}},
    {status:"open",q:{en:"Will the Ninth Circuit affirm the California injunction, and how will that interact with the DC court's contrary ruling?"}},
    {status:"open",q:{en:"Does the September 2026 proclamation remain enforceable while agency implementation is enjoined, and what guidance has USCIS issued to employers?"}},
    {status:"open",q:{en:"What happens to petitions filed or approved while the fee was in effect, and will employers seek refunds for payments already made?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"tamil-workers-gulf-labour-exploitation-legal-aid", added:"2026-12-09", uid:"TN-2026-086",
  slug:"tamil-workers-gulf-labour-exploitation-wage-theft-rescue-legal-aid", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil workers in the Gulf: wage theft, recruitment abuse and access to legal help"},
  summary:{en:"Tamil workers travelling to Gulf countries continue to face reported problems including unpaid wages, passport retention, contract substitution, excessive hours, restrictions on movement and harassment. In September 2026, two women from Tamil Nadu were rescued from Kuwait after seeking help: Vanitha from Kallakurichi was assisted by the Indian Embassy and a local recruitment agent was booked, while Prema from Kumbakonam returned to Chennai after a separate rescue effort. Tamil Nadu operates the Pravasi Legal Aid Scheme through its Non-Resident Tamils welfare system. A Rajya Sabha answer in August 2026 listed country-wise complaints and resolutions for Indian workers across Gulf missions, but did not break the figures down by workers' home State. This tracker follows individual cases, recruitment-agent accountability, legal aid and the reliability of official grievance data."},
  notice:{en:"The MEA's August 2026 complaint statistics cover Indian workers by country of mission, not Tamil Nadu-origin workers alone. Individual accounts of abuse are attributed to the worker or reporting source and are not treated as judicial findings against an employer. Embassy assistance, safe return to India, wage recovery and prosecution of the recruitment agent are separate outcomes and should be tracked separately."},
  nextStepText:{en:"Obtain Tamil Nadu-origin worker complaint and repatriation data from the NRT Welfare Board and MEA; track the FIR and prosecution against the agent in Vanitha's case; verify whether Prema recovered unpaid wages and whether her agent faced action; and assess how many workers have received legal aid, wage recovery or compensation through the Pravasi Legal Aid Cell."},
  updates:[
    {n:1,date:"2021-10-06",type:"document",text:{en:"Tamil Nadu announced a dedicated legal-aid cell for Tamils working abroad. The Pravasi Legal Aid Scheme was launched through the Non-Resident Tamils welfare system to help with employment, passport, visa and social issues, including cases in Gulf and Middle Eastern countries."},sources:[COMING_UP_S11.gulfLegal]},
    {n:2,date:"2026-08-06",type:"document",text:{en:"The Ministry of External Affairs told the Rajya Sabha that Indian missions in Gulf countries receive labour complaints through walk-in services, multilingual 24-hour helplines, WhatsApp, MADAD, CPGRAMS and eMigrate. The government said Pravasi Bharatiya Sahayata Kendras operated in Dubai, Jeddah and Riyadh and seven One Stop Centres supported women in distress. The answer included country-wise complaint and resolution figures for 2021–2025, not a Tamil Nadu-origin breakdown."},sources:[COMING_UP_S11.gulfRS]},
    {n:3,date:"2026-09-04",type:"event",text:{en:"Vanitha, a domestic worker from Kallakurichi district, reached the Indian Embassy in Kuwait after posting a video alleging torture, inadequate food and unpaid wages. The Indian Embassy offered assistance, and Kallakurichi police registered an FIR against the local recruitment agent following a complaint from her family. The reports confirmed embassy assistance and the FIR, but did not establish a final wage recovery or court outcome."},sources:[COMING_UP_S11.gulfVanitha]},
    {n:4,date:"2026-09-07",type:"event",text:{en:"Prema, a woman from Cholapuram near Kumbakonam, returned to Chennai after being rescued from Kuwait. She alleged that she had been made to work excessive hours, not paid the promised wages and pressured by agents to pay money to return home. She said other women also faced similar conditions. Her account was reported after her return; the sources checked do not establish a final legal outcome against the agents."},sources:[COMING_UP_S11.gulfPrema]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"Tamil Nadu's Pravasi Legal Aid page continues to list assistance for work-related, passport, visa and social issues, in coordination with Indian missions. The MEA's latest parliamentary data provides complaint and resolution counts by Gulf country, but a state-of-origin breakdown for Tamil workers remains unavailable in the sources checked."},sources:[COMING_UP_S11.gulfLegal,COMING_UP_S11.gulfRS,COMING_UP_S11.gulfEmbassy]}
  ],
  questions:[
    {status:"open",q:{en:"What is the current status of the FIR against the recruitment agent in Vanitha's case, and has the investigation been completed?"}},
    {status:"open",q:{en:"Did Vanitha and Prema recover unpaid wages or receive compensation, and were the employers or agents prosecuted in Kuwait or India?"}},
    {status:"open",q:{en:"How many Tamil Nadu-origin workers used the Pravasi Legal Aid Scheme in 2025 and 2026, and how many cases resulted in repatriation or wage recovery?"}},
    {status:"open",q:{en:"Can the State publish district-wise data on recruitment agents, overseas complaints, rescues, deaths, repatriations and legal outcomes?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k12.js ---- */
/* Twelfth researched batch from Coming Up: shortlist items 93–96.
   Checked through 9 December 2026. Student death statistics are not equated with crime
   rates; the Nijjar prosecution is separated from the broader diplomatic dispute;
   the ICJ's final genocide judgment is distinguished from individual criminal trials;
   and Gaza ceasefire, hostage return, governance, aid and reconstruction are tracked
   separately without operational details of attacks. */
var COMING_UP_S12 = {
  studentsRS:{n:"Rajya Sabha, Ministry of External Affairs — Safety of Indian students abroad (12 March 2026)",u:"https://sansad.in/getFile/annex/270/AU2311_lmzC9S.pdf?source=pqars"},
  studentsVisa:{n:"USCIS — Student and Exchange Visitor Program guidance and visa status updates",u:"https://www.ice.gov/sevis"},
  studentsUK:{n:"UK Home Office — Immigration system statistics and student visa data (2026)",u:"https://www.gov.uk/government/collections/immigration-statistics-quarterly-release"},
  canadaBrief:{n:"Ministry of External Affairs, India — Brief on India-Canada Bilateral Relations (April 2026)",u:"https://www.mea.gov.in/Portal/ForeignRelation/India-Canada.pdf"},
  canadaCanada:{n:"Global Affairs Canada — Appearance before House of Commons Foreign Affairs Committee (30 October 2025)",u:"https://international.canada.ca/en/global-affairs/corporate/transparency/briefing-documents/parliamentary-committee/2025-10-30-faae"},
  canadaTrial:{n:"Hindustan Times — Nijjar trial expected to begin in 2028; pre-trial proceedings continue (7 July 2026)",u:"https://www.hindustantimes.com/world-news/nijjar-murder-trial-could-begin-in-2028-canada-prosecution-service-101783413433087.html/"},
  canadaRCMP:{n:"The Indian Express — RCMP says no evidence Indian government officials would be charged in organised-crime investigation (8 July 2026)",u:"https://indianexpress.com/article/india/hardeep-singh-nijjar-killing-rcmp-no-evidence-india-link-10776628/"},
  canadaVisit:{n:"Prime Minister of Canada — Joint statement on PM Mark Carney's visit to India (2 March 2026)",u:"https://www.pm.gc.ca/en/news/statements/2026/03/02/joint-statement-prime-minister-carneys-visit-india"},
  icjIIMM:{n:"Independent Investigative Mechanism for Myanmar — ICJ judgment in The Gambia v Myanmar (19 November 2026)",u:"https://iimm.un.org/icj-gambia-v-myanmar"},
  icjUN:{n:"United Nations Office at Geneva — Human Rights Council calls on Myanmar to comply with ICJ genocide judgment (December 2026)",u:"https://www.ungeneva.org/en/news-media/meeting-summary/2026/12/human-rights-council-calls-myanmar-fully-comply-international"},
  icjCase:{n:"International Court of Justice — The Gambia v Myanmar case page and final judgment",u:"https://www.icj-cij.org/case/178"},
  gazaPlan:{n:"United Nations Security Council Resolution 2803 (2025) endorsing the Comprehensive Plan for Gaza",u:"https://undocs.org/S/RES/2803(2025)"},
  gazaBoard:{n:"United Nations — Board of Peace report S/2026/418 on implementation of Resolution 2803 (15 May 2026)",u:"https://www.un.org/unispal/document/implementation-of-united-nations-security-council-resolution-2803-2025-report-of-the-board-of-peace-through-the-office-of-the-high-representative-for-gaza-s-2026-418/"},
  gazaUNSCO:{n:"United Nations Special Coordinator — Report to the Ad Hoc Liaison Committee (September 2026)",u:"https://www.un.org/unispal/document/unsco-report-to-the-ad-hoc-liaison-committee-september-2026/"},
  gazaOCHA:{n:"OCHA — Humanitarian Situation Report for Gaza (3 December 2026)",u:"https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"},
  gazaAP:{n:"Associated Press — Board of Peace says international stabilization force could enter Gaza in 30–60 days (5 December 2026)",u:"https://apnews.com/article/a9a26a15dae6dd493e525a98005a4f46"}
};

STORIES.push({
  id:"indian-students-abroad-visas-safety-support", added:"2026-12-09", uid:"TN-2026-087",
  slug:"indian-students-abroad-visa-safety-deaths-distress-support", scope:"world", place:{en:"Multiple countries",ta:"பல நாடுகள்"}, status:"ongoing",
  title:{en:"Indian students abroad: safety, deaths, visa problems and consular support"},
  summary:{en:"The Ministry of External Affairs told the Rajya Sabha in March 2026 that it had compiled country-wise data on Indian student deaths and distress cases for 2021–2025. The data separates deaths from medical causes, suicide and accidents from deaths in violent attacks, and records health, crime, discrimination, visa and financial complaints. The Ministry said Indian missions use student WhatsApp groups, MADAD, consular camps, open houses, emergency hotlines and the Indian Community Welfare Fund, and had formulated standard operating procedures for student outreach. The scale of student mobility means safety concerns cannot be reduced to isolated violent incidents: visa compliance, misleading admissions, financial distress and access to emergency assistance also matter. This tracker follows official data, policy changes and case-specific support."},
  notice:{en:"The MEA's death table includes several causes and must not be read as a count of students killed in attacks. Distress-case counts are reported by mission and country, not necessarily a complete census of all problems faced by Indian students. Deportation figures are separate from safety incidents and do not by themselves establish wrongdoing by a student or institution. Visa rules differ by destination and change over time."},
  nextStepText:{en:"Update the MEA's country-wise death and distress tables when new parliamentary answers are published; compare them with destination-country visa and enrolment data; and track whether the new student-outreach SOPs have measurable results, including faster case resolution, emergency accommodation and repatriation."},
  updates:[
    {n:1,date:"2021-01-01",type:"document",text:{en:"The MEA's five-year student safety dataset begins with the 2021 reporting year and records deaths by country and cause, including medical causes, suicide, accidents and violent attacks. The figures provide a baseline for monitoring but do not measure the total student population exposed to risk."},sources:[COMING_UP_S12.studentsRS]},
    {n:2,date:"2026-03-12",type:"document",text:{en:"The Ministry of External Affairs answered a Rajya Sabha question on student safety and published annexures listing deaths and distress cases by country and year. It said missions maintain contact with students, issue advisories, operate WhatsApp groups and emergency hotlines, organise consular camps and open houses, and use the Indian Community Welfare Fund for emergency support."},sources:[COMING_UP_S12.studentsRS]},
    {n:3,date:"2026-03-12",type:"document",text:{en:"The Ministry said it had formulated Standard Operating Procedures for Student Outreach and Engagement by Indian missions and posts abroad. It also said complaints about misleading academic programmes or adverse experiences were taken up with the relevant educational institutions and, where required, host-country authorities."},sources:[COMING_UP_S12.studentsRS]},
    {n:4,date:"2026-12-09",type:"document",text:{en:"The latest comprehensive official safety dataset located remains the March 2026 parliamentary answer covering 2021–2025. The Ministry's response does not provide a single consolidated measure of the adequacy or speed of consular response, so the effectiveness of the SOPs and grievance channels remains an open question."},sources:[COMING_UP_S12.studentsRS,COMING_UP_S12.studentsVisa,COMING_UP_S12.studentsUK]}
  ],
  questions:[
    {status:"open",q:{en:"How many student distress cases were resolved within defined timelines, and how many remain pending by country and category?"}},
    {status:"open",q:{en:"Have the MEA's new student-outreach SOPs been implemented by all missions, and are performance indicators published?"}},
    {status:"open",q:{en:"How do student death and distress rates compare with the number of Indian students enrolled in each destination country?"}},
    {status:"open",q:{en:"What are the latest visa, deportation and admission-fraud trends in the US, Canada, UK, Australia and other major destinations?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"india-canada-relations-nijjar-case", added:"2026-12-09", uid:"TN-2026-088",
  slug:"india-canada-relations-nijjar-case-trial-diplomatic-reset", scope:"world", place:{en:"India and Canada",ta:"இந்தியா மற்றும் கனடா"}, status:"ongoing",
  title:{en:"India–Canada relations: diplomatic reset advances while the Nijjar prosecution remains pending"},
  summary:{en:"India–Canada relations deteriorated after Canada alleged in September 2023 that Indian agents may have been linked to the killing of Canadian citizen Hardeep Singh Nijjar; India rejected the allegation. The dispute led to diplomatic expulsions and a sharp reduction in mission staffing. The relationship began to reset after Prime Minister Mark Carney's February–March 2026 visit to India, when the two sides agreed to a renewed strategic partnership, signed terms of reference for a Comprehensive Economic Partnership Agreement and announced cooperation on uranium, critical minerals, education and defence. The four men charged in the Nijjar murder remain in pre-trial proceedings in British Columbia; prosecutors said in July 2026 that trial dates had not been set and pre-trial applications could continue into early 2028. In July, the RCMP said its organised-crime investigation had not produced evidence that Indian government officials would be charged or involved, but that statement did not end the separate murder prosecution."},
  notice:{en:"Canada's 2023 allegation of a potential link to Indian agents remains disputed by India. The four accused in the Canadian criminal case are presumed innocent unless convicted. The RCMP's July 2026 statement was about whether Indian government officials would be charged in the organised-crime investigation; it should not be presented as a court finding on the Nijjar murder or as a final closure of all investigations. Diplomatic normalisation and the criminal case are separate tracks."},
  nextStepText:{en:"Track the next pre-trial hearings and any public rulings in the Nijjar prosecution, the status of the Canadian government's sensitive-information application, and any further RCMP or court statements. Separately track the CEPA negotiations, high-commissioner staffing, security dialogue and implementation of the 2026 strategic partnership."},
  updates:[{n:1,date:"2023-09-18",type:"event",text:{en:"Canadian Prime Minister Justin Trudeau told Parliament that Canadian agencies were investigating credible allegations of a potential link between agents of the Government of India and the killing of Hardeep Singh Nijjar. India rejected the allegation as absurd and politically motivated. The claim triggered a serious diplomatic crisis."},sources:[COMING_UP_S12.canadaCanada,COMING_UP_S12.canadaBrief]},
    {n:2,date:"2024-05-03",type:"court",text:{en:"The RCMP's Integrated Homicide Investigation Team announced charges against three men in the Nijjar homicide. A fourth man was subsequently charged. The case proceeded in British Columbia courts; the accused have not been convicted in the sources checked."},sources:[COMING_UP_S12.canadaCanada]},
    {n:3,date:"2024-10-14",type:"document",text:{en:"Canada expelled six additional Indian officials after an RCMP investigation into alleged violent criminal activity. India responded by declaring six Canadian diplomats persona non grata. Both countries reduced diplomatic staffing, affecting consular services and bilateral engagement."},sources:[COMING_UP_S12.canadaCanada]},
    {n:4,date:"2026-02-27",type:"event",text:{en:"Canadian Prime Minister Mark Carney visited India from 27 February to 2 March 2026. The two governments agreed to renew the strategic partnership, welcomed a CAD $2.6 billion uranium-supply agreement involving Cameco and signed terms of reference to begin negotiations on a Comprehensive Economic Partnership Agreement."},sources:[COMING_UP_S12.canadaBrief,COMING_UP_S12.canadaVisit]},
    {n:5,date:"2026-07-07",type:"document",text:{en:"The British Columbia Prosecution Service told the press that pre-trial applications in the Nijjar murder case were scheduled through early 2028 and that trial dates had not been set. The four accused remained in the pre-trial phase."},sources:[COMING_UP_S12.canadaTrial]},
    {n:6,date:"2026-07-08",type:"reaction",text:{en:"The RCMP said there was no evidence from its organised-crime investigation to suggest that Indian government officials would be charged or involved in the criminal activities under that investigation. The RCMP said investigations were continuing. This statement did not decide the four-accused Nijjar murder case, which remained before the British Columbia courts."},sources:[COMING_UP_S12.canadaRCMP,COMING_UP_S12.canadaCanada]},
    {n:7,date:"2026-12-09",type:"document",text:{en:"India's April 2026 bilateral brief records renewed high-level engagement and the launch of CEPA negotiations. The criminal prosecution remains in its pre-trial phase, with no trial date publicly set in the sources checked. Diplomatic cooperation has improved, but the underlying legal proceedings and the parties' differing public positions on the 2023 allegation remain unresolved."},sources:[COMING_UP_S12.canadaBrief,COMING_UP_S12.canadaTrial]}  ],
  questions:[
    {status:"open",q:{en:"When will the British Columbia court set a trial date for the four accused, and what pre-trial applications remain?"}},
    {status:"open",q:{en:"What evidence will be publicly tested in the Nijjar prosecution, and will the Canadian court permit any sensitive material to be withheld?"}},
    {status:"open",q:{en:"Will the RCMP or Canadian government issue a further formal statement clarifying the scope of its July 2026 remarks about Indian officials?"}},
    {status:"open",q:{en:"Will India and Canada complete CEPA negotiations and restore full diplomatic staffing, intelligence cooperation and regular consular services?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"icj-rohingya-genocide-judgment-implementation", added:"2026-12-09", uid:"TN-2026-089",
  slug:"icj-rohingya-genocide-judgment-myanmar-reparations-implementation", scope:"world", place:{en:"Myanmar",ta:"மியான்மர்"}, status:"court",
  title:{en:"ICJ finds Myanmar committed genocide against the Rohingya: implementation now the test"},
  summary:{en:"On 19 November 2026, the International Court of Justice delivered its final judgment in The Gambia v Myanmar, finding that Myanmar committed genocide against the Rohingya in northern Rakhine State during the 2017 clearance operations and violated its obligations under the Genocide Convention. The Court also found that Myanmar failed to comply with the 2020 provisional-measures order to preserve evidence. It ordered Myanmar to cease any ongoing violations, investigate and prosecute those responsible, provide full reparations and guarantees of non-repetition, and report to the Court within two years on restitution or compensation measures. The judgment is a landmark finding of State responsibility; the ICJ does not prosecute individuals. The next challenge is implementation, access to evidence and meaningful remedies for survivors and displaced Rohingya."},
  notice:{en:"The ICJ's judgment establishes the international responsibility of the State of Myanmar under the Genocide Convention; it is not a criminal conviction of named individuals. Individual prosecutions require competent national or international criminal jurisdictions. The Court's reparation directions do not automatically deliver compensation or citizenship to each survivor. Implementation depends on Myanmar's compliance and the response of other States and UN bodies."},
  nextStepText:{en:"Track Myanmar's two-year report to the ICJ, any legislation or measures to prevent recurrence, investigations and prosecutions, and the process for quantifying and delivering reparations. Monitor whether Rohingya refugees can safely return with citizenship rights and protection from discrimination, and whether the UN Human Rights Council maintains evidence-preservation support."},
  updates:[
    {n:1,date:"2019-11-11",type:"court",text:{en:"The Gambia instituted proceedings against Myanmar at the International Court of Justice, alleging violations of the Genocide Convention in relation to the Rohingya. The case sought findings of State responsibility and reparations for victims."},sources:[COMING_UP_S12.icjCase]},
    {n:2,date:"2020-01-23",type:"court",text:{en:"The ICJ ordered provisional measures requiring Myanmar to take all measures within its power to prevent acts within the scope of the Genocide Convention, preserve evidence and submit periodic reports to the Court. These measures were binding pending the final judgment."},sources:[COMING_UP_S12.icjCase]},
    {n:3,date:"2022-07-22",type:"court",text:{en:"The ICJ rejected Myanmar's preliminary objections and confirmed that it had jurisdiction to hear The Gambia's application and that the case was admissible. The proceedings therefore moved towards a hearing on the merits."},sources:[COMING_UP_S12.icjCase]},
    {n:4,date:"2026-01-12",type:"court",text:{en:"The ICJ began public hearings on the merits of the case. The Gambia presented its arguments and evidence, followed by Myanmar's response. The hearings continued until 29 January and included witness and expert evidence."},sources:[COMING_UP_S12.icjIIMM,COMING_UP_S12.icjCase]},
    {n:5,date:"2026-11-19",type:"court",text:{en:"The ICJ delivered its final judgment, finding that Myanmar committed genocide against the Rohingya group in northern Rakhine State during the 2017 operations. The Court also found that Myanmar violated its obligation to preserve evidence under the 2020 provisional-measures order. It ordered Myanmar to cease ongoing violations, investigate and prosecute those responsible, provide full reparations and guarantees of non-repetition, and report within two years on restitution or compensation."},sources:[COMING_UP_S12.icjIIMM,COMING_UP_S12.icjCase]},
    {n:6,date:"2026-12-07",type:"document",text:{en:"At a special session, the UN Human Rights Council adopted Resolution A/HRC/S-40/L.1, calling on Myanmar to comply fully and promptly with the ICJ judgment, provide assurances against repetition, and report within two years on restitution or compensation. The Council also called for humanitarian access and increased assistance to Rohingya and other minorities."},sources:[COMING_UP_S12.icjUN]}
  ],
  questions:[
    {status:"open",q:{en:"What concrete steps will Myanmar report to the ICJ within two years, and will the report include a credible timetable for restitution or compensation?"}},
    {status:"open",q:{en:"Will Myanmar investigate and prosecute individual perpetrators, and will those proceedings meet international standards of independence and fairness?"}},
    {status:"open",q:{en:"How will reparations be calculated for survivors who lack identity or property documents, and who will administer the process?"}},
    {status:"open",q:{en:"Will the judgment improve conditions for safe, voluntary and dignified return of Rohingya refugees with citizenship and protection from discrimination?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"gaza-ceasefire-aid-hostages-reconstruction", added:"2026-12-09", uid:"TN-2026-090",
  slug:"gaza-ceasefire-hostages-humanitarian-aid-governance-reconstruction", scope:"world", place:{en:"Gaza Strip and Israel",ta:"காசா மற்றும் இஸ்ரேல்"}, status:"ongoing",
  title:{en:"Gaza ceasefire: hostages returned, but aid, governance and reconstruction remain unfinished"},
  summary:{en:"The ceasefire that took effect on 10 October 2025 ended large-scale hostilities and enabled the return of all remaining Israeli hostages and their remains by 26 January 2026. The UN Security Council endorsed the Comprehensive Plan for Gaza in Resolution 2803 in November 2025, envisaging a transitional Palestinian technocratic administration, an international stabilisation force, disarmament and phased reconstruction. The Board of Peace's May 2026 report said the ceasefire had held despite frequent violations, but the 15-point roadmap was not finalised and the National Committee for the Administration of Gaza had not assumed control. A September UN report said the committee and stabilisation force had still not entered Gaza and that around two-thirds of the territory remained inaccessible or severely restricted. OCHA's 3 December report described severe winter shelter, fuel and humanitarian funding gaps. In December, the Board of Peace said an international force might enter within 30–60 days, but reconstruction had not begun. The ceasefire has not yet delivered a stable political or humanitarian settlement."},
  notice:{en:"The return of all hostages is a completed milestone, but it does not mean the ceasefire plan is fully implemented. The UN reports continued violations and restrictions by multiple parties. Humanitarian figures are attributed to OCHA, UN agencies and local authorities as stated in each report. The proposed international force, transitional administration and reconstruction arrangements remain plans until deployed and operating on the ground."},
  nextStepText:{en:"Track whether the international stabilisation force is formally approved and deployed, whether the Palestinian technocratic committee enters Gaza and assumes civilian services, whether access restrictions and aid bottlenecks ease, and whether a monitored withdrawal and reconstruction schedule is agreed. The immediate test is measurable delivery of shelter, fuel, water, health care and safe humanitarian access."},
  updates:[
    {n:1,date:"2025-09-29",type:"document",text:{en:"The United States announced a Comprehensive Plan to End the Gaza Conflict, including a ceasefire, hostage and detainee exchanges, a transitional governance arrangement, an international stabilisation force and a reconstruction framework. The plan required agreement and implementation by the parties."},sources:[COMING_UP_S12.gazaPlan]},
    {n:2,date:"2025-10-10",type:"event",text:{en:"A ceasefire took effect in Gaza under the first phase of the Comprehensive Plan. The agreement provided for the return of hostages, release of Palestinian detainees and increased humanitarian assistance. Large-scale hostilities diminished, but the ceasefire remained subject to violations and unresolved implementation issues."},sources:[COMING_UP_S12.gazaBoard,COMING_UP_S12.gazaUNSCO]},
    {n:3,date:"2025-10-13",type:"event",text:{en:"The last living hostage was returned to Israel under the agreement. The return of deceased hostages continued through a separate identification and transfer process."},sources:[COMING_UP_S12.gazaBoard,COMING_UP_S12.gazaOCHA]},
    {n:4,date:"2025-11-17",type:"document",text:{en:"The UN Security Council adopted Resolution 2803, endorsing the Comprehensive Plan and welcoming the establishment of a Board of Peace as a transitional administration, a Palestinian technocratic committee for civilian governance and an international stabilisation force. The resolution called on all parties to implement the plan in good faith and without delay."},sources:[COMING_UP_S12.gazaPlan]},
    {n:5,date:"2026-01-26",type:"event",text:{en:"The remains of the final deceased hostage were recovered and returned to Israel, completing the hostage-return operation under the agreement. The International Committee of the Red Cross said its release and transfer operations had been completed. This did not resolve the remaining governance, security and reconstruction obligations."},sources:[COMING_UP_S12.gazaBoard]},
    {n:6,date:"2026-05-15",type:"document",text:{en:"The Board of Peace submitted its first report on implementation of Resolution 2803. It said the ceasefire had held despite serious and frequent violations, the hostage crisis was fully resolved, and discussions on a 15-point roadmap were continuing. The report said the National Committee for the Administration of Gaza had not yet assumed governance functions and reconstruction remained conditional on security and decommissioning steps."},sources:[COMING_UP_S12.gazaBoard]},
    {n:7,date:"2026-09-01",type:"document",text:{en:"The UN Special Coordinator's September report said the National Committee for the Administration of Gaza had not been able to enter the Strip, the international stabilisation force had not deployed, and around two-thirds of Gaza remained inaccessible or subject to severe restrictions. It said large-scale reconstruction could not begin before debris clearance, explosive-hazard surveys and restoration of essential services."},sources:[COMING_UP_S12.gazaUNSCO]},
    {n:8,date:"2026-12-03",type:"document",text:{en:"OCHA's humanitarian report said nearly 295,000 households needed winter shelter assistance, while only about 10% of the estimated funding requirement had been covered by assistance delivered as of 25 November. It also warned that fuel shortages threatened water and health services and that humanitarian access and funding remained severely constrained."},sources:[COMING_UP_S12.gazaOCHA]},
    {n:9,date:"2026-12-05",type:"reaction",text:{en:"The head of the Board of Peace told the Associated Press that an international stabilisation force could enter Gaza within 30–60 days, subject to Israeli approval, and that training for a vetted Palestinian police force was expected to begin in Egypt. He acknowledged delays and said reconstruction had not begun. These were expectations and proposed steps, not confirmation that the force had deployed."},sources:[COMING_UP_S12.gazaAP]}
  ],
  questions:[
    {status:"open",q:{en:"Has the international stabilisation force received the required approvals and deployed, and what countries have committed personnel?"}},
    {status:"open",q:{en:"When will the Palestinian technocratic committee enter Gaza and assume responsibility for civilian administration and services?"}},
    {status:"open",q:{en:"What verified progress has been made on humanitarian access, winter shelter, fuel, water, health care and reopening crossings?"}},
    {status:"open",q:{en:"What is the agreed sequence for disarmament, Israeli withdrawal, debris clearance and reconstruction, and who will monitor compliance?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k13.js ---- */
/* Final researched batch from Coming Up: shortlist items 97–100.
   Checked through 9 December 2026. Negotiating contacts are not treated as a peace
   agreement; Sri Lankan provincial-election delays are separated from the broader
   devolution question; IMF staff-level agreement is distinguished from Board approval;
   and Tamil Nadu coastal protection allocations are compared with actual disbursement
   and project implementation evidence. */
var COMING_UP_S13 = {
  ukraineCommons:{n:"UK House of Commons Library — Ukraine: A new push for peace (23 November 2026)",u:"https://commonslibrary.parliament.uk/research-briefings/cbp-12198/"},
  ukraineEU:{n:"European Council — EU, E5, NATO and Ukraine statement after peace and security consultation (4 December 2026)",u:"https://www.consilium.europa.eu/en/press/press-releases/2026/12/04/statement-by-the-eu-e5-nato-and-ukraine-on-todays-ukraine-peace-and-security-consultation/"},
  ukraineRFERL:{n:"Radio Free Europe/Radio Liberty — Peace push stalls; no new talks scheduled before year-end (8 December 2026)",u:"https://www.rferl.org/a/ukraine-peace-washington-skeptical-putin/33915408.html"},
  slPCParliament:{n:"Parliament of Sri Lanka — Select Committee on Provincial Council election system and legal amendments",u:"https://www.parliament.lk/en/business-of-parliament/committees/733"},
  slPCDaily:{n:"Daily News — Government says provincial elections cannot proceed before electoral-system and delimitation laws are passed (8 December 2026)",u:"https://dailynews.lk/2026/12/08/politics/1055565/parliament-152/"},
  slPCITAK:{n:"Jaffna Monitor — ITAK urges provincial elections first and reforms later (27 October 2026)",u:"https://www.jaffnamonitor.com/featured/hold-provincial-elections-first-reform-later-itak-tells-parliamentary-panel/"},
  slPCBill:{n:"Parliament of Sri Lanka — Provincial Councils Elections (Amendment) Bill, first reading 5 June 2025",u:"https://www.parliament.lk/en/business-of-parliament/acts-bills"},
  slIMF7:{n:"International Monetary Fund — Sri Lanka 2026 Article IV Consultation and Seventh EFF Review, Country Report 26/298 (2 December 2026)",u:"https://www.elibrary.imf.org/view/journals/002/2026/298/002.2026.issue-298-en.xml"},
  slIMFRFI:{n:"International Monetary Fund — Emergency US$206 million support after Cyclone Ditwah (19 December 2025)",u:"https://www.imf.org/en/news/articles/2025/12/19/pr-25436-sri-lanka-imf-approves-us-206-million-in-emergency-financial-support"},
  slADB:{n:"Sri Lanka Cabinet Office — US$200 million ADB Post-Cyclone Ditwah Reconstruction and Livelihoods Support Project (15 June 2026)",u:"https://www.cabinetoffice.gov.lk/cab/index.php?Itemid=49&dID=14012&id=16&lang=en&option=com_content&view=article"},
  slIMFStaff:{n:"International Monetary Fund — Staff-level agreement on seventh EFF review (4 October 2026)",u:"https://www.imf.org/en/news/articles/2026/10/04/pr26318-sri-lanka-imf-reaches-sla-on-7th-review-under-the-eff"},
  slCBSL:{n:"Central Bank of Sri Lanka — IMF staff statement on economic performance and risks (September 2026)",u:"https://www.cbsl.gov.lk/en/node/20910"},
  slReuters:{n:"Reuters — IMF approves US$340 million programme funding for Sri Lanka (2 December 2026)",u:"https://www.reuters.com/world/asia-pacific/imf-approves-340-million-program-funding-sri-lanka-2026-12-02/"},
  coastRS:{n:"Rajya Sabha, Ministry of Jal Shakti — Assessment of coastal erosion in Tamil Nadu (30 March 2026)",u:"https://sansad.in/getFile/annex/270/AU4079_n8pIla.pdf?source=pqars"},
  coastSHORE:{n:"Tamil Nadu Coastal Restoration Mission — TN-SHORE project scope, financing and implementation period",u:"https://tamilnaducoastalmission.in/projects-schemes"},
  coastWB:{n:"World Bank — Coastal resilience and blue-economy programme for Tamil Nadu and Karnataka (10 September 2025)",u:"https://www.worldbank.org/en/news/press-release/2025/09/10/new-world-bank-program-to-protect-indian-coastline-provide-more-jobs-for-100-000-people-in-states-of-tamil-nadu-and-karn"},
  coastMangrove:{n:"Government of Tamil Nadu — G.O.(Ms) No.82, Mangrove Restoration and Coastal Bio-shield Phase II (16 September 2026)",u:"https://www.tamilnadudata.org/government/government-orders/2026-env-ms-82/"},
  coastTender:{n:"Tamil Nadu Green Climate Company — TN-SHORE supervision consultancy tender for conservation centres (6 February 2026)",u:"https://tngcc.tn.gov.in/wp-content/uploads/2026/02/SupervisionConsultancyNIT.pdf"}
};

STORIES.push({
  id:"russia-ukraine-peace-talks-security-guarantees", added:"2026-12-09", uid:"TN-2026-091",
  slug:"russia-ukraine-peace-talks-ceasefire-territory-security-guarantees", scope:"world", place:{en:"Ukraine and Russia",ta:"உக்ரைன் மற்றும் ரஷ்யா"}, status:"ongoing",
  title:{en:"Russia–Ukraine peace talks: renewed diplomacy, unresolved territory and no new round scheduled"},
  summary:{en:"US-brokered efforts to end Russia's war against Ukraine resumed in September 2026 and led to trilateral talks between US, Ukrainian and Russian officials in the United Arab Emirates on 10–11 November. US envoys met President Vladimir Putin in Moscow on 12 November and President Volodymyr Zelenskyy in Dublin on 13 November. The talks produced limited progress, with territory and post-war security guarantees remaining major obstacles. On 4 December, the EU, E5, NATO and Ukraine said they were ready for substantive talks with Russia and urged Moscow to agree to a date. On 8 December, RFE/RL reported that no further round was scheduled before the end of the year, although US officials were still consulting on security arrangements. No ceasefire or peace agreement has been reached."},
  notice:{en:"A negotiating meeting, draft proposal or statement of readiness is not a ceasefire or peace agreement. The parties continue to disagree over territory, security guarantees and the future European security framework. The October 2026 local ceasefire in Oleshky was a limited humanitarian arrangement and should not be described as a national ceasefire. Statements by anonymous officials are attributed to the reporting source."},
  nextStepText:{en:"Track whether Russia accepts a date and format for the next round, whether the United States and European partners agree on enforceable security guarantees, and whether Ukraine and Russia move from technical discussions to a formal ceasefire proposal. The key test is a verifiable cessation of hostilities and an agreed monitoring mechanism."},
  updates:[
    {n:1,date:"2026-09-05",type:"event",text:{en:"US special envoy Steve Witkoff met Russian officials in Moscow as Washington renewed efforts to restart negotiations. The meeting was followed by separate engagement with Ukrainian officials, but reports described little progress towards a settlement."},sources:[COMING_UP_S13.ukraineCommons]},
    {n:2,date:"2026-10-23",type:"document",text:{en:"Russia and Ukraine agreed to a limited ceasefire in the town of Oleshky to permit humanitarian assistance and evacuation, with the arrangement due to begin on 27 October. President Zelenskyy said technical-level talks involving the United States, Russia and Ukraine were expected in November. The local arrangement did not constitute a national ceasefire."},sources:[COMING_UP_S13.ukraineCommons]},
    {n:3,date:"2026-11-10",type:"event",text:{en:"US, Russian and Ukrainian officials held two days of trilateral talks in the United Arab Emirates. The discussions were described as constructive but made limited progress, with territory and post-war security guarantees among the unresolved issues."},sources:[COMING_UP_S13.ukraineCommons]},
    {n:4,date:"2026-11-12",type:"event",text:{en:"US envoys Steve Witkoff and Jared Kushner met President Vladimir Putin in Moscow after the UAE talks. The discussions addressed the US peace proposal and Russia's conditions for a settlement. No agreement was announced."},sources:[COMING_UP_S13.ukraineCommons]},
    {n:5,date:"2026-11-13",type:"event",text:{en:"President Zelenskyy met US envoys on the sidelines of the European Political Community summit in Dublin. The talks followed the UAE and Moscow meetings and focused on the terms of a possible settlement and security arrangements."},sources:[COMING_UP_S13.ukraineCommons]},
    {n:8,date:"2026-12-04",type:"document",text:{en:"The EU, France, Germany, Italy, Poland, the United Kingdom, Ukraine and NATO said they were ready for peace talks with Russia and called for talks to begin at envoy level with a structured agenda. They said post-war security guarantees were essential to a comprehensive settlement and urged Russia to agree on a date."},sources:[COMING_UP_S13.ukraineEU]},
    {n:7,date:"2026-12-08",type:"document",text:{en:"RFE/RL reported that no new round of talks was scheduled before the end of 2026, citing US and European officials. Kremlin spokesman Dmitry Peskov said it was too early to call the process stalled, while US envoy Jared Kushner said security consultations with European partners would continue in Brussels."},sources:[COMING_UP_S13.ukraineRFERL]}
  ],
  questions:[
    {status:"open",q:{en:"Will Russia agree to the next round of talks and accept a structured agenda with Ukraine and European participation?"}},
    {status:"open",q:{en:"What territory, security guarantees and sequencing of ceasefire obligations remain the main points of disagreement?"}},
    {status:"open",q:{en:"Will the US and European partners publish a binding security-guarantee framework, including monitoring and response mechanisms?"}},
    {status:"open",q:{en:"Can the limited humanitarian ceasefire arrangements be expanded into a nationwide, independently monitored cessation of hostilities?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sri-lanka-provincial-council-elections-tamil-devolution", added:"2026-12-09", uid:"TN-2026-092",
  slug:"sri-lanka-provincial-council-elections-13th-amendment-tamil-devolution", scope:"world", place:{en:"Sri Lanka",ta:"இலங்கை"}, status:"ongoing",
  title:{en:"Sri Lanka provincial council elections: legal deadlock delays polls and Tamil devolution"},
  summary:{en:"Sri Lanka's nine Provincial Councils were created under the 13th Amendment in 1987 as a framework for devolving powers, including to the Tamil-majority Northern and Eastern Provinces. The councils' elected terms expired between 2017 and 2019, and all nine have since been administered by presidentially appointed governors. A 2017 amendment changed the electoral system to a mixed proportional model requiring new delimitation, but Parliament rejected the delimitation report in 2018 and no replacement has been approved. A parliamentary select committee is now examining how elections can be held. In October 2026, Tamil party ITAK urged the government to hold elections under the previous proportional system first and reform later. On 8 December, a government MP said polls could not legally proceed until Parliament passes the necessary electoral framework and completes delimitation. The committee's mandate runs to 17 December 2026. The delay leaves a central institution of Tamil devolution without elected representatives."},
  notice:{en:"The 13th Amendment and Provincial Councils are not the same as full federalism or statehood. The current legal obstacle arises from the 2017 electoral-system amendment and the unfinished delimitation process. Government statements that elections will be held are not a date or a completed legal change. The 8 December statement reflects the government's position on the legal prerequisites; opposition parties dispute whether elections can be held under the previous system while reforms are prepared."},
  nextStepText:{en:"Track the select committee's report and any bill to restore the earlier proportional representation system or complete delimitation. The key milestones are enactment of the required amendments, publication of a lawful election timetable and actual polling in all nine provinces, including the Northern and Eastern Provinces."},
  updates:[
    {n:1,date:"1987-11-14",type:"document",text:{en:"The 13th Amendment to Sri Lanka's Constitution created Provincial Councils and provided for devolution of specified powers to provincial administrations. The framework followed the Indo-Sri Lanka Accord and was intended to provide local self-government, including in Tamil-majority areas."},sources:[COMING_UP_S13.slPCParliament]},
    {n:2,date:"2017-09-21",type:"document",text:{en:"Parliament passed the Provincial Councils Elections (Amendment) Act No. 17 of 2017, introducing a mixed proportional representation system and requiring new ward delimitation. The delimitation process later became a legal and political obstacle to holding elections."},sources:[COMING_UP_S13.slPCParliament]},
    {n:3,date:"2018-08-28",type:"document",text:{en:"Parliament rejected the delimitation committee's report. No replacement report was approved, leaving the legal framework required for the new mixed system incomplete. The provincial councils' elected terms subsequently expired between 2017 and 2019."},sources:[COMING_UP_S13.slPCParliament]},
    {n:4,date:"2025-06-05",type:"document",text:{en:"The government presented the Provincial Councils Elections (Amendment) Bill for its first reading, beginning a renewed attempt to address the legal and electoral-system issues. The bill and the select committee process had not yet resulted in elections."},sources:[COMING_UP_S13.slPCBill,COMING_UP_S13.slPCParliament]},
    {n:5,date:"2026-10-27",type:"reaction",text:{en:"Ilankai Tamil Arasu Kachchi told the parliamentary select committee that provincial elections should be held immediately under the earlier proportional representation system, with electoral reforms completed before the next election. The party warned that fresh delimitation could delay the polls further. The committee's mandate was extended to 17 December."},sources:[COMING_UP_S13.slPCITAK,COMING_UP_S13.slPCParliament]},
    {n:6,date:"2026-12-08",type:"document",text:{en:"A government MP told Parliament that the government would not postpone elections but that polls could not legally proceed until the electoral-system law was amended and constituency delimitation completed. The select committee was still working on the legal framework and no election date had been announced."},sources:[COMING_UP_S13.slPCDaily,COMING_UP_S13.slPCParliament]}
  ],
  questions:[
    {status:"open",q:{en:"Will the select committee submit its report by 17 December 2026, and will it recommend elections under the old proportional system or the 2017 mixed system?"}},
    {status:"open",q:{en:"Will Parliament pass an amendment that removes the delimitation deadlock, and what will be the election timetable?"}},
    {status:"open",q:{en:"When will the Northern and Eastern Provincial Councils regain elected representatives and the ability to exercise devolved powers?"}},
    {status:"open",q:{en:"Will the government implement the full range of powers under the 13th Amendment, including police and land powers, or propose a narrower devolution arrangement?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sri-lanka-imf-recovery-debt-restructuring", added:"2026-12-09", uid:"TN-2026-093",
  slug:"sri-lanka-economic-recovery-imf-seventh-review-debt-cyclone", scope:"world", place:{en:"Sri Lanka",ta:"இலங்கை"}, status:"ongoing",
  title:{en:"Sri Lanka's recovery: IMF releases US$340 million, but debt and cyclone risks remain"},
  summary:{en:"Sri Lanka's economy has continued to recover from its 2022 financial crisis under the IMF's 48-month Extended Fund Facility. On 2 December 2026, the IMF Executive Board completed the seventh review and released about US$340 million, taking total disbursements under the programme to approximately US$2.7 billion. IMF staff reported 4.2% year-on-year growth in the second quarter of 2026 and reserves of US$6.9 billion at the end of August, while warning that inflation had risen and debt-sustainability risks remained high. The 2027 budget accommodates reconstruction after Cyclone Ditwah, but the IMF has called for fiscal discipline, targeted support and continued structural reforms. Debt restructuring is described as largely completed, not as an end to all debt risks. This tracker follows programme conditions, household recovery, public debt, inflation, reserves and post-cyclone reconstruction."},
  notice:{en:"An IMF staff-level agreement is not the same as Executive Board approval; the seventh review was formally completed on 2 December 2026. IMF disbursement is financing under a programme, not a grant or proof that living standards have recovered. GDP growth, reserves and fiscal balances are macroeconomic indicators and do not show how recovery is distributed across households. Debt restructuring being 'largely completed' does not mean debt sustainability risks have disappeared."},
  nextStepText:{en:"Track the 2027 budget's primary-surplus target, actual cyclone reconstruction spending, inflation and household purchasing power, reserve accumulation, and completion of outstanding debt-restructuring agreements. Compare programme targets with realised outcomes and social-protection coverage, not only with the IMF's review approval."},
  updates:[{n:1,date:"2023-03-20",type:"document",text:{en:"The IMF Executive Board approved a 48-month Extended Fund Facility for Sri Lanka worth SDR 2.3 billion, approximately US$3 billion, to support macroeconomic stability, debt restructuring and governance reforms after the country's financial crisis."},sources:[COMING_UP_S13.slIMFStaff]},
    {n:2,date:"2025-11-28",type:"event",text:{en:"Cyclone Ditwah made landfall in Sri Lanka, causing severe flooding, landslides and extensive damage to homes, roads, railways, irrigation systems and livelihoods. The disaster created major reconstruction needs and forced the IMF to reassess how the Extended Fund Facility should support recovery."},sources:[COMING_UP_S13.slIMFRFI]},
    {n:3,date:"2025-12-19",type:"document",text:{en:"The IMF Executive Board approved emergency financing of about US$206 million under the Rapid Financing Instrument to address urgent balance-of-payments and fiscal pressures caused by Cyclone Ditwah. The IMF deferred the then-pending EFF review while the disaster's economic impact was assessed."},sources:[COMING_UP_S13.slIMFRFI]},
    {n:4,date:"2026-06-15",type:"document",text:{en:"Sri Lanka's Cabinet approved negotiations for a US$200 million Asian Development Bank facility for post-cyclone reconstruction and livelihoods. The proposed project covers damaged roads, irrigation systems, housing and livelihood restoration."},sources:[COMING_UP_S13.slADB]},
    {n:5,date:"2026-10-04",type:"document",text:{en:"IMF staff reached a staff-level agreement on the seventh review. Staff reported that the economy had expanded by 4.2% year-on-year in the second quarter of 2026, reserves had reached US$6.9 billion at the end of August, and debt restructuring was largely completed. The agreement remained subject to Executive Board approval and completion of financing assurances."},sources:[COMING_UP_S13.slIMFStaff,COMING_UP_S13.slCBSL]},
    {n:6,date:"2026-12-02",type:"document",text:{en:"The IMF Executive Board completed the seventh review and approved the release of about US$340 million. Total disbursements under the EFF programme rose to approximately US$2.7 billion. The IMF welcomed continued reform progress but warned that risks from the Middle East war, global trade uncertainty and El Niño remained significant."},sources:[COMING_UP_S13.slIMF7,COMING_UP_S13.slReuters]},
    {n:7,date:"2026-12-04",type:"document",text:{en:"The IMF reiterated that Sri Lanka's debt restructuring was largely completed but that debt-sustainability risks remained high. It supported a 2027 fiscal expansion for post-cyclone reconstruction, while calling for a primary surplus, cost-recovery energy pricing, stronger social safety nets and better execution of public investment."},sources:[COMING_UP_S13.slIMF7]},
    {n:8,date:"2026-12-09",type:"document",text:{en:"The latest IMF review confirms the programme remains on track for its seventh review, but it does not establish that household hardship, public debt exposure or reconstruction needs have been resolved. The next test is implementation of the 2027 budget and measurable recovery after Cyclone Ditwah."},sources:[COMING_UP_S13.slIMF7,COMING_UP_S13.slCBSL]}  ],
  questions:[
    {status:"open",q:{en:"Did Sri Lanka meet the seventh-review performance criteria, and what structural benchmarks remain incomplete?"}},
    {status:"open",q:{en:"How much of the 2027 budget's reconstruction allocation will be spent on Cyclone Ditwah recovery, and how will procurement be audited?"}},
    {status:"open",q:{en:"How are inflation, food prices, real wages and poverty changing for lower-income households despite GDP growth?"}},
    {status:"open",q:{en:"What debt-restructuring agreements remain incomplete, and how sensitive is debt sustainability to exchange-rate, energy and climate shocks?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"tamil-nadu-coastal-erosion-climate-funds-implementation", added:"2026-12-09", uid:"TN-2026-094",
  slug:"tamil-nadu-coastal-erosion-climate-funds-world-bank-tn-shore", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu coastal erosion: climate funding, protection works and the gap between allocation and delivery"},
  summary:{en:"A National Centre for Coastal Research study for 1990–2022 found that 39.23% of Tamil Nadu's coastline was affected by erosion, while 20.18% experienced accretion and 40.59% remained stable. The State identified nine coastal districts as highly vulnerable. A March 2026 Rajya Sabha answer disclosed ₹303.94 crore allocated for coastal protection works during 2022–23 to 2024–25, of which ₹292.07 crore was released across four listed projects, mainly at the Cooum mouth, Ennore Creek, Kanyakumari and Thoothukudi. Separately, the World Bank approved the ₹1,675 crore TN-SHORE programme for 2025–2031, with 70% World Bank financing and 30% State contribution. In September 2026, Tamil Nadu sanctioned a further phase of mangrove restoration, including ₹12.53 crore in financial sanction for 2026–27 and a five-year plan for 2,500 hectares. The key question is whether funding produces measurable shoreline resilience, habitat restoration and protection for fishing communities, rather than only project announcements."},
  notice:{en:"The 39.23% erosion figure is a shoreline-change assessment for 1990–2022; it is not a measure of annual erosion or the percentage of residents at risk. The ₹303.94 crore figure covers specified coastal-protection works reported by the State for 2022–23 to 2024–25; it is not the full TN-SHORE climate-finance envelope. The World Bank's programme financing includes ecosystem conservation, livelihoods and pollution management, not only hard coastal defence. Administrative sanction and financial sanction are not proof that mangroves have been planted or works completed."},
  nextStepText:{en:"Publish project-wise TN-SHORE disbursements, contract awards, physical progress and independent shoreline-monitoring results. Verify the 2,500-hectare mangrove target by district, survival rates and maintenance, and assess whether protection works reduce erosion without transferring it to neighbouring stretches. Track the share of funds reaching vulnerable fishing communities and locally led adaptation."},
  updates:[
    {n:1,date:"2026-03-30",type:"document",text:{en:"The National Centre for Coastal Research's shoreline assessment for 1990–2022 found 39.23% of Tamil Nadu's coastline was eroding, 20.18% was accreting and 40.59% was stable. The State identified Chennai, Chengalpattu, Cuddalore, Mayiladuthurai, Nagapattinam, Ramanathapuram, Thoothukudi, Tirunelveli and Kanyakumari as highly vulnerable districts."},sources:[COMING_UP_S13.coastRS]},
    {n:2,date:"2025-09-10",type:"document",text:{en:"The World Bank approved the Strengthening Coastal Resilience and the Economy (SHORE) programme for Tamil Nadu and Karnataka. The first phase provides US$212.64 million in World Bank financing, with Tamil Nadu's component focused on coastal protection, ecosystem restoration, livelihoods and marine plastic pollution. The programme aims to benefit coastal communities and restore seascapes."},sources:[COMING_UP_S13.coastWB]},
    {n:3,date:"2025-12-01",type:"document",text:{en:"The World Bank and Tamil Nadu signed the project agreement for Loan 9860-IN. The project agreement set out the State's implementation responsibilities and environmental and social commitments. This formalised the financing arrangements but did not mean all project funds had already been disbursed."},sources:[COMING_UP_S13.coastSHORE]},
    {n:4,date:"2026-02-06",type:"document",text:{en:"Tamil Nadu Green Climate Company issued a request for proposals to supervise construction of the Sea Turtle Conservation Centre, International Dugong Conservation Centre, Mangrove Conservation Centre and International Bird Conservation Centre under TN-SHORE. The tender is evidence of procurement and implementation activity, not proof that the facilities are complete."},sources:[COMING_UP_S13.coastTender]},
    {n:5,date:"2026-03-30",type:"document",text:{en:"A Rajya Sabha answer disclosed ₹303.94 crore allocated for specified coastal-protection works during 2022–23 to 2024–25 and ₹292.07 crore released. The annexure listed ₹70 crore for Cooum-mouth training walls, ₹156 crore for Ennore Creek training walls, ₹69.03 crore allocated and ₹61.12 crore released in Kanyakumari, and ₹8.91 crore allocated and ₹4.95 crore released in Thoothukudi. These are project-specific coastal works, not the TN-SHORE programme's total financing."},sources:[COMING_UP_S13.coastRS]},
    {n:6,date:"2026-09-16",type:"document",text:{en:"Tamil Nadu issued G.O.(Ms) No.82 approving Phase II of the Mangrove Restoration and Coastal Bio-shield programme for 2026–27 to 2030–31. The five-year action plan has an estimated cost of ₹39.47 crore, with ₹12.53 crore sanctioned for 2026–27. It targets restoration and afforestation over 2,500 hectares in eight districts under TN-SHORE and the Green Tamil Nadu Mission. Sanction is not evidence that the full area has already been restored."},sources:[COMING_UP_S13.coastMangrove]},
    {n:9,date:"2026-12-09",type:"document",text:{en:"The Tamil Nadu Coastal Restoration Mission continues to list TN-SHORE as a six-year, ₹1,675 crore programme, financed 70% by the World Bank and 30% by the State. Public project pages describe the programme's focus and financing, but a complete project-wise disbursement and outcome dashboard was not located. The key accountability gap is whether funding and tenders are translating into durable protection and restored habitats."},sources:[COMING_UP_S13.coastSHORE,COMING_UP_S13.coastWB,COMING_UP_S13.coastTender]}
  ],
  questions:[
    {status:"open",q:{en:"How much of the ₹1,675 crore TN-SHORE envelope has been disbursed, contracted and spent as of December 2026?"}},
    {status:"open",q:{en:"Which of the nine highly vulnerable districts have completed shoreline-management plans and funded protection works?"}},
    {status:"open",q:{en:"Has the 2,500-hectare mangrove restoration programme started on the ground, and what are the district-wise planting and survival rates?"}},
    {status:"open",q:{en:"Do independent shoreline measurements show that completed training walls and other works reduce erosion without shifting it to adjacent villages?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k2.js ---- */
/* Second researched batch from the Coming Up list.
   Checked through 9 December 2026. Shortlist numbers are editorial references,
   not permanent story IDs. Court outcomes are recorded separately from allegations. */

var COMING_UP_S2 = {
  sopPIL:{n:"The New Indian Express — Tamil Nadu government says SOP on political criticism and social-media posts is under formulation (11 November 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/11/sop-for-dealing-with-political-criticism-and-social-media-posts-under-formulation-tn-govt-tells-madras-hc"},
  cyberStay:{n:"The New Indian Express — Madras High Court stays cybercrime notice seeking removal of 18 posts (14 May 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/May/14/atrocious-sc-stays-madras-hc-order-against-tirupattur-tvk-mla-in-one-vote-win-row"},
  sudhaBail:{n:"The Indian Express — Madras High Court grants bail to DMK councillor D Sudha in CM speech case (3 November 2026)",u:"https://indianexpress.com/article/legal-news/madras-high-court-bail-dmk-leader-cm-abuse-cops-serve-state-not-party-10948341/"},
  sudhaOrder:{n:"Madras High Court order in Crl.O.P. No.30986 of 2026, D Sudha v State (2 November 2026)",u:"https://www.livelaw.in/pdf_upload/2026/11/03/sudha-v-state-709569.pdf"},
  udhayArrest:{n:"The Indian Express — Udhayanidhi Stalin held over remarks about Chief Minister Vijay, released on station bail (5 August 2026)",u:"https://indianexpress.com/article/political-pulse/udhayanidhi-stalin-arrest-tvk-dmk-remarks-on-tamil-nadu-cm-vijay-10818053/lite/"},
  sopLiveLaw:{n:"LiveLaw — Madras High Court seeks DGP reply on safeguards for political criticism and online speech (11 November 2026)",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-plea-uniform-police-safeguard-political-criticism-reply-sought-558076"},
  speechGuidelines:{n:"Theeran Thirumurugan @ Thirumurugan v State of Tamil Nadu — Madras High Court judgment (20 November 2026), reported judgment text",u:"https://www.casemine.com/judgement/in/6b005dd4cda4e00daa26d796?locale=en_IN"},
  markandayanArrest:{n:"The Indian Express — DMK MLA G V Markandeyan arrested over speech against Chief Minister (20 July 2026)",u:"https://indianexpress.com/article/india/tamil-nadu-police-arrest-dmk-legislator-for-speech-threatening-cm-vijay-10794737/"},
  markandayanBail:{n:"The New Indian Express — Madras High Court grants bail to G V Markandeyan (3 August 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Aug/03/madras-high-court-grants-bail-to-vilathikulam-dmk-mla-markandayan-over-speech-against-tn-cm-vijay"},
  anithaArrest:{n:"The Indian Express — Anitha Radhakrishnan arrested after anticipatory bail plea rejected (3 July 2026)",u:"https://indianexpress.com/article/cities/chennai/dmk-mla-anitha-radhakrishnan-arrest-court-bail-remarks-chief-minister-vijay-10769588/"},
  mineralJudgment:{n:"Madras High Court judgment, 17 November 2026 (2026 MHC 4591), text reproduced by CDJ Law Journal",u:"https://cdjlawjournal.com/view_judgment1.php?id=1036542"},
  mineralNews:{n:"The New Indian Express — Madras High Court strikes down Tamil Nadu's inter-State mineral transport ban (18 November 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Nov/18/tn-govt-ban-on-inter-state-mineral-transport-unconstitutional-rules-madras-hc"},
  mineralAppeal:{n:"The New Indian Express — Tamil Nadu moves Supreme Court against High Court mineral transport ruling (6 December 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/06/mineral-transport-ban-tamil-nadu-moves-supreme-court-against-madras-hc-order"},
  quarryOrder:{n:"Madras High Court order in Malairaj v State of Tamil Nadu, Crl.O.P.(MD) No.27590 of 2026 (30 November 2026)",u:"https://www.livelaw.in/pdf_upload/2026/12/03/malairaj-v-the-state-715601.pdf"},
  quarryReport:{n:"LiveLaw — High Court quashes FIR against villagers protesting a stone quarry (3 December 2026)",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-protest-against-stone-quarry-environmental-clearance-not-offence-561074"},
  quarryWrit:{n:"SupremeToday — Malairaj order records pending challenge to quarry consent order, W.P.(MD) No.32207 of 2026",u:"https://supremetoday.ai/doc/judgement/INDMAD00000942015"}
};

STORIES.push({
  id:"tn-police-social-media-speech-sop",
  added:"2026-12-09",
  uid:"TN-2026-047",
  slug:"tamil-nadu-police-social-media-political-speech-guidelines",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"madurai",
  title:{en:"Tamil Nadu police action over social-media posts and political speech"},
  summary:{en:"A public-interest petition asked the Madras High Court to require uniform safeguards when police receive complaints about political criticism, satire and social-media posts. On 11 November 2026, the State told the Court that it was preparing a standard operating procedure (SOP). Separately, a Madurai Bench judgment dated 20 November set out operational safeguards for cases arising from social-media posts, including checks on complainant standing and whether the alleged offence is actually made out. The available record does not establish that a statewide police SOP has since been formally issued."},
  notice:{en:"A statement in court that an SOP is being prepared is not the same as a published Police Standing Order or circular. The November 20 judgment is a judicial order in a particular case; its directions should not be described as a government-issued SOP. The legal test depends on the offence alleged and the facts of each case."},
  nextStepText:{en:"The next checks are the DGP's compliance affidavit, the final order in the public-interest petition, any formally numbered police circular or SOP, and whether the November 20 safeguards are being followed in police-station practice."},
  updates:[
    {n:1,date:"2026-05-14",type:"court",text:{en:"The Madras High Court temporarily stayed a Cyber Crime Wing notice seeking removal of 18 X posts critical of TVK and its leader, Chief Minister C. Joseph Vijay. The interim order concerned the specific notice and petition before the Court; it was not a general prohibition on police action over online speech."},sources:[COMING_UP_S2.cyberStay]},
    {n:2,date:"2026-11-02",type:"court",text:{en:"The Madras High Court granted anticipatory bail to DMK councillor D. Sudha in a case arising from a speech about the Chief Minister. The order discussed the need for even-handed police action and the constitutional protection for political speech. Bail is not a final ruling on the FIR or a finding that all political speech is immune from prosecution."},sources:[COMING_UP_S2.sudhaBail,COMING_UP_S2.sudhaOrder]},
    {n:3,date:"2026-11-06",type:"document",text:{en:"Advocate H Syed Alim filed a public-interest petition seeking uniform safeguards for police stations, cybercrime units and investigating officers dealing with complaints about online posts, political criticism, satire and public speeches. The petition cited recent cases involving DMK MLA G V Markandeyan and party IT-wing activists Anbanandam and Vinoth Suriya Kumar. The claims about arbitrary police conduct are the petitioner's allegations, not findings made at the filing stage."},sources:[COMING_UP_S2.sopPIL]},
    {n:4,date:"2026-11-11",type:"court",text:{en:"The first bench of the Madras High Court issued notice to the authorities, including the Director General of Police, and gave the DGP two weeks to respond. The Additional Public Prosecutor told the Court that the State had begun formulating an SOP and that police authorities would consider the relevant issues, including platform rules. The Court also asked the State to set out the aspects being considered."},sources:[COMING_UP_S2.sopPIL,COMING_UP_S2.sopLiveLaw]},
    {n:5,date:"2026-11-20",type:"court",text:{en:"In Theeran Thirumurugan @ Thirumurugan v State of Tamil Nadu, the Madurai Bench set out operational guidelines for police and Judicial Magistrates dealing with proceedings based on social-media posts. The reported judgment text includes verification of whether a complainant is legally aggrieved in defamation-type complaints, preliminary scrutiny of the ingredients of alleged cognisable offences, and protection against mechanically invoking criminal law for harsh political criticism absent the required incitement or threat to public order. These are judicial directions in that case, not proof that the State has published its promised SOP."},sources:[COMING_UP_S2.speechGuidelines]}
  ],
  questions:[
    {status:"open",q:{en:"Did the DGP file the reply due after the 11 November hearing, and what did the Court direct next? The reply or final order has not been located for this tracker."}},
    {status:"open",q:{en:"Has the State published a numbered Police Standing Order, circular or SOP, and what is its exact text and effective date?"}},
    {status:"open",q:{en:"How are the November 20 judicial safeguards being applied by police stations and Magistrates in complaints about political speech and social-media posts?"}},
    {status:"open",q:{en:"What happened to the related petitions and the cases involving Anbanandam and Vinoth Suriya Kumar?"}}
  ],
  promises:[],documents:[],related:["tn-speeches-against-chief-minister-arrests"]
});

STORIES.push({
  id:"tn-speeches-against-chief-minister-arrests",
  added:"2026-12-09",
  uid:"TN-2026-048",
  slug:"tamil-nadu-arrests-speeches-against-chief-minister-case-outcomes",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"chennai",
  title:{en:"Arrests over speeches against Tamil Nadu Chief Minister: what happened in court?"},
  summary:{en:"Several DMK leaders faced arrest or other police action in 2026 over remarks about Chief Minister C. Joseph Vijay. Former minister Anitha R. Radhakrishnan was arrested in July after the Madras High Court rejected his anticipatory-bail plea. Vilathikulam MLA G. V. Markandeyan was arrested later that month and granted bail on 3 August. Deputy Chief Minister Udhayanidhi Stalin was arrested in a separate case on 4 August and released on station bail. These are separate proceedings; arrest and bail do not establish guilt. The final trial outcomes and current case status require further court records."},
  notice:{en:"The cases arose from separate speeches and complaints. The allegations and sections invoked differed. This tracker does not treat critical or offensive remarks as proven criminal conduct, and does not infer guilt from an arrest, a bail decision or a judge's comments during a bail hearing."},
  nextStepText:{en:"Obtain the FIRs, bail orders, charge sheets and subsequent docket entries for both cases. Confirm whether trials have begun, whether charges have been framed, and whether either case has been quashed, withdrawn or otherwise disposed of. Also verify the outcomes of the related cases against party IT-wing activists."},
  updates:[
    {n:1,date:"2026-06-23",type:"document",text:{en:"Authoor police registered a case against former minister and Tiruchendur MLA Anitha R. Radhakrishnan following a complaint alleging derogatory and provocative remarks about Chief Minister C. Joseph Vijay at a DMK public meeting on 20 June. The Indian Express reported that the case invoked Sections 352 and 353(2) of the Bharatiya Nyaya Sanhita. These are allegations in a complaint and FIR, not findings of guilt."},sources:[COMING_UP_S2.anithaArrest]},
    {n:2,date:"2026-07-03",type:"event",text:{en:"The Madras High Court dismissed Radhakrishnan's anticipatory-bail application after considering the speech transcript placed by the prosecution. Police arrested him later that day. The bail ruling addressed pre-arrest protection; it was not a trial verdict."},sources:[COMING_UP_S2.anithaArrest]},
    {n:3,date:"2026-07-20",type:"event",text:{en:"Police arrested Vilathikulam DMK MLA G. V. Markandeyan over a separate speech delivered at a public meeting in Kovilpatti on 18 July. Police alleged that the remarks included threats and inflammatory language directed at the Chief Minister. The arrest report described the complaint and police allegations; no conviction was reported."},sources:[COMING_UP_S2.markandayanArrest]},
    {n:5,date:"2026-08-04",type:"event",text:{en:"Police arrested Deputy Chief Minister and DMK leader Udhayanidhi Stalin in a separate case arising from remarks about the Chief Minister at a public meeting. The Indian Express reported that he was released on station bail. This was a separate proceeding from the cases against Anitha Radhakrishnan and G. V. Markandeyan; the arrest and release do not establish guilt or the final status of the case."},sources:[COMING_UP_S2.udhayArrest]},
    {n:4,date:"2026-08-03",type:"court",text:{en:"The Madras High Court granted Markandeyan bail. The conditions reported included an undertaking before the jurisdictional Magistrate not to repeat such conduct and daily reporting to the Thoothukudi District Crime Branch for two weeks, subject to an exemption during the Assembly session. Bail is not an acquittal; the criminal case was not reported as disposed of."},sources:[COMING_UP_S2.markandayanBail]}
  ],
  questions:[
    {status:"open",q:{en:"Was Anitha Radhakrishnan subsequently granted regular bail, and what are the exact conditions and current docket status?"}},
    {status:"open",q:{en:"Have charge sheets been filed and charges framed in either MLA's case? What are the next listed hearing dates?"}},
    {status:"open",q:{en:"Have the cases against Anbanandam and Vinoth Suriya Kumar reached a final outcome?"}},
    {status:"open",q:{en:"Have any of these proceedings been quashed or otherwise disposed of, and what reasons did the court give?"}}
  ],
  promises:[],documents:[],related:["tn-police-social-media-speech-sop"]
});

STORIES.push({
  id:"tn-interstate-mineral-transport-rule",
  added:"2026-12-09",
  uid:"TN-2026-049",
  slug:"tamil-nadu-mineral-transport-rule-high-court-supreme-court-appeal",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"chennai",
  title:{en:"Tamil Nadu's inter-State mineral transport ban: High Court ruling and Supreme Court appeal"},
  summary:{en:"The Madras High Court struck down Rule 3-A of Tamil Nadu's 2011 mineral transport rules on 17 November 2026 and quashed the temporary ban on transporting rough stones and aggregates to other States. The State subsequently filed a Special Leave Petition in the Supreme Court on 3 December, seeking to challenge the ruling and obtain a stay. The appeal means the dispute is not over; the High Court's ruling should not be described as the final outcome of the litigation."},
  notice:{en:"The case concerns a State rule restricting inter-State movement of minerals and the Director of Geology and Mining's temporary transport-ban orders. The High Court held Rule 3-A unconstitutional. Filing an SLP does not itself stay or reverse that judgment; only a Supreme Court order can grant interim relief or alter the position."},
  nextStepText:{en:"The next decisive documents are the Supreme Court SLP case number, admission or listing order, any notice to respondents, and any interim stay order. Also check whether the State has issued fresh rules or administrative directions consistent with the High Court judgment."},
  updates:[
    {n:1,date:"2026-07-09",type:"document",text:{en:"Tamil Nadu notified an amendment inserting Rule 3-A into the Tamil Nadu Prevention of Illegal Mining, Transportation and Storage of Minerals and Mineral Dealers' Rules, 2011, through G.O.Ms.No.15, Natural Resources Department. The provision empowered the Director of Geology and Mining to regulate transport of minerals to other States, including by temporary restrictions."},sources:[COMING_UP_S2.mineralJudgment]},
    {n:2,date:"2026-07-27",type:"document",text:{en:"The Director of Geology and Mining issued an order imposing a three-month restriction on transporting rough stones and construction aggregates to neighbouring States, with stated exceptions for Puducherry and Karaikal. The State later extended the restriction from 27 October. Quarry owners and crusher operators challenged both the rule and the transport-ban order."},sources:[COMING_UP_S2.mineralJudgment,COMING_UP_S2.mineralNews]},
    {n:3,date:"2026-11-17",type:"court",text:{en:"A Division Bench of the Madras High Court declared Rule 3-A unconstitutional and quashed the Director's 27 July order. The judgment held that the State had exceeded its authority in restricting inter-State movement of minerals under the legal provision relied upon. This removed the legal basis challenged in the petitions, subject to any further appellate orders."},sources:[COMING_UP_S2.mineralJudgment,COMING_UP_S2.mineralNews]},
    {n:4,date:"2026-12-03",type:"court",text:{en:"Tamil Nadu filed a Special Leave Petition in the Supreme Court challenging the High Court judgment and sought a stay. The filing was reported on 6 December. No Supreme Court stay or final decision is established by the sources currently available to this tracker."},sources:[COMING_UP_S2.mineralAppeal]}
  ],
  questions:[
    {status:"open",q:{en:"What is the Supreme Court SLP number, and has the Court issued notice, admitted the matter or listed it for hearing?"}},
    {status:"open",q:{en:"Has the Supreme Court granted any interim stay of the 17 November High Court judgment? A filing alone does not suspend the judgment."}},
    {status:"open",q:{en:"Has the State issued a fresh order or rule, and if so, does it comply with the High Court's reasoning on inter-State trade and legislative competence?"}},
    {status:"open",q:{en:"What has been the effect on quarry operators, construction-material supply and neighbouring States since the High Court ruling?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tn-stone-quarry-protest-permission-case",
  added:"2026-12-09",
  uid:"TN-2026-050",
  slug:"sivagangai-stone-quarry-protest-permission-case",
  scope:"tn",
  district:"sivagangai",
  status:"court",
  court:"madurai",
  title:{en:"Sivagangai stone quarry protest: criminal case quashed, permission challenge remains"},
  summary:{en:"Residents of Krishnapuram village in Sivagangai district protested against the opening of a stone quarry. A separate writ petition challenged the quarry's consent order, and the Madurai Bench recorded that an interim order had been granted on 16 November 2026. On 30 November, the High Court quashed the criminal FIR against the petitioner and the other villagers, holding that the brief environmental protest, in the circumstances recorded, could not be treated as a criminal offence. That ruling did not itself decide the validity of the quarry's permission."},
  notice:{en:"Two legal proceedings must be kept separate: W.P.(MD) No.32207 of 2026 challenges the quarry consent order; Crl.O.P.(MD) No.27590 of 2026 challenged the criminal case against protesters. The 30 November order quashed Crime No.85 of 2026 against all the named accused. It did not quash the quarry's environmental consent or finally determine whether the quarry may operate."},
  nextStepText:{en:"The key unresolved record is the next order in W.P.(MD) No.32207 of 2026: the authority that issued the consent, the environmental and pollution-control documents relied upon, the scope and duration of the 16 November interim order, and whether the consent has since been stayed, modified or upheld."},
  updates:[
    {n:1,date:"2026-11-16",type:"court",text:{en:"In W.P.(MD) No.32207 of 2026, Malairaj challenged the consent order permitting the stone quarry. The later criminal-case judgment records that the High Court had granted an interim order in this writ petition on 16 November. The full interim order and the exact terms of the restraint need to be checked before describing the quarry's operating status."},sources:[COMING_UP_S2.quarryWrit,COMING_UP_S2.quarryOrder]},
    {n:2,date:"2026-11-30",type:"court",text:{en:"In Crl.O.P.(MD) No.27590 of 2026, the Madurai Bench considered Crime No.85 of 2026 registered by S.S. Kottai police after a complaint that Malairaj and other villagers had objected to the quarry's opening. The Court noted that there was no allegation of public inconvenience or damage to public property and that the protesters had dispersed within minutes. It held that protesting against a quarry on environmental grounds could not, in those circumstances, be treated as a criminal offence."},sources:[COMING_UP_S2.quarryOrder]},
    {n:3,date:"2026-11-30",type:"court",text:{en:"The High Court quashed the FIR not only against Malairaj but also against the other accused, finding that continuing the proceedings would be an abuse of process. This disposes of the criminal case described in that order; it does not decide the separate writ challenge to the quarry consent."},sources:[COMING_UP_S2.quarryOrder,COMING_UP_S2.quarryReport]},
    {n:4,date:"2026-12-03",type:"reaction",text:{en:"LiveLaw reported the ruling and identified the matter as Malairaj v State of Tamil Nadu, Crl.O.P.(MD) No.27590 of 2026. The report confirms the distinction between the villagers' criminal case and their separate challenge to the quarry's consent order."},sources:[COMING_UP_S2.quarryReport]}
  ],
  questions:[
    {status:"open",q:{en:"What exactly did the 16 November interim order in W.P.(MD) No.32207 of 2026 restrain, and is it still in force?"}},
    {status:"open",q:{en:"Which authority issued the quarry consent order, on what date, and what environmental, pollution-control and local approvals supported it?"}},
    {status:"open",q:{en:"Has the writ petition challenging the quarry consent been heard further or finally decided?"}},
    {status:"open",q:{en:"Is the quarry currently operating, and have residents or regulators reported compliance, environmental monitoring or violations?"}}
  ],
  promises:[],documents:[],related:[]
});


/* ---- batch-k3.js ---- */
/* Third researched batch from Coming Up: shortlist items 47–50.
   Checked through 9 December 2026. Shortlist numbers are editorial references,
   not permanent story IDs. Allegations, official actions and verified outcomes
   are kept distinct. */
var COMING_UP_S3 = {
  sandED:{n:"Tamil Nadu DVAC Press Release No. 127 (6 November 2026)",u:"https://dvac.tn.gov.in/pdf/Press_Release/2026/06-11-2026%20-%20Search%20-%20Press%20Release-127%20-%20former%20Minister%20for%20Water%20Resource%20Dept%20Tr.Durai%20Murugan.pdf"},
  sandFIR:{n:"Tamil Nadu DVAC — FIR Crime No. 08/2026, Annexure B",u:"https://www.dvac.tn.gov.in/pdf/FIR/2026/08-2026%20SIC.pdf"},
  sandTNM:{n:"The News Minute — DVAC opens probe into alleged illegal sand mining (6 October 2026)",u:"https://www.thenewsminute.com/tamil-nadu/tamil-nadu-dvac-probes-alleged-rs-4700-crore-illegal-sand-mining-under-dmk-govt"},
  sandIE:{n:"The Indian Express — Anatomy of the alleged ₹1,427-crore sand mining case (19 November 2026)",u:"https://indianexpress.com/article/cities/chennai/tamil-nadu-dvac-fir-durai-murugan-rs-1427-crore-illegal-sand-mining-scam-10968586/"},
  templeJudgment:{n:"Madurai Bench of Madras High Court, Thangam Venkatesh v State of Tamil Nadu, W.P.(MD) No.30452/2026 (23 October 2026)",u:"https://cdjlawjournal.com/view_judgment1.php?id=1033624"},
  templePrecedent:{n:"Madurai Bench of Madras High Court, D. Senthilkumar v Government of Tamil Nadu, W.P.(MD) No.18485/2023 (30 January 2024), web copy",u:"https://www.livelaw.in/pdf_upload/senthilkumar-v-govt-of-tn-519266.pdf"},
  templeTNIE:{n:"The New Indian Express — High Court ruling on undertakings for non-Hindu visitors to Agamic temples (28 October 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Oct/28/non-hindus-cant-enter-agamic-temple-sans-signed-undertaking"},
  templeLiveLaw:{n:"LiveLaw — Report on Madras High Court's Agamic temple entry ruling (27 October 2026)",u:"https://www.livelaw.in/amp/high-court/madras-high-court/non-hindus-wearing-religious-markers-enter-agamic-temples-556233"},
  aroNov:{n:"The New Indian Express — Arohara slogans for Chief Minister and minister at Soorasamharam (17 November 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Nov/17/arogara-for-cm-minister-at-soorasamharam-fest-draws-ire-of-dmk-bjp"},
  aroCourt:{n:"Madras High Court, Theeran Thirumurugan v Principal Secretary, W.P.(MD) No.33688/2026 (order dated 24 November 2026; web copy uploaded 8 December)",u:"https://www.livelaw.in/pdf_upload/2026/12/08/theeran-thirumurugan-v-principal-secretary-to-govt-716455.pdf"},
  aroHindu:{n:"The Hindu report on disposal of the Arohara PIL (24 November 2026), reproduced by India News Live",u:"https://allpress.in/article/728f4718f044.html"},
  aroJan:{n:"Oneindia Tamil — Separate January 2026 complaint over political Arohara slogans at Tiruchendur",u:"https://tamil.oneindia.com/news/tuticorin/police-complaint-filed-against-youth-for-raising-arogara-for-vijay-slogan-inside-tiruchendur-templ-762296.html"},
  slideTNM:{n:"The News Minute — Residents' account and rehabilitation concerns after the Tiruvannamalai landslide (7 December 2024)",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/tiruvannamalai-landslide-residents-allege-delayed-response-and-focus-on-festival-over-rehab"},
  slideComp:{n:"DT Next — Compensation announced for families of the seven people killed (3 December 2024)",u:"https://www.dtnext.in/news/tamilnadu/udhay-announces-rs-5-lakh-to-kin-of-tiruvannamalai-landslide-victims-813545"},
  slideHT:{n:"Hindustan Times — Temporary homes, evacuation and relocation dispute (23 January 2025)",u:"https://www.hindustantimes.com/india-news/efforts-on-to-remove-landslide-debris-in-tamil-nadu-101737572716857-amp.html"},
  slideTNIE:{n:"The New Indian Express — Collector reviews precautionary measures at VOC Nagar (24 October 2025)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2025/Oct/24/tiruvannamalai-collector-inspects-precautionary-measures-at-landslide-hit-voc-nagar"},
  slidePlan:{n:"Tiruvannamalai District Administration — District Disaster Management Plan 2025",u:"https://tiruvannamalai.nic.in/disaster-management/"}
};

STORIES.push({
  id:"tamil-nadu-river-sand-mining-ed-dvac-case", added:"2026-12-09", uid:"TN-2026-051",
  slug:"tamil-nadu-river-sand-mining-ed-dvac-case-status", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu river-sand mining case: from the ED probe to the DVAC FIR"},
  summary:{en:"The Enforcement Directorate's investigation into alleged illegal river-sand mining at 28 sites in Tamil Nadu led to material being referred to the State. The Directorate of Vigilance and Anti-Corruption later opened a detailed enquiry and, in November 2026, registered Crime No.08/2026 against former Water Resources Minister Duraimurugan, public servants and private parties. The DVAC says the alleged irregularities between 2021 and 2024 caused a loss of ₹1,427.34 crore at four of the 28 sites. These are allegations under investigation, not findings of guilt."},
  notice:{en:"The ED's wider estimate of about ₹4,700 crore and the DVAC FIR's ₹1,427.34-crore figure are not interchangeable. The latter is the alleged loss calculated for four identified quarries in the FIR; the investigation covers 28 sites and the amount for the remaining sites was not quantified in the cited FIR material. No conviction or final adjudication is recorded in the sources used for this tracker."},
  nextStepText:{en:"The next milestones are the DVAC investigation's progress, any final or supplementary report, the status of the ED's parallel money-laundering proceedings, and any court proceedings arising from Crime No.08/2026. The agencies should publish site-wise calculations and explain how the four-site loss estimate was derived."},
  updates:[
    {n:1,date:"2024-06-13",type:"document",text:{en:"The DVAC FIR records that the ED's Chennai Zone-1 Joint Director sent a report to the Tamil Nadu Director General of Police under Section 66(2) of the PMLA on 13 June 2024. The report alleged illegal mining at 28 sites between 2021 and 2024 and possible collusion involving officials and others. The ED investigation had begun in September 2023, according to subsequent reporting."},sources:[COMING_UP_S3.sandFIR,COMING_UP_S3.sandTNM]},
    {n:2,date:"2025-12-10",type:"document",text:{en:"The DVAC FIR records that the Tamil Nadu government authorised a detailed enquiry through Letter No.AC/911-2/2025 dated 10 December 2025. The detailed enquiry, DE.127/2025/PUB/HQ, was registered on 12 December 2025. This was an enquiry stage, not yet the registration of the later criminal case."},sources:[COMING_UP_S3.sandFIR]},
    {n:3,date:"2026-10-05",type:"document",text:{en:"The News Minute reported that the DVAC had begun a preliminary investigation based on material gathered by the ED. At this point the reported process was an enquiry intended to establish whether a prima facie offence existed; it should not be confused with the later FIR."},sources:[COMING_UP_S3.sandTNM]},
    {n:4,date:"2026-11-05",type:"document",text:{en:"The DVAC registered Crime No.08/2026. Its subsequent press release said the case concerned alleged irregularities in 28 river-sand quarries during 2021–2024, including limited rather than open tenders, extraction beyond approved mining plans and allegedly fabricated permit-slip vouchers. The release identified former minister Duraimurugan, two retired engineers-in-chief, 14 public servants and 10 private individuals or firms among those named."},sources:[COMING_UP_S3.sandED,COMING_UP_S3.sandFIR]},
    {n:5,date:"2026-11-06",type:"document",text:{en:"DVAC Press Release No.127 said searches were conducted at 34 locations in Tamil Nadu and Puducherry. Investigators seized 825 documents, 11 electronic devices and three bank-locker keys. The release said the investigation was continuing; seizure of material is not proof of the allegations."},sources:[COMING_UP_S3.sandED]},
    {n:6,date:"2026-11-19",type:"reaction",text:{en:"The Indian Express reported that the FIR names 26 people and entities and that the ₹1,427.34-crore estimate relates to four quarries: Echambadi, Kandaneri, Madhavaperumal Koil and Oruvanthoor. It reported that the other 24 sites remain under investigation and that their financial implications had not yet been quantified."},sources:[COMING_UP_S3.sandIE,COMING_UP_S3.sandFIR]}
  ],
  questions:[
    {status:"open",q:{en:"What is the current procedural status of Crime No.08/2026: investigation, arrests, notices, final report or court proceedings?"}},
    {status:"open",q:{en:"What is the status of the ED's PMLA investigation and any provisional attachment or adjudication proceedings?"}},
    {status:"open",q:{en:"How was the ₹1,427.34-crore alleged loss calculated for the four named quarries, and when will the other 24 sites be assessed?"}},
    {status:"open",q:{en:"Will the State publish quarry-wise mining plans, tender records, permit data, extraction measurements and independent audit findings?"}}
  ], promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tamil-nadu-non-hindus-agamic-temple-entry-undertaking", added:"2026-12-09", uid:"TN-2026-052",
  slug:"non-hindu-entry-agamic-temples-undertaking-madras-high-court", scope:"tn", district:"statewide", status:"court", court:"madurai",
  title:{en:"Non-Hindu visitors to Agamic temples: the undertaking rule and its limits"},
  summary:{en:"In October 2026, a Division Bench of the Madurai Bench of the Madras High Court addressed entry by non-Hindus into Agamic temples. The court said non-Hindus who do not sign an undertaking affirming reverence for the deity and willingness to follow temple customs should not cross the flagpole in the temples covered by the ruling. The judgment followed earlier litigation and cited a 2024 single-judge ruling. The practical question is how temple administrations apply the direction and whether it is challenged on appeal."},
  notice:{en:"This is a court ruling about Agamic temples and specified temple customs; it should not be generalised to every place of worship or every religious institution in India. The 2026 judgment itself discusses constitutional limits on Agamic injunctions and the undertaking condition it applies to non-Hindu visitors. This tracker reports the court's reasoning without endorsing or rejecting it. The sources checked for this update do not establish a later appellate stay or reversal."},
  nextStepText:{en:"Track any appeal, stay or clarification; obtain the full official court order and any HR&CE circular; and verify whether temples have published a standard undertaking, maintain the register referred to in earlier directions, and apply the ruling consistently."},
  updates:[
    {n:1,date:"2024-01-30",type:"court",text:{en:"In D. Senthilkumar v Government of Tamil Nadu, W.P.(MD) No.18485 of 2023, a single judge issued directions concerning non-Hindu visitors to the Palani temple. The directions included an undertaking for a non-Hindu who wished to worship a particular deity and a register of such undertakings. The 2026 Division Bench later referred to this ruling."},sources:[COMING_UP_S3.templePrecedent]},
    {n:2,date:"2026-10-17",type:"document",text:{en:"The petitioner in W.P.(MD) No.30452 of 2026 submitted a complaint and sought enforcement of the Tamil Nadu Temple Entry Authorisation Act and related HR&CE provisions. The petition asked the court to address entry by people wearing other religious symbols and non-adherents into restricted temple areas."},sources:[COMING_UP_S3.templeJudgment]},
    {n:3,date:"2026-10-23",type:"court",text:{en:"A Division Bench of Justices G.R. Swaminathan and P. Murugan delivered judgment in Thangam Venkatesh v State of Tamil Nadu, W.P.(MD) No.30452 of 2026. The court said non-Hindus who do not furnish the prescribed undertaking should not be permitted to cross the flagpole in Agamic temples. It also stated that Agamic injunctions cannot override the Constitution, while holding that the undertaking condition applies to non-Hindus who do not sign it. The judgment was confined to Agamic temples."},sources:[COMING_UP_S3.templeJudgment,COMING_UP_S3.templeTNIE,COMING_UP_S3.templeLiveLaw]}
  ],
  questions:[
    {status:"open",q:{en:"Has any party filed an appeal, review petition or special leave petition, and has any higher court stayed, modified or affirmed the ruling?"}},
    {status:"open",q:{en:"Has the HR&CE Department issued a statewide circular or standard undertaking form following the judgment?"}},
    {status:"open",q:{en:"Which temples are formally classified as Agamic for the purpose of this direction, and who determines the applicable customs?"}},
    {status:"open",q:{en:"Are temple administrations maintaining the undertaking register and providing a clear grievance process for visitors?"}}
  ], promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tiruchendur-arohara-slogan-controversy", added:"2026-12-09", uid:"TN-2026-053",
  slug:"tiruchendur-arohara-slogan-controversy-temple-political-slogans", scope:"tn", district:"thoothukudi", status:"court", court:"madurai",
  title:{en:"Tiruchendur Arohara controversy: court closes the November 2026 plea after apologies"},
  summary:{en:"During the Soorasamharam event at Tiruchendur on 15 November 2026, singers Velmurugan and Pushpavanam Kuppuswamy used the devotional 'Arohara' chant while praising Chief Minister C. Joseph Vijay and HR&CE Minister S. Ramesh. The incident drew complaints and a public-interest petition. In an order dated 24 November, the Madras High Court recorded that both singers had apologised, noted the State's statement that a circular was intended to prevent recurrence, and disposed of the petition."},
  notice:{en:"The court order is dated 24 November 2026 and was uploaded as a web copy on 8 December; the upload date is not the date of judgment. The order also refers to a temple Executive Officer statement dated 20 January 2026. That statement predates the November event and must not be described as a corrective action issued in response to it. The court recorded an intention to issue a future HR&CE circular; the sources checked do not establish that the circular was subsequently issued."},
  nextStepText:{en:"The next verifiable development is publication of the promised HR&CE circular, if issued, and evidence that temple event organisers have adopted it. The page should be updated only when the circular or a subsequent official direction is available."},
  updates:[
    {n:1,date:"2026-01-01",type:"reaction",text:{en:"A separate incident was reported in January 2026 when a group of devotees allegedly raised political 'Arohara' slogans inside Tiruchendur temple. A complaint was reportedly lodged and police were said to be making enquiries. This earlier episode is distinct from the November Soorasamharam event and should not be merged into the same criminal case without documentary evidence."},sources:[COMING_UP_S3.aroJan]},
    {n:2,date:"2026-11-15",type:"event",text:{en:"During the Soorasamharam event at Arulmigu Subramaniya Swamy Temple, Tiruchendur, singers Velmurugan and Pushpavanam Kuppuswamy were reported to have invoked 'Arohara' while praising the Chief Minister and HR&CE Minister. The incident prompted criticism from political parties and complaints from Hindu organisations."},sources:[COMING_UP_S3.aroNov,COMING_UP_S3.aroCourt]},
    {n:3,date:"2026-11-24",type:"court",text:{en:"In W.P.(MD) No.33688 of 2026, the Madurai Bench recorded that both singers had publicly apologised. The State's Additional Advocate General said the conduct had not been condoned and that the HR&CE Secretary intended to issue a circular to prevent recurrence. The court disposed of the petition, saying the issue had attained a quietus. Disposal of this public-interest petition is not a criminal acquittal or a finding on any separate police complaint."},sources:[COMING_UP_S3.aroCourt,COMING_UP_S3.aroHindu]},
    {n:4,date:"2026-12-08",type:"document",text:{en:"The web copy of the 24 November order was uploaded to the court website on 8 December. The order quotes an Executive Officer statement dated 20 January 2026 directing artists in temple-organised devotional programmes to avoid non-devotional slogans and personal praise. Because that statement predates the 15 November 2026 incident, it is not evidence that a new circular was issued after the controversy. The State's stated intention to issue a further circular remains to be verified."},sources:[COMING_UP_S3.aroCourt]}
  ],
  questions:[
    {status:"open",q:{en:"Has the HR&CE Secretary actually issued the circular promised to the High Court, and what date and reference number does it carry?"}},
    {status:"open",q:{en:"Were any police complaints converted into FIRs, and if so, what is the present status of those separate proceedings?"}},
    {status:"open",q:{en:"What action, if any, did the temple administration take regarding event planning, artist instructions and supervision?"}},
    {status:"open",q:{en:"Does the January 2026 Executive Officer statement apply to all temple events, and how is compliance monitored?"}}
  ], promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tiruvannamalai-voc-nagar-landslide-rehabilitation", added:"2026-12-09", uid:"TN-2026-054",
  slug:"tiruvannamalai-voc-nagar-landslide-rehabilitation-families", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tiruvannamalai landslide: temporary housing, relocation and the unfinished rehabilitation questions"},
  summary:{en:"A landslide at VOC Nagar near the Annamalaiyar hills on 1 December 2024 killed seven members of a family and displaced residents in the area. The State announced compensation for the seven people who died. Twenty families were later given keys to temporary houses, while a wider relocation plan remained disputed. By October 2025, the district administration was reviewing drainage, retaining-wall and geological safety measures. The material located for this update does not establish that permanent rehabilitation or the wider relocation plan has been completed."},
  notice:{en:"Compensation to the families of those killed, temporary accommodation for displaced households, relocation from a high-risk area and permanent rehabilitation are four different outcomes. They must not be treated as interchangeable. Reports of 1,535 houses identified for relocation describe an administrative identification exercise, not proof that all those households were moved or resettled."},
  nextStepText:{en:"The next step is to obtain the district administration's latest household-level relocation list, identify how many families accepted permanent alternative housing, verify land title and basic services at any resettlement site, and obtain the geotechnical assessment and mitigation works completed after the 2025 inspections."},
  updates:[
    {n:1,date:"2024-12-01",type:"event",text:{en:"A landslide struck VOC Nagar at the foot of the Annamalaiyar hills during the heavy rain associated with Cyclone Fengal. A large boulder and mud engulfed a house. Seven members of one family, including five children, died. Residents in the surrounding vulnerable area faced evacuation and loss of housing."},sources:[COMING_UP_S3.slideTNM,COMING_UP_S3.slideHT]},
    {n:2,date:"2024-12-02",type:"event",text:{en:"Deputy Chief Minister Udhayanidhi Stalin visited the affected area and announced ₹5 lakh compensation for each of the seven people who died. The announcement concerned the deceased victims' families; it did not by itself settle compensation or permanent housing for other displaced residents."},sources:[COMING_UP_S3.slideComp,COMING_UP_S3.slideTNM]},
    {n:3,date:"2024-12-07",type:"reaction",text:{en:"The News Minute reported residents' concerns about the pace of relief and relocation. Residents said they wanted any new settlement to be at a safer distance from the hill and raised concerns about livelihood and the needs of households that lost their homes but not family members."},sources:[COMING_UP_S3.slideTNM]},
    {n:4,date:"2025-01-20",type:"document",text:{en:"Hindustan Times reported that keys to temporary, metal-roofed houses had been handed to 20 families. The report also said 1,535 houses had been identified for relocation from the landslide-prone area. Temporary houses are an interim accommodation measure; the figure of identified houses does not show how many households were ultimately relocated."},sources:[COMING_UP_S3.slideHT]},
    {n:5,date:"2025-01-21",type:"reaction",text:{en:"The Hindustan Times reported that some evacuated families protested against the proposed relocation, saying it would affect their livelihoods. The disagreement showed that resettlement needed to address access to work and services as well as physical safety."},sources:[COMING_UP_S3.slideHT]},
    {n:6,date:"2025-10-23",type:"event",text:{en:"The district administration inspected VOC Nagar ahead of the northeast monsoon. The New Indian Express reported that officials were reviewing soil conditions, evacuation arrangements and relief-centre readiness, while a team of geologists from Delhi was surveying the hill."},sources:[COMING_UP_S3.slideTNIE]},
    {n:7,date:"2025-10-24",type:"document",text:{en:"The New Indian Express reported that clearing of garbage and water channels was under way and that a retaining wall and drainage measures had been installed after the 2024 landslide. The Collector said further discussions with departments were needed before deciding the next steps. These are reported risk-reduction measures, not evidence that all vulnerable households had been permanently rehabilitated."},sources:[COMING_UP_S3.slideTNIE,COMING_UP_S3.slidePlan]}
  ],
  questions:[
    {status:"open",q:{en:"How many of the 20 families given temporary houses have since received permanent, safe and serviced housing?"}},
    {status:"open",q:{en:"What happened to the 1,535 houses identified for relocation: how many households were assessed, offered alternatives, moved or declined?"}},
    {status:"open",q:{en:"Was the geological survey completed, and what were its findings on slope stability, drainage and the remaining risk to VOC Nagar?"}},
    {status:"open",q:{en:"Were compensation and livelihood support provided to residents whose homes were damaged but who did not lose a family member?"}},
    {status:"open",q:{en:"What is the current status of retaining walls, drainage works, evacuation plans and the district disaster-management recommendations?"}}
  ], promises:[],documents:[],related:[]
});


/* ---- batch-k4.js ---- */
/* Fourth researched batch from Coming Up: shortlist items 51–54.
   Checked through 9 December 2026. Official commitments are not treated as completed
   projects; reported employment potential is not treated as jobs filled; accused persons
   remain presumed innocent unless a court has convicted them. */
var COMING_UP_S4 = {
  tariffPIB:{n:"Press Information Bureau, Ministry of Commerce — India-US BTA discussions (3 December 2026)",u:"https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2345030&lang=2&reg=48"},
  tariffJoint:{n:"Government of India and United States — Joint Statement on framework for an Interim Trade Agreement (7 February 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224783&lang=2&reg=48"},
  tariffRajya:{n:"Rajya Sabha, Ministry of Textiles — Answer on impact of tariffs on textile sector (27 March 2026)",u:"https://sansad.in/getFile/annex/270/AU3996_6s5jXy.pdf?source=pqars"},
  tariffBusiness:{n:"Business Standard — Tiruppur's export outlook and US tariff uncertainty (28 November 2026)",u:"https://caionline.in/uploads/cards/doc/cn_engish_30_0425-30_11_2026_-_Copy.pdf"},
  tariffET:{n:"ETTextile — Tiruppur exporters see improving enquiries amid tariff uncertainty (10 November 2026)",u:"https://textile.economictimes.indiatimes.com/news/leadership-strategy/tiruppur-readies-for-an-export-upswing-as-us-trade-risks-ease-and-bangladesh-wobbles/135709562"},
  gimOfficial:{n:"Government of Tamil Nadu — Global Investors Meet 2024 results (DIPR Press Release No.056)",u:"https://dipr.tn.gov.in/ords/r/dipr/info-prdept103/press-release1?cs=1g2jkzr0xwrBqFPoFP_a3JfO2ErYzZeCEowfqwmBL5u7m_uYQZlE5RKIrFC3BpVM_9RMYHWZG1H1vHYyTYlgoqQ&p33_file_id=2489"},
  gimCommittee:{n:"The Times of India — State forms committee to monitor GIM 2024 MoUs (29 February 2024)",u:"https://timesofindia.indiatimes.com/city/chennai/tamil-nadu-forms-committee-to-implement-mous-signed-during-gim-2024/articleshow/108111322.cms"},
  gim2026:{n:"The New Indian Express — Minister says 526 of 631 GIM 2024 MoUs implemented or in advanced stages (23 January 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Jan/23/tn-will-hold-conversion-conclave-on-feb-12-industries-minister-rajaa"},
  ajithCBI:{n:"DT Next — CBI chargesheets, trial charges and nine-month deadline in Ajith Kumar case",u:"https://www.dtnext.in/news/tamilnadu/ajith-kumar-custodial-death-madras-hc-dismisses-pleas-of-four-police-personnel-directs-trial-completion-in-nine-months"},
  ajithHC:{n:"Madurai Bench of Madras High Court — Common order dated 4 November 2026 in Crl.O.P.(MD) Nos.20517, 21736, 22253 & 22762 of 2026",u:"https://cdjlawjournal.com/view_judgment1.php?id=1034566"},
  ajithTNIE:{n:"The New Indian Express — Arrest warrant against former Additional SP after failure to attend trial (4 December 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/04/additional-sp-faces-arrest-warrant-in-sivaganga-custody-death-case"},
  kavinHC:{n:"The New Indian Express — Madras High Court quashes chargesheet against accused's parents (30 September 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Sep/30/madurai-bench-of-madras-hc-quashes-charges-on-si-couple-in-kavin-murder-case"},
  kavinSC:{n:"The News Minute — Supreme Court dismisses State appeal over quashing of chargesheet against parents (5 November 2026)",u:"https://www.thenewsminute.com/tamil-nadu/kavin-caste-killing-sc-upholds-quashing-of-chargesheet-against-accuseds-cop-parents"},
  kavinBail:{n:"The New Indian Express — Bail denied to prime accused Surjith (7 December 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/07/kavin-murder-case-no-bail-for-prime-accused"},
  kavinLaw:{n:"The New Indian Express — High Court says special law against caste killings is for legislature (17 April 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Apr/17/only-legislature-can-take-a-call-on-law-against-caste-killing-cant-order-it"}
};

STORIES.push({
  id:"tiruppur-us-tariffs-garment-jobs", added:"2026-12-09", uid:"TN-2026-055",
  slug:"tiruppur-us-tariffs-garment-export-orders-and-jobs", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tiruppur garment exports: US tariffs, orders and the jobs question"},
  summary:{en:"Tiruppur's knitwear industry depends heavily on export markets, including the United States. Tariff changes in 2025 and 2026 disrupted pricing and order decisions, while the India-US interim trade framework and later negotiations created fresh uncertainty. Exporters reported delayed orders and buyer price demands during the tariff shock, followed by renewed enquiries in late 2026. The available public evidence does not establish a reliable total of jobs lost in Tiruppur because of the tariffs. This tracker separates tariff policy, exporter testimony, export performance and independently verified employment data."},
  notice:{en:"The February 2026 India-US statement described a framework for an interim agreement, not a fully concluded bilateral trade agreement. The Ministry of Textiles told Parliament in March that reciprocal tariffs had been invalidated by a US Supreme Court judgment and that a 10% tariff applied to certain products from all countries; it was still assessing subsequent developments. Late-November industry reporting described proposed Section 301 tariffs and continuing uncertainty. Exporter estimates and individual factory accounts should not be presented as audited district-wide job-loss figures."},
  nextStepText:{en:"Watch for the final India-US tariff schedule and any signed agreement; obtain monthly Tiruppur export data by destination and product; and seek employment, factory-closure and worker-displacement data from the Labour Department, EPFO, TEA and local industry bodies. The key test is whether new US orders translate into sustained production and retained or additional jobs."},
  updates:[
    {n:1,date:"2025-08-27",type:"event",text:{en:"The tariff shock escalated when the United States applied an additional oil-related 25 percentage-point duty to Indian imports, taking the widely reported combined reciprocal and additional rate to 50% for affected goods. Tiruppur exporters warned that the US market was important to the cluster and that buyers were delaying or renegotiating orders. The precise tariff treatment varied by product and customs classification."},sources:[COMING_UP_S4.tariffBusiness]},
    {n:2,date:"2026-02-07",type:"document",text:{en:"India and the United States announced a framework for an Interim Agreement. The joint statement said the US would apply an 18% reciprocal tariff rate to originating Indian goods, including textiles and apparel, subject to the terms and successful conclusion of the interim agreement. This was a framework announcement, not evidence that every product immediately received that rate or that the wider BTA had been signed."},sources:[COMING_UP_S4.tariffJoint]},
    {n:3,date:"2026-03-27",type:"document",text:{en:"In a Rajya Sabha answer, the Ministry of Textiles said the additional 25% tariff imposed over Russian-oil imports had been withdrawn and that the US Supreme Court judgment of 20 February 2026 had invalidated reciprocal tariffs. The Ministry also said the US had issued executive orders imposing 10% tariffs on certain products from all countries and that it was studying developments. The answer did not provide a Tiruppur-specific job-loss count."},sources:[COMING_UP_S4.tariffRajya]},
    {n:4,date:"2026-11-10",type:"reaction",text:{en:"ETTextile reported that Tiruppur exporters were seeing a more constructive outlook and renewed US enquiries after a period in which buyers had delayed orders, reduced commitments or sought price cuts. The report records industry expectations and market sentiment; enquiries are not the same as confirmed orders, shipments or new jobs."},sources:[COMING_UP_S4.tariffET]},
    {n:5,date:"2026-11-28",type:"document",text:{en:"A BusinessLine report reproduced in the Cotton Association of India's 30 November sector bulletin said proposed US Section 301 tariffs continued to cloud the outlook. It reported a 25% proposed duty under discussion and an industry estimate that apparel exports fell 25% year-on-year to US$3.1 billion in January–September 2026. This is an industry-reported national apparel figure, not a Tiruppur-only statistic or a final tariff decision."},sources:[COMING_UP_S4.tariffBusiness]},
    {n:6,date:"2026-12-03",type:"document",text:{en:"The Ministry of Commerce said a US Trade Representative delegation had held discussions in New Delhi from 30 November to 2 December to advance the India-US Bilateral Trade Agreement. The government described the discussions as ongoing and reiterated the objective of a balanced agreement. No final agreement or definitive product-by-product tariff schedule was announced in this release."},sources:[COMING_UP_S4.tariffPIB]}
  ],
  questions:[
    {status:"open",q:{en:"What is the final US tariff rate for Tiruppur's major knitwear categories, after all product-specific and Section 301 measures are applied?"}},
    {status:"open",q:{en:"How many Tiruppur factories reduced shifts, suspended production or closed during the tariff shock, and what independent records support those counts?"}},
    {status:"open",q:{en:"How many workers lost jobs or wages, and how many have since returned to work? Are Labour Department, EPFO or district records available?"}},
    {status:"open",q:{en:"Have late-2026 US enquiries become confirmed orders and shipments, or are they temporary sourcing shifts from Bangladesh?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"tamil-nadu-gim-2024-mou-implementation", added:"2026-12-09", uid:"TN-2026-056",
  slug:"tamil-nadu-global-investors-meet-2024-mous-implementation-jobs", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu Global Investors Meet 2024: how many MoUs became projects and jobs?"},
  summary:{en:"Tamil Nadu announced 631 memoranda of understanding at the Global Investors Meet in January 2024, with a stated investment commitment of ₹6,64,180 crore and projected direct and total employment. The government later formed a committee to monitor implementation. In January 2026, the Industries Minister told the Assembly that 526 of the 631 MoUs were implemented or in advanced stages of execution. That is a progress claim, not a count of fully commissioned factories or jobs actually filled. This tracker follows the gap between announced commitments, land and construction milestones, operational projects and realised employment."},
  notice:{en:"The 2024 headline figure of 26.9 lakh total employment potential is not a count of jobs created. The January 2026 government statement combined projects described as implemented with projects in advanced stages; it did not mean that all 526 were operating. The publicly available figures cited here do not provide a complete project-by-project reconciliation of investment spent, factories commissioned and workers employed. Later MoUs signed by the government after May 2026 are a separate cohort and are not included in the 631 GIM 2024 agreements."},
  nextStepText:{en:"Obtain the government's project-wise status list for all 631 MoUs, including cancelled or dormant agreements, land allotment, construction start, commissioning date, actual capital deployed, and direct jobs on payroll. Compare the 2026 Conversion Conclave figures with factory-level and employment records rather than treating the headline conversion percentage as completed investment."},
  updates:[
    {n:1,date:"2024-01-08",type:"event",text:{en:"At the Global Investors Meet 2024, Tamil Nadu announced 631 MoUs with investment commitments of ₹6,64,180 crore. The government release estimated direct employment opportunities for 14,54,712 people and total employment for 26,90,657 people. These were projections associated with the agreements, not realised investments or jobs."},sources:[COMING_UP_S4.gimOfficial]},
    {n:2,date:"2024-02-16",type:"document",text:{en:"The Industries Department issued an order constituting a 17-member committee chaired by the Industries Minister to monitor the progress and implementation of GIM 2024 MoUs. The committee was intended to review each agreement and address issues preventing projects from progressing."},sources:[COMING_UP_S4.gimCommittee]},
    {n:3,date:"2025-08-21",type:"reaction",text:{en:"The Industries Minister said around 80% of the 631 GIM 2024 agreements were under implementation. The statement did not equate that proportion with 80% of factories commissioned or jobs filled. It was a government progress claim reported by the press."},sources:[COMING_UP_S4.gim2026]},
    {n:4,date:"2026-01-23",type:"document",text:{en:"The Industries Minister told the Assembly that 526 of the 631 GIM 2024 MoUs—more than 83%—had been implemented or were in advanced stages of execution. The government announced a Conversion Conclave for February. The combined category makes it necessary to distinguish projects already operating from those still being built or processed."},sources:[COMING_UP_S4.gim2026]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"The latest 200-day progress report available for the new government separately lists 112 MoUs signed since May 2026 and 83 projects said to have reached land allotment or beyond. Those figures relate to a different set of agreements and must not be added to or substituted for the 631 GIM 2024 MoUs. A full updated project-wise GIM 2024 status list was not located in the sources checked for this tracker."},sources:[COMING_UP_S4.gimOfficial,COMING_UP_S4.gim2026]}
  ],
  questions:[
    {status:"open",q:{en:"Of the 526 agreements described as implemented or in advanced stages, how many factories or facilities are actually operational?"}},
    {status:"open",q:{en:"How much of the ₹6.64 lakh crore commitment has been invested as cash or capital expenditure, rather than announced?"}},
    {status:"open",q:{en:"How many direct jobs have been filled and retained, compared with the 14.54 lakh direct-employment potential announced in 2024?"}},
    {status:"open",q:{en:"Where is the complete project-wise status of all 631 MoUs, including delayed, modified, withdrawn and cancelled projects?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"ajith-kumar-madapuram-custodial-death-trial", added:"2026-12-09", uid:"TN-2026-057",
  slug:"ajith-kumar-madapuram-temple-guard-custodial-death-cbi-trial", scope:"tn", district:"sivagangai", status:"court", court:"madurai",
  title:{en:"Ajith Kumar custodial death: CBI chargesheets, trial and court directions"},
  summary:{en:"B. Ajith Kumar, a security guard at the Madapuram Badrakali Amman Temple in Sivaganga district, died on 28 June 2025 after being taken for questioning in a jewellery-theft investigation. The Tamil Nadu government transferred the case to the CBI. The CBI filed an initial chargesheet against six police personnel and a supplementary chargesheet against four more. The trial court framed charges against all ten in September 2026. In November, the Madras High Court dismissed challenges to the remand orders and directed the trial to finish within nine months. The case is at trial; the accused have not been convicted in the sources checked."},
  notice:{en:"A chargesheet is the investigating agency's allegation and not a finding of guilt. The ten accused are police personnel; the prosecution alleges custodial torture and related offences. This tracker distinguishes the six initially charge-sheeted personnel from the four named in the supplementary chargesheet. A separate jewellery-theft investigation should not be treated as proof that Ajith Kumar committed theft."},
  nextStepText:{en:"Follow the trial court's witness examination, compliance with the nine-month deadline, the status of the 4 December 2026 warrant against former Additional SP N. Sugumar, and any orders on bail or evidence. Record convictions or acquittals only from the final judgment."},
  updates:[
    {n:1,date:"2025-06-27",type:"event",text:{en:"A woman who had visited the Madapuram temple with her mother reported that gold jewellery and cash were missing from their car and suspected temple security guard Ajith Kumar. He was taken for questioning by a special police team. The theft allegation was the reason for the questioning; it was not an adjudicated finding against him."},sources:[COMING_UP_S4.ajithCBI]},
    {n:2,date:"2025-06-28",type:"event",text:{en:"Ajith Kumar died after being taken into police custody. The death prompted public outrage and scrutiny of the police team's conduct. The subsequent CBI case concerns the alleged custodial assault and death."},sources:[COMING_UP_S4.ajithCBI,COMING_UP_S4.ajithHC]},
    {n:3,date:"2025-08-20",type:"document",text:{en:"The CBI filed its initial chargesheet against six police personnel, according to the subsequent High Court and trial reporting. The accused named in the chargesheet faced prosecution allegations; filing the report did not establish guilt."},sources:[COMING_UP_S4.ajithCBI]},
    {n:4,date:"2025-12-12",type:"document",text:{en:"The CBI filed a supplementary chargesheet naming four additional police personnel, bringing the total number of accused to ten. The supplementary report followed further investigation into the alleged custodial death."},sources:[COMING_UP_S4.ajithCBI,COMING_UP_S4.ajithHC]},
    {n:5,date:"2026-09-10",type:"court",text:{en:"The V Additional District and Sessions Court, Madurai, framed charges against all ten accused in S.C. No.709 of 2025, including a murder charge under Section 103(1) of the Bharatiya Nyaya Sanhita, according to reporting and the subsequent High Court order. The four additional accused challenged their remand."},sources:[COMING_UP_S4.ajithHC,COMING_UP_S4.ajithCBI]},
    {n:6,date:"2026-11-04",type:"court",text:{en:"The Madurai Bench of the Madras High Court dismissed petitions by four police personnel challenging their remand orders. The court's order records that the CBI had filed the initial and supplementary reports and that the trial court had framed charges. The High Court directed the trial court to complete the trial within nine months."},sources:[COMING_UP_S4.ajithHC,COMING_UP_S4.ajithCBI]},
    {n:7,date:"2026-12-04",type:"court",text:{en:"The trial court issued an arrest warrant under BNSS Section 90 against former Sivaganga Additional Superintendent of Police N. Sugumar after he failed to attend court for witness examination despite summons. The judge directed the CBI to execute the warrant. The report also said the court initiated summary proceedings for failure to obey the summons; the available report does not establish whether the warrant was executed."},sources:[COMING_UP_S4.ajithTNIE]}
  ],
  questions:[
    {status:"open",q:{en:"Has the warrant issued against former Additional SP N. Sugumar been executed, and has he appeared for witness examination?"}},
    {status:"open",q:{en:"What is the trial's current stage, how many witnesses have been examined, and is the nine-month deadline still achievable?"}},
    {status:"open",q:{en:"What forensic, medical and documentary evidence has been admitted, and what findings have the trial court made on admissibility?"}},
    {status:"open",q:{en:"Has the separate jewellery-theft case reached any conclusion, and has any court made a finding against Ajith Kumar?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"kavin-selvaganesh-tirunelveli-honour-killing-case", added:"2026-12-09", uid:"TN-2026-058",
  slug:"kavin-selvaganesh-tirunelveli-honour-killing-case-trial-law", scope:"tn", district:"statewide", status:"court", court:"madurai",
  title:{en:"Kavin Selvaganesh case: trial, quashed charges and the call for a law against honour killings"},
  summary:{en:"Software professional Kavin Selvaganesh was killed in Tirunelveli on 27 July 2025. The killing has been described as an alleged caste- or honour-related murder linked to his relationship with a woman from another community. The prime accused, S. Surjith, remains the central accused in the proceedings. In September 2026, the Madurai Bench quashed the chargesheet against Surjith's parents, citing insufficient material to establish their criminal complicity. The Supreme Court dismissed the State's appeal in November. On 7 December, the special court rejected Surjith's bail plea. The case remains unresolved at trial."},
  notice:{en:"The phrase 'honour killing' is used in public reporting and advocacy; the criminal case must be judged on the charges and evidence before the court. The High Court's quashing of proceedings against the parents does not decide the guilt of the prime accused. The Supreme Court's dismissal of the State appeal leaves that quashing in place. The rejection of Surjith's bail is not a conviction. A separate public-interest petition seeking special legislation was disposed of after the State said it was studying the feasibility of a law; the sources checked do not establish that such a law has been enacted."},
  nextStepText:{en:"Track the trial against Surjith and any remaining accused, the victim family's request for further investigation, and any subsequent Supreme Court proceedings. Separately verify whether the State completed the promised study on special legislation and whether a bill was introduced or enacted."},
  updates:[
    {n:1,date:"2025-07-27",type:"event",text:{en:"Kavin Selvaganesh was killed in Tirunelveli. Police arrested S. Surjith, who was identified as the prime accused. Investigators treated the case as arising from an inter-caste relationship. The motive remains an allegation to be tested in court."},sources:[COMING_UP_S4.kavinHC,COMING_UP_S4.kavinSC]},
    {n:2,date:"2025-11-01",type:"document",text:{en:"The CB-CID completed its investigation and filed a final report in November 2025, according to the State's submission recorded in the Madras High Court during the separate public-interest litigation on a proposed law against honour killings."},sources:[COMING_UP_S4.kavinLaw]},
    {n:3,date:"2026-04-16",type:"court",text:{en:"The Madurai Bench disposed of a public-interest petition seeking a special law against honour killings. The State told the court that a former High Court judge had been appointed to study the necessity and feasibility of such legislation. The court said it could not direct the legislature to enact a law. The sources checked do not establish that the study led to a bill or an enacted law."},sources:[COMING_UP_S4.kavinLaw]},
    {n:4,date:"2026-09-29",type:"court",text:{en:"The Madurai Bench quashed the CB-CID chargesheet against K. Saravanan and Krishnakumari, the parents of prime accused Surjith. The High Court held that call records and cell-tower location, without adequate corroboration, were insufficient to establish their criminal complicity. It also declined to order a further probe. This order concerned the parents, not the trial against Surjith."},sources:[COMING_UP_S4.kavinHC]},
    {n:5,date:"2026-11-05",type:"court",text:{en:"The Supreme Court dismissed the Tamil Nadu CB-CID's appeal challenging the High Court's quashing of the chargesheet against Saravanan and Krishnakumari. The parents therefore remain outside the prosecution in this case unless a later court order changes that position. The appeal outcome did not determine the guilt of the prime accused."},sources:[COMING_UP_S4.kavinSC]},
    {n:6,date:"2026-12-06",type:"court",text:{en:"The Special Court for SC/ST (Prevention of Atrocities) Act cases in Tirunelveli rejected prime accused S. Surjith's regular bail petition. The judge cited the risk of influencing witnesses. The order also recorded submissions from the victim's mother about seeking further investigation. Bail rejection is a procedural decision, not a finding of guilt."},sources:[COMING_UP_S4.kavinBail]}
  ],
  questions:[
    {status:"open",q:{en:"What is the current trial stage against Surjith, and when will the prosecution evidence and witness examination begin or conclude?"}},
    {status:"open",q:{en:"Has the victim's mother filed a further-investigation petition in the Supreme Court, and what orders have followed?"}},
    {status:"open",q:{en:"Has the State's appointed former judge submitted the report on a special law against honour killings, and has the government made it public?"}},
    {status:"open",q:{en:"Has any bill or formal policy been introduced to address caste- and honour-based killings, and what protections would it provide?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k5.js ---- */
/* Fifth researched batch from Coming Up: shortlist items 55–58.
   Checked through 9 December 2026. Announced assurances are not treated as delivered;
   regulatory approvals are not treated as commissioning; an outdated project webpage
   is identified as such; and refugee legal status is not conflated with citizenship. */
var COMING_UP_S5 = {
  workersTNM:{n:"The News Minute — Chennai sanitation workers suspend protest, permanency unresolved (5 September 2026)",u:"https://www.thenewsminute.com/tamil-nadu/chennai-sanitation-workers-protest-suspended-for-now-talks-on-permanency-to-be-held"},
  workersTNIE:{n:"The New Indian Express — Sanitation workers suspend protest; demands remain pending (5 September 2026)",u:"https://www.newindianexpress.com/amp/story/cities/chennai/2026/Sep/05/sanitary-workers-suspend-protest-but-key-demands-remain-unfulfilled"},
  workersReinstate:{n:"DT Next — 1,400 sanitation workers reinstated after six-month protest (5 February 2026)",u:"https://www.dtnext.in/news/chennai/after-6-month-battle-cleanliness-staff-reinstated-under-gcc"},
  workersAug:{n:"The New Indian Express — GCC reinstates 12 sanitation workers (28 August 2026)",u:"https://www.newindianexpress.com/cities/chennai/2026/Aug/28/greater-chennai-corporation-reinstates-12-sanitation-workers"},
  npcSite:{n:"Nuclear Power Corporation of India — Kudankulam site overview",u:"https://npcil.nic.in/content/506_1_KudankulamSite.aspx"},
  npcUnits:{n:"Nuclear Power Corporation of India — Kudankulam Units 3 and 4 project status",u:"https://npcil.nic.in/content/831_1_KudankulamNuclearPowerProject.aspx"},
  kudAERB:{n:"Press Information Bureau, Department of Atomic Energy — AERB permission for major equipment erection at Units 5 and 6 (1 May 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257371&lang=2&reg=48"},
  kudProgress:{n:"Press Information Bureau, Department of Atomic Energy — Parliament question on nuclear capacity and project progress (29 July 2026)",u:"https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2291078&lang=2&reg=48"},
  inoFAQ:{n:"India-based Neutrino Observatory collaboration — official project FAQ and status",u:"https://www.ino.tifr.res.in/ino/faq.php"},
  inoEAC:{n:"MoEFCC Expert Appraisal Committee — 28th meeting minutes, INO environmental clearance status (5 March 2018)",u:"https://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/13032018XTPE6ZN428thEACFinalMinutes.pdf"},
  inoPIB:{n:"Press Information Bureau, Department of Atomic Energy — INO project at Pottipuram (11 July 2019)",u:"https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1578386&lang=2&reg=48"},
  refugeeTN:{n:"Tamil Nadu Commissionerate of Rehabilitation and Welfare of Non-Resident Tamils — camp management and voluntary return procedures",u:"https://nrtamils.tn.gov.in/en/sri-lankan-tamils/camp-management-activities/"},
  refugeeSchemes:{n:"Tamil Nadu Commissionerate — welfare schemes, housing, citizenship proposals and camp assistance",u:"https://nrtamils.tn.gov.in/en/sri-lankan-tamils/sri-lankan-tamils-schemes/"},
  refugeeCM:{n:"The New Indian Express — Tamil Nadu CM seeks citizenship and legal clarity for Sri Lankan Tamils (16 February 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Feb/16/grant-citizenship-legal-clarity-to-lankan-tamils-in-tn-cm-stalin-urges-pm-modi"},
  refugeeReturn:{n:"The New Indian Express — Sri Lanka approves simplified voluntary return arrangements (19 August 2026)",u:"https://www.newindianexpress.com/india/2026/Aug/19/sri-lanka-moves-to-ease-return-of-refugees-from-india-after-decades-in-wait"},
  refugeeParliament:{n:"Lok Sabha Committee on External Affairs — report on Sri Lanka, refugee repatriation and legal status (2026)",u:"https://sansad.in/getFile/app/lsscommittee/External%20Affairs/18_External_Affairs_16.pdf?source=app"}
};

STORIES.push({
  id:"chennai-sanitation-workers-protest-regularisation", added:"2026-12-09", uid:"TN-2026-059",
  slug:"chennai-sanitation-workers-protest-jobs-wages-regularisation", scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Chennai sanitation workers: reinstatement, wages and the unresolved demand for permanent jobs"},
  summary:{en:"Sanitation workers employed through contractors and urban livelihood programmes have protested in Chennai over job security, wages and working conditions. A prolonged 2025 agitation ended with about 1,400 workers from Royapuram and Thiru Vi Ka Nagar being reinstated by the Greater Chennai Corporation in February 2026. A fresh protest began in August 2026. The Corporation later reinstated 12 of 13 workers who had been left out, but the central demand for regularisation remained unresolved when workers suspended the latest protest on 4 September. Ministers also made assurances on food allowance, facilities and withdrawal of cases. This tracker checks whether those assurances were implemented."},
  notice:{en:"Reinstatement to work is not the same as regularisation or permanent employment. Promises made during negotiations are not counted as completed until supported by government orders, payment records or workers' confirmation. Published accounts differ on whether the August–September 2026 protest lasted 14 or 16 days; this tracker uses the dated reports and does not treat the differing duration as a substantive dispute."},
  nextStepText:{en:"Seek the written government or GCC orders implementing the September assurances; verify food allowance payments, toilets and rest facilities across all 200 wards, protective equipment, weekly leave and withdrawal of protest cases. The central test remains whether the workers' employment status, wages and social-security protections have changed."},
  updates:[
    {n:1,date:"2025-08-13",type:"event",text:{en:"Police arrested and removed sanitation workers protesting outside Ripon Buildings during an earlier agitation against outsourcing and loss of work in the Royapuram and Thiru Vi Ka Nagar zones. The protest became a prolonged dispute over reinstatement and the contract system."},sources:[COMING_UP_S5.workersReinstate]},
    {n:2,date:"2026-02-01",type:"event",text:{en:"Around 1,400 cleanliness workers from Royapuram and Thiru Vi Ka Nagar were reinstated to their previous roles under the Greater Chennai Corporation after a 184-day struggle, according to reporting on 5 February. The reinstatement did not settle the union's wider demand for permanent employment."},sources:[COMING_UP_S5.workersReinstate]},
    {n:3,date:"2026-08-20",type:"event",text:{en:"A fresh protest began near Ripon Buildings. Workers demanded regularisation, higher daily wages, weekly leave, maternity protections and reinstatement of 13 workers left out of the February return-to-work process."},sources:[COMING_UP_S5.workersAug,COMING_UP_S5.workersTNIE]},
    {n:4,date:"2026-08-27",type:"document",text:{en:"The Greater Chennai Corporation said it had issued orders to reinstate 12 of the 13 workers who had been left out earlier; the process for the remaining worker was still being completed. The union said the agitation would continue until job regularisation and other demands were addressed."},sources:[COMING_UP_S5.workersAug]},
    {n:5,date:"2026-09-04",type:"event",text:{en:"After talks with ministers and GCC officials, workers suspended their protest. The State agreed to a ₹50 daily food allowance from October, toilets and rest areas in all 200 wards by 30 September, withdrawal of cases registered during the previous protest, protective equipment, new battery-operated vehicles and compensation for nine workers who died on duty. These were assurances; the report did not establish that all measures had already been delivered."},sources:[COMING_UP_S5.workersTNIE,COMING_UP_S5.workersTNM]},
    {n:6,date:"2026-09-05",type:"reaction",text:{en:"The News Minute reported that workers had called off the 16-day agitation after assurances on immediate demands. It said permanent employment remained unresolved. Other demands included the Collector-fixed daily wage of ₹832 rather than the ₹762 workers said they received, weekly leave, maternity and menstrual leave."},sources:[COMING_UP_S5.workersTNM,COMING_UP_S5.workersTNIE]}
  ],
  questions:[
    {status:"open",q:{en:"Was the ₹50 daily food allowance actually paid from October 2026, and to which categories of workers?"}},
    {status:"open",q:{en:"Were toilets and rest facilities installed in all 200 wards by the promised 30 September deadline?"}},
    {status:"open",q:{en:"Were protest-related cases withdrawn, and were raincoats, gloves, masks and compensation delivered as promised?"}},
    {status:"open",q:{en:"Has the daily wage been revised to ₹832, and has the Corporation changed workers' contract status or granted permanent employment?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"kudankulam-nuclear-power-project-expansion", added:"2026-12-09", uid:"TN-2026-060",
  slug:"kudankulam-nuclear-plant-units-3-6-construction-safety", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Kudankulam nuclear expansion: construction progress, regulatory approvals and safety oversight"},
  summary:{en:"Kudankulam in Tirunelveli district is planned as a six-unit nuclear power site, with each reactor rated at 1,000 MW. Units 1 and 2 are operating; Units 3 and 4 are under construction, and Units 5 and 6 are also progressing through construction and regulatory stages. In May 2026, the Atomic Energy Regulatory Board permitted major equipment erection for Units 5 and 6 after safety review. A Department of Atomic Energy statement in July gave physical progress as of June 2026: 82.65% for Units 3 and 4, and 45% for Units 5 and 6. These are construction progress figures, not commissioning or proof that safety concerns have ended."},
  notice:{en:"Construction progress percentages and expected commissioning dates are government-reported project data. AERB permissions are stage-specific regulatory approvals; they do not mean the reactors are licensed to operate. The site overview and project pages are maintained by NPCIL and may not reflect the latest monthly status. Safety questions should be evaluated against AERB inspection and permission documents, environmental monitoring and emergency-preparedness records, rather than broad assurances alone."},
  nextStepText:{en:"Track AERB permissions for subsequent construction and commissioning stages, NPCIL's monthly progress and revised completion dates, and independent environmental and radiological monitoring. The next major milestones are installation, fuel loading, first criticality, grid synchronisation and commercial operation—each requiring its own regulatory clearance."},
  updates:[
    {n:1,date:"2013-12-31",type:"event",text:{en:"Kudankulam Units 1 and 2 entered commercial operation in 2013 and 2015 respectively, according to the Department of Atomic Energy's 2026 parliamentary update. The site is designed for six 1,000 MW pressurised-water reactors using Russian VVER technology."},sources:[COMING_UP_S5.kudAERB,COMING_UP_S5.npcSite]},
    {n:2,date:"2017-06-29",type:"event",text:{en:"Construction of Units 3 and 4 moved into the major civil-construction phase after the first pour of concrete in 2017. The units are part of the expansion beyond the two operating reactors."},sources:[COMING_UP_S5.npcUnits,COMING_UP_S5.kudProgress]},
    {n:3,date:"2021-04-01",type:"document",text:{en:"The AERB had earlier issued permission for the first pour of concrete for Units 5 and 6 in April 2021. This was a construction-stage permission, not an operating licence."},sources:[COMING_UP_S5.kudAERB]},
    {n:4,date:"2026-05-01",type:"document",text:{en:"The Department of Atomic Energy announced that AERB had issued permission on 30 April 2026 for NPCIL to erect major equipment at Units 5 and 6, including reactor pressure vessels, steam generators and coolant pumps. The PIB said the permission followed a multi-tier safety review of the design and an assessment of civil-construction progress."},sources:[COMING_UP_S5.kudAERB]},
    {n:5,date:"2026-06-30",type:"document",text:{en:"A Department of Atomic Energy parliamentary update reported physical progress, as of June 2026, of 82.65% for Units 3 and 4 and 45% for Units 5 and 6. It listed expected commissioning dates as June 2027 and June 2028 for Units 3 and 4, and June 2029 and March 2030 for Units 5 and 6. These are forecasts, not guaranteed completion dates."},sources:[COMING_UP_S5.kudProgress]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"NPCIL's public Kudankulam overview confirms that two units are operating and four more are approved, while its Units 3 and 4 page describes equipment delivery and civil construction as ongoing. The pages do not provide a later, fully dated progress table than the Department of Atomic Energy's June 2026 figures cited above. The latest status should therefore be updated when a new official progress statement is published."},sources:[COMING_UP_S5.npcSite,COMING_UP_S5.npcUnits,COMING_UP_S5.kudProgress]}
  ],
  questions:[
    {status:"open",q:{en:"Have the June 2026 commissioning forecasts for Units 3–6 changed, and what are the latest verified construction percentages?"}},
    {status:"open",q:{en:"What additional AERB permissions are required before fuel loading, first criticality and commercial operation of each unit?"}},
    {status:"open",q:{en:"Where are the latest public AERB inspection findings, environmental monitoring data and emergency-preparedness exercises for the site?"}},
    {status:"open",q:{en:"What is the current status of spent-fuel storage, radioactive waste management, cooling-water use and local disaster-response arrangements?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"india-based-neutrino-observatory-theni-status", added:"2026-12-09", uid:"TN-2026-061",
  slug:"india-based-neutrino-observatory-theni-project-revival-clearances", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"India-based Neutrino Observatory in Theni: a stalled project or a possible revival?"},
  summary:{en:"The India-based Neutrino Observatory was proposed for Pottipuram in Theni district as an underground laboratory to study atmospheric neutrinos. The project received an environmental clearance in 2011, but the National Green Tribunal's 2017 order placed that clearance in abeyance and required wildlife clearance and a fresh environmental-clearance process. Expert Appraisal Committee minutes in March 2018 recorded that these issues remained unresolved. The official INO website still describes the proposal as approved in principle and refers to pre-project work, but the page does not provide a current construction schedule or dated evidence of a restart. As of 9 December 2026, a full revival has not been verified."},
  notice:{en:"The INO is a scientific research laboratory, not a nuclear power plant. Its proposed detector studies naturally occurring neutrinos and does not use a reactor or radioactive source. Project proponents' statements about safety and environmental impact are not a substitute for current statutory clearances and independent monitoring. The official FAQ appears not to have been updated with a dated construction milestone; it should not be treated as proof that work is presently under way."},
  nextStepText:{en:"Obtain the latest NGT case orders, National Board for Wildlife decision, fresh MoEFCC environmental-clearance status and Tamil Nadu Pollution Control Board permissions. A genuine revival would require dated tender, contract, land, access-road or excavation milestones, not only a statement of scientific intent."},
  updates:[
    {n:1,date:"2011-06-01",type:"document",text:{en:"The Union environment ministry granted environmental clearance for the proposed INO project at Pottipuram, Theni district. The project proposal envisaged a large underground detector cavern and surface facilities."},sources:[COMING_UP_S5.inoEAC,COMING_UP_S5.inoPIB]},
    {n:2,date:"2017-03-01",type:"court",text:{en:"The National Green Tribunal's Southern Zone order placed the 2011 environmental clearance in abeyance and directed the project proponents to obtain clearance from the National Board for Wildlife and apply for fresh environmental clearance. This prevented the project from proceeding on the strength of the original clearance alone."},sources:[COMING_UP_S5.inoEAC]},
    {n:3,date:"2018-03-05",type:"document",text:{en:"Minutes of the Ministry of Environment's Expert Appraisal Committee recorded the NGT directions and noted that the project had applied for wildlife clearance and a fresh environmental-clearance process. The committee discussed the project proposal but did not establish that the required clearances had been granted."},sources:[COMING_UP_S5.inoEAC]},
    {n:4,date:"2019-07-11",type:"document",text:{en:"The Department of Atomic Energy told Parliament that the government had approved the INO project as a major science project, describing its planned 51,000-tonne Iron Calorimeter detector. This announcement of project approval did not remove the separate statutory clearance requirements identified by the NGT."},sources:[COMING_UP_S5.inoPIB]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"The INO collaboration's public FAQ continues to describe the proposal, its proposed location in Bodi West Hills and its earlier funding approval, and says pre-project work is under way. The page provides no dated 2026 evidence of renewed excavation, construction contracts or completion of the NGT-directed clearances. The current legal and construction status therefore remains unverified from the public materials checked."},sources:[COMING_UP_S5.inoFAQ,COMING_UP_S5.inoEAC]}
  ],
  questions:[
    {status:"open",q:{en:"Has the National Board for Wildlife granted the clearance required after the NGT order, and on what date?"}},
    {status:"open",q:{en:"Has the Union environment ministry issued a fresh environmental clearance, or has the 2011 clearance remained in abeyance?"}},
    {status:"open",q:{en:"What is the current status of the NGT proceedings and any subsequent appeals or court orders?"}},
    {status:"open",q:{en:"Has any construction, excavation or tender activity restarted at Pottipuram, supported by dated official records?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sri-lankan-tamil-refugees-tamil-nadu-citizenship-return", added:"2026-12-09", uid:"TN-2026-062",
  slug:"sri-lankan-tamil-refugees-tamil-nadu-citizenship-return-legal-status", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Sri Lankan Tamil refugees in Tamil Nadu: citizenship, legal status and voluntary return"},
  summary:{en:"About 89,000 Sri Lankan refugees, mostly Tamils, were reported to be living in India as of 1 June 2025, with most in Tamil Nadu. Many have lived in India for decades and some were born here, but long-term residence does not automatically confer Indian citizenship. Tamil Nadu has sought a clearer route for eligible people to apply for citizenship or long-term visas. In August 2026, Sri Lanka approved special arrangements for eligible refugees who wish to return voluntarily, subject to nationality verification and security clearance. This tracker follows the legal position, camp welfare, citizenship applications and safe voluntary repatriation."},
  notice:{en:"The number of approximately 89,000 is a reported national total as of 1 June 2025, not a current count of Tamil Nadu camp residents alone. The 2025 Indian exemption for people who arrived by 9 January 2015 concerns specified immigration-document and prosecution issues; it does not itself grant citizenship. Sri Lanka's return arrangements apply to people who choose to return and satisfy verification and security requirements. Return must be voluntary and should not be treated as a substitute for a lawful stay or citizenship pathway for those who wish to remain in India."},
  nextStepText:{en:"Track any Union Home Ministry order responding to Tamil Nadu's citizenship and long-term-visa requests; publish the number of applications received, accepted and rejected by eligibility category; and monitor the number of refugees who voluntarily return under Sri Lanka's new arrangements. Also check camp housing, welfare delivery and independent safeguards for informed consent."},
  updates:[
    {n:1,date:"2025-06-01",type:"document",text:{en:"A parliamentary committee report recorded approximately 89,000 Sri Lankan refugees in India, mostly Tamils, as of 1 June 2025. It listed 92 voluntary repatriations during 2025 up to the reporting cut-off. The report identified lack of valid travel documents as a major obstacle for people who had fled during the civil war."},sources:[COMING_UP_S5.refugeeParliament]},
    {n:2,date:"2025-09-02",type:"document",text:{en:"The Union government issued an exemption for Sri Lankan Tamils who had taken shelter in India up to 9 January 2015 in relation to specified passport, visa and travel-document requirements. The measure provided relief from prosecution for the covered documentation issue; it did not confer Indian citizenship or remove every restriction on their legal status."},sources:[COMING_UP_S5.refugeeCM,COMING_UP_S5.refugeeParliament]},
    {n:3,date:"2026-02-15",type:"reaction",text:{en:"Tamil Nadu Chief Minister M.K. Stalin wrote to the Prime Minister seeking citizenship for eligible Sri Lankan Tamils and long-term legal clarity for others. He referred to an advisory committee's recommendations for people born in India before 30 June 1987, people with an Indian parent, spouses of Indian citizens and people of Indian origin with supporting documents. The letter was a request to the Union government, not a grant of citizenship."},sources:[COMING_UP_S5.refugeeCM]},
    {n:4,date:"2026-08-19",type:"document",text:{en:"Sri Lanka's government told Parliament that its Cabinet had approved special arrangements to facilitate voluntary return by eligible refugees from India who had left without valid documents. The reported process requires nationality verification through Sri Lankan diplomatic missions and security clearance. Those wishing to return were advised to contact the Sri Lankan mission in Chennai."},sources:[COMING_UP_S5.refugeeReturn,COMING_UP_S5.refugeeParliament]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"Tamil Nadu's Rehabilitation and Welfare of Non-Resident Tamils department continues to describe camp registration, housing, allowances and voluntary-return exit permits. Its public scheme page also lists proposals on citizenship and long-term visas, but these proposals are not proof that the Union government has created a new citizenship pathway. The latest public parliamentary report says there is no general provision currently available for this refugee group to acquire Indian citizenship solely by virtue of refugee status."},sources:[COMING_UP_S5.refugeeTN,COMING_UP_S5.refugeeSchemes,COMING_UP_S5.refugeeParliament]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Union Home Ministry responded to Tamil Nadu's request to process eligible citizenship and long-term-visa applications using state-issued identity records?"}},
    {status:"open",q:{en:"How many people are currently in Tamil Nadu camps, outside camps, and in special camps, with a dated official breakdown?"}},
    {status:"open",q:{en:"How many refugees have voluntarily returned under Sri Lanka's August 2026 arrangements, and what safeguards ensure the decision is informed and voluntary?"}},
    {status:"open",q:{en:"Which categories of India-born or Indian-origin people have actually obtained citizenship, passports or long-term visas, and what evidence supports those numbers?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k6.js ---- */
/* Sixth researched batch from Coming Up: shortlist items 59, 60, 62 and 65.
   Checked through 9 December 2026. Commission recommendations are distinguished from
   government action; proposed infrastructure is distinguished from sanctioned work;
   separate investigations are kept separate; allegations in terrorism prosecutions
   remain allegations unless adjudicated. */
var COMING_UP_S6 = {
  jayaCabinet:{n:"The Indian Express — Cabinet decision on Arumughaswamy Commission report (30 August 2022)",u:"https://indianexpress.com/article/cities/chennai/tn-cabinet-jaya-death-panel-report-before-assembly-enquiry-against-sasikala-8119897/"},
  jayaRTI:{n:"The Federal — RTI response says no final decision on Jayalalithaa Commission recommendations (9 June 2026)",u:"https://thefederal.com/category/states/south/tamil-nadu/jayalalithaa-death-probe-no-decision-yet-on-panel-report-says-tn-govt-246010"},
  expresswayRS:{n:"Rajya Sabha — Ministry of Road Transport and Highways answer on Chennai-Salem eight-lane corridor (31 July 2024)",u:"https://sansad.in/getFile/annex/265/AU1077_RBxFls.pdf?source=pqars"},
  expresswayTNIE:{n:"The New Indian Express — Centre unlikely to sanction new expressways in Tamil Nadu; Chennai-Salem project shelved (27 November 2026)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Nov/27/new-expressways-off-the-table-for-tn-as-centre-favours-highway-upgrades"},
  rgSealdah:{n:"The New Indian Express — Sealdah court convicts Sanjay Roy (18 January 2025)",u:"https://www.newindianexpress.com/india/2025/Jan/18/accused-charged-in-rg-kar-rape-murder-case-by-sealdah-court"},
  rgAppeal:{n:"The Indian Express — Calcutta High Court admits CBI appeal on sentence (7 February 2025)",u:"https://indianexpress.com/article/cities/kolkata/rg-kar-calcutta-hc-cbi-sanjoy-roy-punishment-9822471/"},
  rgHC:{n:"The Indian Express — Calcutta High Court expresses dissatisfaction with SIT probe (26 June 2026)",u:"https://indianexpress.com/article/cities/kolkata/calcutta-high-court-expresses-displeasure-over-investigation-by-sit-in-rg-kar-case-10757811/lite/"},
  rg13:{n:"The Times of India — CBI submits 13th status report in RG Kar case (15 September 2026)",u:"https://timesofindia.indiatimes.com/city/kolkata/cbi-submits-13th-probe-status-report-in-rg-kar-case/articleshow/134271257.cms"},
  rgSealed:{n:"ThePrint/PTI — CBI submits sealed report to Calcutta High Court (24 September 2026)",u:"https://theprint.in/india/r-g-kar-rape-murder-conspiracy-probe-cbi-submits-report-to-cal-hc/3052730/"},
  rgCremation:{n:"The Times of India — Calcutta High Court transfers cremation-related probe to CBI (2 October 2026)",u:"https://timesofindia.indiatimes.com/city/kolkata/rg-kar-victim-cremation-case-calcutta-high-court-directs-khardah-police-station-to-hand-over-probe-to-cbi/amp_articleshow/134625721.cms"},
  rg14:{n:"Deccan Chronicle — CBI submits 14th status report at Sealdah court (20 November 2026)",u:"https://www.deccanchronicle.com/nation/west-bebga-cbi-files-rg-kar-probe-status-report-at-court-2006388"},
  redNIA1:{n:"National Investigation Agency — Chargesheet against ten accused (14 May 2026)",u:"https://www.nia.mha.gov.in/en/secure-pdf/view/7ffbeb5c1012c6a988439fe69acbde9e"},
  redNIA2:{n:"National Investigation Agency — Supplementary chargesheet against three more accused (27 June 2026)",u:"https://www.nia.mha.gov.in/en/secure-pdf/view/272ba31e732f56e797860266a28962f9"},
  redCourt:{n:"The New Indian Express — Delhi court takes cognisance of NIA chargesheet (30 August 2026)",u:"https://www.newindianexpress.com/cities/delhi/2026/Aug/30/delhi-court-takes-cognisance-of-niachargesheet-on-red-fort-blast"}
};

STORIES.push({
  id:"jayalalithaa-death-inquiry-commission-action", added:"2026-12-09", uid:"TN-2026-063",
  slug:"jayalalithaa-death-inquiry-arumughaswamy-commission-action-taken", scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Jayalalithaa death inquiry: what action has the government taken on the Commission report?"},
  summary:{en:"The Justice A. Arumughaswamy Commission of Inquiry examined the circumstances surrounding former Chief Minister J. Jayalalithaa's hospitalisation and death in December 2016. It submitted its report to the Tamil Nadu government in August 2022. The State Cabinet said it would obtain legal advice on recommendations for an inquiry involving V.K. Sasikala and others, and place the report before the Assembly after considering action. An RTI response reported in June 2026 said the government had not reached a final decision and that relevant departments and police authorities were still examining follow-up action. This tracker follows the report's publication, government decisions and any actual inquiry or prosecution."},
  notice:{en:"A Commission of Inquiry report contains findings and recommendations; it does not itself establish criminal guilt or automatically initiate prosecution. A recommendation for a government inquiry is not the same as an FIR, chargesheet or court finding. The June 2026 RTI response is the latest specific public update located in the sources checked; it does not disclose confidential case files or internal notes."},
  nextStepText:{en:"Obtain the complete action-taken report, any legal opinion, Cabinet decision, Assembly papers and orders initiating or declining departmental or criminal proceedings. The government should identify which recommendations were accepted, rejected or remain under examination, with dates and reasons."},
  updates:[
    {n:1,date:"2017-11-22",type:"event",text:{en:"The Justice A. Arumughaswamy Commission began its inquiry into the circumstances surrounding Jayalalithaa's hospitalisation and death. Its terms of reference covered the events and treatment leading to her death."},sources:[COMING_UP_S6.jayaCabinet]},
    {n:2,date:"2022-04-26",type:"event",text:{en:"The Commission completed its hearings, according to contemporaneous reporting. The inquiry had been in progress since November 2017."},sources:[COMING_UP_S6.jayaCabinet]},
    {n:3,date:"2022-08-27",type:"document",text:{en:"Justice Arumughaswamy submitted the final report to the Tamil Nadu government. The report included recommendations for further government inquiry into the role of V.K. Sasikala and others."},sources:[COMING_UP_S6.jayaCabinet]},
    {n:4,date:"2022-08-29",type:"document",text:{en:"The State Cabinet decided to seek legal opinion on the recommendations and to place the report before the Legislative Assembly after taking due action. The government said the report would be examined before deciding on further inquiry."},sources:[COMING_UP_S6.jayaCabinet]},
    {n:5,date:"2026-06-09",type:"document",text:{en:"An RTI response reported by The Federal said the government had not taken a final decision on the Commission's recommendations. The Public Department said the Health and Family Welfare Department, Chief Secretariat officials and police authorities were examining follow-up action. It also said it had no information about a Cabinet decision on the matter."},sources:[COMING_UP_S6.jayaRTI]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Commission report been tabled in the Assembly, and where is the official action-taken report?"}},
    {status:"open",q:{en:"Which recommendations have been accepted, rejected or referred for legal advice, and what are the dates of those decisions?"}},
    {status:"open",q:{en:"Has any departmental inquiry, police investigation or criminal proceeding been formally initiated because of the report?"}},
    {status:"open",q:{en:"If no final decision has been made, which departments are responsible and what is the expected decision date?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"chennai-salem-eight-lane-expressway-status", added:"2026-12-09", uid:"TN-2026-064",
  slug:"chennai-salem-eight-lane-expressway-project-status-land-acquisition", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Chennai–Salem eight-lane expressway: a project stalled by clearances and opposition"},
  summary:{en:"The proposed 277-km Chennai–Salem greenfield expressway was planned as a high-speed corridor under the Bharatmala programme. Land acquisition and environmental issues led to litigation, and the Supreme Court's directions required statutory clearances before acquisition could proceed. In a July 2024 parliamentary answer, the Union government said the detailed project report had been awarded but the project could not move forward because of litigation and clearances; formal land-acquisition and completion timelines depended on later sanction and viability. In November 2026, The New Indian Express reported that the Centre had shelved the project and was prioritising upgrades to existing highways. No current sanctioned construction programme was found in the sources checked."},
  notice:{en:"A detailed project report, route survey or earlier land-acquisition activity is not equivalent to a sanctioned and funded highway project. The July 2024 parliamentary answer is an official statement that the project had not proceeded to further processing. The November 2026 report describes the project as shelved, based on the Centre's wider policy position; the sources checked do not include a formal cancellation order or a fresh government notification withdrawing the project."},
  nextStepText:{en:"Seek a formal written decision from the Ministry of Road Transport and Highways and NHAI on whether the DPR remains active, has been cancelled or is awaiting re-sanction. Verify the status of land acquired or notified, compensation and court cases, and whether any alternative alignment or highway-upgrade proposal has replaced the greenfield corridor."},
  updates:[
    {n:1,date:"2018-01-01",type:"document",text:{en:"The Centre proposed a 277-km Chennai–Salem greenfield expressway under the Bharatmala programme. The project was promoted as a high-speed corridor, but faced opposition over land acquisition and environmental concerns."},sources:[COMING_UP_S6.expresswayRS,COMING_UP_S6.expresswayTNIE]},
    {n:2,date:"2019-12-08",type:"court",text:{en:"The Supreme Court's directions, as later summarised in reporting, required the authorities to obtain the necessary environmental and forest permissions and bring those issues to finality before proceeding with land acquisition. The project therefore remained subject to statutory clearances and litigation."},sources:[COMING_UP_S6.expresswayRS]},
    {n:3,date:"2024-07-31",type:"document",text:{en:"In a written Rajya Sabha answer, the Union Road Transport and Highways Ministry said the detailed project report had been awarded, but delays due to litigation and clearances meant the project could not be taken up for further processing. It said award, completion and land-acquisition timelines could be fixed only after sanction, subject to traffic projections, technical and economic viability, funds and priority."},sources:[COMING_UP_S6.expresswayRS]},
    {n:4,date:"2026-11-17",type:"reaction",text:{en:"The New Indian Express reported that the Union government told Tamil Nadu's Highways Minister it was unlikely to sanction new expressway projects in the State in the near future and preferred upgrading existing highways. The report described the Chennai–Salem greenfield expressway as shelved. A formal cancellation order was not included in the report."},sources:[COMING_UP_S6.expresswayTNIE]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"The latest public status located remains that the project has not advanced to a sanctioned construction programme. The 2024 parliamentary answer and November 2026 reporting point to a stalled or shelved proposal, but a formal NHAI or Ministry cancellation notification was not located."},sources:[COMING_UP_S6.expresswayRS,COMING_UP_S6.expresswayTNIE]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Union government formally cancelled the Chennai–Salem expressway, or is the DPR still technically active?"}},
    {status:"open",q:{en:"What is the current status of environmental and forest clearances, and have the relevant court proceedings reached finality?"}},
    {status:"open",q:{en:"How much land was acquired or notified, what compensation was paid, and what happens to those parcels if the project is shelved?"}},
    {status:"open",q:{en:"Which highway-upgrade projects, if any, are intended to replace the proposed greenfield corridor?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"rg-kar-hospital-case-followup-investigation-appeals", added:"2026-12-09", uid:"TN-2026-065",
  slug:"rg-kar-case-sanjay-roy-appeals-cbi-conspiracy-probe-status", scope:"national", place:{en:"Kolkata, West Bengal",ta:"கொல்கத்தா, மேற்கு வங்கம்"}, status:"court", court:"mhc",
  title:{en:"RG Kar case: conviction, sentence appeal and the separate CBI conspiracy investigation"},
  summary:{en:"A Sealdah court convicted Sanjay Roy in January 2025 for the rape and murder of an on-duty trainee doctor at RG Kar Medical College and Hospital and sentenced him to life imprisonment. The CBI appealed against the sentence; the Calcutta High Court admitted that appeal while dismissing the State government's separate appeal. Separately, the victim's parents sought investigation into alleged evidence destruction and a wider conspiracy. In 2026, the High Court directed a new CBI special investigation team to examine those issues. The CBI submitted a sealed report to the High Court and continued filing status reports at the trial court, including a 14th report on 20 November 2026. These are separate proceedings: the original conviction is not the same as the wider conspiracy investigation."},
  notice:{en:"The convicted person, Sanjay Roy, was sentenced to life imprisonment; the CBI's appeal seeking a harsher sentence is a separate appellate proceeding. Allegations of a wider conspiracy or evidence destruction remain under investigation and must not be presented as proven facts. The victim's family has raised concerns about the investigation. Court proceedings concerning the sealed report are in-camera, so details not publicly disclosed should not be inferred."},
  nextStepText:{en:"Track the Calcutta High Court's next orders on the CBI appeal and sealed conspiracy report, the status of the cremation-related investigation transferred to the CBI, and any further chargesheets or final reports. Record only publicly available court findings and distinguish them from submissions by the family or investigating agency."},
  updates:[
    {n:1,date:"2025-01-18",type:"court",text:{en:"The Sealdah court convicted Sanjay Roy for the rape and murder of the trainee doctor. The conviction followed the criminal trial in the original case."},sources:[COMING_UP_S6.rgSealdah]},
    {n:2,date:"2025-01-20",type:"court",text:{en:"The trial court sentenced Roy to life imprisonment for the remainder of his natural life. The sentence was later challenged by the CBI, which sought a death sentence."},sources:[COMING_UP_S6.rgAppeal]},
    {n:3,date:"2025-02-07",type:"court",text:{en:"The Calcutta High Court admitted the CBI's appeal challenging the life sentence and dismissed the West Bengal government's separate appeal. The appeal therefore continued at the instance of the CBI."},sources:[COMING_UP_S6.rgAppeal]},
    {n:4,date:"2026-05-21",type:"court",text:{en:"The Calcutta High Court directed the CBI to constitute a special investigation team to examine the victim family's allegations about events surrounding the case and the handling of evidence. This was a separate investigation from the trial that convicted Roy."},sources:[COMING_UP_S6.rgHC]},
    {n:5,date:"2026-08-28",type:"court",text:{en:"The High Court expressed dissatisfaction with the progress of the CBI investigation and directed the agency to submit a report explaining the investigative trail and the alleged involvement of other persons. The court set a further hearing and sought a sealed report."},sources:[COMING_UP_S6.rgHC]},
    {n:6,date:"2026-09-15",type:"document",text:{en:"The CBI's new team submitted its 13th status report to the Sealdah court. The agency said it had examined documents, CCTV, medical and forensic material and that some aspects remained under investigation. The victim's parents said they were not satisfied that all relevant persons had been examined."},sources:[COMING_UP_S6.rg13]},
    {n:7,date:"2026-09-24",type:"court",text:{en:"The CBI submitted a sealed report to the Calcutta High Court on its investigation into the alleged conspiracy. The court scheduled further in-camera arguments for 20 November. The report's contents were not made public in the reporting cited here."},sources:[COMING_UP_S6.rgSealed]},
    {n:8,date:"2026-10-02",type:"court",text:{en:"The Calcutta High Court transferred a separate investigation into allegations surrounding the victim's cremation from Khardah police to the CBI, directing the local police to hand over the records to the CBI special investigation team. This is distinct from the original trial and the court-monitored conspiracy inquiry."},sources:[COMING_UP_S6.rgCremation]},
    {n:9,date:"2026-11-20",type:"document",text:{en:"The CBI submitted its 14th status report at Sealdah court on the fresh investigation. Reports said it referred to statements from the victim's parents and people connected with the cremation, as well as collection of records and electronic material. The report's full contents were not publicly available in the sources checked."},sources:[COMING_UP_S6.rg14]}
  ],
  questions:[
    {status:"open",q:{en:"What orders did the Calcutta High Court pass after the 20 November 2026 hearing on the sealed CBI report?"}},
    {status:"open",q:{en:"Has the CBI filed any supplementary chargesheet or final report arising from the wider conspiracy investigation?"}},
    {status:"open",q:{en:"What is the present status of the CBI's appeal against Roy's life sentence?"}},
    {status:"open",q:{en:"What is the outcome of the separate CBI investigation into allegations surrounding the cremation, and have any charges been filed?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"red-fort-blast-nia-case-court-proceedings", added:"2026-12-09", uid:"TN-2026-066",
  slug:"red-fort-area-blast-nia-investigation-chargesheet-court-case", scope:"national", place:{en:"New Delhi, India",ta:"புதுடெல்லி, இந்தியா"}, status:"court", court:"district",
  title:{en:"Red Fort area blast case: NIA chargesheets and the court proceedings"},
  summary:{en:"The National Investigation Agency is prosecuting the Red Fort area blast case arising from an incident in Delhi in November 2025. The NIA filed an initial chargesheet against ten accused in May 2026 and a supplementary chargesheet against three more in June. A Delhi court took cognisance of the chargesheets in August 2026 and listed the matter for procedural steps involving the accused and case documents. The investigation agency's allegations remain to be tested in court. The current public record located for this tracker does not establish that the trial has begun or that any accused has been convicted."},
  notice:{en:"This tracker focuses on the legal process and does not reproduce operational details of the attack. A chargesheet is an allegation by the prosecution, not proof of guilt. The principal person identified by the NIA in its case is deceased; the legal status of each other accused must be followed individually through court orders. The NIA's claims about alleged affiliations or conspiracy are attributed to the agency and are not stated as independent findings."},
  nextStepText:{en:"Obtain the court's detailed cognisance order, track supply of documents and framing of charges, and identify any bail or discharge orders. The next substantive milestone is the trial court's order on charges and commencement of evidence; do not describe the matter as being at trial until that is verified."},
  updates:[
    {n:1,date:"2025-11-01",type:"event",text:{en:"A major blast incident occurred in the Red Fort area of Delhi in November 2025. The National Investigation Agency subsequently took over the case. This tracker records the investigation and court process without detailing the means or operational circumstances of the attack."},sources:[COMING_UP_S6.redNIA1]},
    {n:2,date:"2026-05-14",type:"document",text:{en:"The NIA announced that it had filed a chargesheet against ten accused. The agency attributed the incident to an alleged conspiracy and described its evidence in the chargesheet. These remain prosecution allegations pending judicial determination."},sources:[COMING_UP_S6.redNIA1]},
    {n:3,date:"2026-06-27",type:"document",text:{en:"The NIA filed a supplementary chargesheet naming three additional accused, including one described by the agency as absconding. The total number of people named in the agency's chargesheets rose to thirteen."},sources:[COMING_UP_S6.redNIA2]},
    {n:4,date:"2026-08-29",type:"court",text:{en:"A Delhi court took cognisance of the NIA chargesheet. Reporting said the matter was listed for procedural compliance, including supplying the chargesheet and related documents to the accused. Taking cognisance does not amount to a finding of guilt or commencement of the evidentiary trial."},sources:[COMING_UP_S6.redCourt]},
    {n:5,date:"2026-12-09",type:"document",text:{en:"The latest public court development located in the sources checked is the August cognisance order and the listing for further procedural steps. No publicly accessible later order confirming framing of charges or commencement of trial was located for this tracker."},sources:[COMING_UP_S6.redCourt,COMING_UP_S6.redNIA2]}
  ],
  questions:[
    {status:"open",q:{en:"Has the court completed supply of the chargesheet and relied-upon documents to all accused?"}},
    {status:"open",q:{en:"Has the court framed charges, discharged any accused or fixed a date for commencement of trial?"}},
    {status:"open",q:{en:"What is the current custody or bail status of each accused, and have any orders been stayed or appealed?"}},
    {status:"open",q:{en:"Has the NIA filed any further supplementary report or disclosed additional evidence through court filings?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k7.js ---- */
/* Seventh researched batch from Coming Up: shortlist items 68–71.
   Checked through 9 December 2026. Public disclosures are not treated as proof of
   criminal quid pro quo; the SIR Bihar ruling is not over-generalised to every
   challenge; appointment-law litigation remains pending; and the transgender
   amendment is tracked without treating interim orders as a final constitutional ruling. */
var COMING_UP_S7 = {
  ebJudgment:{n:"Supreme Court of India — Electoral Bonds judgment and disclosure directions (15 February 2024)",u:"https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024"},
  ebSIT:{n:"Supreme Court of India — Order declining a court-monitored SIT investigation (2 August 2024)",u:"https://www.api.sci.gov.in/supremecourt/2024/17622/17622_2024_1_30_54391_Order_02-Aug-2024.pdf"},
  ebReview:{n:"LiveLaw — Review petition filed against refusal to order an SIT probe (22 January 2025)",u:"https://www.livelaw.in/top-stories/review-sought-of-supreme-court-order-rejecting-plea-to-confiscate-electoral-bond-donations-281679"},
  sirPIB:{n:"Press Information Bureau, Ministry of Law and Justice — Phased SIR and safeguards (25 July 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289473&lang=1&reg=3"},
  sirPhase2:{n:"Election Commission of India — SIR Phase II begins in nine States and three UTs (4 November 2025)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2186480&lang=2&reg=3"},
  sirSC:{n:"Supreme Court of India — Landmark summary of ADR v Election Commission, 27 May 2026",u:"https://www.sci.gov.in/landmark-judgment-summaries/"},
  sirDelhi:{n:"The Indian Express — Supreme Court says legality of 'logical discrepancy' deletions remains open (29 October 2026)",u:"https://indianexpress.com/article/legal-news/supreme-court-eci-voter-deletion-sir-10940990/"},
  sirECI:{n:"Election Commission of India — Special Summary Revision instructions dated 16 November 2026",u:"https://www.eci.gov.in/eci/public/api/document?id=17560"},
  cecLaw:{n:"The Indian Express — Five-judge Constitution Bench to hear challenge to CEC appointment law (8 December 2026)",u:"https://indianexpress.com/article/legal-news/supreme-court-five-judge-constitution-bench-cec-ec-appointment-law-december-8-10993143/"},
  cecLatest:{n:"The Indian Express — Supreme Court rejects recall pleas and schedules merits hearing for January (9 December 2026)",u:"https://indianexpress.com/article/legal-news/supreme-court-rejects-plea-recall-september-23-split-verdict-constitutional-validity-of-2023-law-on-cec-ec-appointment-10996816/"},
  transCase:{n:"Supreme Court Observer — Laxmi Narayan Tripathi v Union of India, challenge to the 2026 amendment",u:"https://www.scobserver.in/cases/challenge-to-the-transgender-persons-amendment-act-2026/"},
  transGazette:{n:"The Gazette of India — Transgender Persons (Protection of Rights) Amendment Act, 2026 (30 March 2026)",u:"https://www.livelaw.in/pdf_upload/2026/04/04/transgender-act-665708.pdf"},
  transStay:{n:"Hindustan Times — Supreme Court stays High Court proceedings and considers transfer of amendment challenges (15 June 2026)",u:"https://www.hindustantimes.com/india-news/sc-stays-high-court-proceedings-on-challenges-to-transgender-amendment-act-101781508975458.html"},
  transNotice:{n:"The Indian Express — Supreme Court issues notice but declines interim stay on transgender amendment (4 May 2026)",u:"https://indianexpress.com/article/legal-news/supreme-court-transgender-persons-protection-rights-amendment-act-2026-stay-denied-10671887/lite/"}
};

STORIES.push({
  id:"electoral-bonds-disclosure-and-investigation", added:"2026-12-09", uid:"TN-2026-067",
  slug:"electoral-bonds-disclosure-quid-pro-quo-investigation-status", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"ongoing",
  title:{en:"Electoral bonds: disclosure, alleged quid pro quo and the status of investigations"},
  summary:{en:"The Supreme Court struck down the Electoral Bond Scheme in February 2024, holding that anonymous political funding violated voters' right to information. The Court directed disclosure of bond purchases and encashments, and the Election Commission published the data. Petitioners later sought a court-monitored investigation into alleged quid pro quo arrangements between donors, political parties and public authorities. In August 2024, the Supreme Court declined to order a special investigation team, saying ordinary legal remedies should first be used. A review petition was reported in January 2025. The central unresolved question is whether specific, evidence-backed complaints have led to ordinary criminal or regulatory investigations and outcomes."},
  notice:{en:"The Supreme Court's decision to strike down the scheme was a constitutional ruling about transparency and statutory amendments. It did not establish that every bond donation involved bribery or a quid pro quo. The Court's refusal to order an SIT was not a finding that no wrongdoing occurred; it directed petitioners towards ordinary remedies for individual grievances. This tracker distinguishes the published donation data, allegations, complaints, investigations and any adjudicated findings."},
  nextStepText:{en:"Track the review petition and any case-specific FIRs, CBI/ED/Income Tax inquiries, regulatory orders or court proceedings arising from individual complaints. A useful public record would link each alleged donor-beneficiary transaction to a complaint, investigating authority, case number and final outcome."},
  updates:[
    {n:1,date:"2024-02-15",type:"court",text:{en:"A five-judge Constitution Bench of the Supreme Court declared the Electoral Bond Scheme and related statutory amendments unconstitutional. The Court held that information about political funding is necessary for voters to exercise their right to information and struck down provisions enabling anonymous political contributions and unlimited corporate donations."},sources:[COMING_UP_S7.ebJudgment]},
    {n:2,date:"2024-03-11",type:"court",text:{en:"The Supreme Court issued directions to give effect to the judgment, requiring the State Bank of India to provide purchase and redemption details to the Election Commission for publication. The disclosures were intended to connect donors, bond purchases and recipient political parties."},sources:[COMING_UP_S7.ebJudgment]},
    {n:3,date:"2024-03-14",type:"document",text:{en:"The Election Commission published the electoral-bond data received from SBI. The disclosure made donor and recipient information publicly searchable, enabling journalists, researchers and petitioners to examine timing and patterns. The data alone does not establish criminal intent or a quid pro quo."},sources:[COMING_UP_S7.ebJudgment]},
    {n:4,date:"2024-08-02",type:"court",text:{en:"The Supreme Court dismissed petitions seeking a court-monitored Special Investigation Team to investigate alleged quid pro quo arrangements. The Court said individual grievances should be pursued through ordinary criminal-law remedies and that an open-ended inquiry was premature without those remedies being invoked."},sources:[COMING_UP_S7.ebSIT]},
    {n:5,date:"2025-01-22",type:"document",text:{en:"A review petition was reported as filed against the Supreme Court's August 2024 order declining an SIT investigation and refusing to order confiscation of political donations. The petition sought reconsideration of the Court's approach to allegations emerging from the disclosed data."},sources:[COMING_UP_S7.ebReview]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"The sources checked for this tracker did not establish a final order on the reported review petition or a consolidated national investigation into all electoral-bond transactions. The Supreme Court's August 2024 direction remains that specific allegations must be pursued through ordinary legal remedies. Any new case-specific investigation must be recorded separately rather than inferred from the donor data."},sources:[COMING_UP_S7.ebSIT,COMING_UP_S7.ebReview]}
  ],
  questions:[
    {status:"open",q:{en:"What is the current status and next hearing date of the review petition filed in January 2025?"}},
    {status:"open",q:{en:"Which specific complaints have resulted in FIRs, preliminary enquiries or formal investigations by CBI, ED, Income Tax or state agencies?"}},
    {status:"open",q:{en:"Have any courts or investigating agencies established a quid pro quo in a specific donor-recipient transaction?"}},
    {status:"open",q:{en:"Have any political parties been ordered to return donations, or have any donors or public officials been charged or convicted in a case arising from the bond disclosures?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"special-intensive-revision-voter-rolls-india", added:"2026-12-09", uid:"TN-2026-068",
  slug:"special-intensive-revision-voter-rolls-deletions-court-challenges", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"court", court:"sc",
  title:{en:"Voter-list Special Intensive Revision: deletions, safeguards and court challenges"},
  summary:{en:"The Election Commission has carried out Special Intensive Revision of electoral rolls in phases. The first phase was conducted in Bihar ahead of its 2025 Assembly election; a second phase covered nine States and three Union Territories from October 2025 to April 2026. The Supreme Court upheld the Election Commission's authority to conduct SIR in the Bihar case in May 2026. Separate challenges continued over how particular categories of voters are treated, including the use of 'logical discrepancy' as a ground for scrutiny or deletion. In October 2026, the Supreme Court said it had not finally decided the legality of that ground in the Delhi proceedings. The tracker follows the distinction between the general power to revise rolls and the legality of specific procedures."},
  notice:{en:"The May 2026 Supreme Court judgment concerned the Bihar SIR and the Commission's statutory authority; it should not be described as blanket approval of every later phase, category or deletion criterion. The Court expressly said in October 2026 that the legality of 'logical discrepancy' as a ground for deletion was not decided by the Bihar ruling. Deletions from draft rolls are not necessarily final: claims, objections, restoration and appeals must be tracked separately."},
  nextStepText:{en:"Track state-wise final rolls and deletion/restoration statistics, the orders in pending Supreme Court challenges, and the process for voters to file claims and appeals. Compare draft-to-final roll changes by constituency and publish the number of notices served, objections accepted, names restored and appeals pending."},
  updates:[
    {n:1,date:"2025-06-24",type:"event",text:{en:"The Election Commission began the first phase of SIR in Bihar ahead of the State Assembly election. The process involved door-to-door enumeration, draft rolls, claims and objections, and publication of a final roll."},sources:[COMING_UP_S7.sirPIB]},
    {n:2,date:"2025-11-04",type:"event",text:{en:"The second phase of SIR began across nine States and three Union Territories, including Tamil Nadu, according to the Ministry of Law and Justice. The phase ran through April 2026 and included house-to-house enumeration, draft publication, claims and objections and appeals."},sources:[COMING_UP_S7.sirPIB]},
    {n:3,date:"2026-05-27",type:"court",text:{en:"In Association for Democratic Reforms v Election Commission of India, the Supreme Court upheld the Election Commission's authority to conduct the Bihar SIR under the Representation of the People Act and Article 324. The judgment addressed the Bihar exercise and its statutory basis."},sources:[COMING_UP_S7.sirSC,COMING_UP_S7.sirPIB]},
    {n:4,date:"2026-07-25",type:"document",text:{en:"The Ministry of Law and Justice told the Lok Sabha that SIR had been conducted in phases and described safeguards including repeated attempts to contact electors, recording reasons before deletion, draft-roll publication, claims and objections, and appeals. These are the government's description of the process; actual implementation must be assessed state by state."},sources:[COMING_UP_S7.sirPIB]},
    {n:5,date:"2026-10-29",type:"court",text:{en:"While hearing challenges to Delhi's SIR, the Supreme Court said the legality of treating 'logical discrepancy' as a ground to remove voters had not been finally decided in the Bihar case. The Court asked the ECI to consider allowing voters omitted from draft rolls to submit forms and sought to address the practical claims process."},sources:[COMING_UP_S7.sirDelhi]},
    {n:6,date:"2026-11-16",type:"document",text:{en:"The Election Commission issued instructions for a Special Summary Revision in Karnataka and Meghalaya, with draft rolls scheduled for 1 December and final rolls for 20 January 2027. This is a different, less intensive revision process and should not be confused with the SIR phases under litigation."},sources:[COMING_UP_S7.sirECI]}
  ],
  questions:[
    {status:"open",q:{en:"What final orders have been passed in the Supreme Court challenges to SIR in Delhi and other States after the 29 October hearing?"}},
    {status:"open",q:{en:"How many voters were removed from draft rolls and how many were restored before final publication in each State?"}},
    {status:"open",q:{en:"What legal standard governs the use of 'logical discrepancy', and has the Supreme Court ruled on it?"}},
    {status:"open",q:{en:"Are claims, objections and appeals being disposed of within the statutory timelines, and are district-wise figures published?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"chief-election-commissioner-appointment-law-challenge", added:"2026-12-09", uid:"TN-2026-069",
  slug:"chief-election-commissioner-appointment-law-supreme-court-challenge", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"court", court:"sc",
  title:{en:"Who appoints the Election Commission? Supreme Court challenge to the 2023 law"},
  summary:{en:"The Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023 changed the selection committee for appointments. It replaced the Chief Justice of India with a Union Cabinet Minister nominated by the Prime Minister, alongside the Prime Minister and the Leader of the Opposition in the Lok Sabha. Petitioners argue that this weakens the independence of the Election Commission and departs from the Supreme Court's 2023 interim arrangement. After a split verdict in September 2026, the Supreme Court has listed the constitutional challenge before a five-judge Constitution Bench. On 9 December 2026, the Court rejected recall pleas and scheduled the merits hearing for 19 January 2027. No final ruling on the law's validity has been delivered."},
  notice:{en:"The 2023 Act is in force unless stayed or struck down. The 2023 Supreme Court judgment prescribed a committee including the CJI only until Parliament enacted a law; it did not itself permanently entrench that arrangement. The present case concerns whether the replacement committee created by Parliament is constitutionally valid. The split verdict and subsequent referral do not amount to a final judgment."},
  nextStepText:{en:"Follow the five-judge Constitution Bench hearing scheduled for 19 January 2027, the issues framed, the Union government's response and any interim directions affecting future appointments. The key outcome is whether the Court upholds, reads down or strikes down the 2023 selection mechanism."},
  updates:[
    {n:1,date:"2023-03-02",type:"court",text:{en:"In Anoop Baranwal v Union of India, the Supreme Court directed that appointments to the Election Commission should be recommended by a committee comprising the Prime Minister, the Leader of the Opposition and the Chief Justice of India until Parliament enacted a law on the subject."},sources:[COMING_UP_S7.cecLaw]},
    {n:2,date:"2023-12-28",type:"document",text:{en:"Parliament enacted the Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023. The law's selection committee consists of the Prime Minister, the Leader of the Opposition in the Lok Sabha and a Union Cabinet Minister nominated by the Prime Minister; the CJI is not a member."},sources:[COMING_UP_S7.cecLaw]},
    {n:3,date:"2026-09-23",type:"court",text:{en:"A two-judge Supreme Court bench delivered a split verdict on challenges to the 2023 appointment law. The disagreement concerned whether the issue required consideration by a larger bench. The split meant the constitutional question remained unresolved."},sources:[COMING_UP_S7.cecLaw,COMING_UP_S7.cecLatest]},
    {n:4,date:"2026-12-08",type:"court",text:{en:"The Supreme Court considered the challenge before a five-judge Constitution Bench. The proceedings also involved applications seeking recall or modification of the earlier split verdict."},sources:[COMING_UP_S7.cecLaw]},
    {n:5,date:"2026-12-09",type:"court",text:{en:"The Supreme Court rejected the recall applications and scheduled a merits hearing before the five-judge Constitution Bench for 19 January 2027. The Court has not yet ruled on the constitutionality of the 2023 Act."},sources:[COMING_UP_S7.cecLatest]}
  ],
  questions:[
    {status:"open",q:{en:"Will the five-judge Constitution Bench uphold the 2023 selection committee or require the CJI to be included?"}},
    {status:"open",q:{en:"What constitutional test will the Court apply to Election Commission independence and institutional autonomy?"}},
    {status:"open",q:{en:"Will the Court issue interim directions governing appointments made before the final judgment?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"transgender-persons-amendment-act-2026-supreme-court", added:"2026-12-09", uid:"TN-2026-070",
  slug:"transgender-persons-amendment-act-2026-supreme-court-case-status", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"court", court:"sc",
  title:{en:"Transgender Persons Amendment Act 2026: Supreme Court challenge and interim protections"},
  summary:{en:"The Transgender Persons (Protection of Rights) Amendment Act, 2026 changed the legal framework for recognising transgender identity, including provisions challenged as removing or restricting self-perceived gender identity and requiring medical or certificate-based recognition. Petitioners argue that the changes violate constitutional rights to equality, dignity, autonomy and privacy and conflict with the Supreme Court's NALSA judgment. In May 2026, the Supreme Court issued notice but declined an interim stay. In June, it stayed proceedings in several High Courts while considering transfer or consolidation of the cases. The challenge remained pending in the Supreme Court as of the latest case update located in October 2026."},
  notice:{en:"The Supreme Court has not delivered a final judgment on the constitutionality of the 2026 amendment in the sources checked. Refusal to grant an interim stay does not mean the Act has been upheld. A stay of proceedings in other High Courts is a case-management order, not a ruling on the merits. The Union's assurance that existing identity cards will not be disrupted should be tracked separately from the law's future application."},
  nextStepText:{en:"Track the next Supreme Court hearing, any transfer or consolidation order, the Union's counter-affidavit and any interim directions protecting existing identity documents. The decisive milestone is a reasoned judgment on self-identification, medical certification and the constitutional validity of the amended provisions."},
  updates:[
    {n:1,date:"2026-03-30",type:"document",text:{en:"Parliament enacted the Transgender Persons (Protection of Rights) Amendment Act, 2026. The amendments prompted constitutional challenges concerning the recognition process and the removal or restriction of self-perceived gender identity."},sources:[COMING_UP_S7.transCase,COMING_UP_S7.transNotice]},
    {n:2,date:"2026-05-04",type:"court",text:{en:"The Supreme Court issued notice to the Union and States on petitions challenging the amendment but declined to grant an interim stay at that stage. The Court indicated that the matter should be placed before a three-judge bench."},sources:[COMING_UP_S7.transNotice,COMING_UP_S7.transCase]},
    {n:3,date:"2026-05-25",type:"document",text:{en:"The Central Government notified 25 May 2026 as the commencement date for the Amendment Act. The Act therefore came into force while constitutional challenges were pending."},sources:[COMING_UP_S7.transGazette,COMING_UP_S7.transCase]},
    {n:4,date:"2026-06-15",type:"court",text:{en:"The Supreme Court issued notice on the Union government's transfer petitions and stayed proceedings in the High Courts hearing related challenges. The Court considered whether the petitions should be transferred or consolidated so that the constitutional questions could be heard in one forum."},sources:[COMING_UP_S7.transStay]},
    {n:5,date:"2026-08-17",type:"court",text:{en:"The Supreme Court considered interim protection concerning transgender identity cards already issued under the 2019 Act. The Union government gave an assurance that existing identity cards would not be disrupted while the legal challenge was pending, as summarised in the Supreme Court Observer's case tracker."},sources:[COMING_UP_S7.transCase]},
    {n:6,date:"2026-10-31",type:"document",text:{en:"The Supreme Court Observer's case tracker continued to list the challenge as pending before a three-judge bench. It recorded that the Court had not granted interim relief at the initial stage and that the High Court proceedings remained stayed pending the Supreme Court's handling of the transfer and constitutional challenges."},sources:[COMING_UP_S7.transCase,COMING_UP_S7.transStay]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Supreme Court transferred or consolidated all High Court challenges, and what is the next hearing date?"}},
    {status:"open",q:{en:"Will the Court protect self-perceived gender identity as a constitutional right, and how will it assess the medical-certification provisions?"}},
    {status:"open",q:{en:"What is the precise scope of the Union's assurance about existing identity cards, and does it cover renewals and benefits?"}},
    {status:"open",q:{en:"Has the Union filed its counter-affidavit, and what statutory or constitutional justification does it give for the amended recognition process?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k8.js ---- */
/* Eighth researched batch from Coming Up: shortlist items 72, 75, 77 and 78.
   Checked through 9 December 2026. Convictions, sentence suspensions, and remission
   decisions are distinguished; the Hathras case is treated as a public trial, not a
   settled inquiry; Adani US criminal, SEC civil and Indian SEBI matters are separated;
   NSA detention revocation is not equated with a Ladakh political settlement. */
var COMING_UP_S8 = {
  bilkis2024:{n:"Supreme Court of India — Judgment quashing remission granted to 11 convicts (8 January 2024)",u:"https://www.sci.gov.in/"},
  bilkisNov:{n:"The Indian Express — Supreme Court suspends sentences and grants bail to two convicts (17 November 2026)",u:"https://indianexpress.com/article/explained/explained-law/bilkis-bano-case-two-convicts-bail-remission-explained-10966587/"},
  bilkisLatest:{n:"The Indian Express — Supreme Court allows Bilkis Bano to join convicts' appeals (7 December 2026)",u:"https://indianexpress.com/article/legal-news/supreme-court-allows-bilkis-bano-plea-appeals-2-convicts-gujarat-riots-case-10994848/lite/"},
  hathrasInquiry:{n:"The Indian Express — Judicial inquiry report tabled in Uttar Pradesh Assembly (6 March 2025)",u:"https://indianexpress.com/article/cities/lucknow/not-ruling-out-criminal-conspiracy-judicial-panel-report-on-hathras-stampede-tabled-in-up-assembly-9871035/"},
  hathrasTrial:{n:"The Week/PTI — Prosecution witness testimony in Hathras stampede trial (16 January 2026)",u:"https://www.theweek.in/wire-updates/national/2026/01/16/hathras-stampede-case-testimony-of-key-witness-completed-next-hearing-on-jan-22.html"},
  hathrasCharge:{n:"The Times of India — Police file 3,200-page chargesheet against 11 accused (2 October 2024)",u:"https://timesofindia.indiatimes.com/india/hathras-stampede-up-police-files-3200-page-charge-sheet-names-organiser-10-others-as-accused/articleshow/113877228.cms"},
  hathrasNov:{n:"Amar Ujala — 46 witnesses examined in Hathras stampede trial; next hearing set for 19 November (13 November 2026)",u:"https://www.amarujala.com/uttar-pradesh/hathras/hathras-satsang-stampede-case-si-statement-recorded-2026-11-13"},
  adaniIndictment:{n:"United States District Court, Eastern District of New York — United States v. Adani, Memorandum and Order (10 August 2026)",u:"https://app.midpage.ai/document/united-states-v-adani--c91d3139-a333-4549-b5b6-caa71ce28666"},
  adaniUSSept:{n:"US District Court, Eastern District of New York — Memorandum and Order on remaining counts (3 September 2026)",u:"https://www.govinfo.gov/content/pkg/USCOURTS-nyed-1_24-cr-00433/pdf/USCOURTS-nyed-1_24-cr-00433-3.pdf"},
  adaniSEC:{n:"US Securities and Exchange Commission — Consent and proposed judgment in SEC v. Gautam Adani and Sagar Adani (14 May 2026)",u:"https://www.sec.gov/files/litigation/litreleases/2026/consents26554-sadani.pdf"},
  adaniSEBI:{n:"Adani Enterprises — Prospectus dated 4 December 2026, disclosures on SEBI proceedings",u:"https://www.nuvama.com/wp-content/uploads/2026/12/Adani-Enterprises-Limited_Prospectus-dated-December-4-2026.pdf"},
  adaniSEBIReuters:{n:"Reuters — SEBI proceedings and settlements involving Adani Group companies (22 September 2026)",u:"https://www.reuters.com/world/india/adani-firms-settle-markets-regulator-proceedings-over-disclosure-violations-2026-09-22/"},
  wangchukPIB:{n:"Ministry of Home Affairs / Press Information Bureau — Revocation of Sonam Wangchuk's detention (14 March 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240077&lang=1&reg=3"},
  ladakhOct15:{n:"The New Indian Express — No breakthrough in Ladakh talks; next meeting scheduled for 22 October (16 October 2026)",u:"https://www.newindianexpress.com/india/2026/Oct/16/no-breakthrough-in-ladakh-talks-with-centre-next-meeting-on-october-22"},
  ladakhOct22:{n:"The New Indian Express — October 22 Ladakh talks called off; Wangchuk reiterates demand for elected UT legislature (22 October 2026)",u:"https://www.newindianexpress.com/india/2026/Oct/22/sonam-wangchuk-accuses-centre-of-betrayal-as-ladakh-talks-are-called-off"}
};

STORIES.push({
  id:"bilkis-bano-convicts-appeals-and-bail", added:"2026-12-09", uid:"TN-2026-071",
  slug:"bilkis-bano-case-convicts-appeals-bail-and-survivor-hearing", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"court", court:"sc",
  title:{en:"Bilkis Bano case: two convicts get bail; survivor wins right to be heard in their appeals"},
  summary:{en:"The Supreme Court quashed the Gujarat government's remission of all 11 convicts in January 2024, holding that Gujarat was not the competent government to grant it because the trial had taken place in Mumbai. The convicts were ordered to return to prison. In October 2026, the Supreme Court suspended the life sentences and granted bail to two of the convicts, Bipinchand Joshi and Pradip Modhiya, while their appeals against conviction and sentence are pending. Bilkis Bano moved to be heard in those appeals. On 7 December 2026, the Court allowed her application to be impleaded. The merits of the appeals and her challenge to the bail order remain unresolved."},
  notice:{en:"The January 2024 judgment quashed the remission orders; it did not overturn the original convictions. The October 2026 order suspended the sentences and granted bail to two individuals pending their appeals; it did not acquit them. Bilkis Bano's impleadment on 7 December gives her a right to participate, but the Court has not yet decided her substantive challenge to the suspension of sentences or bail."},
  nextStepText:{en:"Track the next hearing on the two convicts' appeals, the survivor's submissions seeking reconsideration or cancellation of bail, and any reasoned order addressing notice and hearing rights. Separately verify whether the other nine convicts remain in custody and whether any other appeals have been filed."},
  updates:[
    {n:1,date:"2008-01-21",type:"court",text:{en:"A special CBI court in Mumbai convicted eleven men for rape and murder offences arising from the 2002 Gujarat riots and sentenced them to life imprisonment. The convictions were upheld by the Bombay High Court in 2017."},sources:[COMING_UP_S8.bilkisNov]},
    {n:2,date:"2022-08-15",type:"document",text:{en:"The Gujarat government released all eleven convicts under its remission policy. The decision was subsequently challenged before the Supreme Court."},sources:[COMING_UP_S8.bilkis2024]},
    {n:3,date:"2024-01-08",type:"court",text:{en:"The Supreme Court quashed the remission granted by Gujarat, holding that Maharashtra was the competent government because the trial had been conducted in Mumbai. The convicts were directed to surrender and return to prison."},sources:[COMING_UP_S8.bilkis2024]},
    {n:4,date:"2026-10-28",type:"court",text:{en:"The Supreme Court suspended the life sentences of Bipinchand Kanaiyalal Joshi and Pradip Ramanlal Modhiya and granted them bail pending their appeals. The bench noted their long period of incarceration and other individual circumstances. The order did not set aside their convictions."},sources:[COMING_UP_S8.bilkisNov]},
    {n:5,date:"2026-11-30",type:"document",text:{en:"Bilkis Bano filed an application seeking to be impleaded in the two convicts' appeals and to receive the complete case records. She said she had not been given notice before their sentences were suspended and bail was granted, and sought an opportunity to oppose that relief."},sources:[COMING_UP_S8.bilkisLatest]},
    {n:6,date:"2026-12-07",type:"court",text:{en:"A Supreme Court bench allowed Bilkis Bano's application to be made a party to the appeals. The Court said she had a right to be heard and indicated that both sides could make submissions later. It did not decide the merits of her challenge to the bail order at this hearing."},sources:[COMING_UP_S8.bilkisLatest]}
  ],
  questions:[
    {status:"open",q:{en:"When will the Supreme Court hear the substantive appeals of Joshi and Modhiya against their convictions and sentences?"}},
    {status:"open",q:{en:"Will Bilkis Bano seek cancellation or modification of the bail order, and what reasons will the Court give?"}},
    {status:"open",q:{en:"What is the present custody status of the other nine convicts after the 2024 remission judgment?"}},
    {status:"open",q:{en:"Will the Court clarify the circumstances in which a survivor must be notified before suspension of a convict's sentence or grant of bail?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"hathras-stampede-inquiry-and-trial", added:"2026-12-09", uid:"TN-2026-072",
  slug:"hathras-stampede-2024-judicial-inquiry-trial-witnesses", scope:"national", place:{en:"Hathras, Uttar Pradesh, India",ta:"ஹாத்ரஸ், உத்தரப் பிரதேசம்"}, status:"court", court:"district",
  title:{en:"Hathras stampede: inquiry findings, accountability and the slow-moving trial"},
  summary:{en:"The July 2024 stampede at a religious gathering in Hathras led to 121 deaths. A judicial inquiry report, tabled in the Uttar Pradesh Assembly in March 2025, identified lapses by organisers and local authorities and recommended that investigators examine a possible conspiracy angle. Police filed a chargesheet against eleven accused and the trial is under way. By November 2026, local reporting said 46 witnesses had been examined. The case involves a large witness list and remains far from a final judgment. This tracker separates the inquiry commission's findings, the prosecution case and the court's eventual determination of individual responsibility."},
  notice:{en:"The judicial commission's report is not a criminal conviction. Its recommendation to examine a possible conspiracy does not establish that a conspiracy occurred. The prosecution has named eleven accused; all are entitled to the presumption of innocence unless convicted. Published witness counts are snapshots from specific hearing dates and may change as evidence is recorded."},
  nextStepText:{en:"Track witness examination and cross-examination, any additional investigation arising from the judicial commission's report, and the court's findings on the organisers' and officials' responsibilities. Obtain the complete commission report and trial orders where publicly available."},
  updates:[
    {n:1,date:"2024-07-02",type:"event",text:{en:"A stampede occurred after a religious gathering in Hathras district, Uttar Pradesh. The incident resulted in 121 deaths and prompted criminal investigation, a judicial inquiry and scrutiny of crowd-management arrangements."},sources:[COMING_UP_S8.hathrasInquiry,COMING_UP_S8.hathrasTrial]},
    {n:2,date:"2024-07-09",type:"document",text:{en:"The Uttar Pradesh government announced a judicial inquiry commission to examine the circumstances of the stampede and responsibility for the event's organisation and administration."},sources:[COMING_UP_S8.hathrasInquiry]},
    {n:3,date:"2025-03-05",type:"document",text:{en:"A 1,670-page judicial inquiry report was tabled in the Uttar Pradesh Assembly. The report identified lapses by organisers and local police and administration, and said it could not rule out a criminal conspiracy, recommending that the SIT examine that angle. These are commission findings and recommendations, not a court verdict."},sources:[COMING_UP_S8.hathrasInquiry]},
    {n:4,date:"2024-10-01",type:"document",text:{en:"Police had filed a chargesheet against eleven accused, including an aide of the religious organiser. The trial proceeded on the basis of the chargesheet; the accused were reported to be on bail. The charges remain allegations to be tested through evidence."},sources:[COMING_UP_S8.hathrasTrial]},
    {n:5,date:"2026-01-16",type:"court",text:{en:"A key prosecution witness, a head constable associated with the Local Intelligence Unit, completed testimony and cross-examination. The trial court fixed the next hearing for 22 January. Reporting said the prosecution had listed 676 witnesses."},sources:[COMING_UP_S8.hathrasTrial]},
    {n:6,date:"2026-11-12",type:"court",text:{en:"A woman sub-inspector from Agra gave evidence in the trial. Amar Ujala reported that 46 witnesses had been examined by that hearing and that the next date was 19 November 2026. The witness count indicates that the evidentiary phase remains ongoing."},sources:[COMING_UP_S8.hathrasNov]}
  ],
  questions:[
    {status:"open",q:{en:"How many of the 676 prosecution witnesses have now been examined, and how many remain?"}},
    {status:"open",q:{en:"Has the SIT conducted any separate investigation into the possible conspiracy angle recommended by the judicial commission?"}},
    {status:"open",q:{en:"Have any public officials faced departmental action or prosecution for the lapses identified by the commission?"}},
    {status:"open",q:{en:"When will the prosecution evidence close, and what is the likely schedule for defence evidence and judgment?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"adani-us-indictment-sec-and-sebi-proceedings", added:"2026-12-09", uid:"TN-2026-073",
  slug:"adani-us-criminal-case-sec-civil-case-sebi-probe-status", scope:"national", place:{en:"India and United States",ta:"இந்தியா மற்றும் அமெரிக்கா"}, status:"ongoing",
  title:{en:"Adani US case and SEBI probe: criminal charges, civil settlement and Indian regulatory outcomes"},
  summary:{en:"The US Department of Justice indicted Gautam Adani, Sagar Adani and others in 2024 over alleged bribery and securities-fraud conduct connected to an Indian solar-energy project. The criminal case and the SEC's separate civil action followed different paths. In August 2026, a US court dismissed specified criminal counts with prejudice against Gautam Adani, Sagar Adani and Vneet Jaain, while reserving the position of five other defendants pending further DOJ submissions. The SEC civil case ended in consent judgments against Gautam and Sagar Adani, with civil penalties of US$6 million and US$12 million respectively, without admissions or denials of the allegations. In India, SEBI has dismissed or settled some proceedings, while other notices remained pending in the company's December 2026 prospectus."},
  notice:{en:"The US criminal indictment contained allegations, not findings of guilt. The 10 August 2026 court order dismissed Counts Two, Three and Four with prejudice as against Gautam Adani, Sagar Adani and Vneet Jaain, but reserved Counts One and Five against five other defendants; it did not dismiss every count against every defendant. The SEC civil judgments were entered on consent without admission or denial. SEBI settlements likewise should not be described as admissions of wrongdoing. The Indian regulatory proceedings cover multiple distinct allegations and entities."},
  nextStepText:{en:"Track the US docket for the remaining defendants and any further orders on the reserved counts; obtain the final SEC judgments and verify the civil penalties; and follow SEBI's pending order on the unpublished-price-sensitive-information notice and any further orders in the MPS and disclosure proceedings. Do not combine these separate matters into one claim that the entire case was either proved or dismissed."},
  updates:[
    {n:1,date:"2024-10-24",type:"document",text:{en:"A federal grand jury in the Eastern District of New York returned an indictment against Gautam Adani, Sagar Adani, Vneet Jaain and other executives. The prosecution alleged bribery and securities-fraud offences connected to a solar-energy project in India. The defendants were not convicted by the filing of the indictment."},sources:[COMING_UP_S8.adaniIndictment]},
    {n:2,date:"2024-11-20",type:"document",text:{en:"The US Securities and Exchange Commission filed a separate civil complaint against Gautam Adani and Sagar Adani alleging violations of US securities laws. The SEC matter was distinct from the Department of Justice's criminal prosecution."},sources:[COMING_UP_S8.adaniSEC]},
    {n:3,date:"2026-05-14",type:"document",text:{en:"The SEC filed consent papers in its civil case. Gautam Adani and Sagar Adani consented to final judgments without admitting or denying the complaint's allegations. The proposed penalties were US$6 million for Gautam Adani and US$12 million for Sagar Adani."},sources:[COMING_UP_S8.adaniSEC]},
    {n:4,date:"2026-08-10",type:"court",text:{en:"The Eastern District of New York granted in part the DOJ's motion to dismiss the criminal indictment. It dismissed Counts Two, Three and Four with prejudice as against Gautam Adani, Sagar Adani and Vneet Jaain. It reserved judgment on Counts One and Five against five other defendants pending further factual submissions by the Department of Justice."},sources:[COMING_UP_S8.adaniIndictment]},
    {n:5,date:"2026-08-10",type:"court",text:{en:"The US court entered final consent judgments in the SEC civil action against Gautam and Sagar Adani. The judgments imposed civil penalties of US$6 million and US$12 million respectively and permanently enjoined specified securities-law violations. The consent documents state that the defendants did not admit or deny the complaint's allegations."},sources:[COMING_UP_S8.adaniSEC]},
    {n:6,date:"2026-09-03",type:"court",text:{en:"A subsequent order in the criminal case denied without prejudice the DOJ's request to dismiss Counts One and Five against the five non-appearing defendants, requiring further support for the proposed dismissal. The August order therefore did not close the entire criminal case against every defendant."},sources:[COMING_UP_S8.adaniIndictment]},
    {n:7,date:"2026-09-22",type:"document",text:{en:"Reuters reported that four Adani Group companies paid a combined ₹1.51 crore to settle SEBI proceedings concerning alleged disclosure and audit-compliance violations. The companies settled without admitting or denying wrongdoing. These were specific regulatory proceedings, not a blanket resolution of all SEBI matters."},sources:[COMING_UP_S8.adaniSEBIReuters]},
    {n:8,date:"2026-12-04",type:"document",text:{en:"Adani Enterprises' prospectus dated 4 December disclosed that some SEBI show-cause notices had been dismissed and some matters settled. It also said a hearing concerning an allegation about communication of unpublished price-sensitive information involving Sagar Adani and another noticee had concluded, with SEBI's order awaited. A separate notice involving Pranav Adani and others remained pending. This is a company disclosure and should be read alongside SEBI's own orders when available."},sources:[COMING_UP_S8.adaniSEBI]}
  ],
  questions:[
    {status:"open",q:{en:"What final order did the US court make on the remaining criminal counts against the five other defendants?"}},
    {status:"open",q:{en:"Are the SEC consent judgments fully satisfied, and are there any further proceedings in the civil action?"}},
    {status:"open",q:{en:"What did SEBI decide on the pending notice involving Sagar Adani and alleged communication of unpublished price-sensitive information?"}},
    {status:"open",q:{en:"Which of the remaining SEBI investigations arising from the Hindenburg report have reached final orders, settlements or appeals?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"sonam-wangchuk-detention-ladakh-statehood-talks", added:"2026-12-09", uid:"TN-2026-074",
  slug:"sonam-wangchuk-nsa-release-ladakh-statehood-sixth-schedule-talks", scope:"national", place:{en:"Ladakh, India",ta:"லடாக், இந்தியா"}, status:"ongoing",
  title:{en:"Sonam Wangchuk released; Ladakh statehood and constitutional-safeguard talks remain unresolved"},
  summary:{en:"Climate activist Sonam Wangchuk was detained under the National Security Act in September 2025 after unrest in Leh. The Union Home Ministry revoked his detention with immediate effect on 14 March 2026, and he was released. His release did not resolve Ladakh's political demands for statehood, an elected legislature or constitutional safeguards, including protection under the Sixth Schedule or an Article 371-style arrangement. Talks between the Centre, Leh Apex Body and Kargil Democratic Alliance continued through 2026 but had not produced an agreement. A meeting scheduled for 22 October was called off after an earlier round yielded no breakthrough."},
  notice:{en:"The Ministry of Home Affairs' detention-revocation statement is an official decision; it does not amount to a judicial finding on the legality of the original detention. The demands for statehood, a legislature and constitutional safeguards are positions advanced by Ladakh representatives and activists. Reports of draft proposals or understandings should not be described as a binding agreement unless the Centre and regional bodies publish agreed text."},
  nextStepText:{en:"Watch for a new date for the cancelled Centre–Ladakh meeting, publication of the competing draft proposals, and any formal agreement on an elected UT legislature, statehood or constitutional safeguards. Separately track any legal proceedings or inquiry connected to Wangchuk's detention and the 2025 unrest."},
  updates:[
    {n:1,date:"2025-09-26",type:"event",text:{en:"The District Magistrate of Leh ordered Sonam Wangchuk's detention under the National Security Act following unrest in the region. The detention became part of the wider dispute over political representation and constitutional safeguards for Ladakh."},sources:[COMING_UP_S8.wangchukPIB]},
    {n:2,date:"2026-03-14",type:"document",text:{en:"The Ministry of Home Affairs announced that it had revoked Wangchuk's detention with immediate effect. The government said it wanted to create conditions for peace and constructive dialogue with stakeholders in Ladakh. Wangchuk was released from detention."},sources:[COMING_UP_S8.wangchukPIB]},
    {n:3,date:"2026-10-15",type:"event",text:{en:"A meeting between the Union Home Ministry sub-committee and Ladakh representatives ended without a breakthrough. The sides exchanged draft proposals and agreed to meet again in New Delhi on 22 October. The discussions focused on constitutional safeguards and a possible elected Union Territory-level body."},sources:[COMING_UP_S8.ladakhOct15]},
    {n:4,date:"2026-10-22",type:"event",text:{en:"The proposed meeting between the Centre and Ladakh representatives was called off. Wangchuk said the region's representatives wanted an elected Union Territory legislature and constitutional safeguards, and criticised the cancellation. No final agreement on statehood or safeguards was announced."},sources:[COMING_UP_S8.ladakhOct22]}
  ],
  questions:[
    {status:"open",q:{en:"Has the Union Home Ministry rescheduled the meeting that was called off on 22 October 2026?"}},
    {status:"open",q:{en:"Has the Centre accepted an elected Union Territory legislature, and what powers would it have?"}},
    {status:"open",q:{en:"What constitutional safeguards are on the table: Sixth Schedule, an Article 371-style provision, statehood or another arrangement?"}},
    {status:"open",q:{en:"Has any independent inquiry or court proceeding produced findings about Wangchuk's detention and the 2025 events in Leh?"}}
  ], promises:[], documents:[], related:[]
});


/* ---- batch-k9.js ---- */
/* Ninth researched batch from Coming Up: shortlist items 79–82.
   Checked through 9 December 2026. Caste enumeration is distinguished from Houselisting;
   a JPC chair's view is not a committee report or enacted law; compensation litigation
   is separate from Morbi's criminal trial; and Kavach's national rollout is not treated
   as proof of installation at the Balasore accident site. */
var COMING_UP_S9 = {
  censusPIB:{n:"Press Information Bureau, Ministry of Home Affairs — Census 2027 and caste enumeration (4 February 2026)",u:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223099&lang=1&reg=3"},
  censusPhase:{n:"Press Information Bureau — Census 2027 phases and schedule (25 April 2026)",u:"https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158344&lang=2&reg=3"},
  censusGazette:{n:"Gazette of India — Population Enumeration questionnaire, including caste question (14 August 2026)",u:"https://egazette.gov.in/WriteReadData/2026/275454.pdf"},
  censusSite:{n:"Office of the Registrar General and Census Commissioner — Census 2027 official schedule and notifications (updated 25 November 2026)",u:"https://www.censusindia.gov.in/census.website/en"},
  onoeBills:{n:"PRS Legislative Research — Constitution (129th Amendment) Bill, 2024 and Union Territories Laws (Amendment) Bill",u:"https://prsindia.org/billtrack/the-constitution-one-hundred-and-twenty-ninth-amendment-bill-2024"},
  onoeExtension:{n:"Akashvani News — Lok Sabha extends JPC tenure to final week of Winter Session 2026 (30 July 2026)",u:"https://newsonair.gov.in/lok-sabha-extends-tenure-of-jpc-on-one-nation-one-election/"},
  onoeChair:{n:"The Tribune — JPC chairman says simultaneous elections could be implemented before 2029 (9 December 2026)",u:"https://www.tribuneindia.com/news/india/after-women-quota-focus-on-onoe-as-jpc-chief-says-2029-rollout-possible/"},
  onoeReport:{n:"Outlook India — JPC consultations continue; report timing remains uncertain (6 December 2026)",u:"https://www.outlookindia.com/national/one-nation-one-election-report-month-delimitation-bills-jpc-update-narendra-modi"},
  morbiCharge:{n:"The Indian Express — Chargesheet names Oreva MD Jaysukh Patel (27 January 2023)",u:"https://indianexpress.com/article/cities/ahmedabad/morbi-bridge-collapse-chargesheet-industrialist-jaysukh-patel-prime-accused-8489696/lite/"},
  morbiDischarge:{n:"The Indian Express — Sessions court rejects discharge applications of seven accused (30 April 2025)",u:"https://indianexpress.com/article/cities/ahmedabad/court-rejects-discharge-applications-by-seven-accused-including-oreva-group-md-in-morbi-bridge-tragedy-9973426/"},
  morbiHC:{n:"The Times of India — Gujarat High Court defers Oreva MD's challenge to charge framing (28 October 2025)",u:"https://timesofindia.indiatimes.com/city/ahmedabad/morbi-bridge-collapse-hc-defers-oreva-mds-plea-challenging-charge-framing/articleshow/124879846.cms"},
  morbiSC:{n:"The Indian Express — Supreme Court issues notice on enhanced compensation plea (7 December 2026)",u:"https://indianexpress.com/article/legal-news/morbi-bridge-collapse-compensation-sc-plea-10995288/"},
  balasoreCRS:{n:"Rajya Sabha — Ministry of Railways answer on Commissioner of Railway Safety report (21 July 2023)",u:"https://sansad.in/getFile/annex/260/AU270.pdf?source=pqars"},
  balasoreCBI:{n:"Economic Times — CBI chargesheets three railway officials (3 September 2023)",u:"https://government.economictimes.indiatimes.com/news/secure-india/balasore-train-accident-cbi-files-chargesheet-against-three-railway-officials/103320641"},
  balasoreTrial:{n:"The Economic Times — Balasore crash trial still pending after chargesheet (18 June 2024)",u:"https://economictimes.indiatimes.com/industry/transportation/railways/balasore-crash-three-officials-charged-in-2023-case-still-stuck/articleshow/111066726.cms"},
  kavachPIB:{n:"Press Information Bureau, Ministry of Railways — Kavach 4.0 commissioned on 2,633 route-km as of 31 July 2026 (5 August 2026)",u:"https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2294805&lang=1&reg=3"}
};

STORIES.push({
  id:"census-2027-caste-enumeration-schedule", added:"2026-12-09", uid:"TN-2026-075",
  slug:"census-2027-caste-enumeration-questionnaire-and-schedule", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"ongoing",
  title:{en:"Census 2027: caste enumeration confirmed, questionnaire notified and rollout under way"},
  summary:{en:"The Union government decided in April 2025 to include caste enumeration in Census 2027. The government confirmed in February 2026 that caste details would be collected during the Population Enumeration phase, not the earlier Houselisting and Housing Census. The Registrar General notified the Population Enumeration questionnaire in the Gazette on 14 August 2026; it includes a specific Scheduled Caste / Scheduled Tribe / caste question. The first phase of house listing ran from April to September 2026, while the main Population Enumeration is scheduled for February 2027. Four election-bound States and areas have an accelerated schedule, with door-to-door enumeration from 1 December 2026 to 4 January 2027. The key issues now are the final operational instructions, how caste names and sub-categories will be recorded, and how data quality and privacy will be protected."},
  notice:{en:"The inclusion of a caste question is officially confirmed, but it does not mean that all caste classifications, spellings, sub-castes or enumeration protocols have been publicly explained in full. The Houselisting phase and Population Enumeration phase are distinct. The official Gazette questionnaire is the primary source for the question; the exact field instructions and coding rules should be checked when the Registrar General publishes them."},
  nextStepText:{en:"Track the final Population Enumeration instructions, state-wise reference dates, enumerator training, self-enumeration rules, treatment of caste names and synonyms, and data-protection safeguards. The next milestone is completion of the accelerated enumeration in the poll-bound States and the start of the nationwide Population Enumeration in February 2027."},
  updates:[
    {n:1,date:"2025-04-30",type:"document",text:{en:"The Cabinet Committee on Political Affairs decided to include caste enumeration in Census 2027. The decision marked a change from earlier post-Independence censuses, which systematically enumerated Scheduled Castes and Scheduled Tribes but not all castes."},sources:[COMING_UP_S9.censusPIB,COMING_UP_S9.censusPhase]},
    {n:2,date:"2026-02-04",type:"document",text:{en:"The Ministry of Home Affairs told Parliament that caste would be enumerated in the second phase of Census 2027, Population Enumeration. It said the first phase would collect housing and household information, and the questions for the second phase would be notified before that phase began."},sources:[COMING_UP_S9.censusPIB]},
    {n:3,date:"2026-04-01",type:"event",text:{en:"The first phase, Houselisting and Housing Census, was scheduled to run between April and September 2026, with a 30-day field period in each State or Union Territory and a 15-day self-enumeration window immediately beforehand. This phase was separate from the individual Population Enumeration."},sources:[COMING_UP_S9.censusPhase]},
    {n:4,date:"2026-08-14",type:"document",text:{en:"The Registrar General published the Population Enumeration questionnaire in the Gazette. It includes a question identifying Scheduled Caste, Scheduled Tribe or caste, alongside questions on religion, nationality, language, education, work and migration. This is the formal questionnaire for the second phase."},sources:[COMING_UP_S9.censusGazette,COMING_UP_S9.censusSite]},
    {n:5,date:"2026-11-25",type:"document",text:{en:"The official Census of India website listed the Phase II Population Enumeration questionnaire and Gazette notification among its new documents. It also published an accelerated schedule for four election-bound States/areas: self-enumeration from 16 to 30 November 2026, door-to-door enumeration from 1 December 2026 to 4 January 2027, and a revisional round from 5 to 9 January 2027."},sources:[COMING_UP_S9.censusSite]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"Census 2027 remains in its phased rollout. The accelerated Population Enumeration in the four poll-bound States/areas has begun; the nationwide Population Enumeration remains scheduled for February 2027, subject to state-specific notifications. No national caste data has yet been collected or published."},sources:[COMING_UP_S9.censusSite,COMING_UP_S9.censusPhase]}
  ],
  questions:[
    {status:"open",q:{en:"What detailed instructions will enumerators use to record caste names, spelling variants, sub-castes and people who do not identify with a listed category?"}},
    {status:"open",q:{en:"Will the Registrar General publish a coding framework and quality-control method before nationwide Population Enumeration begins?"}},
    {status:"open",q:{en:"How will the government protect sensitive individual caste data while publishing useful aggregated tables?"}},
    {status:"open",q:{en:"Will the accelerated schedule in poll-bound States affect comparability with the nationwide February 2027 reference date?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"one-nation-one-election-jpc-report-bills", added:"2026-12-09", uid:"TN-2026-076",
  slug:"one-nation-one-election-bills-jpc-report-parliament-status", scope:"national", place:{en:"India",ta:"இந்தியா"}, status:"ongoing",
  title:{en:"One Nation, One Election: JPC report still pending as the government renews its push"},
  summary:{en:"The Constitution (129th Amendment) Bill, 2024 and the Union Territories Laws (Amendment) Bill, 2024 were introduced in the Lok Sabha in December 2024 and referred to a 39-member Joint Parliamentary Committee. The bills seek to synchronise Lok Sabha and State Assembly elections, with a mechanism for a legislature formed after an early dissolution to serve only the remainder of the national cycle. The Lok Sabha extended the JPC's tenure to the first day of the final week of the 2026 Winter Session. In early December, the committee chair said consultations were continuing and that completing the report before the session would be difficult; on 9 December he separately said he personally believed the reform could be enacted before 2029. The bills have not yet been passed, and the committee's report remains the next formal milestone."},
  notice:{en:"The JPC chair's personal prediction about a 2029 implementation target is not a committee recommendation or government decision. The report is still pending. The bills require constitutional amendment and parliamentary approval; a JPC report does not itself enact the proposal. The 2026 delimitation legislation is a separate exercise and should not be conflated with One Nation, One Election."},
  nextStepText:{en:"Track the JPC's formal report, whether it is tabled during the Winter Session or the Budget Session, the committee's recommendations and dissent notes, and the government's decision to introduce amendments or seek a vote. The decisive milestones are passage by both Houses and any required State ratifications."},
  updates:[
    {n:1,date:"2024-12-17",type:"document",text:{en:"The government introduced the Constitution (129th Amendment) Bill, 2024 and the Union Territories Laws (Amendment) Bill, 2024 in the Lok Sabha. The proposals would enable simultaneous elections to the Lok Sabha and State Assemblies, with related provisions for specified Union Territories."},sources:[COMING_UP_S9.onoeBills]},
    {n:2,date:"2024-12-20",type:"document",text:{en:"The Lok Sabha referred the bills to a 39-member Joint Parliamentary Committee for detailed examination and stakeholder consultation. The committee began consultations in 2025."},sources:[COMING_UP_S9.onoeBills,COMING_UP_S9.onoeExtension]},
    {n:3,date:"2026-07-30",type:"document",text:{en:"The Lok Sabha approved an extension of the JPC's tenure until the first day of the final week of the Winter Session 2026. The extension reflected the committee's need for further consultation before reporting to Parliament."},sources:[COMING_UP_S9.onoeExtension]},
    {n:4,date:"2026-12-05",type:"reaction",text:{en:"The JPC chair told NDTV that the committee had visited ten States and held 25 meetings in Delhi, but wanted further consultations. He said completing the report before the Winter Session would be very difficult and that the full committee would decide when to submit it."},sources:[COMING_UP_S9.onoeReport]},
    {n:5,date:"2026-12-09",type:"reaction",text:{en:"JPC chairman P.P. Chaudhary said he personally believed there was no need to delay the reform and that Parliament could amend the Constitution before 2029. This was his stated expectation, not an adopted JPC recommendation or an enacted timetable. The committee report remained pending."},sources:[COMING_UP_S9.onoeChair,COMING_UP_S9.onoeReport]}
  ],
  questions:[
    {status:"open",q:{en:"Will the JPC submit its report during the Winter Session or defer it to the Budget Session in 2027?"}},
    {status:"open",q:{en:"What recommendations will the committee make on premature dissolution, the remainder of a term and synchronisation of State elections?"}},
    {status:"open",q:{en:"Will the report include dissent notes from opposition members and a detailed assessment of federalism and State autonomy?"}},
    {status:"open",q:{en:"Can the bills secure the constitutional special majority in both Houses and the required State ratifications before the proposed 2029 target?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"morbi-bridge-collapse-criminal-trial-compensation", added:"2026-12-09", uid:"TN-2026-077",
  slug:"morbi-bridge-collapse-trial-charge-framing-compensation-supreme-court", scope:"national", place:{en:"Morbi, Gujarat, India",ta:"மோர்பி, குஜராத்"}, status:"court", court:"sc",
  title:{en:"Morbi bridge collapse: criminal trial delayed while victims seek higher compensation"},
  summary:{en:"The suspension bridge over the Machchhu River in Morbi collapsed on 30 October 2022, killing 135 people. Police filed a chargesheet against ten accused, including Oreva Group managing director Jaysukh Patel. The sessions court rejected discharge applications filed by ten accused in April 2025, but the Gujarat High Court later deferred Patel's challenge to charge framing and made any trial-court charge-framing proceedings subject to further orders. The public record checked does not establish that the criminal trial has begun. Separately, the Gujarat High Court closed its suo motu compensation proceedings in August 2026 and directed families seeking exemplary damages to approach civil courts. On 7 December 2026, the Supreme Court issued notice on a petition seeking enhanced compensation. Criminal accountability and compensation are separate legal tracks."},
  notice:{en:"The chargesheet and allegations against the accused are not findings of guilt. The rejection of discharge applications did not itself amount to framing charges or commencement of trial. The Supreme Court's December 2026 notice concerns enhanced compensation, not the criminal prosecution. Reports of the High Court's 2025 stay and adjournment should not be treated as a final order on the merits of the criminal case."},
  nextStepText:{en:"Obtain the latest Gujarat High Court order on charge framing and any subsequent Morbi sessions-court order. Separately track the Supreme Court's response proceedings on exemplary compensation, the Gujarat government's and Oreva's replies, and whether families can obtain compensation without separate prolonged civil suits."},
  updates:[
    {n:1,date:"2022-10-30",type:"event",text:{en:"The pedestrian suspension bridge over the Machchhu River in Morbi collapsed. The disaster killed 135 people and led to a police investigation, a judicial inquiry and separate compensation proceedings."},sources:[COMING_UP_S9.morbiCharge,COMING_UP_S9.morbiSC]},
    {n:2,date:"2023-01-27",type:"document",text:{en:"Morbi police filed a chargesheet naming Oreva Group managing director Jaysukh Patel among ten accused. The case alleged culpable homicide not amounting to murder and other offences relating to the bridge's operation and maintenance."},sources:[COMING_UP_S9.morbiCharge]},
    {n:3,date:"2025-04-29",type:"court",text:{en:"The Morbi Sessions Court rejected discharge applications filed by ten accused, including Jaysukh Patel, seeking to be discharged from culpable-homicide charges. The public prosecutor said the next stage would be framing of charges. The order did not establish guilt."},sources:[COMING_UP_S9.morbiDischarge]},
    {n:4,date:"2025-10-28",type:"court",text:{en:"The Gujarat High Court adjourned Patel's petition challenging charge framing until 27 November 2025 and clarified that any trial-court proceedings on framing charges would remain subject to further orders. Victims also opposed proceeding without resolution of their applications seeking alteration of charges and further investigation."},sources:[COMING_UP_S9.morbiHC]},
    {n:5,date:"2026-08-21",type:"court",text:{en:"The Gujarat High Court closed its suo motu proceedings on compensation after overseeing a relief arrangement. It said claims for exemplary damages beyond that arrangement should be pursued in civil courts. The criminal case remained a separate matter."},sources:[COMING_UP_S9.morbiSC]},
    {n:6,date:"2026-12-07",type:"court",text:{en:"The Supreme Court issued notice to the Gujarat government, Morbi authorities and Ajanta Manufacturing (Oreva Group) on a petition seeking enhanced compensation, including up to ₹2 crore for each person killed. The petition challenges the Gujarat High Court's decision to leave exemplary-damages claims to civil courts. The notice does not decide the compensation claim."},sources:[COMING_UP_S9.morbiSC]}
  ],
  questions:[
    {status:"open",q:{en:"What is the latest Gujarat High Court order on the stay or challenge to charge framing, and have charges since been framed?"}},
    {status:"open",q:{en:"Has the criminal trial begun, and how many witnesses have been examined?"}},
    {status:"open",q:{en:"What responses will Gujarat, Morbi Municipality and Oreva file in the Supreme Court compensation case?"}},
    {status:"open",q:{en:"Will the Supreme Court allow exemplary compensation to be determined in public-law proceedings rather than forcing each family into separate civil suits?"}}
  ], promises:[], documents:[], related:[]
});

STORIES.push({
  id:"balasore-train-crash-cbi-trial-kavach-rollout", added:"2026-12-09", uid:"TN-2026-078",
  slug:"balasore-train-crash-cbi-trial-kavach-safety-rollout", scope:"national", place:{en:"Bahanaga Bazar, Balasore, Odisha, India",ta:"பாலசோர், ஒடிசா"}, status:"court", court:"district",
  title:{en:"Balasore train crash: CBI case remains before court as Kavach deployment expands"},
  summary:{en:"The June 2023 Balasore train crash prompted a Commissioner of Railway Safety inquiry and a CBI investigation. The CRS report attributed the accident to lapses in signalling-circuit alterations. The CBI filed a chargesheet against three railway employees in September 2023; the case was reported as pending before the trial court in June 2024. No later public order confirming a trial judgment was located in the sources checked. Separately, Indian Railways has expanded Kavach, its automatic train protection system. The Ministry of Railways reported that Kavach 4.0 had been commissioned on 2,633 route-km by 31 July 2026, with further trackside work under way. That national rollout figure does not establish that Kavach is installed at Bahanaga Bazar or that it would have prevented the specific signalling failure identified by the CRS."},
  notice:{en:"The CRS technical inquiry and the CBI criminal prosecution are separate. The CRS identified signalling-circuit alteration lapses; the CBI's charges against three employees remain allegations until decided by the trial court. Kavach is an automatic train protection system and should not be conflated with the signalling circuit and interlocking systems discussed in the CRS report. National Kavach deployment figures do not establish installation at the crash site."},
  nextStepText:{en:"Obtain the latest Special Judicial Magistrate / CBI court order and confirm whether charges have been framed, witnesses examined or the case transferred. Separately seek a location-specific Kavach status for Bahanaga Bazar, the date of any commissioning and the Railway Board's explanation of how Kavach interfaces with the signalling systems involved in the CRS findings."},
  updates:[
    {n:1,date:"2023-06-02",type:"event",text:{en:"A major train accident occurred near Bahanaga Bazar in Balasore district, Odisha. The incident led to a Commissioner of Railway Safety inquiry and a criminal investigation."},sources:[COMING_UP_S9.balasoreCRS,COMING_UP_S9.balasoreCBI]},
    {n:2,date:"2023-07-21",type:"document",text:{en:"The Ministry of Railways told the Rajya Sabha that the Commissioner of Railway Safety had submitted its inquiry report. It attributed the collision to lapses in signalling-circuit alterations carried out earlier and during related signalling work. The report focused on signalling failures, not on the absence or presence of Kavach at the site."},sources:[COMING_UP_S9.balasoreCRS]},
    {n:3,date:"2023-09-02",type:"document",text:{en:"The CBI filed a chargesheet against three railway employees—two signal engineers and a technician—alleging culpable homicide not amounting to murder, destruction of evidence and endangering railway passengers. The agency said further investigation into a possible larger conspiracy remained open."},sources:[COMING_UP_S9.balasoreCBI]},
    {n:4,date:"2024-06-18",type:"document",text:{en:"The Economic Times reported that the CBI case remained pending before the trial court and that the three railway employees had been chargesheeted. No conviction or final trial outcome was reported."},sources:[COMING_UP_S9.balasoreTrial]},
    {n:5,date:"2026-08-05",type:"document",text:{en:"The Ministry of Railways reported that Kavach Version 4.0 had been commissioned on 2,633 route-km as of 31 July 2026, covering sections of the Delhi–Mumbai and Delhi–Howrah routes. It also said trackside Kavach work had been taken up on 21,794 route-km. These are national deployment figures, not a location-specific confirmation for Bahanaga Bazar."},sources:[COMING_UP_S9.kavachPIB]},
    {n:6,date:"2026-12-09",type:"document",text:{en:"The latest public trial-status report located for the CBI case remains the June 2024 report that the case was pending before the trial court. The latest official Kavach update located is the August 2026 Ministry of Railways release. A newer court order and a site-specific Kavach commissioning record were not located in the sources checked."},sources:[COMING_UP_S9.balasoreTrial,COMING_UP_S9.kavachPIB]}
  ],
  questions:[
    {status:"open",q:{en:"Has the CBI trial progressed beyond the chargesheet, and what is the current status of charges and witness examination?"}},
    {status:"open",q:{en:"Has the CBI filed a supplementary report on the larger-conspiracy aspect, or has that investigation been closed?"}},
    {status:"open",q:{en:"Is Kavach 4.0 installed and commissioned at Bahanaga Bazar, and can the Railway Board provide a location-specific record?"}},
    {status:"open",q:{en:"What independent safety review has been completed on the signalling-circuit alteration procedures identified by the CRS?"}}
  ], promises:[], documents:[], related:[]
});
