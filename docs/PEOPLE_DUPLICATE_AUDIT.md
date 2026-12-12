# People directory duplicate audit

**Audit basis:** repository data on the `main` branch at the start of this change.  
**Purpose:** distinguish duplicate identity records from repeated references and namesakes. This is a data audit, not a claim that every public identity has been independently verified.

## Findings

### Main People records

The 55 canonical entries in `src/data.js` contain no exact duplicate English display names after case, punctuation and spacing normalization.

This does not prove that every identity is unique. Initials, aliases, transliteration variants and incomplete names can conceal overlaps. Those require source-backed identity review.

### MLA directory

`src/mlas.js` contains the Assembly directory. Several rows intentionally use the same ID as an existing canonical People record (for example, `vijay`, `rajmohan`, `udhay` and `eps`). These are cross-references to one person, not extra People profiles. Do not create a second person record for a directory row that already points to a canonical ID.

The directory also contains many people whose IDs are constituency-specific. Similar or repeated names must not be merged without checking constituency, party, official Assembly listing and other identifying details.

### IAS/IPS identity overlaps requiring review

The following names occur in both `src/data.js` and `src/iasips.js` and should be checked against cadre/batch and official posting records before any consolidation:

| Main People key | Officer data key | Display name | Audit status |
|---|---|---|---|
| `arun` | `a_arun` (IPS) | A. Arun | Likely same named officer; verify with official IPS civil-list identity and posting history before linking |
| `radhika` | `a_radhika` (IPS) | A. Radhika | Possible overlap; identity not established by name alone |
| `venkataraman` | `g_venkataraman` (IPS) | G. Venkataraman | Possible overlap; reconcile the different role/posting descriptions against dated official orders |

**No records were deleted or merged by this audit.** The main People profiles are used by story references and profile URLs. A premature merge could redirect a story to the wrong individual or erase a separate person's history.

## Safeguards added

The build now reports possible canonical People display-name collisions after conservative case/punctuation normalization as review warnings, not build failures. This is deliberate: identical names can belong to different people, and the current data includes both cross-directory identities and possible namesakes. The warning output must be reviewed; it never merges records.
- duplicate MLA directory IDs;
- duplicate constituency rows;
- duplicate officer IDs within the IAS or IPS list.

The checks do not auto-merge similar names. They make collisions visible in build logs. Duplicate directory IDs and duplicate constituency rows remain build failures. If two genuinely different people share an identical display name, their profiles should be distinguished using reliable identifying context.

## Next reconciliation steps

1. Verify each candidate overlap against an official cadre/batch identifier and dated posting/order.
2. Add an explicit canonical People ID to officer rows only after identity is established.
3. Render the officer posting as a dated role/posting on that canonical profile rather than a second person identity.
4. Keep historical postings and source snapshots; do not overwrite old positions with current ones.
5. Review transliteration and alias matches separately; exact-name validation cannot detect all of them.
