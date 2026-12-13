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
  id:"anbil-mahesh-school-approvals-case", photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Chennai_High_Court_(6708463015).jpg",alt:{en:"Exterior of the Madras High Court building in Chennai"},caption:{en:"The Madras High Court. This archive photograph shows the court building, not a hearing or event in the Anbil Mahesh case."},date:"2011-11-24",credit:"Aleksandr Zykov",link:"https://commons.wikimedia.org/wiki/File:Chennai_High_Court_(6708463015).jpg",license:"CC BY-SA 2.0",licenseLink:"https://creativecommons.org/licenses/by-sa/2.0/"}], added:"2026-12-07", uid:"TN-2026-028", slug:"anbil-mahesh-private-school-approvals-case", scope:"tn", district:"chennai", status:"court", court:"mhc",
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
  id:"kn-nehru-ed-material-fir", photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/A_building_in_Chennai.JPG",alt:{en:"Madras High Court building in Chennai"},caption:{en:"The Madras High Court, which directed the DVAC to register a case. Archive photograph; not an image of the proceedings."},date:"2011",credit:"Milei.vencel",link:"https://commons.wikimedia.org/wiki/File:A_building_in_Chennai.JPG",license:"CC BY-SA 3.0",licenseLink:"https://creativecommons.org/licenses/by-sa/3.0/"}], added:"2026-12-07", uid:"TN-2026-009", slug:"kn-nehru-dvac-fir-ed-material", scope:"tn", district:"tiruchirappalli", status:"ongoing",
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
  id:"ponmudy-red-sand-appeal", photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/04High_Court_Madras.jpg",alt:{en:"Historic photograph of the Madras High Court building"},caption:{en:"Historic 1913 photograph of the Madras High Court. Used as an archival court image; it does not depict the Villupuram trial or current appeal hearing."},date:"1913",credit:"W.A. Cross",link:"https://commons.wikimedia.org/wiki/File:04High_Court_Madras.jpg",license:"Public domain in India and the United States",licenseLink:"https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/India"}], added:"2026-12-07", uid:"TN-2026-010", slug:"ponmudy-red-sand-quarrying-case-appeal", scope:"tn", district:"villupuram", status:"court", court:"mhc",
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
  id:"tasmac-ed-case", photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/TASMAC_bar.JPG",alt:{en:"A TASMAC bar in Kavundampalayam, Coimbatore"},caption:{en:"A TASMAC bar in Kavundampalayam, Coimbatore, photographed in 2010. This is an illustrative image of a TASMAC outlet, not the Chennai headquarters or an outlet searched by the ED."},date:"2010-06-03",credit:"Sodabottle",link:"https://commons.wikimedia.org/wiki/File:TASMAC_bar.JPG",license:"CC BY-SA 3.0",licenseLink:"https://creativecommons.org/licenses/by-sa/3.0/"}], added:"2026-12-07", uid:"TN-2026-011", slug:"tasmac-ed-money-laundering-case-supreme-court-stay", scope:"tn", district:"statewide", status:"court", court:"sc",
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
  id:"vijay-perambur-election-petition", photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/04High_Court_Madras.jpg",alt:{en:"Historic photograph of the Madras High Court building"},caption:{en:"Historic 1913 photograph of the Madras High Court, where the Perambur election petitions are being heard. Archival building photograph, not a picture of the current proceedings."},date:"1913",credit:"W.A. Cross",link:"https://commons.wikimedia.org/wiki/File:04High_Court_Madras.jpg",license:"Public domain in India and the United States",licenseLink:"https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/India"}], added:"2026-12-07", uid:"TN-2026-012", slug:"vijay-perambur-election-petition", scope:"tn", district:"chennai", status:"court", court:"mhc",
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
