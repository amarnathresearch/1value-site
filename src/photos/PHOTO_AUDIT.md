# People photo audit

Audit date: 2026-12-11  
Source of truth: `src/data.js`, `var PEOPLE`  
Registry size: 43 profiles  
Profiles with a `photo` field: 14  
Profiles without a `photo` field: 29

This is an inventory, not a claim that all 29 entries should receive photographs. Do not add a portrait unless the person is correctly identified and the source page confirms a licence that permits reuse. Record the creator/attribution, licence and original source page in the profile's `photo` object. Prefer a locally archived, optimised image in this directory after checking the licence and attribution requirements.

## Public individuals needing a portrait search (15)

| Person key | Profile name | Status |
|---|---|---|
| `rajmohan` | A. Rajmohan | Portrait not yet verified |
| `paranthamen` | I. Paranthamen | Portrait not yet verified |
| `ramasubbu` | V. Ramasubbu | Portrait not yet verified |
| `palanivel` | K.P.S. Palanivel Rajan | Portrait not yet verified |
| `ag` | Vijay Narayan | Portrait not yet verified |
| `bharathi` | R.S. Bharathi | Portrait not yet verified |
| `senthil` | V. Senthil Balaji | Portrait not yet verified |
| `ahmadi` | Huzefa Ahmadi | Portrait not yet verified |
| `thirumurugan` | Theeran Thirumurugan | Portrait not yet verified |
| `aadhav` | Aadhav Arjuna | Portrait not yet verified |
| `elango` | N.R. Elango | Portrait not yet verified |
| `shanmugam` | P. Shanmugam | Portrait not yet verified |
| `duraimurugan` | Duraimurugan | Portrait not yet verified |
| `ravisankar` | M. Ravisankar | Portrait not yet verified |
| `trramesh` | T.R. Ramesh | Portrait not yet verified |

## Institutional profiles (12)

These should normally retain the site's court/agency icon treatment rather than use a person's face.

- `madurai` — Madurai Bench of the Madras High Court
- `mhc` — Madras High Court, Chennai
- `dvac` — DVAC
- `sc` — Supreme Court of India
- `cbi` — CBI
- `ed` — Enforcement Directorate (ED)
- `maduraisessions` — First Additional District and Sessions Court, Madurai
- `nilgirissessions` — Nilgiris District Sessions Court, Udhagamandalam
- `cbcid` — CB-CID, Tamil Nadu Police
- `sitv` — Special Investigation Team (Veeramani case)
- `pocsoche` — Special Court for POCSO cases, Chennai
- `hrce` — Hindu Religious and Charitable Endowments Department, Tamil Nadu

## Do not add portraits without editorial review (2)

- `mohan` — R. Mohan; profile is marked `noindex:true` and describes an accused person.
- `veeramani` — R. Veeramani; profile is marked `noindex:true` and describes an accused person.

## Publication checklist

For each proposed portrait:

1. Confirm the image actually depicts the person in the profile; do not rely on name similarity alone.
2. Open the original source page and verify the exact file's licence. A search result, a government website, or the presence of a file on Wikimedia Commons is not by itself sufficient proof of reuse rights.
3. Exclude files marked as unreviewed or disputed where the licence status is unclear.
4. Save an appropriately cropped, compressed copy in `src/photos/<person-key>.<ext>` and keep the original source URL in the profile metadata.
5. Include the creator, licence name and licence/source link in `photo.credit`, `photo.license` and `photo.link`.
6. Check the English and Tamil people directory, profile page, story cards, image loading and fallback behaviour before merging.

No new portrait has been published by this audit. The current avatar fallback remains in place until each image passes the checks above.
