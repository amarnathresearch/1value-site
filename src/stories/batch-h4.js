/* =====================================================
   Batch h4: Keeladi report, NEET exemption, Governor and bills,
   Samagra Shiksha funds, Mekedatu dam. English only.
   ===================================================== */
Object.assign(DISTRICTS, {
  sivaganga:{en:"Sivaganga",ta:"சிவகங்கை"}
});

Object.assign(PEOPLE, {
  h4_shekhawat:{num:1250,slug:"gajendra-singh-shekhawat",kind:"politician",name:{en:"Gajendra Singh Shekhawat"},detail:{en:"BJP, Union Minister for Culture and Tourism"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Gajendra_Singh_Shekhawat_in_June_2019_(cropped).jpg","credit":"Ministry of Water Resources, River Development and Ganga Rejuvenation, Government of India","license":"GODL-India","link":"https://commons.wikimedia.org/wiki/File:Gajendra_Singh_Shekhawat_in_June_2019_(cropped).jpg"}},
  h4_amarnath:{num:1251,slug:"k-amarnath-ramakrishna",kind:"official",name:{en:"K. Amarnath Ramakrishna"},detail:{en:"ASI archaeologist who led the first two seasons of excavation at Keeladi and wrote the 982-page report"}},
  h4_asi:{num:1252,slug:"archaeological-survey-of-india",kind:"agency",name:{en:"Archaeological Survey of India (ASI)"},detail:{en:"Union government body under the Ministry of Culture"}},
  h4_thennarasu:{num:1253,slug:"thangam-thennarasu",kind:"politician",name:{en:"Thangam Thennarasu"},detail:{en:"DMK, Archaeology Minister in the DMK government until May 2026"}},
  h4_ravikumar:{num:1254,slug:"d-ravikumar",kind:"politician",name:{en:"D. Ravikumar"},detail:{en:"VCK, Lok Sabha MP from Villupuram"}},
  h4_arunraj:{num:1255,slug:"kg-arunraj",kind:"politician",name:{en:"K.G. Arunraj"},detail:{en:"TVK, Health Minister of Tamil Nadu"}},
  h4_pradhan:{num:1256,slug:"dharmendra-pradhan",kind:"politician",name:{en:"Dharmendra Pradhan"},detail:{en:"BJP, Union Education Minister until his resignation on 25 July 2026"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dharmendra_Pradhan.jpg","credit":"Subhransu Panda","license":"CC BY-SA 4.0","link":"https://commons.wikimedia.org/wiki/File:Dharmendra_Pradhan.jpg"}},
  h4_murmu:{num:1257,slug:"droupadi-murmu",kind:"official",name:{en:"Droupadi Murmu"},detail:{en:"President of India"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Draupadi_Murmu_in_August_2017.jpg","credit":"Vice President’s Secretariat, Government of India","license":"GODL-India","link":"https://commons.wikimedia.org/wiki/File:Draupadi_Murmu_in_August_2017.jpg"}},
  h4_ravi:{num:1258,slug:"rn-ravi",kind:"official",name:{en:"R.N. Ravi"},detail:{en:"Governor of Tamil Nadu from 2021 until March 2026"}},
  h4_wilson:{num:1259,slug:"p-wilson",kind:"lawyer",name:{en:"P. Wilson"},detail:{en:"DMK Rajya Sabha MP and Senior Advocate"}},
  h4_anand:{num:1260,slug:"n-anand",kind:"politician",name:{en:"N. Anand"},detail:{en:"TVK, Minister for Rural Development and Water Resources"}},
  h4_dks:{num:1261,slug:"dk-shivakumar",kind:"politician",name:{en:"D.K. Shivakumar"},detail:{en:"Congress, Chief Minister of Karnataka (earlier Deputy Chief Minister)"},photo:{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/D._K._Shivakumar.jpg","credit":"Ministry of Information & Broadcasting, Government of India","license":"GODL-India","link":"https://commons.wikimedia.org/wiki/File:D._K._Shivakumar.jpg"}},
  h4_patil:{num:1262,slug:"cr-patil",kind:"politician",name:{en:"C.R. Patil"},detail:{en:"BJP, Union Minister of Jal Shakti"}},
  h4_cwc:{num:1263,slug:"central-water-commission",kind:"agency",name:{en:"Central Water Commission (CWC)"},detail:{en:"Technical body under the Union Ministry of Jal Shakti that appraises dam projects"}},
  h4_chaudhary:{num:1264,slug:"jayant-chaudhary",kind:"politician",name:{en:"Jayant Chaudhary"},detail:{en:"RLD, Union Minister of State for Education"}}
});

/* ---------- Story h4-1: Keeladi excavation report ---------- */
var H4_1 = {
  etvJun:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/keezhadi-excavation-report-asi-to-conduct-on-site-review-director-general-confirms-enn26062702500"},
  dtLs:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/asi-hasnt-requested-any-revised-report-on-keezhadi-centre-840806"},
  printShek:{n:"ThePrint",u:"https://theprint.in/politics/another-round-of-centre-south-clash-as-union-minister-says-keeladi-report-needs-scientific-validation/2653741/"},
  dhTransfer:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Farchaeologist-who-discovered-keeladi-transferred-yet-again-third-time-in-9-months-3590488"},
  wireJul:{n:"The Wire",u:"https://m.thewire.in/article/history/amarnath-ramakrishna-keeladi-excavation-asi-revision-politics"},
  printDmk:{n:"ThePrint (PTI)",u:"https://theprint.in/india/dmk-vows-to-not-allow-parliament-to-function-if-asi-report-on-keeladi-is-not-released/2662367/"},
  dhParties:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fbjp-and-aiadmk-isolate-themselves-on-keeladi-issue-3599196"},
  printAug:{n:"ThePrint",u:"https://theprint.in/india/asi-to-publish-controversial-keezhadi-excavation-report-but-along-with-questions-by-domain-experts/2717391"},
  tnmEval:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/keeladi-findings-ambiguous-and-incomplete-says-asi-report-to-archaeologist-amarnath"},
  dhNote:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india/tamil-nadu/keeladi-archaeologist-k-amarnath-ramakrishna-demands-release-of-report-rejects-asis-critical-evaluation-3886935"},
  wireTvk:{n:"The Wire",u:"https://m.thewire.in/article/history/keezhadi-excavations-tvk-minister-says-no-compromise-wont-accept-nep"},
  sfJun:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/asi-to-re-examine-ramakrishnas-crucial-keezhadi-report-at-site-says-vck-mp/"},
  printJun:{n:"ThePrint",u:"https://theprint.in/feature/asi-keezhadi-excavation-report-committee/2972380/"},
  dh11:{n:"Deccan Herald",u:"https://deccanherald.com/india/tamil-nadu/keeladis-11th-phase-reveals-new-industrial-unit-and-water-systems-4082586"},
  dcAug:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/archaeologist-amarnath-says-govt-must-release-keeladi-report-1981494"},
  orgSep:{n:"Organiser",u:"https://organiser.org/2026/09/23/382300/bharat/keeladi-report-was-not-scientifically-validated-asi-credibility-cannot-be-compromised-for-political-aims-shekhawat/"}
};
STORIES.push({
  id:"keeladi-asi-report", added:"2026-12-07", uid:"TN-2026-023", slug:"keeladi-excavation-asi-report", scope:"tn", district:"sivaganga", status:"ongoing",
  nextStepText:{en:"An ASI internal committee is to re-examine the report at the Keeladi site. No date for publication has been announced."},
  title:{en:"Keeladi: the ASI excavation report that is still not published"},
  summary:{en:"Archaeologist K. Amarnath Ramakrishna led the ASI's first two seasons of digging at Keeladi in Sivaganga district in 2014-15 and 2015-16, and submitted a 982-page report in January 2023. The report places the earliest phase of the settlement between the 8th and 5th centuries BCE. The ASI and the Union Culture Ministry say experts found gaps in the dating and documentation and asked him to revise it; he has refused, saying his findings are sound. Tamil Nadu parties, first the DMK and now the TVK government, have asked the Centre to publish the report. As of the latest reports, the ASI report has not been published and an on-site review was announced in June 2026."},
  updates:[
   {n:1,date:"2024-02-27",type:"court",
    text:{en:"The Madras High Court orders that the report on the first two excavation seasons be published within nine months. That deadline passed in November 2024 without publication. The report had been submitted by Amarnath Ramakrishna in January 2023."},
    sources:[H4_1.etvJun]},
   {n:2,date:"2025-05-29",type:"event",person:"h4_asi",mentions:["h4_amarnath"],
    text:{en:"The Union Ministry of Culture says the excavator has not made the corrections suggested by experts to the draft report. The ASI had asked Ramakrishna in May to rework the report."},
    sources:[H4_1.dtLs,H4_1.dhParties]},
   {n:3,date:"2025-06-10",type:"reaction",person:"h4_shekhawat",role:{en:"Union Culture Minister, BJP"},
    text:{en:"Says the Keeladi findings need more scientific validation before they can be officially recognised, and that the report is not technically well supported. He asks for more data and evidence and warns against politicising the issue."},
    sources:[H4_1.printShek]},
   {n:4,date:"2025-06-10",type:"reaction",person:"h4_thennarasu",role:{en:"Tamil Nadu Archaeology Minister, DMK"},
    text:{en:"Responds that history will not wait for petty politics and asks why the Union government is reluctant to accept that Tamil Nadu had an ancient civilisation."},
    sources:[H4_1.printShek]},
   {n:5,date:"2025-06-17",type:"event",person:"h4_asi",mentions:["h4_amarnath"],
    text:{en:"An official order moves Ramakrishna out of ASI headquarters in New Delhi to the National Mission on Monuments and Antiquities in Greater Noida. Deccan Herald reports it is his third transfer in nine months. The Union government later tells Parliament the transfers are routine."},
    sources:[H4_1.dtLs,H4_1.dhTransfer,H4_1.wireJul]},
   {n:6,date:"2025-06-18",type:"reaction",mentions:["stalin"],role:{en:"DMK"},
    text:{en:"The DMK, then in power in Tamil Nadu, says it will not let Parliament function unless the ASI releases the report, and holds a protest in Madurai. Deccan Herald reports that the AIADMK avoided a clear stand at the time, while the BJP backed the Centre's call for more evidence."},
    sources:[H4_1.printDmk,H4_1.dhParties]},
   {n:7,date:"2025-08-09",type:"event",person:"h4_asi",
    text:{en:"ThePrint reports that the ASI plans to put the report on its website as a soft copy, with questions from domain experts attached at the end, and that this would not be the final version. In Parliament, the Culture Minister had said experts wanted the period names changed and found the 8th to 5th century BCE dating not justified."},
    sources:[H4_1.printAug]},
   {n:8,date:"2025-12-19",type:"event",person:"h4_shekhawat",mentions:["h4_amarnath"],
    text:{en:"Shekhawat tells Parliament that publication is pending because the archaeologist has not responded. Days later the ASI's 114-page evaluation by a five-member committee becomes public; it calls key findings ambiguous and incomplete and asks for revised terms and more scientific analysis."},
    sources:[H4_1.tnmEval]},
   {n:9,date:"2026-02-03",type:"reaction",person:"h4_amarnath",role:{en:"Archaeologist, author of the report"},
    text:{en:"In a four-page note, rejects the ASI's evaluation as mechanical rather than factual and asks for the report to be released at once. He also suggests the evaluation may have been written with AI help, which the ASI has not accepted."},
    sources:[H4_1.dhNote]},
   {n:10,date:"2026-06-04",type:"reaction",person:"rajmohan",role:{en:"School Education and Archaeology Minister, TVK government"},
    text:{en:"Says the new TVK government will not compromise on Keeladi and will press the Union government to make the excavation reports public, adding that the TVK, DMK and AIADMK agree on this."},
    sources:[H4_1.wireTvk]},
   {n:11,date:"2026-06-24",type:"document",person:"h4_asi",mentions:["h4_ravikumar"],
    text:{en:"In a letter to VCK MP D. Ravikumar, ASI Director General Yadubir Singh Rawat says a five-member internal committee led by Joint Director General Nandini Bhattacharya Sahu will re-examine the report at the Keeladi site before it is published. The letter says deficiencies were pointed out to the author and not accepted."},
    sources:[H4_1.sfJun,H4_1.printJun,H4_1.etvJun]},
   {n:12,date:"2026-07-22",type:"event",
    text:{en:"Separately, the 11th phase of the Tamil Nadu Archaeology Department's own digging at Keeladi is reported to have found an industrial unit, three water management systems in one trench, gold items and ivory dice. The state has run the excavations since the fourth phase."},
    sources:[H4_1.dh11,H4_1.dhNote]},
   {n:13,date:"2026-08-23",type:"reaction",person:"h4_amarnath",role:{en:"Archaeologist, author of the report"},
    text:{en:"Says at an event in Thanjavur that he has already submitted the report and that public debate can begin only when the government releases it."},
    sources:[H4_1.dcAug]},
   {n:14,date:"2026-09-20",type:"reaction",person:"h4_shekhawat",role:{en:"Union Culture Minister, BJP"},
    text:{en:"Says the report is incomplete and cannot be published until it is scientifically validated, and that the Centre would gladly promote the findings once they pass that process. He accuses the previous DMK government of politicising the issue. As of the latest reports, the report remains unpublished."},
    sources:[H4_1.orgSep]}
  ],
  questions:[
   {status:"open",q:{en:"When will the ASI publish the Keeladi report, and in what form?"}},
   {status:"open",q:{en:"What did the ASI's on-site committee find, and will its findings be made public?"}},
   {status:"open",q:{en:"Will the Madras High Court's 2024 direction to publish the report be enforced?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-06-04",status:"pending",what:{en:"Press the Union government to make the Keeladi excavation reports public"},note:{en:"No published report as of the latest reports."}}
  ],
  documents:[
   {date:"2026-06-24",url:H4_1.sfJun.u,title:{en:"ASI letter on on-site review of the report (report by The South First)"}}
  ],
  related:[]
});

/* ---------- Story h4-2: NEET exemption ---------- */
var H4_2 = {
  c360Bill:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-govt-bring-bill-seeking-exemption-from-neet-today-says-cm-stalin/amp"},
  c360Gov:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-governor-rn-ravi-returns-govt-bill-seeking-neet-exemption-for-state-says-its-against-interest-of-rural-students/amp"},
  c360Again:{n:"Careers360",u:"https://news.careers360.com/neet-tamil-nadu-assembly-again-adopts-anti-neet-bill-bjp-stages-walks-out/amp"},
  fedApr:{n:"The Federal",u:"https://thefederal.com/category/states/south/tamil-nadu/tn-anti-neet-bill-declined-says-stalin-by-centre-180056"},
  scrollApr:{n:"Scroll",u:"https://scroll.in/latest/1081017/dark-chapter-in-federalism-says-cm-stalin-as-president-withholds-assent-to-tamil-nadus-neet-bill"},
  c360Meet:{n:"Careers360",u:"https://news.careers360.com/cm-mk-stalin-led-meet-decides-intensify-legal-fight-against-neet-aiadmk-bjp-boycott-deliberations/amp"},
  bbSuit:{n:"Bar & Bench",u:"https://www.barandbench.com/news/tamil-nadu-moves-supreme-court-after-president-withholds-assent-to-anti-neet-bill"},
  tnmSuit:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tn-moves-supreme-court-after-president-withholds-assent-to-anti-neet-bill"},
  orgRef:{n:"Organiser",u:"https://organiser.org/2025/11/21/326823/politics/tamil-nadu-supreme-court-answers-14-questions-on-articles-200-and-201-verdict-impacts-challenge-on-neet-bill/"},
  airCancel:{n:"News On AIR",u:"https://newsonair.gov.in/neet-under-graduate-exam-cancelled-over-paper-leak-allegations-cbi-probe-ordered/"},
  tnmReexam:{n:"The News Minute",u:"https://www.thenewsminute.com/news/neet-ug-2026-re-examination-scheduled-for-june-21-announces-nta"},
  tnmVijay:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/vijay-renews-demand-to-scrap-neet-after-2026-exam-cancellation"},
  printVijay:{n:"ThePrint",u:"https://theprint.in/india/neet-paper-leak-cancellation-proof-of-structural-flaws-abolish-test-says-tn-cm/2930402/"},
  btPradhan:{n:"Business Today",u:"https://www.businesstoday.in/india/story/dharmendra-pradhan-resigns-says-decision-taken-to-protect-students-future-amid-neet-row-545225-2026-07-25"},
  csrNirmal:{n:"The CSR Journal",u:"https://thecsrjournal.in/tn-minister-pradhans-exit-a-student-win-but-banning-neet-is-the-true-solution/"},
  printState:{n:"ThePrint",u:"https://theprint.in/india/education/why-tamil-nadus-ruling-tvk-wants-education-back-from-concurrent-to-state-list-amid-neet-row/2996155/"},
  dtStalin:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/wont-stop-until-centre-scraps-neet-asserts-dmk-chief-stalin"},
  aniRes:{n:"ANI",u:"https://aninews.in/news/national/politics/resolution-against-neet-exam-passed-in-tamil-nadu-assembly-dmk-aiadmk-support-move20260811133516/"},
  orgRes:{n:"Organiser",u:"https://organiser.org/2026/08/12/374698/bharat/tamil-nadu-tvk-govt-passes-assembly-resolution-urging-centre-to-abolish-neet-and-withdraw-proposed-fcra-amendment/"},
  dcNov:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/vijay-govt-firm-on-abolishing-neet-2001735"},
  c360Nov:{n:"Careers360",u:"https://news.careers360.com/nilekani-led-task-force-calls-on-cm-vijay-tamil-nadu-demands-scrapping-neet-ug-pg/amp"}
};
STORIES.push({
  id:"neet-exemption-tn", added:"2026-12-07", uid:"TN-2026-024", slug:"tamil-nadu-neet-exemption-bill", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"Tamil Nadu's suit in the Supreme Court against the President's refusal of assent is pending. The TVK government has also put its case to the Union task force on exam reforms."},
  title:{en:"NEET exemption: Tamil Nadu's long fight to admit medical students on Class 12 marks"},
  summary:{en:"Tamil Nadu wants to admit students to medical courses on Class 12 marks instead of the national NEET test, saying NEET hurts rural, Tamil-medium and poorer students. The Assembly passed an exemption bill in 2021 and again in 2022, but the President withheld assent in 2025, on the Union government's advice. The DMK government then filed a suit in the Supreme Court. After the NEET-UG 2026 exam was cancelled over an alleged paper leak, the new TVK government renewed the demand, and the Assembly unanimously asked the Centre to abolish NEET in August 2026, with only the BJP opposing. The Union government has not agreed to exempt the state."},
  updates:[
   {n:1,date:"2021-09-13",type:"event",person:"stalin",
    text:{en:"The Assembly passes the DMK government's bill to admit students to undergraduate medical courses on Class 12 marks, following a study by a committee led by retired judge A.K. Rajan."},
    sources:[H4_2.c360Bill,H4_2.bbSuit]},
   {n:2,date:"2022-02-08",type:"event",mentions:["h4_ravi"],
    text:{en:"After Governor R.N. Ravi returns the bill, saying it goes against the interest of rural students, the Assembly adopts it again. The BJP walks out. The bill is then sent to the President."},
    sources:[H4_2.c360Gov,H4_2.c360Again]},
   {n:3,date:"2025-04-04",type:"event",person:"stalin",mentions:["h4_murmu"],
    text:{en:"Chief Minister Stalin tells the Assembly that the Union government has declined consent and the President has withheld assent to the bill. He calls it a dark chapter in federalism and says the fight is not over."},
    sources:[H4_2.fedApr,H4_2.scrollApr]},
   {n:4,date:"2025-04-09",type:"event",person:"stalin",
    text:{en:"A meeting of legislature parties chaired by Stalin decides to step up the legal fight against NEET. The AIADMK and the BJP stay away from the meeting."},
    sources:[H4_2.c360Meet]},
   {n:5,date:"2025-11-15",type:"court",person:"sc",mentions:["h4_wilson"],
    text:{en:"Tamil Nadu files a suit in the Supreme Court asking it to declare the withholding of assent unconstitutional and to treat the bill as having received assent, or to send it back to the President. It says assent was refused on the Union government's advice without reasons. Senior Advocate P. Wilson appears for the state."},
    sources:[H4_2.bbSuit,H4_2.tnmSuit]},
   {n:6,date:"2025-11-20",type:"court",person:"sc",
    text:{en:"In its opinion on the President's reference, a five-judge bench rules out deemed assent and fixed timelines for the President and Governors. Organiser, which is critical of the state, says this makes the main relief in Tamil Nadu's NEET suit unlikely; the state has not withdrawn the suit."},
    sources:[H4_2.orgRef]},
   {n:7,date:"2026-05-12",type:"event",
    text:{en:"The NEET-UG 2026 exam, held on 3 May, is cancelled over alleged paper leak and a CBI probe is ordered. The National Testing Agency later fixes a re-exam for 21 June."},
    sources:[H4_2.airCancel,H4_2.tnmReexam]},
   {n:8,date:"2026-05-13",type:"reaction",person:"vijay",role:{en:"Chief Minister, TVK"},
    text:{en:"Says the cancellation shows serious structural flaws in NEET and asks the Union government to scrap it and let states fill their quota seats in MBBS, BDS and AYUSH courses on Class 12 marks."},
    sources:[H4_2.tnmVijay,H4_2.printVijay]},
   {n:9,date:"2026-07-25",type:"event",person:"h4_pradhan",mentions:["nirmal"],
    text:{en:"Union Education Minister Dharmendra Pradhan resigns amid the NEET protests, saying he is putting students first and citing the CBI probe and a move to a computer-based test. TVK minister Nirmal Kumar welcomes the exit but says only abolishing NEET will solve the problem. The TVK has also asked for education to be moved back to the State List, with a special concurrent list as an interim step."},
    sources:[H4_2.btPradhan,H4_2.csrNirmal,H4_2.printState]},
   {n:10,date:"2026-07-25",type:"reaction",person:"stalin",role:{en:"DMK president"},
    text:{en:"Says Pradhan's resignation is only the start and the DMK will keep opposing NEET until it is abolished."},
    sources:[H4_2.dtStalin]},
   {n:11,date:"2026-08-11",type:"event",person:"h4_arunraj",
    text:{en:"The Assembly passes a resolution moved by Health Minister K.G. Arunraj asking the Centre to abolish NEET and amend central laws so the state can admit students on Class 12 marks. The DMK, AIADMK, Congress, PMK, DMDK and Left parties support it."},
    sides:[{side:{en:"For the resolution"},text:{en:"Arunraj said NEET goes against social justice, equality and state rights. AIADMK MLA O.S. Manian said his party remains firmly against NEET."}},{side:{en:"BJP"},text:{en:"BJP MLA M. Bhojarajan argued that NEET gives students hope, suggested state-run coaching instead, and walked out without voting."}}],
    sources:[H4_2.aniRes,H4_2.orgRes]},
   {n:12,date:"2026-11-04",type:"event",person:"vijay",
    text:{en:"Meets the Union government's High-Level Task Force on Examination Reforms, chaired by Nandan Nilekani, and argues that Class 12 board marks should be the only basis for admission to professional and undergraduate courses. No decision on an exemption has been reported."},
    sources:[H4_2.dcNov,H4_2.c360Nov]}
  ],
  questions:[
   {status:"open",q:{en:"How will the Supreme Court deal with Tamil Nadu's suit after its opinion that there is no deemed assent?"}},
   {status:"open",q:{en:"Will the TVK government pass a fresh exemption bill, and would it face the same fate?"}},
   {status:"open",q:{en:"What will the Nilekani task force recommend on entrance exams?"}}
  ],
  promises:[
   {by:"vijay",announced:"2026-05-13",status:"pending",what:{en:"Get NEET abolished and medical admissions based on Class 12 marks"},note:{en:"Assembly resolution passed on 11 Aug 2026; the Union government has not agreed."}}
  ],
  documents:[
   {date:"2025-11-15",url:H4_2.bbSuit.u,title:{en:"Tamil Nadu's suit against withholding of assent (report by Bar & Bench)"}}
  ],
  related:[]
});

/* ---------- Story h4-3: The Governor and the state's bills ---------- */
var H4_3 = {
  scoSum:{n:"Supreme Court Observer",u:"https://www.scobserver.in/reports/pendency-of-bills-before-tamil-nadu-governor-judgement-summary/"},
  airJudg:{n:"News On AIR",u:"https://www.newsonair.gov.in/sc-tn-governor-r-n-ravi-acted-illegal-erroneous-on-re-adopted-bills/"},
  siasatStalin:{n:"Siasat",u:"https://www.siasat.com/stalin-hails-sc-verdict-on-guv-assent-to-bills-as-historic-3204621/amp/"},
  sfLeaders:{n:"The South First",u:"https://thesouthfirst.com/tamilnadu/leaders-hail-historic-sc-verdict-call-for-tn-governor-ravis-resignation-gets-louder"},
  tnmRef:{n:"The News Minute",u:"https://www.thenewsminute.com/amp/story/news/can-governors-delay-bills-indefinitely-president-murmu-asks-supreme-court-to-clarify"},
  airOpinion:{n:"News On AIR",u:"https://newsonair.gov.in/supreme-court-rules-no-timelines-for-governors-on-bills/"},
  fedOpinion:{n:"The Federal",u:"https://thefederal.com/the-federal-focus/president-governors-cant-sit-on-bills-indefinitely-but-timelines-cant-be-fixed-sc-217025"},
  printStalin:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-cm-stalin-says-no-rest-until-amending-constitution-to-fix-timelines-for-governors/2789152"},
  onmWalk:{n:"Onmanorama",u:"https://www.onmanorama.com/news/india/2026/01/20/tamil-nadu-assembly-session-national-anthem-row-governor-skips-house.html"},
  scrollWalk:{n:"Scroll",u:"https://scroll.in/latest/1090107/tamil-nadu-governor-walks-out-assembly-alleges-his-mic-was-switched-off"},
  printMeet:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-cm-vijay-calls-on-governor-arlekar/3073165/"},
  dtMinisters:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tvk-congress-ministers-urge-tn-guv-to-clear-pending-prosecution-cases-against-dmk-leaders"},
  dtMadurai:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/tn-governor-arlekars-madurai-review-kicks-up-overreach-storm"},
  printAssent:{n:"ThePrint (PTI)",u:"https://theprint.in/india/tn-guv-gives-assent-to-12-bills/3046794/"},
  dcVarsity:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/governor-refers-bill-on-varsities-to-president-1988657"}
};
STORIES.push({
  id:"tn-governor-bills", added:"2026-12-07", uid:"TN-2026-025", slug:"tamil-nadu-governor-bills-assent-dispute", scope:"tn", district:"statewide", status:"ongoing",
  nextStepText:{en:"The Private Universities (Amendment) Bill 2026 awaits the President's decision. No fresh dispute over bills has been reported under the TVK government."},
  title:{en:"The Governor and Tamil Nadu's bills: from a Supreme Court battle to quick assent"},
  summary:{en:"Under the DMK government, Governor R.N. Ravi held back many bills passed by the Assembly, and the state went to the Supreme Court. On 8 April 2025 the court held that his handling of 10 bills was illegal and treated them as having received assent. The President then asked the court for its opinion, and in November 2025 a five-judge bench said courts cannot fix timelines or grant deemed assent, though Governors cannot sit on bills indefinitely. Rajendra Arlekar became Governor in March 2026, and after the TVK government took office he assented to 12 of its first 13 bills within days. Some friction remains, such as over his review meeting with officials in Madurai."},
  updates:[
   {n:1,date:"2023-11-20",type:"court",person:"sc",mentions:["h4_ravi"],
    text:{en:"In the state's petition filed on 31 October 2023, the Supreme Court is told that the Governor has withheld assent to 10 bills. The Assembly had re-passed them in a special sitting, and the Governor then reserved them for the President. On 10 November the court had called the delay a matter of serious concern."},
    sources:[H4_3.scoSum]},
   {n:2,date:"2025-04-08",type:"court",person:"sc",mentions:["h4_ravi"],
    text:{en:"Justices J.B. Pardiwala and R. Mahadevan hold that the Governor's withholding of the 10 re-passed bills and reserving them for the President was illegal. Using Article 142, they treat the bills as having received assent, and set time limits for Governors and a three-month period for the President to decide reserved bills."},
    sources:[H4_3.scoSum,H4_3.airJudg]},
   {n:3,date:"2025-04-08",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Calls the verdict historic and a victory for all state governments. Several parties renew calls for the Governor to resign."},
    sources:[H4_3.siasatStalin,H4_3.sfLeaders]},
   {n:4,date:"2025-05-13",type:"document",person:"h4_murmu",
    text:{en:"Acting on the Union government's advice, the President refers 14 questions to the Supreme Court under Article 143, including whether courts can set timelines for Governors and the President when the Constitution sets none."},
    sources:[H4_3.tnmRef]},
   {n:5,date:"2025-11-20",type:"court",person:"sc",
    text:{en:"A five-judge bench says courts cannot impose timelines on Governors or the President and there is no deemed assent. It also says Governors cannot delay bills indefinitely, and courts may step in on prolonged, unexplained inaction."},
    sources:[H4_3.airOpinion,H4_3.fedOpinion]},
   {n:6,date:"2025-11-21",type:"reaction",person:"stalin",mentions:["h4_wilson"],role:{en:"Chief Minister, DMK"},
    text:{en:"Says there will be no rest until the Constitution is amended to fix timelines for Governors, and that the opinion does not affect the April 2025 judgment. DMK MP P. Wilson says the opinion is advisory and not a binding judgment."},
    sources:[H4_3.printStalin]},
   {n:7,date:"2026-01-20",type:"event",person:"h4_ravi",mentions:["stalin"],
    text:{en:"Governor Ravi leaves the Assembly without reading the customary address for the fourth year running, citing disrespect to the national anthem and saying his microphone was switched off. The DMK government calls it an insult to the House."},
    sources:[H4_3.onmWalk,H4_3.scrollWalk]},
   {n:8,date:"2026-03-12",type:"event",person:"arlekar",
    text:{en:"Rajendra Arlekar, then Governor of Kerala, is sworn in as Governor of Tamil Nadu, succeeding Ravi, ahead of the Assembly election."},
    sources:[H4_3.printMeet]},
   {n:9,date:"2026-07-02",type:"event",person:"arlekar",
    text:{en:"Chairs a review meeting with senior Madurai officials on schemes, health and policing, and says at a college event that Lok Bhavan would step in if no one restores the Vaigai river. Critics, including Madurai MP S. Venkatesan of the CPI(M), say this strays into the elected government's domain. Lok Bhavan had earlier described visits by TVK ministers seeking sanction to prosecute former DMK ministers as courtesy calls."},
    sources:[H4_3.dtMadurai,H4_3.dtMinisters]},
   {n:10,date:"2026-09-18",type:"event",person:"arlekar",mentions:["vijay"],
    text:{en:"The Governor assents to 12 of the 13 bills passed in the TVK government's first session, which ended on 8 September. He reserves the Tamil Nadu Private Universities (Amendment) Bill 2026, which relaxes land rules for private universities, for the President."},
    sources:[H4_3.printAssent,H4_3.dcVarsity]},
   {n:11,date:"2026-10-15",type:"event",person:"vijay",mentions:["arlekar"],
    text:{en:"Chief Minister Vijay calls on Governor Arlekar at Lok Bhavan. Arlekar's charge is now limited to Tamil Nadu after a new Governor was named for Kerala on 12 October."},
    sources:[H4_3.printMeet]}
  ],
  questions:[
   {status:"open",q:{en:"Will the President clear the Private Universities (Amendment) Bill 2026?"}},
   {status:"open",q:{en:"Will the Centre appoint a full-time Governor for Tamil Nadu, and will relations stay smooth?"}},
   {status:"open",q:{en:"Will Parliament take up any constitutional change to fix timelines for Governors, as the DMK demands?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-04-08",url:H4_3.scoSum.u,title:{en:"Supreme Court judgment summary (Supreme Court Observer)"}}
  ],
  related:[]
});

/* ---------- Story h4-4: Three-language policy and Samagra Shiksha funds ---------- */
var H4_4 = {
  airLetter:{n:"News On AIR",u:"https://www.newsonair.gov.in/dharmendra-pradhan-urges-tamil-nadu-cm-to-sign-mou-for-pm-shri-scheme"},
  printLs:{n:"ThePrint (PTI)",u:"https://theprint.in/india/lok-sabha-union-minister-pradhan-accuses-tn-govt-of-u-turn-on-nep-dmk-protests/2541737"},
  c360Unciv:{n:"Careers360",u:"https://news.careers360.com/pm-shri-nep-education-minister-dharmendra-pradhan-tamil-nadu-mp-uncivilised-dmk-kanimozhi-lok-sabha-parliament/amp"},
  bsStalin:{n:"Business Standard",u:"https://www.business-standard.com/politics/tn-cm-slams-pradhan-for-arrogance-tells-him-to-control-his-tongue-125031000982_1.html"},
  lcSuit:{n:"Law Chakra",u:"https://lawchakra.in/supreme-court/tamil-nadu-moves-supreme-court-nep/"},
  dhUrgent:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fsc-refuses-urgent-listing-of-tns-plea-accusing-centre-of-withholding-funds-under-samagra-shikhsa-scheme-3577381"},
  fedRte:{n:"The Federal",u:"https://thefederal.com/the-federal-focus/tamil-nadu-rte-nep-2020-209685"},
  tnmNotice:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sc-asks-centre-to-respond-to-tamil-nadus-plea-seeking-release-of-samagra-shiksha-funds"},
  dtNotice:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/samagara-shikksha-respond-to-tns-plea-for-funds-centre-told-853199"},
  c360Four:{n:"Careers360",u:"https://news.careers360.com/tamil-nadu-ssa-4-percent-funds-allocated-in-2025-26-samagra-shiksha-abhiyan-lok-sabha-education-ministry"},
  tnmTvk:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/tvk-govt-rules-out-shift-from-tamil-nadus-two-language-formula"},
  wireTvk:{n:"The Wire",u:"https://m.thewire.in/article/education/union-govt-stalls-rs-3500-crore-for-two-years-but-tamil-nadu-holds-firm-on-two-language-policy"},
  dcDeny:{n:"Deccan Chronicle",u:"https://www.deccanchronicle.com/southern-states/tamil-nadu/tamil-nadu-centre-denies-withholding-samagra-shiksha-funds-in-full-1972514"},
  c360Jul:{n:"Careers360",u:"https://news.careers360.com/samagra-shiksha-abhiyan-ssa-pm-shri-funds-held-states-school-education-ministry-5-yrs-2025-26-ncert-tamil-nadu-kerala-west-bengal"},
  khaleej:{n:"Khaleej Times",u:"https://www.khaleejtimes.com/world/asia/india-new-education-minister-pralhad-joshi-neet-protests"},
  deatCong:{n:"Deatomize (summary of The Hindu)",u:"https://portal.deatomize.com/language-news/congress-ties-tn-fund-freeze-to-three-language-policy-row"}
};
STORIES.push({
  id:"samagra-shiksha-funds", added:"2026-12-07", uid:"TN-2026-026", slug:"samagra-shiksha-funds-three-language-policy", scope:"tn", district:"statewide", status:"court", court:"sc",
  nextStepText:{en:"Supreme Court: Tamil Nadu's suit for release of Samagra Shiksha funds and its plea for interim release are pending. No hearing date reported."},
  title:{en:"Samagra Shiksha funds: the school money held up over PM SHRI and three languages"},
  summary:{en:"Samagra Shiksha is the main central scheme for school education, with the Union government paying 60 percent. The Centre has linked release of the money to states signing an agreement to join PM SHRI schools under the National Education Policy, which Tamil Nadu has refused, saying it would mean a three-language formula and Hindi. Tamil Nadu says over Rs 2,000 crore a year has been held back since 2024-25 and has sued in the Supreme Court. The Centre says it has not withheld funds in full and released about Rs 714 crore for the RTE part after a court case. The new TVK government has kept the two-language policy, and the main funds have not been released as of the latest reports."},
  updates:[
   {n:1,date:"2024-08-30",type:"document",person:"h4_pradhan",mentions:["stalin"],
    text:{en:"Union Education Minister Dharmendra Pradhan writes to Chief Minister Stalin urging the state to sign the PM SHRI agreement. The state had asked on 6 July 2024 to change a clause in the draft agreement; no deal was reached."},
    sources:[H4_4.airLetter,H4_4.lcSuit]},
   {n:2,date:"2025-03-10",type:"reaction",person:"h4_pradhan",role:{en:"Union Education Minister, BJP"},
    text:{en:"Tells the Lok Sabha that Tamil Nadu had agreed to sign the PM SHRI agreement and then backed out, and that the DMK is harming students' future. DMK MPs protest and the House is disrupted; he later withdraws the word uncivilised, which he had used for Tamil Nadu MPs."},
    sources:[H4_4.printLs,H4_4.c360Unciv]},
   {n:3,date:"2025-03-10",type:"reaction",person:"stalin",role:{en:"Chief Minister, DMK"},
    text:{en:"Accuses Pradhan of arrogance and tells him to control his tongue, as the state keeps its refusal to sign the PM SHRI agreement."},
    sources:[H4_4.bsStalin]},
   {n:4,date:"2025-06-09",type:"court",person:"sc",mentions:["h4_wilson"],
    text:{en:"The Supreme Court declines to list urgently the state's suit, filed in May under Article 131, which seeks Rs 2,291.30 crore with interest and a declaration that NEP and PM SHRI do not bind the state without its agreement. The court says it can be heard after the summer break."},
    sources:[H4_4.dhUrgent,H4_4.lcSuit]},
   {n:5,date:"2025-10-02",type:"event",
    text:{en:"After the Supreme Court issued notice on the state's appeal over RTE reimbursements, the Centre agrees to release about Rs 700 crore for the RTE component of Samagra Shiksha for 2024-25 and 2025-26. Tamil Nadu restarts RTE admissions."},
    sources:[H4_4.fedRte]},
   {n:6,date:"2025-11-14",type:"court",person:"sc",
    text:{en:"The Supreme Court asks the Union government to file its written statement within eight weeks, and says the state's plea for interim release of Rs 2,151.59 crore will be listed after three weeks. The state says the money was withheld only because Hindi is not compulsory in its schools."},
    sources:[H4_4.tnmNotice,H4_4.dtNotice]},
   {n:7,date:"2025-12-03",type:"document",
    text:{en:"Figures given in the Lok Sabha show that of Rs 1,896.42 crore allocated for Tamil Nadu for 2025-26, only Rs 87.79 crore had been released by then."},
    sources:[H4_4.c360Four]},
   {n:8,date:"2026-05-19",type:"reaction",person:"rajmohan",role:{en:"School Education Minister, TVK government"},
    text:{en:"After his first review meeting, says the two-language policy of Tamil and English will continue and the TVK government will not yield to indirect pressure. He says the state will study PM SHRI's conditions before deciding, and that the funds not received for two years are a huge loss for students."},
    sources:[H4_4.tnmTvk,H4_4.wireTvk]},
   {n:9,date:"2026-07-20",type:"reaction",person:"h4_chaudhary",role:{en:"Union Minister of State for Education"},
    text:{en:"Replying to DMK MP Dayanidhi Maran, denies that Rs 3,284 crore has been withheld for not implementing NEP. He says Rs 713.99 crore was released under the RTE component, Rs 624.19 crore is approved for 2026-27, and Tamil Nadu is the only state yet to sign the PM SHRI agreement. He says releases depend on scheme norms such as utilisation certificates."},
    sources:[H4_4.dcDeny,H4_4.c360Jul]},
   {n:10,date:"2026-08-27",type:"reaction",role:{en:"Tamil Nadu Congress"},
    text:{en:"The Tamil Nadu Congress president writes to the new Union Education Minister, Pralhad Joshi, who replaced Pradhan in July, asking for unconditional release of pending funds. He says Rs 5,109 crore has been held back over three years, citing state figures; this has not been independently checked."},
    sources:[H4_4.deatCong,H4_4.khaleej]}
  ],
  questions:[
   {status:"open",q:{en:"Has the Union government filed its reply in the Supreme Court, and when will the plea for interim release be heard?"}},
   {status:"open",q:{en:"Will the TVK government sign the PM SHRI agreement on any terms, or keep refusing?"}},
   {status:"open",q:{en:"How much of the Samagra Shiksha money for 2024-25 to 2026-27 has actually reached Tamil Nadu?"}}
  ],
  promises:[
   {by:"rajmohan",announced:"2026-05-19",status:"pending",what:{en:"Keep the two-language policy and not yield to pressure over funds"},note:{en:"Policy unchanged as of the latest reports."}}
  ],
  documents:[
   {date:"2025-11-14",url:H4_4.tnmNotice.u,title:{en:"Supreme Court order seeking the Centre's reply (report by The News Minute)"}}
  ],
  related:[]
});

/* ---------- Story h4-5: Mekedatu dam ---------- */
var H4_5 = {
  llSc:{n:"LiveLaw",u:"https://www.livelaw.in/top-stories/supreme-court-rejects-tamil-nadus-plea-against-mekadatu-dam-proposal-in-karnataka-as-premature-cauvery-309789"},
  tnmSc:{n:"The News Minute",u:"https://www.thenewsminute.com/tamil-nadu/sc-refuses-to-entertain-tamil-nadus-plea-against-karnatakas-mekedatu-dam-project"},
  dhDpr:{n:"Deccan Herald",u:"https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fkarnataka-government-to-submit-new-dpr-on-mekedatu-to-water-commission-3802569"},
  itvMay:{n:"India TV",u:"https://www.indiatvnews.com/tamil-nadu/news-vijay-writes-to-pm-modi-over-mekedatu-dam-construction-what-is-this-dispute-between-tamil-nadu-karnataka-2026-05-26-1042539"},
  nmNov:{n:"The NewsMill",u:"https://thenewsmill.com/2026/11/tamil-nadu-submits-memorandum-to-centre-opposing-karnatakas-mekedatu-dam-project/"},
  salarRes:{n:"Salar News",u:"https://salarnews.in/national-news/details/49356"},
  etvNov:{n:"ETV Bharat",u:"https://www.etvbharat.com/en/bharat/in-letter-to-pm-modi-on-mekedatu-dam-vijay-insists-no-approval-without-consent-of-cauvery-co-basin-states-enn26110704525"},
  snxSep:{n:"Social News XYZ (IANS)",u:"https://www.socialnews.xyz/2026/09/28/karnataka-govt-seeks-early-clearance-for-mekedatu-project/"},
  nmKar:{n:"The NewsMill",u:"https://thenewsmill.com/2026/11/karnataka-cm-seeks-centres-clearance-for-mekedatu-and-withdrawal-of-kasturirangan-report/"},
  dtEps:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu/edappadi-k-palaniswami-urges-cm-vijay-to-raise-mekedatu-issue-with-congress-high-command-during-delhi-visit"},
  aniNov:{n:"ANI",u:"https://aninews.in/news/national/politics/tamil-nadu-urges-centre-not-to-grant-any-approval-for-karnataka8217s-mekedatu-dam-project20261118184508/"}
};
STORIES.push({
  id:"mekedatu-dam", added:"2026-12-07", uid:"TN-2026-027", slug:"mekedatu-dam-cauvery-dispute", scope:"tn", district:"statewide", status:"ongoing",
  nextStepText:{en:"The Central Water Commission is appraising Karnataka's detailed project report, submitted on 13 August 2026. Tamil Nadu's cases before the National Green Tribunal and the Supreme Court are pending."},
  title:{en:"Mekedatu dam: Karnataka seeks clearance, Tamil Nadu asks the Centre to say no"},
  summary:{en:"Karnataka plans a Rs 16,745 crore reservoir at Mekedatu on the Cauvery near the Tamil Nadu border, to store 67.16 TMC of water, supply drinking water to Bengaluru and generate 400 MW of power. Tamil Nadu says it would hold back water due to the state under the Cauvery tribunal award and the Supreme Court's 2018 judgment, and that no project should go ahead without the consent of all basin states. In November 2025 the Supreme Court called Tamil Nadu's challenge premature, since only permission to prepare a project report had been given. Karnataka submitted a fresh report to the Central Water Commission in August 2026. No approval for the dam has been reported, and the TVK government, the DMK and the AIADMK all oppose it."},
  updates:[
   {n:1,date:"2025-11-13",type:"court",person:"sc",
    text:{en:"A bench led by Chief Justice B.R. Gavai declines Tamil Nadu's pleas against the Central Water Commission's 2018 permission to prepare a project report, calling them premature. It says expert bodies, including the Cauvery Water Management Authority, must examine the report first, and Tamil Nadu may challenge any approval. It warns Karnataka to keep releasing water as directed."},
    sides:[{side:{en:"Tamil Nadu"},text:{en:"Said the reservoir, upstream of the Biligundlu measuring point, would harm delta farmers and water releases."}},{side:{en:"Karnataka"},text:{en:"Said the 2018 judgment does not bar the project if it delivers 177.25 TMC to Tamil Nadu and gets the required permissions."}}],
    sources:[H4_5.llSc,H4_5.tnmSc]},
   {n:2,date:"2025-11-19",type:"reaction",person:"h4_dks",role:{en:"Deputy Chief Minister of Karnataka, Congress"},
    text:{en:"Says Karnataka will prepare a new project report for the Central Water Commission, as the earlier one was rejected, and will set up a project office in Ramanagara."},
    sources:[H4_5.dhDpr]},
   {n:3,date:"2026-05-26",type:"document",person:"vijay",mentions:["modi"],
    text:{en:"Writes to Prime Minister Modi asking that the Jal Shakti Ministry and the Central Water Commission reject Karnataka's project report and that Karnataka not start any project without the consent of the other basin states. The letter follows Shivakumar's remark that work would begin once the revised report is cleared."},
    sources:[H4_5.itvMay]},
   {n:4,date:"2026-05-27",type:"court",
    text:{en:"Tamil Nadu files an application before the National Green Tribunal against the project."},
    sources:[H4_5.nmNov,H4_5.etvNov]},
   {n:5,date:"2026-06-19",type:"event",person:"vijay",mentions:["udhay","eps"],
    text:{en:"The Assembly unanimously passes a resolution moved by Chief Minister Vijay opposing any approval for the dam."},
    sides:[{side:{en:"DMK"},text:{en:"Leader of the Opposition Udhayanidhi Stalin backs it, asks that the issue be treated as a new dispute with a new tribunal, and seeks an all-party delegation to the Centre."}},{side:{en:"AIADMK"},text:{en:"Edappadi K. Palaniswami backs it and says his party will support all legal steps to stop the project."}},{side:{en:"Congress"},text:{en:"Supports the resolution in Tamil Nadu, while the Congress government in Karnataka pushes the project."}}],
    sources:[H4_5.salarRes]},
   {n:6,date:"2026-08-03",type:"court",person:"sc",
    text:{en:"Tamil Nadu files a writ petition in the Supreme Court seeking withdrawal of the Jal Shakti Ministry's December 2025 guidelines on project reports for Cauvery irrigation projects."},
    sources:[H4_5.nmNov,H4_5.etvNov]},
   {n:7,date:"2026-08-13",type:"document",person:"h4_cwc",
    text:{en:"Karnataka submits the detailed project report, with a compliance report, to the Central Water Commission, which begins appraising it."},
    sources:[H4_5.snxSep]},
   {n:8,date:"2026-09-28",type:"event",person:"h4_dks",mentions:["h4_patil"],
    text:{en:"Now Karnataka Chief Minister, Shivakumar hands Union Jal Shakti Minister C.R. Patil a letter asking for quick appraisal and clearance of the Rs 16,745 crore project, citing drinking water, irrigation and drought needs."},
    sources:[H4_5.snxSep]},
   {n:9,date:"2026-11-07",type:"document",person:"vijay",mentions:["modi"],
    text:{en:"Writes again to the Prime Minister, after reports that Karnataka's Chief Minister met Union ministries and that a central team visited the dam site. He calls any review of the report without Tamil Nadu's consent inappropriate and asks that no approval be given unless it fits the tribunal award and the Supreme Court judgment."},
    sources:[H4_5.etvNov]},
   {n:10,date:"2026-11-13",type:"reaction",person:"h4_dks",role:{en:"Chief Minister of Karnataka, Congress"},
    text:{en:"At an event in Mysuru attended by Prime Minister Modi, urges the Centre to speed up pending clearances for the drinking water project, saying the Supreme Court has already backed it."},
    sources:[H4_5.nmKar]},
   {n:11,date:"2026-11-15",type:"reaction",person:"eps",role:{en:"AIADMK general secretary"},
    text:{en:"Urges Vijay to raise Mekedatu with the Congress leadership during his Delhi visit, saying Karnataka's claims that it can build the dam without permission could harm delta farming and drinking water."},
    sources:[H4_5.dtEps]},
   {n:12,date:"2026-11-18",type:"event",person:"h4_anand",mentions:["h4_patil","aadhav"],
    text:{en:"Water Resources Minister N. Anand gives Patil a memorandum asking the Centre not to consider Karnataka's report and to tell Karnataka not to start any new Cauvery project without all basin states' consent. Minister Aadhav Arjuna says Patil assured them no decision would be taken on the report; the Union ministry has not publicly confirmed this. No approval for the dam has been reported."},
    sources:[H4_5.nmNov,H4_5.aniNov]}
  ],
  questions:[
   {status:"open",q:{en:"Will the Central Water Commission and the Cauvery Water Management Authority clear Karnataka's report?"}},
   {status:"open",q:{en:"What will the National Green Tribunal and the Supreme Court decide on Tamil Nadu's pending cases?"}},
   {status:"open",q:{en:"Will the Union government take a public position on the dam?"}}
  ],
  promises:[],
  documents:[
   {date:"2025-11-13",url:H4_5.llSc.u,title:{en:"Supreme Court order on Tamil Nadu's Mekedatu pleas (report by LiveLaw)"}}
  ],
  related:[]
});
