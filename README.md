# League Hub and Scorekeeper

Each league is one folder with these files:

| File | What it holds | Changes |
|---|---|---|
| `league.js` | Name, colors, rules, schedule and official scores | Every week |
| `stats.js` | Box scores exported from the Scorekeeper | Every week |
| `roster.js` | Teams and players | When rosters change |
| `logos.js` | League and team logos | At setup |
| `index.html` | The Hub | Same in every league |
| `scorekeeper.html` | The Scorekeeper | Same in every league |
| `icon-*.png`, `app.webmanifest` | The Home Screen icon, made by `tools/icons.js` | When the name, colors or logo change |
| `sw.js` | Opens the Scorekeeper with no signal | Same in every league |

The main folder is BYL Hoops. `demo/` is a sample league with made-up teams and players.

## Set up a new league

1. Copy `demo/` to a new folder.
2. In `league.js`, set a new unique `id`, then the name, season, colors, rules and schedule. Clear `notice`. Set scores to `null` and status to `"upcoming"`.
3. In `roster.js`, list the teams and players. Give every player a permanent id. A new id is random, such as `p-7kq2mx94htzb`, and never made from a name or team. Ids already in use stay as they are.
4. In `logos.js`, replace the logos. A team without one shows its name only.
5. In `stats.js`, empty the braces.
6. Make the Home Screen icon: `npm ci` in `server/`, then `CHROME=/path/to/chrome node tools/icons.js your-folder`.
7. Change the `<title>` line in both HTML files.
8. Run `node tools/check.js`.

## A league's own look

All of it is in `league.js`, and applies to the Hub and the Scorekeeper.

- `colors`: keep `background` and the panels dark, because the text is white.
- `font`: the heading font. `"classic"` (used when it is left out), `"bold"`, `"modern"`, `"clean"` or `"sharp"`. Small text is the same everywhere.
- `shortName`: the name under the Home Screen icon. Phones cut off names longer than about 12 letters.
- No logo: set `LEAGUE_LOGO` to `""` in `logos.js`. The icon then shows the league's initials.

`server/parkside/` is a sample in electric blue and gray.

## Publish a week

1. Enter the official scores in `league.js` and set each game to `"final"`.
2. Paste each Scorekeeper export into `stats.js`. Add any new players it lists to `roster.js`.
3. Run `node tools/check.js`.

## Player ids and emails

- An id belongs to one person. Keep it when the name, number or team changes, and never give it to anyone else.
- The Scorekeeper gives a new player a random id. Players it added before are offered by name, and picking one keeps their id. On another phone, the same person gets a second id until the first is in `roster.js`. The approval page and `tools/check.js` point out likely repeats.
- Player emails and phone numbers are private. They never go in this repository or in any file the site serves, and the check fails if one does.

## Games on another night, and forfeits

- A game on a different night from the rest of its week gets its own date in `league.js`: `{ date:"Wed, Jan 13, 2027", time:"8:00 PM", ... }`.
- A forfeit has `status:"final"`, both scores as numbers, and `forfeit:"home"` or `forfeit:"away"` for the team that did not play. It has no box score.
- `rules.forfeitPoints` is what the winner's score counts as. With `0`, a forfeit is a win and a loss and point difference stays the same.

## Ties in the standings

`rules.tiebreak` is `"head to head"` or `"point difference"`. Head to head counts only the games among the tied teams: best record in those games, then best point difference in them, then point difference in every game.

## What the check finds

`node tools/check.js` runs on every code change. A **PROBLEM** must be fixed: impossible dates, two games on one court, a team in two places, scores that differ from the schedule. A **Look at** line may be fine: repeated numbers, two names that may be one person, a box score that does not add up to the final. Its own tests run with `node --test tools/check.test.js`.

## Playoffs

Regular season weeks are numbers. Playoff rounds are text, such as `"QF"`, `"SF"` and `"F"`. Playoff games do not count in the standings, but their box scores do count in player averages. Replace names such as `#1 Seed` with real team names before scoring the game.

## Change the Hub or Scorekeeper

Edit the main copy, then copy it to the other league folders and keep each folder's own `<title>` line. The check fails if a copy is out of date.

## Send game

The test site that lets scorers send games without copy and paste is in `server/`. See its README.
