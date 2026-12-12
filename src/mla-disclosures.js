/* Election affidavit disclosures. Values are copied from the 2026 ADR/MyNeta winner report and candidate affidavit archive.
   Never treat affidavit declarations as a live valuation or as proof of guilt.
   Add candidate-level records only after matching the sitting MLA, constituency and original affidavit. */
var MLA_AFFIDAVIT_SOURCES = {
  adrReport: "https://adrindia.org/content/Tamil-Nadu-Assembly-Elections-2026-Criminal-and-Financial-background-details-of-Winning-Candidates",
  adrPdf: "https://adrindia.org/sites/default/files/Tamil_Nadu_Assembly_Elections_2026_Criminal_and_Financial_background_details_of_Winning_Candidates_English.pdf",
  myNetaIndex: "https://www.myneta.info/TamilNadu2026/",
  eciArchive: "https://affidavit.eci.gov.in/"
};
var MLA_AFFIDAVIT_RECORDS = {
  vijay: {
    electionYear: 2026,
    constituency: "Perambur",
    candidatePage: "https://www.myneta.info/TamilNadu2026/candidate.php?candidate_id=124",
    assetsTotal: "₹648,85,90,407",
    liabilitiesTotal: "₹7,63,60,016",
    declaredCriminalCases: 2,
    sourceLabel: "MyNeta / ADR candidate affidavit archive",
    sourceDate: "2026 election nomination affidavit",
    verification: "transcribed_from_candidate_page",
    note: "The affidavit lists two declared criminal cases. This is a nomination-time disclosure count, not a statement that either case is currently pending or that the candidate is guilty."
  }
};
