/* ===== Savukku Shankar legal proceedings tracker, researched to 7 Dec 2026 =====
   Multiple distinct matters are tracked separately. Allegations are attributed to the prosecution/complainants;
   bail, detention and quashing decisions are not findings of guilt. Appeal status is not inferred.
*/
Object.assign(PEOPLE, {
  savukku:{num:1423,slug:"a-shankar-savukku-shankar",kind:"writer",name:{en:"A. Shankar (Savukku Shankar)"},detail:{en:"YouTuber and political commentator; subject of multiple separate criminal and contempt proceedings"}},
  savukku_police:{num:1424,slug:"tamil-nadu-police",kind:"agency",name:{en:"Tamil Nadu Police"},detail:{en:"State police force involved in investigations and prosecutions discussed in this tracker"}}
});

var SAVUKKU_SOURCES = {
  contempt:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2022/Nov/11/youtubers-jail-term-suspended-but-tn-cops-arrest-him-in-four-cases-2517503.html"},
  contemptBail:{n:"LiveLaw",u:"https://www.livelaw.in/news-updates/madras-high-court-grants-bail-to-youtuber-activist-savukku-shankar-after-suspesion-of-sentence-by-sc-214699"},
  contemptClosed:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/madurai/hc-disposes-of-contempt-proceedings-against-savukku-shankar/amp_articleshow/132749527.cms"},
  fir16:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-stays-action-against-youtuber-savukku-shankar-in-16-tn-police-firs-266717"},
  sc2025:{n:"Supreme Court of India",u:"https://www.sci.gov.in/sci-get-pdf/?diary_no=362012024&from=latest_judgements_order&order_date=2025-02-24&type=j"},
  ndpsCharge:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2024/Jul/05/savukku-shankar-charge-sheeted-in-ganja-case"},
  ndpsDetention:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/youtuber-savukku-shankar-detained-under-goondas-act-in-ganja-case/articleshow/112474908.cms"},
  ndpsWarrant:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/madurai/savukku-shankar-arrested-after-court-issues-non-bailable-warrant/articleshow/116408120.cms"},
  scJan:{n:"Supreme Court order (PDF)",u:"https://s3.courtbook.in/2026/01/Savukku_Shankar_order_-1-1.pdf"},
  interimBail:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2025/Dec/26/madras-hc-grants-interim-bail-to-youtuber-savukku-shankar-pulls-up-state-for-curtailing-personal-liberty"},
  arrestApr:{n:"The Times of India",u:"https://timesofindia.indiatimes.com/city/chennai/absconding-youtuber-held-in-andhra/articleshow/130123046.cms"},
  goondasRevoked:{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/May/21/tn-govt-revokes-goondas-act-against-savukku-shankar-orders-his-immediate-release"},
  stoneBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-attempt-to-murder-case-bail-granted-534070"},
  stoneStay:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/savukku-shankar-case-madras-high-court-restrains-police-from-filing-final-report"},
  extortionBail:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-bail-extortion-case-534970"},
  extortionOrder:{n:"Madras High Court order (PDF via LiveLaw)",u:"https://www.livelaw.in/pdf_upload/2026/11/19/savukku-shankar-v-the-state-713117.pdf"},
  extortionReport:{n:"LiveLaw",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-savukku-shankar-extortion-case-refused-to-quash-559106"},
  newsreaderConviction:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/savukku-shankar-gets-3-year-jail-term-in-defamation-case-filed-by-former-newsreader"},
  newsreaderOther:{n:"India Today",u:"https://www.indiatoday.in/india/tamil-nadu/story/savukku-shankar-sentenced-3-years-chennai-remarks-sun-tv-newsreader-3005960-2026-09-29"}
};

/* ---------- TN-2026-030: Savukku Shankar legal proceedings ---------- */
STORIES.push({
  id:"savukku-shankar-cases", added:"2026-12-07", uid:"TN-2026-030", slug:"savukku-shankar-cases-courts-arrests-conviction",
  scope:"tn", district:"chennai", status:"ongoing",
  title:{en:"Savukku Shankar: an overview of separate court cases and proceedings"},
  summary:{en:"A. Shankar, known as Savukku Shankar, has been involved in several distinct legal proceedings. They include the 2024 interview-related FIR cluster, a separate Theni NDPS prosecution, the 2025 extortion case, a 2026 case alleging an attack on police personnel, a case arising from a former newsreader's 2013 complaint that resulted in a 2026 conviction, and a 2022 criminal-contempt proceeding that was disposed of in July 2026. These are not one case and should not be counted as a single set of allegations. Four matters have separate trackers linked below; the NDPS and contempt proceedings remain concise historical sections here."},
  nextStepText:{en:"Use the connected case trackers for the latest verified procedural position in the interview-related FIRs, extortion prosecution, police-assault case and former-newsreader case. The current trial status of the Theni NDPS case and the appeal/sentence-suspension status following the September 2026 conviction remain to be verified."},
  notice:{en:"This is a person-level overview, not a complete case register. Each proceeding has its own allegations, legal basis, court record and outcome. The 37/38-case figures reported in 2025–26 are dated snapshots and must not be presented as a current case count. Allegations are attributed to complainants or the prosecution; Shankar's denials and legal submissions are noted where reported. Bail is not acquittal, preventive detention is not a criminal conviction, and refusal to quash a charge sheet is not a finding of guilt. The former newsreader complainant is not named here."},
  updates:[
    {n:1,date:"2022-09-15",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court sentenced Shankar to six months' simple imprisonment for criminal contempt over remarks about corruption in the higher judiciary."},
      sources:[SAVUKKU_SOURCES.contempt]},
    {n:2,date:"2022-11-11",type:"court",person:"sc",mentions:["savukku","mhc"],
      text:{en:"The Supreme Court suspended the six-month contempt sentence pending appeal and directed the Madras High Court to fix conditions for release. Suspension of sentence was not an acquittal."},
      sources:[SAVUKKU_SOURCES.contempt,SAVUKKU_SOURCES.contemptBail]},
    {n:3,date:"2024-05-04",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Coimbatore police arrested Shankar over remarks allegedly made about women police personnel in a YouTube interview. Multiple related FIRs followed in different districts. Separately, Theni police registered an NDPS case after alleging that ganja was found in a vehicle associated with him. These proceedings have different legal bases and are tracked separately."},
      sources:[SAVUKKU_SOURCES.fir16,SAVUKKU_SOURCES.ndpsCharge]},
    {n:5,date:"2025-02-24",type:"court",person:"sc",mentions:["savukku","savukku_police"],
      text:{en:"The Supreme Court directed that investigations in 15 FIRs arising from the same interview be transferred to Coimbatore Cyber Crime Police Station and examined with the primary Coimbatore case. It said a Tiruchirappalli FIR related to a different incident should continue separately. The order did not decide the merits."},
      sources:[SAVUKKU_SOURCES.sc2025]},
    {n:6,date:"2024-07-05",type:"document",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police filed a charge sheet in the Theni NDPS case, alleging possession of 409 grams of ganja. The case remained separate from the interview-related FIRs. A later court-status listing identified the matter as pending trial; a current hearing status has not been verified."},
      sources:[SAVUKKU_SOURCES.ndpsCharge]},
    {n:8,date:"2024-12-17",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"A Madurai NDPS special court issued a non-bailable warrant after Shankar failed to appear for a hearing, and police arrested him. Reports said he had previously received conditional bail in July 2024. A subsequent report said the court granted conditional bail again after the December arrest."},
      sources:[SAVUKKU_SOURCES.ndpsWarrant,{n:"The New Indian Express",u:"https://www.newindianexpress.com/states/tamil-nadu/2024/Dec/25/savukku-shankar-granted-conditional-bail-in-ganja-case"}]},
    {n:10,date:"2025-12-13",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police arrested Shankar in connection with complaints concerning alleged extortion from a film producer. Shankar denied the allegations and described the case as malicious. This prosecution is separate from the interview-related FIRs and the NDPS case."},
      sources:[SAVUKKU_SOURCES.interimBail,SAVUKKU_SOURCES.extortionReport]},
    {n:13,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"After the interim-bail period in the extortion case expired and Shankar did not surrender, police arrested him in Ongole, Andhra Pradesh. A separate case was then registered over an alleged attack on police personnel while he was being transported to Puzhal prison."},
      sources:[SAVUKKU_SOURCES.arrestApr,SAVUKKU_SOURCES.stoneBail]},
    {n:14,date:"2026-04-09",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"A separate preventive-detention order was issued against Shankar under the Tamil Nadu Goondas Act. This was not a conviction in any of the criminal cases."},
      sources:[SAVUKKU_SOURCES.goondasRevoked]},
    {n:15,date:"2026-04-08",type:"event",person:"savukku_police",mentions:["savukku"],
      text:{en:"Police registered a separate case alleging that Shankar and others attacked escorting personnel and pelted stones during his transport after the Ongole arrest. Shankar disputed the prosecution account. The case is not part of the 2025 extortion prosecution."},
      sources:[SAVUKKU_SOURCES.stoneBail,SAVUKKU_SOURCES.stoneStay]},
    {n:16,date:"2026-05-13",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted conditional bail to Shankar in the separate case alleging an attack on police personnel. Bail did not decide the merits of the allegations."},
      sources:[SAVUKKU_SOURCES.stoneBail]},
    {n:17,date:"2026-05-20",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court granted bail to Shankar in the 2025 extortion case after noting that the investigation was complete and a charge sheet had been filed. The case continued; bail was not an acquittal."},
      sources:[SAVUKKU_SOURCES.extortionBail]},
    {n:18,date:"2026-05-21",type:"reaction",person:"savukku_police",mentions:["savukku"],
      text:{en:"The Tamil Nadu government revoked the preventive-detention order under the Goondas Act after the Advisory Board found insufficient grounds for continued detention. The revocation did not terminate the separate criminal prosecutions."},
      sources:[SAVUKKU_SOURCES.goondasRevoked]},
    {n:19,date:"2026-06-01",type:"court",person:"mhc",mentions:["savukku","savukku_police"],
      text:{en:"The Madras High Court restrained police from filing a final report in the separate police-assault/attempt-to-murder case until disposal of Shankar's petition seeking to quash that FIR. The petition was listed for further hearing on 19 June 2026; a later outcome was not verified."},
      sources:[SAVUKKU_SOURCES.stoneStay]},
    {n:20,date:"2026-07-31",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court disposed of the suo motu criminal-contempt proceedings initiated in 2022, stating that no further orders were required. The earlier six-month sentence had been suspended by the Supreme Court in November 2022."},
      sources:[SAVUKKU_SOURCES.contemptClosed]},
    {n:21,date:"2026-09-29",type:"court",person:"egmoremagistrate",mentions:["savukku"],
      text:{en:"An Egmore magistrate court convicted Shankar in a separate case arising from a former newsreader's 2013 complaint and imposed imprisonment and a ₹20,000 fine. Media reports differ on whether the effective prison term was three years total or three years under each of two provisions. Shankar was reportedly given 30 days to appeal; the appeal and sentence-suspension status were not established by 7 December 2026."},
      sources:[SAVUKKU_SOURCES.newsreaderConviction,SAVUKKU_SOURCES.newsreaderOther]},
    {n:22,date:"2026-11-04",type:"court",person:"mhc",mentions:["savukku"],
      text:{en:"The Madras High Court dismissed Shankar's petition to quash the charge sheet in the Adambakkam extortion case and directed the trial court to complete the trial within six months from receipt of the order. The dismissal is not a conviction; Shankar may raise his defence before the trial court."},
      sources:[SAVUKKU_SOURCES.extortionOrder,SAVUKKU_SOURCES.extortionReport]}
  ],
  questions:[
    {status:"open",q:{en:"Has Shankar filed an appeal against the 29 September 2026 conviction, and has any court suspended the sentence pending appeal?"}},
    {status:"open",q:{en:"What is the current procedural status of the 2025 extortion case after the High Court refused to quash its charge sheet on 4 November 2026?"}},
    {status:"open",q:{en:"What happened to the petition seeking to quash the separate case alleging an attack on police personnel, and was the restraint on filing a final report later modified?"}},
    {status:"open",q:{en:"What is the current status of the Theni NDPS case and its trial after the 2024 charge sheet, bail and non-bailable warrant proceedings?"}},
    {status:"open",q:{en:"What is the final appellate status of the 2022 criminal-contempt sentence, after the Supreme Court suspended it and the Madras High Court disposed of the contempt proceedings in July 2026?"}},
    {status:"open",q:{en:"What is the present case-by-case count of pending FIRs, charge sheets, trials, appeals and closed proceedings? The 37-case figure in the January 2026 Supreme Court record is a dated snapshot, not a current total."}}
  ],
  promises:[], documents:[], related:[
    {id:"savukku-interview-firs",why:{en:"Connected FIRs arising from the 2024 interview"}},
    {id:"savukku-extortion-case",why:{en:"Separate 2025 extortion prosecution"}},
    {id:"savukku-police-assault-case",why:{en:"Separate 2026 case alleging an attack on police personnel"}},
    {id:"savukku-newsreader-case",why:{en:"Separate case arising from the former newsreader's complaint and 2026 conviction"}}
  ]
});
