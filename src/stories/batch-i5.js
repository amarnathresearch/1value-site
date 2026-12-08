/* India story: forged High Court orders used to trigger website-blocking directions.
   Reporting checked through 8 December 2026. Keep the distinction clear:
   the websites were betting-related; the central public-interest issue is the
   use of forged judicial documents in a government blocking process. */
Object.assign(PEOPLE, {
  fakeorders_dot:{num:1431,slug:"department-of-telecommunications",kind:"agency",storyRole:"government",name:{en:"Department of Telecommunications (DoT)"},detail:{en:"Union government department that issued the website-blocking directions"}},
  fakeorders_allahabad:{num:1432,slug:"allahabad-high-court",kind:"court",storyRole:"court",name:{en:"Allahabad High Court"},detail:{en:"The court whose name appeared on one of the forged orders"}},
  fakeorders_rajasthan:{num:1433,slug:"rajasthan-high-court",kind:"court",storyRole:"court",name:{en:"Rajasthan High Court"},detail:{en:"The court whose name appeared on one of the forged orders"}},
  fakeorders_pmo:{num:1434,slug:"prime-ministers-office",kind:"agency",storyRole:"government",name:{en:"Prime Minister's Office"},detail:{en:"The Prime Minister's Office"}},
  fakeorders_meity:{num:1435,slug:"ministry-of-electronics-and-information-technology",kind:"agency",storyRole:"government",name:{en:"Ministry of Electronics and Information Technology"},detail:{en:"Union ministry asked to examine how forged orders were produced and circulated"}},
  fakeorders_prayagrajpolice:{num:1436,slug:"prayagraj-police",kind:"agency",storyRole:"agency",name:{en:"Prayagraj Police"},detail:{en:"Police investigating the complaint filed by the Allahabad High Court"}}
});

var FAKE_ORDERS_S = {
  reutersNov11:{n:"Reuters",u:"https://www.reuters.com/world/india/india-ordered-website-takedowns-fake-court-orders-reuters-finds-police-launch-2026-11-11/"},
  reutersNov12:{n:"Hindustan Times (Reuters)",u:"https://www.hindustantimes.com/india-news/india-probes-website-blocks-based-on-forged-court-orders-police-seek-logs-101794480692966.html"},
  reutersNov14:{n:"Reuters",u:"https://www.reuters.com/world/modi-summons-telecom-secretary-over-website-takedowns-sources-say-2026-11-14/"},
  reutersDec2:{n:"Reuters",u:"https://www.reuters.com/legal/litigation/india-weighs-system-authenticate-court-orders-after-forgeries-led-website-blocks-2026-12-02/"},
  printDec2:{n:"ThePrint",u:"https://theprint.in/judiciary/exclusive-behind-a-website-takedown-there-could-very-well-be-a-fake-court-order-govt-admits-verification-gap-to-sc/3113556/"},
  ndtvNov12:{n:"NDTV",u:"https://www.ndtv.com/india-news/fake-court-orders-seals-how-fraudsters-got-129-websites-blocked-department-of-telecom-high-court-12315546"}
};

STORIES.push({
  id:"fake-court-orders-website-blocks",
  added:"2026-12-08",
  uid:"IN-2026-012",
  slug:"india-fake-court-orders-129-website-blocks",
  scope:"national",
  place:{en:"India"},
  status:"open",
  title:{en:"Fake High Court orders led to blocking directions for 129 websites"},
  summary:{en:"India's Department of Telecommunications issued two directions to internet providers in July and September 2026, covering 129 betting-related websites. The directions relied on purported orders from the Rajasthan and Allahabad High Courts. Reuters later found that neither order appeared in the courts' records; the courts' own checks found the documents were not genuine. The Allahabad High Court filed a police complaint, and investigations followed. The government is now considering a way to authenticate court orders before acting on them. The websites' subject matter does not remove the wider concern: a forged judicial document was able to enter a government process that can restrict access to online services. Who created the documents, how they passed verification, and what safeguards will change remain unanswered."},
  notice:{en:"The two documents were described as forged after checks with the respective High Courts; they were not genuine judicial orders. The 129 websites were betting-related. This story does not suggest that the websites were lawful or that their operators were entitled to remain online. The public-interest issue being tracked is the authenticity check before government blocking directions are issued. Reuters reported that it could not establish who created the documents or whether AI was used."},
  nextStepText:{en:"Watch for the outcome of the Prayagraj police investigation, the DoT's internal review, and the verification mechanism being considered by the government. The November 16 inter-ministerial meeting asked MeitY to examine how forged orders are produced and circulated and recommend fixes. No publicly reported arrests or completed verification system had been confirmed in the sources checked through 8 December 2026."},
  updates:[
    {n:1,date:"2026-07-21",type:"document",person:"fakeorders_dot",mentions:["fakeorders_rajasthan"],
     text:{en:"The Department of Telecommunications issues a blocking direction to internet providers covering 34 betting-related websites. The direction relies on a purported Rajasthan High Court order sent to the department by email. The Rajasthan High Court later tells Reuters that the document appears fraudulent and is not on its court server."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:2,date:"2026-09-02",type:"document",person:"fakeorders_dot",mentions:["fakeorders_allahabad"],
     text:{en:"The Department of Telecommunications issues a second blocking direction, this time covering 95 betting-related websites and relying on a purported Allahabad High Court order. The High Court later checks its records and finds no such case or order. The document also carried a QR code that did not verify the order on the court's own system."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:3,date:"2026-11-06",type:"event",person:"fakeorders_allahabad",mentions:["fakeorders_prayagrajpolice"],
     text:{en:"After the Allahabad High Court's internal checks, its Joint Registrar (Civil) files a police complaint in Prayagraj against unknown persons over the forged document. Police register a case involving alleged cheating and forgery."},
     sources:[FAKE_ORDERS_S.reutersNov11,FAKE_ORDERS_S.ndtvNov12]},
    {n:4,date:"2026-11-11",type:"document",person:"fakeorders_dot",
     text:{en:"Reuters publishes its investigation, reporting that the two purported High Court orders were not genuine and had been used as the basis for blocking directions covering 129 websites. Police say an investigation has begun; Reuters reports that no arrests have been made. The agency says it could not determine who created the documents or whether AI was involved."},
     sources:[FAKE_ORDERS_S.reutersNov11]},
    {n:5,date:"2026-11-12",type:"event",person:"fakeorders_dot",mentions:["fakeorders_prayagrajpolice"],
     text:{en:"Reuters reports that the telecoms ministry has opened an inquiry into how the blocking directions were issued and that police have sought ministry records as part of their investigation. The review is intended to examine the procedures used before website-blocking directions are sent to internet providers."},
     sources:[FAKE_ORDERS_S.reutersNov12]},
    {n:6,date:"2026-11-14",type:"event",person:"fakeorders_pmo",mentions:["fakeorders_dot"],
     text:{en:"Reuters reports that the Prime Minister's Office summoned the telecommunications secretary to explain how the department acted on the purported court orders. The telecoms ministry's internal review is also under way."},
     sources:[FAKE_ORDERS_S.reutersNov14]},
    {n:7,date:"2026-11-16",type:"document",person:"fakeorders_meity",
     text:{en:"Minutes of an inter-ministerial committee meeting record a direction to the IT ministry to examine how forged orders are produced and circulated and to recommend remedies. The Attorney General also questions the Department of Telecommunications about the risk of acting on forged documents. The minutes are reported by ThePrint and Reuters in December."},
     sources:[FAKE_ORDERS_S.printDec2,FAKE_ORDERS_S.reutersDec2]},
    {n:8,date:"2026-12-02",type:"document",person:"fakeorders_meity",mentions:["fakeorders_dot"],
     text:{en:"Reuters reports that the government is considering a mechanism to authenticate court orders used for content takedowns. The report says the November 16 committee asked the IT ministry to identify how the forgeries were made and distributed and propose safeguards. The mechanism is under consideration; it is not yet a completed or implemented system."},
     sources:[FAKE_ORDERS_S.reutersDec2]}
  ],
  questions:[
    {status:"open",q:{en:"Who created the forged Rajasthan and Allahabad High Court documents, and who sent them to the Department of Telecommunications?"}},
    {status:"open",q:{en:"What checks did the Department of Telecommunications perform before issuing the two blocking directions?"}},
    {status:"open",q:{en:"What has the Prayagraj police investigation established, and have any arrests been made?"}},
    {status:"open",q:{en:"Will the government introduce a mandatory way to verify court orders directly with the issuing court before blocking websites?"}},
    {status:"open",q:{en:"Will the new safeguards cover other government notices and police communications, not only court orders?"}},
    {status:"open",q:{en:"Were the blocking directions and the underlying documents removed or corrected on the Department of Telecommunications website?"}}
  ],
  promises:[],
  documents:[],
  related:[]
});
