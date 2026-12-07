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
  wiki:{n:"Wikipedia (background)",u:"https://en.wikipedia.org/wiki/Chemmani_mass_graves"}
};
STORIES.push({
  id:"chemmani-mass-grave", added:"2026-12-07", uid:"WD-2026-001", slug:"chemmani-mass-grave-jaffna-sri-lanka", scope:"world", place:{en:"Jaffna, Sri Lanka"}, status:"court", court:"foreign",
  nextStepText:{en:"Forensic examination of the adult remains runs from 7 to 17 December 2026. The Jaffna Magistrate's Court sits on 14 December to decide the next steps."},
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
    sources:[H6_4.tgDec,H6_4.lnDec]}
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
