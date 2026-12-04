# Neutreeno Performance — prototype

A clickable prototype of the Neutreeno performance review app. It uses **made-up people only**.

## How to open it
Double-click `index.html`. It opens in your web browser. No internet or installation needed.

**Sign in:** pick who you are and enter the shared demo password. You stay signed in on that browser until you click **Sign out** (top banner). The password only keeps casual visitors out; it isn't real security, because the site has no server and its files are public on GitHub. The online version is at https://izzydriscoll.github.io/performance-demo/ (opening `index.html` straight from the folder may not be able to check the password in every browser).

You see the app as the person you signed in as (shown at the top right). To see it as someone else, **Sign out** and sign in as them. The made-up team mirrors the shape of the real Neutreeno org chart (November 2026). Good ones to try:
- **Maya Okafor** (Ops & Finance Lead): her own review, her team, the CEO's review (she writes it), and **All reviews** (Ops access).
- **Daniel Reyes** (CEO): his own review (written by Maya) and his direct reports. He can't see reviews further down the tree.
- **Leo Marchetti** (Head of Software): see Theo's side-by-side and the logged review discussion.
- **Theo Becker** (team member): his results after the review discussion, with the meeting transcript.
- **Ryan Patel** (BDR): a role with no scorecard yet.

Use **Light / Dark** at the top to switch colour mode. Your choice is remembered; until you pick one, it follows your computer's setting.

Changes are saved in your browser only. **Reset demo data** (top banner) puts everything back to the start.

## Publishing a change
When you change any file, bump the version in `index.html`: the `app-version` line near the top and the `?v=` on every stylesheet and script (they should all match). Visitors then get the new version straight away instead of an old copy their browser kept.

## What's in the folder
| File | What it is |
|---|---|
| `index.html` | The page you open |
| `app.js` | How the app behaves (screens, grading, buttons) |
| `styles.css` | How it looks: colours, fonts and shapes from the *Neutreeno Design System* |
| `theme.js` | The light / dark mode switch |
| `gate.js` | The sign-in screen's shared password (stored scrambled, never in plain text) |
| `assets/` | Neutreeno logos (white wordmark in the menu, dot mark as the browser-tab icon) |
| `data/framework-original.js` | The original scorecard wording and talent bar, taken from *Neutreeno Performance Review Scorecard.xlsx*, *Talent Bar v8* and the Q2 2026 review files (see *Role scorecards* below). Kept as written |
| `data/framework-simple.js` | The simplified scorecard: plain-English wording and fewer lines (same levels and talent bar) |
| `data/framework.js` | Chooses which scorecard the app uses (simplified by default) |
| `data/demo-data.js` | The made-up people, reviews, OKRs and 1:1s |

## Scorecard versions
There are two versions of the scorecard: **Simplified** (the default) and **Original**.
- **To compare them:** on the *Scorecard & talent bar* page, use the **Version** menu. This only changes your own browser.
- **To go back to the original for everyone:** in `data/framework.js`, change `DEFAULT_VERSION` from `'simple'` to `'original'`.

Every simplified line reuses one original line's ID, so ratings carry across when you switch versions.

## Role scorecards
Everyone shares the Culture and Deliverables lines; the Skills lines depend on the role.

| Scorecard | Taken from | Demo person |
|---|---|---|
| Operations & Finance | *Neutreeno Performance Review Scorecard.xlsx* (Ops Assessment) | Maya, Sam |
| Software | *Neutreeno Performance Review Scorecard.xlsx* (Software Assessment) | Leo, Theo, Nina, Priya |
| Carbon Analyst | *Neutreeno Performance Review Scorecard.xlsx* (Carbon Analyst - Product) | Aisha, Kwame |
| Carbon Data Engineer | Q2 2026 review file, *Engineering/Carbon Models* | Zara |
| Climate Systems Engineering Lead | Q2 2026 review file, *Engineering/Carbon Models* | Hannah |
| Head of Product | Q2 2026 review file, *Management* | Elena |
| Head of Climate Science | Q2 2026 review file, *Management* | Alan |
| CEO & Founder | Q2 2026 review file, *Management* | Daniel (reviewed by Maya) |
| Account Executive | Q2 2026 review file, *Commercial* | Jade, Felipe |
| Customer Success | Q2 2026 review file, *Commercial* | Fatima |

Only the wording of each level was copied from the review files, never anyone's ratings or feedback. Wording written about one person ("his…") was made neutral ("their…").
There's no scorecard yet for Decarbonisation Model Engineers, the Founding UX Designer, the Head of Revenue, ML Engineers, BDRs or RevOps.

## Review cycle
- Self-review and team lead review are both due on **7 Feb** (and 7 Aug).
- The review discussion is due on **14 Feb** (and 14 Aug). The team lead logs it with notes and the meeting transcript; results then appear for the employee.

## Who can see what
- **Everyone** sees their own self-review, and their team lead's review of them after the review discussion, along with the notes and transcript.
- **Direct team lead** writes the team lead review, sees the self-review once they've submitted their own, and logs the review discussion.
- **The CEO** has no team lead, so the **Ops & Finance Lead** does all of that for the CEO's review. They don't become the CEO's team lead for anything else (OKRs, 1:1s, the org chart). The reviewer is set by `reviewerId` in `data/demo-data.js`.
- **Ops access** (Ops & Finance Lead and Ops Specialist) can read every submitted review, to run the cycle.
- Nobody else. Not your team lead's team lead, and not colleagues at the same level or in other teams.

## Grading rules
- Each line is rated Poor → Basic → Intermediate → Advanced → Exceptional.
- Section grade = average of its lines, rounded to the nearest level.
- Area grade (Culture, Deliverables, Skills) = average of its section grades, rounded.
- Compared with the talent bar for the person's seniority: below = Underperformer, at = Above the Bar, above = A-player.
- Overall: Underperformer if any area is below the bar; A-player if two or more areas are above; otherwise Above the Bar.
