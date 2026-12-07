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
