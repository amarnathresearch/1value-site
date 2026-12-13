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
  ieCourtDec11:{n:"LiveLaw — High Court reiterates live-capture direction and cautions against external pressure (11 December 2026)",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-t37-tiger-escape-no-external-pressure-on-forest-department-562144"},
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
  title:{en:"Vandalur tiger escape: T37 recaptured alive; security inquiry pending"},
  summary:{en:"A 12-year-old male tiger, identified as T37 or GFD-22, escaped from the Wildlife Rescue and Rehabilitation Centre at Arignar Anna Zoological Park, Vandalur, on 5 December 2026. The tiger had been captured in Gudalur in September after two fatal human-wildlife encounters were reported there in August; a technical assessment found its worn canine teeth and physical condition made release into the wild unsuitable. On 8 December, the Madras High Court directed authorities to prioritise tranquilisation and live capture after an earlier written hunting authorisation was challenged. Forest officials recaptured the tiger alive on 13 December. The Forest Minister announced a detailed review of the escape and a comprehensive security upgrade at the centre. A senior Forest Department official said the tiger would remain at the rescue and rehabilitation centre and would not be displayed to visitors. The immediate search has ended, but the security inquiry and long-term care arrangements remain to be followed."},
  photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/A_tiger_in_Vandalur_zoo.jpg",alt:{en:"Archive photograph of a tiger at Arignar Anna Zoological Park, Vandalur; not T37."},caption:{en:"Archive photograph taken at Vandalur Zoo on 31 March 2013. Illustrative only — this is not T37 and does not depict the December 2026 recapture."},date:"2013-03-31",credit:"Lakshmi Narasimhan",link:"https://commons.wikimedia.org/wiki/File:A_tiger_in_Vandalur_zoo.jpg",license:"CC BY-SA 4.0",licenseLink:"https://creativecommons.org/licenses/by-sa/4.0/"}],
  notice:{en:"The tiger is identified in reports as T37 / GFD-22. It was captured in Gudalur after two fatal human-wildlife encounters in August 2026; the circumstances of those encounters and the animal's classification should not be overstated. The 8 December hunting permission was a written authorisation by the Principal Chief Conservator of Forests and Chief Wildlife Warden following a request from the zoo director. The Madras High Court then passed an interim direction prioritising tranquilisation and live capture. This is not a blanket ruling that lethal action can never be taken: the Court said extreme steps could be considered only in inevitable circumstances. Reports about damaged enclosure latches and a possibly unsecured gate are preliminary accounts, not final findings."},
  nextStepText:{en:"The immediate search ended with T37 recaptured alive on 13 December 2026. Follow the Forest Department inquiry into how the tiger escaped, the promised security upgrades at the rescue centre, veterinary monitoring and the long-term care arrangements. A senior Forest Department official said the tiger would remain at the centre and would not be displayed. Add any further court directions or findings only when confirmed by an order or an attributable official statement."},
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
      sources:[VANDALUR_S.ieRoad,VANDALUR_S.nie,VANDALUR_S.ptI]},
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
      sources:[{n:"Dynamite News",u:"https://dynamitenews.com/national/dmk-leader-slams-tamil-nadu-govt-over-escaped-vandalur-tiger-seeks-transparency-in-investment-claims"}]},
    {n:11,date:"2026-12-11",type:"court",person:"mhc",
      text:{en:"After forest teams tranquillise T37, the tiger runs into dense vegetation and is not immediately secured. The Madras High Court reiterates that the animal must be captured alive, cautions against external pressure on the Forest Department and lists the matter for the following week."},
      sources:[VANDALUR_S.ieCapture,VANDALUR_S.ieCourtDec11]},
    {n:12,date:"2026-12-13",type:"event",person:"vandalur_forest",mentions:["vandalur_ranjith","vandalur_aazp"],
      text:{en:"Forest officials recapture T37 (GFD-22) alive, ending the search that began after the tiger escaped from the Vandalur rescue centre on 5 December. The Forest Minister confirms the capture and says a detailed review of the escape will be conducted and security at the centre comprehensively upgraded. A senior Forest Department official says the tiger will remain at the rescue and rehabilitation centre and will not be shifted to a public-display enclosure. Reports say the animal was in good health and would remain under veterinary observation."},
      sources:[{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/13/after-nine-days-of-elusive-moves-vandalur-zoos-escaped-tiger-captured-alive"},{n:"Reuters",u:"https://www.reuters.com/business/environment/tiger-that-escaped-indian-zoo-safely-recaptured-forest-minister-says-2026-12-13/"},{n:"Hindustan Times",u:"https://www.hindustantimes.com/india-news/recaptured-chennai-tiger-t37-won-t-be-exhibited-in-zoo-to-remain-at-rescue-centre-for-life-forest-department-official-101797143710529.html"},{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2026/12/13/vandalur-tiger-recaptured-alive-after-days-long-search-animal-in-good-health.amp.html"}]}
  ],
  questions:[
    {status:"open",q:{en:"What did post-capture veterinary monitoring establish about T37 condition?"}},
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
