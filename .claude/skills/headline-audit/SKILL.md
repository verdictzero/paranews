---
name: headline-audit
description: Audit the stories Paranews is showing for misfires (a racehorse called Wendigo, a stage show called Paranormal Activity, a budget "black hole"), fix the filters in pipeline/classify.ts and config/sources.yml, measure every change against the whole archive, and publish by the hybrid policy. Use for the daily scheduled audit, or whenever asked to check the feed for stories that do not belong.
---

# Headline audit

The site shows paranormal news. Its filters are keyword rules, so they keep
meeting new things that share the beat's words: a horse, a band, a ticker, a
product, an idiom, a stage show. This audit finds them, fixes the rules, and
proves each fix against every headline in the archive before it ships.

Precision over recall, always. A wrong beat is worse than a missed one, and a
rule that hides one real sighting is worse than ten misfires left up. Read the
"Design notes" in README.md once before starting: they record why the existing
rules are shaped the way they are.

## 0. Set up

```sh
git checkout main && git pull --ff-only origin main
npm ci            # only if node_modules is missing
node scripts/audit/snapshot.ts before
```

Never edit `data/`: the ingest bot owns it, and it commits every half hour.

## 1. Read what the site is showing

```sh
node scripts/audit/week.ts 2            # every visible story with coverage in the last 2 days
node scripts/audit/publishers.ts        # outlets mostly hidden already, and what of theirs still shows
node scripts/audit/week.ts 2 --hidden   # what was hidden; skim for real stories hidden by mistake
```

Read every line of the first listing, front page and every section. For each
story ask: is this a report about the beat (a sighting, an investigation, a
claim, a study, a release of files, a legend's history), or does it only
borrow the beat's words? Typical misfires:

- names: racehorses, bands and songs, companies, products, a person's nickname
  ("Washington Post Bigfoot Bob Woodward"), a town ("Webb City")
- media: films, TV, stage shows, games, books and book reviews, trailers,
  listings ("full details and when it's on"), recaps, cast news
- commerce: tickers and price pages, product launches, real estate, travel
  guides, mortgage software, procurement deals
- idioms: budget "black holes", "dark energy" around a person, "haunted by"
  a memory, "close encounters" with wildlife, "near-death experiences" that
  are close calls, "spirit of service"
- formats: social clips (two or more hashtags, "(@handle)"), digests that list
  a dozen items, event notices and fundraisers, weather pages
- explained things: a boom with smoke or a named cause, a lenticular cloud

Also note real stories that are hidden, or filed under the wrong beat. Those
are fixed the same way, by narrowing the rule that misfired.

For any story you are unsure of:

```sh
node scripts/audit/members.ts "<headline prefix>"   # its members, their beats, flags and outlets
node scripts/audit/why.ts "<headline>"              # which rules it matched, and which vetoed
```

A story stays visible unless a strict majority of its members carry a hidden
flag, so a misfire with five write-ups needs a rule that catches most of them,
or an outlet list entry if one outlet is the problem.

## 2. Write each candidate rule, then measure it

Put candidates in a scratch file outside the repo (`export const C = { name: /…/i }`)
and measure them against all ~20,000 headlines:

```sh
node scripts/audit/measure.ts /path/to/candidates.mjs 80
```

It lists every currently visible headline the rule would change. Read every
one. If a single real story is among them, narrow the rule and measure again.
Then write two or three headlines the rule must *not* reach (the same words,
used for the real thing) and check them with `why.ts`.

Lessons already paid for:

- Name the thing, not the word. `\bwendigo\b` near `aintree|gold cup|jockey`,
  not `\bwendigo\b`. `\barkansaw kid\b`, not `\bmeteorite\b`.
- A topic rule's `unless` vetoes the whole rule, not just one alternative. A
  ghost guard that names `neutrino` drops Ghosts from any ghost headline
  mentioning a neutrino.
- `[^.]{0,60}` stops at the full stop in "U.S."; use `.{0,60}` when the window
  must cross an abbreviation.
- Mind the flags. A regex without `i` is case-sensitive, which is sometimes
  the point: the Paranormal Activity rule relies on a title keeping its
  capitals in a sentence-case headline.
- Never put long runs of `.*` or nested quantifiers in a pattern; one
  catastrophic regex once froze the whole pipeline.
- "release details", "official video", "preview", "what to watch",
  "donates", "actress", "shoes", "fixtures", "stage", "tour" all have real
  beat uses. Each was narrowed after a measurement or an edge case.
- A celebrity's own sighting is a claim and stays; a theatre's haunting stays;
  a hotel nominated for "Best Haunted Hotel" stays.
- Prefer an outlet in `publishers.entertainment` / `publishers.offbeat` in
  config/sources.yml when one outlet's whole output is the problem (a racing
  paper, a stock-signals site, a music blog). Check its archive first:
  `node scripts/audit/publishers.ts 1 0` lists every outlet's leaking headlines.

## 3. Apply

- Headline patterns go in `pipeline/classify.ts`: `ENTERTAINMENT` (fiction
  and its promotion), `OFFBEAT` (names, products, commerce, idioms that hide
  the story), a topic rule's `unless` (when the story should lose one beat but
  may keep another), or `GATHERING` (events about the beat). Each new pattern
  gets a comment that quotes the real headline it is for.
- Add every misfire and every control to `pipeline/classify.cases.txt`
  (`=hidden | …`, `+ghosts =shown | …`, `-science | …`). The test suite runs
  every line. Never delete or weaken an existing case to make a change pass;
  if one fails, the change is wrong.

## 4. Verify

```sh
npm test && npm run typecheck && npm run build
node scripts/audit/snapshot.ts after
node scripts/audit/diff.ts before after
```

Read every NEWLY HIDDEN and NEWLY SHOWN headline in the diff, and every
visible story removed. Anything that should not be there means a rule is too
broad: go back to step 2.

## 5. Publish: the hybrid policy

Push directly to `main` only when **all** of these hold:

- the diff's SUMMARY has `newly_hidden` ≤ 20 and `newly_shown` ≤ 5, and you
  have read every one of them;
- the only files changed are `pipeline/classify.ts`,
  `pipeline/classify.cases.txt` and the publisher lists in
  `config/sources.yml`;
- tests, typecheck and build pass.

Otherwise (more headlines than that, or any change to clustering,
visibility, ranking, the scripts, the workflows or anything else), push a
branch named `audit/<YYYY-MM-DD>` and open a pull request against `main` with
`gh api repos/verdictzero/paranews/pulls -f title=… -f head=… -f base=main -f body=…`.
The body lists each rule added and every headline it hides and shows. Do not
merge it; the owner reviews it.

If nothing needs changing, change nothing and say so.

Commit messages follow the repository's style: a short subject, then a body
that names the real headlines each rule is for and the measured effect
("hides 14 headlines, surfaces none").

## 6. After a direct push

Wait for the "Update site" run for your commit
(`gh api "repos/verdictzero/paranews/actions/runs?head_sha=<sha>"`), confirm
it succeeded, then fetch the live pages (`https://news.asr.institute/` and
`/topic/<beat>/`) and confirm the hidden headlines are gone. If your change
broke the run, revert it with a new commit.

## 7. Report

End with a short summary for the owner: misfires found (with examples),
rules added, headlines hidden and shown, the route taken (pushed, or the pull
request's link), and anything doubtful you left alone and why.
