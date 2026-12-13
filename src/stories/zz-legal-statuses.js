/* =====================================================
   LEGAL STATUS OF PEOPLE IN STORIES
   Shown as coloured badges on person pages ("Stories involving this person") and on
   story pages ("Who's involved"). Add a line ONLY when one of the story's own sourced
   updates states the status for that named person. Never infer it from other words.

   legalStatus(storyUid, personId, status, updateNumber, note)
     status: "Accused" (named in an FIR or complaint), "Charged" (charge sheet filed),
             "Convicted", "Acquitted", "Discharged", "Witness", "Complainant", "Victim",
             "Petitioner" (filed a court case), "Respondent" (a court case is against them)
     updateNumber: the update (n) in that story that states it. Its date and first
                   source link are used, so the badge always matches the record.
     note: optional short context, e.g. "State has appealed".
   Accused or charged is not guilty. Keep the latest status for each case current.
   ===================================================== */
(function () {
  function legalStatus(uid, person, status, n, note) {
    var s = STORIES.find(function (x) { return x.uid === uid; });
    if (!s) throw new Error("legalStatus: unknown story " + uid);
    var u = (s.updates || []).find(function (x) { return x.n === n; });
    if (!u) throw new Error("legalStatus: story " + uid + " has no update " + n);
    if (!PEOPLE[person]) throw new Error("legalStatus: unknown person " + person);
    var src = (u.sources || []).find(function (x) { return x && x.u; });
    if (!src) throw new Error("legalStatus: update " + uid + " #" + n + " has no source link");
    s.personStatuses = s.personStatuses || [];
    s.personStatuses.push({ person: person, status: status, date: u.date, source: src.u, update: n, note: note || "" });
  }

  /* A. Shankar (Savukku Shankar) */
  legalStatus("TN-2026-035", "savukku", "Convicted", 1, "Egmore magistrate court, former newsreader's 2013 complaint");
  legalStatus("TN-2026-030", "savukku", "Convicted", 21, "In the former newsreader case; other cases are pending");
  legalStatus("TN-2026-033", "savukku", "Charged", 6, "Charge sheet filed in the extortion case; trial pending");
  legalStatus("TN-2026-032", "savukku", "Charged", 4, "Charge sheet reported in the primary Coimbatore case");
  legalStatus("TN-2026-034", "savukku", "Accused", 1, "FIR alleging an attack on police personnel; he disputes it");

  /* R. Veeramani */
  legalStatus("TN-2026-003", "veeramani", "Accused", 19, "Nine POCSO cases registered; in custody, also held under the Goondas Act");
  /* Seven former police officers named in the SIT's fresh FIR of 12 December 2026 (update 25) */
  ["arun", "radhika", "vanitha", "geethanjali", "yasmin", "rajalakshmi", "maheshkumar"].forEach(function (p) {
    legalStatus("TN-2026-003", p, "Accused", 25, "Fresh FIR over alleged lapses in the earlier probe; not findings of guilt");
  });

  /* K. Ponmudy */
  legalStatus("TN-2026-010", "h1_ponmudy", "Acquitted", 4, "State has appealed the acquittal");

  /* V. Senthil Balaji */
  legalStatus("TN-2026-005", "senthil", "Accused", 1, "On bail; trial pending");
  legalStatus("TN-2026-011", "senthil", "Accused", 9, "Named main accused in the DVAC FIR");

  /* C. Joseph Vijay */
  legalStatus("TN-2026-012", "vijay", "Respondent", 1, "Election petitions challenge his Perambur win");

  /* Anbil Mahesh Poyyamozhi */
  legalStatus("TN-2026-028", "h1_anbil", "Accused", 2, "Named in the FIR; bail plea pending");
})();
