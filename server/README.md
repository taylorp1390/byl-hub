# Send game (test site)

A scorer taps **Send game**. The game waits on a private list at `/approve`. Approving it updates that league's Hub.

This folder is a Cloudflare Worker with a small D1 database. It publishes only the made-up leagues listed in `build.js`: the demo league, a practice league with games still to play, and Parkside League, which shows the demo's results in another league's colors and font. GitHub Pages does not use it, and the Send button stays hidden there.

| File | What it does |
|---|---|
| `src/index.js` | Receives games, runs the approval list, adds approved games to the Hub's files |
| `src/checks.js` | Checks a game against the schedule and roster |
| `src/access.js` | Confirms the approval page is opened by the owner |
| `src/approve.html` | The approval page |
| `src/setup.html` | The league setup form, at `/setup` |
| `src/setup.js` | Saves setup forms and their files, and shows them to the owner |
| `src/setups.html` | The owner's list of setup forms, at `/approve/setups` |
| `schema.sql` | The database |
| `waiting-games-sheet.gs` | Google Sheet script: hourly counts and the 24-hour reminder email |
| `../sw.js` | Opens the Scorekeeper with no signal. Copy it to every league folder |

## What approving needs

A final score that differs from the box score can't be approved until someone at the league is named as confirming it. The scorer types the name, or the owner does on the approval page. The name is kept with the game and never appears on the Hub, which shows "Box score under review".

## Test

`npm install`, then `CHROME=/path/to/chrome npm test`. Set `SHOTS=/some/folder` to keep screenshots.

## Set up

1. Create a D1 database, put its id in `wrangler.jsonc`, and run `schema.sql` on it.
2. Deploy with `npm run deploy`.
3. In Zero Trust, make a self-hosted Access application for the site's `/approve` path that allows only the owner's email.
4. Set `ACCESS_TEAM` (the part before `.cloudflareaccess.com`), `ACCESS_AUD` (the application's audience tag), `OWNER_EMAIL` and `COUNTS_KEY` (a long random secret) in Cloudflare. Until these are set, `/approve` refuses everyone.
5. Put `waiting-games-sheet.gs` in a Google Sheet and follow the note at its top.

Do not add a real league here while this repository is public. Do not change the site's address during a season: unsent games on a phone are tied to it.
