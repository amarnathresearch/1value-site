# 1value.in

Tamil Nadu, India and world stories, followed to the end.

## Folders

- `src/data.js`   All stories, people and sources. This is the only file you edit day to day.
- `src/app.js`    Page design and wording in English and Tamil.
- `src/styles.css` Colours, fonts and layout.
- `build.js`      Turns the files above into the finished website in the folder `site`.
- `.github/workflows/deploy.yml` Publishes the site on GitHub Pages automatically.

## Addresses

Every page has a fixed address in English and in Tamil:

- Home: `/` and `/ta/`
- Story: `/story/tn-2026-001-fake-ai-books-public-libraries/` (story ID + short name)
- One update inside a story: add `#2026-11-10-1` (date + its order on that day)
- Person: `/person/a-rajmohan/`
- People list: `/people/`, rules: `/about/`

Story IDs: `TN-` Tamil Nadu, `IN-` India, `WD-` world, then year and number, e.g. `TN-2026-002`.
Never change a story's ID or slug after publishing, or old shared links will break.

## Adding or editing a story

1. Open `src/data.js` on GitHub and click the pencil icon.
2. Copy an existing story or update, change the text, dates and sources.
3. Click "Commit changes". The site rebuilds and goes live in about a minute.
4. If the build fails, open the "Actions" tab on GitHub. The error message says what to fix
   (for example a missing source or a misspelt person id).

## Search engines (SEO)

Each page has its own title, description, canonical address, English and Tamil alternates,
share preview tags (WhatsApp, X, Facebook) and structured data for Google.
`sitemap.xml` and `robots.txt` are made automatically.
After going live, add the site to Google Search Console and submit `https://1value.in/sitemap.xml`.

People who are only accused, or private people, can be kept out of search results:
add `noindex:true` to their entry in `PEOPLE`.

## Visitor counts

1. Create a free account at goatcounter.com, for example with the code `onevalue`.
2. In GoatCounter settings, turn on "Allow adding visitor counts on your website".
3. In `build.js`, set `GOATCOUNTER = "onevalue"`.
4. Counts appear as 950, 1.2K, 26K, 1.5M. A page's count stays hidden until it reaches
   `SHOW_VIEWS_FROM` (100 by default). Counts can lag by a few hours.

## First-time setup on GitHub

1. Create a repository and upload everything in this folder (keep the folder structure).
2. Settings, Pages: set "Source" to "GitHub Actions".
3. Settings, Pages, Custom domain: enter `1value.in`.
4. At your domain company, add the DNS records GitHub shows on that page.

## Preview on your own computer

    node build.js
    python3 -m http.server -d site 8000

Then open http://localhost:8000

## Companies and media

- `src/companies.js`: every company has a fixed number from 2001 upwards. Address: `/company/2011/tata-consultancy-services/`.
- `src/media.js`: every newspaper, TV channel, news website or YouTube channel has a fixed number from 3001 upwards. Address: `/media/3041/the-news-minute/`.
- Money figures (₹ crore), employee counts and court cases are added only with a source link from an annual report,
  a stock exchange filing, a company filing or a published news report. Never estimate a figure.
- A media page lists every 1value update that cites that outlet. This works through the `match` names,
  which must match the publication names used in story sources.
- Set `checked` to the date when someone has checked a profile against its sources.

## Hot now and movies

- `HOT` at the end of `src/data.js`: one or two big items shown at the top of the home page. Items older than 3 days hide themselves.
- `src/movies.js`: recent Indian films, numbered from 4001 (`/movie/4001/train-2026/`). The score is the plain average
  of published critics' ratings out of 5, each linked. 1value does not rate films itself. Summaries are in our own words.

## Story files

Stories can live in `src/data.js` or in separate files in `src/stories/` (for example `src/stories/batch-h1.js`).
The build adds every file in `src/stories/` after `data.js`, in name order, and publishes them together.
A story file can add people with `Object.assign(PEOPLE, {...})`, districts with `Object.assign(DISTRICTS, {...})`,
and stories with `STORIES.push({...})`. To check one file on its own:

    OUT=/tmp/check BATCH=src/stories/batch-h1.js node build.js

## Coverage and language (December 2026)

- **All of India.** 1value covers stories from every Indian state and union territory, plus world stories.
  Tamil Nadu stories use `scope:"tn"` with a `district`. Stories from any other state use `scope:"national"`,
  a `state` key (for example `"kerala"`, `"uttar-pradesh"`, `"delhi"`; the full list is `STATES` in `src/app.js`)
  and a `place` such as `{en:"Kochi, Kerala"}`. Stories that concern the whole country use `scope:"national"`
  without `state`. The home page has a State filter.
- **English only.** The site publishes English pages only (`LANGS` in `build.js`). Tamil text (`ta`) in the data is
  optional for new stories and can be left out. Old `/ta/...` addresses forward to the English page.
- When choosing new stories, look across all states, not only Tamil Nadu, and keep a balance of regions and parties.


## Public-reaction assessments

Story updates may include an optional `publicReaction` annotation. The story and people pages show 0–10 public-reaction intensity and eight core emotion dimensions only when an update has a complete assessment, an evidence note and source links. Scores are human-coded editorial assessments, not automatically generated sentiment, population polling or a measure of an individual's emotions. See [the assessment guide](docs/PUBLIC_REACTION_ASSESSMENT.md) before adding scores.
