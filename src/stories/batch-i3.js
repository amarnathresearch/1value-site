/* ===== TN-2026-031: Tamil Nadu free bus travel for women =====
   Researched to 7 Dec 2026. Distinguishes the original Vidiyal Payanam scheme
   from the expanded Vettri Payanam rollout. Ridership figures are reported
   passenger volumes, not verified counts of unique individual beneficiaries.
*/
Object.assign(PEOPLE, {
  transport_dept:{num:1425,slug:"tamil-nadu-transport-department",kind:"agency",name:{en:"Tamil Nadu Transport Department"},detail:{en:"State department responsible for public transport policy and oversight of state transport undertakings"}}
});

var WOMEN_BUS_SOURCES = {
  launch:{n:"Tamil Arasu, Government of Tamil Nadu",u:"https://www.tamildigitallibrary.in/admin/assets/periodicals/TVA_PRL_0030822/TVA_PRL_0030822_Tamil_Arasu_Vol_51_no_10_11_2021.pdf#page=6"},
  cag:{n:"Citizen consumer and civic Action Group (CAG)",u:"https://www.cag.org.in/sites/default/files/database/Fair%20Fares_Towards_Gender-Inclusive-Public-Transport.pdf"},
  cagSummary:{n:"CAG — Fair Fares study",u:"https://www.cag.org.in/database/fair-fares-towards-gender-inclusive-public-transport"},
  budget2025:{n:"Tamil Nadu Budget 2025–26",u:"https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf#page=66"},
  interimBudget:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Feb/18/rs-4000-crore-set-aside-for-free-govt-bus-ride-scheme"},
  policyNote:{n:"Transport Department Policy Note 2026–27 (hosted copy)",u:"https://essaaracademy.in/policy-notes/transport"},
  expansion:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Aug/25/tn-government-expands-free-bus-travel-for-women-to-deluxe-mofussil-buses"},
  review:{n:"Tamil Nadu government press release, 21 September 2026 (reproduced)",u:"https://tntrack.org/ta/activities/a1009/"},
  launchExpanded:{n:"The New Indian Express",u:"https://www.newindianexpress.com/amp/story/states/tamil-nadu/2026/Oct/02/cm-vijay-launches-expanded-vettri-payanam-scheme-84-lakh-women-to-benefit-daily"},
  launchExpanded2:{n:"DT Next",u:"https://www.dtnext.in/amp/story/news/tamilnadu/cm-vijay-rides-76b-to-kick-off-vettri-payanam-20"},
  clarification:{n:"Tamil Nadu Transport Department press release No. 947, 30 October 2026 (reproduced)",u:"https://tntrack.org/activities/a1250/"}
};

STORIES.push({
  id:"women-free-bus-travel-tamil-nadu", added:"2026-12-07", uid:"TN-2026-031", slug:"tamil-nadu-free-bus-travel-women-vidiyal-vettri-payanam",
  scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu's free bus travel scheme for women: Vidiyal Payanam to Vettri Payanam"},
  summary:{en:"Tamil Nadu began free travel for women on ordinary government buses in May 2021. The programme, widely known as Vidiyal Payanam, was expanded on 2 October 2026 under the name Vettri Payanam to cover additional urban and mofussil services. The government says the expansion increased daily women and transgender passenger volumes. The scale of the benefit, the cost to the public finances, the quality of bus services and the longer-term effects on women's mobility remain important questions."},
  notice:{en:"Ridership figures in government statements are reported passenger volumes or journeys, not necessarily unique people. The 2026 expansion changed which bus categories were eligible. Pre-expansion and post-expansion figures should not be compared without checking their dates, passenger categories and measurement methods. The ₹6,000-crore annual cost was an estimate announced for the expanded scheme; it is not the same as audited expenditure."},
  nextStepText:{en:"The next useful evidence is a published post-expansion monthly series showing journeys by bus category, reimbursements paid to transport corporations and service performance. No independently audited post-expansion outcome assessment was identified in the sources checked to 7 December 2026."},
  updates:[
    {n:1,date:"2021-05-07",type:"document",person:"i1_tn",
      text:{en:"The Tamil Nadu government issued orders for free travel by women, including working women and students in higher education, on ordinary-fare buses operated by state transport corporations. The government said the additional cost to transport corporations would be reimbursed as a subsidy. The facility was scheduled to begin the following day."},
      sources:[WOMEN_BUS_SOURCES.launch]},
    {n:2,date:"2021-05-08",type:"event",person:"i1_tn",
      text:{en:"Free travel began on ordinary-fare government buses across Tamil Nadu. The original scheme was later widely referred to as Vidiyal Payanam. Eligibility was linked to the category of bus, rather than being a general free-travel pass for every government bus service."},
      sources:[WOMEN_BUS_SOURCES.launch,WOMEN_BUS_SOURCES.budget2025]},
    {n:3,date:"2024-02-20",type:"document",person:"i1_cag",
      text:{en:"Citizen consumer and civic Action Group published its Fair Fares study, based on a survey of 3,000 women across six Tamil Nadu cities. The study reported that women saved money on transport and that many used the savings for household needs, food and education. Its findings describe the surveyed women and should not be treated as a statewide administrative count or a causal evaluation of every outcome."},
      sources:[WOMEN_BUS_SOURCES.cag,WOMEN_BUS_SOURCES.cagSummary]},
    {n:4,date:"2025-03-14",type:"document",person:"i1_tn",
      text:{en:"The Tamil Nadu Budget for 2025–26 allocated ₹3,600 crore as subsidy for Vidiyal Payanam. This was a budget allocation, not a statement of final expenditure or the total economic value of all journeys."},
      sources:[WOMEN_BUS_SOURCES.budget2025]},
    {n:5,date:"2026-02-18",type:"document",person:"i1_tn",
      text:{en:"The 2026–27 interim budget increased the allocation for the free bus travel scheme from ₹3,600 crore to ₹4,000 crore. The announcement preceded the later expansion to additional bus categories in October."},
      sources:[WOMEN_BUS_SOURCES.interimBudget]},
    {n:6,date:"2026-08-23",type:"document",person:"transport_dept",
      text:{en:"The Transport Department's 2026–27 policy note recorded 1,023.18 crore zero-fare journeys by women up to 23 August 2026. It reported an average of 71.70 lakh women travelling daily on the then-eligible ordinary services and listed ₹3,999 crore as the 2026–27 budget estimate for the scheme. These figures describe the pre-expansion arrangement."},
      sources:[WOMEN_BUS_SOURCES.policyNote]},
    {n:7,date:"2026-08-24",type:"reaction",person:"vijay",mentions:["transport_dept"],
      text:{en:"Chief Minister C. Joseph Vijay announced in the Legislative Assembly that the free-travel facility would be expanded under the name Vettri Payanam from 2 October. The announced categories included urban Express, Limited Stop Service (LSS) and Deluxe buses, Mofussil Ordinary buses, and Ghat Ordinary services on routes exceeding 40 km. The government estimated an annual cost of about ₹6,000 crore. This was an announcement of the planned expansion, not evidence that the expanded service had already begun."},
      sources:[WOMEN_BUS_SOURCES.expansion]},
    {n:8,date:"2026-09-21",type:"document",person:"transport_dept",
      text:{en:"A government review of launch preparations said the expanded scheme would cover 12,692 buses. The release described integration of electronic ticketing machines and planned trial runs ahead of the October launch. The bus count was a pre-launch operational figure."},
      sources:[WOMEN_BUS_SOURCES.review]},
    {n:9,date:"2026-10-02",type:"event",person:"vijay",mentions:["transport_dept"],
      text:{en:"The government launched Vettri Payanam. The expanded categories included urban Express, LSS and Deluxe services, Mofussil Ordinary buses and Ghat Ordinary services on routes exceeding 40 km. The New Indian Express reported that 12,692 buses were included and that long-distance SETC services remained excluded. DT Next reported a count of 12,695 buses. The difference between the published counts has not been reconciled in the sources checked."},
      sources:[WOMEN_BUS_SOURCES.launchExpanded,WOMEN_BUS_SOURCES.launchExpanded2]},
    {n:10,date:"2026-10-30",type:"document",person:"transport_dept",
      text:{en:"In press release No. 947, the Transport Department said 12,695 of the 19,413 buses scheduled to operate daily were covered by Vettri Payanam. It reported that average daily women and transgender passenger volume had risen from 72.64 lakh before the expansion to 89.99 lakh after its implementation, an increase of 17.35 lakh or 23.88%. The release also said the state provided monthly subsidies and advances to support transport corporations. These are departmental figures; the release did not provide a detailed underlying dataset or an independent audit of the claimed increase."},
      sources:[WOMEN_BUS_SOURCES.clarification,WOMEN_BUS_SOURCES.launchExpanded2]}
  ],
  questions:[
    {status:"open",q:{en:"How many journeys have been made each month since the 2 October expansion, broken down by bus category, district and passenger category? Are the reported daily passenger totals journeys rather than unique individuals?"}},
    {status:"open",q:{en:"How much has the government actually reimbursed transport corporations since the expansion, and how does this compare with the announced annual estimate of about ₹6,000 crore and the pre-expansion 2026–27 budget allocation of ₹3,999 crore?"}},
    {status:"open",q:{en:"Are eligible buses sufficiently frequent, accessible and reliable, particularly on rural and hill routes? Published ridership totals alone do not establish service quality."}},
    {status:"open",q:{en:"What evidence is available on changes in women's access to work, education, healthcare and public spaces after the expansion, beyond self-reported savings and passenger counts?"}},
    {status:"open",q:{en:"Why do the published launch reports give slightly different covered-bus totals—12,692 and 12,695—and has the department issued a reconciled figure?"}}
  ],
  promises:[], documents:[], related:[]
});
