import type { SqlSection } from "../../lib/sql-types.ts";
import { eteam, game, goal } from "./data.ts";
import { joinDiagram, pipeline, table } from "./helpers.ts";

const gameRows = game.rows as (string | number)[][];
const goalRows = goal.rows as (string | number)[][];
const eteamRows = eteam.rows as (string | number)[][];

const gameLabel = (r: (string | number)[]) => `${r[0]} ${r[3]} v ${r[4]}`;

const q = ["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"] as const;

export const joinOperation: SqlSection = {
  slug: "join",
  title: "JOIN",
  blurb: "Combine two tables row by row - the football database with matches, goals and teams.",
  source: "https://sqlzoo.net/wiki/The_JOIN_operation",
  lessons: [
    {
      id: "join-1",
      num: 1,
      title: "Goals scored by Germany",
      prompt: "Show the matchid and player name for all goals scored by Germany (teamid = 'GER').",
      query: `SELECT matchid, player
FROM goal
WHERE teamid = 'GER'`,
      tables: ["goal"],
      steps: [
        {
          title: "FROM goal: one row per goal",
          body: "Each row records who scored, for which team, in which match and at what minute.",
          clause: "FROM",
          line: 1,
          check: "SELECT * FROM goal",
          visual: [
            table(goal.columns, goal.rows, { label: "goal", caption: `${goal.rows.length} sample goals` }),
            pipeline([...q], "FROM", { FROM: "read goal", WHERE: "teamid = GER" }),
          ],
        },
        {
          title: "WHERE teamid = 'GER'",
          body: "Five German goals in the sample, two of them by Mario Gomez.",
          clause: "WHERE",
          line: 2,
          check: "SELECT matchid, player FROM goal WHERE teamid = 'GER'",
          visual: [
            table(
              ["matchid", "player"],
              [
                [1001, "Mario Gomez"],
                [1012, "Mario Gomez"],
                [1012, "Mesut Özil"],
                [1004, "Miroslav Klose"],
                [1004, "Mario Gomez"],
              ],
              { label: "rows after WHERE", highlightColumns: [0] }
            ),
            { kind: "answer", label: "answer", value: "5 goals" },
          ],
        },
      ],
      result: {
        columns: ["matchid", "player"],
        rows: [
          [1001, "Mario Gomez"],
          [1012, "Mario Gomez"],
          [1012, "Mesut Özil"],
          [1004, "Miroslav Klose"],
          [1004, "Mario Gomez"],
        ],
      },
    },
    {
      id: "join-2",
      num: 2,
      title: "Match 1012",
      prompt: "Show id, stadium, team1, team2 for game 1012.",
      query: `SELECT id, stadium, team1, team2
FROM game
WHERE id = '1012'`,
      tables: ["game"],
      steps: [
        {
          title: "Match ids are the join key",
          body:
            "`game.id` identifies a match, and `goal.matchid` refers to it - that is why these tables can be joined. Here we only read one game.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, stadium, team1, team2 FROM game WHERE id = '1012'",
          visual: [
            table(["id", "stadium", "team1", "team2"], [[1012, "National Stadium, Warsaw", "POL", "GER"]], {
              label: "the match",
              highlightColumns: [0],
            }),
            pipeline([...q], "WHERE", { FROM: "read game", WHERE: "id = 1012" }),
          ],
        },
        {
          title: "Text vs number",
          body:
            "The solution compares `id = '1012'` with quotes: id is stored as text in SQLZOO's MySQL schema. SQLite is flexible here, MySQL would silently coerce too - but quoting the right type is the honest habit.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id, stadium, team1, team2 FROM game WHERE id = 1012",
          visual: [
            table(["id", "stadium", "team1", "team2"], [[1012, "National Stadium, Warsaw", "POL", "GER"]], {
              label: "result",
            }),
            { kind: "answer", label: "answer", value: "POL 1 - 2 GER", sub: "goals in this match" },
          ],
        },
      ],
      result: {
        columns: ["id", "stadium", "team1", "team2"],
        rows: [[1012, "National Stadium, Warsaw", "POL", "GER"]],
      },
    },
    {
      id: "join-3",
      num: 3,
      title: "Every German goal with its match",
      prompt: "Show the player, teamid, stadium and mdate for every German goal.",
      query: `SELECT player, teamid, stadium, mdate
FROM game
JOIN goal ON game.id = goal.matchid
WHERE teamid = 'GER'`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "The join: match goal rows to game rows",
          body:
            "`JOIN` pairs every goal with the game whose `id` equals its `matchid`. Matching rows are glued side by side; non-matching ones disappear.",
          clause: "JOIN",
          line: 2,
          visual: [
            joinDiagram(
              { title: "goal (matchid)", rows: goalRows.map((r) => `${r[0]} · ${r[2]}`) },
              { title: "game (id)", rows: gameRows.map(gameLabel) },
              goalRows.map((r, gi) => ({ left: gi, right: gameRows.findIndex((g) => g[0] === r[0]), label: `match ${r[0]}` })),
              { label: "id = matchid", caption: "every goal finds exactly one game" }
            ),
            pipeline([...q], "JOIN", { FROM: "read game", JOIN: "goal ON id = matchid" }),
          ],
        },
        {
          title: "Filter the joined rows",
          body: "After the join, WHERE acts on columns from both tables - `teamid` comes from goal, `stadium` from game.",
          clause: "WHERE",
          line: 3,
          check: "SELECT player, teamid, stadium, mdate FROM game JOIN goal ON game.id = goal.matchid WHERE teamid = 'GER'",
          visual: [
            table(
              ["player", "teamid", "stadium", "mdate"],
              [
                ["Mario Gomez", "GER", "Wrocław Stadium", "2012-06-08"],
                ["Mario Gomez", "GER", "National Stadium, Warsaw", "2012-06-12"],
                ["Mesut Özil", "GER", "National Stadium, Warsaw", "2012-06-12"],
                ["Miroslav Klose", "GER", "Gdansk Stadium", "2012-06-13"],
                ["Mario Gomez", "GER", "Gdansk Stadium", "2012-06-13"],
              ],
              { label: "result", highlightColumns: [2] }
            ),
            { kind: "answer", label: "answer", value: "5 rows" },
          ],
        },
      ],
      result: {
        columns: ["player", "teamid", "stadium", "mdate"],
        rows: [
          ["Mario Gomez", "GER", "Wrocław Stadium", "2012-06-08"],
          ["Mario Gomez", "GER", "National Stadium, Warsaw", "2012-06-12"],
          ["Mesut Özil", "GER", "National Stadium, Warsaw", "2012-06-12"],
          ["Miroslav Klose", "GER", "Gdansk Stadium", "2012-06-13"],
          ["Mario Gomez", "GER", "Gdansk Stadium", "2012-06-13"],
        ],
      },
    },
    {
      id: "join-4",
      num: 4,
      title: "Every goal by a Mario",
      prompt: "Show the team1, team2 and player for every goal scored by a player called Mario.",
      query: `SELECT team1, team2, player
FROM game
JOIN goal ON game.id = goal.matchid
WHERE player LIKE 'Mario%'`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Join first, filter second",
          body:
            "The join pairs each goal with its game. `player LIKE 'Mario%'` then keeps Mario Gomez and Mario Balotelli - two different players!",
          clause: "WHERE",
          line: 3,
          check: "SELECT team1, team2, player FROM game JOIN goal ON game.id = goal.matchid WHERE player LIKE 'Mario%'",
          visual: [
            table(
              ["team1", "team2", "player"],
              [
                ["GER", "POR", "Mario Gomez"],
                ["POL", "GER", "Mario Gomez"],
                ["GER", "NED", "Mario Gomez"],
                ["ITA", "FRA", "Mario Balotelli"],
              ],
              { label: "result", highlightColumns: [2] }
            ),
            {
              kind: "buckets",
              label: "who matches",
              buckets: [
                { label: "Mario%", items: [{ value: "Mario Gomez" }, { value: "Mario Balotelli" }] },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["team1", "team2", "player"],
        rows: [
          ["GER", "POR", "Mario Gomez"],
          ["POL", "GER", "Mario Gomez"],
          ["GER", "NED", "Mario Gomez"],
          ["ITA", "FRA", "Mario Balotelli"],
        ],
      },
    },
    {
      id: "join-5",
      num: 5,
      title: "Early goals with coaches",
      prompt: "Show player, teamid, coach, gtime for all goals scored in the first 10 minutes (gtime <= 10).",
      query: `SELECT player, teamid, coach, gtime
FROM goal
JOIN eteam ON goal.teamid = eteam.id
WHERE gtime <= 10`,
      tables: ["goal", "eteam"],
      steps: [
        {
          title: "Join goals to teams",
          body: "`goal.teamid` is a three-letter code; `eteam.id` is the same code. The join attaches the team name and coach.",
          clause: "JOIN",
          line: 2,
          visual: [
            joinDiagram(
              { title: "goal (teamid)", rows: goalRows.map((r) => `${r[1]} · ${r[2]}`) },
              { title: "eteam (id)", rows: eteamRows.map((r) => `${r[0]} · ${r[1]}`) },
              ["GER", "POL", "POR", "NED", "ITA", "CZE", "FRA"].map((id) => ({
                left: goalRows.findIndex((g) => g[1] === id),
                right: eteamRows.findIndex((t) => t[0] === id),
                label: id,
              })),
              { caption: "each team code appears on both sides" }
            ),
          ],
        },
        {
          title: "Keep the early goals",
          body: "Three goals were scored in minute 10 or earlier. The coach column comes from the joined eteam row.",
          clause: "WHERE",
          line: 3,
          check: "SELECT player, teamid, coach, gtime FROM goal JOIN eteam ON goal.teamid = eteam.id WHERE gtime <= 10",
          visual: [
            table(
              ["player", "teamid", "coach", "gtime"],
              [
                ["Miroslav Klose", "GER", "Joachim Löw", 5],
                ["Robert Lewandowski", "POL", "Franciszek Smuda", 9],
                ["Mario Balotelli", "ITA", "Cesare Prandelli", 8],
              ],
              { label: "result", highlightColumns: [3] }
            ),
            { kind: "answer", label: "answer", value: "3 goals" },
          ],
        },
      ],
      result: {
        columns: ["player", "teamid", "coach", "gtime"],
        rows: [
          ["Miroslav Klose", "GER", "Joachim Löw", 5],
          ["Robert Lewandowski", "POL", "Franciszek Smuda", 9],
          ["Mario Balotelli", "ITA", "Cesare Prandelli", 8],
        ],
      },
    },
    {
      id: "join-6",
      num: 6,
      title: "Fernando Santos's team1 matches",
      prompt: "List the dates of the matches and the name of the team in which Fernando Santos was the team1 coach.",
      query: `SELECT mdate, teamname
FROM game
JOIN eteam ON game.team1 = eteam.id
WHERE coach = 'Fernando Santos'`,
      tables: ["game", "eteam"],
      steps: [
        {
          title: "Join on team1, not id",
          body:
            "The foreign key here is `game.team1` → `eteam.id`. Joining on team1 (instead of team2) means only matches where the team played on the left side count.",
          clause: "JOIN",
          line: 2,
          check: "SELECT game.mdate, eteam.teamname FROM game JOIN eteam ON game.team1 = eteam.id WHERE coach = 'Fernando Santos'",
          visual: [
            table(["mdate", "teamname"], [["2012-06-09", "Portugal"]], { label: "result", highlightColumns: [1] }),
            {
              kind: "vars",
              label: "why Portugal",
              items: [{ name: "eteam", value: "POR · Portugal · Fernando Santos" }],
            },
          ],
        },
      ],
      result: { columns: ["mdate", "teamname"], rows: [["2012-06-09", "Portugal"]] },
    },
    {
      id: "join-7",
      num: 7,
      title: "Goals at the National Stadium",
      prompt: "List the player for every goal scored in a game where the stadium was National Stadium, Warsaw.",
      query: `SELECT player
FROM game
JOIN goal ON game.id = goal.matchid
WHERE stadium = 'National Stadium, Warsaw'`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Stadium lives in game",
          body:
            "The filter is on a game column, the answer is a goal column - that is exactly why the join is needed. Match 1012 is the only game at that stadium.",
          clause: "WHERE",
          line: 3,
          check: "SELECT player FROM game JOIN goal ON game.id = goal.matchid WHERE stadium = 'National Stadium, Warsaw'",
          visual: [
            table(["player"], [["Jakub Blaszczykowski"], ["Mario Gomez"], ["Mesut Özil"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "3 goals", sub: "all in match 1012" },
          ],
        },
      ],
      result: { columns: ["player"], rows: [["Jakub Blaszczykowski"], ["Mario Gomez"], ["Mesut Özil"]] },
    },
    {
      id: "join-8",
      num: 8,
      title: "Goals scored against Germany",
      prompt: "Show the name of all players who scored a goal against Germany.",
      query: `SELECT DISTINCT player
FROM goal
JOIN game ON goal.matchid = game.id
WHERE teamid <> 'GER'
  AND (team1 = 'GER' OR team2 = 'GER')`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Three conditions",
          body:
            "The scorer must not be German (`teamid <> 'GER'`), and Germany must be one of the two teams in that match. The parentheses around the OR keep the AND from swallowing it.",
          clause: "WHERE",
          line: 3,
          check: "SELECT player FROM goal JOIN game ON goal.matchid = game.id WHERE teamid <> 'GER' AND (team1 = 'GER' OR team2 = 'GER')",
          visual: [
            table(
              ["player"],
              [["Cristiano Ronaldo"], ["Jakub Blaszczykowski"], ["Arjen Robben"]],
              { label: "before DISTINCT" }
            ),
            {
              kind: "vars",
              label: "per goal",
              items: [
                { name: "Ronaldo", value: "POR goal in GER v POR", state: "found" },
                { name: "Robben", value: "NED goal in GER v NED", state: "found" },
                { name: "Gomez", value: "GER goal - excluded by teamid", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "DISTINCT removes duplicate scorers",
          body:
            "A player can score twice in a match - without DISTINCT they would be listed twice. Here each scorer appears once anyway, but the keyword documents the intent.",
          clause: "SELECT",
          line: 0,
          check: "SELECT DISTINCT player FROM goal JOIN game ON goal.matchid = game.id WHERE teamid <> 'GER' AND (team1 = 'GER' OR team2 = 'GER')",
          visual: [
            table(["player"], [["Cristiano Ronaldo"], ["Jakub Blaszczykowski"], ["Arjen Robben"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "3 players" },
          ],
        },
      ],
      result: {
        columns: ["player"],
        rows: [["Cristiano Ronaldo"], ["Jakub Blaszczykowski"], ["Arjen Robben"]],
      },
    },
    {
      id: "join-9",
      num: 9,
      title: "Goals per team",
      prompt: "Show teamname and the total number of goals scored.",
      query: `SELECT teamname, COUNT(*)
FROM goal
JOIN eteam ON goal.teamid = eteam.id
GROUP BY teamname`,
      tables: ["goal", "eteam"],
      steps: [
        {
          title: "Join, then group",
          body:
            "The join attaches a team name to each goal. GROUP BY teamname then collapses them - COUNT(*) counts the goal rows inside each group.",
          clause: "GROUP BY",
          line: 3,
          check: "SELECT teamname, COUNT(*) FROM goal JOIN eteam ON goal.teamid = eteam.id GROUP BY teamname",
          visual: [
            {
              kind: "buckets",
              label: "goals per team",
              buckets: [
                { label: "Germany", items: [{ value: "Gomez" }, { value: "Gomez" }, { value: "Özil" }, { value: "Klose" }, { value: "Gomez" }] },
                { label: "Poland", items: [{ value: "Blaszczykowski" }, { value: "Lewandowski" }] },
                { label: "Portugal", items: [{ value: "Ronaldo" }] },
              ],
            },
            table(
              ["teamname", "COUNT(*)"],
              [
                ["France", 1],
                ["Germany", 5],
                ["Italy", 1],
                ["Netherlands", 1],
                ["Poland", 2],
                ["Portugal", 1],
              ],
              { label: "result", highlightColumns: [1] }
            ),
          ],
        },
      ],
      result: {
        columns: ["teamname", "COUNT(*)"],
        rows: [
          ["France", 1],
          ["Germany", 5],
          ["Italy", 1],
          ["Netherlands", 1],
          ["Poland", 2],
          ["Portugal", 1],
        ],
      },
    },
    {
      id: "join-10",
      num: 10,
      title: "Goals per stadium",
      prompt: "Show the stadium and the number of goals scored in each stadium.",
      query: `SELECT stadium, COUNT(*)
FROM game
JOIN goal ON game.id = goal.matchid
GROUP BY stadium`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Group by a joined column",
          body:
            "stadium comes from game, the goals come from goal. After the join they sit in the same rows, so GROUP BY can use either table's columns.",
          clause: "GROUP BY",
          line: 3,
          check: "SELECT stadium, COUNT(*) FROM game JOIN goal ON game.id = goal.matchid GROUP BY stadium",
          visual: [
            table(
              ["stadium", "COUNT(*)"],
              [
                ["Gdansk Stadium", 3],
                ["National Stadium, Warsaw", 3],
                ["Poznan Stadium", 1],
                ["Warsaw Stadium", 2],
                ["Wrocław Stadium", 2],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "answer", label: "answer", value: "5 stadiums", sub: "11 goals in total" },
          ],
        },
      ],
      result: {
        columns: ["stadium", "COUNT(*)"],
        rows: [
          ["Gdansk Stadium", 3],
          ["National Stadium, Warsaw", 3],
          ["Poznan Stadium", 1],
          ["Warsaw Stadium", 2],
          ["Wrocław Stadium", 2],
        ],
      },
    },
    {
      id: "join-11",
      num: 11,
      title: "Goals in Poland's matches",
      prompt: "For every match involving POL, show the matchid, date and the number of goals scored.",
      query: `SELECT matchid, mdate, COUNT(*)
FROM game
JOIN goal ON game.id = goal.matchid
WHERE team1 = 'POL' OR team2 = 'POL'
GROUP BY matchid, mdate`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Poland played on either side",
          body:
            "`team1 = 'POL' OR team2 = 'POL'` catches Poland as home or away team. The inner join drops match 1007 - it has no goals at all.",
          clause: "WHERE",
          line: 3,
          check: "SELECT matchid, mdate, COUNT(*) FROM game JOIN goal ON game.id = goal.matchid WHERE team1 = 'POL' OR team2 = 'POL' GROUP BY matchid, mdate",
          visual: [
            table(
              ["matchid", "mdate", "COUNT(*)"],
              [
                [1005, "2012-06-16", 1],
                [1012, "2012-06-12", 3],
              ],
              { label: "result", highlightColumns: [2] }
            ),
            {
              kind: "vars",
              label: "POL matches",
              items: [
                { name: "1005", value: "POL v CZE · 1 goal", state: "found" },
                { name: "1012", value: "POL v GER · 3 goals", state: "found" },
                { name: "1007", value: "POL v FRA · no goals → dropped by JOIN", state: "muted" },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["matchid", "mdate", "COUNT(*)"],
        rows: [
          [1005, "2012-06-16", 1],
          [1012, "2012-06-12", 3],
        ],
      },
    },
    {
      id: "join-12",
      num: 12,
      title: "German goals per match",
      prompt: "For every match where GER scored, show matchid, match date and the number of goals scored by GER.",
      query: `SELECT matchid, mdate, COUNT(*)
FROM game
JOIN goal ON game.id = goal.matchid
WHERE teamid = 'GER'
GROUP BY matchid, mdate`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "Filter on the scorer",
          body:
            "WHERE teamid = 'GER' keeps only German goals, so COUNT(*) per match counts German goals - not all goals in the match.",
          clause: "WHERE",
          line: 3,
          check: "SELECT matchid, mdate, COUNT(*) FROM game JOIN goal ON game.id = goal.matchid WHERE teamid = 'GER' GROUP BY matchid, mdate",
          visual: [
            table(
              ["matchid", "mdate", "COUNT(*)"],
              [
                [1001, "2012-06-08", 1],
                [1004, "2012-06-13", 2],
                [1012, "2012-06-12", 2],
              ],
              { label: "result", highlightColumns: [2] }
            ),
            { kind: "answer", label: "answer", value: "3 matches", sub: "5 German goals in total" },
          ],
        },
      ],
      result: {
        columns: ["matchid", "mdate", "COUNT(*)"],
        rows: [
          [1001, "2012-06-08", 1],
          [1004, "2012-06-13", 2],
          [1012, "2012-06-12", 2],
        ],
      },
    },
    {
      id: "join-13",
      num: 13,
      title: "Final scores for every match",
      prompt: "List every match with the goals scored by each team as shown: mdate, team1, score1, team2, score2.",
      query: `SELECT mdate, team1,
       SUM(CASE WHEN teamid = team1 THEN 1 ELSE 0 END) AS score1,
       team2,
       SUM(CASE WHEN teamid = team2 THEN 1 ELSE 0 END) AS score2
FROM game
LEFT JOIN goal ON game.id = goal.matchid
GROUP BY mdate, matchid, team1, team2`,
      tables: ["game", "goal"],
      steps: [
        {
          title: "LEFT JOIN keeps goal-less matches",
          body:
            "An inner join would drop 0-0 games. `LEFT JOIN` keeps every game row and fills goal columns with NULL when nothing matched - then the CASE turns no goal into 0.",
          clause: "JOIN",
          line: 8,
          check: "SELECT game.id, goal.teamid FROM game LEFT JOIN goal ON game.id = goal.matchid WHERE goal.teamid IS NULL",
          visual: [
            table(["id", "teamid"], [[1002, null], [1007, null]], { label: "games with no goals (NULL teamid)" }),
            joinDiagram(
              { title: "game", rows: gameRows.map(gameLabel) },
              { title: "goal", rows: goalRows.slice(0, 8).map((r) => `match ${r[0]}`) },
              gameRows.map((g, i) => ({ left: i, right: goalRows.findIndex((r) => r[0] === g[0]), label: "" })).filter((m) => m.right >= 0),
              { unmatchedLeft: gameRows.map((g, i) => (goalRows.some((r) => r[0] === g[0]) ? -1 : i)).filter((i) => i >= 0), caption: "left rows without a match survive as NULLs" }
            ),
          ],
        },
        {
          title: "Conditional counting",
          body:
            "`SUM(CASE WHEN teamid = team1 THEN 1 ELSE 0 END)` adds 1 for every goal scored by team1 and 0 otherwise. The GROUP BY must include matchid to keep two games with the same teams apart.",
          clause: "SELECT",
          line: 0,
          check: "SELECT mdate, team1, SUM(CASE WHEN teamid = team1 THEN 1 ELSE 0 END) AS score1, team2, SUM(CASE WHEN teamid = team2 THEN 1 ELSE 0 END) AS score2 FROM game LEFT JOIN goal ON game.id = goal.matchid GROUP BY mdate, matchid, team1, team2",
          visual: [
            table(
              ["mdate", "team1", "score1", "team2", "score2"],
              [
                ["2012-06-08", "GER", 1, "POR", 1],
                ["2012-06-09", "POR", 0, "NED", 0],
                ["2012-06-12", "POL", 1, "GER", 2],
                ["2012-06-13", "GER", 2, "NED", 1],
                ["2012-06-16", "POL", 1, "CZE", 0],
                ["2012-06-18", "ITA", 1, "FRA", 1],
                ["2012-06-20", "POL", 0, "FRA", 0],
              ],
              { label: "result", highlightColumns: [2, 4] }
            ),
            { kind: "answer", label: "answer", value: "7 matches", sub: "including the two 0-0 games" },
          ],
        },
      ],
      result: {
        columns: ["mdate", "team1", "score1", "team2", "score2"],
        rows: [
          ["2012-06-08", "GER", 1, "POR", 1],
          ["2012-06-09", "POR", 0, "NED", 0],
          ["2012-06-12", "POL", 1, "GER", 2],
          ["2012-06-13", "GER", 2, "NED", 1],
          ["2012-06-16", "POL", 1, "CZE", 0],
          ["2012-06-18", "ITA", 1, "FRA", 1],
          ["2012-06-20", "POL", 0, "FRA", 0],
        ],
      },
    },
  ],
};
