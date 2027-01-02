// Independently sourced public activities. Add records only with a dated, attributable source.
// Schema: {person,date,category,text:{en,ta},quote:{orig,en,ta},sources:[{n,u}],sourceType,verification,storyIds:[],assessment?:{eventId,polarity:"positive"|"negative"|"mixed"|"neutral",basis,status}}. assessment is editor-assigned; negative + pending/reported_allegation is counted separately as a pending allegation. Reuse eventId to deduplicate the same underlying event across records.
var PERSON_ACTIVITIES = [
  {
    "person": "eps",
    "date": "2026-12-08",
    "category": "Public statement",
    "text": {
      "en": "AIADMK general secretary Edappadi K. Palaniswami criticised the Tamil Nadu government for not convening a special Assembly session to ratify the Constitution Amendment Bill linked to delimitation. He said delaying the session would betray the people of Tamil Nadu.",
      "ta": "தொகுதி மறுவரையறை தொடர்பான அரசியலமைப்புத் திருத்த மசோதாவை அங்கீகரிக்கச் சிறப்புச் சட்டப்பேரவைக் கூட்டத்தைக் கூட்டாத தமிழ்நாடு அரசை அதிமுக பொதுச் செயலாளர் எடப்பாடி கே. பழனிசாமி விமர்சித்தார். கூட்டத்தைத் தாமதப்படுத்துவது தமிழ்நாட்டு மக்களுக்கு செய்யும் துரோகம் எனக் கூறினார்."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/10/edappadi-k-palaniswami-slams-tvk-govt-for-failure-to-endorse-bill-tantamount-to-betraying-public"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "stalin",
    "date": "2026-12-09",
    "category": "Public statement",
    "text": {
      "en": "DMK president M.K. Stalin announced statewide public meetings for 12 and 13 December to explain the party’s support for the latest delimitation Bill. In a letter to party cadres, he argued that the legislation protected Tamil Nadu’s parliamentary representation.",
      "ta": "தொகுதி மறுவரையறை தொடர்பான புதிய மசோதாவுக்கு திமுக ஆதரவளித்ததை விளக்க டிசம்பர் 12, 13 தேதிகளில் மாநிலம் முழுவதும் பொதுக்கூட்டங்கள் நடத்தப்படும் என திமுக தலைவர் மு.க. ஸ்டாலின் அறிவித்தார். இந்தச் சட்டம் தமிழ்நாட்டின் நாடாளுமன்றப் பிரதிநிதித்துவத்தைப் பாதுகாக்கும் எனத் தொண்டர்களுக்கு எழுதிய கடிதத்தில் வாதிட்டார்."
    },
    "sources": [
      {
        "n": "India Today",
        "u": "https://www.indiatoday.in/india/tamil-nadu/story/tamil-nadu-dmk-mk-stalin-public-meetings-delimitation-clarification-december-12-13-3057457-2026-12-09"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "vijay",
    "date": "2026-12-07",
    "category": "Official action",
    "text": {
      "en": "Chief Minister C. Joseph Vijay handed over appointment orders for 1,061 posts across five departments and a promotion order to one sportsperson. The appointments covered school education, revenue, highways, dairy development and sports-quota posts.",
      "ta": "முதலமைச்சர் சி. ஜோசப் விஜய் ஐந்து துறைகளில் 1,061 பணியிடங்களுக்கான நியமன ஆணைகளையும் ஒரு விளையாட்டு வீராங்கனைக்கான பதவி உயர்வு ஆணையையும் வழங்கினார். பள்ளிக் கல்வி, வருவாய், நெடுஞ்சாலை, பால்வளம் மற்றும் விளையாட்டு ஒதுக்கீட்டுப் பணியிடங்கள் இதில் அடங்கும்."
    },
    "sources": [
      {
        "n": "TNTrack (reproduces DIPR Press Release No. 1188)",
        "u": "https://tntrack.org/activities/a1481/"
      }
    ],
    "sourceType": "government_release_mirror",
    "verification": "official_release_reproduced",
    "storyIds": [],
    "assessment": {"eventId":"vijay-appointments-2026-12-07","polarity":"positive","basis":"documented_public_service_output","status":"officially_announced"},
  },
  {
    "person": "rajmohan",
    "date": "2026-12-09",
    "category": "Official action",
    "text": {
      "en": "School Education Minister A. Rajmohan released a draft syllabus on artificial intelligence, robotics and online educational tools for Classes 6 to 10 under the TN-SPARK programme. He also inaugurated competency-based assessment training for education officers and invited public feedback on the draft.",
      "ta": "பள்ளிக் கல்வித் துறை அமைச்சர் ஏ. ராஜ்மோகன் TN-SPARK திட்டத்தின் கீழ் 6 முதல் 10ஆம் வகுப்புகளுக்கான செயற்கை நுண்ணறிவு, இயந்திரவியல் மற்றும் இணையக் கல்விக் கருவிகள் தொடர்பான வரைவுப் பாடத்திட்டத்தை வெளியிட்டார். கல்வி அலுவலர்களுக்கான திறன் சார்ந்த மதிப்பீட்டுப் பயிற்சியையும் தொடங்கி வைத்து, வரைவின் மீது பொதுமக்கள் கருத்துகளை வரவேற்றார்."
    },
    "sources": [
      {
        "n": "TNTrack (reproduces DIPR Press Release No. 1204)",
        "u": "https://tntrack.org/ta/activities/a1496/"
      }
    ],
    "sourceType": "government_release_mirror",
    "verification": "official_release_reproduced",
    "storyIds": []
  },
  {
    "person": "aadhav",
    "date": "2026-12-11",
    "category": "Official meeting",
    "text": {
      "en": "Public Works and Sports Development Minister Aadhav Arjuna chaired a review meeting with district sports officers at Nehru Stadium, Chennai. The meeting discussed identifying young athletes early and improving coaching, nutrition and sports-hostel facilities under the Dream Olympics initiative.",
      "ta": "பொதுப்பணிகள் மற்றும் விளையாட்டு மேம்பாட்டுத் துறை அமைச்சர் ஆதவ் அர்ஜுனா சென்னை நேரு விளையாட்டரங்கில் மாவட்ட விளையாட்டு அலுவலர்களுடன் ஆய்வுக் கூட்டம் நடத்தினார். ட்ரீம் ஒலிம்பிக்ஸ் முயற்சியின் கீழ் இளம் விளையாட்டு வீரர்களை முன்கூட்டியே கண்டறிதல், பயிற்சி, ஊட்டச்சத்து மற்றும் விளையாட்டு விடுதி வசதிகளை மேம்படுத்துதல் குறித்து கூட்டத்தில் ஆலோசிக்கப்பட்டது."
    },
    "sources": [
      {
        "n": "TNTrack (reproduces DIPR Press Release No. 1221)",
        "u": "https://tntrack.org/activities/a1513/"
      }
    ],
    "sourceType": "government_release_mirror",
    "verification": "official_release_reproduced",
    "storyIds": []
  },
  {
    "person": "tamilisai",
    "date": "2026-11-30",
    "category": "Public statement",
    "text": {
      "en": "BJP leader Tamilisai Soundararajan criticised parties opposing the Delimitation Bill, arguing that opposition to the measure was opposition to women’s political empowerment. Her remarks were made during a media interaction in Chennai.",
      "ta": "தொகுதி மறுவரையறை மசோதாவை எதிர்க்கும் கட்சிகள் பெண்களின் அரசியல் அதிகாரமளிப்பையும் எதிர்க்கின்றன என பாஜக தலைவர் தமிழிசை சௌந்தரராஜன் விமர்சித்தார். சென்னையில் செய்தியாளர்களிடம் அவர் இந்தக் கருத்தைத் தெரிவித்தார்."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/preview/story/9hCmQal6YlD5USogChveHIiZTJgUGGbqgNouhwU14BDhpSlugI8hvVvzQ8r2OFMi"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "saikumar",
    "date": "2026-12-10",
    "category": "Official court filing",
    "text": {
      "en": "Tamil Nadu Chief Secretary M. Sai Kumar moved the Supreme Court seeking exemption from personal appearance in the Thiruparankundram contempt proceedings. His application cited preparations for President Droupadi Murmu’s scheduled Tamil Nadu visit from 16 to 18 December. The application is a procedural request, not a ruling on the underlying dispute.",
      "ta": "திருப்பரங்குன்றம் தொடர்பான நீதிமன்ற அவமதிப்பு நடவடிக்கையில் நேரில் ஆஜராக விலக்கு கோரி தமிழ்நாடு தலைமைச் செயலாளர் மு. சாய் குமார் உச்ச நீதிமன்றத்தில் மனு தாக்கல் செய்தார். டிசம்பர் 16 முதல் 18 வரை குடியரசுத் தலைவர் திரௌபதி முர்முவின் தமிழ்நாடு வருகைக்கான ஏற்பாடுகளை காரணமாகக் குறிப்பிட்டார். இது நடைமுறை சார்ந்த கோரிக்கை மட்டுமே; அடிப்படை சர்ச்சை குறித்த தீர்ப்பு அல்ல."
    },
    "sources": [
      {
        "n": "LiveLaw",
        "u": "https://www.livelaw.in/top-stories/thiruparankundram-contempt-case-tn-chief-secretary-seeks-exemption-from-personal-appearance-in-supreme-court-cites-presidents-visit-561906"
      }
    ],
    "sourceType": "court_filing_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "ahmadi",
    "date": "2026-12-10",
    "category": "Court representation",
    "text": {
      "en": "Senior Advocate Huzefa Ahmadi appeared for the Sikandar Badusha Dargah managing committee in the Supreme Court proceedings concerning its annual Urs and Sandhanakoodu festival at Thiruparankundram. The Court allowed the festival to proceed, subject to the directions in its order.",
      "ta": "திருப்பரங்குன்றத்தில் சிக்கந்தர் பாதுஷா தர்காவின் வருடாந்திர உர்ஸ் மற்றும் சந்தனக்கூடு விழா தொடர்பான உச்ச நீதிமன்ற விசாரணையில், தர்கா நிர்வாகக் குழு சார்பில் மூத்த வழக்கறிஞர் ஹுசேஃபா அஹமதி ஆஜரானார். நீதிமன்ற உத்தரவின் நிபந்தனைகளுக்கு உட்பட்டு விழா நடத்த அனுமதி வழங்கப்பட்டது."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/10/sc-allows-dargahs-plea-to-conduct-urs-festival-atop-thiruparankundram-hill"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "sc",
    "date": "2026-12-10",
    "category": "Official court order",
    "text": {
      "en": "The Supreme Court allowed the Sikandar Badusha Dargah’s annual Urs and Sandhanakoodu festival to proceed at Thiruparankundram, subject to the directions recorded by the Court. The order followed the managing committee’s application seeking permission for festival preparations.",
      "ta": "சிக்கந்தர் பாதுஷா தர்காவின் வருடாந்திர உர்ஸ் மற்றும் சந்தனக்கூடு விழாவை நீதிமன்றம் பதிவு செய்த வழிகாட்டுதல்களுக்கு உட்பட்டு திருப்பரங்குன்றத்தில் நடத்த உச்ச நீதிமன்றம் அனுமதி அளித்தது. விழா ஏற்பாடுகளுக்கு அனுமதி கோரி தர்கா நிர்வாகக் குழு தாக்கல் செய்த மனுவைத் தொடர்ந்து இந்த உத்தரவு பிறப்பிக்கப்பட்டது."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/10/sc-allows-dargahs-plea-to-conduct-urs-festival-atop-thiruparankundram-hill"
      }
    ],
    "sourceType": "court_order_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "swaminathan",
    "date": "2026-12-07",
    "category": "Public statement",
    "text": {
      "en": "Madras High Court Justice G.R. Swaminathan wrote to the Bar saying that after 8 January 2027 he would no longer attend or preside over public gatherings and meetings, and asked advocates not to meet him in chambers. The report also said he sought to close the contempt case he had initiated against advocate Vanchinathan.",
      "ta": "சென்னை உயர் நீதிமன்ற நீதிபதி ஜி.ஆர். சுவாமிநாதன், 8 ஜனவரி 2027க்குப் பிறகு பொதுக் கூட்டங்கள் அல்லது நிகழ்ச்சிகளில் பங்கேற்கவோ தலைமை தாங்கவோ மாட்டேன் என்றும், வழக்கறிஞர்கள் தமது அறையில் சந்திக்க வேண்டாம் என்றும் பார் அமைப்புக்கு கடிதம் எழுதினார். வழக்கறிஞர் வஞ்சிநாதன் தொடர்பாகத் தாம் தொடங்கிய அவமதிப்பு வழக்கை முடிக்கவும் அவர் விரும்பியதாகச் செய்தி தெரிவித்தது."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/amp/story/news/tamilnadu/justice-swaminathan-steps-back-from-public-events-seeks-to-close-contempt-case-against-vanchinathan"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "trramesh",
    "date": "2026-11-18",
    "category": "Court submission",
    "text": {
      "en": "Temple activist T.R. Ramesh, appearing in person before the Madras High Court, argued that the temple audit summaries already uploaded by the HR&CE Department did not contain the details required by the Court. The matter was adjourned after the Department said the remaining summaries would be uploaded within two months.",
      "ta": "கோயில் உரிமைகள் செயற்பாட்டாளர் டி.ஆர். ரமேஷ், சென்னை உயர் நீதிமன்றத்தில் நேரில் ஆஜராகி, இந்து சமய அறநிலையத் துறை பதிவேற்றிய கோயில் தணிக்கைச் சுருக்கங்களில் நீதிமன்றம் கோரிய விவரங்கள் இல்லை என வாதிட்டார். மீதமுள்ள சுருக்கங்களை இரண்டு மாதங்களுக்குள் பதிவேற்றுவதாகத் துறை தெரிவித்ததைத் தொடர்ந்து வழக்கு ஒத்திவைக்கப்பட்டது."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/will-upload-temple-audit-summaries-within-two-months-hrce-department-to-madras-high-court"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "hrce",
    "date": "2026-11-18",
    "category": "Official court submission",
    "text": {
      "en": "The HR&CE Department told the Madras High Court that it would complete uploading summary details of temple audit reports within two months. It said summaries for 6,931 temples had already been uploaded; the petitioner disputed whether the available summaries contained the required detail.",
      "ta": "கோயில் தணிக்கை அறிக்கைகளின் சுருக்க விவரங்களை இரண்டு மாதங்களுக்குள் பதிவேற்றுவதாக இந்து சமய அறநிலையத் துறை சென்னை உயர் நீதிமன்றத்தில் தெரிவித்தது. 6,931 கோயில்களின் சுருக்கங்கள் ஏற்கெனவே பதிவேற்றப்பட்டதாகவும் கூறியது; அவற்றில் தேவையான விவரங்கள் உள்ளனவா என மனுதாரர் எதிர்த்தார்."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/will-upload-temple-audit-summaries-within-two-months-hrce-department-to-madras-high-court"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "arun",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "radhika",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "vanitha",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "geethanjali",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "yasmin",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "rajalakshmi",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "maheshkumar",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "The Special Investigation Team registered a fresh FIR naming this officer among seven police personnel over alleged failure to act on complaints in the Veeramani POCSO case. The FIR records allegations under the cited laws; being named in an FIR is not a finding of guilt, and the allegations remain to be tested through investigation and legal proceedings.",
      "ta": "வீரமணி போக்சோ வழக்கில் புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளில் இந்த அதிகாரியையும் குறிப்பிட்டு சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. முதல் தகவல் அறிக்கையில் சட்டப்பிரிவுகளின் கீழ் குற்றச்சாட்டுகள் பதிவு செய்யப்பட்டுள்ளன; அதில் பெயர் குறிப்பிடப்படுவது குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை மற்றும் சட்ட நடைமுறைகளில் குற்றச்சாட்டுகள் பரிசோதிக்கப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      },
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "veeramani",
    "date": "2026-12-11",
    "category": "Investigation update",
    "text": {
      "en": "A fresh FIR in the Veeramani POCSO investigation also names R. Veeramani in connection with alleged failures by police officers to act on complaints. This is an allegation recorded in an FIR, not a finding of guilt; his legal status must continue to be described as accused unless a court determines otherwise.",
      "ta": "வீரமணி போக்சோ விசாரணையில், புகார்கள் மீது காவல்துறை அதிகாரிகள் நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் விவகாரம் தொடர்பாக ஆர். வீரமணியின் பெயரும் புதிய முதல் தகவல் அறிக்கையில் இடம்பெற்றுள்ளது. இது முதல் தகவல் அறிக்கையில் பதிவு செய்யப்பட்ட குற்றச்சாட்டு மட்டுமே; குற்றம் நிரூபிக்கப்பட்டதாகாது. நீதிமன்றம் வேறுவிதமாகத் தீர்மானிக்கும் வரை அவர் குற்றம் சாட்டப்பட்டவர் என்றே குறிப்பிடப்பட வேண்டும்."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/veeramani-pocso-case-ex-chennai-police-chief-arun-6-cops-booked-over-inaction"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": [],
    "assessment": {"eventId":"veeramani-sit-fir-2026-12-11","polarity":"negative","basis":"reported_allegation","status":"pending"},
  },
  {
    "person": "sitv",
    "date": "2026-12-11",
    "category": "Official investigation action",
    "text": {
      "en": "The Special Investigation Team probing the Veeramani POCSO cases registered a fresh FIR against seven police officers over alleged failures to act on complaints. The report identifies the officers and says the case was registered under specified provisions of the Bharatiya Nyaya Sanhita and the POCSO Act.",
      "ta": "வீரமணி போக்சோ வழக்குகளை விசாரிக்கும் சிறப்புப் புலனாய்வுக் குழு, புகார்கள் மீது நடவடிக்கை எடுக்கத் தவறியதாகக் கூறப்படும் ஏழு காவல்துறை அதிகாரிகளுக்கு எதிராகப் புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்தது. பாரதிய நியாய சன்ஹிதா மற்றும் போக்சோ சட்டத்தின் குறிப்பிட்ட பிரிவுகளின் கீழ் வழக்கு பதிவு செய்யப்பட்டதாகச் செய்தி தெரிவிக்கிறது."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"
      }
    ],
    "sourceType": "police_release_report",
    "verification": "reported",
    "storyIds": []
  },
[
  {
    "person": "senthil",
    "date": "2026-12-11",
    "category": "Court proceeding",
    "text": {
      "en": "The Supreme Court directed the trial court to defer proceedings in the cash-for-jobs case involving former minister V. Senthil Balaji until 7 January 2027. The Supreme Court fixed that date for the final hearing of a plea seeking de-clubbing of the proceedings.",
      "ta": "முன்னாள் அமைச்சர் வி. செந்தில் பாலாஜி தொடர்பான பணம்வாங்கி வேலை வழங்கிய வழக்கின் விசாரணையை 7 ஜனவரி 2027 வரை ஒத்திவைக்குமாறு உச்ச நீதிமன்றம் விசாரணை நீதிமன்றத்துக்கு அறிவுறுத்தியது. வழக்குகளைத் தனித்தனியாக நடத்தக் கோரும் மனுவின் இறுதி விசாரணைக்கும் அதே தேதியை நிர்ணயித்தது."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/india/2026/Dec/11/heavens-wont-fall-if-trial-court-adjourns-matter-sc-defers-senthil-balaji-case-hearing"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "bharathi",
    "date": "2026-12-05",
    "category": "Public statement",
    "text": {
      "en": "DMK organising secretary R.S. Bharathi said the party would not revive its alliance with the Congress, while suggesting that Left parties, the VCK and the IUML could return to the DMK-led alliance. He made the remarks to reporters in Chennai.",
      "ta": "காங்கிரஸுடனான கூட்டணியை திமுக மீண்டும் அமைக்காது என்றும், இடதுசாரிகள், விசிக, இந்திய யூனியன் முஸ்லிம் லீக் ஆகியவை மீண்டும் திமுக கூட்டணிக்கு வரலாம் என்றும் திமுக அமைப்புச் செயலாளர் ஆர்.எஸ். பாரதி கூறினார். சென்னையில் செய்தியாளர்களிடம் அவர் இதனைத் தெரிவித்தார்."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/dmk-wont-revive-tie-up-with-snapped-slipper-congress-rs-bharathi"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "shanmugam",
    "date": "2026-12-05",
    "category": "Public statement",
    "text": {
      "en": "CPI(M) Tamil Nadu secretary P. Shanmugam criticised the DMK for supporting the delimitation legislation. He argued that the move could harm representation and urged Chief Minister C. Joseph Vijay to state his government's position clearly.",
      "ta": "தொகுதி மறுவரையறைச் சட்டத்திற்கு ஆதரவளித்த திமுகவை சிபிஐ(எம்) தமிழ்நாடு செயலாளர் பெ. சண்முகம் விமர்சித்தார். இந்த நடவடிக்கை பிரதிநிதித்துவத்தைப் பாதிக்கலாம் எனக் கூறி, முதலமைச்சர் சி. ஜோசப் விஜய் அரசின் நிலைப்பாட்டைத் தெளிவுபடுத்த வேண்டும் என வலியுறுத்தினார்."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/dmk-weakened-itself-by-backing-delimitation-shanmugam"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "annamalai",
    "date": "2026-12-05",
    "category": "Public statement",
    "text": {
      "en": "K. Annamalai alleged that police action in two separate cases involving ruling-party and opposition MLAs had been inconsistent. He called for impartial enforcement and criticised the Chief Minister's silence on several public issues. These are his political claims, not independently established findings.",
      "ta": "ஆளும் கட்சி மற்றும் எதிர்க்கட்சி சட்டமன்ற உறுப்பினர்கள் தொடர்பான இரு தனித்தனி வழக்குகளில் காவல்துறையின் நடவடிக்கை ஒரே மாதிரியாக இல்லை என கே. அண்ணாமலை குற்றம் சாட்டினார். பாரபட்சமற்ற சட்ட அமலாக்கத்தை வலியுறுத்தி, பல பொதுப் பிரச்சினைகளில் முதலமைச்சர் மௌனமாக இருப்பதாகவும் விமர்சித்தார். இவை அவரது அரசியல் குற்றச்சாட்டுகள்; தனியாக உறுதிப்படுத்தப்பட்ட உண்மைகள் அல்ல."
    },
    "sources": [
      {
        "n": "The Times of India",
        "u": "https://timesofindia.indiatimes.com/city/coimbatore/kallakurichi-tvk-mla-arrest-delayed-dmk-mla-held-swiftly-action-must-be-impartial-annamalai/amp_articleshow/136482336.cms"
      }
    ],
    "sourceType": "news_report",
    "verification": "attributed_political_claim",
    "storyIds": []
  },
  {
    "person": "ravisankar",
    "date": "2026-12-08",
    "category": "Court proceeding",
    "text": {
      "en": "The Madras High Court questioned why police had not registered an FIR after a petitioner alleged that Deputy Speaker and Thuraiyur MLA M. Ravisankar assaulted him and snatched a gold chain. The Court directed police to produce the relevant records. The allegations have not been adjudicated and are not findings of guilt.",
      "ta": "துணைத் தலைவர் மற்றும் துறையூர் சட்டமன்ற உறுப்பினர் எம். ரவிசங்கர் தம்மைத் தாக்கி தங்கச் சங்கிலியைப் பறித்ததாக மனுதாரர் கூறிய புகாரில் ஏன் முதல் தகவல் அறிக்கை பதிவு செய்யப்படவில்லை என சென்னை உயர் நீதிமன்றம் கேள்வி எழுப்பியது. தொடர்புடைய பதிவுகளைச் சமர்ப்பிக்க காவல்துறைக்கு உத்தரவிட்டது. குற்றச்சாட்டுகள் இன்னும் நீதிமன்றத்தில் தீர்மானிக்கப்படவில்லை; அவை குற்றம் நிரூபிக்கப்பட்டதாகாது."
    },
    "sources": [
      {
        "n": "The News Minute",
        "u": "https://www.thenewsminute.com/tamil-nadu/madras-hc-asks-why-no-fir-has-been-filed-against-deputy-speaker-m-ravisankar"
      }
    ],
    "sourceType": "court_report",
    "verification": "allegation_not_finding",
    "storyIds": []
  },
  {
    "person": "arlekar",
    "date": "2026-12-03",
    "category": "Official event",
    "text": {
      "en": "Tamil Nadu Governor Rajendra Arlekar presided over the International Day of Persons with Disabilities celebrations at Lok Bhavan, Chennai. He addressed the gathering and felicitated persons recognised for their contributions.",
      "ta": "தமிழ்நாடு ஆளுநர் ராஜேந்திர அர்லேகர் சென்னை லோக் பவனில் நடைபெற்ற சர்வதேச மாற்றுத்திறனாளிகள் தின விழாவுக்குத் தலைமை தாங்கினார். நிகழ்ச்சியில் உரையாற்றி, சிறப்பாகப் பங்களித்த மாற்றுத்திறனாளிகளைப் பாராட்டினார்."
    },
    "sources": [
      {
        "n": "Lok Bhavan, Tamil Nadu",
        "u": "https://lokbhavan.tn.gov.in/gallery/thiru-rajendra-vishwanath-arlekar-honble-governor-of-tamil-nadu-presided-over-the-international-day-of-persons-with-disabilities/"
      }
    ],
    "sourceType": "official_release",
    "verification": "official",
    "storyIds": []
  },
  {
    "person": "modi",
    "date": "2026-12-06",
    "category": "Official visit",
    "text": {
      "en": "Prime Minister Narendra Modi visited the Subramaniyaswamy Temple at Thiruparankundram, Madurai, for pooja and darshan during his Tamil Nadu visit. The Prime Minister's office had announced the visit in advance.",
      "ta": "தமிழ்நாடு பயணத்தின் போது பிரதமர் நரேந்திர மோடி மதுரை திருப்பரங்குன்றம் சுப்பிரமணியசுவாமி கோயிலுக்குச் சென்று பூஜை மற்றும் தரிசனம் செய்தார். இந்தப் பயணத்தைப் பிரதமர் அலுவலகம் முன்கூட்டியே அறிவித்திருந்தது."
    },
    "sources": [
      {
        "n": "Prime Minister of India — Official website",
        "u": "https://www.narendramodi.in/marbeguprime-minister-narendra-modi-to-visit-andhra-pradesh-and-tamil-nadu-from-4-6-december-twenty-twenty-six-610870"
      }
    ],
    "sourceType": "official_schedule",
    "verification": "official",
    "storyIds": []
  },
  {
    "person": "dvac",
    "date": "2026-12-08",
    "category": "Official investigation action",
    "text": {
      "en": "The Directorate of Vigilance and Anti-Corruption reported that a Sub-Inspector at Thiruppalai Police Station, Madurai district, had been trapped and arrested in a case alleging demand and acceptance of a ₹10,000 bribe to act on a complaint. This is an agency-reported arrest; the allegation remains subject to legal process.",
      "ta": "புகாரின் மீது நடவடிக்கை எடுக்க ₹10,000 லஞ்சம் கேட்டுப் பெற்றதாகக் கூறப்படும் வழக்கில், மதுரை மாவட்டம் திருப்பாலை காவல் நிலைய உதவி ஆய்வாளர் ஒருவரைச் சிக்கவைத்து கைது செய்ததாக லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம் தெரிவித்தது. இது அமைப்பு வெளியிட்ட கைது தகவல் மட்டுமே; குற்றச்சாட்டு சட்ட நடைமுறைக்கு உட்பட்டது."
    },
    "sources": [
      {
        "n": "Directorate of Vigilance and Anti-Corruption, Tamil Nadu — December 2026 press releases",
        "u": "https://www.dvac.tn.gov.in/Press_Release.html"
      }
    ],
    "sourceType": "official_press_release",
    "verification": "official_release_allegation",
    "storyIds": []
  },
  {
    "person": "stalin",
    "date": "2026-12-08",
    "category": "Public statement",
    "text": {
      "en": "M.K. Stalin demanded the removal of Tamil Nadu Assembly Deputy Speaker M. Ravisankar over an allegation that he assaulted a petitioner. Stalin also said the DMK would hold district-level public meetings on 12 and 13 December to explain its position on delimitation and women's reservation. The assault claim remains an allegation.",
      "ta": "மனுதாரரைத் தாக்கியதாக எழுந்த குற்றச்சாட்டைத் தொடர்ந்து தமிழ்நாடு சட்டப்பேரவைத் துணைத் தலைவர் எம். ரவிசங்கரைப் பதவியிலிருந்து நீக்க வேண்டும் என மு.க. ஸ்டாலின் கோரினார். தொகுதி மறுவரையறை மற்றும் மகளிர் இடஒதுக்கீடு குறித்த திமுக நிலைப்பாட்டை விளக்க டிசம்பர் 12, 13 தேதிகளில் மாவட்ட அளவில் பொதுக்கூட்டங்கள் நடத்தப்படும் என்றும் தெரிவித்தார். தாக்குதல் குறித்தது இன்னும் குற்றச்சாட்டு மட்டுமே."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/who-is-shielding-deputy-speaker-ravisankar-from-arrest-asks-mk-stalin"
      }
    ],
    "sourceType": "news_report",
    "verification": "attributed_political_claim",
    "storyIds": []
  }
],
[
  {
    "person": "duraimurugan",
    "date": "2026-11-06",
    "category": "Investigation update",
    "text": {
      "en": "The Directorate of Vigilance and Anti-Corruption registered a case naming former Water Resources Minister Duraimurugan, retired engineers, serving public servants and private parties over alleged irregularities in river-sand mining between 2021 and 2024. Investigators searched 34 locations and seized documents and electronic devices. These are allegations under investigation, not findings of guilt.",
      "ta": "2021 முதல் 2024 வரை ஆற்று மணல் குவாரி நடவடிக்கைகளில் முறைகேடுகள் நடந்ததாகக் கூறப்படும் வழக்கில், முன்னாள் நீர்வளத் துறை அமைச்சர் துரைமுருகன், ஓய்வுபெற்ற பொறியாளர்கள், பணியில் உள்ள அரசு ஊழியர்கள் மற்றும் தனியார் தரப்பினரைப் பெயரிட்டு லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம் வழக்குப் பதிவு செய்தது. 34 இடங்களில் சோதனை நடத்தி ஆவணங்கள் மற்றும் மின்னணு சாதனங்கள் கைப்பற்றப்பட்டன. இவை விசாரணையில் உள்ள குற்றச்சாட்டுகள் மட்டுமே; குற்றம் நிரூபிக்கப்பட்டதாகாது."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/07/dvac-books-tn-ex-minister-duraimurugan-in-sand-mining-scam-searches-34-locations"
      }
    ],
    "sourceType": "fir_report",
    "verification": "allegation_not_finding",
    "storyIds": []
  },
  {
    "person": "regupathy",
    "date": "2026-11-29",
    "category": "Public statement",
    "text": {
      "en": "Former minister and Tirumayam MLA S. Regupathy defended the DMK's support for the revised delimitation Bill. He said the party supported the measure to protect Tamil Nadu's parliamentary representation and denied that the position implied a political coalition with the BJP.",
      "ta": "முன்னாள் அமைச்சர் மற்றும் திருமயம் சட்டமன்ற உறுப்பினர் எஸ். ரகுபதி, திருத்தப்பட்ட தொகுதி மறுவரையறை மசோதாவுக்கு திமுக ஆதரவளித்ததை நியாயப்படுத்தினார். தமிழ்நாட்டின் நாடாளுமன்றப் பிரதிநிதித்துவத்தைப் பாதுகாக்கவே ஆதரவு அளிக்கப்பட்டதாகவும், இதனால் பாஜகவுடன் அரசியல் கூட்டணி உருவாகிறது என்று பொருளல்ல என்றும் கூறினார்."
    },
    "sources": [
      {
        "n": "The Times of India",
        "u": "https://timesofindia.indiatimes.com/city/trichy/support-for-delimitation-doesnt-mean-coalition-with-bjp-regupathy/articleshow/136268306.cms"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  }
],
[
  {
    "person": "udhay",
    "date": "2026-12-08",
    "category": "Public statement",
    "text": {
      "en": "Udhayanidhi Stalin submitted a petition to the Tamil Nadu DGP seeking arrest of the TVK MLAs representing Kallakurichi and Thuraiyur. The petition also sought transfer of the investigation to the CBI and an inquiry into the Chief Secretary's handling of a woman IAS officer's complaint. These are requests in a political representation, not findings against the people named.",
      "ta": "கள்ளக்குறிச்சி மற்றும் துறையூர் தொகுதி தவெக சட்டமன்ற உறுப்பினர்களைக் கைது செய்யக் கோரி உதயநிதி ஸ்டாலின் தமிழ்நாடு காவல் துறை தலைமை இயக்குநரிடம் மனு அளித்தார். விசாரணையை சிபிஐக்கு மாற்றவும், பெண் ஐஏஎஸ் அதிகாரியின் புகாரை தலைமைச் செயலாளர் கையாண்ட விதம் குறித்து விசாரிக்கவும் கோரினார். இவை அரசியல் பிரதிநிதித்துவத்தில் முன்வைக்கப்பட்ட கோரிக்கைகள் மட்டுமே; குற்றம் நிரூபிக்கப்பட்ட முடிவுகள் அல்ல."
    },
    "sources": [
      {
        "n": "The Hindu (republished by The Mudda)",
        "u": "https://www.themudda.com/story/46aa0081f287"
      }
    ],
    "sourceType": "petition_report",
    "verification": "reported_requests_not_findings",
    "storyIds": []
  },
  {
    "person": "mohan",
    "date": "2026-12-06",
    "category": "Official court action",
    "text": {
      "en": "The Special Court for Prevention of Corruption Act cases dismissed publisher R. Mohan's bail petition in the public-library book procurement investigation. The judge said the probe was at a preliminary stage and seized electronic evidence required examination. The case concerns allegations; Mohan has not been convicted.",
      "ta": "பொது நூலக நூல் கொள்முதல் விசாரணையில் பதிப்பாளர் ஆர். மோகனின் ஜாமீன் மனுவை ஊழல் தடுப்புச் சட்ட வழக்குகளுக்கான சிறப்பு நீதிமன்றம் தள்ளுபடி செய்தது. விசாரணை ஆரம்ப கட்டத்தில் இருப்பதாகவும் கைப்பற்றப்பட்ட மின்னணு ஆதாரங்களை ஆய்வு செய்ய வேண்டியுள்ளதாகவும் நீதிபதி குறிப்பிட்டார். இது குற்றச்சாட்டுகள் தொடர்பான வழக்கு; மோகன் குற்றவாளி எனத் தீர்ப்பளிக்கப்படவில்லை."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/amp/story/news/tamilnadu/tamil-nadu-publishers-bail-plea-dismissed-in-fake-books-scam"
      },
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Dec/06/library-scam-chennai-special-court-bins-publishers-bail-plea-says-fake-books-distort-facts"
      }
    ],
    "sourceType": "court_order_report",
    "verification": "reported_allegations_not_conviction",
    "storyIds": []
  },
  {
    "person": "perumal",
    "date": "2026-11-17",
    "category": "Public statement",
    "text": {
      "en": "A report published on 17 November identified Tamil writer Perumal Murugan's questioning of nearly 1,800 books at Coimbatore's Periyar Arivulagam as the trigger that brought the disputed collection to wider attention. Reports described concerns over fictitious authors, unreliable content and ISBN details. These concerns prompted scrutiny; they are not a judicial finding about every title.",
      "ta": "நவம்பர் 17 அன்று வெளியான செய்தி, கோயம்புத்தூர் பெரியார் அறிவுலகத்தில் இருந்த சுமார் 1,800 நூல்கள் குறித்து எழுத்தாளர் பெருமாள் முருகன் கேள்வி எழுப்பியது சர்ச்சைக்குரிய நூல் தொகுப்பை பொதுமக்கள் கவனத்திற்கு கொண்டு வந்ததாகக் குறிப்பிட்டது. கற்பனை ஆசிரியர்கள், நம்பகமற்ற உள்ளடக்கம் மற்றும் ISBN விவரங்கள் குறித்த சந்தேகங்கள் தெரிவிக்கப்பட்டன. இவை ஆய்வைத் தூண்டிய கவலைகள் மட்டுமே; ஒவ்வொரு நூல் குறித்தும் நீதிமன்ற முடிவு அல்ல."
    },
    "sources": [
      {
        "n": "The Indian Express",
        "u": "https://indianexpress.com/article/india/tamil-nadu-library-scam-publisher-fake-books-fictitious-arrested-10966339/"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported_context",
    "storyIds": []
  },
  {
    "person": "goyal",
    "date": "2026-12-06",
    "category": "Public statement",
    "text": {
      "en": "Union Commerce Minister Piyush Goyal rejected Congress leader Manickam Tagore's suggestion that Prime Minister Narendra Modi's Madurai visit was linked to the Babri Masjid demolition anniversary. Goyal said the visit was to pay respects at the Thiruparankundram temple and criticised Tagore's remarks.",
      "ta": "பிரதமர் நரேந்திர மோடியின் மதுரை வருகை பாபர் மசூதி இடிப்பு நினைவு நாளுடன் தொடர்புடையது என்ற காங்கிரஸ் தலைவர் மாணிக்கம் தாகூரின் கருத்தை மத்திய வர்த்தக அமைச்சர் பியூஷ் கோயல் நிராகரித்தார். திருப்பரங்குன்றம் கோயிலில் மரியாதை செலுத்துவதற்காகவே பிரதமர் வந்ததாகக் கூறி, தாகூரின் கருத்துகளையும் விமர்சித்தார்."
    },
    "sources": [
      {
        "n": "The Times of India",
        "u": "https://timesofindia.indiatimes.com/india/no-connection-union-minister-rejects-link-between-pm-modis-madurai-visit-and-babri-demolition-anniversary/amp_articleshow/136499508.cms"
      }
    ],
    "sourceType": "news_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "paranthamen",
    "date": "2026-12-10",
    "category": "Official court proceeding",
    "text": {
      "en": "The Madras High Court received a progress report from senior IPS officer G. Venkataraman, appointed to supervise the DVAC investigation into alleged irregularities in public-library book procurement. The matter was adjourned to 8 January 2027. Paranthamen is the petitioner whose plea led to the monitoring arrangement; the report does not establish wrongdoing by any named person.",
      "ta": "பொது நூலக நூல் கொள்முதலில் நடந்ததாகக் கூறப்படும் முறைகேடுகள் குறித்த லஞ்ச ஒழிப்பு இயக்கக விசாரணையை மேற்பார்வையிட நியமிக்கப்பட்ட மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமனிடமிருந்து சென்னை உயர் நீதிமன்றம் முன்னேற்ற அறிக்கையைப் பெற்றது. வழக்கு 8 ஜனவரி 2027க்கு ஒத்திவைக்கப்பட்டது. இந்தக் கண்காணிப்பு ஏற்பாட்டை உருவாக்கிய மனுவை பரந்தாமன் தாக்கல் செய்திருந்தார்; அறிக்கை யாருடைய குற்றத்தையும் நிரூபிக்கவில்லை."
    },
    "sources": [
      {
        "n": "The Hindu (archived by India News Live)",
        "u": "https://www.allpress.in/article/73ff585cc953.html"
      },
      {
        "n": "The Hawk / IANS",
        "u": "https://www.thehawk.in/news/states-and-uts/tamil-nadu/madras-hc-expresses-satisfaction-over-progress-in-public-libraries-book-purchase-scam-probe"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "elango",
    "date": "2026-11-25",
    "category": "Court representation",
    "text": {
      "en": "Senior Advocate N.R. Elango appeared for petitioner I. Paranthamen in the Madras High Court proceedings seeking an effective investigation into alleged irregularities in public-library book procurement. He argued that the investigation required experienced supervision; the Court then appointed senior IPS officer G. Venkataraman to monitor the probe.",
      "ta": "பொது நூலக நூல் கொள்முதலில் நடந்ததாகக் கூறப்படும் முறைகேடுகள் குறித்து பயனுள்ள விசாரணை கோரி மனுதாரர் இ. பரந்தாமன் தாக்கல் செய்த வழக்கில் மூத்த வழக்கறிஞர் என்.ஆர். இளங்கோ சென்னை உயர் நீதிமன்றத்தில் ஆஜரானார். விசாரணைக்கு அனுபவமிக்க மேற்பார்வை தேவை என வாதிட்டார்; பின்னர் மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமனை விசாரணையை கண்காணிக்க நீதிமன்றம் நியமித்தது."
    },
    "sources": [
      {
        "n": "DT Next",
        "u": "https://www.dtnext.in/news/tamilnadu/fake-book-scam-madras-hc-appoints-senior-ips-officer-to-examine-procurement-for-public-libraries"
      }
    ],
    "sourceType": "court_representation",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "lakshminarayanan",
    "date": "2026-12-10",
    "category": "Official court action",
    "text": {
      "en": "Justice V. Lakshminarayanan considered the progress report filed by court-appointed senior IPS officer G. Venkataraman in the public-library book procurement investigation. The judge expressed satisfaction with the progress and adjourned the matter to 8 January 2027.",
      "ta": "பொது நூலக நூல் கொள்முதல் விசாரணையில் நீதிமன்றம் நியமித்த மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமன் தாக்கல் செய்த முன்னேற்ற அறிக்கையை நீதிபதி வி. லட்சுமிநாராயணன் பரிசீலித்தார். விசாரணையின் முன்னேற்றத்தில் திருப்தி தெரிவித்த அவர், அடுத்த விசாரணையை 8 ஜனவரி 2027க்கு ஒத்திவைத்தார்."
    },
    "sources": [
      {
        "n": "The Hindu (archived by India News Live)",
        "u": "https://www.allpress.in/article/73ff585cc953.html"
      },
      {
        "n": "The Hawk / IANS",
        "u": "https://www.thehawk.in/news/states-and-uts/tamil-nadu/madras-hc-expresses-satisfaction-over-progress-in-public-libraries-book-purchase-scam-probe"
      }
    ],
    "sourceType": "court_report",
    "verification": "reported",
    "storyIds": []
  }
],
[
  {
    "person": "nirmal",
    "date": "2026-12-12",
    "category": "Public statement",
    "text": {
      "en": "Tamil Nadu Minister C.T.R. Nirmal Kumar said the government was tightening rules to prevent developers from reselling renewable-energy project approvals without building the projects. He said approvals would be cancelled if plants were not connected to the grid within 12 months and that around 3,000 MW of solar approvals were under review. These figures and claims are attributed to the minister.",
      "ta": "புதுப்பிக்கத்தக்க எரிசக்தித் திட்டங்களுக்கான அனுமதிகளைப் பெற்று திட்டங்களை அமைக்காமல் மறுவிற்பனை செய்வதைத் தடுக்க விதிகள் கடுமையாக்கப்படுவதாக தமிழ்நாடு அமைச்சர் சி.டி.ஆர். நிர்மல் குமார் தெரிவித்தார். 12 மாதங்களுக்குள் மின் வலையமைப்புடன் இணைக்கப்படாவிட்டால் அனுமதிகள் ரத்து செய்யப்படும் என்றும், சுமார் 3,000 மெகாவாட் சூரிய மின் திட்ட அனுமதிகள் ஆய்வில் உள்ளன என்றும் கூறினார். இந்த எண்ணிக்கைகளும் கூற்றுகளும் அமைச்சருக்குச் சொந்தமானவை."
    },
    "sources": [
      {
        "n": "The New Indian Express",
        "u": "https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/12/norms-tightened-to-curb-resale-of-power-project-approvals-nirmal-kumar"
      }
    ],
    "sourceType": "news_report",
    "verification": "minister_statement",
    "storyIds": []
  },
  {
    "person": "thirumurugan",
    "date": "2026-11-24",
    "category": "Official court action",
    "text": {
      "en": "The Madras High Court declined to revive a petition filed by Theeran Thirumurugan seeking an inquiry into alleged political slogans at a temple devotional event in Thiruchendur. The Court said the matter had reached a quietus and observed that future temple programmes should remain devotional and avoid slogans praising political individuals. The observations did not attribute the slogans to the Chief Minister.",
      "ta": "திருச்செந்தூர் கோயிலின் பக்தி நிகழ்ச்சியில் அரசியல் முழக்கங்கள் எழுப்பப்பட்டதாகக் கூறப்பட்ட விவகாரத்தில் விசாரணை கோரிய தீரன் திருமுருகனின் மனுவை மீண்டும் விசாரிக்க சென்னை உயர் நீதிமன்றம் மறுத்தது. விவகாரம் முடிவுக்கு வந்துவிட்டதாகக் கூறிய நீதிமன்றம், எதிர்கால கோயில் நிகழ்ச்சிகள் பக்தி சார்ந்ததாகவே இருக்க வேண்டும்; அரசியல் நபர்களைப் புகழும் முழக்கங்கள் தவிர்க்கப்பட வேண்டும் எனக் குறிப்பிட்டது. அந்த முழக்கங்களுக்கு முதலமைச்சரை நீதிமன்றம் பொறுப்பாக்கவில்லை."
    },
    "sources": [
      {
        "n": "LawChakra",
        "u": "https://lawchakra.in/high-court/madras-high-court/thiruchendur-commentators/"
      }
    ],
    "sourceType": "court_order_report",
    "verification": "reported",
    "storyIds": []
  },
  {
    "person": "ramasubbu",
    "date": "2026-11-16",
    "category": "Official court proceeding",
    "text": {
      "en": "Advocate V. Ramasubbu pursued contempt proceedings before the Madurai Bench of the Madras High Court concerning alleged non-compliance with earlier directions on public-library book procurement. The Court said it could not direct investigators to arrest a particular accused, but sought a clearer picture of the probe at the next hearing. Allegations in the case remain to be tested.",
      "ta": "பொது நூலக நூல் கொள்முதல் தொடர்பான முந்தைய உத்தரவுகள் பின்பற்றப்படவில்லை எனக் கூறி வழக்கறிஞர் வ. ராமசுப்பு சென்னை உயர் நீதிமன்ற மதுரைக் கிளையில் நீதிமன்ற அவமதிப்பு நடவடிக்கையைத் தொடர்ந்தார். குறிப்பிட்ட குற்றம் சாட்டப்பட்டவரைக் கைது செய்ய விசாரணை அதிகாரிகளுக்கு நீதிமன்றம் உத்தரவிட முடியாது எனக் கூறியதுடன், அடுத்த விசாரணையில் விசாரணை நிலை குறித்து தெளிவான தகவல் எதிர்பார்ப்பதாகவும் குறிப்பிட்டது. குற்றச்சாட்டுகள் இன்னும் பரிசோதிக்கப்பட வேண்டியவை."
    },
    "sources": [
      {
        "n": "LiveLaw — Court order PDF",
        "u": "https://www.livelaw.in/pdf_upload/2026/11/16/ramasubbu-v-gopal-nov-16-order-711756.pdf"
      }
    ],
    "sourceType": "court_petition_report",
    "verification": "allegations_not_findings",
    "storyIds": []
  },
  {
    "person": "palanivel",
    "date": "2026-11-16",
    "category": "Court representation",
    "text": {
      "en": "Senior Advocate K.P.S. Palanivel Rajan appeared for petitioner V. Ramasubbu in the Madurai Bench contempt proceedings concerning alleged non-compliance with court directions on public-library book procurement. The Court's order recorded his appearance for the petitioner.",
      "ta": "பொது நூலக நூல் கொள்முதல் தொடர்பான நீதிமன்ற உத்தரவுகள் பின்பற்றப்படவில்லை எனக் கூறிய வழக்கில், மனுதாரர் வ. ராமசுப்புவுக்காக மூத்த வழக்கறிஞர் கே.பி.எஸ். பழனிவேல் ராஜன் சென்னை உயர் நீதிமன்ற மதுரைக் கிளையில் ஆஜரானார். மனுதாரர் தரப்பில் அவர் ஆஜரானதை நீதிமன்ற உத்தரவு பதிவு செய்தது."
    },
    "sources": [
      {
        "n": "LiveLaw — Court order PDF",
        "u": "https://www.livelaw.in/pdf_upload/2026/11/16/ramasubbu-v-gopal-nov-16-order-711756.pdf"
      }
    ],
    "sourceType": "court_appearance",
    "verification": "court_record",
    "storyIds": []
  },
  {
    "person": "ag",
    "date": "2026-11-16",
    "category": "Official court representation",
    "text": {
      "en": "Tamil Nadu Advocate General Vijay Narayan appeared for the State in the Madurai Bench contempt proceedings concerning public-library book procurement. The court order records his appearance along with other State law officers.",
      "ta": "பொது நூலக நூல் கொள்முதல் தொடர்பான நீதிமன்ற அவமதிப்பு நடவடிக்கையில் தமிழ்நாடு அரசு சார்பில் தலைமை வழக்கறிஞர் விஜய் நாராயண் சென்னை உயர் நீதிமன்ற மதுரைக் கிளையில் ஆஜரானார். பிற அரசு சட்ட அலுவலர்களுடன் அவர் ஆஜரானதை நீதிமன்ற உத்தரவு பதிவு செய்தது."
    },
    "sources": [
      {
        "n": "SCC Times",
        "u": "https://www.scconline.com/blog/post/2026/11/20/tamil-nadu-public-library-scam-madras-hc-white-paper-book-procurement/"
      }
    ],
    "sourceType": "court_appearance",
    "verification": "court_record",
    "storyIds": []
  },
  {
    "person": "singhvi",
    "date": "2026-11-27",
    "category": "Court representation",
    "text": {
      "en": "Senior Advocate Abhishek Manu Singhvi appeared for the Commissioner of the Hindu Religious and Charitable Endowments Department in the Supreme Court's Thiruparankundram contempt proceedings. He argued that the Court's earlier order allowed the temple trustees some leeway and that their decision did not amount to wilful disobedience. These were submissions by counsel, not findings accepted by the Court.",
      "ta": "திருப்பரங்குன்றம் தொடர்பான உச்ச நீதிமன்ற அவமதிப்பு நடவடிக்கையில் இந்து சமய அறநிலையத் துறை ஆணையர் சார்பில் மூத்த வழக்கறிஞர் அபிஷேக் மனு சிங்வி ஆஜரானார். முந்தைய உத்தரவு கோயில் அறங்காவலர்களுக்கு சில வரம்புக்குள் தீர்மானிக்கும் இடமளித்ததாகவும், அவர்களின் முடிவு திட்டமிட்ட நீதிமன்ற அவமதிப்பாகாது என்றும் வாதிட்டார். இவை வழக்கறிஞரின் வாதங்கள்; நீதிமன்றம் ஏற்றுக்கொண்ட முடிவுகள் அல்ல."
    },
    "sources": [
      {
        "n": "Supreme Court of India — Order dated 27 November 2026",
        "u": "https://api.sci.gov.in/supremecourt/2025/70554/70554_2025_11_60_76494_Order_27-Nov-2026.pdf"
      }
    ],
    "sourceType": "supreme_court_submission",
    "verification": "court_record_submissions",
    "storyIds": []
  },
  {
    "person": "saideepak",
    "date": "2026-11-27",
    "category": "Court representation",
    "text": {
      "en": "Senior Advocate J. Sai Deepak appeared for petitioner V. Ramasubbu in the Supreme Court's Thiruparankundram contempt proceedings. He argued that the Court's earlier direction to light the lamp was mandatory and could not be left to the discretion of temple trustees or State authorities. The record describes counsel's submissions; they are not findings by themselves.",
      "ta": "திருப்பரங்குன்றம் தொடர்பான உச்ச நீதிமன்ற அவமதிப்பு நடவடிக்கையில் மனுதாரர் வ. ராமசுப்புவுக்காக மூத்த வழக்கறிஞர் ஜே. சாய் தீபக் ஆஜரானார். விளக்கேற்றுவது குறித்த முந்தைய நீதிமன்ற உத்தரவு கட்டாயமானது; அதை கோயில் அறங்காவலர்கள் அல்லது மாநில அதிகாரிகளின் விருப்பத்திற்கே விட்டுவிட முடியாது என வாதிட்டார். இது வழக்கறிஞரின் வாதங்களைப் பதிவு செய்கிறது; தனியாக நீதிமன்ற முடிவு அல்ல."
    },
    "sources": [
      {
        "n": "LiveLaw",
        "u": "https://www.livelaw.in/top-stories/thiruparankundram-deepam-row-if-anyone-attempts-to-dilute-our-order-we-will-set-it-right-supreme-court-560271"
      }
    ],
    "sourceType": "supreme_court_submission",
    "verification": "court_record_submissions",
    "storyIds": []
  }
]
];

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
  regupathy:{num:1026,slug:"s-regupathy",kind:"politician",name:{en:"S. Regupathy",ta:"எஸ். ரகுபதி"},detail:{en:"DMK MLA, former Law Minister",ta:"திமுக சட்டமன்ற உறுப்பினர், முன்னாள் சட்டத் துறை அமைச்சர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/S._Regupathy_in_2004_%28cropped%29.jpg",credit:"Government of India / Press Information Bureau",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:S._Regupathy_in_2004_%28cropped%29.jpg"}},
  shanmugam:{num:1027,slug:"p-shanmugam",kind:"politician",name:{en:"P. Shanmugam",ta:"பெ. சண்முகம்"},detail:{en:"CPI(M), State Secretary",ta:"சிபிஐ(எம்), மாநிலச் செயலாளர்"}},
  duraimurugan:{num:1028,slug:"duraimurugan",kind:"politician",name:{en:"Duraimurugan",ta:"துரைமுருகன்"},detail:{en:"DMK, General Secretary",ta:"திமுக, பொதுச் செயலாளர்"}},
  ed:{num:1031,slug:"enforcement-directorate",kind:"agency",name:{en:"Enforcement Directorate (ED)",ta:"அமலாக்கத் துறை"},detail:{en:"Central agency that investigates money laundering",ta:"பணமோசடி வழக்குகளை விசாரிக்கும் மத்திய அமைப்பு"}},
  tamilisai:{num:1032,slug:"tamilisai-soundararajan",kind:"politician",name:{en:"Tamilisai Soundararajan",ta:"தமிழிசை சௌந்தரராஜன்"},detail:{en:"BJP leader, former Governor of Telangana",ta:"பாஜக தலைவர், முன்னாள் தெலங்கானா ஆளுநர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Tamilisai_Soundararajan_with_her_book_%22Suvai_Migu_Theneer_Thuligal%22.jpg",credit:"Prime Minister’s Office, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:Tamilisai_Soundararajan_with_her_book_%22Suvai_Migu_Theneer_Thuligal%22.jpg"}},
  arlekar:{num:1033,slug:"rajendra-arlekar",kind:"official",name:{en:"Rajendra Arlekar",ta:"ராஜேந்திர அர்லேகர்"},detail:{en:"Governor of Tamil Nadu",ta:"தமிழ்நாடு ஆளுநர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Rajendra%20Arlekar%2C%20Governor%20of%20Kerala.jpg",credit:"Prime Minister’s Office, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:Rajendra_Arlekar,_Governor_of_Kerala.jpg"}},
  goyal:{num:1034,slug:"piyush-goyal",kind:"politician",name:{en:"Piyush Goyal",ta:"பியூஷ் கோயல்"},detail:{en:"BJP, Union Minister",ta:"பாஜக, மத்திய அமைச்சர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Piyush_Goyal.jpg",credit:"U.S. Department of State",license:"Public domain (U.S. federal government work)",link:"https://commons.wikimedia.org/wiki/File:Piyush_Goyal.jpg"}},
  modi:{num:1035,slug:"narendra-modi",kind:"politician",name:{en:"Narendra Modi",ta:"நரேந்திர மோடி"},detail:{en:"BJP, Prime Minister of India",ta:"பாஜக, இந்தியப் பிரதமர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/The%20official%20portrait%20of%20Shri%20Narendra%20Damodardas%20Modi.jpg",credit:"Prime Minister’s Office, Government of India",license:"GODL-India",link:"https://commons.wikimedia.org/wiki/File:The_official_portrait_of_Shri_Narendra_Damodardas_Modi.jpg"}},
  maduraisessions:{num:1036,slug:"first-additional-sessions-court-madurai",kind:"court",name:{en:"First Additional District and Sessions Court, Madurai",ta:"முதலாவது கூடுதல் மாவட்ட அமர்வு நீதிமன்றம், மதுரை"},detail:{en:"Trial court in the Sathankulam case",ta:"சாத்தான்குளம் வழக்கின் விசாரணை நீதிமன்றம்"}},
  nilgirissessions:{num:1037,slug:"nilgiris-district-sessions-court",kind:"court",name:{en:"Nilgiris District Sessions Court, Udhagamandalam",ta:"நீலகிரி மாவட்ட அமர்வு நீதிமன்றம், உதகமண்டலம்"},detail:{en:"Trial court in the Kodanad case",ta:"கொடநாடு வழக்கின் விசாரணை நீதிமன்றம்"}},
  cbcid:{num:1038,slug:"cb-cid-tamil-nadu",kind:"agency",name:{en:"CB-CID, Tamil Nadu Police",ta:"சிபிசிஐடி, தமிழ்நாடு காவல்துறை"},detail:{en:"Crime Branch, Criminal Investigation Department",ta:"குற்றப் புலனாய்வுத் துறை"}},
  ravisankar:{num:1039,slug:"m-ravisankar",kind:"politician",name:{en:"M. Ravisankar",ta:"எம். ரவிசங்கர்"},detail:{en:"TVK MLA from Thuraiyur, Deputy Speaker of the Tamil Nadu Assembly since May 2026",ta:"துறையூர் தவெக சட்டமன்ற உறுப்பினர், மே 2026 முதல் சட்டப்பேரவைத் துணைத் தலைவர்"}},
  annamalai:{num:1040,slug:"k-annamalai",kind:"politician",name:{en:"K. Annamalai",ta:"கே. அண்ணாமலை"},detail:{en:"Founder and chief of We The Leaders",ta:"'வி தி லீடர்ஸ்' நிறுவனர், தலைவர்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/K._Annamalai_at_padayatra.jpg",credit:"TamizhanEditor",license:"CC0 1.0",link:"https://commons.wikimedia.org/wiki/File:K._Annamalai_at_padayatra.jpg"}},
  sitv:{num:1029,slug:"sit-veeramani-case",kind:"agency",name:{en:"Special Investigation Team (Veeramani case)",ta:"சிறப்புப் புலனாய்வுக் குழு (வீரமணி வழக்கு)"},detail:{en:"Four-member, all-woman team of the Tamil Nadu Police, formed on 24 Sept 2026",ta:"24 செப் 2026 அன்று அமைக்கப்பட்ட, தமிழ்நாடு காவல்துறையின் நான்கு பெண் அதிகாரிகள் கொண்ட குழு"}},
  pocsoche:{num:1030,slug:"special-pocso-court-chennai",kind:"court",name:{en:"Special Court for POCSO cases, Chennai",ta:"போக்சோ வழக்குகளுக்கான சிறப்பு நீதிமன்றம், சென்னை"},detail:{en:"Trial court for cases under the POCSO Act",ta:"போக்சோ சட்ட வழக்குகளை விசாரிக்கும் நீதிமன்றம்"}},
  saideepak:{num:1041,slug:"j-sai-deepak",kind:"lawyer",name:{en:"J. Sai Deepak",ta:"ஜே. சாய் தீபக்"},detail:{en:"Senior Advocate, Supreme Court",ta:"மூத்த வழக்கறிஞர், உச்ச நீதிமன்றம்"},photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/J_Sai_Deepak%2C_Author_and_Advocate.jpg",credit:"Ishanjyotibora",license:"CC BY 4.0",link:"https://commons.wikimedia.org/wiki/File:J_Sai_Deepak%2C_Author_and_Advocate.jpg"}},
  trramesh:{num:1042,slug:"tr-ramesh",kind:"activist",name:{en:"T.R. Ramesh",ta:"டி.ஆர். ரமேஷ்"},aliases:["TR Ramesh","T R Ramesh"],detail:{en:"Temple activist · President, Temple Worshippers Society",ta:"கோயில் உரிமைகள் செயற்பாட்டாளர் · கோயில் வழிபாட்டாளர் சங்கத் தலைவர்"}},
  arun:{num:1044,slug:"a-arun",kind:"official",name:{en:"A. Arun",ta:"ஏ. அருண்"},detail:{en:"Former Chennai Police Commissioner; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் சென்னை காவல் ஆணையர்; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  radhika:{num:1045,slug:"a-radhika",kind:"ips",name:{en:"A. Radhika",ta:"ஏ. ராதிகா"},detail:{en:"Former Additional Commissioner of Police; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் கூடுதல் காவல் ஆணையர்; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  vanitha:{num:1046,slug:"g-vanitha",kind:"official",name:{en:"G. Vanitha",ta:"ஜி. வனிதா"},detail:{en:"Former Deputy Commissioner of Police; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் காவல் துணை ஆணையர்; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  geethanjali:{num:1047,slug:"v-v-geethanjali",kind:"official",name:{en:"V. V. Geethanjali",ta:"வி.வி. கீதாஞ்சலி"},detail:{en:"Former Deputy Commissioner of Police; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் காவல் துணை ஆணையர்; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  yasmin:{num:1048,slug:"m-a-yasmin",kind:"official",name:{en:"M. A. Yasmin",ta:"எம்.ஏ. யாஸ்மின்"},detail:{en:"Former Assistant Commissioner, Anti-Vice Squad; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் உதவி காவல் ஆணையர், விபச்சாரத் தடுப்புப் பிரிவு; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  rajalakshmi:{num:1049,slug:"k-rajalakshmi",kind:"official",name:{en:"K. Rajalakshmi",ta:"கே. ராஜலட்சுமி"},detail:{en:"Former Assistant Commissioner, Anti-Vice Squad; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"முன்னாள் உதவி காவல் ஆணையர், விபச்சாரத் தடுப்புப் பிரிவு; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  maheshkumar:{num:1050,slug:"mahesh-kumar",kind:"official",name:{en:"Mahesh Kumar",ta:"மகேஷ் குமார்"},detail:{en:"Police Inspector; named in the fresh FIR concerning the handling of complaints in the Veeramani case. Allegations are not findings of guilt.",ta:"காவல் ஆய்வாளர்; வீரமணி வழக்கில் புகார்கள் கையாளப்பட்ட விதம் தொடர்பான புதிய முதல் தகவல் அறிக்கையில் பெயரிடப்பட்டவர். குற்றச்சாட்டுகள் குற்றம் நிரூபிக்கப்பட்டதாகாது."}},
  venkataraman:{num:1051,slug:"g-venkataraman",kind:"official",name:{en:"G. Venkataraman",ta:"ஜி. வெங்கடராமன்"},detail:{en:"Senior IPS officer; Director of Tamil Nadu Fire and Rescue Services; appointed by the Madras High Court to monitor the public-library procurement investigation.",ta:"மூத்த ஐபிஎஸ் அதிகாரி; தமிழ்நாடு தீயணைப்பு மற்றும் மீட்புப் பணிகள் துறை இயக்குநர்; பொது நூலக நூல் கொள்முதல் விசாரணையைக் கண்காணிக்க சென்னை உயர் நீதிமன்றத்தால் நியமிக்கப்பட்டவர்."}},
  saikumar:{num:1052,slug:"m-sai-kumar",kind:"ias",name:{en:"M. Sai Kumar",ta:"மு. சாய் குமார்"},detail:{en:"1990-batch IAS officer; Chief Secretary to the Government of Tamil Nadu. The reported central extension runs through 28 February 2027.",ta:"1990ஆம் ஆண்டு தொகுதி ஐஏஎஸ் அதிகாரி; தமிழ்நாடு அரசின் தலைமைச் செயலாளர். மத்திய அரசின் அறிவிக்கப்பட்ட பதவி நீட்டிப்பு 28 பிப்ரவரி 2027 வரை."}},
  swaminathan:{num:1053,slug:"justice-g-r-swaminathan",kind:"official",name:{en:"Justice G.R. Swaminathan",ta:"நீதிபதி ஜி.ஆர். சுவாமிநாதன்"},detail:{en:"Judge of the Madras High Court, Madurai Bench.",ta:"சென்னை உயர் நீதிமன்ற மதுரைக் கிளை நீதிபதி."}},
  sumathi:{num:1054,slug:"justice-m-d-sumathi",kind:"official",name:{en:"Justice M.D. Sumathi",ta:"நீதிபதி எம்.டி. சுமதி"},detail:{en:"Judge of the Madras High Court, Madurai Bench; member of the bench hearing the public-library procurement contempt proceedings.",ta:"சென்னை உயர் நீதிமன்ற மதுரைக் கிளை நீதிபதி; பொது நூலக நூல் கொள்முதல் தொடர்பான நீதிமன்ற அவமதிப்பு வழக்கை விசாரித்த அமர்வின் உறுப்பினர்."}},
  lakshminarayanan:{num:1055,slug:"justice-v-lakshminarayanan",kind:"official",name:{en:"Justice V. Lakshminarayanan",ta:"நீதிபதி வி. லட்சுமிநாராயணன்"},detail:{en:"Judge of the Madras High Court, Chennai; heard the separate public-library procurement investigation-monitoring petition.",ta:"சென்னை உயர் நீதிமன்ற நீதிபதி; பொது நூலக நூல் கொள்முதல் விசாரணை கண்காணிப்பு தொடர்பான தனி மனுவை விசாரித்தவர்."}},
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

  thiruCS:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/10/thiruparankundram-contempt-case-tn-cs-m-sai-kumar-seeks-personal-appearance-exemption-in-sc"},
  thiruSC:{n:"CDJ Law Journal",u:"https://cdj.library.keralalawacademy.in/latest-news.php"},
  thiruReview:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/madurai/dargah-urges-tn-govt-to-seek-review-of-sc-order/articleshow/136662800.cms"},
  libraryDec10:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/11/progress-made-in-probe-into-periyar-library-book-scam-says-madras-hc"},
  tigerHC:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-not-to-kill-t37-tiger-capture-alive-561650"},
  tigerHunt:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tn-chief-wildlife-warden-permitted-hunting-of-escaped-vandalur-tiger-before-hc-intervention"},
  tigerCapture:{n:"The Indian Express",u:"https://indianexpress.com/article/cities/chennai/vandalur-zoo-escaped-tiger-t37-tranquiliser-dart-elephant-search-11000834/"},
  tigerCourtDec11:{n:"LiveLaw",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-t37-tiger-escape-no-external-pressure-on-forest-department-562144"},
  antiWatcherCourt:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/madras-hc-pulls-up-tn-govt-for-outsourcing-anti-poaching-watchers/articleshow/136665208.cms"},
  antiWatcherTender:{n:"Tamil Nadu e-Tenders (tender details mirrored by BidEasy)",u:"https://tenders.infralens.in/tender/biologist-computer-operator-anti-poaching-watcher-tiger-protection-wat-2026-tnfd-726442-1"},
};

var STORIES = [
 {
  id:"library-books", added:"2026-12-06", uid:"TN-2026-001", slug:"fake-ai-books-public-libraries", scope:"tn", district:"statewide", status:"court", court:"madurai",
  nextHearingText:{en:"In the separate Chennai petition, the Madras High Court reviewed G. Venkataraman’s report on 10 December, noted progress in the DVAC investigation and adjourned the matter to 8 January 2027. The next listing date in the separate Madurai Bench contempt matter should be confirmed from the court record.",ta:"தனியான சென்னை மனுவில், டிசம்பர் 10 அன்று ஜி. வெங்கடராமனின் அறிக்கையை சென்னை உயர் நீதிமன்றம் ஆய்வு செய்து, லஞ்ச ஒழிப்புத் துறை விசாரணையில் முன்னேற்றம் இருப்பதாகக் குறிப்பிட்டு வழக்கை 8 ஜனவரி 2027க்கு ஒத்திவைத்தது. மதுரைக் கிளையின் தனி அவமதிப்பு வழக்கின் அடுத்த விசாரணைத் தேதியை நீதிமன்றப் பதிவிலிருந்து உறுதிப்படுத்த வேண்டும்."},
  title:{en:"Tamil Nadu’s public-library book procurement probe",ta:"தமிழ்நாடு பொது நூலக நூல் கொள்முதல் விசாரணை"},
  summary:{en:"A DVAC probe into alleged irregular library-book purchases has raised questions over authorship, ISBNs and public spending. The matter is now before the courts.",ta:"நூலக நூல் கொள்முதல் முறைகேடுகள் குறித்து லஞ்ச ஒழிப்புத் துறை விசாரிக்கிறது. ஆசிரியர் பெயர்கள், ISBN, பொதுப் பணம் தொடர்பான கேள்விகள் நீதிமன்றத்தில் எழுந்துள்ளன."},
    notice:{en:"The allegations concern procurement, authorship, ISBNs, content and possible use of AI. They remain matters for investigation and court proceedings; the existence of an FIR, interim directions or contempt notices does not establish criminal guilt. Political claims about which administration was responsible are disputed. A book being AI-assisted is not by itself proof of fraud; the relevant questions include false attribution, fabricated content, procurement compliance and misuse of public funds."},
  nextStepText:{en:"The Chennai petition is listed for 8 January 2027 for the next report from G. Venkataraman. Separately verify the next listing and orders in the Madurai Bench contempt matter, and whether the State has issued the promised binding procurement Government Order and filed the requested white paper and library-cess accounts."},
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
   {n:8,date:"2026-11-10",type:"court",person:"madurai",mentions:["sumathi","swaminathan"],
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
   {n:10,date:"2026-11-11",type:"court",person:"madurai",mentions:["sumathi","swaminathan"],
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
   {n:15,date:"2026-11-16",type:"court",person:"madurai",mentions:["sumathi","swaminathan"],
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
   {n:17,date:"2026-11-20",type:"court",person:"madurai",mentions:["sumathi","swaminathan"],
    text:{en:"The Madurai Bench issues contempt notices to School Education Department Principal Secretary Chandra Mohan and former Director of Public Libraries Jayanthi over alleged non-compliance with its earlier procurement-transparency directions. The notices are part of contempt proceedings; they are not findings of criminal guilt.",ta:"கொள்முதல் வெளிப்படைத்தன்மை குறித்த முந்தைய உத்தரவுகளைப் பின்பற்றவில்லை என்ற குற்றச்சாட்டில், பள்ளிக் கல்வித் துறை முதன்மைச் செயலாளர் சந்திர மோகன் மற்றும் முன்னாள் பொது நூலக இயக்குநர் ஜெயந்தி ஆகியோருக்கு மதுரைக் கிளை நீதிமன்ற அவமதிப்பு நோட்டீஸ் அனுப்புகிறது. இவை அவமதிப்பு நடவடிக்கையின் ஒரு பகுதி; குற்றவியல் குற்றம் நிரூபிக்கப்பட்டதாகாது."},
    result:{en:"The contempt matter was adjourned by four weeks. The exact next listing date should be checked against the court cause list.",ta:"அவமதிப்பு வழக்கு நான்கு வாரங்களுக்கு ஒத்திவைக்கப்பட்டது. அடுத்த விசாரணைத் தேதியை நீதிமன்ற வழக்குப் பட்டியலில் சரிபார்க்க வேண்டும்."},
    sources:[S.ll20,S.etv20]},
   {n:18,date:"2026-11-24",type:"court",person:"mhc",
    text:{en:"In the separate Chennai petition filed by DMK Legal Wing joint secretary I. Paranthaman, the State told the High Court that the book-procurement policy had not been followed for three years. DVAC told the court that ₹1.74 crore had been paid to four publishers, including Agal Vilakku and Phoenix, and that ₹20.20 lakh in their bank accounts had been frozen. Investigators had seized records and directed libraries to remove books supplied by the publishers.",ta:"திமுக சட்டப் பிரிவு இணைச் செயலாளர் ஐ. பரந்தாமன் தாக்கல் செய்த தனியான சென்னை மனுவில், கடந்த மூன்று ஆண்டுகளாக நூல் கொள்முதல் கொள்கை பின்பற்றப்படவில்லை என அரசு உயர் நீதிமன்றத்தில் தெரிவித்தது. அகல் விளக்கு, ஃபீனிக்ஸ் உள்ளிட்ட நான்கு பதிப்பகங்களுக்கு ₹1.74 கோடி செலுத்தப்பட்டதாகவும், அவற்றின் வங்கிக் கணக்குகளில் ₹20.20 லட்சம் முடக்கப்பட்டதாகவும் லஞ்ச ஒழிப்புத் துறை நீதிமன்றத்தில் தெரிவித்தது. விசாரணையாளர்கள் ஆவணங்களைக் கைப்பற்றியிருந்தனர்; அந்தப் பதிப்பகங்கள் வழங்கிய நூல்களை அகற்ற நூலகங்களுக்கு அறிவுறுத்தப்பட்டிருந்தது."},
    sources:[S.nie24]},
   {n:19,date:"2026-11-25",type:"court",person:"mhc",mentions:["venkataraman","paranthamen","dvac","lakshminarayanan"],
    text:{en:"In the same Chennai criminal-investigation monitoring petition, Justice V. Lakshminarayan asked senior IPS officer G. Venkataraman to examine the case materials and submit periodic status reports. The DVAC Director was directed to cooperate, and the first report was sought within two weeks. The court also examined three books placed before it; the judge said their contents raised concerns and that AI generation was a possibility, not a proven finding.",ta:"அதே சென்னை குற்றவியல் விசாரணை கண்காணிப்பு மனுவில், வழக்கு ஆவணங்களை ஆய்வு செய்து அவ்வப்போது நிலை அறிக்கைகள் சமர்ப்பிக்க மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமனை நீதிபதி வி. லட்சுமிநாராயணன் கேட்டுக்கொண்டார். லஞ்ச ஒழிப்புத் துறை இயக்குநர் ஒத்துழைக்க வேண்டும் என்றும், முதல் அறிக்கை இரண்டு வாரங்களுக்குள் சமர்ப்பிக்கப்பட வேண்டும் என்றும் உத்தரவிடப்பட்டது. நீதிமன்றத்தில் வைக்கப்பட்ட மூன்று நூல்களையும் நீதிபதி ஆய்வு செய்து, அவற்றின் உள்ளடக்கம் கவலை அளிப்பதாகவும் AI மூலம் உருவாக்கப்பட்டிருக்கலாம் என்றும் குறிப்பிட்டார்; அது நிரூபிக்கப்பட்ட முடிவு அல்ல."},
    sources:[S.ll25]},
   {n:20,date:"2026-11-26",type:"court",mentions:["mohan","dvac"],
    text:{en:"Special court judge L.S. Sathyamoorthy grants the DVAC three days' police custody of publisher R. Mohan, arrested on 16 November, for questioning. He remains an accused; nothing has been proven.",ta:"16 நவம்பர் அன்று கைது செய்யப்பட்ட பதிப்பாளர் ஆர். மோகனை விசாரிக்க, லஞ்ச ஒழிப்புத் துறைக்கு மூன்று நாள் காவல் அனுமதியைச் சிறப்பு நீதிமன்ற நீதிபதி எல்.எஸ். சத்தியமூர்த்தி வழங்குகிறார். அவர் குற்றம் சாட்டப்பட்டவர் மட்டுமே; எதுவும் நிரூபிக்கப்படவில்லை."},
    sources:[{n:"Oneindia Tamil",u:"https://tamil.oneindia.com/news/chennai/court-grants-police-custody-of-agal-vilakku-publisher-mohan-in-book-procurement-scam-case-848425.html"}]},
   {n:21,date:"2026-12-10",type:"court",person:"venkataraman",role:{en:"Court-appointed monitoring officer; Director of Tamil Nadu Fire and Rescue Services",ta:"நீதிமன்றம் நியமித்த கண்காணிப்பு அதிகாரி; தமிழ்நாடு தீயணைப்பு மற்றும் மீட்புப் பணிகள் துறை இயக்குநர்"},mentions:["paranthamen","elango","mhc","dvac","lakshminarayanan"],
    text:{en:"Court-appointed monitoring officer G. Venkataraman submits a report on the DVAC investigation. Justice V. Lakshminarayanan says the report shows progress and directs the officer to file the next report by 8 January 2027; the petition is adjourned to that date. This is a progress assessment, not a finding that the allegations are proved.",ta:"நீதிமன்றம் நியமித்த கண்காணிப்பு அதிகாரி ஜி. வெங்கடராமன், லஞ்ச ஒழிப்புத் துறை விசாரணை குறித்த அறிக்கையைத் தாக்கல் செய்கிறார். அறிக்கையில் விசாரணை முன்னேற்றம் இருப்பதாக நீதிபதி வி. லட்சுமிநாராயணன் கூறி, அடுத்த அறிக்கையை 8 ஜனவரி 2027க்குள் தாக்கல் செய்ய உத்தரவிடுகிறார். மனு அதே தேதிக்கு ஒத்திவைக்கப்படுகிறது. இது விசாரணை முன்னேற்றம் குறித்த மதிப்பீடு மட்டுமே; குற்றச்சாட்டுகள் நிரூபிக்கப்பட்டதாகாது."},
    sources:[S.libraryDec10]},
   {n:22,date:"2026-12-14",type:"court",person:"mohan",mentions:["rajmohan","venkataraman","dvac"],text:{en:"The Madras High Court heard publisher R. Mohan's bail petition in Crl.O.P. 37175 of 2026. The judge orally questioned whether alleged procurement irregularities on this scale could have occurred without senior officials' support, asked the State to provide the authors' details, and directed it to file a detailed counter by 17 December. The prosecution alleged that Mohan had supplied fake books; Mohan denied wrongdoing and argued that the procurement required State approvals. These are rival submissions and judicial questions, not findings of guilt.",ta:"பதிப்பாளர் ஆர். மோகனின் பிணை மனுவை (Crl.O.P. எண் 37175/2026) சென்னை உயர் நீதிமன்றம் விசாரித்தது. இத்தகைய அளவிலான கொள்முதல் முறைகேடுகள் மூத்த அதிகாரிகளின் ஆதரவின்றி நடந்திருக்குமா என நீதிபதி வாய்மொழியாகக் கேள்வி எழுப்பி, நூல்களின் ஆசிரியர் விவரங்களை அளிக்கவும், டிசம்பர் 17க்குள் விரிவான பதில் மனு தாக்கல் செய்யவும் அரசுக்கு உத்தரவிட்டார். போலி நூல்களை மோகன் வழங்கியதாக அரசு தரப்பு குற்றம் சாட்டியது; அரசின் ஒப்புதல்கள் இல்லாமல் கொள்முதல் நடந்திருக்க முடியாது என்றும் தாம் தவறிழைக்கவில்லை என்றும் மோகன் தரப்பு வாதிட்டது. இவை இரு தரப்பின் வாதங்களும் நீதிமன்றக் கேள்விகளும் மட்டுமே; குற்றம் நிரூபிக்கப்பட்டதாகாது."},sides:[{side:{en:"Publisher R. Mohan's submission",ta:"பதிப்பாளர் ஆர். மோகன் தரப்பு வாதம்"},text:{en:"He denied wrongdoing, argued that the books could not have been supplied without State orders and approvals, and said no specific act of influencing the screening committee was attributed to him."}},{side:{en:"Prosecution submission",ta:"அரசு தரப்பு வாதம்"},text:{en:"The Additional Public Prosecutor alleged that Mohan had supplied fake books over several years and produced a list of books said to be AI-generated."}},{side:{en:"Court's direction",ta:"நீதிமன்றத்தின் உத்தரவு"},text:{en:"The State was asked to provide author details and file a detailed counter by 17 December. The judge's questions about senior officials are not findings against any named officer."}}],sources:[{n:"LiveLaw · 14 Dec 2026",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tn-library-scam-mohan-bail-plea-state-response-562527"}]}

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
  nextStepText:{en:"As of 16 December 2026, no reliable confirmation has been found that the CBI filed the chargesheet before the Tiruchirappalli trial court. Earlier reports described expected filing dates; they are not proof of filing. Verify the court filing register, receipt, case number and chargesheet index before changing the status.",ta:"2026 டிசம்பர் 16 நிலவரப்படி, திருச்சி விசாரணை நீதிமன்றத்தில் சிபிஐ குற்றப்பத்திரிகை தாக்கல் செய்ததாக நம்பகமான உறுதிப்படுத்தல் கிடைக்கவில்லை. முந்தைய செய்திகள் எதிர்பார்க்கப்பட்ட தாக்கல் தேதிகளை மட்டுமே குறிப்பிட்டன; அவை தாக்கல் செய்யப்பட்டதற்கான ஆதாரம் அல்ல. நிலையை மாற்றுவதற்கு முன் நீதிமன்றத் தாக்கல் பதிவேடு, ரசீது, வழக்கு எண், குற்றப்பத்திரிகை குறியீடு ஆகியவற்றைச் சரிபார்க்க வேண்டும்."},
  title:{en:"Karur rally deaths: CBI probe and pending decisions",ta:"கரூர் பேரணி உயிரிழப்புகள்: சிபிஐ விசாரணை, நிலுவை முடிவுகள்"},
  summary:{en:"The 2025 TVK rally crush in Karur killed 41 people. The CBI has completed its probe; filing of the chargesheet before the trial court remains unconfirmed.",ta:"2025 கரூர் தவெக பேரணி நெரிசலில் 41 பேர் உயிரிழந்தனர். சிபிஐ விசாரணையை முடித்துள்ளது; குற்றப்பத்திரிகை விசாரணை நீதிமன்றத்தில் தாக்கல் செய்யப்பட்டதா என்பது இன்னும் உறுதியாகவில்லை."},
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
      sources:[S.karurDec7]}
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
  nmAnnamalai:{n:"The News Mill (ANI)",u:"https://thenewsmill.com/2026/12/annamalai-urges-sit-to-submit-all-gem-veeramani-evidence-to-madras-hc/"},
  tniefreshFir:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/12/seven-cops-booked-under-fresh-cases-by-sit-in-veeramani-pocso-case"},
  toifreshFir:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/sit-files-fresh-fir-against-chennai-former-police-commissioner-arun-6-other-officers-in-gem-granites-case/articleshow/136676154.cms"}
};

STORIES.push({
  id:"veeramani-pocso", added:"2026-12-07", uid:"TN-2026-003", slug:"veeramani-pocso-case-gem-granites", scope:"tn", district:"chennai", status:"court", court:"mhc",
  nextStepText:{en:"The SIT was directed to file a status report on the seven officers by 12 Dec 2026. Verify whether that report was filed and what it says about their ranks, postings, departmental action and the approval of the earlier closure report. The High Court hearing on the chargesheet delay is listed for 14 Dec 2026.",ta:"ஏழு காவல் அதிகாரிகள் குறித்த நிலை அறிக்கையை 2026 டிசம்பர் 12க்குள் தாக்கல் செய்யுமாறு சிறப்புப் புலனாய்வுக் குழுவுக்கு உத்தரவிடப்பட்டிருந்தது. அந்த அறிக்கை தாக்கல் செய்யப்பட்டதா, அதிகாரிகளின் பதவிகள், பணியிடங்கள், துறைசார் நடவடிக்கை, முந்தைய வழக்கு மூடல் அறிக்கைக்கு ஒப்புதல் அளித்தவர் குறித்த விவரங்கள் உள்ளனவா என்பதைச் சரிபார்க்க வேண்டும். குற்றப்பத்திரிகை தாமதம் குறித்த உயர் நீதிமன்ற விசாரணை டிசம்பர் 14 அன்று பட்டியலிடப்பட்டுள்ளது."},
  title:{en:"Veeramani POCSO cases: nine cases, fresh probe",ta:"வீரமணி போக்சோ வழக்குகள்: ஒன்பது வழக்குகள், மறுவிசாரணை"},
  summary:{en:"Nine POCSO cases are registered against granite businessman R. Veeramani, with chargesheets in six. The SIT is also investigating alleged lapses in the original police inquiry; a fresh FIR was registered against seven police officers on 12 December 2026.",ta:"கிரானைட் தொழிலதிபர் ஆர். வீரமணிக்கு எதிராக ஒன்பது போக்சோ வழக்குகள் பதிவு செய்யப்பட்டுள்ளன; ஆறு வழக்குகளில் குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டுள்ளன. முதல் காவல்துறை விசாரணையில் ஏற்பட்டதாகக் கூறப்படும் குறைபாடுகளையும் சிறப்புப் புலனாய்வுக் குழு விசாரிக்கிறது; 2026 டிசம்பர் 12 அன்று ஏழு காவல் அதிகாரிகளுக்கு எதிராகப் புதிய முதல் தகவல் அறிக்கை பதிவு செய்யப்பட்டது."},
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
    sources:[V.nmAnnamalai]},
   {n:25,date:"2026-12-12",type:"document",person:"sitv",mentions:["veeramani","arun","radhika","vanitha","geethanjali","yasmin","rajalakshmi","maheshkumar"],
    text:{en:"The SIT registers a fresh FIR against seven police officers over alleged lapses in handling the complaints and the earlier investigation. The Times of India identifies them as former Chennai Police Commissioner A. Arun, former Additional Commissioner A. Radhika, former Deputy Commissioners G. Vanitha and V. V. Geethanjali, former Anti-Vice Squad Assistant Commissioners M. A. Yasmin and K. Rajalakshmi, and Inspector Mahesh Kumar. The FIR also names Veeramani, Shanthi and Prakash Kannaiah. The reported provisions include BNS offences relating to failure to record information, disappearance of evidence, incorrect official records and criminal conspiracy, as well as Section 21(1) of the POCSO Act. This is a fresh FIR following the earlier FIR of 12 November; the allegations are not findings of guilt.",ta:"புகார்களையும் முந்தைய விசாரணையையும் கையாண்டதில் ஏற்பட்டதாகக் கூறப்படும் குறைபாடுகள் தொடர்பாக ஏழு காவல் அதிகாரிகளுக்கு எதிராகச் சிறப்புப் புலனாய்வுக் குழு புதிய முதல் தகவல் அறிக்கையைப் பதிவு செய்கிறது. டைம்ஸ் ஆஃப் இந்தியா அவர்களை முன்னாள் சென்னை காவல் ஆணையர் ஏ. அருண், முன்னாள் கூடுதல் ஆணையர் ஏ. ராதிகா, முன்னாள் துணை ஆணையர்கள் ஜி. வனிதா மற்றும் வி.வி. கீதாஞ்சலி, முன்னாள் விபச்சாரத் தடுப்புப் பிரிவு உதவி ஆணையர்கள் எம்.ஏ. யாஸ்மின் மற்றும் கே. ராஜலட்சுமி, காவல் ஆய்வாளர் மகேஷ் குமார் என அடையாளப்படுத்துகிறது. இந்த வழக்கில் வீரமணி, சாந்தி, பிரகாஷ் கன்னையா ஆகியோரும் பெயரிடப்பட்டுள்ளனர். தகவலைப் பதிவு செய்யத் தவறுதல், ஆதாரங்களை மறைத்தல், தவறான அதிகாரப்பூர்வ ஆவணங்கள் தயாரித்தல், குற்றச் சதி தொடர்பான பிஎன்எஸ் பிரிவுகளும் போக்சோ சட்டத்தின் பிரிவு 21(1)-உம் பயன்படுத்தப்பட்டுள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. நவம்பர் 12 அன்று பதிவு செய்யப்பட்ட முந்தைய முதல் தகவல் அறிக்கைக்குப் பிறகு இது பதிவு செய்யப்பட்ட புதிய அறிக்கை. இவை குற்றச்சாட்டுகள் மட்டுமே; குற்றம் நிரூபிக்கப்பட்டதாகாது."},
    sources:[V.tniefreshFir,V.toifreshFir]},
  ],
  questions:[
   {status:"open",q:{en:"Who approved the February 2026 closure report, what departmental action has been taken against the seven officers, and has the SIT filed the status report ordered for 12 December?",ta:"பிப்ரவரி 2026 வழக்கு மூடல் அறிக்கைக்கு ஒப்புதல் அளித்தவர் யார்? ஏழு அதிகாரிகள் மீது என்ன துறைசார் நடவடிக்கை எடுக்கப்பட்டுள்ளது? டிசம்பர் 12க்குள் தாக்கல் செய்ய உத்தரவிடப்பட்ட நிலை அறிக்கையைச் சிறப்புப் புலனாய்வுக் குழு தாக்கல் செய்துள்ளதா?"}},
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
 {date:"2026-12-12",story:"vandalur-tiger-t37",
  title:{en:"Vandalur tiger T37: High Court reiterates capture alive",ta:"வண்டலூர் புலி T37: உயிருடன் பிடிக்க உயர் நீதிமன்றம் மீண்டும் உத்தரவு"},
  text:{en:"The tiger was hit by a tranquilliser dart on 11 December but escaped into dense vegetation. The High Court reiterated that it must be captured alive and cautioned against external pressure on the Forest Department.",ta:"டிசம்பர் 11 அன்று புலிக்கு மயக்க ஊசி செலுத்தப்பட்டும் அது அடர்ந்த புதருக்குள் தப்பியது. புலியை உயிருடன் பிடிக்க வேண்டும் என உயர் நீதிமன்றம் மீண்டும் வலியுறுத்தி, வனத்துறைக்கு வெளிப்புற அழுத்தம் கொடுக்கக் கூடாது என எச்சரித்தது."},
  sources:[S.tigerCapture,S.tigerCourtDec11]},
 {date:"2026-12-12",story:"thiruparankundram-lamp",
  title:{en:"Thiruparankundram: Dargah asks State to seek review of Supreme Court directions",ta:"திருப்பரங்குன்றம்: உச்ச நீதிமன்ற வழிகாட்டுதல்களை மறுஆய்வு செய்ய தர்கா கோரிக்கை"},
  text:{en:"Dargah secretary M. Arif Khan urged the Tamil Nadu government to seek review of the directions on ceremonial flag-hoisting. The dargah said it would keep the flag inside the mosque and continue its sit-in.",ta:"சடங்கு கொடியேற்றம் குறித்த உச்ச நீதிமன்ற வழிகாட்டுதல்களை மறுஆய்வு செய்யுமாறு தர்கா செயலாளர் எம். ஆரிஃப் கான் தமிழ்நாடு அரசைக் கேட்டுக்கொண்டார். கொடியை மசூதிக்குள் வைத்திருந்து அமர்வுப் போராட்டத்தைத் தொடர்வதாக தர்கா தெரிவித்தது."},
  sources:[S.thiruReview]}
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
  scOrder27:{n:"Supreme Court of India — order dated 27 November 2026",u:"https://api.sci.gov.in/supremecourt/2025/70554/70554_2025_11_60_76494_Order_27-Nov-2026.pdf"},
  thiruLL15:{n:"LiveLaw · 15 Dec 2026",u:"https://www.livelaw.in/top-stories/thiruparankundram-contempt-officers-passing-the-buck-tn-govt-maintaining-silence-even-now-supreme-court-slams-officials-562668"},
  thiruLLLive:{n:"LiveLaw · live updates, 15 Dec 2026",u:"https://www.livelaw.in/top-stories/thiruparankundram-contempt-case-live-updates-from-supreme-court-hearing-562572"},
  thiruSF15:{n:"The South First · 15 Dec 2026",u:"https://thesouthfirst.com/tamilnadu/thiruparankundram-row-sc-slams-madurai-collectors-affidavit-says-officials-appear-to-have-wilfully-defied-its-order/"}
};
STORIES.push({
  id:"thiruparankundram-lamp", added:"2026-12-07", uid:"TN-2026-004", slug:"thiruparankundram-deepathoon-lamp-dispute", scope:"tn", district:"madurai", status:"court", court:"sc",
  nextStepText:{en:"The Supreme Court heard the contempt proceedings on 15 December 2026. LiveLaw reports that the Court permitted two advocates for the petitioners to inspect communications and prepare a summary, discharged Madurai SP N. Devanathan from the proceedings, and deferred final determination of officials' culpability. The Court's observations were expressly prima facie and tentative. The matter is reported to be listed next on 11 January 2027; obtain the signed 15 December order and verify the next listing.",ta:"2026 டிசம்பர் 15 அன்று உச்ச நீதிமன்றம் அவமதிப்பு நடவடிக்கைகளை விசாரித்தது. மனுதாரர்கள் தரப்பிலான இரு வழக்கறிஞர்கள் தொடர்பாடல் பதிவுகளைப் பார்வையிட்டு சுருக்க அறிக்கை தயாரிக்க அனுமதிக்கப்பட்டதாகவும், மதுரை எஸ்.பி. என். தேவநாதன் நடவடிக்கையிலிருந்து விடுவிக்கப்பட்டதாகவும், அதிகாரிகளின் பொறுப்பு குறித்த இறுதி முடிவு ஒத்திவைக்கப்பட்டதாகவும் LiveLaw தெரிவித்துள்ளது. நீதிமன்றக் கருத்துகள் முதற்கட்டமானவை, தற்காலிகமானவை எனத் தெளிவுபடுத்தப்பட்டன. அடுத்த விசாரணை 2027 ஜனவரி 11 எனச் செய்தி தெரிவிக்கிறது; டிசம்பர் 15 கையொப்பமிட்ட உத்தரவையும் அடுத்த தேதி பதிவையும் பெற வேண்டும்."},
  title:{en:"Thiruparankundram Deepam: where should it be lit?",ta:"திருப்பரங்குன்றம் தீபம்: எங்கே ஏற்றப்பட வேண்டும்?"},
  summary:{en:"After court orders and government inaction, the Karthigai Deepam was lit at the hilltop pillar under CRPF security on 28 November 2026.",ta:"நீதிமன்ற உத்தரவுகளும் அரசின் செயலின்மையும் தொடர்ந்த நிலையில், 28 நவம்பர் 2026 அன்று மலைத் தூணில் சிஆர்பிஎஃப் பாதுகாப்புடன் கார்த்திகை தீபம் ஏற்றப்பட்டது."},
  photos:[{
    src:"https://commons.wikimedia.org/wiki/Special:FilePath/Tirupparankundram_Murugam_Temple,_near_Madurai_(28)_(37468263426).jpg",
    alt:"Subramaniya Swamy temple at Thiruparankundram, viewed with the surrounding hill",
    caption:"The Murugan temple and hill at Thiruparankundram. This 2017 contextual photograph does not show the disputed Deepathoon or the 2026 lamp-lighting event.",
    date:"2017-09-06",
    credit:"Richard Mortel",
    link:"https://commons.wikimedia.org/wiki/File:Tirupparankundram_Murugam_Temple,_near_Madurai_(28)_(37468263426).jpg",
    license:"CC BY 2.0",
    licenseLink:"https://creativecommons.org/licenses/by/2.0/"
  }],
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
    sources:[W.ibModi,W.wireModi,W.tnmProtest]},
   {n:12,date:"2026-12-07",type:"reaction",person:"stalin",mentions:["vijay","modi"],role:{en:"DMK president",ta:"திமுக தலைவர்"},
    text:{en:"In a post on X, he says it was not proper for the Prime Minister to comment on a matter pending before the Supreme Court, and asks when Chief Minister Vijay will state the TVK government's position on Thiruparankundram and on delimitation. VCK leader Thol. Thirumavalavan questions the timing of the visit, after the Karthigai festival, and says it could revive disputes over the dargah; VCK's Vanni Arasu accuses the BJP of using religious symbols to divide people.",ta:"உச்ச நீதிமன்றத்தில் நிலுவையில் உள்ள விவகாரம் குறித்துப் பிரதமர் கருத்து தெரிவித்தது முறையல்ல என எக்ஸ் தளப் பதிவில் கூறும் அவர், திருப்பரங்குன்றம், தொகுதி மறுவரையறை குறித்து தவெக அரசின் நிலைப்பாட்டை முதலமைச்சர் விஜய் எப்போது தெரிவிப்பார் எனக் கேட்கிறார். கார்த்திகைத் திருநாள் முடிந்த பிறகு நடந்த இந்தப் பயணத்தின் நேரத்தைக் கேள்வி எழுப்பும் விசிக தலைவர் தொல். திருமாவளவன், இது தர்கா தொடர்பான சர்ச்சைகளை மீண்டும் கிளப்பக்கூடும் என்கிறார்; மதச் சின்னங்களைப் பயன்படுத்தி மக்களைப் பிரிப்பதாக விசிகவின் வன்னி அரசு பாஜகவைக் குற்றம் சாட்டுகிறார்."},
    sources:[{n:"Vikatan",u:"https://www.vikatan.com/government-and-politics/stalin-slams-cm-vijay-for-thiruparankundram-issue-and-delimitation"},{n:"Dainik Jagran",u:"https://english.dainikjagranmpcg.com/national/pm-modi-conducts-aerial-darshan-of-deepathoon-promises-permanent-solution/article-49463"}]},
   {n:14,date:"2026-12-07",type:"event",
    text:{en:"A peace meeting called by the Madurai district administration at the Thirumangalam RDO office, with police, CRPF and dargah representatives, ends without agreement on the dargah's plan to hoist its flag on the Kallathi tree on the hill on the night of 10 December, at the start of its annual Urs. Officials reportedly said the flag should not be tied to the disputed tree without permission from the authorities concerned; the dargah says the custom is centuries old and that it will seek the Collector's permission. Hindu Makkal Katchi and other Hindu groups oppose the plan, saying the tree is the temple's sacred tree, and have petitioned the court-appointed receivers.",ta:"மதுரை மாவட்ட நிர்வாகம் திருமங்கலம் வருவாய்க் கோட்டாட்சியர் அலுவலகத்தில் காவல்துறை, மத்திய ரிசர்வ் காவல் படை, தர்கா பிரதிநிதிகளுடன் நடத்திய அமைதிக் கூட்டம் உடன்பாடின்றி முடிகிறது. ஆண்டு உரூஸ் விழாவின் தொடக்கமாக டிசம்பர் 10 இரவு மலையில் உள்ள கல்லத்தி மரத்தில் கொடியேற்ற தர்கா திட்டமிட்டுள்ளது. உரிய அதிகாரிகளின் அனுமதியின்றி சர்ச்சைக்குரிய மரத்தில் கொடி கட்டக் கூடாது என அதிகாரிகள் கூறியதாகத் தெரிகிறது. இந்த வழக்கம் நூற்றாண்டுகள் பழமையானது என்றும், ஆட்சியரிடம் அனுமதி கோரப்போவதாகவும் தர்கா தரப்பு கூறுகிறது. அந்த மரம் கோயிலின் தல விருட்சம் எனக் கூறி இந்து மக்கள் கட்சி உள்ளிட்ட இந்து அமைப்புகள் இத்திட்டத்தை எதிர்க்கின்றன; நீதிமன்றம் நியமித்த நிர்வாகிகளிடம் மனு அளித்துள்ளன."},
    sources:[{n:"India.com",u:"https://www.india.com/news/india/after-deepam-row-thiruparankundram-hill-sees-fresh-tension-over-dargahs-flag-hoisting-plan-on-kallathi-tree-8551258/"}]},
   {n:15,date:"2026-12-08",type:"court",person:"sc",mentions:["ahmadi"],
    text:{en:"Senior Advocate Huzefa Ahmadi, for the Sikandar Badusha Dargah committee, mentions an application before Justices Aravind Kumar and Vipul M. Pancholi seeking directions that the Urs starting on 10 December be held without obstruction. He says the CRPF referred the dargah to the Archaeological Survey of India for permission to hoist its flag, and that the court's 20 November order said the dargah's religious functions should not be obstructed. The bench agrees to hear the application on 9 December, Dynamite News reports.",ta:"சிக்கந்தர் பாதுஷா தர்கா நிர்வாகக் குழுவுக்காக மூத்த வழக்கறிஞர் ஹுசேஃபா அஹமதி, நீதிபதிகள் அரவிந்த் குமார், விபுல் எம். பஞ்சோலி அமர்வில் ஒரு மனுவைக் குறிப்பிடுகிறார். டிசம்பர் 10 அன்று தொடங்கும் உரூஸ் விழா தடையின்றி நடக்க உத்தரவிட வேண்டும் என அது கோருகிறது. கொடியேற்ற அனுமதிக்கு இந்தியத் தொல்லியல் துறையை அணுகுமாறு மத்திய ரிசர்வ் காவல் படை கூறியதாகவும், தர்காவின் மதச் சடங்குகளுக்குத் தடை கூடாது என நவம்பர் 20 உத்தரவு கூறியதாகவும் அவர் வாதிடுகிறார். மனுவை டிசம்பர் 9 அன்று விசாரிக்க அமர்வு ஒப்புக்கொண்டதாக டைனமைட் நியூஸ் தெரிவிக்கிறது."},
    sources:[{n:"Dynamite News",u:"https://www.dynamitenews.com/national/supreme-court-thiruparankundram-dargah-urs-december-9"}]},
   {n:16,date:"2026-12-10",type:"document",person:"sc",
    text:{en:"Tamil Nadu Chief Secretary M. Sai Kumar asks the Supreme Court to exempt him from personal appearance at the 15 December contempt hearing, citing preparations for President Droupadi Murmu's 16–18 December visit. He alternatively seeks permission to appear by video conference and asks to place official communications and call-detail records in a sealed cover.",ta:"டிசம்பர் 15 அவமதிப்பு விசாரணையில் நேரில் ஆஜராவதிலிருந்து விலக்கு அளிக்குமாறு தமிழ்நாடு தலைமைச் செயலாளர் மு. சாய் குமார் உச்ச நீதிமன்றத்தைக் கோருகிறார். டிசம்பர் 16–18 குடியரசுத் தலைவர் திரௌபதி முர்முவின் பயணத்திற்கான ஏற்பாடுகளைக் காரணமாகக் குறிப்பிடுகிறார். மாற்றாக காணொலி வழியாக ஆஜராகவும், அரசு தொடர்பாடல்கள் மற்றும் அழைப்பு விவரப் பதிவுகளை மூடிய உறையில் சமர்ப்பிக்கவும் அனுமதி கோருகிறார்."},
    sources:[S.thiruCS]},
   {n:17,date:"2026-12-11",type:"court",person:"sc",
    text:{en:"The Supreme Court agrees to consider the Chief Secretary's exemption application. Court reporting says the Chief Secretary and DGP Mahesh Kumar Aggarwal told the bench that they needed to remain in Tamil Nadu for the President's visit; Justice Aravind Kumar said the court would consider the request. This was an indication, not a final written exemption order.",ta:"தலைமைச் செயலாளரின் விலக்கு மனுவைப் பரிசீலிப்பதாக உச்ச நீதிமன்றம் தெரிவிக்கிறது. குடியரசுத் தலைவரின் பயணத்திற்காகத் தாங்கள் தமிழ்நாட்டில் இருக்க வேண்டியுள்ளதாக தலைமைச் செயலாளரும் டிஜிபி மகேஷ் குமார் அகர்வாலும் அமர்விடம் தெரிவித்ததாகச் செய்தி கூறுகிறது. கோரிக்கையைப் பரிசீலிப்பதாக நீதிபதி அரவிந்த் குமார் கூறினார். இது நீதிமன்றத்தின் வாய்மொழிக் குறிப்பு மட்டுமே; இறுதி எழுத்துப்பூர்வ விலக்கு உத்தரவு அல்ல."},
    sources:[S.thiruSC]},
   {n:18,date:"2026-12-12",type:"reaction",
    text:{en:"Dargah secretary M. Arif Khan urges the Tamil Nadu government to seek a review of the Supreme Court's directions on the ceremonial flag-hoisting. The dargah keeps the flag inside the mosque and says its sit-in will continue; protests were also reported outside mosques in parts of the State. These are the dargah's position and reported protests, not a change to the Court's order.",ta:"சடங்கு கொடியேற்றம் குறித்த உச்ச நீதிமன்ற வழிகாட்டுதல்களை மறுஆய்வு செய்யுமாறு தர்கா செயலாளர் எம். ஆரிஃப் கான் தமிழ்நாடு அரசைக் கேட்டுக்கொள்கிறார். தர்கா கொடியை மசூதிக்குள் வைத்துள்ளது; அமர்வுப் போராட்டம் தொடரும் எனத் தெரிவித்துள்ளது. மாநிலத்தின் சில பகுதிகளில் மசூதிகளுக்கு வெளியிலும் போராட்டங்கள் நடந்ததாகச் செய்திகள் தெரிவிக்கின்றன. இவை தர்காவின் நிலைப்பாடும் செய்திகளில் தெரிவிக்கப்பட்ட போராட்டங்களும் மட்டுமே; நீதிமன்ற உத்தரவில் மாற்றம் அல்ல."},
    sources:[S.thiruReview]},
   {n:19,date:"2026-12-15",type:"court",person:"sc",
    text:{en:"The Supreme Court hears the contempt proceedings. Chief Secretary M. Sai Kumar and DGP Mahesh Kumar Aggarwal are exempted from physical appearance for the stated reason of the President's impending visit; both join virtually. The Court directs that call-detail records, WhatsApp call details, emails and WhatsApp messages furnished by the Chief Secretary remain in the Registrar (Judicial)'s custody. Two advocates for the contempt petitioners may inspect the records and file a summary report, with the Chief Secretary's counsel also permitted to be present. The Court discharges Madurai Superintendent of Police N. Devanathan from the proceedings, as the Commissioner of Police is the controlling authority. It criticises the affidavits and says officials appear to be shifting responsibility, but expressly defers final determination and clarifies that its observations are prima facie and tentative. LiveLaw reports the next consideration for 11 January 2027. This is not a final finding of contempt against any official.",ta:"உச்ச நீதிமன்றம் அவமதிப்பு நடவடிக்கைகளை விசாரிக்கிறது. குடியரசுத் தலைவரின் வருகை ஏற்பாடுகள் காரணமாக தலைமைச் செயலாளர் மு. சாய் குமார் மற்றும் டிஜிபி மகேஷ் குமார் அகர்வால் நேரில் ஆஜராக விலக்கு பெறுகின்றனர்; இருவரும் காணொலி வழியாகப் பங்கேற்கின்றனர். தலைமைச் செயலாளர் அளித்த அழைப்பு விவரப் பதிவுகள், வாட்ஸ்அப் அழைப்பு விவரங்கள், மின்னஞ்சல்கள் மற்றும் வாட்ஸ்அப் செய்திகள் பதிவாளர் (நீதித்துறை) பாதுகாப்பில் வைக்கப்பட வேண்டும் என நீதிமன்றம் உத்தரவிடுகிறது. மனுதாரர்கள் தரப்பிலான இரு வழக்கறிஞர்கள் பதிவுகளைப் பார்வையிட்டு சுருக்க அறிக்கை தாக்கல் செய்ய அனுமதிக்கப்படுகின்றனர்; தலைமைச் செயலாளர் தரப்பு வழக்கறிஞரும் உடனிருக்கலாம். காவல் ஆணையரே கட்டுப்பாட்டு அதிகாரி என்பதால் மதுரை காவல் கண்காணிப்பாளர் என். தேவநாதனை நடவடிக்கையிலிருந்து நீதிமன்றம் விடுவிக்கிறது. அதிகாரிகள் பொறுப்பை ஒருவர்மீது ஒருவர் தள்ளுவதாகக் கூறி பிரமாணப் பத்திரங்களை நீதிமன்றம் விமர்சித்தாலும், இறுதி பொறுப்பு முடிவை ஒத்திவைத்து தனது கருத்துகள் முதற்கட்டமானவை, தற்காலிகமானவை எனத் தெளிவுபடுத்துகிறது. அடுத்த விசாரணை 2027 ஜனவரி 11 என LiveLaw தெரிவிக்கிறது. எந்த அதிகாரிக்கும் எதிராக இது இறுதி நீதிமன்ற அவமதிப்பு முடிவு அல்ல."},
    result:{en:"No final contempt finding was made on 15 December. The Court described its observations as prima facie and tentative; Madurai SP N. Devanathan was discharged from the proceedings.",ta:"டிசம்பர் 15 அன்று இறுதி நீதிமன்ற அவமதிப்பு முடிவு எதுவும் எடுக்கப்படவில்லை. நீதிமன்றம் தனது கருத்துகளை முதற்கட்டமானவை, தற்காலிகமானவை எனக் குறிப்பிட்டது; மதுரை எஸ்.பி. என். தேவநாதன் நடவடிக்கையிலிருந்து விடுவிக்கப்பட்டார்."},
    sides:[{side:{en:"Madurai Collector's counsel",ta:"மதுரை ஆட்சியர் தரப்பு வழக்கறிஞர்"},text:{en:"Said preparations had been made, but the temple Board's resolution and lack of authorisation for the team prevented implementation; counsel acknowledged an omission and denied wilful disobedience."}},{side:{en:"HR&CE Commissioner's counsel",ta:"HR&CE ஆணையர் தரப்பு வழக்கறிஞர்"},text:{en:"Cited a family bereavement and said the Commissioner called for reports after returning to duty on 30 November; the Court questioned what action followed."}},{side:{en:"What the Court decided",ta:"நீதிமன்றம் எடுத்த முடிவு"},text:{en:"The Court allowed inspection of the communication records, discharged the Madurai SP from the proceedings, and deferred final determination. Its critical observations were expressly tentative; no official was finally held guilty of contempt."}}],
    sources:[W.thiruLL15,W.thiruLLLive,W.thiruSF15,W.scOrder27]},
   {n:20,date:"2026-12-16",type:"court",mentions:["thirumurugan"],text:{en:"The State informed the Madurai Bench that Tallakulam police had registered an FIR against May 17 Movement founder Thirumurugan Gandhi for allegedly calling for defiance of the Supreme Court's Deepathoon order. The reported BNS sections are 353(1)(b), 352, 196(1)(a) and 351(2). The petitioner separately sought action against 16 other named people; that request does not establish that FIRs were registered against them. The Bench adjourned the contempt petition by a week while the related matter remains pending before the Supreme Court.",ta:"உச்ச நீதிமன்றத்தின் தீபத்தூண் உத்தரவை மீறுமாறு அழைப்பு விடுத்ததாகக் கூறி, மே 17 இயக்கத்தின் நிறுவனர் திருமுருகன் காந்திக்கு எதிராக தல்லாகுளம் காவல்துறை முதல் தகவல் அறிக்கை பதிவு செய்துள்ளதாக அரசு மதுரைக் கிளையிடம் தெரிவித்தது. செய்திகளில் குறிப்பிடப்பட்டுள்ள பிஎன்எஸ் பிரிவுகள் 353(1)(b), 352, 196(1)(a), 351(2) ஆகும். மேலும் 16 பேருக்கு எதிராக நடவடிக்கை கோரி மனுதாரர் தனியாக மனு அளித்தார்; அந்தக் கோரிக்கை மட்டும் அவர்கள்மீது FIR பதிவு செய்யப்பட்டதற்கான ஆதாரம் அல்ல. தொடர்புடைய விவகாரம் உச்ச நீதிமன்றத்தில் நிலுவையில் இருப்பதால் அவமதிப்பு மனுவை அமர்வு ஒரு வாரத்திற்கு ஒத்திவைத்தது."},sources:[{n:"The New Indian Express · 16 Dec 2026",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/16/deepam-row-fir-against-may-17-founder-for-calls-to-defy-sc-order"},{n:"The Times of India · 16 Dec 2026",u:"https://timesofindia.indiatimes.com/city/madurai/case-against-activist-for-remarks-on-scs-deepathoon-order-state-to-hc/articleshow/136767865.cms"}]}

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
  title:{en:"Senthil Balaji cash-for-jobs case: trial still pending",ta:"செந்தில் பாலாஜி வேலைக்குப் பணம் வழக்கு: விசாரணை நிலுவை"},
  summary:{en:"Accused of taking money for transport jobs, Senthil Balaji was arrested, granted bail and later resigned as minister. The trial has yet to reach charge-framing.",ta:"போக்குவரத்து வேலைக்குப் பணம் பெற்றதாகக் குற்றம் சாட்டப்பட்ட செந்தில் பாலாஜி கைது, ஜாமீன், ராஜினாமாவைச் சந்தித்தார். விசாரணை இன்னும் குற்றச்சாட்டுப் பதிவை எட்டவில்லை."},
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
  title:{en:"Sathankulam deaths: nine police officers sentenced",ta:"சாத்தான்குளம் மரணங்கள்: ஒன்பது காவலர்களுக்குத் தண்டனை"},
  summary:{en:"Nine police personnel were convicted and sentenced to death over the custodial deaths of Jayaraj and Bennix. Their appeals and sentence confirmation remain before the High Court.",ta:"ஜெயராஜ், பென்னிக்ஸ் காவல் மரண வழக்கில் ஒன்பது காவலர்களுக்கு மரண தண்டனை விதிக்கப்பட்டது. மேல்முறையீடுகள் உயர் நீதிமன்றத்தில் நிலுவையில் உள்ளன."},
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
  title:{en:"Kodanad case: nine years on, trial awaits forensic reports",ta:"கொடநாடு வழக்கு: ஒன்பது ஆண்டுகளாகியும் தடயவியல் அறிக்கைக்காகக் காத்திருப்பு"},
  summary:{en:"A security guard was killed in the 2017 break-in at Jayalalithaa’s Kodanad estate. Ten people were charged; the trial is still awaiting forensic reports.",ta:"ஜெயலலிதாவின் கொடநாடு எஸ்டேட் கொள்ளையில் காவலாளி கொல்லப்பட்டார். பத்து பேர் மீது குற்றச்சாட்டு; விசாரணை தடயவியல் அறிக்கைக்காகக் காத்திருக்கிறது."},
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

STORIES.push(
{
  id:"anti-poaching-watchers-outsourcing", added:"2026-12-12", uid:"TN-2026-096", slug:"anti-poaching-watchers-outsourcing", scope:"tn", district:"nilgiris", status:"court", court:"mhc",
  title:{en:"Tamil Nadu forest anti-poaching watchers: outsourcing and tribal workers",ta:"தமிழ்நாடு வனத்துறை வேட்டைத்தடுப்பு காவலர்கள்: ஒப்பந்தமயமாக்கலும் பழங்குடி தொழிலாளர்களும்"},
  summary:{en:"The Madras High Court questioned the Forest Department's move to outsource anti-poaching watcher work, emphasising the local knowledge of tribal workers and directing restoration of the earlier arrangement, according to court reporting.",ta:"வேட்டைத்தடுப்பு காவலர் பணிகளை ஒப்பந்த அடிப்படையில் வழங்கும் வனத்துறையின் நடவடிக்கையை சென்னை உயர் நீதிமன்றம் கேள்வி எழுப்பியது. பழங்குடி தொழிலாளர்களின் உள்ளூர் அறிவை வலியுறுத்தி முந்தைய ஏற்பாட்டை மீட்டெடுக்க உத்தரவிட்டதாக நீதிமன்றச் செய்தி தெரிவிக்கிறது."},
  notice:{en:"The High Court's observations and directions are reported by The Times of India. A separate Mudumalai Tiger Reserve tender for manpower services included anti-poaching watcher roles; the tender record alone does not establish that the specific contract was awarded or that it was the precise outsourcing arrangement considered by the Court.",ta:"உயர் நீதிமன்றத்தின் கருத்துகளும் உத்தரவுகளும் டைம்ஸ் ஆஃப் இந்தியா செய்தியில் தெரிவிக்கப்பட்டுள்ளன. முதுமலை புலிகள் காப்பகத்தின் தனியான மனிதவள ஒப்பந்த அறிவிப்பில் வேட்டைத்தடுப்பு காவலர் பணியும் இடம்பெற்றுள்ளது. அந்த டெண்டர் மட்டும் குறிப்பிட்ட ஒப்பந்தம் வழங்கப்பட்டதையோ, நீதிமன்றம் பரிசீலித்த அதே ஒப்பந்த ஏற்பாடு இதுவென்பதையோ நிரூபிக்காது."},
  nextStepText:{en:"Check the written High Court order and whether the Forest Department implements the direction. Separately verify the outcome of the Mudumalai manpower tender; the available tender listing showed bids opened on 8 December but no award.",ta:"உயர் நீதிமன்றத்தின் எழுத்துப்பூர்வ உத்தரவையும் வனத்துறை அதைச் செயல்படுத்துகிறதா என்பதையும் சரிபார்க்க வேண்டும். முதுமலை மனிதவள டெண்டரின் முடிவையும் தனியாகச் சரிபார்க்க வேண்டும்; கிடைத்த டெண்டர் பதிவில் டிசம்பர் 8 அன்று ஏலங்கள் திறக்கப்பட்டதாக இருந்தது, ஒப்பந்தம் வழங்கப்பட்டதாக இல்லை."},
  updates:[
   {n:1,date:"2026-12-08",type:"document",
    text:{en:"A Mudumalai Tiger Reserve, Masinagudi Division manpower tender listing includes anti-poaching watchers among several roles. The tender record says bids opened on 8 December; it does not show that the contract had been awarded.",ta:"முதுமலை புலிகள் காப்பகத்தின் மசினகுடி பிரிவு மனிதவள டெண்டர் பட்டியலில் பல பணிகளுடன் வேட்டைத்தடுப்பு காவலர் பணியும் இடம்பெற்றுள்ளது. டிசம்பர் 8 அன்று ஏலங்கள் திறக்கப்பட்டதாக டெண்டர் பதிவு கூறுகிறது; ஒப்பந்தம் வழங்கப்பட்டதாக அது காட்டவில்லை."},
    sources:[S.antiWatcherTender]},
   {n:2,date:"2026-12-12",type:"court",person:"mhc",
    text:{en:"The Madras High Court criticises outsourcing anti-poaching watcher work and stresses the value of tribal workers' local forest knowledge and community links. The Times of India reports that the bench directed the Forest Department to restore the earlier arrangement and not outsource the work.",ta:"வேட்டைத்தடுப்பு காவலர் பணிகளை ஒப்பந்தமயமாக்குவதை சென்னை உயர் நீதிமன்றம் விமர்சித்து, பழங்குடி தொழிலாளர்களின் வனப்பகுதி குறித்த உள்ளூர் அறிவும் சமூகத் தொடர்புகளும் முக்கியம் என வலியுறுத்துகிறது. முந்தைய ஏற்பாட்டை மீட்டெடுத்து பணிகளை ஒப்பந்த அடிப்படையில் வழங்க வேண்டாம் என அமர்வு வனத்துறைக்கு உத்தரவிட்டதாக டைம்ஸ் ஆஃப் இந்தியா தெரிவிக்கிறது."},
    sources:[S.antiWatcherCourt]}
  ],
  questions:[
   {status:"open",q:{en:"What does the written High Court order say about outsourcing and reinstating the earlier arrangement?"}},
   {status:"open",q:{en:"What was the outcome of the Mudumalai manpower tender, and was any contract awarded?"}},
   {status:"open",q:{en:"What employment or regularisation arrangements will apply to the tribal anti-poaching watchers?"}}
  ],
  promises:[], documents:[], related:[]
 }
);


/* ---------- Story 97: Deputy Collector seniority ruling ---------- */
STORIES.push({
  id:"tn-deputy-collector-seniority-2009-batch",
  added:"2026-12-29",
  uid:"TN-2026-099",
  slug:"madras-high-court-deputy-collector-seniority-2009-batch",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"mhc",
  title:{
    en:"Tamil Nadu Deputy Collectors: High Court sets aside seniority order for 2009 batch",
    ta:"தமிழ்நாடு துணை ஆட்சியர்கள்: 2009 தொகுதி பணிமூப்பு உத்தரவை உயர் நீதிமன்றம் ரத்து செய்கிறது"
  },
  summary:{
    en:"The Madras High Court set aside government orders that placed 56 Deputy Collectors appointed against backlog vacancies above officers recruited against regular vacancies in the 2009 TNPSC selection. The court said seniority after a common selection process should be based on the marks obtained, not on the vacancy category. The ruling concerns service seniority and does not itself remove the officers from service.",
    ta:"2009 டிஎன்பிஎஸ்சி ஒரே தேர்வு மூலம் நியமிக்கப்பட்ட துணை ஆட்சியர்களில், பின்னடைவு காலியிடங்களுக்கு நியமிக்கப்பட்ட 56 பேரை வழக்கமான காலியிடங்களுக்கு நியமிக்கப்பட்டவர்களுக்கு மேலாகப் பணிமூப்பில் வைத்த அரசாணைகளை சென்னை உயர் நீதிமன்றம் ரத்து செய்தது. ஒரே தேர்வு நடைமுறைக்குப் பிறகு பணிமூப்பு, காலியிட வகையை அல்ல; தேர்வில் பெற்ற மதிப்பெண்களை அடிப்படையாகக் கொண்டிருக்க வேண்டும் என நீதிமன்றம் கூறியது. இந்தத் தீர்ப்பு பணிமூப்பு தொடர்பானது; அதிகாரிகளைப் பணியிலிருந்து நீக்குவது அல்ல."
  },
  notice:{
    en:"This is a reported High Court ruling. The full written judgment and any subsequent appeal or implementation order should be checked before treating the matter as finally resolved.",
    ta:"இது செய்தியில் தெரிவிக்கப்பட்ட உயர் நீதிமன்றத் தீர்ப்பு. வழக்கு முழுமையாக முடிவடைந்ததாகக் கருதுவதற்கு முன் எழுத்துப்பூர்வ தீர்ப்பையும் மேல்முறையீடு அல்லது அமலாக்க உத்தரவுகளையும் சரிபார்க்க வேண்டும்."
  },
  nextStepText:{
    en:"Obtain the written judgment, check whether the State files an appeal, and track the revised seniority list and its effect on promotions.",
    ta:"எழுத்துப்பூர்வ தீர்ப்பைப் பெற்று, அரசு மேல்முறையீடு செய்கிறதா என்பதையும் திருத்தப்பட்ட பணிமூப்பு பட்டியல் மற்றும் பதவி உயர்வுகளின் மீதான தாக்கத்தையும் கண்காணிக்க வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2026-12-29",
      type:"court",
      person:"mhc",
      text:{
        en:"The Madras High Court sets aside government orders dated 14 September 2018, 22 February 2016 and 12 July 2023 that gave higher seniority to 56 Deputy Collectors recruited against backlog vacancies in the 2009 batch. The court says officers selected through a common recruitment process should be ranked by selection marks. The petitioners had sought refixation of seniority.",
        ta:"2009 தொகுதியில் பின்னடைவு காலியிடங்களுக்கு நியமிக்கப்பட்ட 56 துணை ஆட்சியர்களுக்கு அதிக பணிமூப்பு வழங்கிய 2018 செப்டம்பர் 14, 2016 பிப்ரவரி 22 மற்றும் 2023 ஜூலை 12 தேதியிட்ட அரசாணைகளை சென்னை உயர் நீதிமன்றம் ரத்து செய்தது. ஒரே ஆட்சேர்ப்பு நடைமுறையில் தேர்ந்தெடுக்கப்பட்ட அதிகாரிகள் தேர்வு மதிப்பெண்களின் அடிப்படையில் வரிசைப்படுத்தப்பட வேண்டும் என நீதிமன்றம் கூறியது. மனுதாரர்கள் பணிமூப்பை மறுநிர்ணயம் செய்யக் கோரியிருந்தனர்."
      },
      sources:[
        {n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/29/state-gov-order-on-seniority-of-directly-recruited-dcs-set-aside-by-madras-high-court"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"Will the State appeal against the High Court ruling?"}},
    {status:"open",q:{en:"When will the revised seniority list be issued, and how will it affect promotions?"}},
    {status:"open",q:{en:"What does the full written judgment say about the 56 backlog-vacancy appointments?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---------- Story 100: Revenue officials' statewide protest ---------- */
STORIES.push({
  id:"tn-revenue-officials-promotions-pay-protest-2026",
  added:"2026-12-30",
  uid:"TN-2026-100",
  slug:"tamil-nadu-revenue-officials-mass-leave-promotion-panels-protest",
  scope:"tn",
  district:"statewide",
  status:"public_service",
  title:{
    en:"Tamil Nadu revenue officials protest over delayed promotion panels, vacancies and pay",
    ta:"பதவி உயர்வு பட்டியல் தாமதம், காலிப்பணியிடங்கள் மற்றும் ஊதியக் கோரிக்கைகள்: வருவாய்த் துறை அலுவலர்கள் போராட்டம்"
  },
  summary:{
    en:"Revenue department staff across Tamil Nadu reportedly took mass casual leave and staged sit-in protests on 29–30 December over a charter of service demands. The association says pending 2026–27 promotion panels, vacancies, pay and workload issues remain unresolved. Reports describe disruption to routine revenue-office services in several districts. The demands are the employees' position; their merits and any government commitments require official documentation and follow-up.",
    ta:"தமிழ்நாடு முழுவதும் வருவாய்த் துறை அலுவலர்கள் டிசம்பர் 29–30 தேதிகளில் தற்செயல் விடுப்பு எடுத்து, பல கோரிக்கைகளை வலியுறுத்தி காத்திருப்புப் போராட்டம் நடத்தியதாக செய்திகள் தெரிவிக்கின்றன. 2026–27 பதவி உயர்வு பட்டியல்கள், காலிப்பணியிடங்கள், ஊதியம் மற்றும் பணிச்சுமை தொடர்பான பிரச்சினைகள் தீர்க்கப்படவில்லை என சங்கம் கூறுகிறது. பல மாவட்டங்களில் வழக்கமான வருவாய் அலுவலக சேவைகள் பாதிக்கப்பட்டதாகவும் செய்திகள் தெரிவிக்கின்றன. இவை ஊழியர் சங்கத்தின் கோரிக்கைகள்; அவற்றின் நிலை மற்றும் அரசின் உறுதிமொழிகளை அதிகாரப்பூர்வ ஆவணங்கள் மூலம் தொடர்ந்து சரிபார்க்க வேண்டும்."
  },
  notice:{
    en:"The reported demands and service disruption are not a finding that the department has breached rules. Verify the association's full charter, the government's written response, promotion-panel publication and district-wise service impact before drawing conclusions.",
    ta:"கோரிக்கைகள் மற்றும் சேவை பாதிப்பு குறித்த செய்திகள் துறை விதிமுறைகளை மீறியதாக நிரூபிப்பதில்லை. சங்கத்தின் முழுக் கோரிக்கைப் பட்டியல், அரசின் எழுத்துப்பூர்வ பதில், பதவி உயர்வு பட்டியல் வெளியீடு மற்றும் மாவட்ட வாரியான சேவை பாதிப்பை உறுதிப்படுத்திய பிறகே முடிவுகளை எடுக்க வேண்டும்."
  },
  nextStepText:{
    en:"Check whether the 2026–27 District Revenue Officer and Deputy Collector promotion panels were published by the stated deadline; obtain the Revenue Department's written response; and assess whether affected public services were restored and pending citizen applications cleared.",
    ta:"குறிப்பிட்ட காலக்கெடுவுக்குள் 2026–27 மாவட்ட வருவாய் அலுவலர் மற்றும் துணை ஆட்சியர் பதவி உயர்வு பட்டியல்கள் வெளியிடப்பட்டனவா என்பதைச் சரிபார்க்க வேண்டும். வருவாய்த் துறையின் எழுத்துப்பூர்வ பதிலைப் பெற்று, பாதிக்கப்பட்ட பொதுச் சேவைகள் மீண்டும் இயல்பானதா மற்றும் நிலுவை மக்கள் விண்ணப்பங்கள் தீர்க்கப்பட்டனவா என்பதையும் கண்காணிக்க வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2026-12-30",
      type:"reported_protest",
      text:{
        en:"Reports published on 29–30 December said revenue officials in districts including Trichy, Ramanathapuram, Krishnagiri, Thoothukudi and Theni joined a two-day agitation. Statewide participation was reported at more than 16,000. The main demands include release of 2026–27 promotion panels, filling vacant posts, pay and allowance revisions, and workload relief. A Ramanathapuram report said the Revenue Secretary had invited association representatives for talks; no confirmed settlement or final panel publication was located in this review.",
        ta:"டிசம்பர் 29–30 தேதிகளில் திருச்சி, ராமநாதபுரம், கிருஷ்ணகிரி, தூத்துக்குடி மற்றும் தேனி உள்ளிட்ட மாவட்டங்களில் வருவாய்த் துறை அலுவலர்கள் இரண்டு நாள் போராட்டத்தில் பங்கேற்றதாக செய்திகள் தெரிவித்தன. மாநிலம் முழுவதும் 16,000-க்கும் மேற்பட்டோர் பங்கேற்றதாக கூறப்படுகிறது. 2026–27 பதவி உயர்வு பட்டியல்களை வெளியிடுதல், காலிப்பணியிடங்களை நிரப்புதல், ஊதியம் மற்றும் படிகளை திருத்துதல், பணிச்சுமையை குறைத்தல் ஆகியவை முக்கிய கோரிக்கைகள். ராமநாதபுரம் செய்தியில் வருவாய்த் துறை செயலர் சங்கப் பிரதிநிதிகளை பேச்சுவார்த்தைக்கு அழைத்ததாக கூறப்பட்டுள்ளது; உடன்பாடு அல்லது இறுதி பதவி உயர்வு பட்டியல் வெளியீடு இந்த ஆய்வில் உறுதிப்படுத்தப்படவில்லை."
      },
      sources:[
        {n:"The Hindu (archived by India News Live)",u:"https://allpress.in/article/75aec8e1ef5a.html"},
        {n:"The Hindu (archived by India News Live) — Krishnagiri",u:"https://www.allpress.in/article/d19d253779c3.html"},
        {n:"The Hindu (archived by India News Live) — Thoothukudi",u:"https://www.allpress.in/article/73e1624e0d1f.html"},
        {n:"Times of India — Trichy",u:"https://timesofindia.indiatimes.com/city/trichy/revenue-officers-protest-for-promotions-better-pay/articleshow/137148723.cms"},
        {n:"Dinakaran — Theni (Tamil)",u:"https://www.dinakaran.com/news/revenue-department-protest-demands/amp/"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"Were the 2026–27 District Revenue Officer and Deputy Collector promotion panels published by the deadline, and what is the official date and order number?",ta:"2026–27 மாவட்ட வருவாய் அலுவலர் மற்றும் துணை ஆட்சியர் பதவி உயர்வு பட்டியல்கள் காலக்கெடுவுக்குள் வெளியிடப்பட்டனவா? அதிகாரப்பூர்வ தேதி மற்றும் ஆணை எண் என்ன?"}},
    {status:"open",q:{en:"What written commitments or decisions followed the Revenue Secretary's reported invitation for talks?",ta:"வருவாய்த் துறை செயலர் பேச்சுவார்த்தைக்கு அழைத்ததாகக் கூறப்பட்டதைத் தொடர்ந்து என்ன எழுத்துப்பூர்வ உறுதிமொழிகள் அல்லது முடிவுகள் எடுக்கப்பட்டன?"}},
    {status:"open",q:{en:"Which revenue services and citizen applications were delayed during the protest, and have backlogs since been cleared?",ta:"போராட்டத்தின் போது எந்த வருவாய் சேவைகள் மற்றும் மக்கள் விண்ணப்பங்கள் தாமதமானது? அவற்றின் நிலுவைகள் பின்னர் தீர்க்கப்பட்டனவா?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---------- Story 98: Statewide drought declaration and relief ---------- */
STORIES.push({
  id:"tn-statewide-drought-relief-2026",
  added:"2026-12-29",
  uid:"TN-2026-098",
  slug:"tamil-nadu-all-38-districts-drought-hit-6000-crore-relief",
  scope:"tn",
  district:"statewide",
  status:"government",
  title:{
    en:"Tamil Nadu declares all 38 districts drought-affected; announces ₹6,000 crore relief and rural jobs package",
    ta:"தமிழ்நாட்டின் 38 மாவட்டங்களும் வறட்சியால் பாதிப்பு: ₹6,000 கோடி நிவாரணம் மற்றும் ஊரக வேலைத் திட்டம்"
  },
  summary:{
    en:"After adding 14 districts on 29 December, Tamil Nadu declared all 38 districts drought-affected following a deficient 2026 Northeast Monsoon. The government announced ₹3,000 crore for crop relief, drinking water and drought mitigation, and another ₹3,000 crore for rural wage employment under VB-G RAM G. The earlier ₹1,000 crore drought allocation for 24 districts plus a further ₹2,000 crore brings the crop-relief and water allocation to ₹3,000 crore. These are announced allocations; actual disbursement, eligibility and delivery require follow-up.",
    ta:"2026 வடகிழக்குப் பருவமழை பற்றாக்குறையைத் தொடர்ந்து, டிசம்பர் 29 அன்று மேலும் 14 மாவட்டங்களைச் சேர்த்து தமிழ்நாட்டின் 38 மாவட்டங்களும் வறட்சியால் பாதிக்கப்பட்டதாக அரசு அறிவித்தது. பயிர் நிவாரணம், குடிநீர் மற்றும் வறட்சி தடுப்பு நடவடிக்கைகளுக்கு ₹3,000 கோடியும், VB-G RAM G திட்டத்தின் கீழ் ஊரக கூலி வேலைவாய்ப்புக்கு மேலும் ₹3,000 கோடியும் ஒதுக்கப்படும் என அறிவிக்கப்பட்டது. முன்பு 24 மாவட்டங்களுக்கு ஒதுக்கிய ₹1,000 கோடியுடன் கூடுதலாக ₹2,000 கோடி சேர்ந்து பயிர் நிவாரணம் மற்றும் குடிநீர் நிதி ₹3,000 கோடியாகிறது. இவை அறிவிக்கப்பட்ட ஒதுக்கீடுகள்; உண்மையான செலவினம், தகுதி மற்றும் உதவி வழங்கல் தொடர்ந்து கண்காணிக்கப்பட வேண்டும்."
  },
  notice:{
    en:"The package is an announced allocation, not proof that the full amount has been spent or reached eligible households. District-level crop-loss assessments, eligibility rules and departmental release orders remain important.",
    ta:"இந்த நிதி ஒதுக்கீடு அறிவிக்கப்பட்டது என்பத alone முழுத் தொகையும் செலவிடப்பட்டதையோ தகுதியான குடும்பங்களுக்கு சென்றடைந்ததையோ நிரூபிக்காது. மாவட்ட அளவிலான பயிர்ச் சேத மதிப்பீடுகள், தகுதி விதிகள் மற்றும் துறைசார் நிதி விடுவிப்பு உத்தரவுகள் முக்கியமாக கண்காணிக்கப்பட வேண்டும்."
  },
  nextStepText:{
    en:"Check the 10-day deadline for departmental funding proposals, publish district-wise crop-loss and beneficiary data, track actual fund releases and payments, and verify whether drinking-water and rural-employment works start on schedule.",
    ta:"துறைசார் நிதி முன்மொழிவுகளுக்கான 10 நாள் காலக்கெடு, மாவட்ட வாரியான பயிர்ச் சேதம் மற்றும் பயனாளி விவரங்கள், உண்மையான நிதி விடுவிப்பு மற்றும் நிவாரணத் தொகை வழங்கல் ஆகியவற்றைச் சரிபார்க்க வேண்டும். குடிநீர் மற்றும் ஊரக வேலைத் திட்டங்கள் காலத்துக்கு தொடங்குகிறதா என்பதையும் கண்காணிக்க வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2026-12-29",
      type:"government_action",
      text:{
        en:"The government added 14 districts—Chennai, Coimbatore, Dindigul, Ramanathapuram, Sivaganga, Tenkasi, the Nilgiris, Theni, Tiruchirappalli, Tirunelveli, Tirupathur, Thoothukudi, Vellore and Virudhunagar—to the 24 districts already declared drought-affected, covering all 38 districts. The announced ₹6,000 crore package comprises ₹3,000 crore for crop relief, drinking water, fodder, water-body restoration and eligible loan conversion, and ₹3,000 crore for rural wage employment. Departments were asked to submit financial proposals within 10 days.",
        ta:"முன்பு வறட்சியால் பாதிக்கப்பட்டதாக அறிவிக்கப்பட்ட 24 மாவட்டங்களுடன் சென்னை, கோயம்புத்தூர், திண்டுக்கல், ராமநாதபுரம், சிவகங்கை, தென்காசி, நீலகிரி, தேனி, திருச்சிராப்பள்ளி, திருநெல்வேலி, திருப்பத்தூர், தூத்துக்குடி, வேலூர் மற்றும் விருதுநகர் ஆகிய 14 மாவட்டங்களை அரசு சேர்த்து 38 மாவட்டங்களையும் அறிவித்தது. அறிவிக்கப்பட்ட ₹6,000 கோடி தொகுப்பில் பயிர் நிவாரணம், குடிநீர், கால்நடைத் தீவனம், நீர்நிலை சீரமைப்பு மற்றும் தகுதியான கடன் மாற்றங்களுக்கு ₹3,000 கோடியும், ஊரக கூலி வேலைவாய்ப்புக்கு ₹3,000 கோடியும் அடங்கும். துறைகள் 10 நாட்களுக்குள் நிதி முன்மொழிவுகளை சமர்ப்பிக்க அறிவுறுத்தப்பட்டன."
      },
      sources:[
        {n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/29/tamil-nadu-declares-all-38-districts-drought-hit-announces-rs-6000-crore-relief"},
        {n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tn-declares-all-38-districts-drought-hit-allocates-rs-6000-crore"},
        {n:"DD News",u:"https://ddnews.gov.in/en/tamil-nadu-cm-vijay-orders-rs-6000-crore-drought-package-as-14-more-districts-declared-drought-affected/"}
      ]
    },
    {
      n:2,
      date:"2026-12-30",
      type:"official_drought_severity_assessment",
      text:{
        en:"A State government drought certificate dated 28 December, reported on 30 December, classifies 30 districts as severely drought-affected and eight—including Chennai—as moderately affected. The certificate records 310.4 mm Northeast Monsoon rainfall by 27 December against a normal 437.8 mm (29% deficit), and authorises District Collectors to undertake relief and mitigation. The declaration is in force for six months from the respective order dates unless revoked earlier. This severity classification is separate from the announced ₹6,000 crore package; disbursement and district-wise implementation remain to be documented.",
        ta:"டிசம்பர் 28 தேதியிட்ட அரசின் வறட்சி சான்றிதழ் டிசம்பர் 30 அன்று வெளியான செய்தியில், 30 மாவட்டங்கள் கடும் வறட்சியாலும் சென்னை உட்பட 8 மாவட்டங்கள் மிதமான வறட்சியாலும் பாதிக்கப்பட்டதாக வகைப்படுத்துகிறது. டிசம்பர் 27 வரை வடகிழக்குப் பருவமழை 310.4 மி.மீ. பதிவாகியுள்ளது; இயல்பான 437.8 மி.மீ.யுடன் ஒப்பிடுகையில் 29% பற்றாக்குறை. நிவாரணம் மற்றும் தணிப்பு நடவடிக்கைகளை மேற்கொள்ள மாவட்ட ஆட்சியர்களுக்கு அதிகாரம் வழங்கப்பட்டுள்ளது. முன்கூட்டியே ரத்து செய்யாவிட்டால், சம்பந்தப்பட்ட அரசாணை தேதியிலிருந்து ஆறு மாதங்களுக்கு அறிவிப்பு அமலில் இருக்கும். இந்த வறட்சி தீவிர வகைப்பாடு ₹6,000 கோடி நிதி அறிவிப்பிலிருந்து வேறானது; நிதி விடுவிப்பு மற்றும் மாவட்ட வாரியான செயலாக்கம் இன்னும் ஆவணப்படுத்தப்பட வேண்டும்."
      },
      sources:[
        {n:"The New Indian Express — government drought certificate and district severity",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/30/tamil-nadu-declares-30-districts-severely-drought-hit-eight-moderately-affected"},
        {n:"Daily Thanthi — State Disaster Management Authority report (Tamil)",u:"https://www.dailythanthi.com/news/tamilnadu/severe-drought-in-30-districts-moderate-impact-in-8-districts-including-chennai-tamil-nadu-government-releases-report"},
        {n:"Tamil Nadu Government Gazette — drought assessment and relief framework",u:"https://www.stationeryprinting.tn.gov.in/extraordinary/2026/538_Ex_II_1_2026.pdf"}
      ]
    },
    {
      n:3,
      date:"2026-12-31",
      type:"banking_relief_recommendation",
      text:{
        en:"Following the statewide drought declaration, a special State Level Bankers' Committee meeting on 30 December recommended a banking relief framework. Reports published on 31 December say eligible short-term agricultural and term loans may be considered for a 12-month moratorium, with total repayment periods of 60 months in severely affected districts and 36 months in moderately affected districts. The proposal also includes loan restructuring and fresh or additional credit for cultivation inputs and related agriculture-dependent activities. This is a recommended framework subject to borrower eligibility, bank assessment and RBI/bank rules—not confirmation that every farmer has received a moratorium or new credit.",
        ta:"மாநிலம் முழுவதும் வறட்சி அறிவிக்கப்பட்டதைத் தொடர்ந்து, டிசம்பர் 30 அன்று நடைபெற்ற மாநில அளவிலான வங்கியாளர் குழு சிறப்பு கூட்டத்தில் வங்கிக் கடன் நிவாரணக் கட்டமைப்பு பரிந்துரைக்கப்பட்டது. டிசம்பர் 31 செய்திகளின்படி, தகுதியுள்ள குறுகியகால விவசாய மற்றும் காலவரையறைக் கடன்களுக்கு 12 மாத தவணை ஒத்திவைப்பு பரிசீலிக்கப்படலாம்; கடும் வறட்சி மாவட்டங்களில் மொத்த திருப்பிச் செலுத்தும் காலம் 60 மாதங்களாகவும், மிதமான வறட்சி மாவட்டங்களில் 36 மாதங்களாகவும் இருக்கலாம். கடன் மறுசீரமைப்பு மற்றும் சாகுபடி உள்ளீடுகளுக்கான புதிய அல்லது கூடுதல் கடனும் பரிந்துரையில் அடங்கும். இது கடன் பெறுநரின் தகுதி, வங்கியின் மதிப்பீடு மற்றும் RBI/வங்கி விதிகளுக்கு உட்பட்ட பரிந்துரைக் கட்டமைப்பு மட்டுமே; அனைத்து விவசாயிகளுக்கும் ஒத்திவைப்பு அல்லது புதிய கடன் வழங்கப்பட்டதாக இதனால் உறுதியாகாது."
      },
      sources:[
        {n:"The New Indian Express — 12-month farm loan moratorium framework (31 Dec)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/31/drought-relief-12-month-moratorium-on-farm-loans-across-tamil-nadu"},
        {n:"DT Next — drought-hit farmers' loan reprieve and repayment terms (31 Dec)",u:"https://www.dtnext.in/news/tamilnadu/tamil-nadu-drought-hit-farmers-to-get-loan-reprieve-repayment-extended-up-to-five-years"}
      ]
    },
    {
      n:4,
      date:"2027-01-01",
      type:"central_assistance_request",
      text:{
        en:"Chief Minister C. Joseph Vijay wrote to Prime Minister Narendra Modi seeking more than ₹8,000 crore in additional central assistance for the drought affecting all 38 districts. The reported requests include advance release of funds, an inter-ministerial assessment team, and an additional 50 days of rural employment under the VB-G RAM G scheme (raising the requested annual provision from 125 to 175 days). The Chief Minister's letter also reportedly sought release of ₹1,228.50 crore in pending central contributions to the State Disaster Response Fund. These are requests by the State; they do not establish that the Centre has approved or released the funds.",
        ta:"38 மாவட்டங்களையும் பாதித்துள்ள வறட்சியை எதிர்கொள்ள ₹8,000 கோடிக்கும் அதிகமான கூடுதல் மத்திய நிதியுதவி கோரி முதலமைச்சர் சி. ஜோசப் விஜய் பிரதமர் நரேந்திர மோடிக்கு கடிதம் எழுதியதாக ஜனவரி 1 செய்தி தெரிவிக்கிறது. முன்கூட்டியே நிதி விடுவித்தல், மத்திய அமைச்சகங்களுக்கு இடையிலான மதிப்பீட்டுக் குழுவை அனுப்புதல், VB-G RAM G திட்டத்தின் கீழ் ஆண்டுக்கு கூடுதலாக 50 நாள் ஊரக வேலை வழங்குதல் (125 நாட்களை 175 நாட்களாக உயர்த்துதல்) ஆகிய கோரிக்கைகள் இதில் அடங்கும். மாநில பேரிடர் நிவாரண நிதிக்கான நிலுவையில் உள்ள ₹1,228.50 கோடி மத்திய பங்களிப்பையும் விடுவிக்குமாறு கடிதத்தில் கேட்டுள்ளதாக தெரிவிக்கப்பட்டுள்ளது. இவை மாநில அரசின் கோரிக்கைகள் மட்டுமே; மத்திய அரசு நிதியை ஒப்புதல் அளித்ததையோ விடுவித்ததையோ இவை நிரூபிக்கவில்லை."
      },
      sources:[
        {n:"Times of India — CM seeks over ₹8,000 crore in drought assistance (1 Jan 2027)",u:"https://timesofindia.indiatimes.com/india/tamil-nadu-drought-cm-vijay-writes-to-pm-modi-seeks-rs-8000-crore-in-aid/articleshow/137216293.cms"},
        {n:"The Indian Express Tamil — drought assistance letter and requests (1 Jan 2027)",u:"https://tamil.indianexpress.com/tamilnadu/tamil-news-today-live-tamilnadu-all-party-meeting-weather-and-political-update-12974401"}
      ]
    },
    {
      n:5,
      date:"2027-01-01",
      type:"crop_damage_assessment_dispute",
      text:{
        en:"The Tamil Nadu Vivasayigal Sangam submitted a representation dated 31 December questioning the continued requirement for digital crop-damage surveys in drought-hit areas. The association said Revenue Minister K. Sengottaiyan had earlier assured farmers that damage would be assessed using traditional Adangal cultivation records, and asked the government to withdraw the digital-survey requirement. The ministerial assurance is described by the association; no written government order confirming a change in assessment method was identified in the report. The association also disputed the adequacy of the announced crop-relief allocation. Its estimate that more than 70% of crops were damaged is an association claim, not an independently verified statewide assessment.",
        ta:"வறட்சி பாதித்த பகுதிகளில் பயிர்ச் சேதத்தை மதிப்பிட டிஜிட்டல் கணக்கெடுப்பு கட்டாயமாக்கப்பட்டிருப்பதை கேள்வி எழுப்பி, தமிழ்நாடு விவசாயிகள் சங்கம் டிசம்பர் 31 தேதியிட்ட மனுவை அரசுக்கு அளித்ததாக ஜனவரி 1 செய்தி தெரிவிக்கிறது. பாரம்பரிய அடங்கல் சாகுபடி பதிவுகளின் அடிப்படையில் சேதம் மதிப்பிடப்படும் என வருவாய்த் துறை அமைச்சர் கே. செங்கோட்டையன் முன்பு உறுதியளித்ததாக சங்கம் கூறி, டிஜிட்டல் கணக்கெடுப்பு நிபந்தனையைத் திரும்பப் பெறக் கோரியுள்ளது. அமைச்சரின் உறுதி சங்கத்தின் விளக்கமாகவே செய்தியில் குறிப்பிடப்பட்டுள்ளது; மதிப்பீட்டு முறையை மாற்றும் எழுத்துப்பூர்வ அரசு உத்தரவு அந்தச் செய்தியில் உறுதிப்படுத்தப்படவில்லை. அறிவிக்கப்பட்ட பயிர் நிவாரண நிதி போதுமானதா என்றும் சங்கம் கேள்வி எழுப்பியுள்ளது. 70 சதவீதத்திற்கும் மேற்பட்ட பயிர்கள் சேதமடைந்ததாக அது கூறியுள்ள மதிப்பீடு சங்கத்தின் கூற்று மட்டுமே; சுயாதீனமாக உறுதிப்படுத்தப்பட்ட மாநில அளவிலான கணக்கல்ல."
      },
      sources:[
        {n:"DT Next — farmers question continued digital crop survey requirement (1 Jan 2027)",u:"https://www.dtnext.in/news/tamilnadu/tamil-nadu-farmers-question-u-turn-on-digital-crop-survey-despite-ministers-assurance"}
      ]
    },
    {
      n:6,
      date:"2027-01-01",
      type:"portfolio_reassignment_during_drought",
      text:{
        en:"On 1 January, reporting said Chief Minister C. Joseph Vijay transferred the Municipal Administration, Urban and Water Supply portfolio to Minister Aadhav Arjuna. The reassignment came after the government declared all 38 districts drought-affected and announced a ₹6,000 crore package. The Indian Express reported that Chennai's 200 wards had been receiving water for about 90 minutes to two hours on alternate days since 10 December, citing the continuing supply constraint. Opposition leaders criticised the portfolio change as an attempt to shift responsibility; those are political allegations. Government sources described it as an administrative measure intended to strengthen oversight. The transfer itself does not establish whether water supply has improved or who is accountable for specific district-level outcomes.",
        ta:"ஜனவரி 1ஆம் தேதி வெளியான செய்திகளின்படி, நகராட்சி நிர்வாகம், நகர்ப்புற மற்றும் குடிநீர் வழங்கல் துறையை முதலமைச்சர் சி. ஜோசப் விஜய் அமைச்சர் ஆதவ் அர்ஜுனாவிடம் ஒப்படைத்தார். 38 மாவட்டங்களும் வறட்சியால் பாதிக்கப்பட்டதாக அறிவித்து ₹6,000 கோடி தொகுப்பு அறிவிக்கப்பட்டதையடுத்து இந்தப் பொறுப்பு மாற்றம் நடந்தது. டிசம்பர் 10 முதல் சென்னையின் 200 வார்டுகளுக்கு மாறிமாறி, நாளொன்றுக்கு சுமார் 90 நிமிடம் முதல் இரண்டு மணி நேரம் வரை குடிநீர் வழங்கப்பட்டதாக இந்தியன் எக்ஸ்பிரஸ் செய்தி தெரிவித்தது. பொறுப்பைத் தட்டிக்கழிக்கும் முயற்சி என எதிர்க்கட்சித் தலைவர்கள் இந்த மாற்றத்தை விமர்சித்தனர்; அவை அரசியல் குற்றச்சாட்டுகள். கண்காணிப்பை வலுப்படுத்தும் நிர்வாக நடவடிக்கை என அரசு வட்டாரங்கள் விளக்கின. இந்தப் பொறுப்பு மாற்றம் மட்டும் குடிநீர் விநியோகம் மேம்பட்டதையோ மாவட்ட அளவிலான முடிவுகளுக்கான பொறுப்பைத் தெளிவுபடுத்தியதையோ நிரூபிக்காது."
      },
      sources:[
        {n:"The Indian Express — portfolio transfer amid drought and Chennai water constraints (1 Jan 2027)",u:"https://indianexpress.com/article/india/tamil-nadu-cm-vijay-water-supply-portfolio-stalin-11029255/"},
        {n:"The Indian Express Tamil — துறையின் பொறுப்பு மாற்றம் மற்றும் குடிநீர் நெருக்கடி (1 Jan 2027)",u:"https://tamil.indianexpress.com/tamilnadu/tamil-nadu-faces-drought-vijay-gives-up-water-supply-portfolio-earning-rebuke-from-stalin-12975670"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"When will the ₹3,000 crore crop-relief and drinking-water allocation be released, and how much has actually been spent? What is the district-wise breakdown?",ta:"₹3,000 கோடி பயிர் நிவாரணம் மற்றும் குடிநீர் நிதி எப்போது விடுவிக்கப்படும்? உண்மையில் எவ்வளவு செலவிடப்பட்டுள்ளது? மாவட்ட வாரியான விவரம் என்ன?"}},
    {status:"open",q:{en:"What crop-loss assessment and compensation eligibility criteria will be used, and when will farmers receive assistance?",ta:"பயிர்ச் சேத மதிப்பீடு மற்றும் இழப்பீட்டுத் தகுதி விதிகள் என்ன? விவசாயிகளுக்கு நிவாரணம் எப்போது வழங்கப்படும்?"}},
    {status:"open",q:{en:"Will the ₹3,000 crore rural employment allocation translate into timely work and wage payments, and what are the district-wise targets?",ta:"ஊரக வேலைவாய்ப்புக்கான ₹3,000 கோடி ஒதுக்கீடு காலத்துக்கு வேலை மற்றும் கூலி வழங்கலாக மாறுமா? மாவட்ட வாரியான இலக்குகள் என்ன?"}},
    {status:"open",q:{en:"What is the current drinking-water supply outlook for Chennai and drought-affected rural areas, and what contingency measures are planned?",ta:"சென்னை மற்றும் வறட்சி பாதித்த கிராமங்களில் குடிநீர் வழங்கலின் தற்போதைய நிலை என்ன? மாற்று ஏற்பாடுகள் என்ன?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---------- Story 101: Madurai Bench seeks report on farmer suicides and drought relief ---------- */
STORIES.push({
  id:"tn-farmer-suicides-drought-relief-hc-status-report-2026",
  added:"2026-12-30",
  uid:"TN-2026-101",
  slug:"madurai-bench-seeks-tn-report-farmer-suicides-drought-relief",
  scope:"tn",
  district:"statewide",
  status:"in_court",
  title:{
    en:"Madurai Bench seeks Tamil Nadu status report on farmer suicides and drought relief",
    ta:"விவசாயிகள் தற்கொலை மற்றும் வறட்சி நிவாரணம்: தமிழக அரசிடம் நிலை அறிக்கை கோரும் மதுரை அமர்வு"
  },
  summary:{
    en:"On 30 December 2026, the Madurai Bench of the Madras High Court directed the Tamil Nadu government to file a status report on steps taken to prevent farmer suicides and provide timely relief to affected farmers and bereaved families. The public-interest petition, filed by Pudukkottai advocate Arun Kumar, cites drought, irrigation shortages, crop damage, rising input costs and farm debt, and seeks timely crop-loss assessment, compensation, insurance settlement and preventive measures. The court reportedly adjourned the matter to 6 January 2027. Claims in the petition—including the reported number of farmer deaths and alleged gaps in relief—are submissions, not judicial findings.",
    ta:"2026 டிசம்பர் 30 அன்று, விவசாயிகள் தற்கொலையைத் தடுக்கவும் பாதிக்கப்பட்ட விவசாயிகள் மற்றும் உயிரிழந்தவர்களின் குடும்பங்களுக்கு உரிய நேரத்தில் நிவாரணம் வழங்கவும் அரசு எடுத்த நடவடிக்கைகள் குறித்து நிலை அறிக்கை தாக்கல் செய்ய தமிழ்நாடு அரசுக்கு சென்னை உயர் நீதிமன்ற மதுரை அமர்வு உத்தரவிட்டதாக செய்திகள் தெரிவிக்கின்றன. புதுக்கோட்டை வழக்கறிஞர் அருண்குமார் தாக்கல் செய்த பொதுநல மனு, வறட்சி, பாசன நீர் பற்றாக்குறை, பயிர்ச் சேதம், இடுபொருள் செலவு உயர்வு மற்றும் விவசாயக் கடன் ஆகியவற்றைக் குறிப்பிட்டு, காலத்துக்கு பயிர்ச் சேத மதிப்பீடு, இழப்பீடு, காப்பீட்டு தொகை வழங்கல் மற்றும் தடுப்பு நடவடிக்கைகளை கோருகிறது. வழக்கு 2027 ஜனவரி 6ஆம் தேதிக்கு ஒத்திவைக்கப்பட்டதாக செய்திகள் தெரிவிக்கின்றன. மனுவில் கூறப்பட்டுள்ள விவசாயிகள் உயிரிழப்பு எண்ணிக்கை மற்றும் நிவாரண குறைபாடுகள் நீதிமன்றத்தின் கண்டறிதல்கள் அல்ல; அவை மனுதாரரின் வாதங்கள்."
  },
  notice:{
    en:"The Court's direction to file a status report is procedural and does not establish government liability or validate every allegation in the petition. Track the filed report, the next hearing and any specific relief ordered.",
    ta:"நிலை அறிக்கை தாக்கல் செய்ய நீதிமன்றம் பிறப்பித்த உத்தரவு நடைமுறை சார்ந்தது; அது அரசின் பொறுப்பை நிரூபிப்பதோ மனுவிலுள்ள அனைத்து குற்றச்சாட்டுகளையும் உறுதிப்படுத்துவதோ அல்ல. தாக்கல் செய்யப்படும் அறிக்கை, அடுத்த விசாரணை மற்றும் குறிப்பிட்ட நிவாரண உத்தரவுகளை கண்காணிக்க வேண்டும்."
  },
  nextStepText:{
    en:"Obtain the petition and court order; verify the government's status report and any district-wise prevention, crop-loss assessment, compensation and insurance-settlement data; check the 6 January 2027 hearing for directions or deadlines.",
    ta:"மனு மற்றும் நீதிமன்ற உத்தரவைப் பெற வேண்டும். அரசின் நிலை அறிக்கை, மாவட்ட வாரியான தடுப்பு நடவடிக்கைகள், பயிர்ச் சேத மதிப்பீடு, இழப்பீடு மற்றும் காப்பீட்டு தொகை வழங்கல் விவரங்களைச் சரிபார்க்க வேண்டும். 2027 ஜனவரி 6 விசாரணையில் புதிய உத்தரவுகள் அல்லது காலக்கெடுகள் உள்ளனவா என கண்காணிக்க வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2026-12-30",
      type:"court_direction",
      text:{
        en:"Reports published on 30 December said Justices Velmurugan and Murugesan of the Madurai Bench asked the State to file a status report on its actions to prevent farmer suicides and provide relief. The petition seeks prompt crop-loss assessment and compensation, settlement of eligible PMFBY claims, loan-related support and assistance to bereaved families. The hearing was reportedly posted to 6 January 2027. No final finding on the petition's allegations was reported.",
        ta:"டிசம்பர் 30 அன்று வெளியான செய்திகளின்படி, நீதிபதிகள் வேல்முருகன் மற்றும் முருகேசன் அடங்கிய மதுரை அமர்வு, விவசாயிகள் தற்கொலையைத் தடுப்பதற்கும் நிவாரணம் வழங்குவதற்கும் அரசு எடுத்த நடவடிக்கைகள் குறித்து நிலை அறிக்கை தாக்கல் செய்ய உத்தரவிட்டது. மனு விரைவான பயிர்ச் சேத மதிப்பீடு மற்றும் இழப்பீடு, தகுதியான PMFBY காப்பீட்டு கோரிக்கைகள் தீர்வு, கடன் தொடர்பான உதவி மற்றும் உயிரிழந்த விவசாயிகளின் குடும்பங்களுக்கு ஆதரவு கோருகிறது. விசாரணை 2027 ஜனவரி 6ஆம் தேதிக்கு ஒத்திவைக்கப்பட்டதாக தெரிவிக்கப்பட்டது. மனுவிலுள்ள குற்றச்சாட்டுகள் குறித்து இறுதி நீதிமன்றக் கண்டறிதல் எதுவும் வெளியாகவில்லை."
      },
      sources:[
        {n:"ABP Nadu — Madurai Bench orders status report (Tamil)",u:"https://tamil.abplive.com/agriculture/tamil-nadu-farmers-suicide-compensation-high-court-madurai-bench-tnn-283036"},
        {n:"Maalai Malar — court direction and petition details (Tamil)",u:"https://www.maalaimalar.com/news/tamilnadu/madurai-high-court-orders-government-to-file-a-status-report-on-farmer-suicides-in-tamil-nadu"},
        {n:"OneIndia Tamil — hearing and Jan 6 listing (Tamil)",u:"https://tamil.oneindia.com/news/madurai/madurai-high-court-questions-tamil-nadu-govt-on-measures-to-prevent-farmer-suicides-amid-drought-857389"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"What did the State's status report disclose about suicide-prevention measures, crop-loss assessments, compensation and insurance claims?",ta:"தற்கொலை தடுப்பு நடவடிக்கைகள், பயிர்ச் சேத மதிப்பீடு, இழப்பீடு மற்றும் காப்பீட்டு கோரிக்கைகள் குறித்து அரசின் நிலை அறிக்கை என்ன தெரிவிக்கிறது?"}},
    {status:"open",q:{en:"Will the Court set deadlines or require district-wise data and a mechanism to identify distressed farmers and support bereaved families?",ta:"மாவட்ட வாரியான தரவுகள், நெருக்கடியில் உள்ள விவசாயிகளை அடையாளம் காணும் முறை மற்றும் உயிரிழந்த குடும்பங்களுக்கு உதவி வழங்க காலக்கெடுவை நீதிமன்றம் நிர்ணயிக்குமா?"}},
    {status:"open",q:{en:"What directions, if any, were issued at the 6 January 2027 hearing, and were they complied with?",ta:"2027 ஜனவரி 6 விசாரணையில் ஏதேனும் உத்தரவுகள் பிறப்பிக்கப்பட்டனவா? அவை பின்பற்றப்பட்டனவா?"}}
  ],
  promises:[],
  documents:[],
  related:["tn-statewide-drought-relief-2026"]
});


/* ---------- Story 102: Madurai Central Prison unrest and medical-care oversight ---------- */
STORIES.push({
  id:"tn-madurai-central-prison-unrest-medical-care-2027",
  added:"2027-01-01",
  uid:"TN-2027-001",
  slug:"madurai-central-prison-unrest-medical-care-security-oversight",
  scope:"tn",
  district:"Madurai",
  status:"public_service",
  title:{
    en:"Madurai Central Prison unrest: medical-care complaints, guard firing and oversight questions",
    ta:"மதுரை மத்திய சிறை கலவரம்: மருத்துவப் பராமரிப்பு குறைகள், காவலர் துப்பாக்கிச் சூடு மற்றும் கண்காணிப்பு கேள்விகள்"
  },
  summary:{
    en:"Unrest at Madurai Central Prison on 30–31 December 2026 led to injuries among prison staff and two inmates. The Director General of Prisons said inmates' principal grievances concerned medical care and that a guard fired twice after two inmates allegedly advanced towards him and attempted an attack. He said the department would review inmate complaints and the vigilance wing. These are the department's account and reported allegations; an independent, documented inquiry, medical-care records and CCTV review are needed to establish what happened and whether procedures were followed.",
    ta:"2026 டிசம்பர் 30–31 தேதிகளில் மதுரை மத்திய சிறையில் ஏற்பட்ட அமைதியின்மையில் சிறைப் பணியாளர்களும் இரண்டு கைதிகளும் காயமடைந்ததாக செய்திகள் தெரிவிக்கின்றன. கைதிகளின் முக்கியக் குறைகள் மருத்துவப் பராமரிப்பு தொடர்பானவை என்றும், இரண்டு கைதிகள் தன்னை நோக்கி வந்து தாக்க முயன்றதாகக் கூறப்பட்டதைத் தொடர்ந்து காவலர் இருமுறை சுட்டதாகவும் சிறைத்துறை தலைமை இயக்குநர் தெரிவித்தார். கைதிகளின் புகார்கள் மற்றும் கண்காணிப்புப் பிரிவின் செயல்பாடு ஆய்வு செய்யப்படும் என்றும் அவர் கூறினார். இவை துறையின் விளக்கமும் செய்திகளில் தெரிவிக்கப்பட்ட குற்றச்சாட்டுகளும் மட்டுமே; உண்மை நிலை மற்றும் நடைமுறைகள் பின்பற்றப்பட்டனவா என்பதை அறிய சுயாதீனமான ஆவணப்படுத்தப்பட்ட விசாரணை, மருத்துவப் பதிவுகள் மற்றும் CCTV ஆய்வு தேவை."
  },
  notice:{
    en:"Do not treat the prison department's account, police complaints or inmates' allegations as independently established findings. The key public-interest issues are access to medical care, safe handling of grievances, use-of-force procedures, staff safety, CCTV preservation and independent oversight.",
    ta:"சிறைத்துறையின் விளக்கம், காவல் புகார்கள் அல்லது கைதிகளின் குற்றச்சாட்டுகளை சுயாதீனமாக உறுதிப்படுத்தப்பட்ட முடிவுகளாகக் கருதக்கூடாது. மருத்துவப் பராமரிப்புக்கான அணுகல், புகார்களைப் பாதுகாப்பாக கையாளுதல், பலவந்தப் பயன்பாட்டு நடைமுறைகள், பணியாளர் பாதுகாப்பு, CCTV பதிவுகளைப் பாதுகாத்தல் மற்றும் சுயாதீன கண்காணிப்பு ஆகியவை முக்கிய பொதுநலக் கேள்விகள்."
  },
  nextStepText:{
    en:"Seek the written inquiry order and findings; preserve and review CCTV footage and duty logs; obtain anonymised medical-treatment and grievance records; establish the exact sequence and authorisation for firing; and check whether the promised review of the prison vigilance wing and medical arrangements is completed.",
    ta:"எழுத்துப்பூர்வ விசாரணை உத்தரவு மற்றும் முடிவுகளைப் பெற வேண்டும்; CCTV காட்சிகள் மற்றும் பணிப் பதிவுகளைப் பாதுகாத்து ஆய்வு செய்ய வேண்டும்; பெயரறிய முடியாத வகையில் மருத்துவச் சிகிச்சை மற்றும் புகார் பதிவுகளைப் பெற வேண்டும்; துப்பாக்கிச் சூட்டின் துல்லியமான நிகழ்வுவரிசை மற்றும் அனுமதி நடைமுறையை உறுதிப்படுத்த வேண்டும்; சிறை கண்காணிப்புப் பிரிவு மற்றும் மருத்துவ ஏற்பாடுகள் குறித்த ஆய்வு நிறைவேற்றப்பட்டதா எனச் சரிபார்க்க வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2026-12-31",
      type:"prison_incident",
      text:{
        en:"Reports said unrest at the prison on 30 December injured prison personnel and involved damage inside the facility. A second disturbance was reported on 31 December; two inmates were injured by gunfire and taken to Government Rajaji Hospital. The Director General of Prisons said the guard fired twice in self-defence after the inmates allegedly moved towards him, and said the main inmate grievances concerned medical treatment. The department said it would review the complaints and vigilance arrangements. The sequence, use-of-force compliance and underlying medical complaints require independent verification.",
        ta:"டிசம்பர் 30 அன்று சிறையில் ஏற்பட்ட அமைதியின்மையில் சிறைப் பணியாளர்கள் காயமடைந்ததாகவும், வளாகத்திற்குள் சேதம் ஏற்பட்டதாகவும் செய்திகள் தெரிவித்தன. டிசம்பர் 31 அன்று மீண்டும் அமைதியின்மை ஏற்பட்டதாகவும், துப்பாக்கிச் சூட்டில் இரண்டு கைதிகள் காயமடைந்து அரசு ராஜாஜி மருத்துவமனைக்கு அழைத்துச் செல்லப்பட்டதாகவும் தெரிவிக்கப்பட்டது. கைதிகள் தன்னை நோக்கி வந்ததாகக் கூறப்பட்டதைத் தொடர்ந்து காவலர் தற்காப்புக்காக இருமுறை சுட்டதாகவும், கைதிகளின் முக்கியக் குறைகள் மருத்துவச் சிகிச்சை தொடர்பானவை என்றும் சிறைத்துறை தலைமை இயக்குநர் கூறினார். புகார்கள் மற்றும் கண்காணிப்பு ஏற்பாடுகள் ஆய்வு செய்யப்படும் எனத் துறை தெரிவித்தது. நிகழ்வுகளின் வரிசை, பலவந்தப் பயன்பாட்டு விதிகள் பின்பற்றப்பட்டனவா, மருத்துவக் குறைகளின் அடிப்படை ஆகியவை சுயாதீனமாகச் சரிபார்க்கப்பட வேண்டும்."
      },
      sources:[
        {n:"ThePrint / PTI — DGP account and medical grievances (31 Dec 2026)",u:"https://theprint.in/india/two-inmates-hurt-in-firing-by-prison-guard-as-unrest-rocks-madurai-central-jail-for-second-day/3141351/"},
        {n:"The New Indian Express — second-day unrest and DGP statement (31 Dec 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/31/two-inmates-shot-as-fresh-violence-leaves-24-injured-in-madurai-central-prison"},
        {n:"DT Next — DGP says medical demands behind unrest (31 Dec 2026)",u:"https://www.dtnext.in/amp/story/news/tamilnadu/medical-demands-behind-madurai-prison-violence-guard-fired-twice-in-self-defence-says-dgp"},
        {n:"The Indian Express — two days of unrest and transfers (1 Jan 2027)",u:"https://indianexpress.com/article/india/tamil-nadu-madurai-central-jail-violence-11028815/"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"Has an independent inquiry been ordered, who will conduct it, and when will its findings be made public?",ta:"சுயாதீன விசாரணைக்கு உத்தரவிடப்பட்டுள்ளதா? அதை யார் நடத்துவார்கள்? அதன் முடிவுகள் எப்போது வெளியிடப்படும்?"}},
    {status:"open",q:{en:"What medical-care complaints did inmates submit, how were they assessed, and were referrals or treatment delayed?",ta:"கைதிகள் அளித்த மருத்துவப் புகார்கள் என்ன? அவை எவ்வாறு மதிப்பிடப்பட்டன? பரிந்துரை அல்லது சிகிச்சையில் தாமதம் ஏற்பட்டதா?"}},
    {status:"open",q:{en:"Were CCTV recordings, duty logs and firing-related records preserved, and did the use of force comply with prison rules?",ta:"CCTV பதிவுகள், பணிப் பதிவுகள் மற்றும் துப்பாக்கிச் சூடு தொடர்பான ஆவணங்கள் பாதுகாக்கப்பட்டனவா? பலவந்தப் பயன்பாடு சிறை விதிகளுக்கு இணங்கியதா?"}},
    {status:"open",q:{en:"What corrective action follows the promised review of the prison vigilance wing, staffing and medical arrangements?",ta:"சிறை கண்காணிப்புப் பிரிவு, பணியாளர் நிலை மற்றும் மருத்துவ ஏற்பாடுகள் குறித்த ஆய்வுக்குப் பிறகு என்ன திருத்த நடவடிக்கைகள் எடுக்கப்படும்?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});


/* ---------- Story: Puzhal Central Prison procurement case ---------- */
STORIES.push({
  id:"tn-puzhal-prison-procurement-dvac-case-2027",
  added:"2027-01-02",
  uid:"TN-2027-002",
  slug:"puzhal-central-prison-procurement-alleged-misappropriation",
  scope:"tn",
  district:"chennai",
  status:"public_service",
  title:{
    en:"Puzhal Central Prison procurement case: DVAC books six officials over alleged ₹8.8 lakh loss",
    ta:"புழல் மத்திய சிறை கொள்முதல் வழக்கு: ரூ.8.8 லட்சம் இழப்பு குற்றச்சாட்டில் ஆறு அதிகாரிகள் மீது DVAC வழக்கு"
  },
  summary:{
    en:"The Directorate of Vigilance and Anti-Corruption has registered a case against six prison officials over alleged irregularities in purchases of toor dal and coconuts at Puzhal Central Prison-II between April and June 2024. Reports citing the FIR say an internal audit in November 2024 found discrepancies in delivery, gate-entry, stock, indent and weighing records. The FIR alleges that records for three toor dal purchases were altered to show 4,800 kg more than was received, leading to an alleged loss of ₹8.8 lakh; coconut procurement records were also questioned. Registration of a case is not proof of guilt. The investigation, audit material, procurement trail and any eventual court proceedings remain to be tracked.",
    ta:"2024 ஏப்ரல் முதல் ஜூன் வரை புழல் மத்திய சிறை–IIயில் துவரம் பருப்பு மற்றும் தேங்காய் கொள்முதலில் நடந்ததாகக் கூறப்படும் முறைகேடுகள் தொடர்பாக ஆறு சிறை அதிகாரிகள் மீது லஞ்ச ஒழிப்பு மற்றும் ஊழல் தடுப்புத் துறை வழக்குப் பதிவு செய்துள்ளது. 2024 நவம்பரில் நடத்தப்பட்ட உள்துறைத் தணிக்கையில் விநியோகச் சீட்டுகள், நுழைவாயில் பதிவுகள், இருப்புப் பதிவேடுகள், தேவைப் பதிவுகள் மற்றும் எடைப் பதிவுகளில் முரண்பாடுகள் கண்டறியப்பட்டதாக FIR-ஐ மேற்கோள் காட்டிய செய்திகள் தெரிவிக்கின்றன. துவரம் பருப்பு கொள்முதலின் மூன்று பதிவுகளில் பெறப்பட்ட அளவைவிட 4,800 கிலோ அதிகமாகக் காட்டியதாகவும், இதனால் அரசுக்கு ரூ.8.8 லட்சம் இழப்பு ஏற்பட்டதாகவும் FIR குற்றஞ்சாட்டுகிறது; தேங்காய் கொள்முதல் பதிவுகளும் கேள்விக்குள்ளாக்கப்பட்டுள்ளன. வழக்குப் பதிவு குற்றம் நிரூபிக்கப்பட்டதாகாது. விசாரணை, தணிக்கை ஆவணங்கள், கொள்முதல் தடம் மற்றும் எதிர்கால நீதிமன்ற நடவடிக்கைகள் கண்காணிக்கப்பட வேண்டும்."
  },
  notice:{
    en:"The allegations are those recorded in the FIR and reported by the media. No conviction or final finding is established by the registration of the case. The officials' responses, if any, and the outcome of the investigation should be added when reliably documented.",
    ta:"குற்றச்சாட்டுகள் FIR-இல் பதிவானவை என்றும் ஊடகங்கள் தெரிவித்தவை என்றும் மட்டுமே குறிப்பிடப்படுகின்றன. வழக்குப் பதிவு செய்யப்பட்டதனால் குற்றம் நிரூபிக்கப்பட்டதாகவோ இறுதி முடிவு எட்டப்பட்டதாகவோ கருத முடியாது. சம்பந்தப்பட்ட அதிகாரிகளின் பதில்கள் கிடைத்தால் அவையும், விசாரணையின் முடிவும் நம்பகமான ஆவணங்களுடன் சேர்க்கப்பட வேண்டும்."
  },
  nextStepText:{
    en:"Obtain the FIR and the November 2024 internal audit report; verify the procurement tender, supplier invoices, delivery challans, gate-entry and weighing records, payment approvals and stock reconciliation; establish the current investigation status and whether any departmental action or court proceedings have followed; seek responses from the six officials and the Prisons Department.",
    ta:"FIR மற்றும் 2024 நவம்பர் உள்துறைத் தணிக்கை அறிக்கையைப் பெற வேண்டும். கொள்முதல் ஒப்பந்தம், வழங்குநர் ரசீதுகள், விநியோகச் சீட்டுகள், நுழைவாயில் மற்றும் எடைப் பதிவுகள், பணம் வழங்கிய அனுமதிகள், இருப்பு ஒப்பீடு ஆகியவற்றைச் சரிபார்க்க வேண்டும். விசாரணையின் தற்போதைய நிலை, துறை ரீதியான நடவடிக்கை அல்லது நீதிமன்ற நடவடிக்கை உள்ளதா என்பதை உறுதிப்படுத்த வேண்டும். ஆறு அதிகாரிகளிடமும் சிறைத்துறையிடமும் பதில் கோர வேண்டும்."
  },
  updates:[
    {
      n:1,
      date:"2027-01-02",
      type:"dvac_case_registered",
      text:{
        en:"A report published on 2 January 2027 said DVAC had registered a case against six prison officials in connection with alleged procurement irregularities at Puzhal Central Prison-II. The FIR, as reported, concerns purchases of toor dal and coconuts between April and June 2024. It alleges that three May 2024 toor dal entries were inflated by 4,800 kg and that payments for stock not received caused an alleged loss of ₹8.8 lakh. An internal audit in November 2024 reportedly identified discrepancies in procurement and stock records. The case also concerns altered coconut records. These remain allegations under investigation.",
        ta:"2027 ஜனவரி 2 அன்று வெளியான செய்தியின்படி, புழல் மத்திய சிறை–IIயில் நடந்ததாகக் கூறப்படும் கொள்முதல் முறைகேடுகள் தொடர்பாக ஆறு சிறை அதிகாரிகள் மீது DVAC வழக்குப் பதிவு செய்துள்ளது. செய்திகளில் விவரிக்கப்பட்ட FIR, 2024 ஏப்ரல் முதல் ஜூன் வரை துவரம் பருப்பு மற்றும் தேங்காய் கொள்முதலைக் குறிக்கிறது. 2024 மே மாதத்தின் மூன்று துவரம் பருப்பு பதிவுகளில் 4,800 கிலோ அதிகமாகக் காட்டப்பட்டதாகவும், பெறப்படாத பொருட்களுக்கான பணம் கோரப்பட்டதால் ரூ.8.8 லட்சம் இழப்பு ஏற்பட்டதாகவும் குற்றஞ்சாட்டப்படுகிறது. 2024 நவம்பரில் நடந்த உள்துறைத் தணிக்கையில் கொள்முதல் மற்றும் இருப்புப் பதிவுகளில் முரண்பாடுகள் கண்டறியப்பட்டதாகத் தெரிவிக்கப்படுகிறது. தேங்காய் பதிவுகள் மாற்றப்பட்டதாகவும் வழக்கில் குற்றச்சாட்டு உள்ளது. இவை விசாரணையில் உள்ள குற்றச்சாட்டுகளே."
      },
      sources:[
        {n:"The Times of India — DVAC case and alleged ₹8.8 lakh loss (2 Jan 2027)",u:"https://timesofindia.indiatimes.com/city/chennai/six-puzhal-prison-officials-booked-for-misappropriation-of-rs-8-8-lakh/articleshow/137232330.cms"},
        {n:"The New Indian Express — six officials booked after audit (1 Jan 2027)",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2027/Jan/01/madurai-jail-chief-among-six-booked-in-ration-scam"},
        {n:"Dinamani — case registered against six officials (2 Jan 2027, Tamil)",u:"https://www.dinamani.com/all-editions/edition-chennai/chennai/2027/Jan/02/financial-irregularities-at-puzhal-prison-case-registered-against-6-officials"},
        {n:"OneIndia Tamil — DVAC case details (1 Jan 2027, Tamil)",u:"https://tamil.oneindia.com/news/chennai/dvac-registers-case-against-six-including-former-puzhal-jail-superintendent-in-8-80-lakh-procurem-858109.html"}
      ]
    }
  ],
  questions:[
    {status:"open",q:{en:"Will the FIR and the November 2024 internal audit report be made public, and what specific records support the alleged 4,800 kg discrepancy?",ta:"FIR மற்றும் 2024 நவம்பர் உள்துறைத் தணிக்கை அறிக்கை பொதுமக்களுக்கு வெளியிடப்படுமா? 4,800 கிலோ முரண்பாட்டை ஆதரிக்கும் குறிப்பிட்ட ஆவணங்கள் எவை?"}},
    {status:"open",q:{en:"What is the current status of the DVAC investigation, and have any departmental suspensions, recovery proceedings or court filings followed?",ta:"DVAC விசாரணையின் தற்போதைய நிலை என்ன? துறை இடைநீக்கம், தொகை மீட்பு நடவடிக்கை அல்லது நீதிமன்றத் தாக்கல் ஏதேனும் நடந்துள்ளதா?"}},
    {status:"open",q:{en:"What procurement controls have been introduced at Puzhal and other prisons to reconcile purchase orders, deliveries, weighing, stock and payments?",ta:"கொள்முதல் ஆணைகள், விநியோகம், எடை, இருப்பு மற்றும் பணம் வழங்கலை ஒப்பிட்டு சரிபார்க்க புழல் மற்றும் பிற சிறைகளில் என்ன கட்டுப்பாடுகள் அறிமுகப்படுத்தப்பட்டுள்ளன?"}}
  ],
  promises:[],
  documents:[],
  related:["tn-madurai-central-prison-unrest-medical-care-2027"]
});
