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
