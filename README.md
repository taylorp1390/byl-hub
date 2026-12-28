# League Hub and Scorekeeper

Each league is one folder with seven files:

| File | What it holds | Changes |
|---|---|---|
| `league.js` | Name, colors, rules, schedule and official scores | Every week |
| `stats.js` | Box scores exported from the Scorekeeper | Every week |
| `roster.js` | Teams and players | When rosters change |
| `logos.js` | League and team logos | At setup |
| `index.html` | The Hub | Same in every league |
| `scorekeeper.html` | The Scorekeeper | Same in every league |
| `sw.js` | Opens the Scorekeeper with no signal | Same in every league |

The main folder is BYL Hoops. `demo/` is a sample league with made-up teams and players.

## Set up a new league

1. Copy `demo/` to a new folder.
2. In `league.js`, set a new unique `id`, then the name, season, colors, rules and schedule. Clear `notice`. Set scores to `null` and status to `"upcoming"`.
3. In `roster.js`, list the teams and players. Give every player a permanent id.
4. In `logos.js`, replace the logos. A team without one shows its name only.
5. In `stats.js`, empty the braces.
6. Change the `<title>` line in both HTML files.
7. Run `node tools/check.js`.

## Publish a week

1. Enter the official scores in `league.js` and set each game to `"final"`.
2. Paste each Scorekeeper export into `stats.js`. Add any new players it lists to `roster.js`.
3. Run `node tools/check.js`.

## Playoffs

Regular season weeks are numbers. Playoff rounds are text, such as `"QF"`, `"SF"` and `"F"`. Playoff games do not count in the standings, but their box scores do count in player averages. Replace names such as `#1 Seed` with real team names before scoring the game.

## Change the Hub or Scorekeeper

Edit the main copy, then copy it to the other league folders and keep each folder's own `<title>` line. The check fails if a copy is out of date.

## Send game

The test site that lets scorers send games without copy and paste is in `server/`. See its README.
