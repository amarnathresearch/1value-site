/* Stories we are following next. Not yet published: each gets a full, sourced timeline when ready.
   n = shortlist number. When a story is published, remove it from this list. */
var WATCHLIST = [
 {
  "n": 4,
  "scope": "tn",
  "title": {
   "en": "Anbil Mahesh ₹100 crore school approvals case",
   "ta": "அன்பில் மகேஷ் ₹100 கோடி பள்ளி அனுமதி வழக்கு"
  },
  "check": {
   "en": "High Court bail verdict; chargesheet."
  }
 },
 {
  "n": 5,
  "scope": "tn",
  "title": {
   "en": "K.N. Nehru FIR based on ED material",
   "ta": "கே.என். நேரு மீது அமலாக்கத் துறை ஆவணங்கள் அடிப்படையிலான வழக்கு"
  },
  "check": {
   "en": "Progress of the investigation."
  }
 },
 {
  "n": 6,
  "scope": "tn",
  "title": {
   "en": "K. Ponmudi red sand mining case appeal",
   "ta": "க. பொன்முடி செம்மண் வழக்கு மேல்முறையீடு"
  },
  "check": {
   "en": "Appeal hearings against his acquittal."
  }
 },
 {
  "n": 7,
  "scope": "tn",
  "title": {
   "en": "V. Senthil Balaji cash-for-jobs case",
   "ta": "வி. செந்தில் பாலாஜி வேலைக்குப் பணம் வழக்கு"
  },
  "check": {
   "en": "Trial stage and dates."
  }
 },
 {
  "n": 8,
  "scope": "tn",
  "title": {
   "en": "TASMAC ₹1,000 crore ED case",
   "ta": "டாஸ்மாக் ₹1,000 கோடி அமலாக்கத் துறை வழக்கு"
  },
  "check": {
   "en": "Is the Supreme Court's stay on the ED probe still in place?"
  }
 },
 {
  "n": 9,
  "scope": "tn",
  "title": {
   "en": "Thiruparankundram hill lamp (Deepathoon) dispute",
   "ta": "திருப்பரங்குன்றம் மலை தீபத்தூண் சர்ச்சை"
  },
  "check": {
   "en": "Contempt proceedings and final hearing."
  }
 },
 {
  "n": 10,
  "scope": "tn",
  "title": {
   "en": "Election petition against CM Vijay (Perambur)",
   "ta": "முதலமைச்சர் விஜய்க்கு எதிரான பெரம்பூர் தேர்தல் வழக்கு"
  },
  "check": {
   "en": "Trial of the petition."
  }
 },
 {
  "n": 11,
  "scope": "tn",
  "title": {
   "en": "Veeramani POCSO case",
   "ta": "வீரமணி போக்சோ வழக்கு"
  },
  "check": {
   "en": "Has the chargesheet been filed?"
  }
 },
 {
  "n": 12,
  "scope": "tn",
  "title": {
   "en": "Sulur child rape and murder case (May 2026)",
   "ta": "சூலூர் சிறுமி பாலியல் வன்கொடுமை, கொலை வழக்கு (மே 2026)"
  },
  "check": {
   "en": "Trial progress."
  }
 },
 {
  "n": 13,
  "scope": "tn",
  "title": {
   "en": "Kallakurichi hooch tragedy (June 2024)",
   "ta": "கள்ளக்குறிச்சி கள்ளச்சாராய உயிரிழப்புகள் (ஜூன் 2024)"
  },
  "check": {
   "en": "CBI chargesheet; compensation; promised crackdown."
  }
 },
 {
  "n": 14,
  "scope": "tn",
  "title": {
   "en": "Vengaivayal water tank case (2022)",
   "ta": "வேங்கைவயல் குடிநீர்த் தொட்டி வழக்கு (2022)"
  },
  "check": {
   "en": "Trial status; demands for a CBI probe."
  }
 },
 {
  "n": 15,
  "scope": "tn",
  "title": {
   "en": "Murder of BSP leader K. Armstrong (July 2024)",
   "ta": "பகுஜன் சமாஜ் தலைவர் கே. ஆம்ஸ்ட்ராங் கொலை வழக்கு (ஜூலை 2024)"
  },
  "check": {
   "en": "Trial status."
  }
 },
 {
  "n": 16,
  "scope": "tn",
  "title": {
   "en": "Anna University sexual assault case (Dec 2024)",
   "ta": "அண்ணா பல்கலைக்கழக பாலியல் வன்கொடுமை வழக்கு (டிச 2024)"
  },
  "check": {
   "en": "Appeal; were the promised campus safety measures put in place?"
  }
 },
 {
  "n": 17,
  "scope": "tn",
  "title": {
   "en": "Pollachi sexual assault case",
   "ta": "பொள்ளாச்சி பாலியல் வன்கொடுமை வழக்கு"
  },
  "check": {
   "en": "Appeals; compensation to survivors."
  }
 },
 {
  "n": 18,
  "scope": "tn",
  "title": {
   "en": "Kodanad estate heist and murder case (2017)",
   "ta": "கொடநாடு கொள்ளை, கொலை வழக்கு (2017)"
  },
  "check": {
   "en": "Trial; further investigation."
  }
 },
 {
  "n": 19,
  "scope": "tn",
  "title": {
   "en": "Thoothukudi Sterlite police firing (2018)",
   "ta": "தூத்துக்குடி ஸ்டெர்லைட் துப்பாக்கிச் சூடு (2018)"
  },
  "check": {
   "en": "Action against officers; status of the plant."
  }
 },
 {
  "n": 20,
  "scope": "tn",
  "title": {
   "en": "Sathankulam custodial deaths (2020)",
   "ta": "சாத்தான்குளம் காவல் மரணங்கள் (2020)"
  },
  "check": {
   "en": "Trial verdict."
  }
 },
 {
  "n": 21,
  "scope": "tn",
  "title": {
   "en": "Kallakurichi school student death (2022)",
   "ta": "கள்ளக்குறிச்சி பள்ளி மாணவி மரணம் (2022)"
  },
  "check": {
   "en": "Case status."
  }
 },
 {
  "n": 22,
  "scope": "tn",
  "title": {
   "en": "Coimbatore car blast (Oct 2022)",
   "ta": "கோவை கார் குண்டுவெடிப்பு (அக் 2022)"
  },
  "check": {
   "en": "Trial status."
  }
 },
 {
  "n": 23,
  "scope": "tn",
  "title": {
   "en": "Ennore ammonia gas leak (Dec 2023)",
   "ta": "எண்ணூர் அம்மோனியா வாயுக் கசிவு (டிச 2023)"
  },
  "check": {
   "en": "Green tribunal findings; compensation."
  }
 },
 {
  "n": 24,
  "scope": "tn",
  "title": {
   "en": "Ennore oil spill after Cyclone Michaung (Dec 2023)",
   "ta": "மிக்ஜாம் புயலுக்குப் பின் எண்ணூர் எண்ணெய்க் கசிவு (டிச 2023)"
  },
  "check": {
   "en": "Compensation; cleanup."
  }
 },
 {
  "n": 25,
  "scope": "tn",
  "title": {
   "en": "Parandur airport land acquisition",
   "ta": "பரந்தூர் விமான நிலைய நில எடுப்பு"
  },
  "check": {
   "en": "Land acquisition status; the new government's stand."
  }
 },
 {
  "n": 26,
  "scope": "tn",
  "title": {
   "en": "Chennai Metro Phase 2",
   "ta": "சென்னை மெட்ரோ இரண்டாம் கட்டம்"
  },
  "check": {
   "en": "Which stretches opened, which are late."
  }
 },
 {
  "n": 27,
  "scope": "tn",
  "title": {
   "en": "Chennai flood preparedness and stormwater drains",
   "ta": "சென்னை வெள்ளத் தடுப்பும் மழைநீர் வடிகால்களும்"
  },
  "check": {
   "en": "Was the drain work finished? Flooding this monsoon?"
  }
 },
 {
  "n": 28,
  "scope": "tn",
  "title": {
   "en": "Keeladi excavation report",
   "ta": "கீழடி அகழாய்வு அறிக்கை"
  },
  "check": {
   "en": "Has the report been published?"
  }
 },
 {
  "n": 29,
  "scope": "tn",
  "title": {
   "en": "NEET exemption for Tamil Nadu",
   "ta": "தமிழ்நாட்டுக்கு நீட் விலக்கு"
  },
  "check": {
   "en": "The new government's next step."
  }
 },
 {
  "n": 30,
  "scope": "tn",
  "title": {
   "en": "The Governor and the state's bills",
   "ta": "ஆளுநரும் மாநில மசோதாக்களும்"
  },
  "check": {
   "en": "Relations under the new government."
  }
 },
 {
  "n": 31,
  "scope": "tn",
  "title": {
   "en": "Three-language policy and withheld school funds",
   "ta": "மும்மொழிக் கொள்கையும் நிறுத்திவைக்கப்பட்ட கல்வி நிதியும்"
  },
  "check": {
   "en": "Have the funds been released?"
  }
 },
 {
  "n": 32,
  "scope": "tn",
  "title": {
   "en": "Delimitation of Lok Sabha seats",
   "ta": "மக்களவைத் தொகுதி மறுசீரமைப்பு"
  },
  "check": {
   "en": "Census and delimitation timeline."
  }
 },
 {
  "n": 33,
  "scope": "tn",
  "title": {
   "en": "Mekedatu dam on the Cauvery",
   "ta": "காவிரியில் மேகதாது அணை"
  },
  "check": {
   "en": "Any approvals for the project."
  }
 },
 {
  "n": 34,
  "scope": "tn",
  "title": {
   "en": "Cauvery water releases",
   "ta": "காவிரி நீர் திறப்பு"
  },
  "check": {
   "en": "This year's releases compared with the orders."
  }
 },
 {
  "n": 35,
  "scope": "tn",
  "title": {
   "en": "Mullaiperiyar dam safety",
   "ta": "முல்லைப் பெரியாறு அணைப் பாதுகாப்பு"
  },
  "check": {
   "en": "Supreme Court hearings."
  }
 },
 {
  "n": 36,
  "scope": "tn",
  "title": {
   "en": "Katchatheevu island",
   "ta": "கச்சத்தீவு"
  },
  "check": {
   "en": "Any diplomatic step."
  }
 },
 {
  "n": 37,
  "scope": "tn",
  "title": {
   "en": "Tamil Nadu fishermen arrested by Sri Lanka",
   "ta": "இலங்கையால் கைது செய்யப்படும் தமிழக மீனவர்கள்"
  },
  "check": {
   "en": "How many fishermen and boats are still held?"
  }
 },
 {
  "n": 38,
  "scope": "tn",
  "title": {
   "en": "Free bus travel for women, expanded in 2026",
   "ta": "மகளிருக்கு இலவசப் பேருந்துப் பயணம், 2026 விரிவாக்கம்"
  },
  "check": {
   "en": "Coverage and funding."
  }
 },
 {
  "n": 39,
  "scope": "tn",
  "title": {
   "en": "The TVK government's election promises",
   "ta": "தவெக அரசின் தேர்தல் வாக்குறுதிகள்"
  },
  "check": {
   "en": "Each promise: done, pending or dropped."
  }
 },
 {
  "n": 40,
  "scope": "tn",
  "title": {
   "en": "Magalir Urimai Thogai (₹1,000 for women)",
   "ta": "மகளிர் உரிமைத் தொகை (₹1,000)"
  },
  "check": {
   "en": "Payments and coverage under the new government."
  }
 },
 {
  "n": 41,
  "scope": "tn",
  "title": {
   "en": "Tamil Nadu's debt",
   "ta": "தமிழ்நாட்டின் கடன்"
  },
  "check": {
   "en": "Budget figures; white paper."
  }
 },
 {
  "n": 42,
  "scope": "tn",
  "title": {
   "en": "Pending corruption cases and special courts",
   "ta": "நிலுவையில் உள்ள ஊழல் வழக்குகளும் சிறப்பு நீதிமன்றங்களும்"
  },
  "check": {
   "en": "Have the special courts been set up?"
  }
 },
 {
  "n": 43,
  "scope": "tn",
  "title": {
   "en": "Police action over social media posts and speeches",
   "ta": "சமூக ஊடகப் பதிவுகள், பேச்சுகளுக்காகக் காவல்துறை நடவடிக்கை"
  },
  "check": {
   "en": "Have the promised rules been published?"
  }
 },
 {
  "n": 44,
  "scope": "tn",
  "title": {
   "en": "Arrests over speeches against the Chief Minister",
   "ta": "முதலமைச்சருக்கு எதிரான பேச்சுகளுக்காகக் கைதுகள்"
  },
  "check": {
   "en": "Outcomes of the cases."
  }
 },
 {
  "n": 45,
  "scope": "tn",
  "title": {
   "en": "Rule on transporting minerals struck down",
   "ta": "கனிமங்கள் கொண்டு செல்லும் விதி ரத்து"
  },
  "check": {
   "en": "Will the state appeal?"
  }
 },
 {
  "n": 46,
  "scope": "tn",
  "title": {
   "en": "Stone quarry protests",
   "ta": "கல்குவாரி எதிர்ப்புப் போராட்டங்கள்"
  },
  "check": {
   "en": "The quarry permission case."
  }
 },
 {
  "n": 47,
  "scope": "tn",
  "title": {
   "en": "River sand mining ED case",
   "ta": "ஆற்று மணல் கொள்ளை அமலாக்கத் துறை வழக்கு"
  },
  "check": {
   "en": "Current status."
  }
 },
 {
  "n": 48,
  "scope": "tn",
  "title": {
   "en": "Temple entry pledge for non-Hindus",
   "ta": "ஆகமக் கோயில்களில் இந்து அல்லாதோர் உறுதிமொழி"
  },
  "check": {
   "en": "Implementation; appeal."
  }
 },
 {
  "n": 49,
  "scope": "tn",
  "title": {
   "en": "'Arohara' chant row at Tiruchendur",
   "ta": "திருச்செந்தூர் 'அரோகரா' முழக்கச் சர்ச்சை"
  },
  "check": {
   "en": "Any follow-up."
  }
 },
 {
  "n": 50,
  "scope": "tn",
  "title": {
   "en": "Tiruvannamalai landslide (Dec 2024)",
   "ta": "திருவண்ணாமலை நிலச்சரிவு (டிச 2024)"
  },
  "check": {
   "en": "Rehabilitation of families."
  }
 },
 {
  "n": 51,
  "scope": "tn",
  "title": {
   "en": "US tariffs and Tiruppur garment jobs",
   "ta": "அமெரிக்க வரிகளும் திருப்பூர் ஆடைத் தொழில் வேலைகளும்"
  },
  "check": {
   "en": "Job losses; effect of any trade deal."
  }
 },
 {
  "n": 52,
  "scope": "tn",
  "title": {
   "en": "Investment MoUs from the Global Investors Meet",
   "ta": "உலக முதலீட்டாளர் மாநாட்டு ஒப்பந்தங்கள்"
  },
  "check": {
   "en": "How many became real factories and jobs?"
  }
 },
 {
  "n": 53,
  "scope": "tn",
  "title": {
   "en": "Custodial death of temple guard Ajith Kumar (2025)",
   "ta": "கோயில் காவலர் அஜித்குமார் காவல் மரணம் (2025)"
  },
  "check": {
   "en": "CBI chargesheet; trial."
  }
 },
 {
  "n": 54,
  "scope": "tn",
  "title": {
   "en": "Kavin honour killing, Tirunelveli (2025)",
   "ta": "கவின் ஆணவக் கொலை, திருநெல்வேலி (2025)"
  },
  "check": {
   "en": "Trial; a separate law against honour killings?"
  }
 },
 {
  "n": 55,
  "scope": "tn",
  "title": {
   "en": "Chennai sanitation workers' protest (2025)",
   "ta": "சென்னை தூய்மைப் பணியாளர் போராட்டம் (2025)"
  },
  "check": {
   "en": "What happened to their jobs and pay."
  }
 },
 {
  "n": 56,
  "scope": "tn",
  "title": {
   "en": "Kudankulam nuclear plant expansion",
   "ta": "கூடங்குளம் அணுமின் நிலைய விரிவாக்கம்"
  },
  "check": {
   "en": "Project status; safety questions."
  }
 },
 {
  "n": 57,
  "scope": "tn",
  "title": {
   "en": "Neutrino observatory, Theni",
   "ta": "தேனி நியூட்ரினோ ஆய்வகம்"
  },
  "check": {
   "en": "Any revival of the project."
  }
 },
 {
  "n": 58,
  "scope": "tn",
  "title": {
   "en": "Sri Lankan Tamil refugees in Tamil Nadu camps",
   "ta": "தமிழக முகாம்களில் இலங்கைத் தமிழ் அகதிகள்"
  },
  "check": {
   "en": "Citizenship; return."
  }
 },
 {
  "n": 59,
  "scope": "tn",
  "title": {
   "en": "Jayalalithaa death inquiry follow-up",
   "ta": "ஜெயலலிதா மரண விசாரணையின் தொடர்ச்சி"
  },
  "check": {
   "en": "Was any action taken on the commission's report?"
  }
 },
 {
  "n": 60,
  "scope": "tn",
  "title": {
   "en": "Chennai-Salem eight-lane expressway",
   "ta": "சென்னை–சேலம் எட்டுவழிச் சாலை"
  },
  "check": {
   "en": "Project status."
  }
 },
 {
  "n": 61,
  "scope": "national",
  "title": {
   "en": "NEET-UG 2026 paper leak",
   "ta": "நீட் 2026 வினாத்தாள் கசிவு"
  },
  "check": {
   "en": "CBI chargesheet; changes to the exam."
  }
 },
 {
  "n": 62,
  "scope": "national",
  "title": {
   "en": "RG Kar hospital case, Kolkata",
   "ta": "கொல்கத்தா ஆர்.ஜி. கர் மருத்துவமனை வழக்கு"
  },
  "check": {
   "en": "Progress of the investigation."
  }
 },
 {
  "n": 63,
  "scope": "national",
  "title": {
   "en": "Air India Flight 171 crash (June 2025)",
   "ta": "ஏர் இந்தியா விமானம் 171 விபத்து (ஜூன் 2025)"
  },
  "check": {
   "en": "Final investigation report; compensation."
  }
 },
 {
  "n": 64,
  "scope": "national",
  "title": {
   "en": "Pahalgam terror attack (April 2025)",
   "ta": "பஹல்காம் பயங்கரவாதத் தாக்குதல் (ஏப் 2025)"
  },
  "check": {
   "en": "NIA chargesheet."
  }
 },
 {
  "n": 65,
  "scope": "national",
  "title": {
   "en": "Red Fort blast case (2025)",
   "ta": "செங்கோட்டை குண்டுவெடிப்பு வழக்கு (2025)"
  },
  "check": {
   "en": "Trial progress."
  }
 },
 {
  "n": 66,
  "scope": "national",
  "title": {
   "en": "Manipur violence",
   "ta": "மணிப்பூர் வன்முறை"
  },
  "check": {
   "en": "Relief camps; cases; return of displaced people."
  }
 },
 {
  "n": 67,
  "scope": "national",
  "title": {
   "en": "Waqf Amendment Act 2025",
   "ta": "வக்ஃபு திருத்தச் சட்டம் 2025"
  },
  "check": {
   "en": "Supreme Court verdict."
  }
 },
 {
  "n": 68,
  "scope": "national",
  "title": {
   "en": "Electoral bonds",
   "ta": "தேர்தல் பத்திரங்கள்"
  },
  "check": {
   "en": "Any probes into donations."
  }
 },
 {
  "n": 69,
  "scope": "national",
  "title": {
   "en": "Voter list special revision (SIR)",
   "ta": "வாக்காளர் பட்டியல் சிறப்புத் திருத்தம் (SIR)"
  },
  "check": {
   "en": "Deletions; complaints; court cases."
  }
 },
 {
  "n": 70,
  "scope": "national",
  "title": {
   "en": "Challenge to the powers of the Chief Election Commissioner",
   "ta": "தலைமைத் தேர்தல் ஆணையரின் அதிகாரங்கள் குறித்த வழக்கு"
  },
  "check": {
   "en": "Verdict."
  }
 },
 {
  "n": 71,
  "scope": "national",
  "title": {
   "en": "Transgender Persons Amendment Act 2026",
   "ta": "திருநர் உரிமைகள் திருத்தச் சட்டம் 2026"
  },
  "check": {
   "en": "Supreme Court verdict."
  }
 },
 {
  "n": 72,
  "scope": "national",
  "title": {
   "en": "Bilkis Bano case convicts",
   "ta": "பில்கிஸ் பானு வழக்குக் குற்றவாளிகள்"
  },
  "check": {
   "en": "Appeal outcome."
  }
 },
 {
  "n": 73,
  "scope": "national",
  "title": {
   "en": "Bengaluru stadium stampede (June 2025)",
   "ta": "பெங்களூரு மைதான நெரிசல் (ஜூன் 2025)"
  },
  "check": {
   "en": "Action after the inquiry."
  }
 },
 {
  "n": 74,
  "scope": "national",
  "title": {
   "en": "Maha Kumbh stampede (Jan 2025)",
   "ta": "மகா கும்பமேளா நெரிசல் (ஜன 2025)"
  },
  "check": {
   "en": "Inquiry commission report."
  }
 },
 {
  "n": 75,
  "scope": "national",
  "title": {
   "en": "Hathras stampede (July 2024)",
   "ta": "ஹாத்ரஸ் நெரிசல் (ஜூலை 2024)"
  },
  "check": {
   "en": "Trial; inquiry report."
  }
 },
 {
  "n": 76,
  "scope": "national",
  "title": {
   "en": "Wayanad landslide rehabilitation (2024)",
   "ta": "வயநாடு நிலச்சரிவு மறுவாழ்வு (2024)"
  },
  "check": {
   "en": "Have homes been handed over?"
  }
 },
 {
  "n": 77,
  "scope": "national",
  "title": {
   "en": "Adani US indictment and SEBI probe",
   "ta": "அதானி மீதான அமெரிக்கக் குற்றச்சாட்டும் செபி விசாரணையும்"
  },
  "check": {
   "en": "Case status in the US and India."
  }
 },
 {
  "n": 78,
  "scope": "national",
  "title": {
   "en": "Sonam Wangchuk detention, Ladakh",
   "ta": "சோனம் வாங்சுக் தடுப்புக் காவல், லடாக்"
  },
  "check": {
   "en": "Release; Ladakh statehood talks."
  }
 },
 {
  "n": 79,
  "scope": "national",
  "title": {
   "en": "Census with caste counting",
   "ta": "சாதிவாரிக் கணக்கெடுப்புடன் மக்கள்தொகைக் கணக்கெடுப்பு"
  },
  "check": {
   "en": "Timeline; when data is released."
  }
 },
 {
  "n": 80,
  "scope": "national",
  "title": {
   "en": "One Nation One Election bills",
   "ta": "ஒரே நாடு ஒரே தேர்தல் மசோதாக்கள்"
  },
  "check": {
   "en": "Joint committee report."
  }
 },
 {
  "n": 81,
  "scope": "national",
  "title": {
   "en": "Morbi bridge collapse (2022)",
   "ta": "மோர்பி பாலம் இடிந்த விபத்து (2022)"
  },
  "check": {
   "en": "Trial."
  }
 },
 {
  "n": 82,
  "scope": "national",
  "title": {
   "en": "Balasore train crash (2023)",
   "ta": "பாலசோர் ரயில் விபத்து (2023)"
  },
  "check": {
   "en": "Trial; rollout of the Kavach safety system."
  }
 },
 {
  "n": 83,
  "scope": "national",
  "title": {
   "en": "Nimisha Priya's death sentence in Yemen",
   "ta": "ஏமனில் நிமிஷா பிரியாவுக்கு மரண தண்டனை"
  },
  "check": {
   "en": "Talks with the victim's family."
  }
 },
 {
  "n": 84,
  "scope": "national",
  "title": {
   "en": "Shiv Sena (UBT) MPs merger case",
   "ta": "சிவசேனா (உத்தவ்) எம்.பி.க்கள் இணைப்பு வழக்கு"
  },
  "check": {
   "en": "Verdict."
  }
 },
 {
  "n": 85,
  "scope": "national",
  "title": {
   "en": "Sterling Biotech settlement",
   "ta": "ஸ்டெர்லிங் பயோடெக் சமரசத் தீர்வு"
  },
  "check": {
   "en": "Concerns about deterrence."
  }
 },
 {
  "n": 86,
  "scope": "world",
  "title": {
   "en": "Chemmani mass grave, Jaffna",
   "ta": "யாழ்ப்பாணம் செம்மணி மனிதப் புதைகுழி"
  },
  "check": {
   "en": "Findings; accountability."
  }
 },
 {
  "n": 87,
  "scope": "world",
  "title": {
   "en": "Sri Lanka war accountability and the missing",
   "ta": "இலங்கைப் போர்க் குற்றப் பொறுப்புக்கூறலும் காணாமல் போனோரும்"
  },
  "check": {
   "en": "UN Human Rights Council action."
  }
 },
 {
  "n": 88,
  "scope": "world",
  "title": {
   "en": "Indians trafficked to scam centres in Myanmar and Cambodia",
   "ta": "மியான்மர், கம்போடியா மோசடி மையங்களுக்குக் கடத்தப்படும் இந்தியர்கள்"
  },
  "check": {
   "en": "How many are still trapped?"
  }
 },
 {
  "n": 89,
  "scope": "world",
  "title": {
   "en": "Indians recruited into Russia's army",
   "ta": "ரஷ்ய ராணுவத்தில் சேர்க்கப்பட்ட இந்தியர்கள்"
  },
  "check": {
   "en": "Return of those still there."
  }
 },
 {
  "n": 90,
  "scope": "world",
  "title": {
   "en": "India-US trade deal and tariffs",
   "ta": "இந்திய–அமெரிக்க வர்த்தக ஒப்பந்தமும் வரிகளும்"
  },
  "check": {
   "en": "Status of the deal."
  }
 },
 {
  "n": 91,
  "scope": "world",
  "title": {
   "en": "US H-1B $100,000 fee",
   "ta": "அமெரிக்க H-1B விசாவுக்கு $100,000 கட்டணம்"
  },
  "check": {
   "en": "Court challenges; impact on Indian workers."
  }
 },
 {
  "n": 92,
  "scope": "world",
  "title": {
   "en": "Tamil workers in Gulf countries",
   "ta": "வளைகுடா நாடுகளில் தமிழ்த் தொழிலாளர்கள்"
  },
  "check": {
   "en": "Specific cases and help given."
  }
 },
 {
  "n": 93,
  "scope": "world",
  "title": {
   "en": "Indian students abroad: visas and safety",
   "ta": "வெளிநாடுகளில் இந்திய மாணவர்கள்: விசா, பாதுகாப்பு"
  },
  "check": {
   "en": "Numbers affected."
  }
 },
 {
  "n": 94,
  "scope": "world",
  "title": {
   "en": "India-Canada relations and the Nijjar case",
   "ta": "இந்திய–கனடா உறவும் நிஜ்ஜார் வழக்கும்"
  },
  "check": {
   "en": "Trial in Canada; relations."
  }
 },
 {
  "n": 95,
  "scope": "world",
  "title": {
   "en": "ICJ Rohingya genocide judgment",
   "ta": "ரோஹிங்கியா இனப்படுகொலை: சர்வதேச நீதிமன்றத் தீர்ப்பு"
  },
  "check": {
   "en": "Implementation."
  }
 },
 {
  "n": 96,
  "scope": "world",
  "title": {
   "en": "Gaza war and ceasefire",
   "ta": "காசா போரும் போர்நிறுத்தமும்"
  },
  "check": {
   "en": "Aid, hostages and rebuilding."
  }
 },
 {
  "n": 97,
  "scope": "world",
  "title": {
   "en": "Russia-Ukraine peace talks",
   "ta": "ரஷ்யா–உக்ரைன் அமைதிப் பேச்சுகள்"
  },
  "check": {
   "en": "Current status."
  }
 },
 {
  "n": 98,
  "scope": "world",
  "title": {
   "en": "Sri Lanka's provincial councils and Tamil devolution",
   "ta": "இலங்கை மாகாண சபைகளும் தமிழர் அதிகாரப் பகிர்வும்"
  },
  "check": {
   "en": "Have elections been held?"
  }
 },
 {
  "n": 99,
  "scope": "world",
  "title": {
   "en": "Sri Lanka's economic recovery and IMF programme",
   "ta": "இலங்கையின் பொருளாதார மீட்சியும் IMF திட்டமும்"
  },
  "check": {
   "en": "Progress of the programme."
  }
 },
 {
  "n": 100,
  "scope": "world",
  "title": {
   "en": "Climate funds and Tamil Nadu's coastal erosion",
   "ta": "காலநிலை நிதியும் தமிழகக் கடலரிப்பும்"
  },
  "check": {
   "en": "Which projects were funded."
  }
 }
];
