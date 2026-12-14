# Person record assessment methodology

## What the chart measures

The person-page chart counts unique, source-linked public-record events explicitly assessed by an editor. It is not a character score, popularity score, measure of private conduct, or a finding that a person is good or bad. It does not infer causation from a person's presence in a story.

## Categories

- `positive`: a documented favourable public outcome or measurable public-service output directly attributable to the person. Describe the specific output; do not imply that the wider policy succeeded unless outcome evidence supports that conclusion.
- `negative`: an adverse finding made by a competent court or official fact-finding body. A conviction under appeal remains a trial-court finding and must be described with its appellate status. Do not treat an FIR, arrest, charge, chargesheet, inquiry, criticism, or allegation as an adverse finding.
- `pending`: allegations or investigations that have not resulted in an established finding. In the data, pending matters use `polarity: "negative"` with `basis: "reported_allegation"` and `status: "pending"`; the chart renders them in a separate pending category.
- `mixed`: the same underlying event has material favourable and adverse findings, each supported by evidence.
- `neutral`: a relevant, source-linked event that is neither a favourable outcome nor an adverse finding.

## Evidence requirements

1. Every assessment must be attached to the exact dated activity or story update and retain its source URL(s).
2. Use a stable `eventId` for the same underlying event across profiles so each profile counts that event once.
3. State a precise `basis` and `status`; never infer a verdict from an investigation step or a media headline.
4. Distinguish an official announcement from independently verified implementation or outcomes.
5. If a source does not identify the person as a direct participant, do not attach the assessment to that person's chart.
6. Do not convert an absence of records into a zero. Unclassified records remain unclassified.
7. Revisit classifications when an appeal, acquittal, final judgment, inquiry report, or correction changes the record.

## Initial evidence-linked entries (14 December 2026)

- `vijay-appointments-2026-12-07`: positive documented public-service output. The activity records the Chief Minister handing over appointment orders for 1,061 posts and cites a mirror of DIPR Press Release No. 1188. This records the announced appointment output only; it does not rate the quality or long-term effect of the appointments.
- `veeramani-sit-fir-2026-12-11`: pending allegation, shared across the profiles of the seven named police officers and R. Veeramani. The entries cite The News Minute and DT Next reports of the SIT FIR. The FIR is not treated as proof of guilt.

These are the first backfilled records, not a complete review of every person or story in the directory. The chart's unclassified count must remain visible until each underlying record has been reviewed. In particular, the current initial batch does not imply that people with no classified event have no positive or adverse public record.
