# 1value Evidence, Verification and Corrections Standard

**Status:** Editorial standard for implementation  
**Applies to:** Stories, timeline updates, people, public activities, office/posting records, legal proceedings, election affidavits, asset/liability disclosures, and institutional records.

This standard defines what 1value may say, what evidence is needed, and how uncertainty must be shown. A field being present does not mean the underlying claim has been independently verified.

## 1. Core principles

1. **Traceability:** Every material factual claim must link to an identifiable source.
2. **Source hierarchy:** Prefer original records and primary statements. Secondary reporting may provide context or lead to primary records, but must be labelled as reporting.
3. **Claim-level precision:** A source supports only what it actually says. Do not use a source about one event to support a broader claim.
4. **Temporal accuracy:** Record the date the event occurred separately from the date the source was published and the date 1value checked it.
5. **No inference of guilt:** An allegation, complaint, FIR, arrest, charge sheet, or pending trial is not a finding of guilt.
6. **No false completeness:** Missing data is “not found”, “not available”, or “not checked”, never zero or “none” unless the source supports that conclusion.
7. **Visible uncertainty:** Conflicting sources, identity ambiguity, incomplete records, and stale information must be disclosed.
8. **Corrections:** Preserve a transparent correction history; do not silently rewrite material errors.

## 2. Required evidence fields

Every published factual record should have the following information, either directly on the record or through a linked source/evidence object:

| Field | Meaning |
|---|---|
| `sourceName` | Publisher, authority, court, department, or document issuer |
| `sourceUrl` | Direct URL to the specific source/document, not merely a homepage |
| `sourceType` | Controlled source category (see below) |
| `publishedAt` | Source publication/issue date, when available |
| `eventDate` | Date the event or action occurred, if different |
| `checkedAt` | Date an editor last checked the source |
| `verificationStatus` | Controlled status (see below) |
| `claimScope` | What the source establishes and what it does not establish |
| `notes` | Caveats, identity matching, missing pages, or limitations |

For existing data structures, fields may initially map to existing names such as `n`, `u`, `sourceType`, `verification`, `date`, `sourceDate`, and `archiveDate`. Do not rename fields or migrate data without a tested migration.

## 3. Source types

Use the closest accurate category:

- `primary_official_record` — court order, FIR copy, government order, official register, ECI affidavit, parliamentary answer, regulator filing.
- `official_statement` — statement or press release issued by the relevant public authority/person.
- `official_record_mirror` — a third party reproducing an official document; link to the original as well whenever available.
- `news_report` — independently reported journalism.
- `interview_or_video` — recorded interview, speech, press conference, or video.
- `research_or_dataset` — research publication, structured dataset, or analysis.
- `other` — explain why no category above fits.

A press release mirror is not the same as the original government publication. A news article quoting an FIR is not the FIR itself.

## 4. Verification statuses

Use statuses to describe the evidence process, not the perceived truthfulness of a person.

- `primary_record_checked` — the relevant original/official record was opened and checked.
- `corroborated` — the material claim is supported by at least two independent, relevant sources; record both.
- `reported` — accurately attributed to a named secondary source; not independently confirmed by a primary record.
- `official_release_reproduced` — an official statement/document is reproduced by a third party; original publication not yet checked.
- `transcribed_from_candidate_page` — affidavit data transcribed from an identified candidate page; this does not mean every underlying declaration was independently audited.
- `identity_match_pending` — the person/candidate identity has not been sufficiently matched.
- `source_conflict` — credible sources materially disagree; show both accounts and do not silently select one.
- `not_checked` — record has not been reviewed against its cited source.
- `unavailable` — the cited source could not be accessed or the underlying record could not be located.

Do not use a generic “verified” badge unless the site also explains what was checked. Never equate “primary record checked” with proof that every statement inside that record is true.

## 5. Legal proceedings: mandatory distinction

Legal records must identify the procedural stage and attribute allegations to the document/person making them. Use only a stage supported by a dated source:

1. Complaint received / complaint made
2. FIR registered
3. Investigation ongoing
4. Arrest made
5. Final report / charge sheet filed
6. Court takes cognisance
7. Charges framed
8. Trial ongoing
9. Acquittal
10. Conviction
11. Appeal / revision pending
12. Order stayed, set aside, or matter closed

Do not collapse these stages into “criminal case” without context. Where possible include case/FIR number, police station or court, case title, sections as recorded, date, current procedural stage, and source. If a case number is unavailable, say so. Do not infer current status from an old affidavit or old news report.

Use wording such as “the FIR alleges…”, “the affidavit declares…”, or “the court held…”. Reserve “convicted” for a conviction judgment and show appeal status when known. An FIR or pending case is not proof of guilt.

## 6. Election affidavits and financial disclosures

- Treat assets, liabilities, and criminal-case counts as **candidate-declared values at the time of nomination**.
- Identify election year, constituency, candidate identity, party, affidavit/candidate-page URL, and the date checked.
- Prefer the original ECI affidavit. If using ADR/MyNeta, label it as a secondary archive/transcription and link to the ECI document when available.
- State whether figures cover candidate only or candidate plus spouse/dependants, and preserve the source's category definitions.
- Do not combine unlike totals, double-count disputed liabilities, or compare values where the underlying scope differs.
- Asset changes are nominal declared-value changes, not proof of unexplained wealth, income, misconduct, or current net worth.
- If the candidate/constituency/party match is uncertain, mark identity matching pending and suppress trend comparisons.
- Missing affidavit data is not zero.

## 7. People, positions and officer postings

- Separate current position from historical position.
- Record the issuing authority/source, order or list date, effective date (if stated), and last checked date.
- A civil list or directory is a snapshot, not a live posting feed.
- Do not infer current posting from an old transfer order or an undated biography.
- For identity matching, use more than a name where possible: cadre, batch, department, role, jurisdiction, or official identifier.
- Where namesakes or transliteration differences create ambiguity, mark identity matching pending.

## 8. Dates and freshness

Keep these concepts separate:

- **Event date:** when the event occurred.
- **Publication date:** when the source was published.
- **Effective date:** when an appointment/order took effect, if different.
- **Checked date:** when 1value last opened/reviewed the source.
- **Archive date:** when a historical copy was captured or archived.

Never substitute the date 1value added the record for the event or publication date. If a date is approximate or only a month/year is known, say so rather than inventing a day.

Suggested review intervals (editorial targets, not guarantees):
- Active court proceedings and breaking stories: review when a material new order/report appears; otherwise at least monthly while prominently presented.
- Current office/posting records: review monthly and after known reshuffles/orders.
- Election affidavits: retain as historical nomination-time records; recheck the original document when transcribing or correcting.
- Historical records: review when a credible correction or better primary source becomes available.

Show “last checked” dates so readers can judge freshness.

## 9. Discrepancies

Create a discrepancy entry when sources disagree materially about identity, date, amount, status, case number, office, or the meaning/scope of a figure.

Each discrepancy should contain:
- field/claim in dispute;
- source A and its date;
- source B and its date;
- exact nature of the disagreement;
- whether one source is primary and why;
- current editorial handling (unresolved / resolved with explanation);
- date checked and explanation of any resolution.

Do not label a difference as misconduct. Use neutral wording such as “Sources differ” or “The affidavit summary and candidate page report different totals.” Keep unresolved discrepancies visible.

## 10. Corrections and editorial history

For material corrections, retain:
- date corrected;
- affected page/record/update;
- what was wrong;
- corrected information;
- reason and supporting source;
- whether the correction changes the interpretation.

Do not erase the earlier published position from the editorial history. Correct factual errors promptly and distinguish correction from a new development.

## 11. Minimum publication gate

A record should not be published as a confirmed fact if any of these apply:
- no identifiable source;
- no working, specific source URL (unless the source is an offline record with an explained access route);
- unclear identity match where identity matters;
- source does not support the wording;
- legal stage is inferred rather than sourced;
- material source conflict is hidden;
- an unknown value is represented as zero;
- date semantics are unclear.

Where the information is still useful, publish it with explicit attribution and a visible “reported”, “not checked”, “identity match pending”, or “source conflict” label rather than overstating certainty.

## 12. Implementation sequence

1. Add schema validation and a machine-readable audit report to the build.
2. Audit story updates and person activities for source objects, URLs, source dates, and status values.
3. Audit legal-case records for case identifiers, procedural stage, attribution, and date checked.
4. Audit affidavit records for identity match, candidate-page/ECI links, date checked, and scope of totals.
5. Audit office/posting records for source snapshot date and checked date.
6. Display source type, verification status, checked date, and discrepancy notes consistently in the interface.
7. Backfill and review records in priority order; do not automatically upgrade statuses merely to satisfy validation.

**Important:** Passing a code/schema validation means the record is structurally complete. It does not mean an editor has independently verified the factual claim.
