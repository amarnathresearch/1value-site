/* ---------- Batch h2: TN-2026-013 to TN-2026-017 ---------- */

Object.assign(DISTRICTS, {
  kallakurichi:{en:"Kallakurichi"},
  pudukkottai:{en:"Pudukkottai"}
});

Object.assign(PEOPLE, {
  h2_mayawati:{num:1150,slug:"mayawati",kind:"politician",name:{en:"Mayawati"},detail:{en:"BSP national president, former Chief Minister of Uttar Pradesh"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mayawati.jpg","credit":"Ministry of Parliamentary Affairs, Government of India","license":"GODL-India","link":"https://commons.wikimedia.org/wiki/File:Mayawati.jpg"}},
  h2_vaiko:{num:1152,slug:"vaiko",kind:"politician",name:{en:"Vaiko"},detail:{en:"MDMK general secretary"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vaiko.jpg","credit":"Rajsankar","license":"CC BY-SA 4.0","link":"https://commons.wikimedia.org/wiki/File:Vaiko.jpg"}},
  h2_thirumavalavan:{num:1153,slug:"thol-thirumavalavan",kind:"politician",name:{en:"Thol. Thirumavalavan"},detail:{en:"VCK president"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dr_Thiruma_Phd.png","credit":"Satrainbox","license":"CC0 1.0","link":"https://commons.wikimedia.org/wiki/File:Dr_Thiruma_Phd.png"}}
});

/* ---------- Story TN-2026-013: Kallakurichi hooch tragedy ---------- */
var H2_1 = {
  dd25:{n:"DD News",u:"https://ddnews.gov.in/en/tamil-nadu-25-dead-and-over-60-hospitalised-in-kallakurichi-after-consuming-illicit-liqour/"},
  dd47:{n:"DD News",u:"https://ddnews.gov.in/en/tamil-nadu-illicit-liquor-case-death-toll-reaches-47-three-accused-sent-to-15-day-judicial-custody/"},
  dtNoCbi:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/kallakurichi-hooch-tragedy-dmk-government-rejects-opposition-demand-for-cbi-probe-791472"},
  dhCbiDemand:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/tamil-nadu/tamil-nadu-hooch-tragedy-aiadmk-bjp-demand-cbi-probe-3078929"},
  dtAssembly:{n:"DT Next",u:"https://dtnext.in/news/tamilnadu/aiadmk-unable-to-get-over-lok-sabha-poll-whitewash-says-stalin-asks-how-eps-can-seek-cbi-probe-into-kallakurichi-hooch-tragedy-791891"},
  tnmAct:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/after-kallakurichi-tragedy-tamil-nadu-govt-amends-prohibition-act"},
  llCbi:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-cbi-probe-kallakurichi-hooch-tragedy-275732"},
  sfCbi:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/madras-hc-pulls-up-dmk-over-kallakurichi-hooch-tragedy-transfers-probe-to-cbi/"},
  dhSc:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fkallakurichi-hooch-tragedy-supreme-court-dismisses-tn-govts-plea-paves-way-for-cbi-probe-3321796"},
  dtGoondas:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-revokes-goondas-act-slapped-on-kallakurichi-hooch-tragedy-accused-818205"},
  ntCbiField:{n:"News Today",u:"https://newstodaynet.com/2025/01/23/cbi-begins-investigation-into-kallakurichi-hooch-tragedy/"},
  tjBail:{n:"Tamil Janam",u:"https://tamiljanam.com/91377242/"},
  ntCbiJune:{n:"News Today",u:"https://newstodaynet.com/2025/06/27/cbi-speeds-up-probe-into-kallakurichi-hooch-tragedy-case/"},
  etvReport:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/kallakurichi-hooch-tragedy-gokuldas-commission-blames-official-negligence-recommends-action-against-police-revnue-and-prohibition-officers-enn26090806793"},
  tnmReport:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/cordial-and-illegal-nexus-commission-for-kallakurichi-hooch-tragedy-indicts-cops-and-govt-officials"},
  sfReport:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/kallakurichi-hooch-tragedy-gokuldas-commission-recommends-departmental-action-against-officials/"}
};
STORIES.push({
  id:"kallakurichi-hooch-tragedy", added:"2026-12-07", uid:"TN-2026-013", slug:"kallakurichi-hooch-tragedy-2024", scope:"tn", district:"kallakurichi", status:"ongoing",
  nextStepText:{en:"The CBI is investigating. No CBI chargesheet has been reported so far. The government has said it will act on the Gokuldas Commission's recommendations."},
  title:{en:"Kallakurichi hooch tragedy: CBI probe, a commission report and promised action against officials"},
  summary:{en:"In June 2024, people in and around Karunapuram in Kallakurichi district died after drinking illicit liquor mixed with methanol. The Justice B. Gokuldas Commission later put the toll at 70, with 161 more people affected. The DMK government gave the case to the CB-CID and refused a CBI probe, but the Madras High Court moved the case to the CBI in November 2024, and the Supreme Court upheld that order. The commission's report, tabled in the Assembly in September 2026, blamed officials of the police, prohibition and revenue departments. No CBI chargesheet has been reported yet."},
  photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/KallakurichiBusStand.jpg",alt:{en:"Kallakurichi bus stand, photographed in 2012"},caption:{en:"Kallakurichi town bus stand. This is a location-context photograph; it does not depict Karunapuram, the victims or the 2024 tragedy."},date:"2012-06-07",credit:"Sudhanfriends",link:"https://commons.wikimedia.org/wiki/File:KallakurichiBusStand.jpg",license:"CC BY-SA 3.0",licenseLink:"https://creativecommons.org/licenses/by-sa/3.0/"}],
  updates:[
   {n:1,date:"2024-06-20",type:"event",person:"stalin",
    text:{en:"At least 25 people are reported dead and more than 60 are in hospital after drinking illicit liquor in Kallakurichi. Chief Minister M.K. Stalin says those involved have been arrested and action has been taken against officials who failed to stop the sale."},
    sources:[H2_1.dd25]},
   {n:2,date:"2024-06-21",type:"event",person:"stalin",mentions:["annamalai"],
    text:{en:"With the toll at 47, Stalin announces ₹10 lakh for the family of each person who died and ₹50,000 for those in treatment, and sets up a one-man inquiry led by retired High Court judge B. Gokuldas. Three accused are sent to judicial custody. BJP state president K. Annamalai asks Union Home Minister Amit Shah for a CBI probe."},
    sources:[H2_1.dd47]},
   {n:3,date:"2024-06-23",type:"reaction",person:"regupathy",role:{en:"Law Minister, DMK"},
    text:{en:"The government rejects the opposition's demand for a CBI probe. Law Minister S. Regupathy says the government is transparent and the earlier AIADMK government did not order a CBI probe in a similar case either."},
    sources:[H2_1.dtNoCbi]},
   {n:4,date:"2024-06-24",type:"reaction",person:"eps",role:{en:"Leader of the Opposition, AIADMK"},mentions:["annamalai","tamilisai"],
    text:{en:"Edappadi K. Palaniswami says he has no faith in the CB-CID inquiry, seeks a CBI probe and asks the Chief Minister to resign, taking moral responsibility. Annamalai and Tamilisai Soundararajan meet the Governor with the same demand. The toll reaches 57."},
    sources:[H2_1.dhCbiDemand]},
   {n:5,date:"2024-06-25",type:"reaction",person:"stalin",mentions:["eps"],role:{en:"Chief Minister, DMK"},
    text:{en:"AIADMK members are evicted from the Assembly after protests over the tragedy and suspended for a day. Stalin says the AIADMK is trying to divert attention after its Lok Sabha defeat and questions Palaniswami's demand for a CBI probe."},
    sources:[H2_1.dtAssembly]},
   {n:6,date:"2024-06-29",type:"document",
    text:{en:"The Assembly passes an amendment to the Tamil Nadu Prohibition Act, 1937. Where illicit liquor causes deaths, those involved face life imprisonment and a fine of at least ₹10 lakh. Minister S. Muthusamy, who moved the Bill, says the old penalties were too weak to deter offenders."},
    sources:[H2_1.tnmAct]},
   {n:7,date:"2024-11-20",type:"court",person:"mhc",mentions:["cbi","cbcid","regupathy"],
    text:{en:"A bench of Justices D. Krishnakumar and P.B. Balaji moves the probe from the CB-CID to the CBI on petitions including one by the AIADMK, and criticises the state for failing to watch illicit liquor sales despite earlier tragedies. The state had argued that the CB-CID had arrested 24 people and traced the methanol source. Law Minister Regupathy says the government will consult experts about an appeal."},
    result:{en:"Probe transferred to the CBI. The CB-CID must hand over its files."},
    sources:[H2_1.llCbi,H2_1.sfCbi]},
   {n:8,date:"2024-12-17",type:"court",person:"sc",
    text:{en:"Justices J.B. Pardiwala and R. Mahadevan dismiss the Tamil Nadu government's appeal against the CBI transfer, saying the case has links to Puducherry and other places and there is no reason to interfere with the High Court's order."},
    sources:[H2_1.dhSc]},
   {n:9,date:"2025-01-06",type:"court",person:"mhc",
    text:{en:"As reported on this date, a bench of Justices S.M. Subramaniam and N. Jothiraman quashes Goondas Act detention orders against some of the accused sellers. The court remarks that the people arrested were small players and that the real culprits are well-connected people who worked with officials."},
    sources:[H2_1.dtGoondas]},
   {n:10,date:"2025-01-21",type:"event",person:"cbi",
    text:{en:"A 10-member CBI team begins field inquiries in the affected villages, including the house where the liquor was reportedly sold."},
    sources:[H2_1.ntCbiField]},
   {n:11,date:"2025-04-17",type:"court",person:"mhc",mentions:["cbi"],
    text:{en:"The High Court says it will decide bail pleas of two accused only after studying a report filed by the CBI. Reports say 21 people are under arrest."},
    sources:[H2_1.tjBail]},
   {n:12,date:"2025-06-27",type:"event",person:"cbi",
    text:{en:"The CBI is reported to be speeding up its probe into how the liquor was made and who supplied the methanol. No chargesheet is reported."},
    sources:[H2_1.ntCbiJune]},
   {n:13,date:"2026-09-08",type:"document",mentions:["vijay"],
    text:{en:"The Gokuldas Commission report is tabled in the Assembly. It finds that 70 people died and 161 were affected, and blames serious negligence by police, prohibition and revenue officials and a nexus between sellers and some officials. It recommends action against officials who served in the area from May 2023 to June 2024, more compensation, rehabilitation, and a phased move towards prohibition. The TVK government says it accepts the findings and has told departments to act."},
    sources:[H2_1.etvReport,H2_1.tnmReport,H2_1.sfReport]}
  ],
  questions:[
   {status:"open",q:{en:"When will the CBI file its chargesheet, and will it name any officials?"}},
   {status:"open",q:{en:"What action has been taken against the officials named by the Gokuldas Commission?"}},
   {status:"open",q:{en:"Has the extra compensation recommended by the commission been paid?"}}
  ],
  promises:[
   {by:"stalin",announced:"2024-06-21",status:"done",what:{en:"₹10 lakh for each family of the dead and ₹50,000 for each person treated"},note:{en:"The commission's report says these amounts were paid to 70 families and 161 affected people."}},
   {by:"stalin",announced:"2024-06-29",status:"done",what:{en:"Tougher law against illicit liquor"},note:{en:"The Prohibition Act was amended to allow life imprisonment where deaths occur."}},
   {by:"vijay",announced:"2026-09-08",status:"pending",what:{en:"Act on the Gokuldas Commission's recommendations, including action against officials"},note:{en:"No action against named officials has been reported yet."}}
  ],
  documents:[
   {date:"2024-11-20",url:H2_1.llCbi.u,title:{en:"High Court order moving the probe to the CBI (report by LiveLaw)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-014: Vengaivayal water tank case ----------
   Caste-sensitive: neutral wording. The three accused are accused, not convicted. */
var H2_2 = {
  tnmCbcid:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/faeces-mixed-dalits-drinking-water-tamil-nadu-probe-transferred-cb-cid-171991"},
  tnmJudge:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/madras-hc-appoints-retired-judge-probe-vengavayal-caste-crime-176489"},
  llChg:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-vengaivayal-human-feces-in-water-tank-chargesheet-by-cbcid-281927"},
  sf:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/vengaivayal-water-tank-case-from-suspected-caste-crime-to-alleged-personal-motive/"},
  dhReact:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fvengaivayal-case-tamil-nadu-govt-backs-cb-cid-probe-bjp-demands-cbi-probe-3372970"},
  dtVijay:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnaduvengaivayal-vijay-joins-dmks-allies-in-rebuffing-cb-cids-findings-urges-for-hc-monitored-sit-probe-820680"},
  dtTransfer:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/no-motive-under-scst-act-vengaivayal-case-transferred-from-special-court-821604"},
  dtBail:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/bail-to-three-accused-of-vengaivayal-issue-825898"},
  etvBoycott:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/state/tamil-nadu-assembly-elections-2026-scheduled-caste-villagers-of-vengaivayal-boycott-polls-over-lack-of-justice-in-water-contamination-case-enn26042401301"},
  dtNoCbi:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/madras-hc-dismisses-plea-seeking-cbi-probe-into-vengaivayal"}
};
STORIES.push({
  id:"vengaivayal-water-tank", added:"2026-12-07", uid:"TN-2026-014", slug:"vengaivayal-water-tank-case", scope:"tn", district:"pudukkottai", status:"court", court:"district",
  nextStepText:{en:"The case against three accused is before the Judicial Magistrate Court-II, Pudukkottai. No trial date has been reported."},
  title:{en:"Vengaivayal water tank case: chargesheet disputed, CBI plea rejected, villagers still seek a fresh probe"},
  summary:{en:"In December 2022, human excreta was found in an overhead drinking water tank that served Scheduled Caste families in Vengaivayal village, Pudukkottai district. The CB-CID took over the case in January 2023. In January 2025 it charged three men from the same colony, saying the motive was a personal dispute and not caste. Residents, several political parties and Vijay rejected that finding and asked for a CBI or court-monitored probe. In September 2026 the Madras High Court dismissed a plea for a CBI probe, and the case is with a magistrate court in Pudukkottai."},
  notice:{en:"The three men charged are accused, not convicted. 1value uses neutral wording on caste in this story."},
  photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Overhead_Water_Tank.jpg",alt:{en:"An overhead water tank, photographed in 2022"},caption:{en:"An overhead water tank used for water storage. This is a generic illustrative photograph and is not the Vengaivayal tank involved in the case."},date:"2022-04-13",credit:"Emeagi",link:"https://commons.wikimedia.org/wiki/File:Overhead_Water_Tank.jpg",license:"CC BY-SA 4.0",licenseLink:"https://creativecommons.org/licenses/by-sa/4.0/"}],
  updates:[
   {n:1,date:"2022-12-24",type:"event",
    text:{en:"Children from the Scheduled Caste colony in Vengaivayal fall ill and are taken to hospital. After doctors suspect contaminated water, residents find human excreta in the colony's drinking water tank. Police register a case against unknown persons under the SC/ST (Prevention of Atrocities) Act."},
    sources:[H2_2.tnmCbcid]},
   {n:2,date:"2023-01-14",type:"event",person:"cbcid",mentions:["stalin"],
    text:{en:"The DGP transfers the case to the CB-CID. Chief Minister M.K. Stalin had spoken about the case in the Assembly on 11 January, and police said they had questioned about 70 people."},
    sources:[H2_2.tnmCbcid]},
   {n:3,date:"2023-03-29",type:"court",person:"mhc",
    text:{en:"Hearing a public interest petition that sought a CBI probe, a bench of Acting Chief Justice T. Raja and Justice D. Bharatha Chakravarthy appoints retired judge M. Sathyanarayanan as a one-man commission to look into the case."},
    sources:[H2_2.tnmJudge]},
   {n:4,date:"2025-01-24",type:"court",person:"mhc",mentions:["cbcid"],
    text:{en:"The CB-CID tells the High Court it has charged three men from the same colony, saying the act came from personal enmity with the husband of the panchayat president. Petitioners seeking a CBI probe say the chargesheet leaves out offences under the SC/ST Act. The court gives them time to reply."},
    result:{en:"Adjourned to 27 March 2025."},
    sources:[H2_2.llChg,H2_2.sf]},
   {n:5,date:"2025-01-25",type:"reaction",person:"annamalai",mentions:["h2_thirumavalavan","vijay"],role:{en:"BJP state president"},
    text:{en:"The DMK government backs the CB-CID, which says it studied data from 87 mobile towers and nearly 400 witnesses. Annamalai seeks a CBI probe. VCK leader Thol. Thirumavalavan says he suspects three residents were implicated to close the case, and the CPI(M) calls the probe flawed. In the following days, TVK president Vijay asks for a special team supervised by the High Court."},
    sources:[H2_2.dhReact,H2_2.dtVijay]},
   {n:6,date:"2025-02-03",type:"court",
    text:{en:"The Pudukkottai special court for SC/ST cases transfers the case to the Judicial Magistrate Court-II, Pudukkottai, after the prosecution says there is no motive under the SC/ST Act because the accused and the affected families are from the same community."},
    sources:[H2_2.dtTransfer]},
   {n:7,date:"2025-03-11",type:"court",
    text:{en:"The Judicial Magistrate Court-II, Pudukkottai, grants bail to the three accused, who appear in court for the first time. They are told to return to collect copies of the chargesheet."},
    sources:[H2_2.dtBail]},
   {n:8,date:"2026-04-23",type:"event",
    text:{en:"During the Assembly election, voters in Vengaivayal boycott polling, hoist black flags and say justice has not been done. They ask for a fresh and impartial probe."},
    sources:[H2_2.etvBoycott]},
   {n:9,date:"2026-09-16",type:"court",person:"mhc",
    text:{en:"A Division Bench dismisses the plea to move the probe to the CBI, observing that the police have already acted and the CB-CID has filed its chargesheet before the trial court."},
    result:{en:"CBI probe refused."},
    sources:[H2_2.dtNoCbi]}
  ],
  questions:[
   {status:"open",q:{en:"When will the trial of the three accused begin in Pudukkottai?"}},
   {status:"open",q:{en:"What did the one-man commission of Justice M. Sathyanarayanan find, and has its report been made public?"}},
   {status:"open",q:{en:"Will the TVK government act on Vijay's 2025 call for a court-monitored special team, now that he is Chief Minister?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-01-24",url:H2_2.llChg.u,title:{en:"CB-CID tells the High Court about the chargesheet (report by LiveLaw)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-015: Murder of BSP leader K. Armstrong ---------- */
var H2_3 = {
  dhReact:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fbsp-chief-k-armstrongs-murder-opposition-says-law-order-has-sunk-in-tamil-nadu-3095333"},
  tnmMaya:{n:"The News Minute",u:"https://www.thenewsminute.com/news/mayawati-seeks-cbi-probe-into-armstrong-murder-case"},
  tnmHc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/madras-high-court-directs-cbi-to-investigate-bsp-leader-armstrongs-murder"},
  printSc:{n:"ThePrint (PTI)",u:"https://theprint.in/india/sc-stays-madras-hc-order-quashing-chargesheet-in-armstrong-murder-case/2761627/"},
  tnmSc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/supreme-court-stays-transfer-of-former-tn-bsp-head-armstrongs-murder-case-to-cbi"},
  dtBailCancel:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/madras-hc-cancels-bail-of-12-accused-in-armstrong-murder-case"},
  ldStay:{n:"The Law Daily",u:"https://thelawdaily.com/armstrong-murder-case-bail-stay-supreme-court/"},
  sfWithdraw:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/tamil-nadu-withdraws-appeal-in-sc-against-cbi-probe-into-armstrong-murder-case/"},
  dtRecords:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/armstrong-murder-chennai-police-hand-over-records-to-cbi"},
  dtCbiFir:{n:"DT Next",u:"https://www.dtnext.in/news/chennai/cbi-re-registers-armstrong-murder-case-in-chennai"},
  skBail8:{n:"Sekar Reporter (order text)",u:"https://www.sekarreporter.com/amstrong-case-bail-orderthe-court-of-principal-sessions-judge-chennai-present-thiru-b-karthikeyan-b-l-principal-sessions-judge-tuesday-the-8th-day-of-september-2026-crl-m-p-nos-8723-8830-88/"},
  skBail17:{n:"Sekar Reporter (order text)",u:"https://www.sekarreporter.com/amstring-bail-granted-the-court-of-principal-sessions-judge-chennai-present-thiru-b-karthikeyan-b-l-principal-sessions-judge-thursday-the-17th-day-of-september-2026-crl-m-p-nos-9142-9232-9/"},
  sfStatus:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/supreme-court-seeks-fresh-cbi-status-report-in-armstrong-murder-case/"}
};
STORIES.push({
  id:"armstrong-murder", added:"2026-12-07", uid:"TN-2026-015", slug:"bsp-leader-k-armstrong-murder-case", scope:"tn", district:"chennai", status:"court", court:"sc",
  nextStepText:{en:"The CBI is investigating and has not yet filed a final report. The Supreme Court is hearing appeals on bail; it listed the matter for 3 November 2026, and the outcome has not been reported."},
  title:{en:"Murder of BSP leader K. Armstrong: chargesheet quashed, CBI takes over, trial yet to begin"},
  summary:{en:"K. Armstrong, Tamil Nadu president of the Bahujan Samaj Party, was hacked to death near his home in Perambur, Chennai, on 5 July 2024. Chennai police charged about 30 people and said the motive was a gang rivalry linked to the 2023 killing of 'Arcot' Suresh. His family said the probe left out possible political links. In September 2025 the Madras High Court quashed the police chargesheet and moved the case to the CBI. After the TVK government withdrew the state's appeal in July 2026, the CBI took over, and several accused have since got bail because no chargesheet is now before the court."},
  notice:{en:"Everyone named in this case is accused, not convicted."},
  updates:[
   {n:1,date:"2024-07-05",type:"event",
    text:{en:"Armstrong is attacked by a group of men near his home in Perambur, Chennai, and dies. His brother is hurt trying to shield him."},
    sources:[H2_3.tnmHc,H2_3.dhReact]},
   {n:2,date:"2024-07-06",type:"reaction",person:"eps",mentions:["stalin","annamalai","vijay"],role:{en:"Leader of the Opposition, AIADMK"},
    text:{en:"Police arrest eight people, including relatives of 'Arcot' Suresh, and say there is no political motive. Chief Minister M.K. Stalin says the culprits were arrested overnight. Palaniswami says there is no fear of the law in the state, Annamalai questions Stalin's moral right to continue, and Vijay urges the government to keep law and order. Congress and the VCK say the real killers have not been caught."},
    sources:[H2_3.dhReact]},
   {n:3,date:"2024-07-07",type:"reaction",person:"h2_mayawati",role:{en:"BSP national president"},
    text:{en:"Visiting Chennai, Mayawati says the people arrested are not the real culprits and asks the state to hand the case to the CBI."},
    sources:[H2_3.tnmMaya]},
   {n:4,date:"2025-09-24",type:"court",person:"mhc",mentions:["cbi"],
    text:{en:"On a petition by Armstrong's brother K. Immanuvel, Justice P. Velmurugan quashes the police chargesheet against 30 accused and transfers the probe to the CBI. The family had said key witnesses were ignored and political links were not examined."},
    result:{en:"Chargesheet quashed; the CBI is to file a final report within six months."},
    sources:[H2_3.tnmHc,H2_3.printSc]},
   {n:5,date:"2025-10-10",type:"court",person:"sc",
    text:{en:"On the DMK government's appeal, Justices J.K. Maheshwari and N.V. Anjaria stay the quashing of the chargesheet but leave the CBI transfer in force."},
    sources:[H2_3.printSc]},
   {n:6,date:"2025-11-19",type:"court",person:"sc",
    text:{en:"Justices J.K. Maheshwari and Vijay Bishnoi also stay the transfer to the CBI. The state argues the High Court set aside a 7,411-page chargesheet in a casual way. Armstrong's wife says the state is not handing records to the CBI."},
    sources:[H2_3.tnmSc]},
   {n:7,date:"2026-03-12",type:"court",person:"sc",mentions:["mhc"],
    text:{en:"In February, the High Court had cancelled the bail of 12 accused on a plea by Armstrong's wife, saying the case was at the stage of framing charges. A bench of Justices J.K. Maheshwari and Atul S. Chandurkar now stays that cancellation for the time being."},
    sources:[H2_3.ldStay,H2_3.dtBailCancel]},
   {n:8,date:"2026-07-15",type:"court",person:"sc",mentions:["vijay"],
    text:{en:"The TVK government withdraws the state's appeal against the CBI transfer and tells the Supreme Court it will let the CBI investigate. The court allows the withdrawal."},
    sources:[H2_3.sfWithdraw]},
   {n:9,date:"2026-08-06",type:"document",person:"cbi",
    text:{en:"After Chennai police hand over the case records, the CBI re-registers the case at its Special Task Branch in Chennai, and its team later visits the crime scene."},
    sources:[H2_3.dtCbiFir,H2_3.dtRecords]},
   {n:10,date:"2026-09-08",type:"court",
    text:{en:"The Principal Sessions Court, Chennai, grants statutory bail to four accused, saying no chargesheet is now before the court and the 90-day limit for a final report has passed. A second order on 17 September gives bail to five more. The CBI opposed bail, saying its probe is at a critical stage."},
    sources:[H2_3.skBail8,H2_3.skBail17]},
   {n:11,date:"2026-09-23",type:"court",person:"sc",mentions:["cbi"],
    text:{en:"Justices K.V. Viswanathan and Arun Palli ask the CBI for a fresh status report within two weeks. The CBI asks for three more months and seeks cancellation of the accused's bail; the stay on the High Court's bail cancellation continues."},
    result:{en:"Listed for 3 November 2026."},
    sources:[H2_3.sfStatus]}
  ],
  questions:[
   {status:"open",q:{en:"When will the CBI file its final report, and will it look into the political links the family raised?"}},
   {status:"open",q:{en:"What happened at the Supreme Court hearing listed for 3 November 2026?"}},
   {status:"open",q:{en:"When will the trial begin, more than two years after the murder?"}}
  ],
  promises:[],
  documents:[
   {date:"2026-09-08",url:H2_3.skBail8.u,title:{en:"Sessions court bail order (text published by Sekar Reporter)"}}
  ],
  related:[]
});

/* ---------- Story TN-2026-016: Thoothukudi Sterlite police firing ---------- */
var H2_4 = {
  sf:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/seven-years-on-justice-eludes-thoothukudi-protesters-firing-victims/"},
  dhReport:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fact-against-17-policemen-for-thoothukudi-police-firing-commission-1154835.html"},
  bsSc:{n:"Business Standard",u:"https://www.business-standard.com/companies/news/sc-dismisses-vedanta-s-review-petition-to-reopen-copper-plant-in-tamil-nadu-124111600361_1.html"},
  tnmDvac:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sterlite-firing-madras-hc-says-officials-acted-in-tandem-with-industrialists-wishes"},
  apniStay:{n:"ApniLaw",u:"https://www.apnilaw.com/news/supreme-court-stays-madras-high-court-order-for-new-investigation-in-thoothukudi-police-firing-case/"},
  dtSign:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/mass-signature-campaign-seeking-reopening-of-sterlite-plant-begins"},
  fedVaiko:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/mdmk-chief-vaiko-cm-vijay-reject-vedanta-green-copper-proposal-247034"},
  dtSep1:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/thoothukudi-firing-madras-hc-seeks-action-taken-report-from-tamil-nadu-government"},
  dtAg:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/sterlite-stir-killings-no-obligation-to-fully-act-on-report-ag-govt-conscience-under-question"},
  skDisposed:{n:"Sekar Reporter",u:"https://www.sekarreporter.com/thoothukudi-police-firing-2018-anti-sterlite-protest-madras-hc-disposes-petitions-justice-c-v-karthikeyan-r-sakthivel-sept-2026/"}
};
STORIES.push({
  id:"thoothukudi-sterlite-firing", added:"2026-12-07", uid:"TN-2026-016", slug:"thoothukudi-sterlite-police-firing-2018", scope:"tn", district:"thoothukudi", status:"ongoing",
  nextStepText:{en:"Disciplinary cases against most of the 21 officials named by the inquiry commission are still pending. The CBI case against one former inspector awaits trial. The plant stays shut while Vedanta pursues a 'green copper' proposal."},
  title:{en:"Thoothukudi Sterlite firing: eight years on, little action against officers and the plant stays shut"},
  summary:{en:"On 22 May 2018, police fired on people marching against the Sterlite copper smelter in Thoothukudi, and 13 people were killed. The state shut the plant permanently six days later, and the Supreme Court upheld the closure in 2024. The Justice Aruna Jagadeesan Commission blamed 17 police personnel, the then Collector and three revenue officials, but the CBI charged only one inspector. The DMK government dropped disciplinary action against three senior officials, and in September 2026 the TVK government told the High Court it would not reopen that decision or pay the extra compensation the commission recommended."},
  photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Thoothukudi_factory.jpg",alt:{en:"Sterlite factory in Thoothukudi"},caption:{en:"The Sterlite factory in Thoothukudi, photographed in June 2022. This shows the facility, not the May 2018 protest or police firing."},date:"2022-06-04",credit:"சீதா லெட்சுமி நாராயணன்",link:"https://commons.wikimedia.org/wiki/File:Thoothukudi_factory.jpg",license:"CC BY-SA 4.0",licenseLink:"https://creativecommons.org/licenses/by-sa/4.0/"}],
  updates:[
   {n:1,date:"2018-05-22",type:"event",
    text:{en:"Thousands march to the Thoothukudi Collectorate on the 100th day of protests against the Sterlite plant. Police open fire, and 13 people are killed."},
    sources:[H2_4.sf,H2_4.dhReport]},
   {n:2,date:"2018-05-23",type:"document",
    text:{en:"The state appoints retired judge Aruna Jagadeesan to head a commission of inquiry into the firing."},
    sources:[H2_4.sf]},
   {n:3,date:"2018-05-27",type:"reaction",person:"stalin",role:{en:"Leader of the Opposition, DMK"},
    text:{en:"Stalin asks for ₹1 crore for each family of those killed, to be paid from the ₹100 crore the Supreme Court had fined Sterlite."},
    sources:[H2_4.sf]},
   {n:4,date:"2018-05-28",type:"document",mentions:["eps"],
    text:{en:"The AIADMK government led by Edappadi K. Palaniswami orders the permanent closure of the Sterlite plant under the Water Act."},
    sources:[H2_4.sf]},
   {n:5,date:"2018-08-14",type:"court",person:"mhc",mentions:["cbi","stalin"],
    text:{en:"The probe into the firing is moved from the CB-CID to the CBI on the High Court's orders, and Stalin welcomes the move. The CBI later charges one police officer, Inspector Thirumalai, along with protesters."},
    sources:[H2_4.sf]},
   {n:6,date:"2022-10-19",type:"document",mentions:["eps"],
    text:{en:"As reported on this date, the commission's final report finds the firing was unprovoked. It recommends action against 17 police personnel, including then IG Shailesh Kumar Yadav, DIG Kapil Kumar C. Saratkar and SP P. Mahendran, faults then Collector N. Venkatesh, and recommends raising compensation to ₹50 lakh per family. It calls the then Chief Minister's statement that he learnt of the firing from television incorrect."},
    sources:[H2_4.dhReport]},
   {n:7,date:"2024-02-29",type:"court",person:"sc",
    text:{en:"The Supreme Court dismisses Vedanta's plea to reopen the plant, citing the health and welfare of local residents. It dismisses Vedanta's review petition on 22 October 2024."},
    sources:[H2_4.bsSc]},
   {n:8,date:"2024-07-15",type:"court",person:"madurai",mentions:["dvac","cbi"],
    text:{en:"Hearing a petition by rights activist Henri Tiphagne, Justices S.S. Sundar and N. Senthilkumar criticise the CBI's clean chit to officials and order the DVAC to look into the assets of the 21 officials named in the commission report."},
    sources:[H2_4.tnmDvac]},
   {n:9,date:"2024-08-02",type:"court",person:"sc",
    text:{en:"A bench led by Chief Justice D.Y. Chandrachud stays the High Court's direction for a DVAC probe into the officials' assets."},
    sources:[H2_4.apniStay]},
   {n:10,date:"2026-02-03",type:"event",
    text:{en:"As reported on this date, a group of local workers, transporters and fishers starts a signature campaign to reopen the plant under a 'green copper' plan. Vedanta has gone to the High Court over a proposed green copper unit."},
    sources:[H2_4.dtSign]},
   {n:11,date:"2026-06-17",type:"reaction",person:"h2_vaiko",mentions:["vijay"],role:{en:"MDMK general secretary"},
    text:{en:"Vaiko meets Chief Minister Vijay and asks the government to reject Vedanta's green copper proposal and defend the closure orders in court. No government response is reported."},
    sources:[H2_4.fedVaiko]},
   {n:12,date:"2026-09-01",type:"court",person:"madurai",
    text:{en:"As reported on this date, Justices C.V. Karthikeyan and R. Sakthivel, hearing a plea for criminal cases and balance compensation, ask the Advocate General for the TVK government's view. The state's affidavit says action was dropped against former Collector N. Venkatesh, former IG Shailesh Kumar Yadav and DIG Kapil Kumar C. Saratkar, while proceedings against others are pending."},
    sources:[H2_4.dtSep1]},
   {n:13,date:"2026-09-11",type:"court",person:"madurai",
    text:{en:"As reported on this date, the Advocate General says the state has no legal duty to carry out the commission's recommendations in full. It will not pay the extra ₹25 lakh per family and will not revisit the dropped action against three officials. Later in September, the bench closes the petitions, saying the trial court is the place to challenge the CBI's chargesheet, and hopes the state will pay adequate compensation."},
    sources:[H2_4.dtAg,H2_4.skDisposed]}
  ],
  questions:[
   {status:"open",q:{en:"Will any of the senior officers named by the commission face action?"}},
   {status:"open",q:{en:"When will the trial against the one charged inspector begin?"}},
   {status:"open",q:{en:"How will the TVK government respond to Vedanta's 'green copper' proposal?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});

/* ---------- Story TN-2026-017: Kallakurichi school student death ----------
   The student was a minor. Do not name her or her family. */
var H2_5 = {
  tnmArrest:{n:"The News Minute",u:"https://www.thenewsminute.com/article/kallakurichi-student-death-case-transferred-cbcid-3-school-officials-arrested-165933"},
  tnmPm:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/kallakurichi-student-death-madras-hc-orders-second-post-mortem-165939"},
  tnmBail:{n:"The News Minute",u:"https://www.thenewsminute.com/article/kallakurichi-student-death-madras-hc-grants-bail-five-accused-167228"},
  dhBail:{n:"Deccan Herald",u:"https://www.deccanherald.com/india/kallakurichi-student-death-no-rape-or-murder-its-a-case-of-suicide-hc-1140449.html"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/meeting-leaders-to-get-justice-for-my-daughters-death"},
  dhReopen:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fkallakurichi-student-suicide-tamil-nadu-school-reopens-after-140-days-1168751.html"},
  nbSit:{n:"NewsBytes Tamil",u:"https://tamil.newsbytesapp.com/news/india/requestion-to-investigate-retired-judge-about-kallakurichi-student-death-case-student-mother-filed-new-petition/story"},
  dtAcquit:{n:"DT Next",u:"https://www.dtnext.in/news/city/kallakurichi-student-death-villupuram-court-acquits-2-accused-715767"},
  dkCctv:{n:"Dinakaran",u:"https://www.dinakaran.com/kaniyamur_schoolgirl_caseinvestigation/"},
  etvViolence:{n:"ETV Bharat",u:"https://etvbharat.com/en/!state/chargesheet-filed-against-916-people-over-school-girl-death-case-in-tns-kallakurichi-enn25020804123"},
  vikCpim:{n:"Vikatan",u:"https://www.vikatan.com/government-and-politics/cpim-condemns-cbcid-charge-sheet-on-2022-kallakurichi-violence"}
};
STORIES.push({
  id:"kallakurichi-student-death", added:"2026-12-07", uid:"TN-2026-017", slug:"kallakurichi-school-student-death-2022", scope:"tn", district:"kallakurichi", status:"court", court:"district",
  nextStepText:{en:"The death case is pending before the Kallakurichi court, where the student's mother has challenged the CB-CID's findings. A separate case over the July 2022 violence names 916 accused. No 2026 hearing has been reported."},
  title:{en:"Kallakurichi school student death: four years on, the family still contests the probe"},
  summary:{en:"In July 2022, a Class 12 student was found dead on the hostel premises of a private school at Kaniyamoor near Chinnasalem in Kallakurichi district. Her parents alleged foul play, and on 17 July a protest at the school turned violent. The CB-CID took over the case, and the Madras High Court, granting bail to school staff, observed that the material pointed to suicide. The student's mother has kept challenging the investigation in court. In February 2025 a special team charged 916 people over the violence and named the mother as the first accused, which the CPI(M) condemned."},
  notice:{en:"The student was a minor. 1value does not name her or her family. If you or someone you know is struggling, call the Tamil Nadu health helpline 104 or Tele-MANAS on 14416."},
  photos:[{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Chinna_Salem_main_road,_Kallakurichi.JPG",alt:{en:"Main road in Chinna Salem, Kallakurichi district"},caption:{en:"A road in Chinna Salem, Kallakurichi district. This is a location-context photograph; it is not the school or hostel connected with the student's death."},date:"2011-12-28",credit:"Thamizhpparithi Maari",link:"https://commons.wikimedia.org/wiki/File:A_Chinna_Salem-Kallakurichi_national_highway.JPG",license:"CC BY-SA 3.0",licenseLink:"https://creativecommons.org/licenses/by-sa/3.0/"}],
  updates:[
   {n:1,date:"2022-07-13",type:"event",
    text:{en:"A 17-year-old Class 12 student is found dead on the hostel premises of the private school at Kaniyamoor. The school says it is suicide; her parents allege foul play."},
    sources:[H2_5.tnmArrest,H2_5.dtAcquit]},
   {n:2,date:"2022-07-17",type:"event",person:"cbcid",
    text:{en:"A protest of about 3,000 people at the school turns violent. School buses and police vehicles are set on fire. The DGP moves the death case to the CB-CID, and the school's correspondent, secretary and principal are arrested."},
    sources:[H2_5.tnmArrest]},
   {n:3,date:"2022-07-18",type:"court",person:"mhc",
    text:{en:"Justice N. Satish Kumar orders a second post-mortem by a panel of doctors and tells the state to form special teams to find those behind the violence, calling it apparently organised. He directs that deaths in educational campuses be investigated by the CB-CID."},
    sources:[H2_5.tnmPm]},
   {n:4,date:"2022-08-26",type:"court",person:"mhc",
    text:{en:"Justice G.K. Ilanthiraiyan grants bail to five school staff. Relying on a JIPMER doctors' review of both post-mortem reports, he observes that the material points to suicide and that there is no evidence for the murder charges. He also says asking students to study does not amount to abetment."},
    sources:[H2_5.tnmBail,H2_5.dhBail]},
   {n:5,date:"2022-09-03",type:"reaction",person:"eps",role:{en:"AIADMK leader"},
    text:{en:"The student's parents meet Edappadi K. Palaniswami and give him a petition. Her mother says the two post-mortem reports contradict each other."},
    sources:[H2_5.dtEps]},
   {n:6,date:"2022-12-01",type:"court",person:"mhc",
    text:{en:"The High Court allows the school to reopen after the CB-CID agrees. Classes 9 to 12 later resume in person, more than 140 days after the school closed."},
    sources:[H2_5.dhReopen]},
   {n:7,date:"2023-02-22",type:"court",person:"mhc",
    text:{en:"The student's mother asks the High Court for a special team led by a retired judge, saying the CB-CID probe is unfair and she has not been shown CCTV footage. Police say a final report will follow a forensic report on the student's phone."},
    sources:[H2_5.nbSit]},
   {n:8,date:"2023-05-30",type:"court",
    text:{en:"As reported on this date, a Villupuram court frees two teachers based on the CB-CID's chargesheet. The student's mother continues to seek a fresh probe."},
    sources:[H2_5.dtAcquit]},
   {n:9,date:"2024-05-14",type:"court",
    text:{en:"In the Kallakurichi court, the mother's side asks for the school's CCTV footage and the case files. The prosecution seeks more time, and the hearing is adjourned to 28 May."},
    sources:[H2_5.dkCctv]},
   {n:10,date:"2025-02-07",type:"document",
    text:{en:"The special team files a chargesheet of about 24,000 pages in the violence case, naming 916 people, including 53 juveniles. The student's mother is named as the first accused."},
    sources:[H2_5.etvViolence]},
   {n:11,date:"2025-02-11",type:"reaction",person:"shanmugam",role:{en:"CPI(M) state secretary"},
    text:{en:"P. Shanmugam condemns naming the mother as an accused, says it intimidates the family, and asks for an inquiry by a sitting High Court judge."},
    sources:[H2_5.vikCpim]}
  ],
  questions:[
   {status:"open",q:{en:"Has the Kallakurichi court ruled on the mother's challenge to the CB-CID's findings?"}},
   {status:"open",q:{en:"When will the trial in the violence case begin, and what happens to the charge against the mother?"}},
   {status:"open",q:{en:"Were the CCTV recordings the family asked for ever produced in court?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});
