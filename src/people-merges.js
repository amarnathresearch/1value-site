/* =====================================================
   PEOPLE MERGES: one person, one profile
   Some people were added twice: once from a story and again from the MLA or
   officer directories. mergePerson(duplicateId, keepId) moves everything onto the
   kept profile (assembly or service record, affidavit, story links, activities)
   and removes the duplicate. Its old address keeps working: the build writes a
   redirect page from it to the kept profile.
   Merge only when an official record (assembly list, service register) confirms
   it is the same person, never on name alone: many people share names.
   ===================================================== */
var PEOPLE_REDIRECTS = typeof PEOPLE_REDIRECTS !== "undefined" ? PEOPLE_REDIRECTS : [];
(function () {
  function swap(v, dup, keep) { return v === dup ? keep : v; }
  function mergePerson(dup, keep) {
    var d = PEOPLE[dup], k = PEOPLE[keep];
    if (!d) throw new Error("mergePerson: unknown duplicate " + dup);
    if (!k) throw new Error("mergePerson: unknown profile to keep " + keep);
    ["assembly", "serviceRecord", "photo", "aliases"].forEach(function (f) { if (d[f] && !k[f]) k[f] = d[f]; });
    var dd = d.detail && d.detail.en || "", kd = k.detail && k.detail.en || "";
    if (d.assembly && kd.indexOf("Legislative Assembly") < 0) {
      var line = (d.assembly.portfolio && kd.indexOf(d.assembly.portfolio) < 0 ? d.assembly.portfolio + " · " : "") + "MLA for " + d.assembly.constituency + " · 17th Tamil Nadu Legislative Assembly (2026–2031)";
      k.detail = { en: kd + " · " + line, ta: ((k.detail && k.detail.ta) || kd) + " · " + line };
    } else if (d.serviceRecord && kd.indexOf(d.serviceRecord.posting || "\u0000") < 0 && dd) {
      k.detail = { en: kd + " · " + dd, ta: ((k.detail && k.detail.ta) || kd) + " · " + dd };
    }
    if (typeof MLA_AFFIDAVIT_RECORDS !== "undefined" && MLA_AFFIDAVIT_RECORDS[dup] && !MLA_AFFIDAVIT_RECORDS[keep]) {
      MLA_AFFIDAVIT_RECORDS[keep] = MLA_AFFIDAVIT_RECORDS[dup]; delete MLA_AFFIDAVIT_RECORDS[dup];
    }
    if (typeof TN_MLA_DIRECTORY !== "undefined") TN_MLA_DIRECTORY.forEach(function (m) { if (m.id === dup) m.id = keep; });
    STORIES.forEach(function (s) {
      (s.updates || []).forEach(function (u) {
        u.person = swap(u.person, dup, keep);
        if (u.mentions) u.mentions = u.mentions.map(function (x) { return swap(x, dup, keep); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        (u.sides || []).forEach(function (x) { x.person = swap(x.person, dup, keep); });
      });
      (s.personStatuses || []).forEach(function (x) { x.person = swap(x.person, dup, keep); });
      (s.promises || []).forEach(function (x) { x.by = swap(x.by, dup, keep); });
    });
    if (typeof PERSON_ACTIVITIES !== "undefined") PERSON_ACTIVITIES.forEach(function (a) { a.person = swap(a.person, dup, keep); });
    PEOPLE_REDIRECTS.push({ num: d.num, slug: d.slug, oldSlugs: d.oldSlugs || [], to: keep });
    delete PEOPLE[dup];
  }

  /* MLA directory duplicates of people already in stories (assembly list, 12 Dec 2026) */
  mergePerson("mla_thiyagarayanagar", "h4_anand");          /* N. Anand, Minister for Rural Development and Water Resources */
  mergePerson("mla_kancheepuram", "vandalur_ranjith");      /* R. V. Ranjithkumar, Minister for Forests */
  mergePerson("mla_tiruchengodu", "h4_arunraj");            /* K. G. Arunraj, Minister for Health */
  mergePerson("mla_tiruchirappalli-west", "h1_nehru");      /* K. N. Nehru, MLA Tiruchirappalli (West) */
  mergePerson("mla_alangudi", "h3_meyyanathan");            /* Siva V. Meyyanathan, MLA Alangudi */
  mergePerson("mla_sivakasi", "h3_keerthana");              /* S. Keerthana, Minister for Industries */
  /* Officer and institution duplicates */
  mergePerson("tn_ias_gagandeep_singh_bedi", "i1_gagandeep"); /* Gagandeep Singh Bedi, IAS 1993, Additional Chief Secretary */
  mergePerson("cec_eci", "i1_eci");                         /* Election Commission of India */
  mergePerson("fakeorders_allahabad", "h6_allahabadhc");    /* Allahabad High Court */
})();
