/* ===== Savukku Shankar: separate case trackers =====
   Researched to 7 Dec 2026. These stories separate distinct proceedings;
   no allegation is treated as a finding unless a court has convicted.
*/
Object.assign(PEOPLE, {
  egmoremagistrate:{num:1426,slug:"egmore-additional-chief-metropolitan-magistrate-court",kind:"court",name:{en:"Egmore Additional Chief Metropolitan Magistrate Court"},detail:{en:"Trial court in the case arising from the former newsreader's complaint"}}
});

var SAVUKKU_CASE_SOURCES = {
  interviewScStay:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-stays-action-against-youtuber-savukku-shankar-in-16-tn-police-firs-266717"},
  interviewScOrder:{n:"Supreme Court of India",u:"https://www.sci.gov.in/sci-get-pdf/?diary_no=362012024&from=latest_judgements_order&order_date=2025-02-24&type=j"},
  interviewTransfer:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Apr/11/15-cases-against-savukku-transferred-to-coimbatore"},
  interviewStatus:{n:"Madras High Court order and case-status report (reproduced)",u:"https://www.casemine.com/judgement/in/689a477adadf1f758a9cbbf9"},
  scJan:{n:"Supreme Court order (PDF)",u:"https://s3.courtbook.in/2026/01/Savukku_Shankar_order_-1-1.pdf"},
  extortionInterim:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Dec/26/madras-hc-grants-interim-bail-to-youtuber-savukku-shankar-pulls-up-state-for-curtailing-personal-liberty"},
  extortionArrest:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/absconding-youtuber-held-in-andhra/articleshow/130123046.cms"},
  extortionBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-bail-extortion-case-534970"},
  extortionOrder:{n:"Madras High Court order (PDF via LiveLaw)",u:"https://www.livelaw.in/pdf_upload/2026/11/19/savukku-shankar-v-the-state-713117.pdf"},
  extortionReport:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-extortion-case-refused-to-quash-559106"},
  assaultBail:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/May/14/madras-hc-grants-bail-to-youtuber-savukku-shankar-in-attempt-to-murder-case"},
  assaultRestraint:{n:"LiveLaw",u:"https://www.livelaw.in/amp/high-court/madras-high-court/madras-high-court-savukku-shankar-attempt-to-murder-case-no-final-report-536448"},
  assaultRestraint2:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/savukku-shankar-case-madras-high-court-restrains-police-from-filing-final-report"},
  newsreaderTNM:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/tamil-nadu/savukku-shankar-gets-3-year-jail-term-in-defamation-case-filed-by-former-newsreader"},
  newsreaderTOI:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/youtuber-savukku-shankar-sentenced-to-three-years-of-rigorous-imprisonment/amp_articleshow/134600040.cms"},
  newsreaderNDTV:{n:"NDTV",u:"https://www.ndtv.com/india-news/youtuber-savukku-shankar-gets-3-years-jail-in-2013-defamation-threat-case-12116860"}
};

/* TN-2026-032: connected interview-related FIRs */
STORIES.push({
  id:"savukku-interview-firs", added:"2026-12-07", uid:"TN-2026-032", slug:"savukku-shankar-women-police-interview-firs",
  scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Savukku Shankar: FIRs arising from the 2024 interview about women police personnel"},
  summary:{en:"This tracker follows the connected police cases arising from a May 2024 YouTube interview in which A. Shankar, known as Savukku Shankar, allegedly made derogatory remarks about women police personnel. Multiple FIRs were registered in different districts. The Supreme Court later directed 15 related investigations to be transferred to Coimbatore and considered together with the primary Coimbatore case. A separate Tiruchirappalli FIR was identified as arising from a different incident and is not included in this cluster."},
  notice:{en:"This is one connected case cluster, not a claim that every FIR is identical or that all proceedings have the same status. The Supreme Court's transfer order did not decide the merits. A July 2025 police status report reproduced in a later Madras High Court proceeding is a dated snapshot of a broader set of cases against Shankar; it must not be treated as the current status of this cluster. Allegations remain allegations unless proved in court."},
  nextStepText:{en:"The next step is to establish the current case-by-case status of Crime No.123/2024 and the 15 transferred matters: which charge sheets or closure reports were filed, which matters reached trial, and whether any later orders modified the Supreme Court's directions. The latest reliable consolidated status located for this tracker is dated July 2025."},
  updates:[
    {n:1,date:"2024-05-04",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Coimbatore cybercrime police arrested Shankar over remarks allegedly made about women police personnel during a YouTube interview. Police registered a primary case in Coimbatore, followed by multiple FIRs in other districts arising from the same interview."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScStay]},
    {n:2,date:"2024-08-14",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court stayed coercive action in 16 FIRs said to arise from the interview. The interim protection did not quash the FIRs or determine whether the allegations were true."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScStay]},
    {n:3,date:"2025-02-24",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court directed that investigations in 15 specified FIRs be transferred to Coimbatore Cyber Crime Police Station, with the evidence examined alongside the primary Coimbatore case, Crime No.123/2024. It clarified that it was not commenting on the merits or directing how the investigation should be conducted. A Tiruchirappalli FIR identified as relating to a different incident was to continue separately."},
      sources:[SAVUKKU_CASE_SOURCES.interviewScOrder]},
    {n:4,date:"2025-04-11",type:"document",person:"savukku_police",mentions:["savukku"],
      text:{en:"The New Indian Express reported that police had transferred the 15 related cases to Coimbatore and registered fresh FIRs there to implement the Supreme Court's direction. The report also said a charge sheet had been filed in the primary Coimbatore case. This was a report of police action, not a final judicial finding."},
      sources:[SAVUKKU_CASE_SOURCES.interviewTransfer]},
    {n:5,date:"2025-07-29",type:"document",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"A police status report placed before the Madras High Court in a separate writ petition listed 38 cases against Shankar at that time: 13 under investigation, 24 at trial stage and one closed as 'Mistake of Fact'. The list included the primary Coimbatore interview case and other unrelated proceedings. These figures describe the wider case portfolio on that date, not the current status or count of this interview-related cluster."},
      sources:[SAVUKKU_CASE_SOURCES.interviewStatus]},
    {n:6,date:"2026-01-16",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"In a related challenge to the Madras High Court's 2025 directions for completing investigations and trials across multiple cases, the Supreme Court set aside the fixed deadlines. The order removed those prescribed time limits; it did not quash the underlying FIRs or decide their merits."},
      sources:[SAVUKKU_CASE_SOURCES.scJan]}
  ],
  questions:[
    {status:"open",q:{en:"What is the present trial status of the primary Coimbatore case, Crime No.123/2024?"}},
    {status:"open",q:{en:"For each of the 15 transferred FIRs, were charge sheets or closure reports filed, and in which courts are the cases now pending?"}},
    {status:"open",q:{en:"Did any later court order alter the Supreme Court's February 2025 transfer and joint-investigation directions?"}},
    {status:"open",q:{en:"What is the current status of the separate Tiruchirappalli FIR that the Supreme Court said arose from a different incident?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-033: 2025 extortion prosecution */
STORIES.push({
  id:"savukku-extortion-case", added:"2026-12-07", uid:"TN-2026-033", slug:"savukku-shankar-extortion-case-film-producer",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: the 2025 extortion case involving a film producer"},
  summary:{en:"This tracker follows the criminal case arising from a film producer's complaint that A. Shankar, known as Savukku Shankar, demanded money after publishing videos about a film and forcibly took cash during a meeting. Shankar denied the allegations and argued that the prosecution was malicious. The Madras High Court refused to quash the charge sheet in November 2026 and directed the trial court to complete the trial within six months."},
  notice:{en:"The account of the alleged demand and taking of money comes from the prosecution version recorded in the High Court order; it is not an established fact. Shankar disputed the occurrence and alleged malicious prosecution. Bail does not mean acquittal, and the High Court's refusal to quash the charge sheet is not a finding of guilt. The trial is the forum for testing the evidence."},
  nextStepText:{en:"The immediate next step is the trial in P.R.C. No.39 of 2026 before the Judicial Magistrate No.II, Alandur. The Madras High Court directed completion within six months from receipt of its 4 November 2026 order. The actual trial schedule and compliance with that direction remain to be verified."},
  updates:[
    {n:1,date:"2025-06-24",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"The Madras High Court's later order records the prosecution allegation that Shankar published interviews and videos on 24 and 25 June 2025 concerning the film Red and Follow, and that the producer contacted him seeking removal of the videos. The court order records this as the prosecution case, not as a finding."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder]},
    {n:2,date:"2025-07-01",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"According to the prosecution account reproduced in the High Court order, the producer and another person visited Shankar's office carrying ₹1 lakh, which Shankar allegedly snatched after demanding ₹10 lakh over the phone. An FIR was registered as Crime No.377/2025 at Adambakkam police station. Shankar disputed the allegations."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder]},
    {n:3,date:"2025-12-13",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police arrested Shankar in connection with the extortion complaint. The prosecution alleged that money had been demanded to remove online content; Shankar denied wrongdoing and described the case as malicious."},
      sources:[SAVUKKU_CASE_SOURCES.extortionInterim,SAVUKKU_CASE_SOURCES.extortionReport]},
    {n:4,date:"2025-12-26",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted Shankar three months' interim bail on medical grounds, from 26 December 2025 to 25 March 2026. The relief was interim bail, not an acquittal or termination of the prosecution."},
      sources:[SAVUKKU_CASE_SOURCES.extortionInterim]},
    {n:5,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"After the interim-bail period expired on 25 March and Shankar did not surrender, police arrested him in Ongole, Andhra Pradesh. News reports connected the arrest to the extortion proceedings and the failure to surrender after bail expired."},
      sources:[SAVUKKU_CASE_SOURCES.extortionArrest]},
    {n:6,date:"2026-05-20",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted bail to Shankar in the extortion case after noting that the investigation was complete and a charge sheet had been filed. The court imposed conditions, including daily appearance before the investigating police."},
      sources:[SAVUKKU_CASE_SOURCES.extortionBail]},
    {n:7,date:"2026-11-04",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court dismissed Shankar's petition to quash the charge sheet in Crime No.377/2025, taken cognizance as P.R.C. No.39/2026. It held that the specific allegations and disputed witness evidence had to be tested at trial, and directed the trial court to complete the trial within six months from receipt of the order. The court did not decide guilt."},
      sources:[SAVUKKU_CASE_SOURCES.extortionOrder,SAVUKKU_CASE_SOURCES.extortionReport]}
  ],
  questions:[
    {status:"open",q:{en:"When will the trial in P.R.C. No.39/2026 begin, and what hearings have taken place since the High Court's November 2026 order?"}},
    {status:"open",q:{en:"Has the trial court received the High Court order and what date is being used to calculate the six-month completion direction?"}},
    {status:"open",q:{en:"What evidence will be tested at trial concerning the alleged demand, the meeting and the ₹1 lakh said to have been taken?"}},
    {status:"open",q:{en:"What are the current bail conditions, and have any later applications sought to vary them?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-034: 2026 police-assault / attempt-to-murder FIR */
STORIES.push({
  id:"savukku-police-assault-case", added:"2026-12-07", uid:"TN-2026-034", slug:"savukku-shankar-police-assault-attempt-murder-case",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: the 2026 case alleging an attack on police personnel"},
  summary:{en:"A separate case was registered after A. Shankar, known as Savukku Shankar, was arrested in Ongole, Andhra Pradesh, and was being transported to Puzhal prison in April 2026. Police alleged that Shankar and others attacked escorting personnel and pelted stones. Shankar disputed the prosecution account. The Madras High Court granted him conditional bail and later restrained police from filing a final report while his petition to quash the FIR was pending."},
  notice:{en:"The alleged attack is the prosecution's account and has not been established by a trial verdict in the sources checked. Shankar disputed the allegations. The charge described in reports as attempt to murder is an allegation in the FIR, not a conviction. Bail and an interim restraint on filing a final report do not decide the merits."},
  nextStepText:{en:"The last located procedural report is the Madras High Court's 1 June 2026 interim direction restraining police from filing a final report until disposal of Shankar's quashing petition, Crl.O.P. No.11817 of 2026. The petition was listed for 19 June 2026; a later order or updated case status was not established in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police registered a separate case after Shankar was arrested in Ongole and was being transported to Puzhal prison. The prosecution alleged that he and others attacked escorting police personnel and pelted stones. Shankar disputed the account. The FIR included an attempt-to-murder charge among other allegations."},
      sources:[SAVUKKU_CASE_SOURCES.assaultBail,SAVUKKU_CASE_SOURCES.assaultRestraint]},
    {n:2,date:"2026-05-13",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted Shankar conditional bail in the separate case alleging an attack on police personnel. The court considered the period of custody and the circumstances argued by both sides; bail did not determine whether the alleged incident occurred."},
      sources:[SAVUKKU_CASE_SOURCES.assaultBail]},
    {n:3,date:"2026-06-01",type:"court",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"The Madras High Court directed police not to file a final report until disposal of Shankar's petition seeking to quash the FIR, Crl.O.P. No.11817 of 2026. The prosecution sought time to file a status report, and the matter was listed for 19 June 2026. No later outcome was verified in the sources checked to 7 December 2026."},
      sources:[SAVUKKU_CASE_SOURCES.assaultRestraint,SAVUKKU_CASE_SOURCES.assaultRestraint2]}
  ],
  questions:[
    {status:"open",q:{en:"What happened at the 19 June 2026 listing of Crl.O.P. No.11817 of 2026, and has the quashing petition since been decided?"}},
    {status:"open",q:{en:"Does the 1 June restraint on filing a final report remain in force, or has it been modified or vacated?"}},
    {status:"open",q:{en:"Have police filed a final report or charge sheet, and what offences remain in the case?"}},
    {status:"open",q:{en:"What are the current bail conditions and has the trial court taken cognizance?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});

/* TN-2026-035: 2013 former-newsreader complaint and 2026 conviction */
STORIES.push({
  id:"savukku-newsreader-case", added:"2026-12-07", uid:"TN-2026-035", slug:"savukku-shankar-former-newsreader-case-conviction",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: conviction in the case arising from a former newsreader's complaint"},
  summary:{en:"A Chennai magistrate court convicted A. Shankar, known as Savukku Shankar, on 29 September 2026 in a case arising from a former newsreader's 2013 complaint about online publications and related allegations. The court imposed a prison sentence and a fine. Reports differ on whether the imprisonment should be described as three years in total or three years under each of two provisions, and whether the terms run concurrently or consecutively. The appeal and sentence-suspension status was not established in the sources checked to 7 December 2026."},
  notice:{en:"This is a separate case from the interview-related FIRs and other proceedings in the person-level tracker. The complainant is not named here. News reports describe the conviction and sentence differently: some report a three-year term, while The Times of India reports three years under each of two provisions and says the trial court did not specify whether the terms run concurrently or consecutively. The sentencing order and any appeal order are needed before stating the effective prison term as settled. The conviction is a court finding at trial, subject to appeal."},
  nextStepText:{en:"The next step is to obtain the magistrate court's judgment and sentencing order, then verify whether an appeal was filed within the 30-day period reported by the media and whether the sentence was suspended pending appeal. No appeal outcome was established in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2026-09-29",type:"court",person:"egmoremagistrate",mentions:["savukku"],
      text:{en:"The Egmore Additional Chief Metropolitan Magistrate court convicted Shankar in a case arising from a former newsreader's 2013 complaint and imposed imprisonment and a fine of ₹20,000. The News Minute reported a three-year sentence under IPC Section 509 and Section 4 of the Tamil Nadu Prohibition of Harassment of Women Act. The Times of India reported three years under each provision and said the order did not specify whether the terms would run concurrently or consecutively. Reports said Shankar was given 30 days to appeal. The precise effective sentence and any suspension must be checked against the court order."},
      sources:[SAVUKKU_CASE_SOURCES.newsreaderTNM,SAVUKKU_CASE_SOURCES.newsreaderTOI,SAVUKKU_CASE_SOURCES.newsreaderNDTV]}
  ],
  questions:[
    {status:"open",q:{en:"What exact sentence did the magistrate impose under each provision, and did the court order the terms to run concurrently or consecutively?"}},
    {status:"open",q:{en:"Was an appeal filed within the reported 30-day period, and in which appellate court?"}},
    {status:"open",q:{en:"Was the sentence suspended or bail granted pending appeal?"}},
    {status:"open",q:{en:"Can the full judgment and sentencing order be obtained from the Egmore court or the appellate court?"}}
  ],
  promises:[], documents:[],
  related:[{id:"savukku-shankar-cases",why:{en:"Person-level overview of his separate legal proceedings"}}]
});
