/* ---------- HR&CE temple-book publishing and distribution investigation ---------- */
var HRCE_BOOKS = {
  tender2023:{n:"Tamil Nadu HR&CE Department — printing tender (13 Jan 2023)",u:"https://hrce.tn.gov.in/resources/docs/hrcescroll_doc/52/document_1.pdf"},
  portal:{n:"Tamil Nadu HR&CE — publication portal",u:"https://publication.hrce.tn.gov.in/"},
  eoi2026:{n:"Tamil Nadu HR&CE Department — creative-agency EOI (5 Jun 2026)",u:"https://hrce.tn.gov.in/resources/docs/hrcescroll_doc/247/document_1.pdf"},
  transport:{n:"Tamil Nadu eProcurement — Transporting Books Supply tender",u:"https://tntenders.gov.in/nicgep/app?component=%24DirectLink&page=FrontEndTenderDetails&service=direct&session=T&sp=SQ%2FKoUYT0Z3RKt0pBtA6SB%2BSJge%2FMOuBR%2BaAsI38I%2Bs4%3D"},
  hinduTamil:{n:"Hindu Tamil Thisai",u:"https://www.hindutamil.in/news/tamilnadu/hrce-department-floats-tender-to-distribute-spiritual-books-to-203-temples-in-tn"},
  commune:{n:"The Commune (report quoting the legal notice)",u:"https://thecommunemag.com/another-book-publishing-scam-in-tn-temple-activist-tr-ramesh-issues-legal-notice-to-hrce-over-%E2%82%B98-94-crore-temple-funds-misuse/"},
  act:{n:"India Code — Tamil Nadu Hindu Religious and Charitable Endowments Act, 1959",u:"https://www.indiacode.nic.in/bitstream/123456789/13275/1/TNHR%26CE%20ACT%2C%201959%20-%20revised%20and%20updated.pdf"}
};

STORIES.push({
  id:"hrce-temple-books", added:"2026-12-09", uid:"TN-2026-040", slug:"tamil-nadu-temple-book-publishing-funds-and-distribution", scope:"tn", district:"statewide", status:"ongoing",
  title:{en:"Tamil Nadu's temple-book programme: where did the money go, and what happened to the books?"},
  summary:{en:"Tamil Nadu's Hindu Religious and Charitable Endowments (HR&CE) Department has run a temple-book publishing programme and issued tenders for printing and distribution. In October 2026, Hindu Tamil Thisai reported that 11,27,500 books across 493 titles were ready for distribution to book stalls at 203 temples. In November 2026, a legal notice was reported to allege that ₹8.94 crore had been drawn from the Common Good Fund and that 11.27 lakh copies across 1,016 titles remained unsold. Those figures and the allegation have not been independently verified here. The department's transport tender shows an intended distribution exercise; it does not prove how many books were delivered, sold or left in storage. The legal question is also open: Section 97 of the Tamil Nadu HR&CE Act permits the Common Good Fund to be used for specified purposes, including purposes under Section 66. The available record does not establish that this publishing programme was unlawful or that funds were misappropriated."},
  notice:{en:"This is an open investigation into public records and an allegation made in a reported legal notice. The ₹8.94 crore figure, the claim that 11.27 lakh books were unsold, the title counts and allegations about contracts have not been independently established. A large inventory, by itself, is not proof of corruption or waste. The legal notice itself has not been obtained for direct examination. The 493-title figure in the October distribution report and the 1,016-title figure attributed to the notice may refer to different scopes or stages; the available sources do not explain the difference. The 2023 printing tender is evidence that a public tender was issued, so it would be inaccurate to say that no printing tender existed."},
  nextStepText:{en:"Obtain the full text of G.O. (Ms.) No. 93 dated 8 April 2022, the RTI reply said to support the ₹8.94 crore figure, the programme's audited accounts, printing work orders and award details, and the transport tender's award and proof-of-delivery records. Reconcile title-wise print quantities with stock, temple receipts, sales, returns and unsold copies. Seek and publish the HR&CE Department's response before drawing conclusions about legality, contracts or financial misuse."},
  updates:[
    {n:1,date:"2023-01-13",type:"document",
     text:{en:"The HR&CE Department publishes Tender Reference No. 57715/W2 for selecting an agency to print books on a rate-contract basis for three years. The tender document lists 108 titles at that stage and says quantities may vary with demand. This is evidence that a public printing tender was issued; the available document does not, by itself, identify the successful bidder or establish how much work was ultimately awarded."},
     sources:[HRCE_BOOKS.tender2023]},
    {n:2,date:"2026-06-05",type:"document",
     text:{en:"The department issues a separate expression of interest inviting creative agencies to develop coffee-table books about heritage temples, including content development, editing, design and translation. The EOI describes a separate heritage-publication exercise; it does not establish the selection or contracting history of the earlier religious-book programme."},
     sources:[HRCE_BOOKS.eoi2026]},
    {n:3,date:"2026-09-30",type:"document",
     text:{en:"The Tamil Nadu eProcurement portal lists an HR&CE tender titled 'Transporting Books Supply'. It describes transporting departmental spiritual books to 203 temple book-sale outlets across Tamil Nadu. The listed estimated tender value is ₹25 lakh and the period of work is 60 days. A tender describes intended work, not proof that delivery was completed."},
     sources:[HRCE_BOOKS.transport]},
    {n:4,date:"2026-10-15",type:"event",
     text:{en:"Hindu Tamil Thisai reports that 11,27,500 books across 493 titles, weighing about 182 tonnes, were ready for distribution to book stalls at 203 temples. It reports that the stock was held at locations in Kilpauk, Royapettah and an Agatheeswarar temple marriage hall, and that the tender required delivery within 15 days of loading. This is a reported stock and distribution plan, not an audited count of unsold books or proof of final delivery."},
     sources:[HRCE_BOOKS.hinduTamil,HRCE_BOOKS.transport]},
    {n:5,date:"2026-11-23",type:"event",
     text:{en:"The Commune reports that temple activist T.R. Ramesh issued a legal notice to the Tamil Nadu government and HR&CE Department. The report attributes to the notice claims that ₹8.94 crore had been drawn from the Common Good Fund, that 11.27 lakh copies across 1,016 titles remained unsold, and that the programme's authority, procurement and contracts required scrutiny. The Commune also reproduces a claim that G.O. (Ms.) No. 93 dated 8 April 2022 authorised the publication division. The notice and underlying RTI response have not been obtained for independent examination, and these claims are not findings by a court or an investigating agency."},
     sources:[HRCE_BOOKS.commune]},
    {n:6,date:"2026-12-09",type:"factcheck",
     text:{en:"The statutory text complicates the claim that the Common Good Fund can only be used for physical temple repairs. Section 97 says the fund may be created from contributions voluntarily made by religious institutions from surplus funds or by any person, for renovation and preservation, promotion and propagation of religious tenets, and purposes specified in Section 66. Whether this particular publishing programme falls within those purposes, and whether the required procedures and accounts were followed, cannot be decided from the Act alone. No independent record located for this entry establishes the alleged ₹8.94 crore misuse or identifies the printing contractor who received the claimed work."},
     sources:[HRCE_BOOKS.act,HRCE_BOOKS.tender2023,HRCE_BOOKS.commune]}
  ]
});
