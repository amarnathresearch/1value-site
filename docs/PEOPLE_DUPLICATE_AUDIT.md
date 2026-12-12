# People directory identity and duplicate audit

**Audit basis:** repository data on `main` after the A. Radhika consolidation (13 December 2026).  
**Scope reviewed:** canonical People records assembled from the story-batch files, the Tamil Nadu Assembly directory in `src/mlas.js`, the IAS/IPS directory in `src/iasips.js`, and the duplicate-name build diagnostics.  
**Purpose:** identify duplicate profile risks without merging namesakes. This is a repository-data audit, not independent verification of every public identity.

## Executive result

- **A. Radhika:** consolidated into canonical People ID **1045**. The IPS row now attaches its service record to that profile rather than creating a second identity. The former duplicate profile URL redirects to the canonical profile. This was implemented in the preceding change.
- **A. Arun:** already has a special-case link from the IPS directory row to the existing canonical People record. The batch/posting details should still be checked against the official IPS civil list and dated posting orders.
- **No other same-name candidates are automatically merged by this audit.** Name equality, initials, or matching job titles alone are not adequate identity evidence.
- The earlier statement that the 55 records in `src/data.js` were the complete People inventory was incorrect. `src/data.js` is activity data; People identities are assembled across the story-batch files and then enriched by the MLA and IAS/IPS directories. The earlier count should not be treated as a full-site People count.

## Candidate collisions requiring human/source reconciliation

The following collisions were surfaced by the repository's duplicate-name diagnostics or cross-directory comparison. They are **review candidates**, not confirmed duplicate identities.

| Candidate | Records / data sources | Current classification | Required check before any merge |
|---|---|---|---|
| Allahabad High Court | `h6_allahabadhc` / `fakeorders_allahabad` | Institutional-name collision; not a person | Determine whether both records describe the same court entity and whether separate story roles justify one canonical institution profile. |
| Election Commission of India | `i1_eci` / `cec_eci` | Institutional-name collision; not a person | Compare entity scope and story references; preserve the Chief Election Commissioner as a separate person. |
| N. Anand | `h4_anand` / `mla_thiyagarayanagar` | Unresolved same-name candidate | Compare full name, office, constituency, party, age/biographical identifiers and official Assembly/court records. |
| R. V. Ranjithkumar | `vandalur_ranjith` / `mla_kancheepuram` | Unresolved same-name candidate | Compare official identity and role. Do not infer that a person connected with the Vandalur tiger incident is the Kancheepuram MLA. |
| K. G. Arunraj | `h4_arunraj` / `mla_tiruchengodu` | Unresolved same-name candidate | Compare full name, public office and primary records; keep separate until matched. |
| V. Sampathkumar | `mla_harur` / `mla_coimbatore-north` | High-priority Assembly data conflict | The same exact name is assigned to two constituencies in the same Assembly term. Verify against the official Assembly member list and election result/affidavit records; do not create two profiles or merge them until the correct constituency/person mapping is established. |
| K. N. Nehru | `h1_nehru` / `mla_tiruchirappalli-west` | Likely same public figure; canonical-link review | Confirm that the story-batch record and Assembly record refer to the same politician, then ensure all references resolve to one canonical ID without losing story history. |
| K. Sivakumar | `mla_salem-north` / `mla_perambalur` | Unresolved same-name candidate | Compare official constituency member lists, candidate affidavits and biographical details. Two constituencies do not establish one identity. |
| Siva V. Meyyanathan | `h3_meyyanathan` / `mla_alangudi` | Likely same public figure; canonical-link review | Verify against official Assembly/candidate records, then link story references to the canonical MLA profile. |
| S. Keerthana | `h3_keerthana` / `mla_sivakasi` | Unresolved same-name candidate | Confirm whether the story subject and sitting MLA are the same person using primary biographical/official records. |
| Gagandeep Singh Bedi | `i1_gagandeep` / `tn_ias_gagandeep_singh_bedi` | Likely same IAS officer; canonical-link review | Compare IAS cadre/batch and official posting records; attach the current service record to one canonical identity. |
| S. Vijayakumar | `mla_gummidipoondi` / `tn_ias_s_vijayakumar` | Unresolved namesake; likely distinct roles | Compare IAS cadre/batch and the MLA's official election/Assembly identity. Do not merge on name alone. |
| G. Venkataraman | `venkataraman` / `tn_ips_g_venkataraman` | Possible same IPS officer; unresolved role/posting conflict | Compare IPS cadre/batch and dated posting orders against the story profile. Preserve both historical and current roles if same person. |
| S. Rajendran | `mla_ariyalur` / `tn_ips_s_rajendran` | Unresolved namesake | Compare IPS cadre/batch and official Assembly identity. A common name is not evidence of a shared identity. |
| A. Radhika | `radhika` / `tn_ips_a_radhika` | **Resolved in preceding change** | Canonical People ID 1045 retained; IPS service data attached; duplicate officer-generated identity suppressed; former duplicate URL redirected. |

### Interpretation

- **Institutional collisions** (Allahabad High Court and Election Commission of India) must be audited separately from person identities.
- **Likely same-person candidates** are still not cleared for merge until primary identity evidence is checked.
- **Unresolved namesakes** remain separate.
- **V. Sampathkumar** is not merely a duplicate-profile issue: two constituency rows in one Assembly term use the same exact name. Treat this as a source-data conflict requiring official verification.
- The labels above describe audit confidence, not a finding about any person's conduct or legal status.

## Safeguards

The build reports possible canonical People display-name collisions after conservative case/punctuation normalization as review warnings, not build failures. This is deliberate: identical names can belong to different people. The warnings must be reviewed and do not merge records.

The hard validation checks continue to cover:
- duplicate MLA directory IDs;
- duplicate constituency rows;
- duplicate officer IDs within the IAS or IPS list.

These checks validate data structure, not the truth of a person's identity, current posting, or legal status.

## Reconciliation protocol

1. **Primary identity evidence first:** official Assembly member list/election result/affidavit for MLAs; official cadre, batch and civil-list entry for IAS/IPS officers; court or agency record for story subjects.
2. Compare full name, initials, role, constituency/cadre/batch, dates and other non-sensitive identifiers. A photograph is supporting context, not sufficient proof.
3. Assign an explicit canonical People ID to a directory row only after the match is established.
4. Keep distinct namesakes as separate profiles, with clarifying role/constituency labels where useful.
5. When two records are the same person, merge references into one canonical profile while preserving story links, historical roles, citations and redirects from old URLs.
6. Keep historical postings and source snapshots; do not overwrite old positions with current ones.
7. Record unresolved conflicts as discrepancies and leave them visible for editorial review.
8. Re-run the build and inspect the duplicate-name warning output after each reconciliation.

**No profile other than the previously resolved A. Radhika case was merged or deleted as part of this audit.**
