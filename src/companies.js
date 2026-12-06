/* =====================================================
   COMPANIES
   num: fixed number from 2001 upwards. Never reuse or change.
   type: "product" or "service". scope: "tn", "national" or "world".
   status: "active", "closed", "merged", "insolvency" or "check" (not yet verified).
   founded: year. hq: city. listed: stock exchange code, e.g. "NSE: TCS". group: parent group.
   figures: one row per financial year, money in ₹ crore.
     {fy:"FY2026", basis:{en,ta} (consolidated, standalone...), revenue, profit, employees, sources:[{n,u}]}
     Leave a value out when it is not published. Never estimate.
   cases: court cases, raids, penalties. {date, text:{en,ta}, status:"open"|"closed", sources:[{n,u}]}
   stories: ids of 1value stories that involve this company.
   checked: date the profile was last checked against sources. Leave out until someone checks it.
   ===================================================== */
var SECTORS = {
  software:{en:"Software and IT",ta:"மென்பொருள், தகவல் தொழில்நுட்பம்"},
  auto:{en:"Automobiles",ta:"வாகனங்கள்"},
  energy:{en:"Energy and conglomerate",ta:"எரிசக்தி, பல்துறை"},
  electronics:{en:"Electronics",ta:"மின்னணுவியல்"},
  engineering:{en:"Engineering and construction",ta:"பொறியியல், கட்டுமானம்"},
  mining:{en:"Mining and granite",ta:"சுரங்கம், கிரானைட்"},
  tyres:{en:"Tyres",ta:"டயர்கள்"},
  finance:{en:"Banking and finance",ta:"வங்கி, நிதி"},
  edtech:{en:"Education technology",ta:"கல்வித் தொழில்நுட்பம்"},
  internet:{en:"Internet and retail",ta:"இணையம், சில்லறை வணிகம்"},
  media:{en:"Media",ta:"ஊடகம்"},
  group:{en:"Business group",ta:"தொழில் குழுமம்"}
};

var COMPANIES = [
 {num:2001,slug:"zoho",type:"product",scope:"tn",sector:"software",name:{en:"Zoho Corporation",ta:"சோஹோ கார்ப்பரேஷன்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1996,status:"active",listed:{en:"Private, not listed",ta:"தனியார், பங்குச் சந்தையில் இல்லை"},site:"https://www.zoho.com",
  about:{en:"Business software maker that has grown without outside investors. Its two main product lines are Zoho apps and ManageEngine.",ta:"வெளி முதலீட்டாளர்கள் இன்றி வளர்ந்த வணிக மென்பொருள் நிறுவனம். சோஹோ செயலிகள், மேனேஜ்என்ஜின் ஆகியவை இதன் இரு முக்கியப் பிரிவுகள்."},
  figures:[{fy:"FY2025",basis:{en:"Consolidated, from filings with the Registrar of Companies",ta:"ஒருங்கிணைந்தது, நிறுவனப் பதிவாளரிடம் தாக்கல் செய்தவை"},revenue:12313,profit:3191,sources:[{n:"OfficeChai",u:"https://officechai.com/startups/zoho-reports-profit-of-rs-3191-crore-in-fy25-down-from-profit-of-rs-3299-crore-in-fy24"},{n:"Digital Terminal",u:"https://digitalterminal.in/trending/zoho-hits-historic-12000-crore-revenue-milestone-in-fy25"}]}]},
 {num:2002,slug:"tvs-motor-company",type:"product",scope:"tn",sector:"auto",name:{en:"TVS Motor Company",ta:"டிவிஎஸ் மோட்டார் நிறுவனம்"},hq:{en:"Chennai",ta:"சென்னை"},status:"active",listed:{en:"NSE: TVSMOTOR",ta:"NSE: TVSMOTOR"},group:{en:"TVS group",ta:"டிவிஎஸ் குழுமம்"},site:"https://www.tvsmotor.com",
  about:{en:"Maker of motorcycles, scooters, three-wheelers and electric two-wheelers.",ta:"மோட்டார் சைக்கிள், ஸ்கூட்டர், மூன்று சக்கர வாகனங்கள், மின்சார இருசக்கர வாகனங்கள் தயாரிக்கும் நிறுவனம்."},
  figures:[{fy:"FY2026",basis:{en:"Consolidated",ta:"ஒருங்கிணைந்தது"},revenue:56069.5,profit:3186.4,sources:[{n:"Autocar Professional",u:"https://www.autocarpro.in/news/tvs-motor-company-q4-profit-rises-175-to-rs-820-crore-132578"},{n:"Free Press Journal",u:"https://www.freepressjournal.in/business/tvs-motor-q4-profit-rises-18-to-820-crore-revenue-climbs-past-15000-crore"}]}]},
 {num:2003,slug:"ashok-leyland",type:"product",scope:"tn",sector:"auto",name:{en:"Ashok Leyland",ta:"அசோக் லேலண்ட்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1948,status:"active",listed:{en:"NSE: ASHOKLEY",ta:"NSE: ASHOKLEY"},group:{en:"Hinduja group",ta:"இந்துஜா குழுமம்"},site:"https://www.ashokleyland.com",
  about:{en:"Truck and bus maker. Sold 2,20,437 commercial vehicles in FY2026, its highest ever.",ta:"லாரி, பேருந்து தயாரிப்பாளர். 2026 நிதியாண்டில் 2,20,437 வணிக வாகனங்களை விற்று சாதனை படைத்தது."},
  figures:[{fy:"FY2026",basis:{en:"Consolidated",ta:"ஒருங்கிணைந்தது"},revenue:56362,profit:3721,sources:[{n:"Free Press Journal",u:"https://www.freepressjournal.in/business/ashok-leyland-reports-17-revenue-growth-net-profit-up-11-in-q4-fy26"},{n:"Autocar Professional",u:"https://www.autocarpro.in/news/ashok-leyland-sets-record-revenue-eyes-global-top-10-ambition-as-ev-business-turns-profitable-133689"}]}]},
 {num:2004,slug:"mrf",type:"product",scope:"tn",sector:"tyres",name:{en:"MRF",ta:"எம்ஆர்எஃப்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1946,status:"active",listed:{en:"NSE: MRF",ta:"NSE: MRF"},site:"https://www.mrftyres.com",
  about:{en:"Tyre maker that began as a toy balloon business in Chennai.",ta:"சென்னையில் பொம்மை பலூன் வணிகமாகத் தொடங்கிய டயர் தயாரிப்பு நிறுவனம்."},figures:[]},
 {num:2005,slug:"murugappa-group",type:"product",scope:"tn",sector:"group",name:{en:"Murugappa Group",ta:"முருகப்பா குழுமம்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1900,status:"active",listed:{en:"Group of companies, several listed",ta:"நிறுவனங்களின் குழுமம்; பல பங்குச் சந்தையில் உள்ளன"},site:"https://www.murugappa.com",
  about:{en:"Business group behind companies such as Tube Investments of India, Coromandel International and Carborundum Universal.",ta:"டியூப் இன்வெஸ்ட்மென்ட்ஸ் ஆஃப் இந்தியா, கோரமண்டல் இன்டர்நேஷனல், கார்போரண்டம் யுனிவர்சல் போன்ற நிறுவனங்களைக் கொண்ட குழுமம்."},figures:[]},
 {num:2006,slug:"hyundai-motor-india",type:"product",scope:"tn",sector:"auto",name:{en:"Hyundai Motor India",ta:"ஹூண்டாய் மோட்டார் இந்தியா"},hq:{en:"Chennai (Sriperumbudur plant)",ta:"சென்னை (ஸ்ரீபெரும்புதூர் ஆலை)"},founded:1996,status:"active",listed:{en:"NSE: HYUNDAI",ta:"NSE: HYUNDAI"},group:{en:"Hyundai Motor Company, South Korea",ta:"ஹூண்டாய் மோட்டார் நிறுவனம், தென் கொரியா"},site:"https://www.hyundai.com/in",
  about:{en:"Indian arm of the South Korean carmaker, with its main plant near Chennai.",ta:"தென் கொரிய கார் நிறுவனத்தின் இந்தியப் பிரிவு; இதன் முக்கிய ஆலை சென்னை அருகே உள்ளது."},figures:[]},
 {num:2007,slug:"sun-tv-network",type:"service",scope:"tn",sector:"media",name:{en:"Sun TV Network",ta:"சன் டிவி நெட்வொர்க்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1993,status:"active",listed:{en:"NSE: SUNTV",ta:"NSE: SUNTV"},site:"https://www.suntv.in",
  about:{en:"Television network with channels in Tamil and other South Indian languages.",ta:"தமிழ் உள்ளிட்ட தென்னிந்திய மொழிகளில் அலைவரிசைகளைக் கொண்ட தொலைக்காட்சி நிறுவனம்."},figures:[]},
 {num:2008,slug:"gem-granites",type:"product",scope:"tn",sector:"mining",name:{en:"Gem Granites",ta:"ஜெம் கிரானைட்ஸ்"},hq:{en:"Chennai",ta:"சென்னை"},founded:1982,status:"active",listed:{en:"Private, not listed",ta:"தனியார், பங்குச் சந்தையில் இல்லை"},
  about:{en:"Granite exporter. Its founder, R. Veeramani, is accused in POCSO cases that 1value follows. The company itself is not named as an accused in those cases.",ta:"கிரானைட் ஏற்றுமதி நிறுவனம். இதன் நிறுவனர் ஆர். வீரமணி, 1value பின்தொடரும் போக்சோ வழக்குகளில் குற்றம் சாட்டப்பட்டுள்ளார். அந்த வழக்குகளில் நிறுவனம் குற்றம் சாட்டப்பட்டதாகக் குறிப்பிடப்படவில்லை."},
  figures:[{fy:"FY2025",basis:{en:"From company filings, as reported",ta:"நிறுவனத் தாக்கல்களிலிருந்து, வெளியான செய்தியின்படி"},revenue:14,profit:0.42,sources:[{n:"Newslaundry",u:"https://www.newslaundry.com/2026/09/26/from-granite-pioneer-to-pocso-accused-the-unravelling-of-mining-baron-r-veeramani"}]}],
  stories:["veeramani-pocso"]},
 {num:2009,slug:"freshworks",type:"product",scope:"tn",sector:"software",name:{en:"Freshworks",ta:"ஃப்ரெஷ்வொர்க்ஸ்"},hq:{en:"San Mateo, USA (started in Chennai)",ta:"சான் மேட்டியோ, அமெரிக்கா (சென்னையில் தொடங்கியது)"},founded:2010,status:"active",listed:{en:"NASDAQ: FRSH",ta:"NASDAQ: FRSH"},site:"https://www.freshworks.com",
  about:{en:"Customer service and IT software company, started in Chennai.",ta:"சென்னையில் தொடங்கிய வாடிக்கையாளர் சேவை, தகவல் தொழில்நுட்ப மென்பொருள் நிறுவனம்."},figures:[]},
 {num:2010,slug:"indian-bank",type:"service",scope:"tn",sector:"finance",name:{en:"Indian Bank",ta:"இந்தியன் வங்கி"},hq:{en:"Chennai",ta:"சென்னை"},founded:1907,status:"active",listed:{en:"NSE: INDIANB",ta:"NSE: INDIANB"},site:"https://www.indianbank.in",
  about:{en:"Public sector bank owned mainly by the Government of India.",ta:"பெரும்பாலும் இந்திய அரசுக்குச் சொந்தமான பொதுத்துறை வங்கி."},figures:[]},

 {num:2011,slug:"tata-consultancy-services",type:"service",scope:"national",sector:"software",name:{en:"Tata Consultancy Services (TCS)",ta:"டாடா கன்சல்டன்சி சர்வீசஸ் (டிசிஎஸ்)"},hq:{en:"Mumbai",ta:"மும்பை"},founded:1968,status:"active",listed:{en:"NSE: TCS",ta:"NSE: TCS"},group:{en:"Tata group",ta:"டாடா குழுமம்"},site:"https://www.tcs.com",
  about:{en:"India's largest IT services exporter.",ta:"இந்தியாவின் மிகப்பெரிய தகவல் தொழில்நுட்பச் சேவை ஏற்றுமதி நிறுவனம்."},
  figures:[{fy:"FY2026",basis:{en:"Consolidated",ta:"ஒருங்கிணைந்தது"},revenue:267021,profit:49210,employees:584519,sources:[{n:"TCS press release",u:"https://www.tcs.com/content/dam/tcs/investor-relations/financial-statements/2025-26/q4/IFRS/Press%20Release%20-%20USD.pdf"},{n:"Deccan Herald",u:"https://www.deccanherald.com/business/companies/tcs-q4-net-profit-jumps-1222-to-rs-13718-crore-3961962"}]}]},
 {num:2012,slug:"infosys",type:"service",scope:"national",sector:"software",name:{en:"Infosys",ta:"இன்ஃபோசிஸ்"},hq:{en:"Bengaluru",ta:"பெங்களூரு"},founded:1981,status:"active",listed:{en:"NSE: INFY",ta:"NSE: INFY"},site:"https://www.infosys.com",
  about:{en:"IT services and consulting company.",ta:"தகவல் தொழில்நுட்பச் சேவை, ஆலோசனை நிறுவனம்."},
  figures:[{fy:"FY2026",basis:{en:"Consolidated",ta:"ஒருங்கிணைந்தது"},revenue:178650,profit:29440,sources:[{n:"Infosys annual report",u:"https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/2025-26/business-highlights.pdf"},{n:"ThePrint (PTI)",u:"https://theprint.in/economy/infosys-q4-net-profit-rises-20-8-pc-to-rs-8501-crore/2912426/"}]}]},
 {num:2013,slug:"reliance-industries",type:"product",scope:"national",sector:"energy",name:{en:"Reliance Industries",ta:"ரிலையன்ஸ் இண்டஸ்ட்ரீஸ்"},hq:{en:"Mumbai",ta:"மும்பை"},status:"active",listed:{en:"NSE: RELIANCE",ta:"NSE: RELIANCE"},site:"https://www.ril.com",
  about:{en:"Conglomerate in oil to chemicals, telecom (Jio), retail and media.",ta:"எண்ணெய், ரசாயனம், தொலைத்தொடர்பு (ஜியோ), சில்லறை வணிகம், ஊடகம் எனப் பல துறைகளில் இயங்கும் நிறுவனம்."},
  figures:[{fy:"FY2026",basis:{en:"Consolidated. Revenue here is the value of sales and services",ta:"ஒருங்கிணைந்தது. வருவாய் என்பது விற்பனை மற்றும் சேவைகளின் மதிப்பு"},revenue:1175919,profit:95754,sources:[{n:"RIL annual report",u:"https://www.ril.com/ar2025-26/pdf/05_RIL IR 2025-26_BR_270526.pdf"},{n:"Free Press Journal",u:"https://www.freepressjournal.in/business/reliance-industries-posts-record-fy26-financials-capex-tops-144-lakh-crore"}]}]},
 {num:2014,slug:"adani-enterprises",type:"service",scope:"national",sector:"energy",name:{en:"Adani Enterprises",ta:"அதானி எண்டர்பிரைசஸ்"},hq:{en:"Ahmedabad",ta:"அகமதாபாத்"},founded:1988,status:"active",listed:{en:"NSE: ADANIENT",ta:"NSE: ADANIENT"},group:{en:"Adani group",ta:"அதானி குழுமம்"},site:"https://www.adanienterprises.com",
  about:{en:"Flagship company of the Adani group, in airports, roads, mining and new energy.",ta:"அதானி குழுமத்தின் முதன்மை நிறுவனம்; விமான நிலையங்கள், சாலைகள், சுரங்கம், புதிய எரிசக்தி."},figures:[]},
 {num:2015,slug:"wipro",type:"service",scope:"national",sector:"software",name:{en:"Wipro",ta:"விப்ரோ"},hq:{en:"Bengaluru",ta:"பெங்களூரு"},founded:1945,status:"active",listed:{en:"NSE: WIPRO",ta:"NSE: WIPRO"},site:"https://www.wipro.com",
  about:{en:"IT services company that began as a vegetable oil maker.",ta:"தாவர எண்ணெய் தயாரிப்பாளராகத் தொடங்கிய தகவல் தொழில்நுட்பச் சேவை நிறுவனம்."},figures:[]},
 {num:2016,slug:"hcltech",type:"service",scope:"national",sector:"software",name:{en:"HCLTech",ta:"எச்சிஎல்டெக்"},hq:{en:"Noida",ta:"நொய்டா"},status:"active",listed:{en:"NSE: HCLTECH",ta:"NSE: HCLTECH"},site:"https://www.hcltech.com",
  about:{en:"IT services company founded by Shiv Nadar, who is from Tamil Nadu.",ta:"தமிழ்நாட்டைச் சேர்ந்த ஷிவ் நாடார் நிறுவிய தகவல் தொழில்நுட்பச் சேவை நிறுவனம்."},figures:[]},
 {num:2017,slug:"larsen-and-toubro",type:"service",scope:"national",sector:"engineering",name:{en:"Larsen & Toubro",ta:"லார்சன் அண்ட் டூப்ரோ"},hq:{en:"Mumbai",ta:"மும்பை"},founded:1938,status:"active",listed:{en:"NSE: LT",ta:"NSE: LT"},site:"https://www.larsentoubro.com",
  about:{en:"Engineering and construction company with a large campus in Chennai.",ta:"சென்னையில் பெரிய வளாகம் கொண்ட பொறியியல், கட்டுமான நிறுவனம்."},figures:[]},
 {num:2018,slug:"byjus",type:"product",scope:"national",sector:"edtech",name:{en:"Byju's (Think and Learn)",ta:"பைஜூஸ் (திங்க் அண்ட் லேர்ன்)"},hq:{en:"Bengaluru",ta:"பெங்களூரு"},founded:2011,status:"check",listed:{en:"Private, not listed",ta:"தனியார், பங்குச் சந்தையில் இல்லை"},
  about:{en:"Education app company that went through insolvency proceedings from 2024. Its current status is being checked.",ta:"2024 முதல் திவால் நடவடிக்கைகளைச் சந்தித்த கல்விச் செயலி நிறுவனம். தற்போதைய நிலை சரிபார்க்கப்படுகிறது."},figures:[]},
 {num:2019,slug:"paytm",type:"service",scope:"national",sector:"finance",name:{en:"Paytm (One 97 Communications)",ta:"பேடிஎம் (ஒன் 97 கம்யூனிகேஷன்ஸ்)"},hq:{en:"Noida",ta:"நொய்டா"},founded:2000,status:"active",listed:{en:"NSE: PAYTM",ta:"NSE: PAYTM"},site:"https://paytm.com",
  about:{en:"Digital payments and financial services company.",ta:"டிஜிட்டல் பணப்பரிமாற்ற, நிதிச் சேவை நிறுவனம்."},figures:[]},
 {num:2020,slug:"ola-electric",type:"product",scope:"national",sector:"auto",name:{en:"Ola Electric",ta:"ஓலா எலக்ட்ரிக்"},hq:{en:"Bengaluru (factory in Krishnagiri, Tamil Nadu)",ta:"பெங்களூரு (தொழிற்சாலை: கிருஷ்ணகிரி, தமிழ்நாடு)"},founded:2017,status:"active",listed:{en:"NSE: OLAELEC",ta:"NSE: OLAELEC"},site:"https://www.olaelectric.com",
  about:{en:"Electric scooter maker with its main factory in Krishnagiri district.",ta:"கிருஷ்ணகிரி மாவட்டத்தில் முக்கியத் தொழிற்சாலை கொண்ட மின்சார ஸ்கூட்டர் தயாரிப்பாளர்."},figures:[]},

 {num:2021,slug:"apple",type:"product",scope:"world",sector:"electronics",name:{en:"Apple",ta:"ஆப்பிள்"},hq:{en:"Cupertino, USA",ta:"குப்பர்டினோ, அமெரிக்கா"},founded:1976,status:"active",listed:{en:"NASDAQ: AAPL",ta:"NASDAQ: AAPL"},site:"https://www.apple.com",
  about:{en:"iPhone maker. Many iPhones sold worldwide are now assembled in Tamil Nadu by its suppliers.",ta:"ஐபோன் தயாரிப்பாளர். உலகில் விற்கப்படும் பல ஐபோன்கள் இப்போது தமிழ்நாட்டில் அதன் விநியோக நிறுவனங்களால் அசெம்பிள் செய்யப்படுகின்றன."},figures:[]},
 {num:2022,slug:"foxconn",type:"service",scope:"world",sector:"electronics",name:{en:"Foxconn (Hon Hai Precision)",ta:"ஃபாக்ஸ்கான் (ஹான் ஹை பிரிசிஷன்)"},hq:{en:"New Taipei, Taiwan",ta:"நியூ தைபே, தைவான்"},founded:1974,status:"active",listed:{en:"Taiwan Stock Exchange: 2317",ta:"தைவான் பங்குச் சந்தை: 2317"},site:"https://www.foxconn.com",
  about:{en:"Contract electronics maker with a large iPhone plant at Sriperumbudur near Chennai.",ta:"சென்னை அருகே ஸ்ரீபெரும்புதூரில் பெரிய ஐபோன் ஆலை கொண்ட ஒப்பந்த மின்னணு உற்பத்தி நிறுவனம்."},figures:[]},
 {num:2023,slug:"alphabet-google",type:"product",scope:"world",sector:"internet",name:{en:"Alphabet (Google)",ta:"ஆல்பபெட் (கூகுள்)"},hq:{en:"Mountain View, USA",ta:"மவுண்டன் வியூ, அமெரிக்கா"},founded:1998,status:"active",listed:{en:"NASDAQ: GOOGL",ta:"NASDAQ: GOOGL"},site:"https://abc.xyz",
  about:{en:"Owner of Google search, YouTube and Android.",ta:"கூகுள் தேடல், யூடியூப், ஆண்ட்ராய்டு ஆகியவற்றின் உரிமையாளர்."},figures:[]},
 {num:2024,slug:"microsoft",type:"product",scope:"world",sector:"software",name:{en:"Microsoft",ta:"மைக்ரோசாஃப்ட்"},hq:{en:"Redmond, USA",ta:"ரெட்மண்ட், அமெரிக்கா"},founded:1975,status:"active",listed:{en:"NASDAQ: MSFT",ta:"NASDAQ: MSFT"},site:"https://www.microsoft.com",
  about:{en:"Maker of Windows, Office and the Azure cloud.",ta:"விண்டோஸ், ஆஃபீஸ், அஸூர் கிளவுட் ஆகியவற்றின் தயாரிப்பாளர்."},figures:[]},
 {num:2025,slug:"amazon",type:"service",scope:"world",sector:"internet",name:{en:"Amazon",ta:"அமேசான்"},hq:{en:"Seattle, USA",ta:"சியாட்டில், அமெரிக்கா"},founded:1994,status:"active",listed:{en:"NASDAQ: AMZN",ta:"NASDAQ: AMZN"},site:"https://www.amazon.com",
  about:{en:"Online retailer and cloud company (AWS).",ta:"இணைய வணிக, கிளவுட் (AWS) நிறுவனம்."},figures:[]},
 {num:2026,slug:"samsung-electronics",type:"product",scope:"world",sector:"electronics",name:{en:"Samsung Electronics",ta:"சாம்சங் எலக்ட்ரானிக்ஸ்"},hq:{en:"Suwon, South Korea",ta:"சுவோன், தென் கொரியா"},founded:1969,status:"active",listed:{en:"Korea Exchange: 005930",ta:"கொரியா பங்குச் சந்தை: 005930"},site:"https://www.samsung.com",
  about:{en:"Electronics maker with a factory at Sriperumbudur near Chennai.",ta:"சென்னை அருகே ஸ்ரீபெரும்புதூரில் தொழிற்சாலை கொண்ட மின்னணு நிறுவனம்."},figures:[]},
 {num:2027,slug:"tesla",type:"product",scope:"world",sector:"auto",name:{en:"Tesla",ta:"டெஸ்லா"},hq:{en:"Austin, USA",ta:"ஆஸ்டின், அமெரிக்கா"},founded:2003,status:"active",listed:{en:"NASDAQ: TSLA",ta:"NASDAQ: TSLA"},site:"https://www.tesla.com",
  about:{en:"Electric car and battery company.",ta:"மின்சார கார், பேட்டரி நிறுவனம்."},figures:[]}
];
