# Public-reaction assessment guide

## Purpose and limits

1value may record a source-linked assessment of the public reaction documented around a particular story update. It is not a measure of the private emotions of named people, a population-wide poll, a legal finding, or a scientific psychological instrument.

Use this field only when the source material contains evidence of public reaction. Do not infer it from a headline, the seriousness of an allegation, the writer's tone, or the fact that a story attracted coverage. A person's appearance in an update does not mean that they caused or endorsed the reaction.

The interface reports eight core emotion dimensions inspired by common emotion taxonomies: anger, anticipation, joy, trust, fear, surprise, sadness and disgust. This is a practical coding set, not an exhaustive list of human emotions.

## Data format

Add `publicReaction` to an individual update in `src/data.js` or a file under `src/stories/`:

```js
{
  date: "2026-12-10",
  n: 2,
  type: "reaction",
  text: "A dated summary of the development.",
  sources: [
    { n: "Publication name", u: "https://example.org/source-report" }
  ],
  publicReaction: {
    intensity: 5,
    emotions: {
      anger: 6,
      anticipation: 3,
      joy: 0,
      trust: 2,
      fear: 4,
      surprise: 5,
      sadness: 3,
      disgust: 1
    },
    basis: "Direct public statements reported by two independent sources",
    evidence: "Briefly describe exactly what the cited sources document."
  }
}
```

The example values are illustrative only. Never copy them as real scores. The application displays an assessment only when all eight emotion values and the overall intensity are numeric values from 0 to 10, an evidence note and a basis are present, and the parent update has at least one source URL.

## Rating rubric

Use the same scale consistently:

- **0** — No evidence of this emotion in the reviewed material.
- **1–2** — Very limited or isolated evidence.
- **3–4** — Limited but identifiable evidence.
- **5–6** — Moderate, clearly documented evidence.
- **7–8** — Strong or repeated evidence across the reviewed material.
- **9–10** — Exceptionally strong, broad or sustained evidence in the reviewed material.

For overall intensity, rate the strength and breadth of the documented public reaction, not how morally serious or harmful the underlying event seems. A single dramatic quote should not by itself justify a high score. Explain the evidence and scope in the `evidence` field and name the evidence type in `basis`.

## Evidence and review rules

1. Read the linked source material, not only its headline or search snippet.
2. Prefer multiple independent sources. If only one source exists, say so in `basis`.
3. Distinguish reported public statements, demonstrations, survey findings, official reactions and a journalist's interpretation.
4. Do not treat social-media posts as representative of the public unless a defensible sampling method is documented.
5. Do not assign a score when evidence is missing, contradictory or too thin. Leave `publicReaction` absent.
6. Reassess when stronger evidence appears; retain dated source links and explain material changes in the evidence note.
7. Avoid attributing a reaction to a named person unless the source directly supports that attribution.

## How the site aggregates scores

The story page averages complete assessments attached to its updates in the selected time range. The person page displays assessments from updates involving that profile, with an explicit warning that this is not a measure of the person's emotions and does not prove causation. Each assessment can be expanded to inspect its date, evidence note, basis and source links.

The 30-day, 90-day, one-year, five-year and all-time filters apply to both activity and assessment summaries. A period with no complete assessments displays **Not yet assessed** rather than a zero score. Zero is a valid rating only when reviewed evidence supports it.

## Attention versus impact

Page views and media attention are separate from public-reaction intensity and real-world consequences. The current repository has GoatCounter tracking disabled (`GOATCOUNTER = ""` in `build.js`). Do not publish an attention-versus-impact comparison until reliable page-view data is enabled and the metric is clearly labelled as attention, not impact.
