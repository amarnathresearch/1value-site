/* =====================================================
   MEDIA: newspapers, TV news channels, news websites and YouTube channels
   num: fixed number from 3001 upwards. Never reuse or change.
   kind: "print", "tv", "digital" or "youtube". langs: ["ta"], ["en"], ["hi"]...
   owner: who owns it, only from a source. Leave out until checked.
   match: names used in our story sources ({n:...}) for this outlet. The site uses them to list
          every 1value update that cites this outlet ("Their record on our stories").
   cases: court cases, bans, defamation suits, corrections. {date, text:{en,ta}, status, sources:[{n,u}]}
   checked: date the profile was last checked against sources. Leave out until someone checks it.
   ===================================================== */
var MEDIA_KINDS = {
  print:{en:"Newspapers",ta:"நாளிதழ்கள்"},
  tv:{en:"TV news",ta:"தொலைக்காட்சிச் செய்திகள்"},
  digital:{en:"News websites",ta:"செய்தி இணையதளங்கள்"},
  youtube:{en:"YouTube channels",ta:"யூடியூப் அலைவரிசைகள்"}
};
var LANGS = {ta:{en:"Tamil",ta:"தமிழ்"},en:{en:"English",ta:"ஆங்கிலம்"},hi:{en:"Hindi",ta:"இந்தி"},ml:{en:"Malayalam",ta:"மலையாளம்"}};

var MEDIA = [
 {num:3001,slug:"the-hindu",kind:"print",langs:["en"],name:{en:"The Hindu",ta:"தி இந்து"},hq:{en:"Chennai",ta:"சென்னை"},founded:1878,site:"https://www.thehindu.com",match:["The Hindu"]},
 {num:3002,slug:"dinamani",kind:"print",langs:["ta"],name:{en:"Dinamani",ta:"தினமணி"},hq:{en:"Chennai",ta:"சென்னை"},founded:1934,site:"https://www.dinamani.com",match:["Dinamani"]},
 {num:3003,slug:"daily-thanthi",kind:"print",langs:["ta"],name:{en:"Daily Thanthi",ta:"தினத்தந்தி"},hq:{en:"Chennai",ta:"சென்னை"},founded:1942,site:"https://www.dailythanthi.com",match:["Daily Thanthi","Dina Thanthi"]},
 {num:3004,slug:"dinamalar",kind:"print",langs:["ta"],name:{en:"Dinamalar",ta:"தினமலர்"},founded:1951,site:"https://www.dinamalar.com",match:["Dinamalar"]},
 {num:3005,slug:"dinakaran",kind:"print",langs:["ta"],name:{en:"Dinakaran",ta:"தினகரன்"},hq:{en:"Chennai",ta:"சென்னை"},site:"https://www.dinakaran.com",match:["Dinakaran"]},
 {num:3006,slug:"the-new-indian-express",kind:"print",langs:["en"],name:{en:"The New Indian Express",ta:"தி நியூ இந்தியன் எக்ஸ்பிரஸ்"},hq:{en:"Chennai",ta:"சென்னை"},site:"https://www.newindianexpress.com",match:["The New Indian Express","New Indian Express"]},
 {num:3007,slug:"dt-next",kind:"print",langs:["en"],name:{en:"DT Next",ta:"டிடி நெக்ஸ்ட்"},hq:{en:"Chennai",ta:"சென்னை"},site:"https://www.dtnext.in",match:["DT Next"]},
 {num:3008,slug:"the-times-of-india",kind:"print",langs:["en"],name:{en:"The Times of India",ta:"தி டைம்ஸ் ஆஃப் இந்தியா"},hq:{en:"Mumbai",ta:"மும்பை"},founded:1838,site:"https://timesofindia.indiatimes.com",match:["The Times of India","Times of India"]},
 {num:3009,slug:"the-indian-express",kind:"print",langs:["en"],name:{en:"The Indian Express",ta:"தி இந்தியன் எக்ஸ்பிரஸ்"},site:"https://indianexpress.com",match:["The Indian Express","Indian Express"]},
 {num:3010,slug:"deccan-herald",kind:"print",langs:["en"],name:{en:"Deccan Herald",ta:"டெக்கான் ஹெரால்டு"},hq:{en:"Bengaluru",ta:"பெங்களூரு"},site:"https://www.deccanherald.com",match:["Deccan Herald"]},
 {num:3011,slug:"deccan-chronicle",kind:"print",langs:["en"],name:{en:"Deccan Chronicle",ta:"டெக்கான் க்ரானிக்கிள்"},site:"https://www.deccanchronicle.com",match:["Deccan Chronicle"]},
 {num:3012,slug:"the-tribune",kind:"print",langs:["en"],name:{en:"The Tribune",ta:"தி ட்ரிப்யூன்"},hq:{en:"Chandigarh",ta:"சண்டிகர்"},site:"https://www.tribuneindia.com",match:["The Tribune"]},
 {num:3013,slug:"free-press-journal",kind:"print",langs:["en"],name:{en:"Free Press Journal",ta:"ஃப்ரீ பிரஸ் ஜர்னல்"},hq:{en:"Mumbai",ta:"மும்பை"},site:"https://www.freepressjournal.in",match:["Free Press Journal"]},

 {num:3021,slug:"sun-news",kind:"tv",langs:["ta"],name:{en:"Sun News",ta:"சன் நியூஸ்"},owner:{en:"Sun TV Network",ta:"சன் டிவி நெட்வொர்க்"},site:"https://www.sunnews.in",match:["Sun News"]},
 {num:3022,slug:"thanthi-tv",kind:"tv",langs:["ta"],name:{en:"Thanthi TV",ta:"தந்தி டிவி"},site:"https://www.thanthitv.com",match:["Thanthi TV"]},
 {num:3023,slug:"puthiya-thalaimurai",kind:"tv",langs:["ta"],name:{en:"Puthiya Thalaimurai",ta:"புதிய தலைமுறை"},site:"https://www.puthiyathalaimurai.com",match:["Puthiya Thalaimurai"]},
 {num:3024,slug:"polimer-news",kind:"tv",langs:["ta"],name:{en:"Polimer News",ta:"பாலிமர் நியூஸ்"},site:"https://www.polimernews.com",match:["Polimer News"]},
 {num:3025,slug:"news18-tamil-nadu",kind:"tv",langs:["ta"],name:{en:"News18 Tamil Nadu",ta:"நியூஸ்18 தமிழ்நாடு"},site:"https://tamil.news18.com",match:["News18 Tamil","News18 Tamil Nadu"]},
 {num:3026,slug:"news7-tamil",kind:"tv",langs:["ta"],name:{en:"News7 Tamil",ta:"நியூஸ்7 தமிழ்"},site:"https://news7tamil.live",match:["News7 Tamil"]},
 {num:3027,slug:"kalaignar-seithigal",kind:"tv",langs:["ta"],name:{en:"Kalaignar Seithigal",ta:"கலைஞர் செய்திகள்"},site:"https://www.kalaignarseithigal.com",match:["Kalaignar Seithigal"]},
 {num:3028,slug:"ndtv",kind:"tv",langs:["en","hi"],name:{en:"NDTV",ta:"என்டிடிவி"},hq:{en:"New Delhi",ta:"புது டெல்லி"},site:"https://www.ndtv.com",match:["NDTV"]},
 {num:3029,slug:"india-today",kind:"tv",langs:["en"],name:{en:"India Today",ta:"இந்தியா டுடே"},hq:{en:"Noida",ta:"நொய்டா"},site:"https://www.indiatoday.in",match:["India Today"]},
 {num:3030,slug:"cnbc-tv18",kind:"tv",langs:["en"],name:{en:"CNBC-TV18",ta:"சிஎன்பிசி-டிவி18"},site:"https://www.cnbctv18.com",match:["CNBC-TV18","CNBC TV18"]},

 {num:3041,slug:"the-news-minute",kind:"digital",langs:["en","ta"],name:{en:"The News Minute",ta:"தி நியூஸ் மினிட்"},hq:{en:"Bengaluru",ta:"பெங்களூரு"},founded:2014,site:"https://www.thenewsminute.com",match:["The News Minute","TNM"]},
 {num:3042,slug:"theprint",kind:"digital",langs:["en"],name:{en:"ThePrint",ta:"திபிரிண்ட்"},hq:{en:"New Delhi",ta:"புது டெல்லி"},site:"https://theprint.in",match:["ThePrint"]},
 {num:3043,slug:"newslaundry",kind:"digital",langs:["en","hi"],name:{en:"Newslaundry",ta:"நியூஸ்லாண்ட்ரி"},hq:{en:"New Delhi",ta:"புது டெல்லி"},site:"https://www.newslaundry.com",match:["Newslaundry"]},
 {num:3044,slug:"scroll",kind:"digital",langs:["en"],name:{en:"Scroll",ta:"ஸ்க்ரோல்"},site:"https://scroll.in",match:["Scroll","Scroll.in"]},
 {num:3045,slug:"the-wire",kind:"digital",langs:["en","hi"],name:{en:"The Wire",ta:"தி வயர்"},founded:2015,site:"https://thewire.in",match:["The Wire"]},
 {num:3046,slug:"the-federal",kind:"digital",langs:["en","ta"],name:{en:"The Federal",ta:"தி ஃபெடரல்"},site:"https://thefederal.com",match:["The Federal"]},
 {num:3047,slug:"south-first",kind:"digital",langs:["en"],name:{en:"South First",ta:"சவுத் ஃபர்ஸ்ட்"},site:"https://thesouthfirst.com",match:["South First","The South First"]},
 {num:3048,slug:"livelaw",kind:"digital",langs:["en"],name:{en:"LiveLaw",ta:"லைவ்லா"},site:"https://www.livelaw.in",match:["LiveLaw"]},
 {num:3049,slug:"bar-and-bench",kind:"digital",langs:["en"],name:{en:"Bar & Bench",ta:"பார் அண்ட் பெஞ்ச்"},site:"https://www.barandbench.com",match:["Bar & Bench","Bar and Bench"]},
 {num:3050,slug:"verdictum",kind:"digital",langs:["en"],name:{en:"Verdictum",ta:"வெர்டிக்டம்"},site:"https://www.verdictum.in",match:["Verdictum"]},
 {num:3051,slug:"alt-news",kind:"digital",langs:["en","hi"],name:{en:"Alt News",ta:"ஆல்ட் நியூஸ்"},site:"https://www.altnews.in",match:["Alt News"]},
 {num:3052,slug:"oneindia",kind:"digital",langs:["en","ta"],name:{en:"Oneindia",ta:"ஒன்இந்தியா"},site:"https://www.oneindia.com",match:["Oneindia"]},
 {num:3053,slug:"onmanorama",kind:"digital",langs:["en","ml"],name:{en:"Onmanorama",ta:"ஆன்மனோரமா"},site:"https://www.onmanorama.com",match:["Onmanorama"]},
 {num:3054,slug:"etv-bharat",kind:"digital",langs:["en","ta"],name:{en:"ETV Bharat",ta:"ஈடிவி பாரத்"},site:"https://www.etvbharat.com",match:["ETV Bharat"]},
 {num:3055,slug:"newsbytes",kind:"digital",langs:["en"],name:{en:"NewsBytes",ta:"நியூஸ்பைட்ஸ்"},site:"https://www.newsbytesapp.com",match:["NewsBytes"]},

 {num:3071,slug:"dhruv-rathee",kind:"youtube",langs:["hi","en"],name:{en:"Dhruv Rathee",ta:"துருவ் ராத்தீ"},site:"https://www.youtube.com/@dhruvrathee",match:[]},
 {num:3072,slug:"ravish-kumar-official",kind:"youtube",langs:["hi"],name:{en:"Ravish Kumar Official",ta:"ரவிஷ் குமார் அதிகாரப்பூர்வ"},site:"https://www.youtube.com/@ravishkumar.official",match:[]},
 {num:3073,slug:"aadhan-tamil",kind:"youtube",langs:["ta"],name:{en:"Aadhan Tamil",ta:"ஆதன் தமிழ்"},site:"https://www.youtube.com/@AadhanTamil",match:["Aadhan Tamil"]},
 {num:3074,slug:"behindwoods",kind:"youtube",langs:["ta"],name:{en:"Behindwoods",ta:"பிஹைண்ட்வுட்ஸ்"},site:"https://www.youtube.com/@BehindwoodsTV",match:["Behindwoods"]},
 {num:3075,slug:"tnm-tamil",kind:"youtube",langs:["ta"],name:{en:"TNM Tamil (The News Minute)",ta:"டிஎன்எம் தமிழ் (தி நியூஸ் மினிட்)"},site:"https://www.thenewsminute.com/videos",match:[]}
];
