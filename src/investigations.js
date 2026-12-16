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
    {"status": "open", "q": "What is the complete date-wise investigation timeline from the September 2025 incident to the CBI's final report?", "why": "The CBI's investigation extended into December 2026, with questioning of political and administrative officials and a report said to have gone to a Supreme Court-appointed supervisory committee. The dates of transfer, examination of witnesses, evidence collection and completion should be documented rather than inferred from news gaps.", "who": "Central Bureau of Investigation; Supreme Court-appointed supervisory committee", "from": "CBI case diary, transfer order, summons/attendance records, status reports and committee records", "upd": [16, 17], "src": [["Dinamani", "https://www.dinamani.com/tamilnadu/2026/Dec/02/karur-stampede-charge-sheet-ready-to-be-filed-in-court-on-dec-7"], ["The Week", "https://www.theweek.in/news/india/2026/12/04/cbi-investigation-karur-stampede-chargesheet.amp.html"]]},
    {"status": "open", "q": "What exactly was the supervisory committee required to examine, and when did it receive and return the CBI report?", "why": "Reports say the CBI first placed its final report before a committee headed by a retired Supreme Court judge. The committee's terms of reference, receipt date, comments and clearance date should be established from its orders and correspondence.", "who": "Supreme Court-appointed supervisory committee; Central Bureau of Investigation; Supreme Court Registry", "from": "Supreme Court order constituting the committee, terms of reference, committee minutes and correspondence", "upd": [16, 17], "src": [["The Week", "https://www.theweek.in/news/india/2026/12/04/cbi-investigation-karur-stampede-chargesheet.amp.html"]]},
    {"status": "open", "q": "Was a chargesheet actually filed on 7 December, or was that only a reported target date?", "why": "Pre-filing reports described 7 December as the expected filing date but also said the CBI had not officially confirmed it. A court-stamped filing receipt and case number are needed before the site marks it filed.", "who": "CBI; Chief Judicial Magistrate Court, Tiruchirappalli", "from": "Court filing register, filing receipt and case number", "upd": [17, 16], "src": [["Dinamani", "https://www.dinamani.com/tamilnadu/2026/Dec/02/karur-stampede-charge-sheet-ready-to-be-filed-in-court-on-dec-7"], ["The Week", "https://www.theweek.in/news/india/2026/12/04/cbi-investigation-karur-stampede-chargesheet.amp.html"]]},
    {"status": "open", "q": "What did the families of those who died or were injured ask the investigators and courts to examine, and how were those requests addressed?", "why": "The CBI examined families and injured people, but the public timeline should identify any petitions, representations or requests for further investigation and the response to each. Do not treat absence from news reports as proof that no request was made.", "who": "CBI; State prosecution; counsel and representatives for affected families", "from": "Victim/family representations, court petitions, CBI status reports and court orders", "upd": [16, 17]},
    {"status": "open", "q": "Who allowed a rally that drew 27,000 people against 10,000 expected?", "why": "Police gave these figures; the party president arrived more than seven hours late.", "who": "Karur district police; rally organisers", "from": "Permission file; CBI chargesheet", "upd": [1]},
    {"status": "open", "q": "Will the government jobs given to families stand?", "why": "The High Court quashed them; the Supreme Court stayed that order.", "who": "Supreme Court (pending)", "from": "Final Supreme Court order", "upd": [13, 14]}
  ] },
  "TN-2026-003": { reviewed: "2026-12-14", questions: [
    {"status": "open", "q": "What did the seven police officers do, or fail to do?", "why": "A fresh FIR names them over lapses in the first probe; their names went to the court in a sealed cover.", "who": "Special Investigation Team", "from": "FIR; sealed-cover report", "upd": [25, 27]},
    {"status": "open", "q": "Why did the first investigation end in a closure report in February 2026, and what evidence supported that decision?", "why": "The Special POCSO Court declined to accept the closure report on 19 June 2026 and ordered further investigation, describing the earlier probe as perfunctory. The closure report, case diary and forensic assessment of the video are needed to test the basis for closure.", "who": "Original investigating officer; officer who approved the closure report; Greater Chennai Police", "from": "Closure report, case diary, video examination/forensic record and Special Court order dated 19 June 2026", "upd": [25, 27], "src": [["LiveLaw", "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-case-details-officers-investigated-earlier-561399"], ["The New Indian Express", "https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/13/ex-chennai-cop-arun-six-cops-named-in-first-fir"]]},
    {"status": "open", "q": "Who approved the closure report, who supervised the investigation, and what instructions were recorded?", "why": "On 7 December, the High Court specifically sought the approving officer's identity and asked whether a senior officer supervised or instructed the investigation. The SIT's signed status report should answer this officer by officer.", "who": "SIT Chief Investigating Officer; Greater Chennai Police supervisory officers", "from": "SIT status report, approval note, supervision records and original case diary", "upd": [25, 27], "src": [["LiveLaw", "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-case-details-officers-investigated-earlier-561399"]]},
    {"status": "open", "q": "On what date did police first receive the pen drive and the earlier complaints, and how was each item handled?", "why": "Reporting says a pen drive was sent to the ITPU in October 2025 and a case was registered on 7 October 2025; a political leader has separately claimed that he approached police in 2024. The receipt dates, station diary entries and chain of custody must resolve the chronology rather than treating either account as established.", "who": "Immoral Trafficking Prevention Unit; Greater Chennai Police; complainant", "from": "Petition/complaint receipts, CSR and station diary registers, property register and digital-evidence chain-of-custody records", "upd": [25, 27], "src": [["DT Next", "https://www.dtnext.in/news/tamilnadu/sit-registers-fresh-fir-against-seven-police-officers-in-veeramani-pocso-case"], ["The New Indian Express", "https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Dec/12/seven-cops-booked-under-fresh-cases-by-sit-in-veeramani-pocso-case"]]},
    {"status": "open", "q": "What did the complainants' representatives ask the court to do at each stage, and what did the court actually order?", "why": "The closure report was challenged and rejected, and later proceedings sought details of the earlier investigation. The petitions, written submissions and orders should show which issues were raised, by whom, and when; a press report alone cannot establish that a lawyer missed an issue.", "who": "Counsel for complainants/survivors; State prosecution; Madras High Court and Special POCSO Court", "from": "Petitions, written submissions, hearing orders and court proceedings", "upd": [25, 27], "src": [["LiveLaw", "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-case-details-officers-investigated-earlier-561399"]]},
    {"status": "open", "q": "Have the officers been examined, arrested, suspended or proceeded against departmentally, and what is the status of each action?", "why": "The High Court asked the SIT to report whether the seven officers had been arraigned, examined, served notice or arrested, and asked about suspension and departmental action. Those answers should be tracked individually.", "who": "Special Investigation Team; Greater Chennai Police; Home Department", "from": "SIT status report, arrest/notice records and departmental proceedings", "upd": [25, 27], "src": [["LiveLaw", "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-case-details-officers-investigated-earlier-561399"]]},
    {"status": "open", "q": "When will the remaining minors' cases be charged?", "why": "Chargesheets cover 13 of the 18 minors identified.", "who": "Special Investigation Team", "from": "Chargesheets", "upd": [26]},
    {"status": "open", "q": "Who received money and gold while the first probe was pending?", "why": "The SIT alleges an accused received large sums and gold from Veeramani during that time.", "who": "Special Investigation Team", "from": "Evidence placed before the High Court", "upd": [21]}
  ] },
  "TN-2026-004": { reviewed: "2026-12-15", questions: [
    {"status":"open","q":"Why did the State not light the lamp after the court orders?","why":"The Supreme Court called the failure flagrant disobedience and issued contempt notices; the 15 December hearing then examined the affidavits and responsibility.","who":"Chief Secretary M. Sai Kumar; HR&CE Department; Madurai Collector","from":"Supreme Court orders, affidavits and official file records","upd":[9,16,19]},
    {"status":"open","q":"What do the CDRs, WhatsApp call details, emails and messages show about who knew what, and when?","why":"The Supreme Court placed these records in the Registrar (Judicial)'s custody and allowed two petitioners' advocates to inspect them and prepare a summary report.","who":"Chief Secretary's office; police; HR&CE; temple administration","from":"Registrar (Judicial) custody records and the advocates' summary report","upd":[19]},
    {"status":"open","q":"Who was responsible for obtaining the temple's authorisation for the persons assigned to light the lamp, and when was that request made?","why":"The Collector's counsel said preparations had been made but the temple Board had not authorised the team. The request, response and escalation timeline need documentary verification.","who":"Madurai Collector; HR&CE officials; temple Executive Officer; Board of Trustees","from":"Written requests, Board minutes/resolution, file notings and communications","upd":[19]},
    {"status":"open","q":"After the Collector learned that the 20 November direction had not been implemented, what instructions did the State Government issue, and when?","why":"The Court questioned what the Government did to purge the alleged contempt. The affidavits and official file trail should establish the sequence.","who":"Chief Secretary; Home Department; HR&CE Department; Chief Minister's Office","from":"Government file notings, meeting minutes, written instructions and affidavits","upd":[19]},
    {"status":"open","q":"What action, if any, did the State take against officials after the non-compliance, and what reasons were recorded for not taking action?","why":"The Court asked what the Government had done and questioned the absence of action. This remains a question; the hearing did not establish misconduct by any individual.","who":"Chief Secretary; Home Department; HR&CE Department","from":"Disciplinary files, show-cause notices, suspension/transfer orders and government responses","upd":[19]},
    {"status":"open","q":"Why was Madurai SP N. Devanathan discharged, and which police authority retained operational responsibility?","why":"LiveLaw reports that the Court discharged the SP because the Commissioner of Police was the controlling authority. The signed order should clarify the precise scope.","who":"Madurai Commissioner of Police; Tamil Nadu Police","from":"15 December order and police chain-of-command records","upd":[19]},
    {"status":"open","q":"What exactly did the Collector's affidavit say about his role as nodal officer, and which parts did the Court consider inadequate?","why":"The Court criticised the affidavit but said its observations were prima facie and tentative. The affidavit and order must be read together before drawing conclusions.","who":"Madurai District Collector; Supreme Court Registry","from":"Collector's affidavit, replies and 15 December order","upd":[19]},
    {"status":"open","q":"What did the Court direct the advocates to inspect, what safeguards apply to sensitive material, and when must their summary report be filed?","why":"The Court permitted inspection of communications while acknowledging concerns about sensitive details linked to other investigations. The written order should specify scope, safeguards and deadline.","who":"Registrar (Judicial); counsel for petitioners; counsel for Chief Secretary","from":"15 December order, inspection record and advocates' report","upd":[19]},
    {"status":"open","q":"Will the State seek a review of the flag-hoisting directions?","why":"The dargah has asked for one and its sit-in continues.","who":"Government of Tamil Nadu","from":"Government decision or court filing","upd":[18,19]},
    {"status":"open","q":"What is the government's stated position on the dispute?","why":"Political leaders have publicly asked the Chief Minister to state it.","who":"Chief Minister's Office","from":"Official statement","upd":[12]}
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
    {"status": "open", "q": "What is the complete timeline from the first school complaint to the FIR, searches, arrest and addition of corruption-law provisions?", "why": "The public record describes a complaint involving private schools, later searches and the addition of Prevention of Corruption Act provisions. The complaint receipt, preliminary enquiry, FIR and alteration-report dates should be compared.", "who": "Central Crime Branch, Chennai; School Education Department", "from": "Original complaint, CSR/receipt, FIR, alteration report and search records", "upd": [1, 10], "src": [["The New Indian Express", "https://www.newindianexpress.com/states/tamil-nadu/2026/Sep/16/anbil-mahesh-booked-in-school-approval-fraud-case-ccb-raids-nine-premises-in-chennai-tiruchy"], ["DT Next", "https://www.dtnext.in/news/tamilnadu/ccb-arrests-anbil-mahesh-after-hc-rejects-bail-plea-in-rs-100-crore-pvt-school-fraud-case"]]},
    {"status": "open", "q": "What investigative work remained outstanding when the special court described the probe as being at an early stage?", "why": "The court's observation and subsequent bail proceedings make it important to identify which witnesses, school files, approval records and alleged money trails had or had not been examined at that point.", "who": "Central Crime Branch, Chennai; prosecution", "from": "Remand reports, case diary, bail order and investigation status report", "upd": [10, 13]},
    {"status": "open", "q": "Did the prosecution explain the chargesheet timetable to the court, and what did the defence argue about the stage of investigation?", "why": "The procedural record—not a headline—must establish what the prosecutor submitted, what the defence challenged and what the court accepted when considering bail.", "who": "Public Prosecutor; defence counsel; jurisdictional court", "from": "Bail petition, prosecution counter, hearing order and chargesheet filing receipt", "upd": [10, 13]},
    {"status": "open", "q": "Can the department identify each of the 177 schools, the approvals sought, and the official who processed each file?", "why": "Police reporting says 177 private schools were identified in connection with the alleged collections. A school-by-school approval trail is needed to test whether payments, applications and official decisions correspond.", "who": "School Education Department; Directorate of Private Schools; CCB", "from": "School-wise application and approval registers, file notings, inspection reports and payment records", "upd": [1], "src": [["The New Indian Express", "https://www.newindianexpress.com/states/tamil-nadu/2026/Sep/16/anbil-mahesh-booked-in-school-approval-fraud-case-ccb-raids-nine-premises-in-chennai-tiruchy"]]},
    {"status": "open", "q": "When will the chargesheet be filed?", "why": "The special court called the probe early-stage; bail has since been granted.", "who": "Central Crime Branch, Chennai", "from": "Chargesheet", "upd": [10, 13]},
    {"status":"open","q":"What further investigative work did the CCB complete after bail, including the promised appearance of the petitioner's mother-in-law and examination of bank records?","why":"The 11 December bail order records counsel's statement that the petitioner's mother-in-law would appear within one week and expressly notes that investigators may continue obtaining bank and transaction records and examining alleged payers and recipients. The appearance and subsequent investigative steps need documentary confirmation.","who":"Central Crime Branch, Chennai; petitioner’s counsel; the person whose appearance was recorded in the bail order","from":"Signed bail order, appearance/attendance record, bank-record seizure and examination records, case diary and subsequent status reports","upd":[13],"src":[["Signed-order copy · 11 Dec 2026","https://www.livelaw.in/pdf_upload/2026/12/11/anbil-716962.pdf"]]}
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
    {"status": "open", "q": "Which investigative steps remained incomplete when the 90-day period expired?", "why": "The court record shows that nine accused obtained statutory bail because the chargesheet had not been filed within 90 days. The case diary, forensic requests, witness examination dates and transfer records are needed to identify what remained pending.", "who": "Central Bureau of Investigation; original investigating agency", "from": "Case diary, investigation status reports, forensic requisitions and default-bail order", "upd": [9, 10]},
    {"status": "open", "q": "Did the CBI seek more time before the statutory deadline, and what reasons did it place before the court?", "why": "The later status-report process included a request for three more months. The filing date, grounds and any judicial order granting or refusing time must be checked against the statutory-bail proceedings.", "who": "Central Bureau of Investigation; jurisdictional court", "from": "Extension application, prosecution submissions and court orders", "upd": [10, 11]},
    {"status": "open", "q": "What did the court record about the prosecution's explanation and the defence submissions on default bail?", "why": "The grant of statutory bail makes the procedural record central; neither prosecution failure nor defence omission should be inferred without reading the order and pleadings.", "who": "Prosecution; defence counsel; jurisdictional court", "from": "Default-bail applications, prosecution counter and reasoned court order", "upd": [10]},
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
    {"status": "open", "q": "Why did the complaint first raised in 2018 not lead to an FIR until 2021?", "why": "Reporting traces the complaint to 2018, a preliminary enquiry and a decision to drop further action before the FIR was registered after the change of government. The file recording the original decision and reasons is not yet public.", "who": "DVAC; Home Department; officers who approved closure of the preliminary enquiry", "from": "2018 complaint, preliminary-enquiry report and closure/approval file", "upd": [1], "src": [["The News Minute", "https://www.thenewsminute.com/tamil-nadu/tender-scam-dvac-chargesheets-former-aiadmk-minister-sp-velumani-two-ias-officers"]]},
    {"status": "open", "q": "What is the complete date-by-date trail for obtaining prosecution sanction for the two IAS officers?", "why": "DVAC and the State attributed delay to the sanction process, including voluminous Tamil records and a request for English translations. The dates each file moved between the State, DoPT, CVC and PMO—and when each response arrived—need to be established from the record.", "who": "DVAC; Tamil Nadu Personnel and Administrative Reforms Department; DoPT; Central Vigilance Commission; Prime Minister's Office", "from": "Sanction proposals, dispatch/receipt registers, translation requests, CVC opinion and sanction orders", "upd": [1, 2], "src": [["The News Minute", "https://www.thenewsminute.com/tamil-nadu/tender-scam-dvac-chargesheets-former-aiadmk-minister-sp-velumani-two-ias-officers"], ["LiveLaw", "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tender-irregularities-scam-chargesheet-filed-562236"]]},
    {"status": "open", "q": "After the High Court directed the final report to be filed following sanction, what prevented compliance before the contempt petition?", "why": "The NGO filed a contempt petition in 2025 alleging non-compliance; the High Court repeatedly sought an explanation for the delay. The exact dates of the direction, sanction receipt and filing should be compared.", "who": "DVAC Director; investigating officer; State government officials responsible for compliance", "from": "High Court orders, contempt petition, DVAC status reports and filing receipt", "upd": [1, 2], "src": [["The News Minute", "https://www.thenewsminute.com/tamil-nadu/tender-scam-dvac-chargesheets-former-aiadmk-minister-sp-velumani-two-ias-officers"]]},
    {"status": "open", "q": "What material did the two IAS officers ask to see, what reasons did they give, and how has the State responded?", "why": "Both officers have approached the High Court seeking copies of documents connected with the sanction request and final orders. Their pleadings and the State's counter-affidavits are needed before assessing the dispute.", "who": "K.S. Kandasamy; K. Vijayakarthikeyan; State government; DVAC", "from": "Individual writ petitions, counter-affidavits and subsequent High Court orders", "upd": [2], "src": [["The News Minute", "https://www.thenewsminute.com/tamil-nadu/tender-scam-dvac-chargesheets-former-aiadmk-minister-sp-velumani-two-ias-officers"]]},
    {"status": "open", "q": "When will the special court take up the chargesheets, and what is the next procedural step?", "why": "The prosecutor said the matter would be taken up soon; the court record should establish cognisance, transfer and the next listing.", "who": "Special Court for PC Act cases, Chennai; jurisdictional court", "from": "Cognisance order, transfer order and cause list", "upd": [2]}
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

/* Tamil: question text and reason per story (same order as above), and the office / record names. */
const INVESTIGATIONS_TA = {
"TN-2026-039": [
[
"எந்தத் தடுப்பு தோல்வியடைந்தது, எப்படி?",
"அரசு: தாழ்ப்பாள் சேதமடைந்தது, பூட்டு அப்படியே இருந்தது. ஆதாரங்கள்: ஒரு பூட்டு மோசமாகச் சேதமடைந்தது, மற்றது பலவீனமாக இருந்தது. இரண்டும் ஒரே நேரத்தில் உண்மையாக இருக்க முடியாது."
],
[
"இரண்டு பூட்டுகளும் கடைசியாக எப்போது ஆய்வு செய்யப்பட்டுப் பழுது பார்க்கப்பட்டன?",
"முதல் பூட்டு தோல்வியடைந்தால் உதவவே இரண்டாவது பூட்டு. இரண்டும் பலவீனமென்றால் பராமரிப்புக் குறைபாடு."
],
[
"வெள்ளிக்கிழமை இரவு கடைசி உணவுக்குப் பின் புலியை யார் சோதித்தார்கள்?",
"டிசம்பர் 4 அன்று உணவளிக்கும்போது கடைசியாகக் காணப்பட்டது; மறுநாள் காலை காணவில்லை."
],
[
"கண்காணிப்புக் கேமரா காட்சிகள் என்ன காட்டுகின்றன?",
"காட்சிகள் ஆய்வு செய்யப்படுவதாகக் கூறப்பட்டது. எதுவும் வெளியிடப்படவில்லை."
],
[
"புலி கடந்த இடத்தில் சுவரின் உயரம் என்ன? முன்பே அது சுட்டிக்காட்டப்பட்டதா?",
"சுவர் உயரம் குறைவான இடத்தில் காலடித் தடங்கள் கண்டெடுக்கப்பட்டன. இப்போது 12 அடியாக உயர்த்தப்படுகிறது."
],
[
"இருவரைக் கொன்ற புலிக்கு இந்த அடைப்பிடம் அங்கீகரிக்கப்பட்டதா?",
"மத்திய உயிரியல் பூங்கா ஆணையம் இப்போது பூங்காவின் பாதுகாப்புத் தணிக்கையைக் கோரியுள்ளது."
],
[
"மூன்றாம் நாளில் சுட்டுக்கொல்லும் உத்தரவைக் கோரியது யார், எந்த அடிப்படையில்?",
"உயர் நீதிமன்றம்: உத்தரவு இயந்திரத்தனமாகப் பிறப்பிக்கப்பட்டதாகத் தோன்றுகிறது; வெளி அழுத்தம் குறித்து எச்சரித்தது."
],
[
"இதைக் கையாள போதுமான அதிகாரிகள் இருந்தார்களா?",
"அதே வாரம்: குடியரசுத் தலைவர் வருகை, திருப்பரங்குன்றம் அவமதிப்பு வழக்கு, கரூர் குற்றப்பத்திரிகை."
],
[
"புலி வாரத்தில் எந்தச் செய்திகள் கவனம் இழந்தன?",
"டிசம்பர் 1–14 வரை 1value-இல் இந்தச் செய்திக்கே அதிகப் புதுப்பிப்புகள்."
],
[
"மாநில விசாரணை அறிக்கையும் CZA தணிக்கையும் வெளியிடப்படுமா, எப்போது?",
"இரண்டும் அறிவிக்கப்பட்டன; எதற்கும் காலக்கெடு இல்லை."
],
[
"யாராவது பொறுப்பேற்க வைக்கப்பட்டார்களா?",
"டிசம்பர் 8 வரை எந்த நடவடிக்கையும் அறிவிக்கப்படவில்லை."
]
],
"TN-2026-001": [
[
"கொள்முதல் கொள்கை பின்பற்றப்படாத காலத்தில் வாங்குதலுக்கு ஒப்புதல் அளித்தது யார்?",
"மூன்று ஆண்டுகளாகக் கொள்கை பின்பற்றப்படவில்லை என அரசு உயர் நீதிமன்றத்தில் தெரிவித்தது."
],
[
"நீதிமன்றத்தின் வெளிப்படைத்தன்மை உத்தரவு பின்பற்றப்பட்டதா?",
"முதன்மைச் செயலருக்கும் முன்னாள் பொது நூலக இயக்குநருக்கும் மதுரைக் கிளை அவமதிப்பு நோட்டீஸ் அனுப்பியது."
],
[
"எவ்வளவு பொதுப் பணம் செலுத்தப்பட்டது, அதை மீட்க முடியுமா?",
"₹1.74 கோடி செலுத்தப்பட்டதாக DVAC நீதிமன்றத்தில் கூறியது; முழுத் தொகை பொதுவெளியில் இல்லை."
],
[
"DVAC எப்போது குற்றப்பத்திரிகை தாக்கல் செய்யும்?",
"நீதிமன்றம் நியமித்த கண்காணிப்பாளர் முன்னேற்றம் இருப்பதாகக் கூறுகிறார்; அடுத்த அறிக்கை 2027 ஜனவரி 8-க்குள்."
]
],
"TN-2026-002": [
["CBI குற்றப்பத்திரிகை நீதிமன்றத்தில் தாக்கல் செய்யப்பட்டதா, அது யாரைக் குறிப்பிடுகிறது?","அது உச்ச நீதிமன்றக் கண்காணிப்புக் குழுவுக்குச் சென்றது; திருச்சி நீதிமன்றத்தில் தாக்கல் எதிர்பார்க்கப்பட்டது, உறுதிப்படுத்தப்படவில்லை."],
["2025 செப்டம்பர் சம்பவத்திலிருந்து CBI இறுதி அறிக்கை வரை முழுமையான தேதி வாரியான விசாரணைக் காலவரிசை என்ன?","2026 டிசம்பர் வரை CBI விசாரணை நீண்டதாகவும், அரசியல் மற்றும் நிர்வாக அதிகாரிகளிடம் விசாரணை நடத்தப்பட்டதாகவும், அறிக்கை உச்ச நீதிமன்றம் நியமித்த குழுவிடம் சென்றதாகவும் செய்திகள் கூறுகின்றன. வழக்கு மாற்றம், சாட்சி விசாரணை, ஆதாரச் சேகரிப்பு, விசாரணை நிறைவு ஆகிய தேதிகள் ஆவணப்படுத்தப்பட வேண்டும்."],
["கண்காணிப்புக் குழு எதை ஆய்வு செய்ய வேண்டியிருந்தது? CBI அறிக்கையை அது எப்போது பெற்றது, எப்போது திருப்பி அளித்தது?","ஓய்வுபெற்ற உச்ச நீதிமன்ற நீதிபதி தலைமையிலான குழுவிடம் CBI இறுதி அறிக்கையை முதலில் அளித்ததாக செய்திகள் கூறுகின்றன. குழுவின் அதிகார வரம்பு, அறிக்கை பெற்ற நாள், கருத்துகள், ஒப்புதல் நாள் ஆகியவை உத்தரவுகள் மற்றும் கடிதப் பதிவுகள் மூலம் உறுதிப்படுத்தப்பட வேண்டும்."],
["டிசம்பர் 7 அன்று குற்றப்பத்திரிகை உண்மையில் தாக்கல் செய்யப்பட்டதா, அல்லது அது செய்திகளில் கூறப்பட்ட இலக்கு தேதியா?","முன்தாக்கல் செய்திகள் டிசம்பர் 7-ஐ எதிர்பார்க்கப்பட்ட தேதியாகக் குறிப்பிட்டன; CBI அதிகாரபூர்வமாக உறுதிப்படுத்தவில்லை என்றும் கூறின. தாக்கல் ரசீது மற்றும் வழக்கு எண்ணிக்கை கிடைத்த பிறகே தளம் தாக்கல் செய்யப்பட்டதாகக் குறிக்க வேண்டும்."],
["உயிரிழந்தோர் மற்றும் காயமடைந்தோரின் குடும்பங்கள் புலனாய்வாளர்களிடமும் நீதிமன்றங்களிடமும் எதை ஆய்வு செய்யக் கோரினர்? அவை எவ்வாறு கையாளப்பட்டன?","குடும்பங்களிடமும் காயமடைந்தவர்களிடமும் CBI விசாரணை நடத்தியதாகச் செய்திகள் கூறுகின்றன. ஆனால் மனுக்கள், பிரதிநிதித்துவங்கள், மேலதிக விசாரணைக் கோரிக்கைகள் இருந்தனவா, அவற்றுக்கு என்ன பதில் அளிக்கப்பட்டது என்பதையும் காலவரிசை காட்ட வேண்டும்."],
["10,000 பேர் எதிர்பார்க்கப்பட்ட பேரணிக்கு 27,000 பேர் வர அனுமதித்தது யார்?","இந்த எண்ணிக்கையைக் காவல்துறை அளித்தது; கட்சித் தலைவர் ஏழு மணி நேரத்துக்கும் மேல் தாமதமாக வந்தார்."],
["குடும்பங்களுக்கு வழங்கப்பட்ட அரசு வேலைகள் நீடிக்குமா?","உயர் நீதிமன்றம் அவற்றை ரத்து செய்தது; உச்ச நீதிமன்றம் அந்த உத்தரவுக்குத் தடை விதித்தது."]
],
"TN-2026-003": [
["ஏழு காவல் அதிகாரிகள் என்ன செய்தார்கள், அல்லது என்ன செய்யத் தவறினார்கள்?","முதல் விசாரணையில் குறைபாடுகளுக்காகப் புதிய FIR அவர்களைக் குறிப்பிடுகிறது; அவர்களின் பெயர்கள் மூடிய உறையில் நீதிமன்றத்துக்குச் சென்றன."],
["2026 பிப்ரவரியில் முதல் விசாரணை ஏன் முடித்துவைப்பு அறிக்கையில் முடிந்தது? அந்த முடிவுக்கு என்ன ஆதாரம் இருந்தது?","2026 ஜூன் 19 அன்று சிறப்பு POCSO நீதிமன்றம் முடித்துவைப்பு அறிக்கையை ஏற்க மறுத்து மேலதிக விசாரணைக்கு உத்தரவிட்டது; முந்தைய விசாரணை மேலோட்டமானது எனக் குறிப்பிட்டது. முடித்துவைப்பு அறிக்கை, வழக்குக் குறிப்பேடு, காணொளி ஆய்வு மற்றும் தடயவியல் பதிவுகள் தேவை."],
["முடித்துவைப்பு அறிக்கையை யார் ஒப்புதல் அளித்தார்? விசாரணையை யார் மேற்பார்வை செய்தனர்? என்ன அறிவுறுத்தல்கள் பதிவாகின?","டிசம்பர் 7 அன்று உயர் நீதிமன்றம் ஒப்புதல் அளித்த அதிகாரியின் விவரத்தையும், மூத்த அதிகாரி மேற்பார்வை அல்லது அறிவுறுத்தல் வழங்கினாரா என்பதையும் SIT-யிடம் கேட்டது."],
["பென் டிரைவ் மற்றும் முந்தைய புகார்களை காவல்துறை முதலில் பெற்ற தேதி எது? ஒவ்வொன்றும் எவ்வாறு கையாளப்பட்டது?","2025 அக்டோபரில் பென் டிரைவ் ITPU-க்கு அனுப்பப்பட்டதாகவும், அக்டோபர் 7 அன்று வழக்கு பதிவு செய்யப்பட்டதாகவும் செய்திகள் கூறுகின்றன. 2024-லேயே புகார் அளித்ததாக ஒரு அரசியல் தலைவர் தனியாகக் கூறியுள்ளார். உண்மையான காலவரிசையைப் புகார் ரசீதுகள், CSR, நிலையப் பதிவேடுகள், சொத்துப் பதிவேடு, டிஜிட்டல் ஆதாரச் சங்கிலி ஆகியவை உறுதிப்படுத்த வேண்டும்."],
["ஒவ்வொரு கட்டத்திலும் புகார்தாரர்களின் பிரதிநிதிகள் நீதிமன்றத்தில் என்ன கோரினர்? நீதிமன்றம் உண்மையில் என்ன உத்தரவிட்டது?","முடித்துவைப்பு அறிக்கை எதிர்க்கப்பட்டு நிராகரிக்கப்பட்டது; பின்னர் முந்தைய விசாரணை குறித்த விவரங்களை நீதிமன்றம் கேட்டது. எந்த விவகாரத்தை யார், எப்போது எழுப்பினர் என்பதை மனுக்கள், எழுத்துப்பூர்வ வாதங்கள், உத்தரவுகள் காட்ட வேண்டும். செய்தி அறிக்கையை மட்டும் வைத்து வழக்கறிஞர் ஏதேனும் தவறவிட்டார் என முடிவு செய்ய முடியாது."],
["அந்த அதிகாரிகள் விசாரிக்கப்பட்டார்களா, கைது செய்யப்பட்டார்களா, இடைநீக்கம் செய்யப்பட்டார்களா அல்லது துறை நடவடிக்கைக்கு உட்படுத்தப்பட்டார்களா? ஒவ்வொருவரின் நிலை என்ன?","ஏழு அதிகாரிகளும் குற்றவாளிகளாகச் சேர்க்கப்பட்டார்களா, விசாரிக்கப்பட்டார்களா, நோட்டீஸ் பெற்றார்களா அல்லது கைது செய்யப்பட்டார்களா என்றும், இடைநீக்கம் மற்றும் துறை நடவடிக்கை குறித்தும் SIT அறிக்கை அளிக்க உயர் நீதிமன்றம் கேட்டது."],
["மீதமுள்ள சிறார்களின் வழக்குகளில் எப்போது குற்றப்பத்திரிகை?","அடையாளம் காணப்பட்ட 18 சிறார்களில் 13 பேருக்கே குற்றப்பத்திரிகைகள் உள்ளன."],
["முதல் விசாரணை நிலுவையில் இருந்தபோது பணமும் தங்கமும் பெற்றது யார்?","அக்காலத்தில் ஒரு குற்றம் சாட்டப்பட்டவர் வீரமணியிடமிருந்து பெரும் தொகையும் தங்கமும் பெற்றதாக SIT குற்றம் சாட்டுகிறது."]
],
"TN-2026-004": [
["நீதிமன்ற உத்தரவுகளுக்குப் பிறகும் அரசு ஏன் தீபம் ஏற்றவில்லை?","இந்தத் தோல்வியை வெளிப்படையான அவமதிப்பு என்று உச்ச நீதிமன்றம் கூறி அவமதிப்பு நோட்டீஸ் அனுப்பியது; டிசம்பர் 15 விசாரணையில் பிரமாணப் பத்திரங்களும் பொறுப்பும் ஆராயப்பட்டன."],
["அழைப்பு விவரப் பதிவுகள், வாட்ஸ்அப் அழைப்புகள், மின்னஞ்சல்கள் மற்றும் செய்திகளில் யார் எப்போது என்ன அறிந்திருந்தனர் என்பது தெரியவருமா?","இந்தப் பதிவுகளை நீதிமன்றப் பதிவாளர் (நீதித்துறை) பாதுகாப்பில் வைக்கவும், மனுதாரர்கள் தரப்பு இரு வழக்கறிஞர்கள் அவற்றைப் பார்வையிட்டு சுருக்க அறிக்கை அளிக்கவும் உச்ச நீதிமன்றம் அனுமதித்தது."],
["தீபம் ஏற்ற நியமிக்கப்பட்ட குழுவுக்கான கோயில் அனுமதியைப் பெற யார் பொறுப்பு? அந்தக் கோரிக்கை எப்போது வைக்கப்பட்டது?","ஏற்பாடுகள் செய்யப்பட்டிருந்தும் கோயில் அறங்காவலர் குழு அனுமதி அளிக்காததால் தொடர முடியவில்லை என ஆட்சியர் தரப்பு வழக்கறிஞர் கூறினார். கோரிக்கை, பதில், மேலதிகாரிகளிடம் எடுத்துச் சென்ற காலவரிசை ஆவணங்களால் உறுதிப்படுத்தப்பட வேண்டும்."],
["நவம்பர் 20 உத்தரவு செயல்படுத்தப்படவில்லை என்பதை அறிந்த பிறகு மாநில அரசு என்ன அறிவுறுத்தல்களை எப்போது வழங்கியது?","அவமதிப்பை நீக்க அரசு என்ன செய்தது என நீதிமன்றம் கேள்வி எழுப்பியது. அரசு கோப்புகள், கூட்டக் குறிப்புகள், எழுத்துப்பூர்வ அறிவுறுத்தல்கள் மற்றும் பிரமாணப் பத்திரங்கள் காலவரிசையைத் தெளிவுபடுத்த வேண்டும்."],
["உத்தரவு செயல்படுத்தப்படாத பிறகு அதிகாரிகள் மீது அரசு என்ன நடவடிக்கை எடுத்தது? நடவடிக்கை எடுக்காததற்கான காரணம் என்ன?","அரசு என்ன செய்தது என நீதிமன்றம் கேட்டது. இது இன்னும் விசாரிக்க வேண்டிய கேள்வி; விசாரணையில் எந்த நபரும் இறுதியாகத் தவறு செய்தவர் எனத் தீர்மானிக்கப்படவில்லை."],
["மதுரை எஸ்.பி. என். தேவநாதன் ஏன் நடவடிக்கையிலிருந்து விடுவிக்கப்பட்டார்? காவல்துறையில் செயல்பாட்டு பொறுப்பு யாரிடம் இருந்தது?","காவல் ஆணையரே கட்டுப்பாட்டு அதிகாரி என்பதால் எஸ்.பி. விடுவிக்கப்பட்டதாக LiveLaw தெரிவித்தது. கையொப்பமிட்ட உத்தரவு இதன் துல்லியமான வரம்பை விளக்க வேண்டும்."],
["மாவட்ட ஆட்சியர் தனது ஒருங்கிணைப்பாளர் பொறுப்பு குறித்து பிரமாணப் பத்திரத்தில் என்ன கூறினார்? எந்த அம்சங்களை நீதிமன்றம் போதாமையாகக் கருதியது?","நீதிமன்றம் பிரமாணப் பத்திரத்தை விமர்சித்தாலும் தனது கருத்துகள் முதற்கட்டமானவை, தற்காலிகமானவை எனக் கூறியது. முடிவுக்கு வருவதற்கு முன் பிரமாணப் பத்திரத்தையும் உத்தரவையும் ஒன்றாகப் படிக்க வேண்டும்."],
["வழக்கறிஞர்கள் எந்தப் பதிவுகளைப் பார்வையிடலாம், ரகசியத் தகவல்களுக்கு என்ன பாதுகாப்பு, சுருக்க அறிக்கையை எப்போது தாக்கல் செய்ய வேண்டும்?","மற்ற விசாரணைகளுடன் தொடர்புடைய உணர்வுபூர்வமான தகவல்கள் இருப்பதாகக் கூறப்பட்ட நிலையில், பதிவுகளைப் பார்வையிட நீதிமன்றம் அனுமதித்தது. வரம்பு, பாதுகாப்பு, காலக்கெடு ஆகியவற்றை எழுத்துப்பூர்வ உத்தரவு தெளிவுபடுத்த வேண்டும்."],
["கொடியேற்ற உத்தரவுகளை மறுஆய்வு செய்ய அரசு கோருமா?","தர்கா நிர்வாகம் அதைக் கோரியுள்ளது; அதன் உள்ளிருப்புப் போராட்டம் தொடர்கிறது."],
["இந்தச் சர்ச்சையில் அரசின் அறிவிக்கப்பட்ட நிலைப்பாடு என்ன?","அதை அறிவிக்குமாறு அரசியல் தலைவர்கள் முதலமைச்சரிடம் பகிரங்கமாகக் கேட்டுள்ளனர்."]
],
"TN-2026-005": [
[
"இடைத்தரகர்கள், அதிகாரிகள், தேர்வுக் குழு உறுப்பினர்கள் யார்?",
"2,000-க்கும் மேற்பட்ட வேலை தேடுவோரைக் குற்றம் சாட்டப்பட்டவர்களாக்கியதை விமர்சித்து உச்ச நீதிமன்றம் இதைக் கேட்டது."
],
[
"குற்றச்சாட்டுகள் எப்போது பதிவு செய்யப்படும்?",
"டிசம்பர் 14 வாரம் வரை நடவடிக்கைகளை ஒத்திவைக்குமாறு விசாரணை நீதிமன்றத்துக்கு உச்ச நீதிமன்றம் கூறியது."
]
],
"TN-2026-006": [
[
"மேல்முறையீடுகளையும் மரண தண்டனைகளையும் உயர் நீதிமன்றம் எப்போது முடிவு செய்யும்?",
"2026 முழுவதும் விசாரணை பலமுறை ஒத்திவைக்கப்பட்டது."
],
[
"நீதிமன்றத்துக்கு உதவ மூத்த வழக்கறிஞர் நியமிக்கப்பட்டாரா?",
"இது குறித்துப் பதிவகத்திடம் அமர்வு அறிக்கை கோரியது."
]
],
"TN-2026-007": [
[
"19 கைபேசிகள், 61 கோபுரங்கள் குறித்து தடய ஆய்வகம் ஏன் இன்னும் அறிக்கை தரவில்லை?",
"அமர்வு நீதிபதி எழுத்துப்பூர்வ விளக்கம் கோரினார்."
],
[
"சிறப்பு அரசு வழக்கறிஞர் நியமிக்கப்பட்டாரா?",
"ஒருவரை நியமிக்குமாறு நீதிபதி அரசுக்கு அறிவுறுத்தினார்."
],
[
"சந்தேக நபர்கள் குறிப்பிட்ட 18 பேரிடம் விசாரித்ததில் என்ன கிடைத்தது?",
"அவர்களை விசாரிக்குமாறு உயர் நீதிமன்றம் சிபிசிஐடியிடம் கூறியது; 200-க்கும் மேற்பட்டோர் விசாரிக்கப்பட்டனர்."
]
],
"TN-2026-008": [
[
"FIR இல்லாமல் புகார் ஏன் முடித்துவைக்கப்பட்டது?",
"கூடுதல் கண்காணிப்பாளரின் விசாரணை முதல்நோக்கு ஆதாரம் இல்லை என்றது; உயர் நீதிமன்றம் இந்த முடிவைக் கேள்வி எழுப்பியது."
],
[
"உள்ளூர் காவல்துறை ஏன் புகார் மீது நடவடிக்கை எடுக்கவில்லை?",
"மண்ணச்சநல்லூர் காவல் ஆய்வாளர் மீது நடவடிக்கை கோருகிறது மனு."
],
[
"FIR பதிவு செய்யப்படுமா?",
"முழு ஆவணங்களையும் உயர் நீதிமன்றம் கோரியுள்ளது."
]
],
"TN-2026-096": [
[
"முந்தைய காவலர் ஏற்பாடு மீண்டும் கொண்டுவரப்பட்டதா?",
"அதை மீண்டும் கொண்டுவருமாறு வனத்துறைக்கு உயர் நீதிமன்றம் உத்தரவிட்டது."
],
[
"வெளிப்பணி ஒப்பந்தம் வழங்கப்பட்டதா?",
"டிசம்பர் 8 அன்று ஏலங்கள் திறக்கப்பட்டன; ஒப்பந்தம் வழங்கியதற்குப் பதிவு இல்லை."
]
],
"TN-2026-028": [
["வசூலிக்கப்பட்டதாகக் காவல்துறை கூறும் பணம் எங்கே போனது?","ஒப்புதல்களுக்காக சுமார் ₹100 கோடி வசூலிக்கப்பட்டதாகவும், சிலசமயம் 'கட்சி நிதி' என அழைக்கப்பட்டதாகவும் காவல்துறை குற்றம் சாட்டுகிறது. எதுவும் நிரூபிக்கப்படவில்லை."],
["இக்காலத்தில் எந்தப் பள்ளிகளுக்கு ஒப்புதல் வழங்கப்பட்டது?","அரசு ஒப்புதலுக்குப் பணம் என்பதே குற்றச்சாட்டு."],
["முதல் பள்ளிப் புகாரிலிருந்து FIR, சோதனைகள், கைது, ஊழல் தடுப்புச் சட்டப் பிரிவுகள் சேர்க்கப்பட்டவை வரை முழு காலவரிசை என்ன?","தனியார் பள்ளிகள் தொடர்பான புகார், பின்னர் சோதனைகள், ஊழல் தடுப்புச் சட்டப் பிரிவுகள் சேர்க்கப்பட்டதாகப் பொதுப் பதிவு கூறுகிறது. புகார் பெறப்பட்ட நாள், முதற்கட்ட விசாரணை, FIR, மாற்ற அறிக்கை ஆகியவற்றின் தேதிகளை ஒப்பிட வேண்டும்."],
["விசாரணை ஆரம்ப நிலையில் இருப்பதாகச் சிறப்பு நீதிமன்றம் கூறியபோது இன்னும் எந்த விசாரணைப் பணிகள் நிலுவையில் இருந்தன?","அந்த நேரத்தில் எந்த சாட்சிகள், பள்ளிக் கோப்புகள், ஒப்புதல் பதிவுகள், பணப் பரிமாற்ற வழித்தடங்கள் ஆய்வு செய்யப்பட்டன அல்லது நிலுவையில் இருந்தன என்பதை அறிய வேண்டும்."],
["குற்றப்பத்திரிகை தாக்கல் கால அட்டவணையை அரசு தரப்பு நீதிமன்றத்தில் விளக்கியதா? விசாரணையின் நிலை குறித்து எதிர்தரப்பு என்ன வாதிட்டது?","அரசு வழக்கறிஞர் என்ன சமர்ப்பித்தார், எதிர்தரப்பு என்ன சவால் செய்தது, பிணை மனுவில் நீதிமன்றம் எதை ஏற்றுக்கொண்டது என்பதை நடைமுறைப் பதிவுகளே காட்ட வேண்டும்."],
["177 பள்ளிகள் ஒவ்வொன்றையும், கோரப்பட்ட ஒப்புதல்களையும், ஒவ்வொரு கோப்பையும் செயல்படுத்திய அதிகாரியையும் துறை அடையாளம் காட்டுமா?","வசூல் குற்றச்சாட்டுடன் 177 தனியார் பள்ளிகள் தொடர்புடையதாகக் காவல்துறை செய்தி கூறுகிறது. பணம், விண்ணப்பம், அதிகாரபூர்வ முடிவு ஆகியவை பொருந்துகிறதா என்பதைப் பள்ளிவாரியான ஒப்புதல் பதிவுகள் மூலம் சோதிக்க வேண்டும்."],
["குற்றப்பத்திரிகை எப்போது தாக்கல் செய்யப்படும்?","விசாரணை ஆரம்ப நிலையில் உள்ளதாகச் சிறப்பு நீதிமன்றம் கூறியது; பிறகு பிணை வழங்கப்பட்டது."]
],
"TN-2026-009": [
[
"25 இடங்களில் DVAC நடத்திய சோதனைகளில் என்ன கிடைத்தது?",
"நேருவுடனும் பிறருடனும் தொடர்புடைய வீடுகளும் வளாகங்களும் சோதிக்கப்பட்டன."
],
[
"எந்த வேலைகள், ஒப்பந்தங்கள், எவ்வளவு தொகை?",
"பணத்துக்கு வேலை மோசடி, ஒப்பந்தங்களில் லஞ்சம் என ED ஆவணங்கள் குற்றம் சாட்டின."
],
[
"கவி பிரசாத் என்ன பங்கு வகித்ததாகக் குற்றம் சாட்டப்படுகிறது?",
"அவர் இடைத்தரகராகச் செயல்பட்டதாகப் புலனாய்வாளர்கள் குற்றம் சாட்டுகின்றனர்."
]
],
"TN-2026-010": [
[
"57 அரசுத் தரப்புச் சாட்சிகளில் 33 பேர் ஏன் பிறழ் சாட்சிகளானார்கள்?",
"ஆதாரமின்மையால் ஏழு குற்றம் சாட்டப்பட்டவர்களையும் விசாரணை நீதிமன்றம் விடுவித்தது."
],
[
"அரசின் மேல்முறையீடு ஏன் 166 நாட்கள் தாமதமாகத் தாக்கல் செய்யப்பட்டது?",
"தாமதத்தை மன்னிப்பது குறித்து உயர் நீதிமன்றம் நோட்டீஸ் அனுப்பியுள்ளது."
],
[
"ED பறிமுதல் செய்த பணமும் வைப்புகளும் என்ன ஆயின?",
"அதன் பிறகு ED வழக்கு ரத்து செய்யப்பட்டது."
]
],
"TN-2026-011": [
[
"பார் ஒப்பந்தங்கள், போக்குவரத்து ஒப்பந்தங்களில் DVAC-இன் சொந்த FIR என்ன கண்டது?",
"புதிய FIR பகுதியளவு ED ஆவணங்களைச் சார்ந்துள்ளது; ED வழக்குக்குத் தடை உள்ளது."
],
[
"டாஸ்மாக் மேல்முறையீடுகளை உச்ச நீதிமன்றம் எப்போது விசாரிக்கும்?",
"அவை 2022 PMLA தீர்ப்பின் மறுஆய்வுக்காகக் காத்திருக்கின்றன; மறுஆய்வு அமர்வு மாற்றியமைக்கப்பட்டது."
],
[
"குற்றம் சாட்டப்படும் ₹1,000 கோடி எங்கே போனது?",
"முறைகேடான ஒப்பந்தங்கள், ரொக்கப் பரிவர்த்தனைகள் மூலம் பணம் திருப்பிவிடப்பட்டதாக ED குற்றம் சாட்டியது. எதுவும் நிரூபிக்கப்படவில்லை."
]
],
"TN-2026-012": [
[
"முதலமைச்சரின் பிரமாணப் பத்திரம் ₹30 கோடி நில வாங்குதலை விட்டுவிட்டதா?",
"வாக்காளரின் மனுவில் சரியான வழக்குக் காரணம் உள்ளதாகக் கூறி உயர் நீதிமன்றம் அதை விசாரணைக்கு அனுப்பியது."
],
[
"உச்ச நீதிமன்றம் விசாரணையை நிறுத்துமா?",
"நவம்பர் 27 உத்தரவை எதிர்த்து மேல்முறையீடு செய்யப்போவதாக முதலமைச்சர் தரப்பு வழக்கறிஞர் கூறினார்."
],
[
"ஆறு மாதங்களுக்குள் மனு முடிவு செய்யப்படுமா?",
"தேர்தல் மனுக்கள் ஆறு மாதங்களுக்குள் முடிவு செய்யப்பட வேண்டும் என நீதிபதி குறிப்பிட்டார்."
]
],
"TN-2026-013": [
[
"CBI எப்போது குற்றப்பத்திரிகை தாக்கல் செய்யும், மெத்தனாலை வழங்கியது யார்?",
"CBI விசாரணையை விரைவுபடுத்துவதாகக் கூறப்பட்டது; குற்றப்பத்திரிகை பற்றிய தகவல் இல்லை."
],
[
"அதிகாரிகள் மீதான ஆணையத்தின் கண்டறிதல்களுக்கு என்ன நடவடிக்கை?",
"காவல், மதுவிலக்கு, வருவாய் அதிகாரிகளின் கடும் அலட்சியத்தையும், விற்பனையாளர்களுடனான கூட்டையும் அது குற்றம் சாட்டியது."
],
[
"உயர் நீதிமன்றம் குறிப்பிட்ட 'உண்மையான குற்றவாளிகள்' யார்?",
"கைது செய்யப்பட்டவர்கள் சிறு புள்ளிகள் என நீதிமன்றம் கூறியது."
]
],
"TN-2026-014": [
[
"மூன்று குற்றம் சாட்டப்பட்டவர்களையும் தொட்டியுடன் இணைக்கும் ஆதாரம் என்ன?",
"87 கோபுரங்கள், சுமார் 400 சாட்சிகளைச் சிபிசிஐடி மேற்கோள் காட்டியது; கிராமத்தினர் இந்த முடிவை ஏற்கவில்லை."
],
[
"SC/ST சிறப்பு நீதிமன்றத்திலிருந்து வழக்கு ஏன் மாற்றப்பட்டது?",
"SC/ST சட்டத்தின் கீழ் நோக்கம் இல்லை என அரசுத் தரப்பு கூறியது."
],
[
"புதிய விசாரணை என்ற கிராமத்தினரின் கோரிக்கை கேட்கப்படுமா?",
"அவர்கள் 2026 தேர்தலைப் புறக்கணித்தனர்; CBI-க்கு மாற்ற உயர் நீதிமன்றம் மறுத்தது."
]
],
"TN-2026-015": [
["CBI எப்போது குற்றப்பத்திரிகை தாக்கல் செய்யும்?","90 நாட்களுக்குள் குற்றப்பத்திரிகை இல்லாததால் ஒன்பது பேருக்குச் சட்டப்பூர்வ பிணை கிடைத்தது."],
["90 நாள் காலக்கெடு முடிந்தபோது எந்த விசாரணை நடவடிக்கைகள் முடியாமல் இருந்தன?","நிலுவையில் இருந்த நடவடிக்கைகளை அறிய வழக்குக் குறிப்பேடு, தடயவியல் கோரிக்கைகள், சாட்சி விசாரணை தேதிகள், வழக்கு மாற்றப் பதிவுகள் தேவை."],
["சட்டப்பூர்வ காலக்கெடு முடிவதற்கு முன் CBI கூடுதல் அவகாசம் கோரியதா? அதற்காக என்ன காரணம் கூறியது?","பின்னர் நிலை அறிக்கை தொடர்பாக மேலும் மூன்று மாதங்கள் கோரப்பட்டன. கோரிக்கை தேதி, காரணங்கள், நீதிமன்ற உத்தரவு ஆகியவற்றைச் சரிபார்க்க வேண்டும்."],
["சட்டப்பூர்வ பிணை தொடர்பாக அரசு தரப்பு விளக்கத்தையும் எதிர்தரப்பு வாதங்களையும் நீதிமன்றம் எவ்வாறு பதிவு செய்தது?","உத்தரவு மற்றும் மனுக்களைப் படிக்காமல் அரசு தரப்பு தவறோ வழக்கறிஞர் தவறோ என முடிவு செய்யக்கூடாது."],
["உச்ச நீதிமன்றத்துக்கு CBI அளித்த நிலை அறிக்கை என்ன?","இரண்டு வாரங்களுக்குள் அதைக் கோரியது நீதிமன்றம்; CBI மேலும் மூன்று மாதங்கள் கேட்டது."],
["கும்பல் போட்டி மட்டுமே நோக்கமா?","வழக்கு CBI-க்குச் செல்லும் முன் அது சென்னை காவல்துறையின் கருதுகோள்."]
],
"TN-2026-016": [
[
"முன்னாள் ஆட்சியர், IG, DIG மீதான நடவடிக்கை ஏன் கைவிடப்பட்டது?",
"அரசின் பிரமாணப் பத்திரம் இதைக் கூறுகிறது; மற்றவர்கள் மீதான நடவடிக்கை நிலுவையில் உள்ளது. அரசு இந்த முடிவை மறுபரிசீலனை செய்யாது."
],
[
"ஆணையம் பரிந்துரைத்த கூடுதல் ₹25 லட்சம் குடும்பங்களுக்குக் கிடைக்குமா?",
"அதைச் செலுத்தப்போவதில்லை என அரசு கூறுகிறது."
],
[
"வேதாந்தாவின் 'பசுமைச் செம்பு' திட்டம் குறித்து அரசின் நிலைப்பாடு என்ன?",
"திட்டம் உயர் நீதிமன்றத்தில் உள்ளது; அதை நிராகரிக்கக் கோரியதற்குப் பதில் பதிவாகவில்லை."
]
],
"TN-2026-017": [
[
"பள்ளியின் கண்காணிப்புக் கேமரா காட்சிகள் குடும்பத்துக்குக் காட்டப்படுமா?",
"2023 முதல் தாய் அதைக் கோரி வருகிறார்."
],
[
"மாணவியின் கைபேசி குறித்த தடய அறிக்கை என்ன காட்டியது?",
"அதன் பிறகே இறுதி அறிக்கை என்று காவல்துறை கூறியது."
],
[
"வன்முறை வழக்கில் தாய் ஏன் முதல் குற்றம் சாட்டப்பட்டவராகக் குறிப்பிடப்பட்டார்?",
"குற்றப்பத்திரிகை 916 பேரைக் குறிப்பிடுகிறது."
]
],
"TN-2026-018": [
[
"விசாரணை எப்போது முடியும்?",
"2023 முதல் நடைபெறுகிறது; இரண்டு தனி நீதிமன்றங்களை உயர் நீதிமன்றம் கோரியது."
],
[
"இரண்டு தனி நீதிமன்றங்கள் அமைக்கப்பட்டனவா?",
"அவற்றை அமைப்பது குறித்து உயர் நீதிமன்றம் அறிக்கை கோரியது."
]
],
"TN-2026-019": [
[
"குழாய் மீண்டும் இயங்கும் முன் எல்லாப் பாதுகாப்பு அனுமதிகளும் பெறப்பட்டனவா?",
"பாதுகாப்பு, கப்பல், கடல்சார் அனுமதிகளுக்கு உட்பட்டே மீண்டும் திறக்க தேசிய பசுமைத் தீர்ப்பாயம் அனுமதித்தது."
],
[
"போராட்டத்தைக் கைவிட மக்களுக்குப் பணம் கொடுத்தது யார்?",
"பணம் தரப்பட்டதாக மக்கள் கூறுகின்றனர்; நிறுவனம் மறுக்கிறது."
],
[
"ஆலையை மூடுவது குறித்து ஒன்றிய, மாநில அரசுகளின் பதில் என்ன?",
"இரண்டு அரசுகளும் பதிலளிக்குமாறு உயர் நீதிமன்றம் உத்தரவிட்டது."
]
],
"TN-2026-020": [
[
"எவ்வளவு எண்ணெய் கசிந்தது: 517 டன்னா, 14.48 டன்னா?",
"சென்னை ஐஐடியின் இரண்டு துறைகள் 35 மடங்கு வேறுபடும் மதிப்பீடுகளைத் தந்தன."
],
[
"தீர்ப்பாயம் கோரிய ₹19 கோடியை CPCL செலுத்தியதா?",
"மேல்முறையீட்டுக்கு அந்த வைப்பே நிபந்தனை."
],
[
"முழு இழப்பீட்டை யார், எப்போது செலுத்துவார்கள்?",
"₹73.68 கோடியை மாசுக் கட்டுப்பாட்டு வாரியம் கோரியது; அந்த நோட்டீஸுக்குத் தடை உள்ளது."
]
],
"TN-2026-021": [
[
"ஏற்கெனவே கையகப்படுத்திய 1,700 ஏக்கர் என்ன ஆகும்?",
"அது தொழில்களுக்குச் செல்லலாம் என அரசு கூறியது; மறு ஒதுக்கீட்டைத் தடுக்க வழக்கு உள்ளது."
],
[
"திட்டம் ஏன் கைவிடப்பட்டது, எந்த ஆய்வின் அடிப்படையில்?",
"இந்த முடிவு தன்னிச்சையானது என ஒரு மனுதாரர் கூறுகிறார்."
],
[
"சென்னையின் இரண்டாவது விமான நிலையம் எங்கே அமையும்?",
"வேறு இரண்டு இடங்களை விமான நிலைய ஆணையம் ஆய்வு செய்ய உள்ளது."
]
],
"TN-2026-022": [
[
"ஆற்காடு சாலை நிலையங்களும் பிற பகுதிகளும் எப்போது திறக்கப்படும்?",
"ஆறு நிலையங்கள் சுமார் பத்து மாதங்கள் தாமதம்; இப்போது 2027 மார்ச்சுக்குள்."
],
[
"கோயம்பேடு–வர்த்தக மையம் பாதையில் எப்போது பயணிகள் சேவை?",
"2026 ஜூன் இலக்கு நவம்பர் சோதனை ஓட்டமாக மாறியது; சேவை 2027-இல் எதிர்பார்க்கப்படுகிறது."
],
[
"₹63,246 கோடியில் எவ்வளவு செலவிடப்பட்டது?",
"₹14,545.91 கோடி விடுவித்ததாக ஒன்றியம் கூறுகிறது; ஜூனில் முன்னேற்றம் 54.62%."
]
],
"TN-2026-023": [
[
"முதல் இரண்டு அகழாய்வுப் பருவங்களின் அறிக்கையை ASI எப்போது வெளியிடும்?",
"உயர் நீதிமன்றத்தின் ஒன்பது மாதக் கெடு 2024 நவம்பரில் கடந்தது."
],
[
"அறிக்கையில் எது முழுமையில்லை என்று ASI சரியாகக் கூறுகிறது?",
"அறிவியல் சரிபார்ப்பு தேவை என ஒன்றிய அமைச்சர் கூறுகிறார்; அறிக்கை முடிந்துவிட்டது என அதன் ஆசிரியர் கூறுகிறார்."
],
[
"ASI-இன் ஐந்து பேர் மறுஆய்வுக் குழு என்ன கண்டது, எப்போது அறிக்கை தரும்?",
"வெளியிடும் முன் அறிக்கையை அகழாய்வு இடத்தில் மறுஆய்வு செய்ய அது அமைக்கப்பட்டது."
]
],
"TN-2026-024": [
[
"12-ஆம் வகுப்பு மதிப்பெண் குறித்து நிலேகனி பணிக்குழு முடிவு செய்ததா?",
"மாநிலம் தன் வாதத்தை முன்வைத்தது; முடிவு பற்றிய தகவல் இல்லை."
],
[
"சட்டமன்றத்தின் ஆகஸ்ட் தீர்மானத்துக்கு ஒன்றியம் என்ன செய்யும்?",
"நீட்டை ஒழித்து மத்தியச் சட்டங்களைத் திருத்துமாறு அது கோரியது."
]
],
"TN-2026-025": [
[
"தனியார் பல்கலைக்கழகங்கள் (திருத்த) மசோதா ஏன் நிறுத்திவைக்கப்பட்டது?",
"13 மசோதாக்களில் 12-க்கு ஒப்புதல் அளித்த ஆளுநர் இதை மட்டும் நிறுத்திவைத்தார்."
],
[
"முந்தைய ஆளுநர் நிறுத்திவைத்த மசோதாக்கள் குறித்துக் குடியரசுத் தலைவர் என்ன முடிவு செய்தார்?",
"10 மசோதாக்களுக்கு ஒப்புதல் கிடைத்ததாக உச்ச நீதிமன்றம் கருதியது."
]
],
"TN-2026-026": [
[
"சமக்ர சிக்ஷா நிதியில் எவ்வளவு, எவ்வளவு காலமாக நிறுத்திவைக்கப்பட்டுள்ளது?",
"எண்ணிக்கைகள் வேறுபடுகின்றன: நீதிமன்றத்தில் ₹2,151.59 கோடி; பொதுவெளியில் ₹3,284 கோடி, ₹5,109 கோடி."
],
[
"நிதி விடுவிப்பு PM SHRI ஒப்பந்தத்துடன் இணைக்கப்பட்டுள்ளதா?",
"ஆம் என்கிறது மாநிலம்; தேசியக் கல்விக் கொள்கைக்காக நிறுத்தவில்லை என்கிறார் ஒன்றிய அமைச்சர்."
],
[
"மாநிலம் PM SHRI-இல் கையெழுத்திடுமா?",
"நிபந்தனைகளை ஆய்வு செய்வதாகப் புதிய அரசு கூறியது."
]
],
"TN-2026-027": [
[
"கர்நாடகத்தின் திட்ட அறிக்கையை ஒன்றியம் மதிப்பீடு செய்கிறதா?",
"மத்தியக் குழு அணைப்பகுதிக்குச் சென்றதாகச் செய்திகள்; தன் ஒப்புதலின்றி எந்த மறுஆய்வையும் தமிழ்நாடு எதிர்க்கிறது."
],
[
"ஜல் சக்தி அமைச்சர் தமிழ்நாட்டிடம் என்ன கூறினார்?",
"தமிழ்நாட்டு அமைச்சர்கள் மனுவுடன் அவரைச் சந்தித்தனர்."
]
],
"IN-2026-001": [
[
"பாட நிபுணர்கள் முழு வினாத்தாள்களையும் எப்படி அடைந்தார்கள்?",
"சோதனையின்மை, கண்காணிப்புக் கட்டுப்பாட்டு அறையின்மை, பலவீனமான பாதுகாப்பை CBI சுட்டுகிறது."
],
[
"பாதுகாப்புக் குறைபாடுகளுக்கு NTA-வில் யாராவது பொறுப்பேற்க வைக்கப்பட்டார்களா?",
"NTA அல்லது அரசு அதிகாரி யாரும் குறிப்பிடப்படவில்லை என அதிகாரிகள் கூறுகின்றனர்."
],
[
"விசாரணை எப்போது முடியும்?",
"14 பேர் மீது குற்றச்சாட்டுகள் பதிவு; தினசரி விசாரணைக்கு உத்தரவு."
]
],
"IN-2026-002": [
[
"AAIB தன் இறுதி அறிக்கையை எப்போது வெளியிடும்?",
"2026 அக்டோபர் வரைவு இலக்கு தவறியது; ஒன்றிய அரசு மேலும் சில வாரங்கள் கேட்டது."
],
[
"இரண்டு எரிபொருள் சுவிட்சுகளும் ஏன் 'கட்-ஆஃப்' நிலைக்குச் சென்றன?",
"போயிங் சோதனைகளில் சுவிட்சில் குறைபாடு இல்லை; விரிவான சோதனைகள் தொடர்கின்றன."
],
[
"இறுதி இழப்பீடு பெற குடும்பங்கள் எல்லா உரிமைகோரல்களையும் கைவிட வேண்டுமா?",
"விமான நிறுவனம், போயிங் உள்ளிட்டோருக்கு எதிரான உரிமைகளைக் கைவிடக் கோரும் ஏர் இந்தியா முன்மொழிவு பற்றிச் செய்தி வந்தது."
]
],
"IN-2026-003": [
[
"துப்பாக்கிதாரிகள் தடையின்றி பைசரனை எப்படி அடைந்தார்கள்?",
"தாக்குதலுக்கு முன் அவர்களை ஒரு குடிலில் தங்கவைத்ததாக இரண்டு உள்ளூர்வாசிகள் மீது குற்றச்சாட்டு."
],
[
"ஹபீஸ் சயீதை விசாரணைக்குக் கொண்டுவர இந்தியா என்ன செய்யும்?",
"பிணையில் வெளிவர முடியாத பிடியாணை பிறப்பிக்கப்பட்டது; அவர் பாகிஸ்தானில் இருக்கிறார்."
]
],
"IN-2026-004": [
[
"நிவாரண முகாம்களில் உள்ள 24,000 பேர் எப்போது வீடு திரும்புவார்கள்?",
"டிசம்பர் 22-க்குள் காலவரையறைத் திட்டத்தை இடம்பெயர்ந்தோர் கோருகின்றனர்."
],
[
"நவம்பர் 13 உக்ருல் பதுங்குத் தாக்குதலை நடத்தியது யார்?",
"நான்கு பொதுமக்கள் கொல்லப்பட்டனர்; பொறுப்பு உறுதிப்படுத்தப்படவில்லை."
]
],
"IN-2026-005": [
[
"வழக்கு நிலுவையில் இருக்கும்போது எத்தனை வக்ஃப் சொத்துகளின் நிலை மாறியது?",
"இதைக் காரணம் காட்டியே மனுதாரர்கள் விரைவு விசாரணை கோரினர்."
],
[
"2027 ஜனவரி 21 அன்று இறுதி விசாரணை நடக்குமா?",
"வாதுரைகள் டிசம்பர் 31-க்குள் முடிய வேண்டும்."
]
],
"IN-2026-006": [
[
"மூன்று காவல் அதிகாரிகள் மீதான விசாரணை ஏன் கைவிடப்பட்டது?",
"அவர்களின் எழுத்துப்பூர்வ விளக்கத்தை மாநில அரசு ஏற்றது."
],
[
"குற்றப்பத்திரிகை எப்போது தாக்கல் செய்யப்படும்?",
"FIR-களை ரத்து செய்யக் கோரும் மனுக்கள் மீது முடிவெடுக்கும் வரை தாக்கல் செய்ய உயர் நீதிமன்றம் தடை விதித்தது."
]
],
"IN-2026-007": [
[
"எத்தனை பேர் இறந்தனர்: 37 பேரா, குறைந்தது 82 பேரா?",
"அதிகாரபூர்வ 37-க்கு மாறாக குறைந்தது 82 இறப்புகளை BBC இந்தி கணக்கிட்டது."
],
[
"நீதி ஆணையத்தின் அறிக்கை எப்போது பொதுவெளியில் வரும்?",
"அதன் வரம்பு விரிவாக்கப்பட்டு, கால அவகாசம் நீட்டிக்கப்பட்டது."
],
[
"கூட்ட நெரிசல் இறப்பு என அங்கீகரிக்காமல் சில குடும்பங்களுக்கு ஏன் ரொக்கம் தரப்பட்டது?",
"அத்தகைய கொடுப்பனவுகளை BBC புலனாய்வு பதிவு செய்தது."
]
],
"IN-2026-008": [
[
"எல்லா உயிர் பிழைத்தோருக்கும் குடியிருப்பு வீடுகள் எப்போது?",
"'அடுத்த பருவமழைக்கு முன்' என்பதே வாக்குறுதி; இப்போது நவம்பர் 30-க்குள் நிறைவு."
],
[
"கடை உரிமையாளர் இழப்பீடும் வாழ்வாதார நிதியும் ஏன் வழங்கப்படவில்லை?",
"இரண்டாம் ஆண்டு நினைவுநாளில் உயிர் பிழைத்தோர் இதை எழுப்பினர்."
]
],
"WD-2026-001": [
[
"இடைக்கால அறிக்கை 'மனிதப் புதைகுழி' என்ற சொல்லை ஏன் கைவிட்டது?",
"முந்தைய மூன்று அறிக்கைகள் அதைப் பயன்படுத்தின; மாற்றத்துக்கு நியாயமான விளக்கம் இல்லை என நீதவான் கண்டார்."
],
[
"குழந்தைகளின் எச்சங்கள் எப்போது ஆய்வு செய்யப்படும்?",
"ஆய்வு பெரியவர்களிடமிருந்து தொடங்கியது."
],
[
"எந்த எச்சமாவது அடையாளம் காணப்படுமா?",
"இதுவரை யாரும் அடையாளம் காணப்படவில்லை."
]
],
"WD-2026-002": [
[
"மோசடி வளாகங்களில் இன்னும் எத்தனை இந்தியர்கள் சிக்கியுள்ளனர்?",
"ஜூனில் மியான்மரில் சுமார் 150 பேர் இருந்ததாக வெளியுறவு அமைச்சகம் கூறியது; நாடுகள் முழுவதற்குமான மொத்தம் இல்லை."
],
[
"கடத்தலுக்குப் பின்னால் உள்ள ஆள்சேர்ப்பாளர்கள் பிடிபட்டார்களா?",
"என்ஐஏ வழக்கில் முக்கியக் குற்றவாளி எனக் கூறப்படுபவர் தலைமறைவாக உள்ளார்."
]
],
"TN-2026-042": [
[
"நூல்களை அச்சிடவும் கொண்டுசெல்லவும் எவ்வளவு செலவானது?",
"₹8.94 கோடி பொது நல நிதியிலிருந்து எடுக்கப்பட்டதாக ஒரு சட்ட நோட்டீஸ் கூறுகிறது."
],
[
"11.27 லட்சம் நூல்கள் 203 கோயில் விற்பனை நிலையங்களைச் சென்றடைந்தனவா?",
"விநியோகத்துக்குத் தயாராக சென்னையில் இருப்பில் இருந்ததாகச் செய்தி."
],
[
"பொது நல நிதி சட்டப்படி பயன்படுத்தப்பட்டதா?",
"அந்த நிதியின் பயன்பாட்டைப் பிரிவு 97 வரையறுக்கிறது; குற்றச்சாட்டு மறுக்கப்படுகிறது."
]
],
"TN-2026-029": [
[
"95% வடிகால் பணி முடிந்த பின்னும் அக்டோபரில் நகரம் ஏன் வெள்ளத்தில் மூழ்கியது?",
"சில மணி நேரத்தில் 150 மி.மீ.க்கு மேல் மழை; வடசென்னை கடுமையாகப் பாதிக்கப்பட்டது."
],
[
"விமான நிலைய மழைநீர் வடிகால் எப்போது முடியும்?",
"நவம்பரில் 4.3 கி.மீ.-இல் 2.3 கி.மீ. மட்டுமே முடிந்திருந்தது."
],
[
"2015 வெள்ளம் குறித்த CAG தணிக்கைக் கண்டறிதல்களுக்கு நடவடிக்கை எடுக்கப்பட்டதா?",
"பலவீனமான வடிகால் பரப்பு, விடுபட்ட இணைப்புகள், தாமதமான தூர்வாருதலை CAG கண்டது."
]
],
"IN-2026-009": [
[
"ஒப்புதல் குறித்து தமிழ்நாட்டின் அதிகாரபூர்வ நிலைப்பாடு என்ன?",
"எந்த நிலைப்பாடும் அறிவிக்கப்படவில்லை; சிறப்புக் கூட்டத்தொடரும் முன்மொழியப்படவில்லை."
],
[
"மறுவரையறைக்குப் பின் தமிழ்நாட்டுக்கு எத்தனை இடங்கள்?",
"இடங்களை 50% உயர்த்த இந்தத் தொகுப்பு முன்மொழிகிறது."
]
],
"IN-2026-010": [
[
"CWMA உத்தரவிட்ட தினசரி நீர்வரத்தைக் கர்நாடகம் உறுதி செய்ததா?",
"நிலுவைப் பற்றாக்குறை இல்லை என CWMA கண்டது; தமிழ்நாடு மறுத்தது."
],
[
"உச்ச நீதிமன்றம் மனுக்களைத் தள்ளுபடி செய்த பின் தமிழ்நாடு என்ன செய்யும்?",
"கண்காணிப்பை நீதிமன்றம் CWMA-விடம் விட்டது."
]
],
"IN-2026-011": [
[
"நிபுணர் மதிப்பீட்டின் முதல் கட்டம் என்ன கண்டது?",
"பிரதான அணை, சுரங்க வழி, பேபி அணை, நிலநடுக்க அபாயம் ஆகியவற்றை அது ஆய்வு செய்தது."
],
[
"கேரளா தன் சுயாதீன நிபுணரை நியமித்ததா?",
"தொடர முடியாத ஒரு உறுப்பினருக்குப் பதிலாக நியமிக்குமாறு அணை பாதுகாப்பு ஆணையம் கேரளாவிடம் கேட்டது."
]
],
"TN-2026-030": [
[
"சவுக்கு சங்கர் இப்போது எத்தனை வழக்குகளை எதிர்கொள்கிறார், எந்த நிலையில்?",
"2025 காவல்துறைப் பட்டியலில் 38 வழக்குகள்; அதன் பிறகு பல மாறியுள்ளன."
],
[
"மிரட்டிப் பணம் பறித்த வழக்கு விசாரணை ஆறு மாதங்களில் முடியுமா?",
"அதை முடிக்குமாறு விசாரணை நீதிமன்றத்துக்கு உயர் நீதிமன்றம் உத்தரவிட்டது."
]
],
"TN-2026-031": [
[
"வெற்றிப் பயணத்துக்கு எவ்வளவு செலவு, அது எப்படிச் செலுத்தப்படுகிறது?",
"2026–27 மதிப்பீடான ₹3,999 கோடி அக்டோபர் விரிவாக்கத்துக்கு முன் நிர்ணயிக்கப்பட்டது."
],
[
"போக்குவரத்துக் கழகங்களுக்கு முழுமையாக ஈடுசெய்யப்படுகிறதா?",
"கூடுதல் செலவு மானியமாக ஈடுசெய்யப்படும் என 2021-இல் அரசு கூறியது."
]
],
"TN-2026-032": [
[
"கோவைக்கு மாற்றப்பட்ட 15 FIR-கள் என்ன ஆயின?",
"முதன்மை வழக்குடன் சேர்த்து விசாரிக்குமாறு உச்ச நீதிமன்றம் உத்தரவிட்டது."
],
[
"ஒரே நேர்காணலுக்காக ஏன் இத்தனை FIR-கள்?",
"ஒரே கருத்துகளுக்காகப் பல மாவட்டங்களில் வழக்குகள் பதிவாயின."
]
],
"TN-2026-033": [
[
"விசாரணை எப்போது தொடங்கி எப்போது முடியும்?",
"குற்றப்பத்திரிகையை ரத்து செய்ய மறுத்த உயர் நீதிமன்றம் ஆறு மாதக் கெடு விதித்தது."
]
],
"TN-2026-034": [
[
"ஓங்கோலிலிருந்து புழலுக்குக் கொண்டுசென்றபோது என்ன நடந்தது?",
"பாதுகாப்புக் காவலர்கள் மீது தாக்குதல் என்கிறது காவல்துறை; சங்கர் அதை மறுக்கிறார்."
],
[
"FIR-ஐ உயர் நீதிமன்றம் ரத்து செய்யுமா?",
"அது முடிவெடுக்கும் வரை இறுதி அறிக்கை தாக்கல் செய்யக் காவல்துறைக்குத் தடை."
]
],
"TN-2026-035": [
[
"தண்டனை சரியாக என்ன?",
"சிறைத்தண்டனை மொத்தம் மூன்று ஆண்டுகளா என்பதில் செய்திகள் வேறுபடுகின்றன."
],
[
"மேல்முறையீடு தாக்கல் செய்யப்பட்டதா?",
"இதுவரை மேல்முறையீட்டுப் பதிவு இல்லை."
]
],
"IN-2026-012": [
[
"போலி நீதிமன்ற உத்தரவுகளைச் சரிபார்க்காமல் துறை எப்படிச் செயல்பட்டது?",
"மின்னஞ்சலில் வந்த இரண்டு போலி உத்தரவுகளின் அடிப்படையில் 129 தளங்களை முடக்க உத்தரவிட்டது."
],
[
"உத்தரவுகளைப் போலியாக உருவாக்கியது யார், யாருக்கு லாபம்?",
"காவல்துறை விசாரணையைத் தொடங்கி அமைச்சக ஆவணங்களைக் கோரியுள்ளது."
],
[
"தவறாக முடக்கப்பட்ட தளங்கள் மீட்கப்பட்டனவா?",
"முடக்கம் உண்மையல்லாத உத்தரவுகளை அடிப்படையாகக் கொண்டது."
]
],
"IN-2026-013": [
[
"அரசியல் சாசன அமர்வு இந்த வழக்கை எப்போது முடிவு செய்யும்?",
"குறிப்பீட்டைத் திரும்பப் பெறக் கோரிய மனுக்களை அது நிராகரித்தது."
],
[
"இதற்கிடையில் 2023 சட்டப்படி தேர்தல் ஆணையர்கள் நியமிக்கப்பட்டார்களா?",
"தலைமை நீதிபதி இடம்பெற்ற குழுவுக்குப் பதிலாக இந்தச் சட்டம் வந்தது."
]
],
"TN-2026-036": [
[
"மரண தண்டனையை உயர் நீதிமன்றம் எப்போது உறுதி செய்யும் அல்லது மாற்றும்?",
"மரண தண்டனை உயர் நீதிமன்றத்தால் உறுதி செய்யப்பட வேண்டும்."
],
[
"பாதிக்கப்பட்ட குடும்பத்துக்கு இழப்பீடு கிடைத்ததா?",
"தண்டனைக்கு முன் சமூக நலத் துறை அறிக்கைகளைத் தாக்கல் செய்தது."
]
],
"TN-2026-037": [
[
"மாணவியின் தனிப்பட்ட விவரங்களுடன் FIR-ஐக் கசியவிட்டது யார்?",
"அந்தக் கசிவால் உயர் நீதிமன்றம் முழுவதும் பெண்கள் அடங்கிய SIT-ஐ அமைத்தது."
],
[
"வளாகங்கள் காலாண்டுப் பாதுகாப்புத் தணிக்கைகளை வெளியிடுகின்றனவா?",
"மூன்று மாதத்துக்கு ஒருமுறை காவல்துறையுடன் தணிக்கை செய்து அறிக்கையை வெளியிட நிறுவனங்களுக்கு அறிவுறுத்தப்பட்டது."
],
[
"அண்ணா பல்கலைக்கழகத்தின் பாதுகாப்பு நடவடிக்கைகள் பலன் தருகின்றனவா?",
"குழுக்கள், பாதுகாப்புத் தணிக்கை, காவல்–மாணவர் குழுக்கள் குறித்து தேசிய மகளிர் ஆணையத்திடம் அது தெரிவித்தது."
]
],
"TN-2026-038": [
[
"பாதிக்கப்பட்டோருக்கு உத்தரவிட்ட இழப்பீடு வழங்கப்பட்டதா?",
"எட்டுப் பெண்களுக்கு ₹85 லட்சம் இழப்பீடு வழங்க நீதிமன்றம் உத்தரவிட்டது."
],
[
"மேல்முறையீட்டை உயர் நீதிமன்றம் எப்போது விசாரிக்கும்?",
"தாமதம் மன்னிக்கப்பட்டு ஒரு தண்டனைக் கைதியின் மேல்முறையீடு ஏற்கப்பட்டது."
]
],
"TN-2026-040": [
[
"1974, 1976 ஒப்பந்தங்களுக்கு எதிரான வழக்கை உச்ச நீதிமன்றம் எப்போது முடிவு செய்யும்?",
"அக்டோபரில் மனுக்கள் விசாரிக்கப்பட்டன; தீர்ப்பு பற்றிய தகவல் இல்லை."
],
[
"நீதிமன்றத்தில் ஒன்றிய அரசின் நிலைப்பாடு என்ன?",
"தீவு இலங்கையுடையதாகவே இருக்கும் என்கிறது இலங்கை; அதைத் திரும்பப் பெறத் தமிழ்நாடு கோருகிறது."
]
],
"TN-2026-041": [
[
"இப்போது இலங்கைக் காவலில் எத்தனை தமிழ்நாட்டு மீனவர்களும் படகுகளும் உள்ளன?",
"கடைசி அதிகாரபூர்வ எண்ணிக்கை ஜூலை 31 நிலவரம்: 27 மீனவர்கள், 249 படகுகள்."
],
[
"பறிமுதலான படகுகளை மீட்க என்ன செய்யப்படுகிறது?",
"ஏறக்குறைய ஒவ்வொரு கைதின்போதும் படகுகள் பறிமுதல் செய்யப்படுகின்றன."
]
],
"TN-2026-043": [
[
"எந்தத் தேர்தல் வாக்குறுதிகளுக்கு அரசாணைகள் உள்ளன, எவற்றுக்கு இல்லை?",
"மே மாதம் மூன்று ஆணைகள் கையெழுத்தாயின; வெளி கண்காணிப்புத் தளம் மேலும் பட்டியலிடுகிறது, ஆனால் அதிகாரபூர்வ தணிக்கை இல்லை."
],
[
"ஒவ்வொரு வாக்குறுதிக்கும் எவ்வளவு செலவு, பணம் எங்கிருந்து?",
"இலவசப் பயண விரிவாக்கம் மட்டுமே 12,692 பேருந்துகளை உள்ளடக்குகிறது."
]
],
"TN-2026-044": [
[
"திட்டத்திலிருந்து எத்தனை பேர் நீக்கப்பட்டனர், ஏன்?",
"பெருமளவு நீக்கத்தை இயக்ககம் மறுக்கிறது, மாதாந்திரச் சரிபார்ப்புகளை உறுதி செய்கிறது."
],
[
"பயனாளர்கள் 1.15 கோடியிலிருந்து 1.3 கோடியாக ஏன் உயர்ந்தனர்?",
"இரண்டாம் கட்டத்தில் சுமார் 17 லட்சம் பேர் சேர்க்கப்பட்டனர்."
]
],
"TN-2026-045": [
[
"ஒரே அடிப்படையில் கடன் எவ்வளவு?",
"வெள்ளை அறிக்கை ₹10 லட்சம் கோடி என்கிறது; ஒரு பட்ஜெட் ஆய்வு ₹10.99 லட்சம் கோடி என்கிறது, வெவ்வேறு தேதி, அடிப்படையில்."
],
[
"₹55,775 கோடி வருவாய்ப் பற்றாக்குறை எப்படி ஈடுசெய்யப்படும்?",
"2026–27-க்கு இது கணிக்கப்பட்டுள்ளது."
]
],
"TN-2026-046": [
[
"மீதமுள்ள மாவட்டங்களில் தனிச் சிறப்பு நீதிமன்றங்கள் அமைக்கப்படுமா?",
"உயர் நீதிமன்றத்துடன் கலந்து இதைப் பரிசீலிக்குமாறு மதுரைக் கிளை அரசைக் கேட்டது."
],
[
"நிலுவையிலுள்ள 2,423 வழக்குகள் எவ்வளவு வேகமாக முடிக்கப்படுகின்றன?",
"இந்த எண்ணிக்கை 2026 ஜூன் 30 நிலவரம்."
]
],
"TN-2026-079": [
[
"பாதிக்கப்பட்டவரின் குடும்பத்துடனான பேச்சுவார்த்தை எந்த நிலையில் உள்ளது?",
"பேச்சுவார்த்தை நடக்கிறது; மன்னிப்போ தண்டனைக் குறைப்போ உறுதிப்படுத்தப்படவில்லை."
]
],
"TN-2026-080": [
[
"இணைப்பை அங்கீகரிக்கும்போது சபாநாயகர் கட்சித்தாவல் தடைச் சட்டத்தைப் பின்பற்றினாரா?",
"நோட்டீஸ் அனுப்பியும் சபாநாயகர் ஆஜராகவில்லை; அவரது பதில் தாக்கலானதா என்பது சர்ச்சையில் உள்ளது."
]
],
"TN-2026-081": [
[
"₹5,100 கோடி செலுத்துவது வங்கி மோசடிக் குற்றச்சாட்டுகளுக்கான எல்லாக் குற்றப் பொறுப்பையும் முடித்துவிடுமா?",
"இந்தச் சமரசம் CBI, ED, SEBI நடவடிக்கைகளை முடித்துவைத்தது."
],
[
"இழந்ததற்கு எதிராகக் கடன் வழங்கிய வங்கிகள் எவ்வளவு மீட்டன?",
"வைப்புத் தொகை வங்கிகளிடையே விகிதாசாரமாகப் பகிரப்படுகிறது."
]
],
"TN-2026-082": [
[
"காணாமல் போன பல்லாயிரக்கணக்கானோருக்கு என்ன ஆனது?",
"காணாமல் போனோர் அலுவலகம் 32 வழக்குகளுக்குத் தீர்வு கண்டதாகக் கூறுகிறது."
],
[
"இலங்கை சுயாதீனப் பொறுப்புக்கூறல் அமைப்பை உருவாக்குமா?",
"அத்தகைய அமைப்பு எதுவும் பதிவில் இல்லை."
]
],
"TN-2026-083": [
[
"காணாமல் போனவர்களாகப் பட்டியலிடப்பட்ட ஒன்பது இந்தியர்களுக்கு என்ன ஆனது?",
"ரஷ்யா அவர்களைக் காணாமல் போனவர்களாக வகைப்படுத்துகிறது; அவர்களின் நிலை உறுதிப்படுத்தப்படவில்லை."
],
[
"சேர்க்கப்பட்ட 325 பேரில் மீதமுள்ள 63 பேர் யார்?",
"விடுவிக்கப்பட்ட 140, பணியிலுள்ள 122 போக 63 பேருக்கு விளக்கம் இல்லை."
]
],
"TN-2026-084": [
[
"ஒப்பந்தம் இல்லாவிட்டால் இந்தியப் பொருட்களுக்கு என்ன வரி?",
"ஒப்பந்தம் இருந்தால் 17%, இல்லாவிட்டால் 25% வரை என அமெரிக்கா கூறுகிறது."
],
[
"பதிலுக்கு இந்தியா என்ன வழங்கியுள்ளது?",
"இந்தியாவின் சலுகைகள் பற்றிய விவரங்கள் பொதுவெளியில் இல்லை."
]
],
"TN-2026-085": [
[
"நடைமுறையில் இந்தியத் தொழிலாளர்களிடம் $100,000 கட்டணம் வசூலிக்கப்படுகிறதா?",
"செயல்படுத்துவதை நீதிமன்றங்கள் தடுத்துள்ளன; ஆனால் நுழைவுக் கட்டுப்பாடு 2027 வரை நீட்டிக்கப்பட்டது."
]
],
"TN-2026-086": [
[
"வளைகுடாவில் தமிழ்நாட்டுத் தொழிலாளர்களின் எத்தனை புகார்கள் தீர்க்கப்பட்டன?",
"வெளியுறவு அமைச்சகம் நாடுவாரியாகப் புகார் எண்ணிக்கை தருகிறது, மாநிலவாரியாக அல்ல."
],
[
"இந்த வழக்குகளில் முகவர்கள் மீது என்ன நடவடிக்கை?",
"கள்ளக்குறிச்சித் தொழிலாளியின் காணொளிக்குப் பின் காவல்துறை வழக்குப் பதிவு செய்தது; முகவர்கள் பணம் கேட்டதாக மற்றொருவர் கூறுகிறார்."
]
],
"TN-2026-087": [
[
"துயரத்தில் உள்ள மாணவர்களுக்குத் தூதரகங்கள் எவ்வளவு விரைவாகப் பதிலளிக்கின்றன?",
"வெளியுறவு அமைச்சகம் காரணவாரி இறப்புகளை வெளியிடுகிறது; பதிலளிப்பு நேரத்தை அல்ல."
]
],
"TN-2026-088": [
[
"நிஜ்ஜார் கொலை வழக்கு விசாரணை எப்போது தொடங்கும்?",
"விசாரணைக்கு முந்தைய மனுக்கள் 2028 தொடக்கம் வரை திட்டமிடப்பட்டுள்ளன."
]
],
"TN-2026-089": [
[
"சர்வதேச நீதிமன்றத் தீர்ப்பை மியான்மர் பின்பற்றுமா?",
"இழப்பீடு குறித்து இரண்டு ஆண்டுகளுக்குள் அறிக்கை தருமாறு ஐ.நா. மனித உரிமைகள் பேரவை கேட்டது."
],
[
"ரோஹிங்யா அகதிகள் பாதுகாப்பாகத் திரும்ப முடியுமா?",
"2017-இல் வடக்கு ரக்கைனில் இனப்படுகொலை நடந்ததாகத் தீர்ப்பு கண்டது."
]
],
"TN-2026-090": [
[
"நிலைப்படுத்தும் படையும் காசா நிர்வாகக் குழுவும் எப்போது நுழையும்?",
"செப்டம்பர் வரை இரண்டும் நுழையவில்லை; இஸ்ரேலின் ஒப்புதலுக்கு உட்பட்டு 30–60 நாட்களில் என அமைதி வாரியம் இப்போது கூறுகிறது."
],
[
"குளிர்கால தங்குமிட நிதியில் சுமார் 10% மட்டுமே ஏன் கிடைத்துள்ளது?",
"ஏறக்குறைய 2,95,000 குடும்பங்களுக்குக் குளிர்கால தங்குமிடம் தேவை."
]
],
"TN-2026-091": [
[
"அடுத்த சுற்றுப் பேச்சுவார்த்தை எப்போது?",
"2026 இறுதிக்குள் எதுவும் திட்டமிடப்படவில்லை."
],
[
"உக்ரைனுக்கு என்ன பாதுகாப்பு உத்தரவாதங்கள் வழங்கப்படுகின்றன?",
"அவை அவசியம் என ஐரோப்பிய அரசுகள் கூறுகின்றன; நிபந்தனைகள் பொதுவெளியில் இல்லை."
]
],
"TN-2026-092": [
[
"மாகாண சபைத் தேர்தல்கள் எப்போது நடக்கும்?",
"சட்டம் திருத்தப்பட்டு, தொகுதி வரையறை முடியும் வரை தேர்தல் நடத்த முடியாது என அரசு கூறுகிறது."
],
[
"இதற்கிடையில் பழைய முறையில் தேர்தல் நடத்தப்படுமா?",
"விகிதாசார முறையில் உடனடித் தேர்தலை இலங்கைத் தமிழரசுக் கட்சி கோரியது."
]
],
"TN-2026-093": [
[
"புதிய கடன் அபாயமின்றி இலங்கை சூறாவளி மறுசீரமைப்புக்கு எப்படிப் பணம் திரட்டும்?",
"2027 நிதி விரிவாக்கத்தை IMF ஆதரிக்கிறது, ஆனால் கடன் அபாயம் அதிகம் என எச்சரிக்கிறது."
]
],
"TN-2026-094": [
[
"₹1,675 கோடி TN-SHORE நிதியில் எவ்வளவு, எங்கே செலவிடப்பட்டது?",
"திட்டவாரி முழுமையான செலவு, விளைவுப் பதிவு கிடைக்கவில்லை."
],
[
"கூவம், எண்ணூர் தடுப்புச் சுவர்கள் கட்டப்பட்டனவா?",
"2022–2025 இடையே பட்டியலிட்ட பணிகளுக்கு ₹292.07 கோடி விடுவிக்கப்பட்டது."
]
],
"TN-2026-047": [
[
"இத்தகைய புகார்களுக்கான நிலையான இயக்க நடைமுறை எப்போது வெளியிடப்படும்?",
"அதை உருவாக்கத் தொடங்கியுள்ளதாக அரசு உயர் நீதிமன்றத்தில் கூறியது."
],
[
"சமூக ஊடக வழக்குகளில் மதுரைக் கிளையின் வழிகாட்டுதல்களைக் காவல்துறை பின்பற்றுகிறதா?",
"காவல்துறைக்கும் நீதித்துறை நடுவர்களுக்கும் அமர்வு செயல்பாட்டு வழிகாட்டுதல்களை வகுத்தது."
]
],
"TN-2026-048": [
[
"பேச்சுகளுக்காகக் கைது செய்யக் காவல்துறை எந்த அளவுகோலைப் பயன்படுத்துகிறது?",
"முதலமைச்சர் குறித்த கருத்துகளுக்காக ஒரு முன்னாள் அமைச்சர், ஒரு சட்டமன்ற உறுப்பினர் உள்ளிட்ட எதிர்க்கட்சித் தலைவர்கள் கைது செய்யப்பட்டனர்."
]
],
"TN-2026-049": [
[
"உயர் நீதிமன்றத் தீர்ப்புக்கு உச்ச நீதிமன்றம் தடை விதிக்குமா?",
"அரசு மேல்முறையீடு செய்து தடை கோரியுள்ளது."
],
[
"மாநிலங்களுக்கிடையிலான போக்குவரத்து தமிழ்நாட்டுக்குத் தீங்கு என்பதற்கு அரசிடம் என்ன ஆதாரம் இருந்தது?",
"அரசு தன் அதிகாரத்தை மீறியதாக உயர் நீதிமன்றம் கூறியது."
]
],
"TN-2026-050": [
[
"மக்களின் எதிர்ப்பையும் மீறி குவாரிக்கு இசைவு ஆணை எப்படி வழங்கப்பட்டது?",
"மக்களின் மனுவில் உயர் நீதிமன்றம் இடைக்கால உத்தரவு பிறப்பித்தது."
],
[
"போராடிய கிராமத்தினர் மீது காவல்துறை ஏன் குற்ற வழக்குப் பதிவு செய்தது?",
"அதை நடைமுறைத் துஷ்பிரயோகம் எனக் கூறி உயர் நீதிமன்றம் ரத்து செய்தது."
]
],
"TN-2026-051": [
[
"34 இடங்களில் நடந்த சோதனைகள் என்ன காட்டின?",
"825 ஆவணங்கள், 11 சாதனங்கள், மூன்று வங்கிப் பெட்டகச் சாவிகளை DVAC பறிமுதல் செய்தது."
],
[
"மற்ற 24 குவாரிகள் என்ன ஆயின?",
"₹1,427.34 கோடி மதிப்பீடு 28 இடங்களில் நான்கை மட்டுமே உள்ளடக்குகிறது."
],
[
"திறந்த ஒப்பந்தப்புள்ளிக்குப் பதிலாக வரையறுக்கப்பட்ட ஒப்பந்தப்புள்ளி ஏன்?",
"வரையறுக்கப்பட்ட ஒப்பந்தப்புள்ளிகளையும் அனுமதிக்கு மேல் அள்ளியதையும் FIR குறிப்பிடுகிறது."
]
],
"TN-2026-052": [
[
"உறுதிமொழி விதியைக் கோயில்கள் எப்படிச் செயல்படுத்தும்?",
"உறுதிமொழியில் கையெழுத்திடாத இந்து அல்லாதோரைக் கொடிமரத்தைத் தாண்ட அனுமதிக்கக் கூடாது என உயர் நீதிமன்றம் கூறியது."
]
],
"TN-2026-053": [
[
"வாக்களிக்கப்பட்ட அறநிலையத் துறைச் சுற்றறிக்கை வெளியிடப்பட்டதா?",
"அறநிலையத் துறைச் செயலர் ஒன்றை வெளியிட உள்ளதாக அரசு நீதிமன்றத்தில் கூறியது."
]
],
"TN-2026-054": [
[
"அடையாளம் காணப்பட்ட 1,535 வீடுகளில் எத்தனை இடமாற்றம் செய்யப்பட்டன?",
"2025 ஜனவரி வரை 20 குடும்பங்களுக்கு மட்டுமே தற்காலிக வீடுகள் கிடைத்தன."
],
[
"சரிவு குறித்துப் புவியியலாளர்கள் என்ன கண்டனர்?",
"2025 பருவமழைக்கு முன் புவியியலாளர் குழு அப்பகுதியை ஆய்வு செய்து வந்தது."
]
],
"TN-2026-055": [
[
"வரி அதிர்ச்சியின்போது திருப்பூரில் எத்தனை வேலைகள் இழக்கப்பட்டன?",
"வாங்குவோர் ஆர்டர்களைத் தாமதித்து, அளவைக் குறைத்து, விலைக்குறைப்பு கேட்டதாக ஏற்றுமதியாளர்கள் கூறினர்."
],
[
"பிரிவு 301-இன் கீழ் பின்னலாடைக்கு என்ன வரி விதிக்கப்படும்?",
"25% வரி விவாதத்தில் உள்ளது."
]
],
"TN-2026-056": [
[
"GIM 2024 ஒப்பந்தங்களில் எத்தனை உண்மையில் உற்பத்தியைத் தொடங்கின, எத்தனை வேலைகளுடன்?",
"'செயல்படுத்தப்பட்டவை அல்லது முன்னேறிய நிலை' என அரசு கணக்கிடுகிறது; இது வெவ்வேறு நிலைகளைக் கலக்கிறது."
],
[
"17 உறுப்பினர் கண்காணிப்புக் குழு என்ன கண்டது?",
"ஒவ்வொரு ஒப்பந்தத்தையும் மறுஆய்வு செய்ய அது அமைக்கப்பட்டது."
]
],
"TN-2026-057": [
[
"முன்னாள் கூடுதல் கண்காணிப்பாளர் என். சுகுமார் ஏன் சாட்சியாக ஆஜராகவில்லை?",
"அழைப்பாணையைப் புறக்கணித்ததால் விசாரணை நீதிமன்றம் அவருக்குப் பிடியாணை பிறப்பித்தது."
],
[
"அஜித் குமாரை விசாரணைக்கு அழைத்துச் செல்லச் சிறப்புக் குழுவுக்கு உத்தரவிட்டது யார்?",
"திருட்டு விசாரணைக்கு அழைத்துச் செல்லப்பட்ட பின் அவர் இறந்தார்."
]
],
"TN-2026-058": [
[
"ஆணவக் கொலைகளுக்கு எதிராக அரசு சட்டம் கொண்டுவருமா?",
"அதன் தேவையை ஆய்வு செய்ய ஓய்வுபெற்ற உயர் நீதிமன்ற நீதிபதி நியமிக்கப்பட்டார்."
],
[
"குற்றம் சாட்டப்பட்டவரின் பெற்றோருக்கு எதிரான ஆதாரம் ஏன் தோல்வியடைந்தது?",
"அழைப்புப் பதிவுகளும் கோபுரத் தரவும் உறுதிப்படுத்தப்படவில்லை என உயர் நீதிமன்றம் கண்டது; உச்ச நீதிமன்றம் அதை உறுதி செய்தது."
]
],
"TN-2026-059": [
[
"பணி நிரந்தரக் கோரிக்கை எப்போது முடிவு செய்யப்படும்?",
"போராட்டம் முடிந்தபோதும் நிரந்தர வேலை தீர்க்கப்படவில்லை."
],
[
"செப்டம்பர் வாக்குறுதிகள் நிறைவேற்றப்பட்டனவா?",
"அக்டோபர் முதல் உணவுப்படி; செப்டம்பர் 30-க்குள் 200 வார்டுகளிலும் கழிப்பறை, ஓய்வறை; வழக்குகள் திரும்பப் பெறல்."
]
],
"TN-2026-060": [
[
"அலகுகள் 3, 4 ஜூன் 2027-க்குள் இயக்கத்துக்கு வருமா?",
"2026 ஜூனில் முன்னேற்றம் 82.65%."
],
[
"பாதுகாப்பு மறுஆய்வுகளில் ஒழுங்குமுறை வாரியம் என்ன கண்டது?",
"ஒவ்வொரு கட்டத்துக்கும் AERB அனுமதி தருகிறது; சமீபத்தியது அலகுகள் 5, 6-இல் பெரிய உபகரணங்களுக்கு."
]
],
"TN-2026-061": [
[
"நியூட்ரினோ ஆய்வகத் திட்டம் இன்னும் தொடர்கிறதா?",
"2011 அனுமதி நிறுத்திவைக்கப்பட்டுள்ளது; 2026-இல் அனுமதி நடவடிக்கை எதுவும் பதிவில் இல்லை."
],
[
"தேசிய வன உயிரின வாரியம் அனுமதி அளித்ததா?",
"அந்த அனுமதி அவசியம் எனத் தேசிய பசுமைத் தீர்ப்பாயம் கூறியது."
]
],
"TN-2026-062": [
[
"இந்தியாவில் பிறந்த அகதிகளுக்குக் குடியுரிமை குறித்து ஒன்றியம் என்ன செய்யும்?",
"தகுதியானோருக்குக் குடியுரிமை வழங்குமாறு மாநிலம் பிரதமரைக் கேட்டது."
],
[
"இலங்கையின் புதிய ஏற்பாடுகளின் கீழ் எத்தனை அகதிகள் திரும்பியுள்ளனர்?",
"தன்னார்வத் திரும்புதலை எளிதாக்கும் நடவடிக்கைகளுக்கு இலங்கை ஒப்புதல் அளித்தது."
]
],
"TN-2026-063": [
[
"ஆணையத்தின் அறிக்கை மீது நான்கு ஆண்டுகளாக ஏன் முடிவு எடுக்கப்படவில்லை?",
"இறுதி முடிவு எடுக்கப்படவில்லை என 2026 RTI பதில் கூறியது."
],
[
"நடவடிக்கைக் குறிப்புடன் அறிக்கை சட்டமன்றத்தில் வைக்கப்பட்டதா?",
"உரிய நடவடிக்கைக்குப் பின் அதைச் செய்வதாக 2022-இல் அமைச்சரவை கூறியது."
]
],
"TN-2026-064": [
[
"விரைவுச் சாலைத் திட்டம் முறைப்படி கைவிடப்பட்டதா?",
"இருக்கும் சாலைகளை மேம்படுத்துவதையே ஒன்றியம் விரும்புவதாகச் செய்தி; முறையான முடிவு இல்லை."
],
[
"அதற்காக அடையாளம் காணப்பட்ட நிலம் என்ன ஆகும்?",
"வழக்குகளால் நிலம் கையகப்படுத்தல் நின்றது."
]
],
"TN-2026-065": [
[
"தண்டிக்கப்பட்டவரைத் தவிர வேறு யாராவது பங்கேற்றார்களா அல்லது மூடிமறைத்தார்களா?",
"மற்றவர்களின் தொடர்பு குறித்து உயர் நீதிமன்றம் அறிக்கை கோரியது; CBI அறிக்கை மூடிய உறையில் உள்ளது."
],
[
"தகனத்தைச் சுற்றி என்ன நடந்தது?",
"அந்த விசாரணை உள்ளூர் காவல்துறையிடமிருந்து CBI-க்கு மாற்றப்பட்டது."
]
],
"TN-2026-066": [
[
"குற்றச்சாட்டுகள் எப்போது பதிவாகி விசாரணை தொடங்கும்?",
"ஆகஸ்ட் விசாரணைக்கு ஏற்பு உத்தரவுக்குப் பின் எந்த உத்தரவும் பதிவில் இல்லை."
],
[
"தலைமறைவான குற்றம் சாட்டப்பட்டவர் கண்டுபிடிக்கப்பட்டாரா?",
"கூடுதல் குற்றப்பத்திரிகை ஒருவரைத் தலைமறைவானவர் எனக் குறிப்பிடுகிறது."
]
],
"TN-2026-067": [
[
"எந்த நன்கொடையாவது பதிலுக்குப் பலன் பெற்றதா என விசாரிக்கப்பட்டதா?",
"புகார்களைச் சாதாரண குற்றவியல் சட்டப்படி அணுகுமாறு உச்ச நீதிமன்றம் கூறியது."
],
[
"மறுஆய்வு மனு என்ன ஆனது?",
"இறுதி உத்தரவு எதுவும் பதிவில் இல்லை."
]
],
"TN-2026-068": [
[
"தமிழ்நாட்டில் எத்தனை வாக்காளர்கள் நீக்கப்பட்டனர், எந்தக் காரணங்களுக்காக?",
"நீக்கும் முன் காரணம் பதிவு செய்யப்பட வேண்டும் என ஒன்றிய அரசு கூறுகிறது."
],
[
"'தர்க்க முரண்பாடு' வாக்காளர்களை நீக்க சட்டப்பூர்வ காரணமா?",
"இது இறுதியாக முடிவு செய்யப்படவில்லை என உச்ச நீதிமன்றம் கூறியது."
]
],
"TN-2026-070": [
[
"மூன்று நீதிபதிகள் அமர்வு இந்த வழக்கை எப்போது விசாரிக்கும்?",
"வழக்கு நிலுவையில் இருக்கும்போதே சட்டம் நடைமுறையில் உள்ளது."
],
[
"ஏற்கெனவே உள்ள அடையாள அட்டைகள் எல்லா இடங்களிலும் ஏற்கப்படுகின்றனவா?",
"அவை பாதிக்கப்படாது என ஒன்றிய அரசு நீதிமன்றத்தில் உறுதியளித்தது."
]
],
"TN-2026-071": [
[
"இரண்டு தண்டனைக் கைதிகளுக்குப் பிணை வழங்கும் முன் பில்கிஸ் பானோ ஏன் கேட்கப்படவில்லை?",
"தனக்கு நோட்டீஸ் வரவில்லை என்கிறார்; நீதிமன்றம் இப்போது அவரை ஒரு தரப்பாக்கியுள்ளது."
]
],
"TN-2026-072": [
[
"விசாரணை ஆணையம் சுட்டிய சதி வாய்ப்பை SIT ஆய்வு செய்ததா?",
"சதியை நிராகரிக்க முடியாது என நீதி விசாரணை கூறியது."
],
[
"காவல்துறை, நிர்வாகக் குறைபாடுகள் மீது என்ன நடவடிக்கை?",
"உள்ளூர் காவல்துறை, நிர்வாகத்தின் குறைபாடுகளை விசாரணை கண்டது."
],
[
"676 சாட்சிகள் பட்டியலில் இருக்கும்போது விசாரணை எவ்வளவு காலம் எடுக்கும்?",
"2026 நவம்பர் வரை 46 பேர் விசாரிக்கப்பட்டனர்."
]
],
"TN-2026-073": [
[
"அதானி குழுமத்தின் வெளிப்படுத்தல்கள் குறித்த விசாரணையை SEBI முடித்ததா?",
"சில நோட்டீஸ்கள் சமரசம் அல்லது தள்ளுபடி; மற்றவை நிலுவையில்."
],
[
"மீதமுள்ள அமெரிக்கக் குற்றச்சாட்டுகள் என்ன ஆகும்?",
"ஆஜராகாத குற்றம் சாட்டப்பட்டவர்கள் மீதான இரண்டு குற்றச்சாட்டுகள் தள்ளுபடி செய்யப்படவில்லை."
]
],
"TN-2026-074": [
[
"லடாக் பாதுகாப்பு குறித்த பேச்சுவார்த்தை எப்போது மீண்டும் தொடங்கும்?",
"அக்டோபர் 22 கூட்டம் ரத்து செய்யப்பட்டது; புதிய தேதி இல்லை."
]
],
"TN-2026-076": [
[
"ஒரே நேரத் தேர்தல் குறித்து கூட்டு நாடாளுமன்றக் குழு எப்போது அறிக்கை தரும்?",
"அதன் பதவிக்காலம் நீட்டிக்கப்பட்டது; குளிர்காலக் கூட்டத்தொடருக்கு முன் அறிக்கை சாத்தியமில்லை என்கிறார் தலைவர்."
]
],
"TN-2026-077": [
[
"குற்ற வழக்கு விசாரணை எப்போது தொடங்கும்?",
"2025-இல் விடுவிப்பு மனு நிராகரிக்கப்பட்டது; குற்றச்சாட்டுப் பதிவு இன்னும் எதிர்க்கப்படுகிறது."
],
[
"குடும்பங்களுக்கு அதிக இழப்பீடு கிடைக்குமா?",
"ஒவ்வொரு இறப்புக்கும் ₹2 கோடி வரை கோரும் மனுவில் உச்ச நீதிமன்றம் நோட்டீஸ் அனுப்பியது."
]
],
"TN-2026-078": [
[
"மூன்று ரயில்வே ஊழியர்கள் மீதான CBI வழக்கு விசாரணை இப்போது எங்கே உள்ளது?",
"2024 ஜூன் கடைசி பொதுத் தகவலின்படி நிலுவையில் உள்ளது."
],
[
"சிக்னல் ஊழியர்களுக்கு மேல் யாராவது பொறுப்பேற்க வைக்கப்பட்டார்களா?",
"சிக்னல் சுற்றுப் பணியில் குறைபாடுகளே காரணம் என ரயில்வே பாதுகாப்பு ஆணையம் கூறியது."
]
],
"TN-2026-097": [
["இரண்டு குற்றப்பத்திரிகைகளும் யாரை, எதற்காகக் குறிப்பிடுகின்றன?","சுமார் ₹98.25 கோடி மதிப்பிலான ஒப்பந்தங்கள் குறித்து டிசம்பர் 7 அன்று அவை தாக்கலாயின."],
["2018-ல் முதலில் எழுப்பப்பட்ட புகார் ஏன் 2021 வரை FIR ஆக மாறவில்லை?","2018 புகார், முதற்கட்ட விசாரணை, மேல்நடவடிக்கையை கைவிட்ட முடிவு ஆகியவற்றுக்குப் பிறகே 2021-ல் FIR பதிவு செய்யப்பட்டதாக செய்திகள் கூறுகின்றன. அப்போது பதிவு செய்யப்பட்ட காரணங்கள் மற்றும் கோப்புகள் இன்னும் பொதுவில் இல்லை."],
["இரு IAS அதிகாரிகளுக்கான வழக்குத் தொடரும் அனுமதியைப் பெறுவதில் முழுமையான தேதி வாரியான நடைமுறை என்ன?","தமிழ் ஆவணங்களின் பெருமளவு மற்றும் ஆங்கில மொழிபெயர்ப்பு கோரிக்கை காரணமாக தாமதம் ஏற்பட்டதாக DVAC மற்றும் அரசு தெரிவித்தன. மாநில அரசு, DoPT, CVC, பிரதமர் அலுவலகம் ஆகியவற்றுக்கிடையே கோப்புகள் சென்ற தேதிகளும் பதில்கள் வந்த தேதிகளும் சரிபார்க்கப்பட வேண்டும்."],
["அனுமதி கிடைத்த பிறகு இறுதி அறிக்கையை தாக்கல் செய்ய உயர் நீதிமன்றம் கூறியிருந்த நிலையில், அவமதிப்பு மனு வரும்வரை இணக்கம் ஏன் ஏற்படவில்லை?","2025-ல் NGO அவமதிப்பு மனு தாக்கல் செய்தது; தாமதத்திற்கான விளக்கத்தை உயர் நீதிமன்றம் பலமுறை கேட்டது. நீதிமன்ற உத்தரவு, அனுமதி கிடைத்த நாள், குற்றப்பத்திரிகை தாக்கல் நாள் ஆகியவற்றை ஒப்பிட வேண்டும்."],
["இரு IAS அதிகாரிகளும் எந்த ஆவணங்களைப் பார்க்கக் கோரினர்? அவர்கள் கூறிய காரணங்கள் என்ன? அரசின் பதில் என்ன?","அனுமதி கோரிக்கையுடன் தொடர்புடைய ஆவணங்களையும் இறுதி உத்தரவுகளையும் வழங்கக் கோரி இரு அதிகாரிகளும் உயர் நீதிமன்றத்தை அணுகியுள்ளனர். அவர்களின் மனுக்கள் மற்றும் அரசின் பதில்களைப் படித்த பிறகே இந்த விவகாரத்தை மதிப்பிட வேண்டும்."],
["சிறப்பு நீதிமன்றம் குற்றப்பத்திரிகைகளை எப்போது எடுத்துக்கொள்ளும்? அடுத்த நடைமுறை என்ன?","விரைவில் விசாரணைக்கு வரும் என அரசு வழக்கறிஞர் கூறினார். குற்றத்தை ஏற்றுக்கொள்ளும் உத்தரவு, வழக்கு மாற்ற உத்தரவு மற்றும் அடுத்த விசாரணை தேதியை நீதிமன்றப் பதிவுகள் உறுதிப்படுத்த வேண்டும்."]
],
"TN-2026-098": [
[
"மாசுபடுத்தும் தோல் தொழிற்சாலைகள் மீது மாசுக் கட்டுப்பாட்டு வாரியம் ஏன் நடவடிக்கை எடுக்கவில்லை?",
"வாரியத்தின் அமலாக்கத்தை உச்ச நீதிமன்றம் விமர்சித்தது."
],
[
"மூடலுக்குப் பின் தோல் தொழிலாளர்களின் நிலை என்ன?",
"198 அலகுகளை உடனடியாக மூட உத்தரவிடப்பட்டது."
]
],
"TN-2026-099": [
[
"சந்தேகத்துக்குரிய 180 விற்பனைப் பத்திரங்களைப் பதிவு செய்தது யார்?",
"160 புகார்களையும் 119 FIR-களையும் வாரியம் குறிப்பிட்டது."
],
[
"காணாமல் போன 51 கோப்புகள் எங்கே?",
"வாரியத்தின் சொந்தப் பிரமாணப் பத்திரமே 51 கோப்புகள் காணவில்லை என்கிறது."
]
],
"TN-2026-100": [
[
"ஈரநிலத்தின் எல்லை எப்போது களத்தில் வரையறுக்கப்படும்?",
"முதலில் எல்லை வரையறை வேண்டும் என உயர் நீதிமன்றம் கூறியது."
],
[
"அந்த மண்டலத்துக்குள் உள்ள வீடுகளுக்கு என்ன நிவாரணம்?",
"பழுதுபார்ப்பும் கடனும் தடைபட்டுள்ளதாக 13 கிராம மக்கள் கூறுகின்றனர்."
]
],
"TN-2026-101": [
[
"சிபிசிஐடி விசாரணை ஏன் குறைபாடுடையதாக இருந்தது?",
"குறைபாடுகளை விளக்குமாறு சிபிசிஐடி தலைவரை உயர் நீதிமன்றம் கேட்டது."
],
[
"எந்த வழக்கறிஞர்கள் சம்பந்தப்பட்டனர்?",
"அவர்களை அடையாளம் கண்டு பதிவைச் சரிபார்க்குமாறு நீதிமன்றம் சிபிசிஐடியைக் கேட்டது."
]
],
"TN-2026-075": [
[
"சாதித் தரவு எப்போது வெளியிடப்படும், சாதிகள் எப்படி வகைப்படுத்தப்படும்?",
"மக்கள்தொகைக் கணக்கெடுப்புப் படிவம் பட்டியல் சாதி, பழங்குடி அல்லது சாதியைக் கேட்கிறது."
]
],
"TN-2026-102": [
[
"சிலை எங்கே மாற்றப்பட்டது, புதிய இடம் ஒப்புக்கொள்ளப்பட்டதா?",
"உத்தரவுப்படி சிலை அகற்றப்பட்டதாக அரசு உச்ச நீதிமன்றத்தில் கூறியது."
]
]
};
const INV_WHO_TA = {
"Zoo Director, Arignar Anna Zoological Park": "இயக்குநர், அறிஞர் அண்ணா உயிரியல் பூங்கா",
"Zoo Director; State inquiry committee": "பூங்கா இயக்குநர்; மாநில விசாரணைக் குழு",
"Chief Wildlife Warden Rakesh Kumar Dogra": "தலைமை வன உயிரினக் காப்பாளர் ராகேஷ் குமார் டோக்ரா",
"Central Zoo Authority, Member Secretary V Clement Ben": "மத்திய உயிரியல் பூங்கா ஆணையம், உறுப்பினர் செயலர் வி. கிளெமென்ட் பென்",
"Chief Wildlife Warden (signed the order); Zoo Director (requested it)": "தலைமை வன உயிரினக் காப்பாளர் (உத்தரவில் கையெழுத்திட்டவர்); பூங்கா இயக்குநர் (கோரியவர்)",
"Chief Secretary M. Sai Kumar": "தலைமைச் செயலர் எம். சாய் குமார்",
"1value (our own analysis)": "1value (எங்கள் சொந்த ஆய்வு)",
"Forest Minister; Central Zoo Authority": "வனத்துறை அமைச்சர்; மத்திய உயிரியல் பூங்கா ஆணையம்",
"Tamil Nadu Forest Department": "தமிழ்நாடு வனத்துறை",
"School Education Department; Directorate of Public Libraries": "பள்ளிக் கல்வித் துறை; பொது நூலக இயக்ககம்",
"Principal Secretary, School Education Department": "முதன்மைச் செயலர், பள்ளிக் கல்வித் துறை",
"Directorate of Vigilance and Anti-Corruption": "லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம் (DVAC)",
"DVAC Director": "DVAC இயக்குநர்",
"Central Bureau of Investigation": "மத்திய புலனாய்வுப் பிரிவு (CBI)",
"Karur district police; rally organisers": "கரூர் மாவட்டக் காவல்துறை; பேரணி ஏற்பாட்டாளர்கள்",
"Supreme Court (pending)": "உச்ச நீதிமன்றம் (நிலுவையில்)",
"Special Investigation Team": "சிறப்புப் புலனாய்வுக் குழு",
"Chief Secretary M. Sai Kumar; HR&CE Department": "தலைமைச் செயலர் எம். சாய் குமார்; இந்து சமய அறநிலையத் துறை",
"Government of Tamil Nadu": "தமிழ்நாடு அரசு",
"Chief Minister's Office": "முதலமைச்சர் அலுவலகம்",
"Tamil Nadu Police; Special Public Prosecutor": "தமிழ்நாடு காவல்துறை; சிறப்பு அரசு வழக்கறிஞர்",
"Supreme Court; trial court": "உச்ச நீதிமன்றம்; விசாரணை நீதிமன்றம்",
"Madras High Court, Madurai Bench": "சென்னை உயர் நீதிமன்றம், மதுரைக் கிளை",
"High Court Registry": "உயர் நீதிமன்றப் பதிவகம்",
"National Forensic Science Laboratory; CB-CID": "தேசிய தடய அறிவியல் ஆய்வகம்; சிபிசிஐடி",
"Home Department, Government of Tamil Nadu": "உள்துறை, தமிழ்நாடு அரசு",
"CB-CID": "சிபிசிஐடி",
"Superintendent of Police, Tiruchirappalli": "காவல் கண்காணிப்பாளர், திருச்சிராப்பள்ளி",
"Manachanallur police": "மண்ணச்சநல்லூர் காவல்துறை",
"Madras High Court (pending)": "சென்னை உயர் நீதிமன்றம் (நிலுவையில்)",
"Field Director, Mudumalai Tiger Reserve": "கள இயக்குநர், முதுமலை புலிகள் காப்பகம்",
"Mudumalai Tiger Reserve": "முதுமலை புலிகள் காப்பகம்",
"Central Crime Branch, Chennai": "மத்தியக் குற்றப்பிரிவு, சென்னை",
"School Education Department": "பள்ளிக் கல்வித் துறை",
"Villupuram police; prosecution": "விழுப்புரம் காவல்துறை; அரசுத் தரப்பு",
"Public Prosecutor, Government of Tamil Nadu": "அரசு வழக்கறிஞர், தமிழ்நாடு அரசு",
"Enforcement Directorate": "அமலாக்கத் துறை (ED)",
"Madras High Court (trial pending)": "சென்னை உயர் நீதிமன்றம் (விசாரணை நிலுவையில்)",
"Madras High Court": "சென்னை உயர் நீதிமன்றம்",
"Public Prosecutor, Pudukkottai": "அரசு வழக்கறிஞர், புதுக்கோட்டை",
"Government of Tamil Nadu; Madras High Court": "தமிழ்நாடு அரசு; சென்னை உயர் நீதிமன்றம்",
"CB-CID; Kallakurichi court": "சிபிசிஐடி; கள்ளக்குறிச்சி நீதிமன்றம்",
"Union and State governments; NIA court": "ஒன்றிய, மாநில அரசுகள்; என்ஐஏ நீதிமன்றம்",
"Union Home Ministry; Government of Tamil Nadu": "ஒன்றிய உள்துறை அமைச்சகம்; தமிழ்நாடு அரசு",
"Coromandel International; TNPCB": "கோரமண்டல் இன்டர்நேஷனல்; தமிழ்நாடு மாசுக் கட்டுப்பாட்டு வாரியம்",
"Government of Tamil Nadu (inquiry sought)": "தமிழ்நாடு அரசு (விசாரணை கோரப்பட்டுள்ளது)",
"Union and State governments": "ஒன்றிய, மாநில அரசுகள்",
"TNPCB; National Green Tribunal": "மாசுக் கட்டுப்பாட்டு வாரியம்; தேசிய பசுமைத் தீர்ப்பாயம்",
"Chennai Petroleum Corporation": "சென்னை பெட்ரோலியக் கார்ப்பரேஷன்",
"National Green Tribunal (pending)": "தேசிய பசுமைத் தீர்ப்பாயம் (நிலுவையில்)",
"Industries Department; Madras High Court": "தொழில் துறை; சென்னை உயர் நீதிமன்றம்",
"Airports Authority of India": "இந்திய விமான நிலைய ஆணையம்",
"Chennai Metro Rail Limited": "சென்னை மெட்ரோ ரயில் நிறுவனம்",
"CMRL; Union Housing Ministry": "CMRL; ஒன்றிய வீட்டுவசதி அமைச்சகம்",
"Archaeological Survey of India": "இந்தியத் தொல்லியல் ஆய்வகம் (ASI)",
"ASI Director General": "ASI தலைமை இயக்குநர்",
"ASI review committee": "ASI மறுஆய்வுக் குழு",
"Union Education Ministry task force": "ஒன்றியக் கல்வி அமைச்சகப் பணிக்குழு",
"Union Education Ministry": "ஒன்றியக் கல்வி அமைச்சகம்",
"Governor's Office (Lok Bhavan)": "ஆளுநர் அலுவலகம் (லோக் பவன்)",
"President's Secretariat; Union Home Ministry": "குடியரசுத் தலைவர் செயலகம்; ஒன்றிய உள்துறை அமைச்சகம்",
"School Education Department, Tamil Nadu": "பள்ளிக் கல்வித் துறை, தமிழ்நாடு",
"Union Jal Shakti Ministry; Central Water Commission": "ஒன்றிய ஜல் சக்தி அமைச்சகம்; மத்திய நீர் ஆணையம்",
"Union Jal Shakti Minister": "ஒன்றிய ஜல் சக்தி அமைச்சர்",
"National Testing Agency": "தேசியத் தேர்வு முகமை (NTA)",
"Union Education Ministry; NTA": "ஒன்றியக் கல்வி அமைச்சகம்; NTA",
"Special court (CBI)": "சிறப்பு நீதிமன்றம் (CBI)",
"Aircraft Accident Investigation Bureau": "விமான விபத்து விசாரணைப் பணியகம் (AAIB)",
"AAIB; DGCA": "AAIB; DGCA",
"Air India": "ஏர் இந்தியா",
"Union Home Ministry; J&K Police": "ஒன்றிய உள்துறை அமைச்சகம்; ஜம்மு காஷ்மீர் காவல்துறை",
"Ministry of External Affairs; NIA": "வெளியுறவு அமைச்சகம்; என்ஐஏ",
"Government of Manipur": "மணிப்பூர் அரசு",
"Manipur Police": "மணிப்பூர் காவல்துறை",
"Union Minority Affairs Ministry": "ஒன்றிய சிறுபான்மையினர் நல அமைச்சகம்",
"Supreme Court": "உச்ச நீதிமன்றம்",
"Karnataka Home Department": "கர்நாடக உள்துறை",
"Karnataka High Court (pending)": "கர்நாடக உயர் நீதிமன்றம் (நிலுவையில்)",
"Government of Uttar Pradesh": "உத்தரப் பிரதேச அரசு",
"Prayagraj district administration": "பிரயாக்ராஜ் மாவட்ட நிர்வாகம்",
"Government of Kerala": "கேரள அரசு",
"Kerala Revenue Department": "கேரள வருவாய்த் துறை",
"Somadeva, excavation lead; Jaffna Magistrate's Court": "சோமதேவா, அகழாய்வுத் தலைவர்; யாழ்ப்பாணம் நீதவான் நீதிமன்றம்",
"Jaffna Magistrate's Court; Judicial Medical Officers": "யாழ்ப்பாணம் நீதவான் நீதிமன்றம்; சட்ட மருத்துவ அதிகாரிகள்",
"Forensic anthropology team; Jaffna court": "தடய மானுடவியல் குழு; யாழ்ப்பாணம் நீதிமன்றம்",
"Ministry of External Affairs": "வெளியுறவு அமைச்சகம்",
"National Investigation Agency; CBI": "தேசியப் புலனாய்வு முகமை; CBI",
"HR&CE Department": "இந்து சமய அறநிலையத் துறை",
"HR&CE Commissioner": "அறநிலையத் துறை ஆணையர்",
"Greater Chennai Corporation": "பெருநகர சென்னை மாநகராட்சி",
"Greater Chennai Corporation; Airports Authority": "பெருநகர சென்னை மாநகராட்சி; விமான நிலைய ஆணையம்",
"Union Law Ministry; Delimitation Commission": "ஒன்றியச் சட்ட அமைச்சகம்; தொகுதி மறுவரையறை ஆணையம்",
"Cauvery Water Management Authority": "காவிரி நீர் மேலாண்மை ஆணையம்",
"Water Resources Department, Tamil Nadu": "நீர்வளத் துறை, தமிழ்நாடு",
"National Dam Safety Authority": "தேசிய அணை பாதுகாப்பு ஆணையம்",
"Tamil Nadu Police": "தமிழ்நாடு காவல்துறை",
"Trial court, Chennai": "விசாரணை நீதிமன்றம், சென்னை",
"Transport Department, Tamil Nadu": "போக்குவரத்துத் துறை, தமிழ்நாடு",
"Finance Department, Tamil Nadu": "நிதித் துறை, தமிழ்நாடு",
"Coimbatore Cyber Crime Police": "கோவை சைபர் குற்றக் காவல் நிலையம்",
"Egmore Additional Chief Metropolitan Magistrate court": "எழும்பூர் கூடுதல் தலைமைப் பெருநகர நீதித்துறை நடுவர் நீதிமன்றம்",
"Savukku Shankar's counsel; sessions court": "சவுக்கு சங்கர் தரப்பு வழக்கறிஞர்; அமர்வு நீதிமன்றம்",
"Department of Telecommunications": "தொலைத்தொடர்புத் துறை",
"Police; IT Ministry": "காவல்துறை; தகவல் தொழில்நுட்ப அமைச்சகம்",
"Supreme Court Constitution Bench": "உச்ச நீதிமன்ற அரசியல் சாசன அமர்வு",
"Union Law Ministry": "ஒன்றியச் சட்ட அமைச்சகம்",
"District Legal Services Authority, Coimbatore": "மாவட்ட சட்டப் பணிகள் ஆணைக்குழு, கோவை",
"Greater Chennai Police": "பெருநகர சென்னை காவல்துறை",
"Higher Education Department, Tamil Nadu": "உயர்கல்வித் துறை, தமிழ்நாடு",
"Anna University": "அண்ணா பல்கலைக்கழகம்",
"District Legal Services Authority; CBI": "மாவட்ட சட்டப் பணிகள் ஆணைக்குழு; CBI",
"Ministry of External Affairs; Fisheries Department, Tamil Nadu": "வெளியுறவு அமைச்சகம்; மீன்வளத் துறை, தமிழ்நாடு",
"Social Security Scheme Directorate": "சமூகப் பாதுகாப்புத் திட்ட இயக்ககம்",
"Finance Minister N. Marie Wilson": "நிதி அமைச்சர் என். மேரி வில்சன்",
"Home Department, Tamil Nadu; Madras High Court": "உள்துறை, தமிழ்நாடு; சென்னை உயர் நீதிமன்றம்",
"Madras High Court Registrar General": "சென்னை உயர் நீதிமன்றப் பதிவாளர் ஜெனரல்",
"Lok Sabha Speaker's Office": "மக்களவைத் தலைவர் அலுவலகம்",
"Supreme Court; Union Finance Ministry": "உச்ச நீதிமன்றம்; ஒன்றிய நிதி அமைச்சகம்",
"Lender banks; Supreme Court Registry": "கடன் வழங்கிய வங்கிகள்; உச்ச நீதிமன்றப் பதிவகம்",
"Government of Sri Lanka; Office of Missing Persons": "இலங்கை அரசு; காணாமல் போனோர் அலுவலகம்",
"Government of Sri Lanka": "இலங்கை அரசு",
"Ministry of Commerce and Industry": "வர்த்தக, தொழில் அமைச்சகம்",
"US agencies; Ministry of External Affairs": "அமெரிக்க அரசு முகமைகள்; வெளியுறவு அமைச்சகம்",
"Ministry of External Affairs; Non-Resident Tamils Welfare Department": "வெளியுறவு அமைச்சகம்; அயலகத் தமிழர் நலத் துறை",
"Kallakurichi police; Protector of Emigrants": "கள்ளக்குறிச்சி காவல்துறை; குடிபெயர்வோர் பாதுகாவலர்",
"British Columbia Prosecution Service": "பிரிட்டிஷ் கொலம்பியா அரசுத் தரப்பு வழக்குச் சேவை",
"Government of Myanmar; UN Security Council": "மியான்மர் அரசு; ஐ.நா. பாதுகாப்புச் சபை",
"UNHCR; Government of Myanmar": "ஐ.நா. அகதிகள் ஆணையம் (UNHCR); மியான்மர் அரசு",
"Board of Peace; Government of Israel": "அமைதி வாரியம்; இஸ்ரேல் அரசு",
"OCHA; donor governments": "ஐ.நா. மனிதாபிமான ஒருங்கிணைப்பு அலுவலகம் (OCHA); நன்கொடை அரசுகள்",
"US envoys; governments of Russia and Ukraine": "அமெரிக்கத் தூதர்கள்; ரஷ்ய, உக்ரைன் அரசுகள்",
"US and European governments": "அமெரிக்க, ஐரோப்பிய அரசுகள்",
"Government of Sri Lanka; parliamentary select committee": "இலங்கை அரசு; நாடாளுமன்றத் தெரிவுக் குழு",
"Parliament of Sri Lanka": "இலங்கை நாடாளுமன்றம்",
"Government of Sri Lanka; IMF": "இலங்கை அரசு; சர்வதேச நாணய நிதியம் (IMF)",
"Tamil Nadu Coastal Restoration Mission": "தமிழ்நாடு கடலோர மீட்பு இயக்கம்",
"Director General of Police": "காவல்துறைத் தலைமை இயக்குநர் (DGP)",
"Natural Resources Department, Tamil Nadu": "இயற்கை வளத் துறை, தமிழ்நாடு",
"Tamil Nadu Pollution Control Board; District Collector": "தமிழ்நாடு மாசுக் கட்டுப்பாட்டு வாரியம்; மாவட்ட ஆட்சியர்",
"Superintendent of Police, Sivagangai": "காவல் கண்காணிப்பாளர், சிவகங்கை",
"HR&CE Secretary": "அறநிலையத் துறைச் செயலர்",
"Tiruvannamalai District Collector": "திருவண்ணாமலை மாவட்ட ஆட்சியர்",
"Tiruvannamalai district administration": "திருவண்ணாமலை மாவட்ட நிர்வாகம்",
"Ministry of Textiles; Tiruppur Exporters' Association": "ஜவுளி அமைச்சகம்; திருப்பூர் ஏற்றுமதியாளர் சங்கம்",
"Industries Department, Tamil Nadu": "தொழில் துறை, தமிழ்நாடு",
"Industries Minister (committee chair)": "தொழில் துறை அமைச்சர் (குழுத் தலைவர்)",
"CBI; trial court, Madurai": "CBI; விசாரணை நீதிமன்றம், மதுரை",
"CBI": "CBI",
"Home Department, Tamil Nadu": "உள்துறை, தமிழ்நாடு",
"Greater Chennai Corporation; Municipal Administration Department": "பெருநகர சென்னை மாநகராட்சி; நகராட்சி நிர்வாகத் துறை",
"Nuclear Power Corporation of India": "இந்திய அணுமின் கழகம் (NPCIL)",
"Atomic Energy Regulatory Board": "அணுசக்தி ஒழுங்குமுறை வாரியம் (AERB)",
"Department of Atomic Energy": "அணுசக்தித் துறை",
"Union Environment Ministry": "ஒன்றியச் சுற்றுச்சூழல் அமைச்சகம்",
"Union Home Ministry": "ஒன்றிய உள்துறை அமைச்சகம்",
"Governments of India and Sri Lanka": "இந்திய, இலங்கை அரசுகள்",
"Public Department, Government of Tamil Nadu": "பொதுத் துறை, தமிழ்நாடு அரசு",
"Union Road Transport and Highways Ministry; NHAI": "ஒன்றிய சாலைப் போக்குவரத்து, நெடுஞ்சாலை அமைச்சகம்; NHAI",
"NHAI; Government of Tamil Nadu": "NHAI; தமிழ்நாடு அரசு",
"NIA special court, Delhi": "என்ஐஏ சிறப்பு நீதிமன்றம், டெல்லி",
"National Investigation Agency": "தேசியப் புலனாய்வு முகமை (NIA)",
"CBI; State police; Enforcement Directorate": "CBI; மாநிலக் காவல்துறை; அமலாக்கத் துறை",
"Chief Electoral Officer, Tamil Nadu": "தலைமைத் தேர்தல் அதிகாரி, தமிழ்நாடு",
"Union Social Justice Ministry": "ஒன்றிய சமூக நீதி அமைச்சகம்",
"Uttar Pradesh Police SIT": "உத்தரப் பிரதேச காவல்துறை சிறப்புப் புலனாய்வுக் குழு",
"Trial court, Hathras": "விசாரணை நீதிமன்றம், ஹாத்ரஸ்",
"Securities and Exchange Board of India": "இந்தியப் பங்குச் சந்தை ஒழுங்குமுறை வாரியம் (SEBI)",
"US Department of Justice": "அமெரிக்க நீதித் துறை",
"Joint Parliamentary Committee": "கூட்டு நாடாளுமன்றக் குழு",
"Morbi Sessions Court; Gujarat High Court": "மோர்பி அமர்வு நீதிமன்றம்; குஜராத் உயர் நீதிமன்றம்",
"CBI; trial court, Bhubaneswar": "CBI; விசாரணை நீதிமன்றம், புவனேஸ்வர்",
"Ministry of Railways": "ரயில்வே அமைச்சகம்",
"Special Court for PC Act cases, Chennai": "ஊழல் தடுப்புச் சட்ட வழக்குகளுக்கான சிறப்பு நீதிமன்றம், சென்னை",
"Tamil Nadu Pollution Control Board": "தமிழ்நாடு மாசுக் கட்டுப்பாட்டு வாரியம்",
"Labour Department, Tamil Nadu": "தொழிலாளர் துறை, தமிழ்நாடு",
"CB-CID; Registration Department": "சிபிசிஐடி; பதிவுத் துறை",
"Tamil Nadu Housing Board": "தமிழ்நாடு வீட்டுவசதி வாரியம்",
"Tamil Nadu Wetlands Authority": "தமிழ்நாடு ஈரநில ஆணையம்",
"CB-CID Director General": "சிபிசிஐடி தலைமை இயக்குநர்",
"Registrar General and Census Commissioner": "பதிவாளர் ஜெனரல் மற்றும் மக்கள்தொகைக் கணக்கெடுப்பு ஆணையர்",
"Thanjavur district administration; HR&CE Department": "தஞ்சாவூர் மாவட்ட நிர்வாகம்; இந்து சமய அறநிலையத் துறை"
};
const INV_FROM_TA = {
"Inquiry report; 5 Dec incident report (RTI)": "விசாரணை அறிக்கை; டிசம்பர் 5 சம்பவ அறிக்கை (RTI)",
"Maintenance logs, Sept–Dec (RTI)": "பராமரிப்புப் பதிவேடுகள், செப்.–டிச. (RTI)",
"Night-duty roster and keeper log (RTI)": "இரவுப் பணி அட்டவணை, பராமரிப்பாளர் பதிவேடு (RTI)",
"Inquiry report; the footage": "விசாரணை அறிக்கை; கண்காணிப்புக் காட்சிகள்",
"Wall specifications, past inspections (RTI)": "சுவர் விவரக்குறிப்புகள், முந்தைய ஆய்வுகள் (RTI)",
"CZA approval records and security audit": "CZA ஒப்புதல் ஆவணங்கள், பாதுகாப்புத் தணிக்கை",
"Court record; file notings (RTI)": "நீதிமன்றப் பதிவு; கோப்புக் குறிப்புகள் (RTI)",
"Deployment orders": "பணியமர்த்தல் உத்தரவுகள்",
"Coverage count, before vs during": "செய்திப் பதிவுகளின் எண்ணிக்கை, முன்பும் அப்போதும்",
"Published reports": "வெளியிடப்பட்ட அறிக்கைகள்",
"Government orders": "அரசாணைகள்",
"Purchase files and approval orders (RTI)": "கொள்முதல் கோப்புகள், ஒப்புதல் உத்தரவுகள் (RTI)",
"Compliance affidavit before the Madurai Bench": "மதுரைக் கிளையில் இணக்கப் பிரமாணப் பத்திரம்",
"DVAC chargesheet": "DVAC குற்றப்பத்திரிகை",
"Chargesheet; monitoring officer's report": "குற்றப்பத்திரிகை; கண்காணிப்பு அலுவலரின் அறிக்கை",
"Tiruchirappalli court record": "திருச்சிராப்பள்ளி நீதிமன்றப் பதிவு",
"Permission file; CBI chargesheet": "அனுமதிக் கோப்பு; CBI குற்றப்பத்திரிகை",
"Final Supreme Court order": "உச்ச நீதிமன்ற இறுதி உத்தரவு",
"FIR; sealed-cover report": "முதல் தகவல் அறிக்கை; மூடிய உறை அறிக்கை",
"Chargesheets": "குற்றப்பத்திரிகைகள்",
"Evidence placed before the High Court": "உயர் நீதிமன்றத்தில் சமர்ப்பிக்கப்பட்ட சான்றுகள்",
"Supreme Court contempt hearing": "உச்ச நீதிமன்ற அவமதிப்பு விசாரணை",
"Government decision or court filing": "அரசு முடிவு அல்லது நீதிமன்ற மனு",
"Official statement": "அதிகாரபூர்வ அறிக்கை",
"Revised chargesheet": "திருத்தப்பட்ட குற்றப்பத்திரிகை",
"Court orders": "நீதிமன்ற உத்தரவுகள்",
"Judgment": "தீர்ப்பு",
"Court order": "நீதிமன்ற உத்தரவு",
"NFSL report": "தேசிய தடய அறிவியல் ஆய்வக அறிக்கை",
"Appointment order": "நியமன உத்தரவு",
"Supplementary chargesheet": "கூடுதல் குற்றப்பத்திரிகை",
"Preliminary-enquiry records": "முதல்நிலை விசாரணை ஆவணங்கள்",
"Complaint register": "புகார்ப் பதிவேடு",
"Compliance report": "இணக்க அறிக்கை",
"Tender award record": "ஒப்பந்த வழங்கல் பதிவு",
"Chargesheet": "குற்றப்பத்திரிகை",
"Approval files (RTI)": "ஒப்புதல் கோப்புகள் (RTI)",
"Seizure report; chargesheet": "பறிமுதல் அறிக்கை; குற்றப்பத்திரிகை",
"FIR and chargesheet": "முதல் தகவல் அறிக்கை, குற்றப்பத்திரிகை",
"Trial record": "விசாரணைப் பதிவு",
"Delay-condonation petition": "தாமத மன்னிப்பு மனு",
"ED statement or court order": "ED அறிக்கை அல்லது நீதிமன்ற உத்தரவு",
"Cause list and orders": "வழக்குப் பட்டியல், உத்தரவுகள்",
"ED complaint, if the stay is lifted": "தடை நீக்கப்பட்டால் ED புகார்",
"Trial record; affidavit and land records": "விசாரணைப் பதிவு; பிரமாணப் பத்திரம், நில ஆவணங்கள்",
"Supreme Court order": "உச்ச நீதிமன்ற உத்தரவு",
"Judgment date": "தீர்ப்புத் தேதி",
"Action-taken report": "நடவடிக்கை அறிக்கை",
"Chargesheet; trial record": "குற்றப்பத்திரிகை; விசாரணைப் பதிவு",
"Transfer order and petition": "மாற்ற உத்தரவு, மனு",
"Government decision": "அரசு முடிவு",
"Status report": "நிலை அறிக்கை",
"Government orders; affidavit": "அரசாணைகள்; பிரமாணப் பத்திரம்",
"Court ruling": "நீதிமன்றத் தீர்ப்பு",
"Affidavit or policy decision": "பிரமாணப் பத்திரம் அல்லது கொள்கை முடிவு",
"Court order on disclosure": "வெளிப்படுத்தல் குறித்த நீதிமன்ற உத்தரவு",
"Forensic report": "தடய அறிக்கை",
"Reports to the High Court": "உயர் நீதிமன்றத்துக்கான அறிக்கைகள்",
"Clearance certificates (RTI)": "அனுமதிச் சான்றிதழ்கள் (RTI)",
"Inquiry findings": "விசாரணைக் கண்டறிதல்கள்",
"Counter-affidavits": "எதிர்ப் பிரமாணப் பத்திரங்கள்",
"Tribunal's finding": "தீர்ப்பாயத்தின் முடிவு",
"Tribunal record": "தீர்ப்பாயப் பதிவு",
"Final order": "இறுதி உத்தரவு",
"Government order; court ruling": "அரசாணை; நீதிமன்றத் தீர்ப்பு",
"Decision file (RTI)": "முடிவுக் கோப்பு (RTI)",
"Site study report": "இட ஆய்வு அறிக்கை",
"CMRL schedule": "CMRL கால அட்டவணை",
"Safety approval and opening date": "பாதுகாப்பு ஒப்புதல், தொடக்கத் தேதி",
"Expenditure statement": "செலவு அறிக்கை",
"Published report": "வெளியிடப்பட்ட அறிக்கை",
"Review committee's findings": "மறுஆய்வுக் குழுவின் கண்டறிதல்கள்",
"Committee report (RTI)": "குழு அறிக்கை (RTI)",
"Task force report": "பணிக்குழு அறிக்கை",
"Formal reply to the State": "மாநிலத்துக்கு முறையான பதில்",
"Reasons recorded for reservation": "நிறுத்திவைப்புக்குப் பதிவான காரணங்கள்",
"Decisions on reserved bills": "நிறுத்திவைக்கப்பட்ட மசோதாக்கள் மீதான முடிவுகள்",
"Release statement per year": "ஆண்டுவாரி விடுவிப்பு அறிக்கை",
"Supreme Court pleadings": "உச்ச நீதிமன்ற வாதுரைகள்",
"Appraisal status (RTI)": "மதிப்பீட்டு நிலை (RTI)",
"Written reply": "எழுத்துப்பூர்வ பதில்",
"Security audit; chargesheet": "பாதுகாப்புத் தணிக்கை; குற்றப்பத்திரிகை",
"Departmental action record": "துறைசார் நடவடிக்கைப் பதிவு",
"Final report": "இறுதி அறிக்கை",
"Settlement terms": "இழப்பீட்டு ஒப்பந்த நிபந்தனைகள்",
"Security review findings": "பாதுகாப்பு மறுஆய்வுக் கண்டறிதல்கள்",
"Extradition steps": "நாடு கடத்தல் நடவடிக்கைகள்",
"Resettlement roadmap": "மறுகுடியமர்வுத் திட்ட வரைபடம்",
"Investigation findings": "புலனாய்வுக் கண்டறிதல்கள்",
"UMEED portal data": "UMEED இணையதளத் தரவு",
"Hearing record": "விசாரணைப் பதிவு",
"Order dropping the inquiry (RTI)": "விசாரணையைக் கைவிட்ட உத்தரவு (RTI)",
"Death list filed in the High Court": "உயர் நீதிமன்றத்தில் தாக்கலான இறப்புப் பட்டியல்",
"Commission report": "ஆணைய அறிக்கை",
"Payment records": "பணம் வழங்கிய பதிவுகள்",
"Handover records": "ஒப்படைப்புப் பதிவுகள்",
"Payment status": "பணம் வழங்கல் நிலை",
"Report and court record": "அறிக்கை, நீதிமன்றப் பதிவு",
"Court schedule": "நீதிமன்ற அட்டவணை",
"Country-wise figures": "நாடுவாரி எண்ணிக்கை",
"Arrests and chargesheets": "கைதுகள், குற்றப்பத்திரிகைகள்",
"Expenditure records (RTI)": "செலவுப் பதிவுகள் (RTI)",
"Dispatch and sales records": "அனுப்புதல், விற்பனைப் பதிவுகள்",
"Fund sanction orders": "நிதி ஒப்புதல் உத்தரவுகள்",
"Post-monsoon review": "பருவமழைக்குப் பிந்தைய மறுஆய்வு",
"Work completion report": "பணி நிறைவு அறிக்கை",
"Action-taken note to the Assembly": "சட்டமன்றத்துக்கான நடவடிக்கைக் குறிப்பு",
"Cabinet decision or Assembly resolution": "அமைச்சரவை முடிவு அல்லது சட்டமன்றத் தீர்மானம்",
"Seat allocation table": "இட ஒதுக்கீட்டு அட்டவணை",
"Monthly flow records at Biligundlu": "பிலிகுண்டுலுவில் மாதாந்திர நீர்வரத்துப் பதிவுகள்",
"Government statement": "அரசு அறிக்கை",
"Evaluation report": "மதிப்பீட்டு அறிக்கை",
"Nomination letter": "நியமனக் கடிதம்",
"Updated status report to the High Court": "உயர் நீதிமன்றத்துக்குப் புதுப்பிக்கப்பட்ட நிலை அறிக்கை",
"Budget and subsidy figures": "பட்ஜெட், மானிய விவரங்கள்",
"Reimbursement records": "ஈடுசெய்தல் பதிவுகள்",
"Final reports": "இறுதி அறிக்கைகள்",
"FIR records": "முதல் தகவல் அறிக்கைப் பதிவுகள்",
"Escort records; CCTV": "பாதுகாப்புப் பணிப் பதிவுகள்; கண்காணிப்புக் காட்சிகள்",
"Certified copy of the judgment": "தீர்ப்பின் சான்றிட்ட நகல்",
"Appeal record": "மேல்முறையீட்டுப் பதிவு",
"Internal review findings": "உள் மறுஆய்வுக் கண்டறிதல்கள்",
"Revised directions": "திருத்திய உத்தரவுகள்",
"Appointment notifications": "நியமன அறிவிப்புகள்",
"Confirmation judgment": "உறுதிப்படுத்தல் தீர்ப்பு",
"Compensation order": "இழப்பீட்டு உத்தரவு",
"Inquiry findings on the leak": "கசிவு குறித்த விசாரணைக் கண்டறிதல்கள்",
"Published audit reports": "வெளியிடப்பட்ட தணிக்கை அறிக்கைகள்",
"Audit and complaint data": "தணிக்கை, புகார்த் தரவு",
"Affidavit before the Supreme Court": "உச்ச நீதிமன்றத்தில் பிரமாணப் பத்திரம்",
"Current custody list": "தற்போதைய காவல் பட்டியல்",
"Diplomatic correspondence; release records": "தூதரகக் கடிதப் போக்குவரத்து; விடுவிப்புப் பதிவுகள்",
"Official implementation status": "அதிகாரபூர்வ செயலாக்க நிலை",
"Budget allocations": "பட்ஜெட் ஒதுக்கீடுகள்",
"Removal data with reasons": "காரணங்களுடன் நீக்கத் தரவு",
"Phase-wise beneficiary data": "கட்டவாரி பயனாளர் தரவு",
"Audited accounts (CAG)": "தணிக்கை செய்யப்பட்ட கணக்குகள் (CAG)",
"Medium-term fiscal plan": "நடுத்தரக் கால நிதித் திட்டம்",
"Government order": "அரசாணை",
"Disposal figures": "தீர்வு எண்ணிக்கை",
"Official update": "அதிகாரபூர்வ புதுப்பிப்பு",
"Reply before the Supreme Court": "உச்ச நீதிமன்றத்தில் பதில்",
"Court orders; policy on settlements": "நீதிமன்ற உத்தரவுகள்; சமரசக் கொள்கை",
"Distribution statement": "பங்கீட்டு அறிக்கை",
"Case-by-case records": "வழக்குவாரிப் பதிவுகள்",
"Legislation or official announcement": "சட்டம் அல்லது அதிகாரபூர்வ அறிவிப்பு",
"Russian authorities' response": "ரஷ்ய அதிகாரிகளின் பதில்",
"Full breakdown": "முழு விவரப் பகுப்பு",
"Signed agreement or US notice": "கையெழுத்தான ஒப்பந்தம் அல்லது அமெரிக்க அறிவிப்பு",
"Agreement text": "ஒப்பந்த உரை",
"Agency guidance; consular advisories": "முகமை வழிகாட்டுதல்; தூதரக அறிவுறுத்தல்கள்",
"State-wise complaint data": "மாநிலவாரிப் புகார்த் தரவு",
"FIR and licence action": "முதல் தகவல் அறிக்கை, உரிம நடவடிக்கை",
"Response-time data": "பதிலளிப்பு நேரத் தரவு",
"Trial date": "விசாரணைத் தேதி",
"Myanmar's compliance report": "மியான்மரின் இணக்க அறிக்கை",
"Return and safety assessments": "திரும்புதல், பாதுகாப்பு மதிப்பீடுகள்",
"Deployment record": "படை நிறுத்தப் பதிவு",
"Funding tracker": "நிதி கண்காணிப்பு",
"Official announcement": "அதிகாரபூர்வ அறிவிப்பு",
"Draft terms": "வரைவு நிபந்தனைகள்",
"Amended law and election date": "திருத்திய சட்டம், தேர்தல் தேதி",
"Select committee report": "தெரிவுக் குழு அறிக்கை",
"2027 budget": "2027 பட்ஜெட்",
"Expenditure and works list": "செலவு, பணிகள் பட்டியல்",
"Completion certificates": "நிறைவுச் சான்றிதழ்கள்",
"Published SOP": "வெளியிடப்பட்ட நிலையான இயக்க நடைமுறை",
"Circular to police stations": "காவல் நிலையங்களுக்கான சுற்றறிக்கை",
"Arrest guidelines; case records": "கைது வழிகாட்டுதல்கள்; வழக்குப் பதிவுகள்",
"Basis for the July rule (RTI)": "ஜூலை விதியின் அடிப்படை (RTI)",
"Consent order file (RTI)": "இசைவு உத்தரவுக் கோப்பு (RTI)",
"FIR basis": "முதல் தகவல் அறிக்கையின் அடிப்படை",
"Further FIRs or chargesheet": "கூடுதல் முதல் தகவல் அறிக்கைகள் அல்லது குற்றப்பத்திரிகை",
"Tender files (RTI)": "ஒப்பந்தப்புள்ளிக் கோப்புகள் (RTI)",
"Circular to temples": "கோயில்களுக்கான சுற்றறிக்கை",
"Circular": "சுற்றறிக்கை",
"Relocation records": "இடமாற்றப் பதிவுகள்",
"Geological report": "புவியியல் அறிக்கை",
"Employment data": "வேலைவாய்ப்புத் தரவு",
"Final US notice": "இறுதி அமெரிக்க அறிவிப்பு",
"MoU-wise status report": "ஒப்பந்தவாரி நிலை அறிக்கை",
"Committee minutes (RTI)": "குழுக் கூட்டக் குறிப்புகள் (RTI)",
"Warrant execution report": "பிடியாணை நிறைவேற்ற அறிக்கை",
"Study report; draft bill": "ஆய்வறிக்கை; வரைவு மசோதா",
"Investigation review": "புலனாய்வு மறுஆய்வு",
"Compliance status": "இணக்க நிலை",
"Commissioning status": "இயக்கத் தொடக்க நிலை",
"Safety review reports": "பாதுகாப்பு மறுஆய்வு அறிக்கைகள்",
"Clearance status": "அனுமதி நிலை",
"NBWL minutes": "தேசிய வன உயிரின வாரியக் கூட்டக் குறிப்புகள்",
"Reply to the State": "மாநிலத்துக்குப் பதில்",
"Return figures": "திரும்பியோர் எண்ணிக்கை",
"Assembly record": "சட்டமன்றப் பதிவு",
"Official decision": "அதிகாரபூர்வ முடிவு",
"Land status records": "நில நிலைப் பதிவுகள்",
"CBI report; court findings": "CBI அறிக்கை; நீதிமன்றக் கண்டறிதல்கள்",
"Court record": "நீதிமன்றப் பதிவு",
"Arrest record": "கைதுப் பதிவு",
"FIRs or closure reports": "முதல் தகவல் அறிக்கைகள் அல்லது முடித்துவைப்பு அறிக்கைகள்",
"Deletion data by reason": "காரணவாரி நீக்கத் தரவு",
"Hearing date": "விசாரணைத் தேதி",
"Instructions to States": "மாநிலங்களுக்கான அறிவுறுத்தல்கள்",
"SIT report": "சிறப்புப் புலனாய்வுக் குழு அறிக்கை",
"SEBI orders": "SEBI உத்தரவுகள்",
"Meeting notice": "கூட்ட அறிவிப்பு",
"JPC report": "கூட்டு நாடாளுமன்றக் குழு அறிக்கை",
"Inspection and action records": "ஆய்வு, நடவடிக்கைப் பதிவுகள்",
"Relief plan": "நிவாரணத் திட்டம்",
"File-tracking record": "கோப்புக் கண்காணிப்புப் பதிவு",
"Demarcation report": "எல்லை வரையறை அறிக்கை",
"Guidelines for existing homes": "தற்போதைய வீடுகளுக்கான வழிகாட்டுதல்கள்",
"Explanation to the court": "நீதிமன்றத்துக்கு விளக்கம்",
"Report to the court": "நீதிமன்றத்துக்கு அறிக்கை",
"Tabulation plan and release schedule": "அட்டவணைப்படுத்தல் திட்டம், வெளியீட்டு அட்டவணை",
"Relocation order": "இடமாற்ற உத்தரவு"
};
const INV_GROUP_TA = {"escape":"அது எப்படி வெளியேறியது?","wall":"வெளிச்சுவர் ஏன் தோல்வியடைந்தது?","decisions":"முடிவுகளும் நேரமும்","account":"பொறுப்புக்கூறல்"};
Object.entries(INVESTIGATIONS).forEach(([uid, inv]) => {
  const ta = INVESTIGATIONS_TA[uid] || [];
  inv.questions.forEach((q, i) => { const t = ta[i] || [];
    q.q = {en: q.q, ta: t[0] || q.q}; q.why = {en: q.why, ta: t[1] || q.why};
    q.who = {en: q.who, ta: INV_WHO_TA[q.who] || q.who}; q.from = {en: q.from, ta: INV_FROM_TA[q.from] || q.from}; });
  if (inv.groups) inv.groups = inv.groups.map(([g, title]) => [g, {en: title, ta: INV_GROUP_TA[g] || title}]);
});
STORIES.forEach(s => { if (INVESTIGATIONS[s.uid]) s.investigation = INVESTIGATIONS[s.uid]; });

/* Old "still unanswered" questions that an investigation question above now asks in the same words or more.
   Indexes point into each story's s.questions (after Tamil is applied), and are removed so a question is asked once. */
const QUESTION_DUPLICATES = {
  "TN-2026-001": [4], "TN-2026-002": [1, 3], "TN-2026-005": [0], "TN-2026-006": [0], "TN-2026-007": [1],
  "TN-2026-010": [2], "TN-2026-012": [0], "TN-2026-013": [0, 1], "TN-2026-016": [2], "TN-2026-018": [0],
  "TN-2026-020": [1], "TN-2026-021": [0], "TN-2026-022": [0, 1], "TN-2026-023": [0], "TN-2026-024": [2],
  "TN-2026-026": [2], "TN-2026-036": [1], "TN-2026-040": [0], "TN-2026-041": [0], "TN-2026-049": [1],
  "TN-2026-054": [1], "TN-2026-057": [0], "TN-2026-063": [0], "TN-2026-066": [1], "TN-2026-090": [1],
  "TN-2026-094": [0], "IN-2026-004": [0], "IN-2026-007": [0, 1], "WD-2026-002": [0]
};
STORIES.forEach(s => { const drop = QUESTION_DUPLICATES[s.uid];
  if (drop && s.questions && s.investigation) s.questions = s.questions.filter((q, i) => !drop.includes(i)); });


/* 15 December 2026 audit: questions added only where the new court record creates a distinct follow-up. */
function auditQuestion(q, why, who, from, src) {
  return {status:"open",q:{en:q[0],ta:q[1]},why:{en:why[0],ta:why[1]},who:{en:who[0],ta:who[1]},from:{en:from[0],ta:from[1]},src:src||[]};
}
if (INVESTIGATIONS["TN-2026-003"]) {
  const v=INVESTIGATIONS["TN-2026-003"];
  v.reviewed="2026-12-15";
  v.questions.push(
    auditQuestion(
      ["Did the SIT file the fifth status report on 14 December, and what did it disclose about each of the seven police officers?","டிசம்பர் 14 அன்று சிறப்புப் புலனாய்வுக் குழு ஐந்தாவது நிலை அறிக்கையைத் தாக்கல் செய்ததா; ஏழு காவல் அதிகாரிகள் ஒவ்வொருவரைப் பற்றியும் அதில் என்ன தெரிவிக்கப்பட்டது?"],
      ["The High Court received the SIT's fifth status report; the public report says action would be taken against seven officers but does not disclose the officer-by-officer findings.","உயர் நீதிமன்றம் சிறப்புப் புலனாய்வுக் குழுவின் ஐந்தாவது நிலை அறிக்கையைப் பெற்றது; ஏழு அதிகாரிகள் மீது நடவடிக்கை எடுக்கப்படும் எனச் செய்தி கூறினாலும் ஒவ்வொருவரைப் பற்றிய விவரங்கள் வெளியிடப்படவில்லை."],
      ["SIT Chief Investigating Officer; Greater Chennai Police; Home Department","சிறப்புப் புலனாய்வுக் குழுவின் தலைமை விசாரணை அதிகாரி; சென்னை பெருநகர காவல்துறை; உள்துறை"],
      ["Fifth SIT status report, sealed annexures, FIR AVS Crime No. 20/2026 and departmental orders","ஐந்தாவது SIT நிலை அறிக்கை, மூடிய இணைப்புகள், AVS குற்ற எண் 20/2026 முதல் தகவல் அறிக்கை, துறைசார் உத்தரவுகள்"],
      [["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]]
    ),
    auditQuestion(
      ["Why did the Regional Passport Office not act on the two non-bailable warrants, and when was the Blue Corner Notice received?","இரண்டு பிடியாணைகள் இருந்தும் பிராந்திய கடவுச்சீட்டு அலுவலகம் ஏன் நடவடிக்கை எடுக்கவில்லை; ப்ளூ கார்னர் நோட்டீஸ் எப்போது கிடைத்தது?"],
      ["The High Court asked the RPO to explain the lack of action concerning accused K. Prakash Kannaiah's passport despite two NBWs and a Blue Corner Notice.","குற்றம் சாட்டப்பட்ட கே. பிரகாஷ் கண்ணையாவின் கடவுச்சீட்டை முடக்க இரண்டு பிடியாணைகள் மற்றும் ப்ளூ கார்னர் நோட்டீஸ் இருந்தும் நடவடிக்கை எடுக்காதது குறித்து உயர் நீதிமன்றம் RPO-விடம் விளக்கம் கேட்டது."],
      ["Regional Passport Officer; Bureau of Immigration; CBI","பிராந்திய கடவுச்சீட்டு அலுவலர்; குடிவரவு பணியகம்; சிபிஐ"],
      ["Passport impounding file, warrant service records, Blue Corner Notice receipt and inter-agency correspondence","கடவுச்சீட்டு முடக்கக் கோப்பு, பிடியாணை வழங்கல் பதிவுகள், ப்ளூ கார்னர் நோட்டீஸ் பெற்ற பதிவு, துறைகளிடையேயான கடிதப் பரிமாற்றம்"],
      [["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]]
    ),
    auditQuestion(
      ["How many of the 18 identified victims are covered by filed final reports, and what is the schedule for the remaining cases?","அடையாளம் காணப்பட்ட 18 பாதிக்கப்பட்ட சிறுமிகளில் எத்தனை பேருக்கான இறுதி அறிக்கைகள் தாக்கல் செய்யப்பட்டுள்ளன; மீதமுள்ள வழக்குகளுக்கான அட்டவணை என்ன?"],
      ["Public reports give different snapshots of chargesheet and final-report counts. The signed court record and case-wise list must reconcile them.","குற்றப்பத்திரிகை மற்றும் இறுதி அறிக்கை எண்ணிக்கைகள் குறித்து பொதுச் செய்திகள் வெவ்வேறு நிலைகளைத் தெரிவிக்கின்றன. கையொப்பமிட்ட நீதிமன்றப் பதிவும் வழக்குவாரிப் பட்டியலும் அவற்றைத் தெளிவுபடுத்த வேண்டும்."],
      ["SIT; Special POCSO Court; Chennai City Police","சிறப்புப் புலனாய்வுக் குழு; சிறப்பு போக்சோ நீதிமன்றம்; சென்னை மாநகர காவல்துறை"],
      ["Case-wise final-report and chargesheet register, victim-wise schedule and POCSO court calendar","வழக்குவாரியான இறுதி அறிக்கை மற்றும் குற்றப்பத்திரிகைப் பதிவேடு, பாதிக்கப்பட்டவர் வாரியான அட்டவணை, போக்சோ நீதிமன்ற விசாரணை அட்டவணை"],
      [["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]]
    )
  );
}
if (INVESTIGATIONS["TN-2026-002"]) {
  const k=INVESTIGATIONS["TN-2026-002"]; k.reviewed="2026-12-15";
  k.questions.push(auditQuestion(
    ["Has the CBI produced a court-stamped filing receipt or case number after the reported 7 December target date?","டிசம்பர் 7 எனச் செய்திகளில் கூறப்பட்ட இலக்கு தேதிக்குப் பிறகு, நீதிமன்ற முத்திரையிட்ட தாக்கல் ரசீது அல்லது வழக்கு எண்ணை சிபிஐ பெற்றுள்ளதா?"],
    ["The date was reported as an expected filing target, not as a confirmed court filing. The distinction must remain visible until the court register is checked.","அந்த தேதி எதிர்பார்க்கப்பட்ட தாக்கல் இலக்காகவே செய்திகளில் கூறப்பட்டது; உறுதிப்படுத்தப்பட்ட நீதிமன்றத் தாக்கலாக அல்ல. நீதிமன்றப் பதிவேடு சரிபார்க்கப்படும் வரை இந்த வேறுபாடு தெளிவாக இருக்க வேண்டும்."],
    ["CBI; Chief Judicial Magistrate Court, Tiruchirappalli","சிபிஐ; திருச்சி தலைமை குற்றவியல் நடுவர் நீதிமன்றம்"],
    ["Court filing register, filing receipt, case number and chargesheet index","நீதிமன்றத் தாக்கல் பதிவேடு, தாக்கல் ரசீது, வழக்கு எண், குற்றப்பத்திரிகை குறியீடு"],
    [["DT Next","https://www.dtnext.in/amp/story/news/tamilnadu/karur-stampede-case-cbi-completes-probe-to-file-chargesheet-soon"]]
  ));
}
function attachAuditInvestigation(storyId, questions) {
  const story=STORIES.find(s=>s.id===storyId); if(!story) return;
  const inv={reviewed:"2026-12-15",questions:questions};
  story.investigation=inv; INVESTIGATIONS[story.uid]=inv;
}
attachAuditInvestigation("akash-delison-custodial-death-bail-procedure",[
  auditQuestion(["Were the victims/family given statutory notice and a hearing before the six police officers' bail bonds were accepted?","ஆறு காவல்துறை அதிகாரிகளின் பிணைப் பத்திரங்கள் ஏற்கப்படுவதற்கு முன் பாதிக்கப்பட்டவர்கள்/குடும்பத்தினருக்கு சட்டப்படி அறிவிப்பும் விசாரணை வாய்ப்பும் வழங்கப்பட்டதா?"],["The High Court set aside the earlier orders because the mandatory Section 15A procedure was not followed.","பிரிவு 15A-ன் கட்டாய நடைமுறை பின்பற்றப்படாததால் முந்தைய உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்தது."],["Special Court; prosecution; victim's counsel","சிறப்பு நீதிமன்றம்; அரசு தரப்பு; பாதிக்கப்பட்டவர் தரப்பு வழக்கறிஞர்"],["Notice/service records, hearing sheet and Special Court order","அறிவிப்பு வழங்கல் பதிவுகள், விசாரணைக் குறிப்பேடு, சிறப்பு நீதிமன்ற உத்தரவு"]),
  auditQuestion(["What fresh order did the Special Court pass after the High Court set aside the bail-bond orders?","பிணைப் பத்திர உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்த பிறகு சிறப்பு நீதிமன்றம் என்ன புதிய உத்தரவைப் பிறப்பித்தது?"],["The High Court's procedural ruling requires the subsequent trial-court action to be tracked.","உயர் நீதிமன்றத்தின் நடைமுறைத் தீர்ப்புக்குப் பிந்தைய விசாரணை நீதிமன்ற நடவடிக்கை தொடர்ந்து கண்காணிக்கப்பட வேண்டும்."],["Special Court hearing the custodial-death case","காவல் மரண வழக்கை விசாரிக்கும் சிறப்பு நீதிமன்றம்"],["Subsequent order sheet, bail application and service records","அடுத்தடுத்த உத்தரவு குறிப்பேடு, பிணை மனு, அறிவிப்பு வழங்கல் பதிவுகள்"])
]);
attachAuditInvestigation("tiruvannamalai-hill-encroachment-accountability",[
  auditQuestion(["Which agency was directed to investigate, and what deadline did the Court set?","எந்த அமைப்பு விசாரிக்க உத்தரவிடப்பட்டது; நீதிமன்றம் என்ன காலக்கெடு நிர்ணயித்தது?"],["The weekly report summarises the direction but the full signed order is needed for the exact agency and deadline.","வாராந்திர செய்தி உத்தரவைச் சுருக்குகிறது; துல்லியமான அமைப்பு மற்றும் காலக்கெடுவுக்கு முழு கையொப்பமிட்ட உத்தரவு தேவை."],["Madras High Court Registry; investigating authority","சென்னை உயர் நீதிமன்றப் பதிவகம்; விசாரணை அமைப்பு"],["Certified order and compliance/status report","சான்றிட்ட உத்தரவு, இணக்க/நிலை அறிக்கை"]),
  auditQuestion(["Which complaints and land records were available to officials before the Court intervened?","நீதிமன்றம் தலையிடுவதற்கு முன் அதிகாரிகளிடம் எந்தப் புகார்களும் நிலப் பதிவுகளும் இருந்தன?"],["The Court criticised prolonged inaction; the earlier complaint trail is needed to establish who knew what and when.","நீண்டகால செயலின்மையை நீதிமன்றம் விமர்சித்தது; யாருக்கு எப்போது என்ன தெரிந்தது என்பதை அறிய முந்தைய புகார் வரலாறு தேவை."],["District Collector; Revenue Department; local body","மாவட்ட ஆட்சியர்; வருவாய்த் துறை; உள்ளாட்சி அமைப்பு"],["Petition register, survey records, notices, inspection reports and file notings","மனுப் பதிவேடு, நில அளவைப் பதிவுகள், நோட்டீஸ்கள், ஆய்வு அறிக்கைகள், கோப்புக் குறிப்புகள்"])
]);
attachAuditInvestigation("microplastic-warning-labels-fssai-compliance",[
  auditQuestion(["What exactly did the earlier order require, and which products or packaging must carry the warning?","முந்தைய உத்தரவு துல்லியமாக எதை கோரியது; எந்தப் பொருட்கள் அல்லது பொதிகளில் எச்சரிக்கை இருக்க வேண்டும்?"],["The weekly roundup reports a contempt warning but does not reproduce the full operative direction.","வாராந்திர தொகுப்பு நீதிமன்ற அவமதிப்பு எச்சரிக்கையைச் சொல்கிறது; ஆனால் முழு செயல்பாட்டு உத்தரவை வழங்கவில்லை."],["Madras High Court Registry; FSSAI","சென்னை உயர் நீதிமன்றப் பதிவகம்; FSSAI"],["Original order, subsequent clarification and FSSAI notification","அசல் உத்தரவு, பின்னர் வழங்கிய விளக்கம், FSSAI அறிவிப்பு"]),
  auditQuestion(["Has FSSAI filed a compliance affidavit or issued binding implementation instructions?","FSSAI அமலாக்கப் பிரமாணப் பத்திரம் தாக்கல் செய்துள்ளதா அல்லது கட்டாய செயலாக்க அறிவுறுத்தல்களை வெளியிட்டுள்ளதா?"],["The Court warned of contempt action if its earlier direction was not implemented.","முந்தைய உத்தரவு அமல்படுத்தப்படாவிட்டால் நீதிமன்ற அவமதிப்பு நடவடிக்கை எடுக்கப்படும் என நீதிமன்றம் எச்சரித்தது."],["FSSAI Chairperson; Ministry of Health and Family Welfare","FSSAI தலைவர்; சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகம்"],["Compliance affidavit, circulars, enforcement notices and manufacturer guidance","அமலாக்கப் பிரமாணப் பத்திரம், சுற்றறிக்கைகள், அமலாக்க நோட்டீஸ்கள், உற்பத்தியாளர் வழிகாட்டுதல்"])
]);

/* 15 December audit: case-specific follow-ups. */
function auditQuestion(q,why,who,from,src){return {status:"open",q:{en:q[0],ta:q[1]},why:{en:why[0],ta:why[1]},who:{en:who[0],ta:who[1]},from:{en:from[0],ta:from[1]},src:src||[]};}
if(INVESTIGATIONS["TN-2026-003"]){const v=INVESTIGATIONS["TN-2026-003"];v.reviewed="2026-12-15";v.questions.push(
auditQuestion(["Did the SIT file its fifth status report on 14 December, and what did it disclose about each of the seven police officers?","டிசம்பர் 14 அன்று SIT ஐந்தாவது நிலை அறிக்கையைத் தாக்கல் செய்ததா; ஏழு காவல் அதிகாரிகள் ஒவ்வொருவரைப் பற்றியும் அதில் என்ன தெரிவிக்கப்பட்டது?"],["The High Court received the SIT's fifth status report; public reporting does not disclose the officer-by-officer findings.","உயர் நீதிமன்றம் SIT-இன் ஐந்தாவது நிலை அறிக்கையைப் பெற்றது; ஒவ்வொரு அதிகாரி குறித்த விவரங்களும் பொதுவெளியில் தெரிவிக்கப்படவில்லை."],["SIT Chief Investigating Officer; Greater Chennai Police; Home Department","SIT தலைமை விசாரணை அதிகாரி; சென்னை பெருநகர காவல்துறை; உள்துறை"],["Fifth SIT status report, sealed annexures, FIR AVS Crime No. 20/2026 and departmental orders","ஐந்தாவது SIT நிலை அறிக்கை, மூடிய இணைப்புகள், AVS குற்ற எண் 20/2026 FIR, துறைசார் உத்தரவுகள்"],[["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]]),
auditQuestion(["Why did the Regional Passport Office not act on two non-bailable warrants, and when was the Blue Corner Notice received?","இரண்டு பிடியாணைகள் இருந்தும் பிராந்திய கடவுச்சீட்டு அலுவலகம் ஏன் நடவடிக்கை எடுக்கவில்லை; ப்ளூ கார்னர் நோட்டீஸ் எப்போது கிடைத்தது?"],["The High Court asked the RPO to explain the lack of action concerning accused K. Prakash Kannaiah's passport.","குற்றம் சாட்டப்பட்ட கே. பிரகாஷ் கண்ணையாவின் கடவுச்சீட்டு தொடர்பாக நடவடிக்கை இல்லாதது குறித்து உயர் நீதிமன்றம் RPO-விடம் விளக்கம் கேட்டது."],["Regional Passport Officer; Bureau of Immigration; CBI","பிராந்திய கடவுச்சீட்டு அலுவலர்; குடிவரவு பணியகம்; சிபிஐ"],["Passport impounding file, warrant service records, Blue Corner Notice receipt and inter-agency correspondence","கடவுச்சீட்டு முடக்கக் கோப்பு, பிடியாணை வழங்கல் பதிவுகள், ப்ளூ கார்னர் நோட்டீஸ் பெற்ற பதிவு, துறைகளிடையேயான கடிதங்கள்"],[["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]]),
auditQuestion(["How many of the 18 identified victims are covered by filed final reports, and what is the schedule for the remaining cases?","அடையாளம் காணப்பட்ட 18 பாதிக்கப்பட்டவர்களில் எத்தனை பேருக்கான இறுதி அறிக்கைகள் தாக்கல் செய்யப்பட்டுள்ளன; மீதமுள்ள வழக்குகளின் அட்டவணை என்ன?"],["Public reports give different snapshots of chargesheet and final-report counts; the signed court record and case-wise list must reconcile them.","குற்றப்பத்திரிகை மற்றும் இறுதி அறிக்கை எண்ணிக்கைகள் குறித்து செய்திகள் வெவ்வேறு நிலைகளைத் தெரிவிக்கின்றன; கையொப்பமிட்ட நீதிமன்றப் பதிவும் வழக்குவாரிப் பட்டியலும் அவற்றைத் தெளிவுபடுத்த வேண்டும்."],["SIT; Special POCSO Court; Chennai City Police","SIT; சிறப்பு போக்சோ நீதிமன்றம்; சென்னை மாநகர காவல்துறை"],["Case-wise final-report and chargesheet register, victim-wise schedule and POCSO court calendar","வழக்குவாரியான இறுதி அறிக்கை/குற்றப்பத்திரிகைப் பதிவேடு, பாதிக்கப்பட்டவர் வாரியான அட்டவணை, போக்சோ நீதிமன்ற அட்டவணை"],[["DT Next","https://www.dtnext.in/news/tamilnadu/gem-veeramani-pocso-case-additional-public-prosecutor-assures-action-against-7-police-officials-without-hesitation"]])
);}
if(INVESTIGATIONS["TN-2026-002"]){const k=INVESTIGATIONS["TN-2026-002"];k.reviewed="2026-12-15";k.questions.push(auditQuestion(["Has the CBI produced a court-stamped filing receipt or case number after the reported 7 December target date?","டிசம்பர் 7 எனச் செய்திகளில் கூறப்பட்ட இலக்குத் தேதிக்குப் பிறகு, நீதிமன்ற முத்திரையிட்ட தாக்கல் ரசீது அல்லது வழக்கு எண்ணை சிபிஐ பெற்றுள்ளதா?"],["The date was reported as an expected filing target, not as a confirmed court filing.","அந்த தேதி எதிர்பார்க்கப்பட்ட தாக்கல் இலக்காகவே செய்திகளில் கூறப்பட்டது; உறுதிப்படுத்தப்பட்ட நீதிமன்றத் தாக்கலாக அல்ல."],["CBI; Chief Judicial Magistrate Court, Tiruchirappalli","சிபிஐ; திருச்சி தலைமை குற்றவியல் நடுவர் நீதிமன்றம்"],["Court filing register, filing receipt, case number and chargesheet index","நீதிமன்றத் தாக்கல் பதிவேடு, தாக்கல் ரசீது, வழக்கு எண், குற்றப்பத்திரிகை குறியீடு"],[["DT Next","https://www.dtnext.in/amp/story/news/tamilnadu/karur-stampede-case-cbi-completes-probe-to-file-chargesheet-soon"] ]));}
function attachAuditInvestigation(id,questions){const story=STORIES.find(s=>s.id===id);if(!story)return;const inv={reviewed:"2026-12-15",questions};story.investigation=inv;INVESTIGATIONS[story.uid]=inv;}
attachAuditInvestigation("akash-delison-custodial-death-bail-procedure",[
auditQuestion(["Were the victim and family given statutory notice and a hearing before the six police officers' bail bonds were accepted?","ஆறு காவல்துறை அதிகாரிகளின் பிணைப் பத்திரங்கள் ஏற்கப்படுவதற்கு முன் பாதிக்கப்பட்டவர் மற்றும் குடும்பத்தினருக்கு சட்டப்படி அறிவிப்பும் விசாரணை வாய்ப்பும் வழங்கப்பட்டதா?"],["The High Court set aside the earlier orders because the mandatory Section 15A procedure was not followed.","பிரிவு 15A-ன் கட்டாய நடைமுறை பின்பற்றப்படாததால் முந்தைய உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்தது."],["Special Court; prosecution; victim's counsel","சிறப்பு நீதிமன்றம்; அரசு தரப்பு; பாதிக்கப்பட்டவர் தரப்பு வழக்கறிஞர்"],["Notice/service records, hearing sheet and Special Court order","அறிவிப்பு வழங்கல் பதிவுகள், விசாரணைக் குறிப்பேடு, சிறப்பு நீதிமன்ற உத்தரவு"]),
auditQuestion(["What fresh order did the Special Court pass after the High Court set aside the bail-bond orders?","பிணைப் பத்திர உத்தரவுகளை உயர் நீதிமன்றம் ரத்து செய்த பிறகு சிறப்பு நீதிமன்றம் என்ன புதிய உத்தரவைப் பிறப்பித்தது?"],["The subsequent trial-court action must be tracked after the High Court's procedural ruling.","உயர் நீதிமன்றத்தின் நடைமுறைத் தீர்ப்புக்குப் பிந்தைய விசாரணை நீதிமன்ற நடவடிக்கை கண்காணிக்கப்பட வேண்டும்."],["Special Court hearing the custodial-death case","காவல் மரண வழக்கை விசாரிக்கும் சிறப்பு நீதிமன்றம்"],["Subsequent order sheet, bail application and service records","அடுத்தடுத்த உத்தரவு குறிப்பேடு, பிணை மனு, அறிவிப்பு வழங்கல் பதிவுகள்"])
]);
attachAuditInvestigation("tiruvannamalai-hill-encroachment-accountability",[
auditQuestion(["Which agency was directed to investigate, and what deadline did the Court set?","எந்த அமைப்பு விசாரிக்க உத்தரவிடப்பட்டது; நீதிமன்றம் என்ன காலக்கெடு நிர்ணயித்தது?"],["The weekly report summarises the direction; the signed order is needed for the exact agency and deadline.","வாராந்திர செய்தி உத்தரவைச் சுருக்குகிறது; துல்லியமான அமைப்பு மற்றும் காலக்கெடுவுக்கு கையொப்பமிட்ட உத்தரவு தேவை."],["Madras High Court Registry; investigating authority","சென்னை உயர் நீதிமன்றப் பதிவகம்; விசாரணை அமைப்பு"],["Certified order and compliance/status report","சான்றிட்ட உத்தரவு, இணக்க/நிலை அறிக்கை"]),
auditQuestion(["Which complaints and land records were available to officials before the Court intervened?","நீதிமன்றம் தலையிடுவதற்கு முன் அதிகாரிகளிடம் எந்தப் புகார்களும் நிலப் பதிவுகளும் இருந்தன?"],["The Court criticised prolonged inaction; the complaint trail is needed to establish who knew what and when.","நீண்டகால செயலின்மையை நீதிமன்றம் விமர்சித்தது; யாருக்கு எப்போது என்ன தெரிந்தது என்பதை அறிய புகார் வரலாறு தேவை."],["District Collector; Revenue Department; local body","மாவட்ட ஆட்சியர்; வருவாய்த் துறை; உள்ளாட்சி அமைப்பு"],["Petition register, survey records, notices, inspection reports and file notings","மனுப் பதிவேடு, நில அளவைப் பதிவுகள், நோட்டீஸ்கள், ஆய்வு அறிக்கைகள், கோப்புக் குறிப்புகள்"])
]);
attachAuditInvestigation("microplastic-warning-labels-fssai-compliance",[
auditQuestion(["What exact warning did the earlier order require, and which products or packaging must carry it?","முந்தைய உத்தரவு எந்த எச்சரிக்கையைத் துல்லியமாகக் கோரியது; எந்தப் பொருட்கள் அல்லது பொதிகளில் அது இருக்க வேண்டும்?"],["The weekly roundup reports a contempt warning but does not reproduce the full operative direction.","வாராந்திர தொகுப்பு நீதிமன்ற அவமதிப்பு எச்சரிக்கையைச் சொல்கிறது; முழு செயல்பாட்டு உத்தரவை வழங்கவில்லை."],["Madras High Court Registry; FSSAI","சென்னை உயர் நீதிமன்றப் பதிவகம்; FSSAI"],["Original order, subsequent clarification and FSSAI notification","அசல் உத்தரவு, பின்னர் வழங்கிய விளக்கம், FSSAI அறிவிப்பு"]),
auditQuestion(["Has FSSAI filed a compliance affidavit or issued binding implementation instructions?","FSSAI அமலாக்கப் பிரமாணப் பத்திரம் தாக்கல் செய்துள்ளதா அல்லது கட்டாய செயலாக்க அறிவுறுத்தல்களை வெளியிட்டுள்ளதா?"],["The Court warned of contempt action if its earlier direction was not implemented.","முந்தைய உத்தரவு அமல்படுத்தப்படாவிட்டால் நீதிமன்ற அவமதிப்பு நடவடிக்கை எடுக்கப்படும் என நீதிமன்றம் எச்சரித்தது."],["FSSAI Chairperson; Ministry of Health and Family Welfare","FSSAI தலைவர்; சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகம்"],["Compliance affidavit, circulars, enforcement notices and manufacturer guidance","அமலாக்கப் பிரமாணப் பத்திரம், சுற்றறிக்கைகள், அமலாக்க நோட்டீஸ்கள், உற்பத்தியாளர் வழிகாட்டுதல்"])
]);

 // 16 December 2026 follow-up questions: distinguish reported submissions from verified court action.
 if(INVESTIGATIONS["TN-2026-001"]){const v=INVESTIGATIONS["TN-2026-001"];v.reviewed="2026-12-16";v.questions.push(auditQuestion(["Did the State file its detailed counter and author-wise list in R Mohan v The State, Crl.O.P. 37175/2026, by 17 December?","R Mohan v The State, Crl.O.P. 37175/2026 வழக்கில் டிசம்பர் 17க்குள் அரசு விரிவான பதில் மனுவையும் ஆசிரியர் வாரியான பட்டியலையும் தாக்கல் செய்ததா?"],["The High Court asked for the author details and a detailed State counter; the next hearing is reported for 17 December.","ஆசிரியர் விவரங்களையும் விரிவான அரசு பதில் மனுவையும் உயர் நீதிமன்றம் கோரியது; அடுத்த விசாரணை டிசம்பர் 17 எனச் செய்தி தெரிவிக்கிறது."],["School Education Department; DVAC; State counsel","பள்ளிக் கல்வித் துறை; லஞ்ச ஒழிப்புத் துறை; அரசு வழக்கறிஞர்"],["Counter affidavit, author-wise book list, procurement approvals and court order","பதில் பிரமாணப் பத்திரம், ஆசிரியர் வாரியான நூல் பட்டியல், கொள்முதல் ஒப்புதல்கள், நீதிமன்ற உத்தரவு"],[["LiveLaw","https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tn-library-scam-mohan-bail-plea-state-response-562527"]]),auditQuestion(["Which officials approved, verified or paid for the disputed books, and what documents connect each officer to the procurement?","சர்ச்சைக்குரிய நூல்களுக்கு எந்த அதிகாரிகள் ஒப்புதல், சரிபார்ப்பு அல்லது பணம் வழங்கினர்; ஒவ்வொரு அதிகாரியையும் கொள்முதலுடன் இணைக்கும் ஆவணங்கள் என்ன?"],["The judge's oral questions do not establish any officer's guilt. Responsibility must be assessed from file notings, committee minutes, invoices and payment approvals.","நீதிபதியின் வாய்மொழிக் கேள்விகள் எந்த அதிகாரியின் குற்றத்தையும் நிரூபிக்கவில்லை. கோப்புக் குறிப்புகள், குழுக் கூட்டக் குறிப்புகள், விலைப்பட்டியல், பணம் வழங்கிய ஒப்புதல்கள் ஆகியவற்றின் அடிப்படையிலேயே பொறுப்பு மதிப்பிடப்பட வேண்டும்."],["Directorate of Public Libraries; School Education Department; DVAC","பொது நூலக இயக்ககம்; பள்ளிக் கல்வித் துறை; லஞ்ச ஒழிப்புத் துறை"],["Tender files, screening committee minutes, ISBN/author verification, invoices and payment records","ஒப்பந்தக் கோப்புகள், தேர்வுக் குழுக் குறிப்புகள், ISBN/ஆசிரியர் சரிபார்ப்பு, விலைப்பட்டியல், பணம் வழங்கல் பதிவுகள்"],[["LiveLaw","https://www.livelaw.in/high-court/madras-high-court/madras-high-court-tn-library-scam-mohan-bail-plea-state-response-562527"]]))}
 if(INVESTIGATIONS["TN-2026-003"]){const v=INVESTIGATIONS["TN-2026-003"];v.reviewed="2026-12-16";v.questions.push(auditQuestion(["Did witness examination actually begin on 16 December as the prosecution told the High Court, and what is the case-wise trial calendar?","அரசு தரப்பு உயர் நீதிமன்றத்தில் தெரிவித்தபடி டிசம்பர் 16 அன்று சாட்சிகள் விசாரணை உண்மையில் தொடங்கியதா; ஒவ்வொரு வழக்கிற்குமான விசாரணை அட்டவணை என்ன?"],["The APP said trial would begin on 16 December; the High Court directed the Special Court to prepare a schedule and conduct day-to-day proceedings. The actual order sheet and deposition record are needed.","டிசம்பர் 16 அன்று விசாரணை தொடங்கும் என கூடுதல் அரசு வழக்கறிஞர் தெரிவித்தார்; சிறப்பு நீதிமன்றம் அட்டவணை தயாரித்து நாள்தோறும் விசாரணை நடத்த உயர் நீதிமன்றம் உத்தரவிட்டது. உண்மையான தொடக்கத்தை அறிய உத்தரவு குறிப்பேடும் சாட்சி வாக்குமூலப் பதிவும் தேவை."],["Special POCSO Court; SIT; Special Public Prosecutor","சிறப்பு போக்சோ நீதிமன்றம்; சிறப்புப் புலனாய்வுக் குழு; சிறப்பு அரசு வழக்கறிஞர்"],["Daily order sheets, witness deposition register and case-wise trial schedule","தினசரி உத்தரவு குறிப்பேடுகள், சாட்சி வாக்குமூலப் பதிவேடு, வழக்குவாரியான விசாரணை அட்டவணை"],[["LiveLaw","https://www.livelaw.in/high-court/madras-high-court/madras-high-court-veeramani-pocso-special-court-expeditious-trial-562546"]]))}
 if(INVESTIGATIONS["TN-2026-004"]){const v=INVESTIGATIONS["TN-2026-004"];v.reviewed="2026-12-16";v.questions.push(auditQuestion(["What is the FIR number, exact complaint and evidence relied on in the case registered against Thirumurugan Gandhi?","திருமுருகன் காந்திக்கு எதிராகப் பதிவு செய்யப்பட்ட வழக்கின் FIR எண், துல்லியமான புகார், நம்பியுள்ள ஆதாரங்கள் என்ன?"],["The State informed the Madurai Bench that Tallakulam police registered an FIR under reported BNS provisions. The FIR itself and the underlying complaint have not been independently obtained.","தல்லாகுளம் காவல்துறை குறிப்பிட்ட பிஎன்எஸ் பிரிவுகளின் கீழ் FIR பதிவு செய்ததாக அரசு மதுரைக் கிளையிடம் தெரிவித்தது. FIR மற்றும் அடிப்படைப் புகார் ஆவணங்கள் இன்னும் நேரடியாகப் பெறப்படவில்லை."],["Tallakulam Police Station; Madurai City Police; State prosecution","தல்லாகுளம் காவல் நிலையம்; மதுரை மாநகர காவல்துறை; அரசு தரப்பு"],["FIR copy, complaint, station diary entry, notices and evidence relied upon","FIR நகல், புகார், காவல் நிலைய தினசரி பதிவு, நோட்டீஸ்கள், ஆதார ஆவணங்கள்"],[["The New Indian Express","https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/16/deepam-row-fir-against-may-17-founder-for-calls-to-defy-sc-order"],["The Times of India","https://timesofindia.indiatimes.com/city/madurai/case-against-activist-for-remarks-on-scs-deepathoon-order-state-to-hc/articleshow/136767865.cms"]]),auditQuestion(["Were FIRs actually registered against any of the 16 additional people named in the petitioner's memo, or was this only a request for action?","மனுதாரரின் குறிப்பில் பெயரிடப்பட்ட கூடுதல் 16 பேரில் யாருக்காவது உண்மையில் FIR பதிவு செய்யப்பட்டதா, அல்லது அது நடவடிக்கை கோரும் மனு மட்டுமா?"],["The report distinguishes the FIR against Thirumurugan Gandhi from a separate request by the petitioner for action against 16 others. Do not treat the request as a registered case.","திருமுருகன் காந்திக்கு எதிரான FIR-ஐயும், மேலும் 16 பேருக்கு நடவடிக்கை கோரும் மனுதாரரின் தனி கோரிக்கையையும் செய்தி வேறுபடுத்துகிறது. அந்தக் கோரிக்கையை பதிவு செய்யப்பட்ட வழக்காகக் கருதக்கூடாது."],["Madurai Bench Registry; Tallakulam Police Station","மதுரைக் கிளை பதிவகம்; தல்லாகுளம் காவல் நிலையம்"],["Petitioner's memo, FIR register and police case-status report","மனுதாரரின் குறிப்பு, FIR பதிவேடு, காவல் வழக்கு நிலை அறிக்கை"],[["The New Indian Express","https://www.newindianexpress.com/states/tamil-nadu/2026/Dec/16/deepam-row-fir-against-may-17-founder-for-calls-to-defy-sc-order"]]))}

