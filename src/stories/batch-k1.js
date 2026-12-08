/* First researched batch from the Coming Up list.
   Checked through 9 December 2026. Shortlist numbers are editorial references,
   not permanent story IDs. Each page keeps its own UID and canonical slug. */

var COMING_UP_S1 = {
  tvkManifesto:{n:"TVK / official manifesto",u:"https://tvkvijay.com/en/manifesto"},
  tvkLaunch:{n:"TNTrack — Tamil Nadu DIPR Press Release No. 002 (10 May 2026)",u:"https://tntrack.org/activities/a28/"},
  tvkVetri:{n:"TNTrack — Tamil Nadu Legislative Assembly Release No. 14 (24 August 2026)",u:"https://tntrack.org/activities/a851/"},
  tvkLaunchVetri:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Oct/02/cm-vijay-launches-expanded-vettri-payanam-scheme-84-lakh-women-to-benefit-daily"},
  tvkTracker:{n:"TNTrack — 2026 manifesto ledger (third-party classification)",u:"https://tntrack.org/ta/manifesto/"},
  magBudget:{n:"Tamil Nadu Budget 2025–26",u:"https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf"},
  magNov:{n:"Tamil Nadu DIPR Press Release No. 1088 (18 November 2026), reproduced by TNTrack",u:"https://tntrack.org/ta/activities/a1383/"},
  magNews:{n:"DT Next",u:"https://www.dtnext.in/news/tamilnadu"},
  whitePaper:{n:"White Paper on the Fiscal Management of Tamil Nadu (2026)",u:"https://maha0001.github.io/tn-fiscal-whitepaper-2026/TN_White_Paper_English-2026.pdf"},
  governor:{n:"Tamil Nadu Governor's Address to the 17th Legislative Assembly (18 June 2026)",u:"https://cms.neva.gov.in/NeVA/TN/FileStructures/Notices/33fa1a90-953c-4cd9-8c74-c8c810315571.pdf#page=35"},
  budgetDate:{n:"Tamil Nadu Legislative Assembly — Budget presentation record",u:"https://tnla.neva.gov.in/"},
  prsBudget:{n:"PRS Legislative Research — Tamil Nadu Budget Analysis 2026–27",u:"https://prsindia.org/budgets/states/tamil-nadu-budget-analysis-2026-27"},
  nfprc:{n:"NFPRC Foundation — Tamil Nadu Revised Budget Analysis 2026–27",u:"https://nfprc.org/publications/tamil-nadu-revised-budget-analysis-2026-27.html"},
  hcOrder:{n:"Madras High Court order in Crl.OP(MD) No.11066 of 2026 (10 November 2026)",u:"https://www.livelaw.in/pdf_upload/2026/11/10/shahul-hameed-v-state-of-tn-710759.pdf"},
  hcReport:{n:"LiveLaw — 2,423 corruption cases pending; High Court asks State to examine special courts (10 November 2026)",u:"https://www.livelaw.in/high-court/madras-high-court/madras-high-court-corruption-cases-pending-state-setup-special-courts-558032"},
  nieCourts:{n:"The New Indian Express — High Court asks State to consider special courts (13 November 2026)",u:"https://www.newindianexpress.com/states/tamil-nadu/2026/Nov/13/consider-setting-up-special-courts-to-try-corruption-cases-across-tn-hc"},
  dvac:{n:"Tamil Nadu Directorate of Vigilance and Anti-Corruption — official press releases",u:"https://www.dvac.tn.gov.in/Press_Release_tm.html"}
};

STORIES.push({
  id:"tvk-election-promises",
  added:"2026-12-09",
  uid:"TN-2026-043",
  slug:"tvk-government-election-promises-implementation-tracker",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"TVK government's election promises: what has been implemented?"},
  summary:{en:"Tamilaga Vettri Kazhagam released its 2026 Assembly election manifesto on 16 April. After taking office in May, the new government began issuing orders and later announced and launched schemes linked to the manifesto. This tracker follows the commitments against government orders, budget allocations and evidence of delivery. A promise is not counted as fulfilled merely because it has been announced, renamed or given a budget line."},
  notice:{en:"The party manifesto is the primary record of what was promised. Third-party websites divide the manifesto into different numbers of individual commitments; those counts are editorial classifications, not an official government total. This page records developments that can be tied to dated primary documents. It does not yet claim to have classified every manifesto sentence. Status labels will be assigned promise by promise only when there is evidence of implementation, not just an announcement."},
  nextStepText:{en:"The next step is a complete promise-by-promise ledger linked to the original manifesto, each relevant Government Order, budget provision and delivery evidence. The government should also publish implementation rules, eligibility conditions, expenditure and beneficiary data for major schemes."},
  updates:[
    {n:1,date:"2026-04-16",type:"document",
      text:{en:"TVK released its 2026 Assembly election manifesto. The party's official manifesto is the baseline for this tracker. Media summaries highlight commitments including monthly assistance for homemakers, free LPG cylinders, free electricity, employment support and expanded welfare programmes; the exact wording and conditions must be taken from the manifesto itself."},
      sources:[COMING_UP_S1.tvkManifesto]},
    {n:2,date:"2026-05-10",type:"document",
      text:{en:"After taking office, Chief Minister C. Joseph Vijay signed three Government Order files that the government described as implementing manifesto commitments. The press release listed free electricity support for eligible domestic consumers, a statewide Singa Penn special task force for women's safety and 65 Anti-Narcotic Task Force police stations. The announcement establishes that orders were signed; implementation, staffing, coverage and outcomes require separate evidence."},
      sources:[COMING_UP_S1.tvkLaunch]},
    {n:3,date:"2026-08-24",type:"document",
      text:{en:"The Chief Minister announced the Vettri Payanam expansion in the Legislative Assembly under Rule 110, extending free travel for women and transgender passengers to additional categories of government buses from 2 October. The government estimated an annual cost of about ₹6,000 crore. At this stage it was an announced future expansion, not yet an operating scheme."},
      sources:[COMING_UP_S1.tvkVetri]},
    {n:4,date:"2026-10-02",type:"event",
      text:{en:"The expanded Vettri Payanam scheme was launched. The New Indian Express reported that the expansion covered Express, Limited Stop, Deluxe, Mofussil Ordinary and Ghat Ordinary services, with about 12,692 buses included and an expected daily reach of around 84.32 lakh women. These are launch-period government estimates, not an independently audited count of unique beneficiaries."},
      sources:[COMING_UP_S1.tvkLaunchVetri,COMING_UP_S1.tvkVetri]},
    {n:5,date:"2026-12-09",type:"document",
      text:{en:"A third-party public ledger, TNTrack, lists and classifies manifesto commitments by reported status. Its count and labels are useful leads for further checking, but they are not an official government audit. 1value will not adopt a completion percentage from a third-party tracker without checking the underlying Government Orders and delivery records."},
      sources:[COMING_UP_S1.tvkTracker]}
  ],
  questions:[
    {status:"open",q:{en:"What is the complete, exact list of manifesto commitments, and how should compound promises be counted without inflating or understating the total?"}},
    {status:"open",q:{en:"For each commitment, has a Government Order been issued, have rules and eligibility criteria been published, and has delivery actually begun?"}},
    {status:"open",q:{en:"Which promises have measurable outcomes, such as beneficiaries served, jobs created, payments made or services delivered, rather than only a budget allocation?"}},
    {status:"open",q:{en:"Has the government formally withdrawn, reduced or materially changed any manifesto commitment? If so, where is that decision recorded?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"magalir-urimai-thogai",
  added:"2026-12-09",
  uid:"TN-2026-044",
  slug:"magalir-urimai-thogai-monthly-payment-beneficiaries",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"Magalir Urimai Thogai: monthly payments, eligibility and coverage"},
  summary:{en:"Tamil Nadu's Magalir Urimai Thogai scheme provides eligible women with ₹1,000 a month. The scheme began in September 2023 and continued under the government that took office in May 2026. The latest official clarification located for this tracker says the November 2026 instalment was credited to 1,29,97,568 beneficiaries. This is a separate existing scheme; it should not be confused with TVK's manifesto promise of ₹2,500 a month for homemakers."},
  notice:{en:"The number of payments or beneficiary bank accounts is not necessarily the number of unique women who have received the scheme over its lifetime. Government statements describe current enrolled beneficiaries and routine eligibility verification. The official clarification disputes reports of mass removal among Phase 2 beneficiaries; this page records that as the department's position, not as an independently audited finding."},
  nextStepText:{en:"The next evidence needed is a month-by-month official beneficiary series, district-wise additions and removals, reasons for ineligibility, rejected-application appeals, payment failures and audited expenditure. The ₹1,000 scheme must be tracked separately from the manifesto's proposed ₹2,500 scheme."},
  updates:[
    {n:1,date:"2023-09-15",type:"event",
      text:{en:"Tamil Nadu launched Magalir Urimai Thogai, providing eligible women with monthly assistance of ₹1,000. The programme was introduced by the previous state government and became a major recurring welfare transfer."},
      sources:[COMING_UP_S1.magBudget]},
    {n:2,date:"2025-03-14",type:"document",
      text:{en:"The Tamil Nadu Budget for 2025–26 recorded the scheme's ₹1,000 monthly benefit and an allocation of ₹13,807 crore, with the government reporting approximately 1.15 crore beneficiaries. A budget allocation is not the same as audited final expenditure."},
      sources:[COMING_UP_S1.magBudget]},
    {n:3,date:"2026-11-14",type:"document",
      text:{en:"The Social Security Scheme Directorate said the November 2026 instalment of ₹1,000 was credited on 14 November to 1,29,97,568 beneficiaries. The date was one day earlier than the usual 15th-of-the-month schedule."},
      sources:[COMING_UP_S1.magNov]},
    {n:4,date:"2026-11-18",type:"reaction",
      text:{en:"In Press Release No. 1088, the Directorate rejected reports that about half of the 17 lakh Phase 2 beneficiaries had been removed. It said no mass removal drive had taken place and that routine monthly cross-checks apply to all beneficiaries, including those who have died, become ineligible or opted out. This is the department's official account; beneficiary-level data and an independent audit were not included in the release."},
      sources:[COMING_UP_S1.magNov]}
  ],
  questions:[
    {status:"open",q:{en:"How many women received the ₹1,000 payment in each month since the scheme began, and how many were added, removed or reinstated?"}},
    {status:"open",q:{en:"What are the district-wise reasons for rejected applications and removals, and what appeal or grievance process is available?"}},
    {status:"open",q:{en:"How much was actually spent each year, compared with the budget allocation, and were all eligible payments made on time?"}},
    {status:"open",q:{en:"How will the existing ₹1,000 scheme relate to the separate manifesto commitment of ₹2,500 per month for homemakers? Has the latter been formally approved and funded?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tamil-nadu-state-debt",
  added:"2026-12-09",
  uid:"TN-2026-045",
  slug:"tamil-nadu-debt-white-paper-budget-liabilities",
  scope:"tn",
  district:"statewide",
  status:"ongoing",
  title:{en:"Tamil Nadu's debt: what the White Paper and budgets show"},
  summary:{en:"Tamil Nadu's 2026 White Paper on fiscal management said the State's direct outstanding debt had reached about ₹10 lakh crore by 31 March 2026, nearly double the ₹5.13 lakh crore recorded on 1 April 2021. It also highlighted interest payments and the revenue deficit. A broader figure of about ₹13.18 lakh crore includes guarantees and public-sector undertaking liabilities; it is not the same measure as direct government debt. The TVK government's first revised budget was presented on 5 August 2026."},
  notice:{en:"Debt figures must be compared using the same definition and date. Direct outstanding debt, total outstanding liabilities, contingent guarantees and debt held by state public-sector undertakings are different measures. The ₹13.18 lakh crore figure in the White Paper is a broader fiscal-exposure measure and must not be presented as directly comparable with the ₹10 lakh crore direct-debt figure."},
  nextStepText:{en:"The next step is to reconcile the White Paper's figures with the audited Finance Accounts and the 2026–27 Revised Budget, then follow actual borrowing, interest payments, guarantees invoked, PSU liabilities and year-end outcomes. Budget estimates should be replaced with audited actuals when they become available."},
  updates:[
    {n:1,date:"2026-06-16",type:"document",
      text:{en:"The State government released a White Paper on fiscal management. It said direct outstanding debt had risen from ₹5.13 lakh crore on 1 April 2021 to about ₹10 lakh crore by 31 March 2026, with a debt-to-GSDP ratio of 28.3% for 2025–26 (pre-actual estimate). It reported interest payments of ₹67,050 crore and a revenue deficit of ₹78,324 crore, or 2.2% of GSDP. The White Paper also discussed a broader fiscal exposure figure that includes guarantees and public-sector undertaking debt."},
      sources:[COMING_UP_S1.whitePaper,COMING_UP_S1.governor]},
    {n:2,date:"2026-08-05",type:"document",
      text:{en:"Finance Minister N. Marie Wilson presented the TVK government's first Revised Budget for 2026–27. PRS Legislative Research's analysis of the budget records a projected revenue deficit of ₹55,775 crore (1.4% of GSDP) for 2026–27 and a fiscal deficit target of 3% of GSDP. These are budget estimates, not final audited results."},
      sources:[COMING_UP_S1.budgetDate,COMING_UP_S1.prsBudget]},
    {n:3,date:"2026-12-09",type:"document",
      text:{en:"A later analysis of the revised budget reports outstanding debt of about ₹10.99 lakh crore, or 27% of projected GSDP, for 2026–27. This is a budget-year estimate and uses a different date and accounting basis from the White Paper's 31 March 2026 figure. It should not be read as proof that the debt stock has already reached that amount."},
      sources:[COMING_UP_S1.nfprc]}
  ],
  questions:[
    {status:"open",q:{en:"What do the latest audited Finance Accounts show for direct debt, total liabilities, guarantees and public-sector undertaking debt, each reported separately?"}},
    {status:"open",q:{en:"How much of the ₹13.18 lakh crore broader exposure consists of guarantees, PSU borrowings and other contingent liabilities, and what portion is likely to fall on the State?"}},
    {status:"open",q:{en:"Did the 2026–27 budget estimates for revenue deficit, fiscal deficit and borrowing remain on track during the year?"}},
    {status:"open",q:{en:"What share of revenue receipts is now committed to interest payments, salaries and pensions, and how much remains for capital investment?"}}
  ],
  promises:[],documents:[],related:[]
});

STORIES.push({
  id:"tamil-nadu-corruption-cases-special-courts",
  added:"2026-12-09",
  uid:"TN-2026-046",
  slug:"tamil-nadu-pending-corruption-cases-special-courts",
  scope:"tn",
  district:"statewide",
  status:"court",
  court:"madurai",
  title:{en:"Tamil Nadu's pending corruption cases: are special courts enough?"},
  summary:{en:"The Madras High Court has drawn attention to the backlog of Prevention of Corruption Act cases in Tamil Nadu. A court record cited 2,423 pending cases statewide as of 30 June 2026. Eight exclusive Special Courts were functioning, while cases in the remaining districts were being handled by other designated courts. In November, the Madurai Bench asked the State, in consultation with the High Court, to examine whether additional exclusive Special Courts were needed based on district-wise pendency and workload."},
  notice:{en:"The 2,423 figure is a court-reported pendency snapshot dated 30 June 2026, not a live count. The existence of eight Special Courts does not mean every district has an exclusive court. A direction to examine the need for more courts is not an order that 30 new courts have already been established. Accused persons are not guilty unless convicted."},
  nextStepText:{en:"Track the State's response to the 10 November 2026 order, any consultation with the High Court, district-wise pendency, new court notifications, staffing and prosecution capacity, and disposal times. The DVAC's case and conviction releases should be kept separate from the court's total pending-case count."},
  updates:[
    {n:1,date:"2026-02-18",type:"document",
      text:{en:"The State government issued G.O.Ms.No.87 upgrading the eight existing exclusive Special Courts for Prevention of Corruption Act cases to the cadre of District Judge. This upgraded the cadre of those courts; it did not create exclusive Special Courts in every district."},
      sources:[COMING_UP_S1.hcOrder]},
    {n:2,date:"2026-06-30",type:"document",
      text:{en:"A report submitted by the Madras High Court Registrar General recorded 2,423 Prevention of Corruption Act cases pending across Tamil Nadu as of 30 June 2026. It also recorded 61 pending cases in Puducherry. The report said eight Special Courts were functioning in Tamil Nadu and that cases in the remaining 30 districts were being tried by Principal District and Sessions Judges."},
      sources:[COMING_UP_S1.hcOrder]},
    {n:3,date:"2026-11-10",type:"court",
      text:{en:"In Crl.OP(MD) No.11066 of 2026, the Madurai Bench asked the State to examine, in consultation with the High Court, whether exclusive Special Courts should be established in districts where they were not functioning. The Court said district-wise pendency and workload should guide the decision and also addressed the need for adequate prosecuting personnel. This was a direction to examine and take appropriate steps where warranted, not confirmation that new courts had already been set up."},
      sources:[COMING_UP_S1.hcOrder,COMING_UP_S1.hcReport]},
    {n:4,date:"2026-11-13",type:"reaction",
      text:{en:"The New Indian Express reported the High Court's request that the State consider setting up exclusive Special Courts in the remaining districts. The report reiterated that eight districts had such courts and that the Statewide pendency was nearly 2,423 cases, based on the court's earlier snapshot."},
      sources:[COMING_UP_S1.nieCourts]}
  ],
  questions:[
    {status:"open",q:{en:"Has the State filed a response explaining whether it will establish additional exclusive Special Courts, and what district-wise criteria will it use?"}},
    {status:"open",q:{en:"What is the current district-wise pendency, broken down by investigation, charge-sheet filing, trial and appeal stage?"}},
    {status:"open",q:{en:"Are the eight existing Special Courts adequately staffed with judges, prosecutors and support staff?"}},
    {status:"open",q:{en:"How many Prevention of Corruption Act cases were disposed of during 2026, and how many resulted in conviction, acquittal or discharge?"}}
  ],
  promises:[],documents:[],related:[]
});
