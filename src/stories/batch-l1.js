/* 14 December 2026 editorial update: extend the existing Veeramani master story
   and add the newly documented SP Velumani tender case as its own master story.
   Allegations are attributed; chargesheet filing is not a finding of guilt. */

var VELUMANI_SOURCES = {
  liveLaw: {n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tender-irregularities-scam-chargesheet-filed-562236"},
  tnie: {n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Dec/12/two-charge-sheets-filed-in-rs-98-cr-tender-scam-on-sp-velumani-dvac-tells-madras-hc"},
  toi: {n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/sp-velumani-chargesheeted-in-two-corruption-cases/articleshow/136665205.cms"},
  veeramaniTnie: {n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/13/gem-veeramani-case-sit-books-ex-gcp-chief-6-cops-trial-begins-dec-18"},
  veeramaniHans: {n:"The Hans India",u:"https://assets.thehansindia.com/news/cities/chennai/chargesheets-filed-in-2-more-pocso-cases-against-veeramani-7-serving-police-officials-booked-1150851"}
};

/* Update the existing Veeramani master record; do not create a duplicate story. */
var VEERAMANI_MASTER = STORIES.find(function(s){ return s.id === "veeramani-pocso"; });
if (VEERAMANI_MASTER) {
  VEERAMANI_MASTER.summary = {
    en:"Nine cases have been registered in the investigation involving Gem Granites founder R. Veeramani and associates. Chargesheets have been filed in eight cases covering 13 of the 18 minors identified by police. A fresh FIR names seven police officers over alleged lapses in the earlier handling of complaints; the allegations are not findings of guilt.",
    ta:"ஜெம் கிரானைட்ஸ் நிறுவனர் ஆர். வீரமணி மற்றும் கூட்டாளிகள் தொடர்பான விசாரணையில் ஒன்பது வழக்குகள் பதிவு செய்யப்பட்டுள்ளன. காவல்துறை அடையாளம் கண்ட 18 சிறார்களில் 13 பேர் தொடர்பான எட்டு வழக்குகளில் குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டுள்ளன. முந்தைய புகார்களைக் கையாண்டதில் ஏற்பட்டதாகக் கூறப்படும் குறைபாடுகள் தொடர்பாக ஏழு காவல் அதிகாரிகள் பெயரில் புதிய முதல் தகவல் அறிக்கை பதிவு செய்யப்பட்டுள்ளது; இவை குற்றம் நிரூபிக்கப்பட்ட முடிவுகள் அல்ல."
  };
  VEERAMANI_MASTER.nextStepText = {
    en:"The Madras High Court matter is listed for 15 December 2026. Verify the court's consideration of the SIT's sealed-cover report on the seven officers, the action taken against them and who supervised the earlier investigation. The first chargesheeted case is reported to be scheduled for trial commencement on 18 December 2026. The SIT says chargesheets have now been filed in eight of the nine cases; check the court record for the filing details.",
    ta:"சென்னை உயர் நீதிமன்ற வழக்கு 2026 டிசம்பர் 15 அன்று விசாரணைக்கு பட்டியலிடப்பட்டுள்ளது. ஏழு அதிகாரிகள் குறித்த சிறப்புப் புலனாய்வுக் குழுவின் சீலிடப்பட்ட அறிக்கை, அவர்கள் மீது எடுக்கப்பட்ட நடவடிக்கை, முந்தைய விசாரணையை மேற்பார்வையிட்டவர் ஆகியவற்றை நீதிமன்றம் எவ்வாறு பரிசீலிக்கிறது என்பதைச் சரிபார்க்க வேண்டும். முதல் குற்றப்பத்திரிகை தாக்கல் செய்யப்பட்ட வழக்கின் விசாரணை 2026 டிசம்பர் 18 அன்று தொடங்கும் எனச் செய்திகள் தெரிவிக்கின்றன. ஒன்பது வழக்குகளில் எட்டில் குற்றப்பத்திரிகை தாக்கல் செய்யப்பட்டுள்ளதாக சிறப்புப் புலனாய்வுக் குழு கூறுகிறது; தாக்கல் விவரங்களை நீதிமன்றப் பதிவில் சரிபார்க்க வேண்டும்."
  };
  VEERAMANI_MASTER.updates.push(
    {
      n:26,date:"2026-12-12",type:"document",person:"sitv",
      mentions:["veeramani","arun","radhika","vanitha","geethanjali","yasmin","rajalakshmi","maheshkumar"],
      text:{
        en:"The SIT files a chargesheet on 10 December in an Anti-Vice Squad case registered on 21 October, and files a second supplementary chargesheet on 3 December in the first case involving five minor victims. Police say chargesheets now cover eight of the nine cases and 13 of the 18 minors identified in the investigation. Trial in the first chargesheeted case, AVS Crime No. 11/2026, is scheduled to commence on 18 December. These are prosecution filings; guilt has not been determined by a court.",
        ta:"அக்டோபர் 21 அன்று பதிவு செய்யப்பட்ட விபச்சாரத் தடுப்புப் பிரிவு வழக்கில் டிசம்பர் 10 அன்று சிறப்புப் புலனாய்வுக் குழு குற்றப்பத்திரிகை தாக்கல் செய்தது. ஐந்து சிறார்களைச் சேர்ந்த முதல் வழக்கில் டிசம்பர் 3 அன்று இரண்டாவது துணைக் குற்றப்பத்திரிகையும் தாக்கல் செய்யப்பட்டது. ஒன்பது வழக்குகளில் எட்டிலும், விசாரணையில் அடையாளம் காணப்பட்ட 18 சிறார்களில் 13 பேர் தொடர்பாகவும் குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டுள்ளதாக காவல்துறை தெரிவித்துள்ளது. முதலில் குற்றப்பத்திரிகை தாக்கல் செய்யப்பட்ட AVS குற்ற எண் 11/2026 வழக்கின் விசாரணை டிசம்பர் 18 அன்று தொடங்கும் எனத் தெரிவிக்கப்பட்டுள்ளது. இவை அரசுத் தரப்பு தாக்கல்கள் மட்டுமே; நீதிமன்றம் குற்றத்தைத் தீர்மானிக்கவில்லை."
      },
      sources:[VELUMANI_SOURCES.veeramaniHans,VELUMANI_SOURCES.veeramaniTnie]
    },
    {
      n:27,date:"2026-12-12",type:"court",person:"mhc",
      mentions:["sitv","veeramani","arun","radhika","vanitha","geethanjali","yasmin","rajalakshmi","maheshkumar"],
      text:{
        en:"In compliance with the High Court's 4 December direction, the SIT submits a sealed-cover report identifying the seven police officers by name, rank and designation in connection with alleged lapses in the initial investigation. Justice N. Ramesh seeks further clarification on officers' contact with an accused, suspension status, supervisory responsibility and action initiated. The court is reported to have adjourned the matter to 15 December. The sealed-cover submission is a procedural update, not a finding that the officers committed the alleged offences.",
        ta:"டிசம்பர் 4 உயர் நீதிமன்ற உத்தரவின்படி, தொடக்க விசாரணையில் ஏற்பட்டதாகக் கூறப்படும் குறைபாடுகள் தொடர்பாக ஏழு காவல் அதிகாரிகளின் பெயர், பதவி, பொறுப்பைக் குறிப்பிடும் சீலிடப்பட்ட அறிக்கையை சிறப்புப் புலனாய்வுக் குழு தாக்கல் செய்தது. குற்றம் சாட்டப்பட்ட ஒருவருடன் அதிகாரிகள் கொண்ட தொடர்பு, இடைநீக்க நிலை, மேற்பார்வைப் பொறுப்பு, தொடங்கப்பட்ட நடவடிக்கை குறித்து நீதிபதி என். ரமேஷ் கூடுதல் விளக்கம் கோரியதாகச் செய்தி தெரிவிக்கிறது. வழக்கு டிசம்பர் 15க்கு ஒத்திவைக்கப்பட்டதாகவும் தெரிவிக்கப்பட்டுள்ளது. சீலிடப்பட்ட அறிக்கை தாக்கல் செய்யப்பட்டது நடைமுறை முன்னேற்றம் மட்டுமே; அதிகாரிகள் குற்றம் செய்ததாக நீதிமன்றம் முடிவு செய்ததாகாது."
      },
      result:{en:"Next reported hearing: 15 December 2026.",ta:"அடுத்ததாக அறிவிக்கப்பட்ட விசாரணை: 2026 டிசம்பர் 15."},
      sources:[VELUMANI_SOURCES.veeramaniTnie]
    }
  );
}

/* New master story: tender-allocation investigation involving former minister S.P. Velumani. */
STORIES.push({
  id:"sp-velumani-tender-irregularities",
  added:"2026-12-14",
  uid:"TN-2026-096",
  slug:"sp-velumani-tender-irregularities",
  scope:"tn",
  district:"chennai",
  status:"court",
  court:"mhc",
  title:{
    en:"SP Velumani tender case: DVAC files two chargesheets",
    ta:"எஸ்.பி. வேலுமணி டெண்டர் வழக்கு: இரண்டு குற்றப்பத்திரிகைகளைத் தாக்கல் செய்த லஞ்ச ஒழிப்புத் துறை"
  },
  summary:{
    en:"The Directorate of Vigilance and Anti-Corruption told the Madras High Court that it filed two chargesheets on 7 December 2026 in the case concerning alleged irregularities in civic-work tenders worth about ₹98.25 crore in Chennai, Coimbatore and other municipal corporations during former minister S.P. Velumani's tenure. The filings reportedly name Velumani, two IAS officers and other officials. The allegations remain to be tested in court.",
    ta:"முன்னாள் அமைச்சர் எஸ்.பி. வேலுமணி பதவியில் இருந்த காலத்தில் சென்னை, கோயம்புத்தூர் உள்ளிட்ட மாநகராட்சிகளில் சுமார் ₹98.25 கோடி மதிப்பிலான நகராட்சி பணிகளுக்கான டெண்டர்களில் முறைகேடுகள் நடந்ததாகக் கூறப்படும் வழக்கில், 2026 டிசம்பர் 7 அன்று இரண்டு குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டதாக லஞ்ச ஒழிப்புத் துறை சென்னை உயர் நீதிமன்றத்தில் தெரிவித்தது. வேலுமணி, இரண்டு ஐஏஎஸ் அதிகாரிகள் மற்றும் பிற அதிகாரிகள் பெயர்கள் அதில் இடம்பெற்றுள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. குற்றச்சாட்டுகள் நீதிமன்றத்தில் பரிசீலிக்கப்பட வேண்டியவை."
  },
  notice:{
    en:"The ₹98.25-crore figure and tender-favouritism allegations are reported allegations, not a judicial finding of corruption. DVAC's filing of chargesheets is a prosecution step; it does not establish guilt. S.P. Velumani, the named IAS officers and other accused are presumed innocent unless and until convicted by a competent court.",
    ta:"₹98.25 கோடி என்ற தொகையும் டெண்டர் ஒதுக்கீட்டில் ஆதரவளித்ததாகக் கூறப்படும் குற்றச்சாட்டுகளும் செய்திகளில் தெரிவிக்கப்பட்ட குற்றச்சாட்டுகள் மட்டுமே; நீதிமன்றம் ஊழல் நடந்ததாகத் தீர்மானித்த முடிவுகள் அல்ல. லஞ்ச ஒழிப்புத் துறை குற்றப்பத்திரிகை தாக்கல் செய்திருப்பது அரசுத் தரப்பின் வழக்குத் தொடரும் நடவடிக்கை மட்டுமே; அது குற்றத்தை நிரூபிப்பதில்லை. எஸ்.பி. வேலுமணி, பெயரிடப்பட்ட ஐஏஎஸ் அதிகாரிகள் மற்றும் பிற குற்றம் சாட்டப்பட்டவர்கள் தகுதியான நீதிமன்றம் குற்றவாளி எனத் தீர்மானிக்கும் வரை நிரபராதிகளாகவே கருதப்படுவர்."
  },
  nextStepText:{
    en:"The contempt petition is reported to have been adjourned by the Madras High Court to 25 January 2027 after DVAC informed the court that two chargesheets had been filed. Track the Special Court for Prevention of Corruption Act Cases for cognizance, case numbers, the complete list of accused and the next trial-stage directions. The High Court case is Arappor Iyakkam v. S. Vimala and Others, Contempt Petition No. 2012 of 2025.",
    ta:"இரண்டு குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டதாக லஞ்ச ஒழிப்புத் துறை தெரிவித்ததைத் தொடர்ந்து, அவமதிப்பு மனுவை சென்னை உயர் நீதிமன்றம் 2027 ஜனவரி 25க்கு ஒத்திவைத்ததாகச் செய்தி தெரிவிக்கிறது. ஊழல் தடுப்புச் சட்ட வழக்குகளுக்கான சிறப்பு நீதிமன்றத்தில் குற்றப்பத்திரிகைகள் ஏற்றுக்கொள்ளப்படுதல், வழக்கு எண்கள், குற்றம் சாட்டப்பட்டவர்களின் முழுப் பட்டியல், விசாரணையின் அடுத்த கட்ட உத்தரவுகள் ஆகியவற்றைக் கண்காணிக்க வேண்டும். உயர் நீதிமன்ற வழக்கு: அறப்போர் இயக்கம் எதிர் எஸ். விமலா மற்றும் பிறர், அவமதிப்பு மனு எண் 2012/2025."
  },
  updates:[
    {
      n:1,date:"2026-12-07",type:"document",person:"dvac",mentions:["mla_thondamuthur"],
      text:{
        en:"The Directorate of Vigilance and Anti-Corruption files two chargesheets before the Special Court for Prevention of Corruption Act Cases in Chennai in the tender-irregularities investigation. The chargesheets reportedly name former municipal administration minister S.P. Velumani, IAS officers K.S. Kandasamy and K. Vijayakarthikeyan, along with other government officials and private contractors. The filings concern alleged irregularities in civic-work tenders across Chennai, Coimbatore and other municipal corporations. Filing a chargesheet is not a conviction.",
        ta:"டெண்டர் முறைகேடு விசாரணையில், சென்னை ஊழல் தடுப்புச் சட்ட வழக்குகளுக்கான சிறப்பு நீதிமன்றத்தில் லஞ்ச ஒழிப்புத் துறை இரண்டு குற்றப்பத்திரிகைகளைத் தாக்கல் செய்தது. முன்னாள் நகராட்சி நிர்வாகத் துறை அமைச்சர் எஸ்.பி. வேலுமணி, ஐஏஎஸ் அதிகாரிகள் கே.எஸ். கந்தசாமி, கே. விஜயகார்த்திகேயன் மற்றும் பிற அரசு அதிகாரிகள், தனியார் ஒப்பந்ததாரர்கள் பெயர்கள் அதில் இடம்பெற்றுள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. சென்னை, கோயம்புத்தூர் உள்ளிட்ட மாநகராட்சிகளின் நகராட்சி பணிகளுக்கான டெண்டர்களில் நடந்ததாகக் கூறப்படும் முறைகேடுகள் தொடர்பானவை இத்தாக்கல்கள். குற்றப்பத்திரிகை தாக்கல் செய்திருப்பது தண்டனைத் தீர்ப்பு அல்ல."
      },
      sources:[VELUMANI_SOURCES.tnie,VELUMANI_SOURCES.liveLaw]
    },
    {
      n:2,date:"2026-12-11",type:"court",person:"mhc",mentions:["mla_thondamuthur","arappor","dvac"],
      text:{
        en:"During the hearing of Arappor Iyakkam's contempt petition, Additional Public Prosecutor Arun Anbumani informed Justice N. Anand Venkatesh that DVAC had filed the two chargesheets and that the matter would soon be taken up by the Special Court. The petition concerns alleged delay in filing the final report and obtaining prosecution sanctions for public servants. LiveLaw identifies the case as Arappor Iyakkam v. S. Vimala and Others, Contempt Petition No. 2012 of 2025.",
        ta:"அறப்போர் இயக்கம் தாக்கல் செய்த நீதிமன்ற அவமதிப்பு மனு விசாரணையின் போது, இரண்டு குற்றப்பத்திரிகைகள் தாக்கல் செய்யப்பட்டுள்ளதாகவும், வழக்கு விரைவில் சிறப்பு நீதிமன்றத்தில் எடுத்துக்கொள்ளப்படும் என்றும் கூடுதல் அரசு குற்றவியல் வழக்கறிஞர் அருண் அன்புமணி நீதிபதி என். ஆனந்த் வெங்கடேஷிடம் தெரிவித்தார். இறுதி அறிக்கை தாக்கல் செய்வதிலும் அரசு ஊழியர்களுக்கு எதிராக வழக்குத் தொடர அனுமதி பெறுவதிலும் ஏற்பட்டதாகக் கூறப்படும் தாமதம் இந்த மனுவின் பொருள். LiveLaw வழக்கு விவரத்தை அறப்போர் இயக்கம் எதிர் எஸ். விமலா மற்றும் பிறர், அவமதிப்பு மனு எண் 2012/2025 எனக் குறிப்பிடுகிறது."
      },
      result:{en:"The contempt hearing was adjourned to 25 January 2027, according to The Times of India.",ta:"தி டைம்ஸ் ஆஃப் இந்தியா செய்தியின்படி, அவமதிப்பு மனு விசாரணை 2027 ஜனவரி 25க்கு ஒத்திவைக்கப்பட்டது."},
      sources:[VELUMANI_SOURCES.liveLaw,VELUMANI_SOURCES.toi,VELUMANI_SOURCES.tnie]
    }
  ],
  questions:[
    {status:"open",q:{en:"What are the two chargesheet case numbers, and which Special Court has taken cognizance?",ta:"இரண்டு குற்றப்பத்திரிகைகளின் வழக்கு எண்கள் என்ன? எந்த சிறப்பு நீதிமன்றம் அவற்றை விசாரணைக்கு ஏற்றுக்கொண்டுள்ளது?"}},
    {status:"open",q:{en:"What are the specific tender packages, contractors, bid values and award dates cited in each chargesheet?",ta:"ஒவ்வொரு குற்றப்பத்திரிகையிலும் குறிப்பிடப்பட்டுள்ள டெண்டர் தொகுப்புகள், ஒப்பந்ததாரர்கள், ஏலத் தொகைகள், ஒப்பந்தம் வழங்கிய தேதிகள் என்ன?"}},
    {status:"open",q:{en:"What roles are attributed to S.P. Velumani, IAS officers K.S. Kandasamy and K. Vijayakarthikeyan, and the other accused?",ta:"எஸ்.பி. வேலுமணி, ஐஏஎஸ் அதிகாரிகள் கே.எஸ். கந்தசாமி, கே. விஜயகார்த்திகேயன் மற்றும் பிற குற்றம் சாட்டப்பட்டவர்களுக்கு என்ன பங்குகள் சாட்டப்பட்டுள்ளன?"}},
    {status:"open",q:{en:"Has the Special Court taken cognizance, issued summons or fixed the next hearing?",ta:"சிறப்பு நீதிமன்றம் குற்றப்பத்திரிகைகளை விசாரணைக்கு ஏற்றுக்கொண்டதா, அழைப்பாணை பிறப்பித்ததா அல்லது அடுத்த விசாரணைத் தேதியை நிர்ணயித்ததா?"}}
  ],
  documents:[
    {date:"2026-12-11",url:VELUMANI_SOURCES.liveLaw.u,title:{en:"LiveLaw report identifying the High Court contempt petition and case number",ta:"உயர் நீதிமன்ற அவமதிப்பு மனு மற்றும் வழக்கு எண்ணை அடையாளப்படுத்தும் LiveLaw செய்தி"}},
    {date:"2026-12-12",url:VELUMANI_SOURCES.tnie.u,title:{en:"The New Indian Express report on two chargesheets and named IAS officers",ta:"இரண்டு குற்றப்பத்திரிகைகள் மற்றும் பெயரிடப்பட்ட ஐஏஎஸ் அதிகாரிகள் குறித்த தி நியூ இந்தியன் எக்ஸ்பிரஸ் செய்தி"}},
    {date:"2026-12-12",url:VELUMANI_SOURCES.toi.u,title:{en:"The Times of India report on the 25 January 2027 adjournment",ta:"2027 ஜனவரி 25 ஒத்திவைப்பு குறித்த டைம்ஸ் ஆஃப் இந்தியா செய்தி"}}
  ],
  related:[]
});

/* Add the new court filing to the MLA's public activity record. */
if (typeof PERSON_ACTIVITIES !== "undefined") {
  PERSON_ACTIVITIES.push({
    person:"mla_thondamuthur",
    date:"2026-12-07",
    category:"Investigation / chargesheet",
    text:{
      en:"DVAC filed two chargesheets in the tender-irregularities case concerning civic-work contracts in Chennai, Coimbatore and other municipal corporations during S.P. Velumani's tenure as municipal administration minister. The chargesheets reportedly name Velumani, two IAS officers and other officials and contractors. Chargesheet filing is not a finding of guilt.",
      ta:"எஸ்.பி. வேலுமணி நகராட்சி நிர்வாக அமைச்சராக இருந்த காலத்தில் சென்னை, கோயம்புத்தூர் உள்ளிட்ட மாநகராட்சிகளின் பணிகளுக்கான ஒப்பந்தங்கள் தொடர்பான டெண்டர் முறைகேடு வழக்கில் லஞ்ச ஒழிப்புத் துறை இரண்டு குற்றப்பத்திரிகைகளைத் தாக்கல் செய்தது. வேலுமணி, இரண்டு ஐஏஎஸ் அதிகாரிகள் மற்றும் பிற அதிகாரிகள், ஒப்பந்ததாரர்கள் பெயர்கள் அதில் இடம்பெற்றுள்ளதாகச் செய்திகள் தெரிவிக்கின்றன. குற்றப்பத்திரிகை தாக்கல் செய்திருப்பது குற்றம் நிரூபிக்கப்பட்ட முடிவு அல்ல."
    },
    sources:[
      {n:"The New Indian Express",u:VELUMANI_SOURCES.tnie.u},
      {n:"LiveLaw",u:VELUMANI_SOURCES.liveLaw.u}
    ],
    sourceType:"court_report",
    verification:"reported",
    storyIds:["sp-velumani-tender-irregularities"]
  });
}
