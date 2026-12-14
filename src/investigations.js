/* Investigation tab: open questions 1value is pursuing on a story.
   Rules: every question rests on a sourced fact ("why"); it names who must answer (office first, a name only where sourced) and the record that settles it;
   it implies no motive the record does not support. A question changes status only with a source.
   status: "open" | "partial" | "answered"   (answer + answerSource required for partial/answered) */
const INVESTIGATIONS = {
  "TN-2026-039": {
    reviewed: "2026-12-14",
    groups: [
      ["escape", "How did it get out?"],
      ["wall", "Why did the outer wall fail?"],
      ["decisions", "Decisions and timing"],
      ["account", "Accountability"]
    ],
    questions: [
      { g: "escape", status: "open",
        q: "Which barrier failed, and how?",
        why: "State: latch damaged, lock intact. Sources: one lock badly damaged, the other weak. Both cannot be true.",
        who: "Zoo Director, Arignar Anna Zoological Park",
        from: "Inquiry report; 5 Dec incident report (RTI)",
        src: [["The Federal", "https://thefederal.com/category/states/south/tamil-nadu/vandalur-tiger-reserve-central-body-security-audit-possible-lapses-265759"], ["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] },
      { g: "escape", status: "open",
        q: "When were the two locks last inspected and repaired?",
        why: "A backup lock exists for when the first fails. Both weak means poor upkeep.",
        who: "Zoo Director, Arignar Anna Zoological Park",
        from: "Maintenance logs, Sept–Dec (RTI)",
        src: [["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] },
      { g: "escape", status: "open",
        q: "Who checked the tiger after its last feed on Friday night?",
        why: "Last seen at feeding on 4 Dec; missing next morning.",
        who: "Zoo Director, Arignar Anna Zoological Park",
        from: "Night-duty roster and keeper log (RTI)",
        src: [["The Week (PTI)", "https://www.theweek.in/wire-updates/national/2026/12/05/tiger-escapes-from-vandalur-zoo-in-chennai-search-on-to-recapture.html"]] },
      { g: "escape", status: "open",
        q: "What does the CCTV footage show?",
        why: "Footage was being examined. Nothing released.",
        who: "Zoo Director; State inquiry committee",
        from: "Inquiry report; the footage",
        src: [["Madhyamam", "https://madhyamamonline.com/amp/india/maneater-tiger-escapes-from-vandalur-zoo-rescue-centre-search-operation-launched-1579035"]] },
      { g: "wall", status: "open",
        q: "How high was the wall where it crossed, and was it flagged before?",
        why: "Footprints found where the wall was shorter. Now being raised to 12 ft.",
        who: "Chief Wildlife Warden Rakesh Kumar Dogra",
        from: "Wall specifications, past inspections (RTI)",
        src: [["DT Next", "https://www.dtnext.in/news/chennai/vandalur-tiger-escape-administrative-inquiry-ordered-compound-wall-height-to-be-raised-to-12-feet"]] },
      { g: "wall", status: "open",
        q: "Was this enclosure approved for a tiger that had killed two people?",
        why: "The CZA has now sought a security audit of the park.",
        who: "Central Zoo Authority, Member Secretary V Clement Ben",
        from: "CZA approval records and security audit",
        src: [["The Federal", "https://thefederal.com/category/states/south/tamil-nadu/vandalur-tiger-reserve-central-body-security-audit-possible-lapses-265759"]] },
      { g: "decisions", status: "open",
        q: "Who sought the kill order on day 3, and on what basis?",
        why: "High Court: the order looked mechanical; warned against outside pressure.",
        who: "Chief Wildlife Warden (signed the order); Zoo Director (requested it)",
        from: "Court record; file notings (RTI)",
        upd: [8, 11] },
      { g: "decisions", status: "open",
        q: "Were enough officials free to handle it?",
        why: "Same week: the President's visit, Thiruparankundram contempt case, Karur chargesheet.",
        who: "Chief Secretary M. Sai Kumar",
        from: "Deployment orders",
        story: [["TN-2026-004", 17], ["TN-2026-002", 17]] },
      { g: "decisions", status: "open",
        q: "Which other stories lost attention during the tiger week?",
        why: "This story led 1value updates from 1–14 Dec.",
        who: "1value (our own analysis)",
        from: "Coverage count, before vs during" },
      { g: "account", status: "open",
        q: "Will the State inquiry and the CZA audit be published, and when?",
        why: "Both announced; no deadline for either.",
        who: "Forest Minister; Central Zoo Authority",
        from: "Published reports",
        upd: [13] },
      { g: "account", status: "open",
        q: "Has anyone been held responsible?",
        why: "No action announced as of 8 Dec.",
        who: "Tamil Nadu Forest Department",
        from: "Government orders",
        src: [["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] }
    ]
  }
};

/* Questions for every other story. Each rests on that story's own sourced updates (upd). */
const INVESTIGATIONS_MORE = {
  "TN-2026-001": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Who approved purchases while the procurement policy was not followed?", "why": "The State told the High Court the policy had not been followed for three years.", "who": "School Education Department; Directorate of Public Libraries", "from": "Purchase files and approval orders (RTI)", "upd": [18]},
    {"status": "open", "q": "Has the court's transparency direction been obeyed?", "why": "The Madurai Bench issued contempt notices to the Principal Secretary and the former Director of Public Libraries.", "who": "Principal Secretary, School Education Department", "from": "Compliance affidavit before the Madurai Bench", "upd": [17]},
    {"status": "open", "q": "How much public money was paid, and can it be recovered?", "why": "The DVAC has told the court of ₹1.74 crore paid; the full figure is not public.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "DVAC chargesheet", "upd": [18]},
    {"status": "open", "q": "When will the DVAC file its chargesheet?", "why": "The court-appointed monitor reports progress; the next report is due on 8 January 2027.", "who": "DVAC Director", "from": "Chargesheet; monitoring officer's report", "upd": [21]}
  ] },
  "TN-2026-002": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the CBI chargesheet been filed in court, and whom does it name?", "why": "It went to the Supreme Court's supervisory committee; filing in the Tiruchirappalli court was expected but not confirmed.", "who": "Central Bureau of Investigation", "from": "Tiruchirappalli court record", "upd": [17, 16]},
    {"status": "open", "q": "Who allowed a rally that drew 27,000 people against 10,000 expected?", "why": "Police gave these figures; the party president arrived more than seven hours late.", "who": "Karur district police; rally organisers", "from": "Permission file; CBI chargesheet", "upd": [1]},
    {"status": "open", "q": "Will the government jobs given to families stand?", "why": "The High Court quashed them; the Supreme Court stayed that order.", "who": "Supreme Court (pending)", "from": "Final Supreme Court order", "upd": [13, 14]}
  ] },
  "TN-2026-003": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the seven police officers do, or fail to do?", "why": "A fresh FIR names them over lapses in the first probe; their names went to the court in a sealed cover.", "who": "Special Investigation Team", "from": "FIR; sealed-cover report", "upd": [25, 27]},
    {"status": "open", "q": "When will the remaining minors' cases be charged?", "why": "Chargesheets cover 13 of the 18 minors identified.", "who": "Special Investigation Team", "from": "Chargesheets", "upd": [26]},
    {"status": "open", "q": "Who received money and gold while the first probe was pending?", "why": "The SIT alleges an accused received large sums and gold from Veeramani during that time.", "who": "Special Investigation Team", "from": "Evidence placed before the High Court", "upd": [21]}
  ] },
  "TN-2026-004": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why did the State not light the lamp after the court orders?", "why": "The Supreme Court called the failure flagrant disobedience and issued contempt notices.", "who": "Chief Secretary M. Sai Kumar; HR&CE Department", "from": "Supreme Court contempt hearing", "upd": [9, 16]},
    {"status": "open", "q": "Will the State seek a review of the flag-hoisting directions?", "why": "The dargah has asked for one and its sit-in continues.", "who": "Government of Tamil Nadu", "from": "Government decision or court filing", "upd": [18, 19]},
    {"status": "open", "q": "What is the government's stated position on the dispute?", "why": "Political leaders have publicly asked the Chief Minister to state it.", "who": "Chief Minister's Office", "from": "Official statement", "upd": [12]}
  ] },
  "TN-2026-005": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Who were the brokers, officers and selection-committee members?", "why": "The Supreme Court asked this, criticising the naming of over 2,000 job seekers as accused.", "who": "Tamil Nadu Police; Special Public Prosecutor", "from": "Revised chargesheet", "upd": [8]},
    {"status": "open", "q": "When will charges be framed?", "why": "The Supreme Court told the trial court to defer proceedings to the week of 14 December.", "who": "Supreme Court; trial court", "from": "Court orders", "upd": [11]}
  ] },
  "TN-2026-006": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the High Court decide the appeals and the death sentences?", "why": "The hearing has been adjourned repeatedly through 2026.", "who": "Madras High Court, Madurai Bench", "from": "Judgment", "upd": [10, 11]},
    {"status": "open", "q": "Has a senior advocate been appointed to assist the court?", "why": "The bench sought a Registry report on this.", "who": "High Court Registry", "from": "Court order", "upd": [11]}
  ] },
  "TN-2026-007": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why has the forensic lab not reported on 19 phones and 61 towers?", "why": "The sessions judge sought a written explanation.", "who": "National Forensic Science Laboratory; CB-CID", "from": "NFSL report", "upd": [6]},
    {"status": "open", "q": "Has a special public prosecutor been appointed?", "why": "The judge advised the government to appoint one.", "who": "Home Department, Government of Tamil Nadu", "from": "Appointment order", "upd": [6]},
    {"status": "open", "q": "What did questioning the 18 people named by suspects produce?", "why": "The High Court asked the CB-CID to examine them; over 200 people were questioned.", "who": "CB-CID", "from": "Supplementary chargesheet", "upd": [4]}
  ] },
  "TN-2026-008": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was the complaint closed without an FIR?", "why": "An ASP's inquiry found no prima facie case; the High Court questioned the closure.", "who": "Superintendent of Police, Tiruchirappalli", "from": "Preliminary-enquiry records", "upd": [10, 11]},
    {"status": "open", "q": "Why did local police not act on the complaint?", "why": "The petition seeks action against the Manachanallur police inspector.", "who": "Manachanallur police", "from": "Complaint register", "upd": [7]},
    {"status": "open", "q": "Will an FIR be registered?", "why": "The High Court has called for the full records.", "who": "Madras High Court (pending)", "from": "Court order", "upd": [11]}
  ] },
  "TN-2026-096": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the earlier watcher arrangement been restored?", "why": "The High Court directed the Forest Department to restore it.", "who": "Field Director, Mudumalai Tiger Reserve", "from": "Compliance report", "upd": [2]},
    {"status": "open", "q": "Was the outsourcing contract awarded?", "why": "Bids opened on 8 December; no award is on record.", "who": "Mudumalai Tiger Reserve", "from": "Tender award record", "upd": [1]}
  ] },
  "TN-2026-028": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Where did the money police say was collected go?", "why": "Police allege about ₹100 crore was collected for approvals, sometimes called a \"party fund\". Nothing is proven.", "who": "Central Crime Branch, Chennai", "from": "Chargesheet", "upd": [1]},
    {"status": "open", "q": "Which school approvals were granted in this period?", "why": "The allegation is money for government approvals.", "who": "School Education Department", "from": "Approval files (RTI)", "upd": [1]},
    {"status": "open", "q": "When will the chargesheet be filed?", "why": "The special court called the probe early-stage; bail has since been granted.", "who": "Central Crime Branch, Chennai", "from": "Chargesheet", "upd": [10, 13]}
  ] },
  "TN-2026-009": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the DVAC searches at 25 places find?", "why": "Searches covered homes and premises linked to Nehru and others.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "Seizure report; chargesheet", "upd": [9]},
    {"status": "open", "q": "Which jobs and tenders are covered, and for how much?", "why": "The ED's material alleged a cash-for-jobs racket and bribery in contracts.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "FIR and chargesheet", "upd": [1]},
    {"status": "open", "q": "What role is Kavi Prasad alleged to have played?", "why": "Investigators accuse him of acting as a go-between.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "Chargesheet", "upd": [11]}
  ] },
  "TN-2026-010": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why did 33 of 57 prosecution witnesses turn hostile?", "why": "The trial court acquitted all seven accused for lack of evidence.", "who": "Villupuram police; prosecution", "from": "Trial record", "upd": [4]},
    {"status": "open", "q": "Why was the State's appeal filed 166 days late?", "why": "The High Court has issued notice on condoning the delay.", "who": "Public Prosecutor, Government of Tamil Nadu", "from": "Delay-condonation petition", "upd": [7]},
    {"status": "open", "q": "What happened to the cash and deposits the ED seized?", "why": "The ED case has since been quashed.", "who": "Enforcement Directorate", "from": "ED statement or court order", "upd": [3, 6]}
  ] },
  "TN-2026-011": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the DVAC's own FIR find in bar tenders and transport contracts?", "why": "The new FIR relies partly on ED documents, while the ED's case is stayed.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "FIR and chargesheet", "upd": [9]},
    {"status": "open", "q": "When will the Supreme Court hear TASMAC's appeals?", "why": "They wait on the review of the 2022 PMLA judgment; the review bench was reconstituted.", "who": "Supreme Court (pending)", "from": "Cause list and orders", "upd": [7, 11]},
    {"status": "open", "q": "Where did the alleged ₹1,000 crore go?", "why": "The ED alleged siphoning through rigged tenders and cash deals. Nothing is proven.", "who": "Enforcement Directorate", "from": "ED complaint, if the stay is lifted", "upd": [1]}
  ] },
  "TN-2026-012": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Did the Chief Minister's affidavit leave out a ₹30 crore land purchase?", "why": "The High Court found the voter's petition shows a valid cause of action and sent it to trial.", "who": "Madras High Court (trial pending)", "from": "Trial record; affidavit and land records", "upd": [7]},
    {"status": "open", "q": "Will the Supreme Court stop the trial?", "why": "The Chief Minister's counsel said he would challenge the 27 November order.", "who": "Supreme Court (pending)", "from": "Supreme Court order", "upd": [8]},
    {"status": "open", "q": "Will the petition be decided within six months?", "why": "The judge noted election petitions should be decided in six months.", "who": "Madras High Court", "from": "Judgment date", "upd": [4]}
  ] },
  "TN-2026-013": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the CBI file a chargesheet, and who supplied the methanol?", "why": "The CBI was reported speeding up its probe; no chargesheet is reported.", "who": "Central Bureau of Investigation", "from": "Chargesheet", "upd": [12]},
    {"status": "open", "q": "What action has been taken on the Commission's findings against officials?", "why": "It blamed serious negligence by police, prohibition and revenue officials and a nexus with sellers.", "who": "Home Department, Government of Tamil Nadu", "from": "Action-taken report", "upd": [13]},
    {"status": "open", "q": "Who are the 'real culprits' the High Court referred to?", "why": "The court said those arrested were small players.", "who": "Central Bureau of Investigation", "from": "Chargesheet", "upd": [9]}
  ] },
  "TN-2026-014": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What evidence ties the three accused to the tank?", "why": "The CB-CID cited 87 towers and nearly 400 witnesses; the villagers reject the finding.", "who": "CB-CID", "from": "Chargesheet; trial record", "upd": [5]},
    {"status": "open", "q": "Why was the case moved out of the SC/ST special court?", "why": "The prosecution said there was no motive under the SC/ST Act.", "who": "Public Prosecutor, Pudukkottai", "from": "Transfer order and petition", "upd": [6]},
    {"status": "open", "q": "Will the villagers' demand for a fresh probe be heard?", "why": "They boycotted the 2026 poll; the High Court refused a CBI transfer.", "who": "Government of Tamil Nadu", "from": "Government decision", "upd": [8, 9]}
  ] },
  "TN-2026-015": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the CBI file its chargesheet?", "why": "Nine accused got statutory bail because no chargesheet was before the court within 90 days.", "who": "Central Bureau of Investigation", "from": "Chargesheet", "upd": [10]},
    {"status": "open", "q": "What is the CBI's status report to the Supreme Court?", "why": "The Court asked for it within two weeks; the CBI sought three more months.", "who": "Central Bureau of Investigation", "from": "Status report", "upd": [11]},
    {"status": "open", "q": "Was gang rivalry the full motive?", "why": "That was the Chennai police's theory before the case moved to the CBI.", "who": "Central Bureau of Investigation", "from": "Chargesheet", "upd": [9]}
  ] },
  "TN-2026-016": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was action dropped against the former Collector, IG and DIG?", "why": "The State's affidavit says so, while proceedings against others are pending. It will not revisit the decision.", "who": "Home Department, Government of Tamil Nadu", "from": "Government orders; affidavit", "upd": [12, 13]},
    {"status": "open", "q": "Will the families get the extra ₹25 lakh the Commission recommended?", "why": "The State says it will not pay it.", "who": "Government of Tamil Nadu; Madras High Court", "from": "Court ruling", "upd": [13]},
    {"status": "open", "q": "Where does the government stand on Vedanta's green copper plan?", "why": "The plan is in the High Court; no response to a request to reject it was reported.", "who": "Government of Tamil Nadu", "from": "Affidavit or policy decision", "upd": [10, 11]}
  ] },
  "TN-2026-017": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will the family be shown the school's CCTV footage?", "why": "The mother has asked for it since 2023.", "who": "CB-CID; Kallakurichi court", "from": "Court order on disclosure", "upd": [7, 9]},
    {"status": "open", "q": "What did the forensic report on the student's phone show?", "why": "Police said their final report would follow it.", "who": "CB-CID", "from": "Forensic report", "upd": [7]},
    {"status": "open", "q": "Why is the mother named first accused in the violence case?", "why": "The chargesheet names 916 people.", "who": "Special Investigation Team", "from": "Chargesheet", "upd": [10, 11]}
  ] },
  "TN-2026-018": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the trial end?", "why": "It has run since 2023; the High Court asked for two dedicated courts.", "who": "Union and State governments; NIA court", "from": "Reports to the High Court", "upd": [12]},
    {"status": "open", "q": "Have the two dedicated courts been set up?", "why": "The High Court sought reports on setting them up.", "who": "Union Home Ministry; Government of Tamil Nadu", "from": "Government orders", "upd": [12]}
  ] },
  "TN-2026-019": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Have all safety clearances been obtained before the pipeline restarts?", "why": "The NGT made reopening subject to safety, shipping and maritime clearances.", "who": "Coromandel International; TNPCB", "from": "Clearance certificates (RTI)", "upd": [7]},
    {"status": "open", "q": "Who paid cash to residents to drop protests?", "why": "Residents say they were paid; the company denies any payouts.", "who": "Government of Tamil Nadu (inquiry sought)", "from": "Inquiry findings", "upd": [9, 10]},
    {"status": "open", "q": "What are the Union and State replies on sealing the plant?", "why": "The High Court directed both to reply.", "who": "Union and State governments", "from": "Counter-affidavits", "upd": [11]}
  ] },
  "TN-2026-020": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How much oil spilled: 517 tonnes or 14.48?", "why": "Two IIT-Madras departments gave estimates 35 times apart.", "who": "TNPCB; National Green Tribunal", "from": "Tribunal's finding", "upd": [8, 11]},
    {"status": "open", "q": "Has CPCL deposited the ₹19 crore the tribunal required?", "why": "The deposit was a condition for its appeal.", "who": "Chennai Petroleum Corporation", "from": "Tribunal record", "upd": [10]},
    {"status": "open", "q": "Who will pay the full damages, and when?", "why": "The TNPCB demanded ₹73.68 crore; the notice is stayed.", "who": "National Green Tribunal (pending)", "from": "Final order", "upd": [9, 10]}
  ] },
  "TN-2026-021": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What will happen to the 1,700 acres already acquired?", "why": "The government said it could go to industries; a court case seeks to stop reallotment.", "who": "Industries Department; Madras High Court", "from": "Government order; court ruling", "upd": [8, 10]},
    {"status": "open", "q": "Why was the project dropped, and on what study?", "why": "A petitioner calls the decision arbitrary.", "who": "Government of Tamil Nadu", "from": "Decision file (RTI)", "upd": [10]},
    {"status": "open", "q": "Where will Chennai's second airport go?", "why": "The Airports Authority is to study two other sites.", "who": "Airports Authority of India", "from": "Site study report", "upd": [11]}
  ] },
  "TN-2026-022": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the Arcot Road stations and other stretches open?", "why": "Six stations are about ten months behind, now due by March 2027.", "who": "Chennai Metro Rail Limited", "from": "CMRL schedule", "upd": [13]},
    {"status": "open", "q": "When will Koyambedu–Trade Centre carry passengers?", "why": "The June 2026 target slipped to a November trial; service is expected in 2027.", "who": "Chennai Metro Rail Limited", "from": "Safety approval and opening date", "upd": [11]},
    {"status": "open", "q": "How much of the ₹63,246 crore has been spent?", "why": "The Union says it released ₹14,545.91 crore; progress was 54.62% in June.", "who": "CMRL; Union Housing Ministry", "from": "Expenditure statement", "upd": [10]}
  ] },
  "TN-2026-023": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the ASI publish the first two seasons' report?", "why": "The High Court's nine-month deadline passed in November 2024.", "who": "Archaeological Survey of India", "from": "Published report", "upd": [1]},
    {"status": "open", "q": "What exactly does the ASI say is incomplete?", "why": "The Union minister says the report needs scientific validation; its author says it is done.", "who": "ASI Director General", "from": "Review committee's findings", "upd": [13, 14]},
    {"status": "open", "q": "What did the ASI's five-member review committee find, and when will it report?", "why": "It was set up to re-examine the report at the site before publication.", "who": "ASI review committee", "from": "Committee report (RTI)", "upd": [11]}
  ] },
  "TN-2026-024": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the Nilekani task force decided on Class 12 marks?", "why": "The State argued its case; no decision is reported.", "who": "Union Education Ministry task force", "from": "Task force report", "upd": [12]},
    {"status": "open", "q": "What will the Centre do with the Assembly's August resolution?", "why": "It asked the Centre to abolish NEET and amend central laws.", "who": "Union Education Ministry", "from": "Formal reply to the State", "upd": [11]}
  ] },
  "TN-2026-025": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was the Private Universities (Amendment) Bill reserved?", "why": "The Governor assented to 12 of 13 bills and held back this one.", "who": "Governor's Office (Lok Bhavan)", "from": "Reasons recorded for reservation", "upd": [10]},
    {"status": "open", "q": "What did the President decide on bills reserved by the earlier Governor?", "why": "The Supreme Court had treated 10 bills as having received assent.", "who": "President's Secretariat; Union Home Ministry", "from": "Decisions on reserved bills", "upd": [1]}
  ] },
  "TN-2026-026": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How much Samagra Shiksha money is held back, and for how long?", "why": "Figures differ: ₹2,151.59 crore in court, ₹3,284 crore and ₹5,109 crore in public claims.", "who": "Union Education Ministry", "from": "Release statement per year", "upd": [6, 9, 10]},
    {"status": "open", "q": "Is release tied to signing the PM SHRI agreement?", "why": "The State says yes; the Union minister denies withholding over NEP.", "who": "Union Education Ministry", "from": "Supreme Court pleadings", "upd": [6, 9]},
    {"status": "open", "q": "Will the State sign PM SHRI?", "why": "The new government said it would study the conditions.", "who": "School Education Department, Tamil Nadu", "from": "Government decision", "upd": [8]}
  ] },
  "TN-2026-027": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Is the Centre appraising Karnataka's project report?", "why": "Reports say a central team visited the site; Tamil Nadu objects to any review without its consent.", "who": "Union Jal Shakti Ministry; Central Water Commission", "from": "Appraisal status (RTI)", "upd": [9, 12]},
    {"status": "open", "q": "What did the Jal Shakti Minister tell Tamil Nadu?", "why": "Tamil Nadu's ministers met him with a memorandum.", "who": "Union Jal Shakti Minister", "from": "Written reply", "upd": [12]}
  ] },
  "IN-2026-001": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How did subject experts reach full question sets?", "why": "The CBI cites no frisking, no CCTV control room and weak security.", "who": "National Testing Agency", "from": "Security audit; chargesheet", "upd": [12]},
    {"status": "open", "q": "Has anyone at the NTA been held accountable for the security gaps?", "why": "Officials say no NTA or government official was named.", "who": "Union Education Ministry; NTA", "from": "Departmental action record", "upd": [13]},
    {"status": "open", "q": "When will the trial finish?", "why": "Charges are framed against 14 accused; daily hearings were ordered.", "who": "Special court (CBI)", "from": "Judgment", "upd": [14]}
  ] },
  "IN-2026-002": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the AAIB publish its final report?", "why": "The October 2026 draft target was missed; the Centre asked for more weeks.", "who": "Aircraft Accident Investigation Bureau", "from": "Final report", "upd": [7, 9]},
    {"status": "open", "q": "Why did both fuel switches move to cut-off?", "why": "Boeing's tests found no abnormality in the switch; wider checks continue.", "who": "AAIB; DGCA", "from": "Final report", "upd": [8]},
    {"status": "open", "q": "Must families waive all claims to get the final settlement?", "why": "A reported Air India offer asks for a waiver against the airline, Boeing and others.", "who": "Air India", "from": "Settlement terms", "upd": [5]}
  ] },
  "IN-2026-003": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How did the gunmen reach Baisaran unchallenged?", "why": "Two local men are accused of sheltering them in a hut before the attack.", "who": "Union Home Ministry; J&K Police", "from": "Security review findings", "upd": [5]},
    {"status": "open", "q": "What will India do to bring Hafiz Saeed to trial?", "why": "A non-bailable warrant was issued; he is in Pakistan.", "who": "Ministry of External Affairs; NIA", "from": "Extradition steps", "upd": [9]}
  ] },
  "IN-2026-004": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the 24,000 people in relief camps go home?", "why": "Displaced groups demand a time-bound roadmap by 22 December.", "who": "Government of Manipur", "from": "Resettlement roadmap", "upd": [9, 11]},
    {"status": "open", "q": "Who carried out the 13 November ambush in Ukhrul?", "why": "Four civilians were killed; responsibility is not confirmed.", "who": "Manipur Police", "from": "Investigation findings", "upd": [10]}
  ] },
  "IN-2026-005": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many waqf properties have changed status while the case is pending?", "why": "Petitioners pressed for an early hearing on this ground.", "who": "Union Minority Affairs Ministry", "from": "UMEED portal data", "upd": [10]},
    {"status": "open", "q": "Will the final hearing proceed on 21 January 2027?", "why": "Pleadings must be complete by 31 December.", "who": "Supreme Court", "from": "Hearing record", "upd": [10]}
  ] },
  "IN-2026-006": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was the inquiry against three police officers dropped?", "why": "The state accepted their written defence.", "who": "Karnataka Home Department", "from": "Order dropping the inquiry (RTI)", "upd": [12]},
    {"status": "open", "q": "When will the chargesheet be filed?", "why": "The High Court barred filing until it rules on pleas to quash the FIRs.", "who": "Karnataka High Court (pending)", "from": "Court ruling", "upd": [10]}
  ] },
  "IN-2026-007": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many people died: 37 or at least 82?", "why": "A BBC Hindi count found at least 82 deaths against the official 37.", "who": "Government of Uttar Pradesh", "from": "Death list filed in the High Court", "upd": [8, 9]},
    {"status": "open", "q": "When will the judicial commission's report be made public?", "why": "Its remit was widened and its timeline extended.", "who": "Government of Uttar Pradesh", "from": "Commission report", "upd": [6, 10]},
    {"status": "open", "q": "Why were some families paid in cash without recognition of a stampede death?", "why": "The BBC investigation reported such payments.", "who": "Prayagraj district administration", "from": "Payment records", "upd": [9]}
  ] },
  "IN-2026-008": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will all survivors get township houses?", "why": "The promise was 'before the next monsoon'; completion is now due 30 November.", "who": "Government of Kerala", "from": "Handover records", "upd": [5, 9]},
    {"status": "open", "q": "Why are shop-owner compensation and livelihood grants unpaid?", "why": "Survivors raised this on the second anniversary.", "who": "Kerala Revenue Department", "from": "Payment status", "upd": [7]}
  ] },
  "WD-2026-001": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why does the interim report drop the term \"mass grave\"?", "why": "Three earlier reports used it; the magistrate found no reasonable explanation for the change.", "who": "Somadeva, excavation lead; Jaffna Magistrate's Court", "from": "Report and court record", "upd": [7, 8]},
    {"status": "open", "q": "When will the children's remains be examined?", "why": "Examination began with adults.", "who": "Jaffna Magistrate's Court; Judicial Medical Officers", "from": "Court schedule", "upd": [9]},
    {"status": "open", "q": "Will any remains be identified?", "why": "No one has been identified so far.", "who": "Forensic anthropology team; Jaffna court", "from": "Forensic report", "upd": [11]}
  ] },
  "WD-2026-002": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many Indians are still trapped in scam compounds?", "why": "The MEA said about 150 remained in Myanmar in June; it gives no total across countries.", "who": "Ministry of External Affairs", "from": "Country-wise figures", "upd": [9, 11]},
    {"status": "open", "q": "Have the recruiters behind the trafficking been caught?", "why": "The alleged kingpin in the NIA case is absconding.", "who": "National Investigation Agency; CBI", "from": "Arrests and chargesheets", "upd": [8, 10]}
  ] },
  "TN-2026-042": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How much was spent on printing and transporting the books?", "why": "A legal notice claims ₹8.94 crore came from the Common Good Fund.", "who": "HR&CE Department", "from": "Expenditure records (RTI)", "upd": [5]},
    {"status": "open", "q": "Did the 11.27 lakh books reach the 203 temple outlets?", "why": "They were reported stocked in Chennai, ready for distribution.", "who": "HR&CE Department", "from": "Dispatch and sales records", "upd": [3, 4]},
    {"status": "open", "q": "Was the Common Good Fund used within the law?", "why": "Section 97 limits what the fund may be used for; the claim is disputed.", "who": "HR&CE Commissioner", "from": "Fund sanction orders", "upd": [6]}
  ] },
  "TN-2026-029": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why did the city flood in October with 95% of the drains done?", "why": "Over 150 mm fell in hours; north Chennai was worst hit.", "who": "Greater Chennai Corporation", "from": "Post-monsoon review", "upd": [6, 7]},
    {"status": "open", "q": "When will the airport stormwater drain be finished?", "why": "Only 2.3 km of 4.3 km was complete in November.", "who": "Greater Chennai Corporation; Airports Authority", "from": "Work completion report", "upd": [9]},
    {"status": "open", "q": "Have the CAG's 2015 flood-audit findings been acted on?", "why": "The CAG found weak drainage coverage, missing links and delayed desilting.", "who": "Government of Tamil Nadu", "from": "Action-taken note to the Assembly", "upd": [1]}
  ] },
  "IN-2026-009": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What is Tamil Nadu's official position on ratification?", "why": "No position was announced and no special session proposed.", "who": "Government of Tamil Nadu", "from": "Cabinet decision or Assembly resolution", "upd": [14]},
    {"status": "open", "q": "How many seats will Tamil Nadu have after the revision?", "why": "The package proposes a 50% increase in seats.", "who": "Union Law Ministry; Delimitation Commission", "from": "Seat allocation table", "upd": [13]}
  ] },
  "IN-2026-010": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Did Karnataka meet the daily flows the CWMA directed?", "why": "The CWMA found no backlog shortfall; Tamil Nadu disputed it.", "who": "Cauvery Water Management Authority", "from": "Monthly flow records at Biligundlu", "upd": [8, 9]},
    {"status": "open", "q": "What will Tamil Nadu do after the Supreme Court dismissed its pleas?", "why": "The Court left monitoring to the CWMA.", "who": "Water Resources Department, Tamil Nadu", "from": "Government statement", "upd": [10]}
  ] },
  "IN-2026-011": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the first phase of the expert evaluation find?", "why": "It covered the main dam, gallery and Baby Dam, including seismic vulnerability.", "who": "National Dam Safety Authority", "from": "Evaluation report", "upd": [8]},
    {"status": "open", "q": "Has Kerala nominated its independent expert?", "why": "The NDSA asked Kerala to replace a member who could not continue.", "who": "Government of Kerala", "from": "Nomination letter", "upd": [6, 7]}
  ] },
  "TN-2026-030": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many cases is Savukku Shankar facing now, and at what stage?", "why": "A 2025 police list showed 38 cases; several have moved since.", "who": "Tamil Nadu Police", "from": "Updated status report to the High Court", "upd": [18, 22]},
    {"status": "open", "q": "Will the extortion trial finish within six months?", "why": "The High Court directed the trial court to complete it.", "who": "Trial court, Chennai", "from": "Judgment", "upd": [22]}
  ] },
  "TN-2026-031": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How much does Vettri Payanam cost, and how is it paid for?", "why": "The 2026–27 estimate of ₹3,999 crore was set before the October expansion.", "who": "Transport Department, Tamil Nadu", "from": "Budget and subsidy figures", "upd": [6, 9]},
    {"status": "open", "q": "Are transport corporations being reimbursed in full?", "why": "The State said in 2021 the extra cost would be reimbursed as a subsidy.", "who": "Finance Department, Tamil Nadu", "from": "Reimbursement records", "upd": [1]}
  ] },
  "TN-2026-032": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What happened to the 15 FIRs transferred to Coimbatore?", "why": "The Supreme Court ordered them examined with the primary case.", "who": "Coimbatore Cyber Crime Police", "from": "Final reports", "upd": [3, 4]},
    {"status": "open", "q": "Why were so many FIRs filed over one interview?", "why": "Multiple districts registered cases over the same remarks.", "who": "Tamil Nadu Police", "from": "FIR records", "upd": [1, 2]}
  ] },
  "TN-2026-033": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the trial begin and end?", "why": "The High Court refused to quash the chargesheet and set a six-month deadline.", "who": "Trial court, Chennai", "from": "Court schedule", "upd": [7]}
  ] },
  "TN-2026-034": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What happened during the transfer from Ongole to Puzhal?", "why": "Police allege an attack on escorts; Shankar disputes their account.", "who": "Tamil Nadu Police", "from": "Escort records; CCTV", "upd": [1]},
    {"status": "open", "q": "Will the High Court quash the FIR?", "why": "Police are barred from filing a final report until it rules.", "who": "Madras High Court (pending)", "from": "Court ruling", "upd": [3]}
  ] },
  "TN-2026-035": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What was the exact sentence?", "why": "Reports differ on whether the prison term was three years in total.", "who": "Egmore Additional Chief Metropolitan Magistrate court", "from": "Certified copy of the judgment", "upd": [1]},
    {"status": "open", "q": "Has an appeal been filed?", "why": "No appeal is on record yet.", "who": "Savukku Shankar's counsel; sessions court", "from": "Appeal record", "upd": [1]}
  ] },
  "IN-2026-012": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How did the department act on forged court orders without checking them?", "why": "It issued blocking directions for 129 sites on two fake orders received by email.", "who": "Department of Telecommunications", "from": "Internal review findings", "upd": [1, 4]},
    {"status": "open", "q": "Who forged the orders, and who benefited?", "why": "Police have begun an investigation and sought ministry records.", "who": "Police; IT Ministry", "from": "Investigation findings", "upd": [5, 7]},
    {"status": "open", "q": "Have the wrongly blocked sites been restored?", "why": "The blocking rested on orders that were not genuine.", "who": "Department of Telecommunications", "from": "Revised directions", "upd": [4]}
  ] },
  "IN-2026-013": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the Constitution Bench decide the challenge?", "why": "It rejected applications to recall the reference.", "who": "Supreme Court Constitution Bench", "from": "Judgment", "upd": [5]},
    {"status": "open", "q": "Were Election Commissioners appointed under the 2023 law in the meantime?", "why": "The law replaced the committee that included the Chief Justice.", "who": "Union Law Ministry", "from": "Appointment notifications", "upd": [2, 3]}
  ] },
  "TN-2026-036": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the High Court confirm or change the death sentence?", "why": "A death sentence must be confirmed by the High Court.", "who": "Madras High Court", "from": "Confirmation judgment", "upd": [10]},
    {"status": "open", "q": "Has the family received victim compensation?", "why": "The Social Welfare Department filed reports before sentencing.", "who": "District Legal Services Authority, Coimbatore", "from": "Compensation order", "upd": [9]}
  ] },
  "TN-2026-037": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Who leaked the FIR with the student's personal details?", "why": "The leak led the High Court to form an all-woman SIT.", "who": "Greater Chennai Police", "from": "Inquiry findings on the leak", "upd": [1]},
    {"status": "open", "q": "Are campuses publishing the quarterly security audits?", "why": "Institutions were told to audit CCTV and security every three months with police and publish the report.", "who": "Higher Education Department, Tamil Nadu", "from": "Published audit reports", "upd": [16]},
    {"status": "open", "q": "Are Anna University's safety measures working?", "why": "It reported committees, a safety audit and police–student groups to the NCW.", "who": "Anna University", "from": "Audit and complaint data", "upd": [15]}
  ] },
  "TN-2026-038": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the compensation ordered for the survivors been paid?", "why": "The court ordered ₹85 lakh in compensation to eight women.", "who": "District Legal Services Authority; CBI", "from": "Payment records", "upd": [11]},
    {"status": "open", "q": "When will the High Court hear the appeal?", "why": "One convict's appeal was admitted after delay was condoned.", "who": "Madras High Court", "from": "Hearing record", "upd": [14]}
  ] },
  "TN-2026-040": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the Supreme Court decide the challenge to the 1974 and 1976 agreements?", "why": "The petitions were heard in October; no ruling is reported.", "who": "Supreme Court (pending)", "from": "Judgment", "upd": [7]},
    {"status": "open", "q": "What is the Union government's position in court?", "why": "Sri Lanka says the islet will remain Sri Lankan; Tamil Nadu seeks its return.", "who": "Ministry of External Affairs", "from": "Affidavit before the Supreme Court", "upd": [4, 7]}
  ] },
  "TN-2026-041": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many Tamil Nadu fishermen and boats are in Sri Lankan custody now?", "why": "The last official count was as of 31 July: 27 fishermen and 249 boats.", "who": "Ministry of External Affairs", "from": "Current custody list", "upd": [1]},
    {"status": "open", "q": "What is being done to get seized boats back?", "why": "Boats are seized with almost every arrest.", "who": "Ministry of External Affairs; Fisheries Department, Tamil Nadu", "from": "Diplomatic correspondence; release records", "upd": [6, 7]}
  ] },
  "TN-2026-043": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Which manifesto promises have government orders, and which do not?", "why": "Three orders were signed in May; an outside tracker lists more, but there is no official audit.", "who": "Chief Minister's Office", "from": "Official implementation status", "upd": [2, 5]},
    {"status": "open", "q": "What does each promise cost, and where is the money from?", "why": "The free-travel expansion alone covers 12,692 buses.", "who": "Finance Department, Tamil Nadu", "from": "Budget allocations", "upd": [3, 4]}
  ] },
  "TN-2026-044": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many people were removed from the scheme, and why?", "why": "The Directorate denies a mass removal but confirms monthly cross-checks.", "who": "Social Security Scheme Directorate", "from": "Removal data with reasons", "upd": [4]},
    {"status": "open", "q": "Why did beneficiaries rise from 1.15 crore to 1.3 crore?", "why": "Phase 2 added about 17 lakh people.", "who": "Social Security Scheme Directorate", "from": "Phase-wise beneficiary data", "upd": [2, 3, 4]}
  ] },
  "TN-2026-045": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What is the debt figure on one consistent basis?", "why": "The White Paper says ₹10 lakh crore; a budget analysis says ₹10.99 lakh crore, on different dates and bases.", "who": "Finance Department, Tamil Nadu", "from": "Audited accounts (CAG)", "upd": [1, 3]},
    {"status": "open", "q": "How will the revenue deficit of ₹55,775 crore be closed?", "why": "It is projected for 2026–27.", "who": "Finance Minister N. Marie Wilson", "from": "Medium-term fiscal plan", "upd": [2]}
  ] },
  "TN-2026-046": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will exclusive special courts be set up in the remaining districts?", "why": "The Madurai Bench asked the State to examine it with the High Court.", "who": "Home Department, Tamil Nadu; Madras High Court", "from": "Government order", "upd": [3]},
    {"status": "open", "q": "How fast are the 2,423 pending cases being decided?", "why": "The count is as of 30 June 2026.", "who": "Madras High Court Registrar General", "from": "Disposal figures", "upd": [2]}
  ] },
  "TN-2026-079": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What is the status of talks with the victim's family?", "why": "Talks are under way; no pardon or commutation is confirmed.", "who": "Ministry of External Affairs", "from": "Official update", "upd": [5, 6]}
  ] },
  "TN-2026-080": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Did the Speaker follow the anti-defection law in recognising the merger?", "why": "The Speaker had not appeared despite notice; his reply's filing is disputed.", "who": "Lok Sabha Speaker's Office", "from": "Reply before the Supreme Court", "upd": [3, 4]}
  ] },
  "TN-2026-081": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Does paying ₹5,100 crore end all criminal liability for alleged bank fraud?", "why": "The settlement closed CBI, ED and SEBI proceedings.", "who": "Supreme Court; Union Finance Ministry", "from": "Court orders; policy on settlements", "upd": [6, 7, 8]},
    {"status": "open", "q": "How much did the lender banks recover against what they lost?", "why": "The deposit is being shared proportionately among banks.", "who": "Lender banks; Supreme Court Registry", "from": "Distribution statement", "upd": [6]}
  ] },
  "TN-2026-082": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What has happened to the tens of thousands of disappeared?", "why": "The Office of Missing Persons reports resolving 32 cases.", "who": "Government of Sri Lanka; Office of Missing Persons", "from": "Case-by-case records", "upd": [5]},
    {"status": "open", "q": "Will Sri Lanka set up an independent accountability mechanism?", "why": "No such mechanism is on record.", "who": "Government of Sri Lanka", "from": "Legislation or official announcement", "upd": [4, 6]}
  ] },
  "TN-2026-083": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What happened to the nine Indians listed as missing?", "why": "Russia classifies them as missing; their fate is not confirmed.", "who": "Ministry of External Affairs", "from": "Russian authorities' response", "upd": [4, 5]},
    {"status": "open", "q": "Who are the remaining 63 of the 325 recruited?", "why": "140 discharged plus 122 serving leaves 63 unexplained.", "who": "Ministry of External Affairs", "from": "Full breakdown", "upd": [4, 5]}
  ] },
  "TN-2026-084": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What tariff will Indian goods face if there is no deal?", "why": "The US says 17% with a deal and up to 25% without one.", "who": "Ministry of Commerce and Industry", "from": "Signed agreement or US notice", "upd": [4]},
    {"status": "open", "q": "What has India offered in return?", "why": "Details of India's concessions are not public.", "who": "Ministry of Commerce and Industry", "from": "Agreement text", "upd": [5, 6]}
  ] },
  "TN-2026-085": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Are Indian workers being charged the $100,000 fee in practice?", "why": "Courts have blocked implementation, but the entry restriction was extended to 2027.", "who": "US agencies; Ministry of External Affairs", "from": "Agency guidance; consular advisories", "upd": [5, 6]}
  ] },
  "TN-2026-086": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many Tamil Nadu workers' complaints in the Gulf were resolved?", "why": "The MEA gives complaint counts by country, not by state.", "who": "Ministry of External Affairs; Non-Resident Tamils Welfare Department", "from": "State-wise complaint data", "upd": [2, 5]},
    {"status": "open", "q": "What action was taken against the agents in these cases?", "why": "Police registered a case after a Kallakurichi worker's video; another worker says agents demanded money.", "who": "Kallakurichi police; Protector of Emigrants", "from": "FIR and licence action", "upd": [3, 4]}
  ] },
  "TN-2026-087": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How quickly do missions respond to students in distress?", "why": "The MEA publishes deaths by cause but no measure of response time.", "who": "Ministry of External Affairs", "from": "Response-time data", "upd": [4]}
  ] },
  "TN-2026-088": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the Nijjar murder trial begin?", "why": "Pre-trial applications are scheduled into early 2028.", "who": "British Columbia Prosecution Service", "from": "Trial date", "upd": [5]}
  ] },
  "TN-2026-089": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will Myanmar comply with the ICJ judgment?", "why": "The UN Human Rights Council asked it to report within two years on restitution.", "who": "Government of Myanmar; UN Security Council", "from": "Myanmar's compliance report", "upd": [5, 6]},
    {"status": "open", "q": "Can Rohingya refugees return safely?", "why": "The judgment found genocide in northern Rakhine in 2017.", "who": "UNHCR; Government of Myanmar", "from": "Return and safety assessments", "upd": [5]}
  ] },
  "TN-2026-090": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the stabilisation force and Gaza's administration committee enter?", "why": "Neither had entered by September; the Board of Peace now says 30–60 days, subject to Israeli approval.", "who": "Board of Peace; Government of Israel", "from": "Deployment record", "upd": [7, 9]},
    {"status": "open", "q": "Why is only about 10% of winter shelter funding covered?", "why": "Nearly 295,000 households need winter shelter.", "who": "OCHA; donor governments", "from": "Funding tracker", "upd": [8]}
  ] },
  "TN-2026-091": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When is the next round of talks?", "why": "None is scheduled before the end of 2026.", "who": "US envoys; governments of Russia and Ukraine", "from": "Official announcement", "upd": [7]},
    {"status": "open", "q": "What security guarantees are on offer to Ukraine?", "why": "European governments say they are essential; terms are not public.", "who": "US and European governments", "from": "Draft terms", "upd": [8]}
  ] },
  "TN-2026-092": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will provincial council elections be held?", "why": "The government says polls cannot proceed until the law is amended and delimitation completed.", "who": "Government of Sri Lanka; parliamentary select committee", "from": "Amended law and election date", "upd": [6]},
    {"status": "open", "q": "Will the polls be held under the old system meanwhile?", "why": "The ITAK asked for immediate elections under proportional representation.", "who": "Parliament of Sri Lanka", "from": "Select committee report", "upd": [5]}
  ] },
  "TN-2026-093": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How will Sri Lanka pay for cyclone reconstruction without new debt risk?", "why": "The IMF backs a 2027 fiscal expansion but warns debt risks remain high.", "who": "Government of Sri Lanka; IMF", "from": "2027 budget", "upd": [6, 7]}
  ] },
  "TN-2026-094": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How much of the ₹1,675 crore TN-SHORE money has been spent, and where?", "why": "No complete project-wise spending and outcome record was found.", "who": "Tamil Nadu Coastal Restoration Mission", "from": "Expenditure and works list", "upd": [9]},
    {"status": "open", "q": "Did the Cooum and Ennore training walls get built?", "why": "₹292.07 crore was released for listed works between 2022 and 2025.", "who": "Water Resources Department, Tamil Nadu", "from": "Completion certificates", "upd": [5]}
  ] },
  "TN-2026-047": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the promised standard operating procedure for such complaints be issued?", "why": "The State told the High Court it had begun formulating one.", "who": "Director General of Police", "from": "Published SOP", "upd": [4]},
    {"status": "open", "q": "Are police following the Madurai Bench's guidelines on social-media cases?", "why": "The Bench set operational guidelines for police and magistrates.", "who": "Director General of Police", "from": "Circular to police stations", "upd": [5]}
  ] },
  "TN-2026-048": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What standard do police use to arrest over speeches?", "why": "A former minister, an MLA and other opposition leaders were arrested over remarks about the Chief Minister.", "who": "Director General of Police", "from": "Arrest guidelines; case records", "upd": [1, 3, 5]}
  ] },
  "TN-2026-049": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will the Supreme Court stay the High Court ruling?", "why": "The State has filed an appeal and sought a stay.", "who": "Supreme Court (pending)", "from": "Supreme Court order", "upd": [4]},
    {"status": "open", "q": "What evidence did the State have that inter-State transport harmed Tamil Nadu?", "why": "The High Court held the State exceeded its authority.", "who": "Natural Resources Department, Tamil Nadu", "from": "Basis for the July rule (RTI)", "upd": [1, 3]}
  ] },
  "TN-2026-050": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How was the quarry's consent order granted over residents' objections?", "why": "The High Court gave an interim order in the residents' challenge.", "who": "Tamil Nadu Pollution Control Board; District Collector", "from": "Consent order file (RTI)", "upd": [1]},
    {"status": "open", "q": "Why did police register a criminal case against protesting villagers?", "why": "The High Court quashed it as an abuse of process.", "who": "Superintendent of Police, Sivagangai", "from": "FIR basis", "upd": [2, 3]}
  ] },
  "TN-2026-051": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the searches at 34 locations show?", "why": "The DVAC seized 825 documents, 11 devices and three locker keys.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "Chargesheet", "upd": [5]},
    {"status": "open", "q": "What about the other 24 quarries?", "why": "The ₹1,427.34 crore estimate covers only four of the 28 sites.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "Further FIRs or chargesheet", "upd": [6]},
    {"status": "open", "q": "Why were limited rather than open tenders used?", "why": "The FIR cites limited tenders and extraction beyond approved plans.", "who": "Water Resources Department, Tamil Nadu", "from": "Tender files (RTI)", "upd": [4]}
  ] },
  "TN-2026-052": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How will temples enforce the undertaking rule?", "why": "The High Court said non-Hindus who do not sign should not be allowed beyond the flagstaff.", "who": "HR&CE Department", "from": "Circular to temples", "upd": [3]}
  ] },
  "TN-2026-053": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the promised HR&CE circular been issued?", "why": "The State told the court the HR&CE Secretary intended to issue one.", "who": "HR&CE Secretary", "from": "Circular", "upd": [3]}
  ] },
  "TN-2026-054": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many of the 1,535 identified houses have been relocated?", "why": "Only 20 families got temporary houses by January 2025.", "who": "Tiruvannamalai District Collector", "from": "Relocation records", "upd": [4]},
    {"status": "open", "q": "What did the geologists find about the slope?", "why": "A team of geologists was reviewing the area before the 2025 monsoon.", "who": "Tiruvannamalai district administration", "from": "Geological report", "upd": [6]}
  ] },
  "TN-2026-055": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many Tiruppur jobs were lost during the tariff shock?", "why": "Exporters reported buyers delaying orders, cutting commitments and seeking price cuts.", "who": "Ministry of Textiles; Tiruppur Exporters' Association", "from": "Employment data", "upd": [1, 4]},
    {"status": "open", "q": "What tariff will knitwear face under Section 301?", "why": "A 25% duty is under discussion.", "who": "Ministry of Commerce and Industry", "from": "Final US notice", "upd": [5]}
  ] },
  "TN-2026-056": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many GIM 2024 MoUs have actually begun production, and with how many jobs?", "why": "The government counts 'implemented or advanced', which mixes stages.", "who": "Industries Department, Tamil Nadu", "from": "MoU-wise status report", "upd": [3, 4]},
    {"status": "open", "q": "What has the 17-member monitoring committee found?", "why": "It was formed to review each agreement.", "who": "Industries Minister (committee chair)", "from": "Committee minutes (RTI)", "upd": [2]}
  ] },
  "TN-2026-057": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why has former ASP N. Sugumar not appeared as a witness?", "why": "The trial court issued an arrest warrant after he skipped summons.", "who": "CBI; trial court, Madurai", "from": "Warrant execution report", "upd": [7]},
    {"status": "open", "q": "Who ordered the special team to take Ajith Kumar for questioning?", "why": "He died after being taken in a theft inquiry.", "who": "CBI", "from": "Chargesheet; trial record", "upd": [1, 3]}
  ] },
  "TN-2026-058": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will the State bring a law against honour killings?", "why": "A former High Court judge was appointed to study the need for one.", "who": "Home Department, Tamil Nadu", "from": "Study report; draft bill", "upd": [3]},
    {"status": "open", "q": "Why did the evidence against the accused's parents fail?", "why": "The High Court found call records and tower data uncorroborated; the Supreme Court upheld it.", "who": "CB-CID", "from": "Investigation review", "upd": [4, 5]}
  ] },
  "TN-2026-059": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the regularisation demand be decided?", "why": "Permanent jobs remained unresolved when the protest ended.", "who": "Greater Chennai Corporation; Municipal Administration Department", "from": "Government decision", "upd": [6]},
    {"status": "open", "q": "Were the September promises kept?", "why": "Food allowance from October, toilets and rest areas in 200 wards by 30 September, cases withdrawn.", "who": "Greater Chennai Corporation", "from": "Compliance status", "upd": [5]}
  ] },
  "TN-2026-060": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Will Units 3 and 4 be commissioned by June 2027?", "why": "Progress was 82.65% in June 2026.", "who": "Nuclear Power Corporation of India", "from": "Commissioning status", "upd": [5]},
    {"status": "open", "q": "What has the regulator found in its safety reviews?", "why": "AERB permits each stage; its latest permission was for major equipment at Units 5 and 6.", "who": "Atomic Energy Regulatory Board", "from": "Safety review reports", "upd": [3, 4]}
  ] },
  "TN-2026-061": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Is the Neutrino Observatory still going ahead?", "why": "Its 2011 clearance is in abeyance; no 2026 clearance activity is on record.", "who": "Department of Atomic Energy", "from": "Clearance status", "upd": [2, 5]},
    {"status": "open", "q": "Has the National Board for Wildlife cleared it?", "why": "The NGT required that clearance.", "who": "Union Environment Ministry", "from": "NBWL minutes", "upd": [2, 3]}
  ] },
  "TN-2026-062": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What will the Union do on citizenship for refugees born in India?", "why": "The State asked the Prime Minister to grant it to those eligible.", "who": "Union Home Ministry", "from": "Reply to the State", "upd": [3]},
    {"status": "open", "q": "How many refugees have returned under Sri Lanka's new arrangements?", "why": "Sri Lanka approved steps to ease voluntary return.", "who": "Governments of India and Sri Lanka", "from": "Return figures", "upd": [4]}
  ] },
  "TN-2026-063": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why has no decision been taken on the Commission's report in four years?", "why": "An RTI reply in 2026 said no final decision had been taken.", "who": "Public Department, Government of Tamil Nadu", "from": "Decision file (RTI)", "upd": [5]},
    {"status": "open", "q": "Has the report been placed before the Assembly with an action-taken note?", "why": "The Cabinet said in 2022 it would do so after due action.", "who": "Government of Tamil Nadu", "from": "Assembly record", "upd": [4]}
  ] },
  "TN-2026-064": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has the expressway been formally dropped?", "why": "The Union reportedly prefers upgrading existing roads; there is no formal decision.", "who": "Union Road Transport and Highways Ministry; NHAI", "from": "Official decision", "upd": [4, 5]},
    {"status": "open", "q": "What happens to land already identified for it?", "why": "Acquisition was halted by litigation.", "who": "NHAI; Government of Tamil Nadu", "from": "Land status records", "upd": [2]}
  ] },
  "TN-2026-065": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Did anyone besides the convicted man take part or cover it up?", "why": "The High Court sought a report on the alleged involvement of others; the CBI's report is sealed.", "who": "Central Bureau of Investigation", "from": "CBI report; court findings", "upd": [5, 7]},
    {"status": "open", "q": "What happened around the cremation?", "why": "That probe was moved from local police to the CBI.", "who": "Central Bureau of Investigation", "from": "Investigation findings", "upd": [8]}
  ] },
  "TN-2026-066": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will charges be framed and the trial begin?", "why": "No later order than the August cognisance is on record.", "who": "NIA special court, Delhi", "from": "Court record", "upd": [4, 5]},
    {"status": "open", "q": "Has the absconding accused been traced?", "why": "The supplementary chargesheet names one as absconding.", "who": "National Investigation Agency", "from": "Arrest record", "upd": [3]}
  ] },
  "TN-2026-067": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has any donation been investigated for quid pro quo?", "why": "The Supreme Court left complaints to ordinary criminal law.", "who": "CBI; State police; Enforcement Directorate", "from": "FIRs or closure reports", "upd": [4, 6]},
    {"status": "open", "q": "What happened to the review petition?", "why": "No final order is on record.", "who": "Supreme Court (pending)", "from": "Court order", "upd": [5]}
  ] },
  "TN-2026-068": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "How many voters were deleted in Tamil Nadu, and on what grounds?", "why": "The Union says reasons must be recorded before deletion.", "who": "Chief Electoral Officer, Tamil Nadu", "from": "Deletion data by reason", "upd": [2, 4]},
    {"status": "open", "q": "Is 'logical discrepancy' a lawful ground to remove voters?", "why": "The Supreme Court said this was not finally decided.", "who": "Supreme Court (pending)", "from": "Judgment", "upd": [5]}
  ] },
  "TN-2026-070": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the three-judge bench hear the challenge?", "why": "The Act is in force while the case is pending.", "who": "Supreme Court", "from": "Hearing date", "upd": [3, 6]},
    {"status": "open", "q": "Are existing identity cards being honoured everywhere?", "why": "The Union assured the Court they would not be disrupted.", "who": "Union Social Justice Ministry", "from": "Instructions to States", "upd": [5]}
  ] },
  "TN-2026-071": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was Bilkis Bano not heard before the two convicts got bail?", "why": "She says she got no notice; the Court has now made her a party.", "who": "Supreme Court", "from": "Hearing record", "upd": [5, 6]}
  ] },
  "TN-2026-072": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Did the SIT examine the possible conspiracy the inquiry flagged?", "why": "The judicial inquiry said conspiracy could not be ruled out.", "who": "Uttar Pradesh Police SIT", "from": "SIT report", "upd": [3]},
    {"status": "open", "q": "What action was taken on lapses by police and administration?", "why": "The inquiry found lapses by local police and administration.", "who": "Government of Uttar Pradesh", "from": "Action-taken report", "upd": [3]},
    {"status": "open", "q": "How long will the trial take with 676 witnesses listed?", "why": "46 had been examined by November 2026.", "who": "Trial court, Hathras", "from": "Court schedule", "upd": [5, 6]}
  ] },
  "TN-2026-073": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Has SEBI finished its probe into the Adani group's disclosures?", "why": "Some notices were settled or dismissed; others are pending.", "who": "Securities and Exchange Board of India", "from": "SEBI orders", "upd": [7, 8]},
    {"status": "open", "q": "What happens to the remaining US criminal counts?", "why": "Two counts against non-appearing defendants were not dismissed.", "who": "US Department of Justice", "from": "Court record", "upd": [6]}
  ] },
  "TN-2026-074": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will talks on Ladakh's safeguards resume?", "why": "The 22 October meeting was called off; no new date is set.", "who": "Union Home Ministry", "from": "Meeting notice", "upd": [4]}
  ] },
  "TN-2026-076": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the JPC report on simultaneous elections?", "why": "Its tenure was extended; the chair said reporting before the Winter Session is unlikely.", "who": "Joint Parliamentary Committee", "from": "JPC report", "upd": [3, 4]}
  ] },
  "TN-2026-077": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the criminal trial begin?", "why": "Discharge was rejected in 2025; framing charges is still challenged.", "who": "Morbi Sessions Court; Gujarat High Court", "from": "Court record", "upd": [3, 4]},
    {"status": "open", "q": "Will the families get higher compensation?", "why": "The Supreme Court issued notice on a plea for up to ₹2 crore per death.", "who": "Supreme Court (pending)", "from": "Supreme Court order", "upd": [6]}
  ] },
  "TN-2026-078": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Where is the CBI trial against the three railway employees now?", "why": "The last public status, from June 2024, says it is pending.", "who": "CBI; trial court, Bhubaneswar", "from": "Court record", "upd": [4, 6]},
    {"status": "open", "q": "Was anyone above the signalling staff held responsible?", "why": "The safety commission blamed lapses in signalling-circuit work.", "who": "Ministry of Railways", "from": "Departmental action record", "upd": [2, 3]}
  ] },
  "TN-2026-097": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Whom do the two chargesheets name, and for what?", "why": "They were filed on 7 December over tenders worth about ₹98.25 crore.", "who": "Directorate of Vigilance and Anti-Corruption", "from": "Chargesheets", "upd": [1, 2]},
    {"status": "open", "q": "When will the special court take them up?", "why": "The prosecutor said it would be soon.", "who": "Special Court for PC Act cases, Chennai", "from": "Court record", "upd": [2]}
  ] },
  "TN-2026-098": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why did the TNPCB not act on the polluting tanneries?", "why": "The Supreme Court criticised the Board's enforcement.", "who": "Tamil Nadu Pollution Control Board", "from": "Inspection and action records", "upd": [1]},
    {"status": "open", "q": "What happens to tannery workers after the closure?", "why": "198 units were ordered shut immediately.", "who": "Labour Department, Tamil Nadu", "from": "Relief plan", "upd": [1]}
  ] },
  "TN-2026-099": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Who registered the 180 suspect sale deeds?", "why": "The Board cited 160 complaints and 119 FIRs.", "who": "CB-CID; Registration Department", "from": "Investigation findings", "upd": [1]},
    {"status": "open", "q": "Where are the 51 missing files?", "why": "The Board's own affidavit lists 51 missing files.", "who": "Tamil Nadu Housing Board", "from": "File-tracking record", "upd": [1]}
  ] },
  "TN-2026-100": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will the wetland's boundary be ground-truthed?", "why": "The High Court said demarcation must come first.", "who": "Tamil Nadu Wetlands Authority", "from": "Demarcation report", "upd": [1]},
    {"status": "open", "q": "What relief is there for homes inside the zone?", "why": "Residents in 13 villages say repairs and loans are blocked.", "who": "Government of Tamil Nadu", "from": "Guidelines for existing homes", "upd": [2]}
  ] },
  "TN-2026-101": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Why was the CB-CID investigation defective?", "why": "The High Court asked the CB-CID chief to explain the defects.", "who": "CB-CID Director General", "from": "Explanation to the court", "upd": [1]},
    {"status": "open", "q": "Which advocates were involved?", "why": "The court asked CB-CID to identify them and check their enrolment.", "who": "CB-CID", "from": "Report to the court", "upd": [2]}
  ] },
  "TN-2026-075": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "When will caste data be published, and how will castes be grouped?", "why": "The Population Enumeration questionnaire asks for Scheduled Caste, Scheduled Tribe or caste.", "who": "Registrar General and Census Commissioner", "from": "Tabulation plan and release schedule", "upd": [4, 5]}
  ] },
  "TN-2026-102": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "Where has the statue been moved, and was the new site agreed?", "why": "The State told the Supreme Court the statue had been removed as directed.", "who": "Thanjavur district administration; HR&CE Department", "from": "Relocation order", "upd": [1]}
  ] }
};
Object.assign(INVESTIGATIONS, INVESTIGATIONS_MORE);
STORIES.forEach(s => { if (INVESTIGATIONS[s.uid]) s.investigation = INVESTIGATIONS[s.uid]; });
