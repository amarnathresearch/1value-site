/* India story: challenge to the 2023 law governing Election Commissioner appointments.
   Researched through 8 December 2026. The Supreme Court has not decided the
   constitutional validity of the law; the next merits hearing is listed for
   19 January 2027. Do not conflate this with the separate challenge to
   Section 16 immunity provisions. */
Object.assign(PEOPLE, {
  cec_eci:{num:1437,slug:"election-commission-of-india",kind:"agency",storyRole:"government",name:{en:"Election Commission of India"},detail:{en:"Constitutional authority responsible for superintendence, direction and control of elections"}},
  cec_adr:{num:1438,slug:"association-for-democratic-reforms",kind:"company",storyRole:"company",name:{en:"Association for Democratic Reforms (ADR)"},detail:{en:"Petitioner challenging the 2023 appointment law"}},
  cec_lokprahari:{num:1439,slug:"lok-prahari",kind:"company",storyRole:"company",name:{en:"Lok Prahari"},detail:{en:"Petitioner challenging the 2023 appointment law"}},
  cec_union:{num:1440,slug:"union-of-india",kind:"agency",storyRole:"government",name:{en:"Union of India"},detail:{en:"Respondent defending the 2023 legislation"}},
  cec_jayathakur:{num:1441,slug:"jaya-thakur",kind:"politician",storyRole:"other",name:{en:"Jaya Thakur"},detail:{en:"Madhya Pradesh Congress leader and petitioner in the challenge"}}
});

var CEC_APPOINTMENT_S = {
  anoop:{n:"Supreme Court of India — Anoop Baranwal judgment",u:"https://indian-supreme-court-judgments.s3.ap-south-1.amazonaws.com/data/pdf/year%3D2023/english/2023_9_1_245_EN.pdf"},
  act:{n:"India Code — 2023 Act, Section 7",u:"https://www.indiacode.nic.in/indiacode/bitstream/123456789/19721/1/a2023-49.pdf"},
  actSection:{n:"India Code — Section 7, selection committee",u:"https://indiacode.ecourtsindia.com/chief-election-commissioner-other-election-commissioners-appointment-conditions/section/7/"},
  prs:{n:"PRS Legislative Research — Bill analysis",u:"https://prsindia.org/billtrack/the-chief-election-commissioner-and-other-election-commissioners-appointment-conditions-of-service-and-term-of-office-bill-2023"},
  split:{n:"The Indian Express — September 2026 split verdict",u:"https://indianexpress.com/article/legal-news/supreme-court-split-verdict-petition-election-commission-appointment-constitution-bench-10890533/"},
  background:{n:"The Indian Express — Constitution Bench hearing background",u:"https://indianexpress.com/article/legal-news/supreme-court-five-judge-constitution-bench-cec-ec-appointment-law-december-8-10993143/"},
  todaySC:{n:"Supreme Court Observer — 8 December 2026 update",u:"https://www.scobserver.in/reports/eci-appointments-act-2023-constitution-bench-rejects-recall-pleas-over-justice-s-c-sharmas-alleged-conflict-of-interest/"},
  todayIE:{n:"The Indian Express — 8 December 2026 update",u:"https://indianexpress.com/article/legal-news/supreme-court-rejects-plea-recall-september-23-split-verdict-constitutional-validity-of-2023-law-on-cec-ec-appointment-10996816/"}
};

STORIES.push({
  id:"cec-appointment-law",
  added:"2026-12-08",
  uid:"IN-2026-013",
  slug:"who-chooses-indias-election-commissioners-2023-law",
  scope:"national",
  place:{en:"India"},
  status:"court",
  court:"sc",
  title:{en:"Who chooses India's Election Commissioners? The challenge to the 2023 law"},
  summary:{en:"A constitutional challenge is pending against the law that changed the committee recommending India's Chief Election Commissioner and other Election Commissioners. In March 2023, the Supreme Court had directed that appointments be recommended by a committee comprising the Prime Minister, the Lok Sabha Leader of Opposition and the Chief Justice of India, until Parliament made a law. Parliament's 2023 Act replaced the Chief Justice with a Union Cabinet Minister nominated by the Prime Minister. Petitioners say the change gives the executive undue influence over appointments and threatens the Election Commission's independence. On 8 December 2026, a five-judge Constitution Bench rejected applications seeking recall of the earlier reference order and listed the main constitutional challenge for 19 January 2027. The law's validity has not yet been decided."},
  notice:{en:"This tracker concerns the constitutional validity of the appointment framework in the 2023 Act, particularly the selection committee under Section 7. The Supreme Court's 8 December 2026 order did not decide whether the law is constitutional. The case is pending. Arguments about executive influence and institutional independence are the petitioners' claims; the Union government has defended Parliament's authority to legislate on appointments. Do not confuse this case with separate proceedings challenging Section 16 of the same Act, which concerns protection from legal proceedings."},
  nextStepText:{en:"The five-judge Constitution Bench has listed the main challenge for 19 January 2027. The next update should record the hearing, the questions raised by the judges, any interim directions and the next date. The central unresolved issue is whether Parliament's replacement of the Chief Justice of India with a Union Cabinet Minister nominated by the Prime Minister is constitutionally valid."},
  updates:[
    {n:1,date:"2023-03-02",type:"court",person:"sc",mentions:["cec_eci"],
      text:{en:"In Anoop Baranwal v. Union of India, a five-judge Supreme Court Bench held that, until Parliament enacted a law governing appointments, the President should appoint the Chief Election Commissioner and Election Commissioners on the recommendation of a committee comprising the Prime Minister, the Lok Sabha Leader of Opposition (or leader of the largest opposition party where no recognised Leader of Opposition exists) and the Chief Justice of India. The direction was an interim framework pending legislation, not a permanent amendment to the Constitution."},
      sources:[CEC_APPOINTMENT_S.anoop,CEC_APPOINTMENT_S.prs]},
    {n:2,date:"2023-12-28",type:"document",person:"cec_union",mentions:["cec_eci"],
      text:{en:"Parliament enacted the Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023. Section 7 provides for a selection committee consisting of the Prime Minister, the Lok Sabha Leader of Opposition and a Union Cabinet Minister nominated by the Prime Minister. The Chief Justice of India is not a member of this statutory committee."},
      sources:[CEC_APPOINTMENT_S.act,CEC_APPOINTMENT_S.actSection]},
    {n:3,date:"2024-02-02",type:"document",person:"cec_eci",mentions:["cec_union"],
      text:{en:"The 2023 Act came into force. Its appointment framework replaced the interim committee arrangement laid down in Anoop Baranwal. Petitioners including the Association for Democratic Reforms and Lok Prahari challenged the legislation, arguing that the new committee structure compromises the Election Commission's independence."},
      sources:[CEC_APPOINTMENT_S.actSection,CEC_APPOINTMENT_S.prs,CEC_APPOINTMENT_S.background]},
    {n:4,date:"2026-09-23",type:"court",person:"sc",mentions:["cec_union","cec_adr","cec_lokprahari"],
      text:{en:"A two-judge Supreme Court Bench delivered a split verdict on whether the challenge should be referred to a Constitution Bench. Justice Dipankar Datta considered a larger-bench reference unnecessary and expressed concern about the independence of the selection process; Justice S.C. Sharma favoured reference because the Act's constitutional validity had not been authoritatively decided. The matter was placed before the Chief Justice for constitution of a larger Bench."},
      sources:[CEC_APPOINTMENT_S.split,CEC_APPOINTMENT_S.background]},
    {n:5,date:"2026-12-08",type:"court",person:"sc",mentions:["cec_union","cec_adr","cec_lokprahari","cec_jayathakur"],
      text:{en:"A five-judge Constitution Bench rejected applications seeking recall of the September 2026 reference order. The applications raised an objection concerning Justice S.C. Sharma's participation in the earlier proceedings. The Bench declined to reopen that procedural issue and listed the main challenge to the 2023 Act for hearing on 19 January 2027. It did not decide the law's constitutional validity."},
      sources:[CEC_APPOINTMENT_S.todaySC,CEC_APPOINTMENT_S.todayIE]}
  ],
  questions:[
    {status:"open",q:{en:"Will the Supreme Court uphold or strike down Section 7 of the 2023 Act?"}},
    {status:"open",q:{en:"Does replacing the Chief Justice of India with a Union Cabinet Minister nominated by the Prime Minister compromise the Election Commission's constitutional independence?"}},
    {status:"open",q:{en:"What constitutional standard will the five-judge Bench apply when reviewing Parliament's appointment framework?"}},
    {status:"open",q:{en:"Will the Court issue any interim directions before deciding the validity of the law?"}},
    {status:"open",q:{en:"If the provision is found unconstitutional, what appointment process will apply and from what date?"}},
    {status:"open",q:{en:"What reasons will the Court give for its final decision, and how will those reasons affect future appointments?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});
