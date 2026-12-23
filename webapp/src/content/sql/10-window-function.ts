import type { SqlSection } from "../../lib/sql-types.ts";
import { pipeline, table } from "./helpers.ts";

const q = ["FROM", "WHERE", "WINDOW", "SELECT", "ORDER BY"] as const;

export const windowFunctions: SqlSection = {
  slug: "window-function",
  title: "Window functions",
  blurb: "RANK and PARTITION BY: per-row calculations that see a whole group without collapsing it.",
  source: "https://sqlzoo.net/wiki/Window_functions",
  lessons: [
    {
      id: "window-function-1",
      num: 1,
      title: "One constituency, sorted",
      prompt: "Show the lastName, party and votes for the constituency S14000024 in 2017, most votes first.",
      query: `SELECT lastName, party, votes
FROM ge
WHERE constituency = 'S14000024'
  AND yr = 2017
ORDER BY votes DESC`,
      tables: ["ge"],
      steps: [
        {
          title: "Filter one constituency and year",
          body: "Four parties stood in S14000024 in 2017 - each row is one candidate.",
          clause: "WHERE",
          line: 3,
          check: "SELECT lastName, party, votes FROM ge WHERE constituency = 'S14000024' AND yr = 2017",
          visual: [
            table(
              ["lastName", "party", "votes"],
              [
                ["Cherry", "SNP", 18500],
                ["Mullins", "Labour", 16200],
                ["Miller", "Conservative", 14000],
                ["Boyd", "Liberal Democrat", 4500],
              ],
              { label: "rows after WHERE", highlightColumns: [2] }
            ),
            pipeline([...q], "WHERE", { FROM: "read ge", WHERE: "constituency AND yr" }),
          ],
        },
        {
          title: "ORDER BY votes DESC",
          body: "Sorting the output puts the winner first. Without ORDER BY the rows would come back in storage order.",
          clause: "ORDER BY",
          line: 4,
          check: "SELECT lastName, party, votes FROM ge WHERE constituency = 'S14000024' AND yr = 2017 ORDER BY votes DESC",
          visual: [
            table(
              ["lastName", "party", "votes"],
              [
                ["Cherry", "SNP", 18500],
                ["Mullins", "Labour", 16200],
                ["Miller", "Conservative", 14000],
                ["Boyd", "Liberal Democrat", 4500],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "Cherry · SNP · 18500", sub: "winner of S14000024" },
          ],
        },
      ],
      result: {
        columns: ["lastName", "party", "votes"],
        rows: [
          ["Cherry", "SNP", 18500],
          ["Mullins", "Labour", 16200],
          ["Miller", "Conservative", 14000],
          ["Boyd", "Liberal Democrat", 4500],
        ],
      },
    },
    {
      id: "window-function-2",
      num: 2,
      title: "Rank the candidates",
      prompt: "Show party, votes and RANK for constituency S14000024 in 2017. List the output by party.",
      query: `SELECT party, votes, RANK() OVER (ORDER BY votes DESC)
FROM ge
WHERE constituency = 'S14000024'
  AND yr = 2017
ORDER BY party`,
      tables: ["ge"],
      steps: [
        {
          title: "RANK is computed, not sorted",
          body:
            "`RANK() OVER (ORDER BY votes DESC)` numbers each row by vote count: 1 for the highest, 2 for the next. It is a column value, not an instruction to sort the output.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT party, votes, RANK() OVER (ORDER BY votes DESC) AS rank FROM ge WHERE constituency = 'S14000024' AND yr = 2017",
          visual: [
            table(
              ["party", "votes", "rank"],
              [
                ["SNP", 18500, 1],
                ["Labour", 16200, 2],
                ["Conservative", 14000, 3],
                ["Liberal Democrat", 4500, 4],
              ],
              { label: "rows with rank", highlightColumns: [2] }
            ),
            {
              kind: "vars",
              label: "two different orderings",
              items: [
                { name: "OVER (ORDER BY votes DESC)", value: "decides the rank numbers" },
                { name: "ORDER BY party", value: "decides the row order you see" },
              ],
            },
          ],
        },
        {
          title: "Order the output by party",
          body: "The rank column travels with its row - Conservative keeps rank 3 even though it is printed first.",
          clause: "ORDER BY",
          line: 4,
          check: "SELECT party, votes, RANK() OVER (ORDER BY votes DESC) FROM ge WHERE constituency = 'S14000024' AND yr = 2017 ORDER BY party",
          visual: [
            table(
              ["party", "votes", "RANK() OVER (ORDER BY votes DESC)"],
              [
                ["Conservative", 14000, 3],
                ["Labour", 16200, 2],
                ["Liberal Democrat", 4500, 4],
                ["SNP", 18500, 1],
              ],
              { label: "result", highlightColumns: [2] }
            ),
            { kind: "answer", label: "answer", value: "4 rows", sub: "sorted by party, ranked by votes" },
          ],
        },
      ],
      result: {
        columns: ["party", "votes", "RANK() OVER (ORDER BY votes DESC)"],
        rows: [
          ["Conservative", 14000, 3],
          ["Labour", 16200, 2],
          ["Liberal Democrat", 4500, 4],
          ["SNP", 18500, 1],
        ],
      },
    },
    {
      id: "window-function-3",
      num: 3,
      title: "Rank within each year",
      prompt: "Use PARTITION to show the ranking of each party in S14000021 in each year. Include yr, party, votes and ranking.",
      query: `SELECT yr, party, votes, RANK() OVER (PARTITION BY yr ORDER BY votes DESC)
FROM ge
WHERE constituency = 'S14000021'
ORDER BY party, yr, votes`,
      tables: ["ge"],
      steps: [
        {
          title: "PARTITION BY resets the rank",
          body:
            "`PARTITION BY yr` splits the rows into one window per year and ranks inside each window. Without the partition, 2017's third place would be rank 6 overall.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT yr, party, votes, RANK() OVER (PARTITION BY yr ORDER BY votes DESC) AS rank FROM ge WHERE constituency = 'S14000021'",
          visual: [
            table(
              ["yr", "party", "votes", "rank"],
              [
                [2015, "SNP", 21000, 1],
                [2015, "Labour", 18000, 2],
                [2015, "Conservative", 8000, 3],
                [2017, "SNP", 18800, 1],
                [2017, "Labour", 15600, 2],
                [2017, "Conservative", 11000, 3],
                [2017, "Liberal Democrat", 3000, 4],
              ],
              { label: "rows with rank", highlightColumns: [0, 3] }
            ),
            {
              kind: "buckets",
              label: "windows",
              buckets: [
                { label: "yr 2015", items: [{ value: "SNP 1" }, { value: "Labour 2" }, { value: "Con 3" }] },
                { label: "yr 2017", items: [{ value: "SNP 1" }, { value: "Labour 2" }, { value: "Con 3" }, { value: "LD 4" }] },
              ],
            },
          ],
        },
        {
          title: "Then sort for reading",
          body: "ORDER BY party, yr, votes groups each party's results together, oldest first.",
          clause: "ORDER BY",
          line: 4,
          check: "SELECT yr, party, votes, RANK() OVER (PARTITION BY yr ORDER BY votes DESC) FROM ge WHERE constituency = 'S14000021' ORDER BY party, yr, votes",
          visual: [
            table(
              ["yr", "party", "votes", "RANK() OVER (...)"],
              [
                [2015, "Conservative", 8000, 3],
                [2017, "Conservative", 11000, 3],
                [2015, "Labour", 18000, 2],
                [2017, "Labour", 15600, 2],
                [2017, "Liberal Democrat", 3000, 4],
                [2015, "SNP", 21000, 1],
                [2017, "SNP", 18800, 1],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "7 rows" },
          ],
        },
      ],
      result: {
        columns: ["yr", "party", "votes", "RANK() OVER (PARTITION BY yr ORDER BY votes DESC)"],
        rows: [
          [2015, "Conservative", 8000, 3],
          [2017, "Conservative", 11000, 3],
          [2015, "Labour", 18000, 2],
          [2017, "Labour", 15600, 2],
          [2017, "Liberal Democrat", 3000, 4],
          [2015, "SNP", 21000, 1],
          [2017, "SNP", 18800, 1],
        ],
      },
    },
    {
      id: "window-function-4",
      num: 4,
      title: "Rank every Edinburgh constituency",
      prompt: "Use PARTITION BY constituency to rank each party in Edinburgh in 2017. Order winners first, then by constituency.",
      query: `SELECT constituency, party, votes, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC)
FROM ge
WHERE yr = 2017
  AND constituency BETWEEN 'S14000021' AND 'S14000026'
ORDER BY 4, 1`,
      tables: ["ge"],
      steps: [
        {
          title: "One window per constituency",
          body:
            "Six constituencies, each with its own rank sequence starting at 1. The BETWEEN range selects exactly the Edinburgh seats.",
          clause: "WINDOW",
          line: 0,
          visual: [
            {
              kind: "buckets",
              label: "winners (rank 1) per constituency",
              buckets: [
                { label: "S14000021", items: [{ value: "SNP" }] },
                { label: "S14000022", items: [{ value: "SNP" }] },
                { label: "S14000023", items: [{ value: "Labour" }] },
                { label: "S14000024", items: [{ value: "SNP" }] },
                { label: "S14000025", items: [{ value: "Conservative" }] },
                { label: "S14000026", items: [{ value: "SNP" }] },
              ],
            },
            { kind: "vars", label: "row count", items: [{ name: "25 candidates", value: "4 + 3 + 3 + 4 + 3 + 3" }] },
          ],
        },
        {
          title: "ORDER BY 4, 1 - rank, then seat",
          body:
            "Ordinal `4` is the rank column, `1` the constituency. All rank-1 rows come first (the winners), sorted by seat; then all rank-2 rows, and so on.",
          clause: "ORDER BY",
          line: 6,
          check: "SELECT constituency, party, votes, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) FROM ge WHERE yr = 2017 AND constituency BETWEEN 'S14000021' AND 'S14000026' ORDER BY 4, 1",
          visual: [
            table(
              ["constituency", "party", "votes", "rank"],
              [
                ["S14000021", "SNP", 18800, 1],
                ["S14000022", "SNP", 17000, 1],
                ["S14000023", "Labour", 19000, 1],
                ["S14000024", "SNP", 18500, 1],
                ["S14000025", "Conservative", 17500, 1],
                ["S14000026", "SNP", 20000, 1],
                ["S14000021", "Labour", 15600, 2],
                ["S14000022", "Conservative", 12000, 2],
                ["S14000023", "SNP", 16000, 2],
                ["S14000024", "Labour", 16200, 2],
                ["S14000025", "SNP", 15000, 2],
                ["S14000026", "Conservative", 12500, 2],
                ["S14000021", "Conservative", 11000, 3],
                ["S14000022", "Labour", 11000, 3],
                ["S14000023", "Conservative", 13000, 3],
                ["S14000024", "Conservative", 14000, 3],
                ["S14000025", "Labour", 12000, 3],
                ["S14000026", "Labour", 10500, 3],
                ["S14000021", "Liberal Democrat", 3000, 4],
                ["S14000024", "Liberal Democrat", 4500, 4],
              ],
              { label: "result", highlightColumns: [3] }
            ),
            { kind: "answer", label: "answer", value: "20 rows" },
          ],
        },
      ],
      result: {
        columns: ["constituency", "party", "votes", "RANK() OVER (PARTITION BY constituency ORDER BY votes DESC)"],
        rows: [
          ["S14000021", "SNP", 18800, 1],
          ["S14000022", "SNP", 17000, 1],
          ["S14000023", "Labour", 19000, 1],
          ["S14000024", "SNP", 18500, 1],
          ["S14000025", "Conservative", 17500, 1],
          ["S14000026", "SNP", 20000, 1],
          ["S14000021", "Labour", 15600, 2],
          ["S14000022", "Conservative", 12000, 2],
          ["S14000023", "SNP", 16000, 2],
          ["S14000024", "Labour", 16200, 2],
          ["S14000025", "SNP", 15000, 2],
          ["S14000026", "Conservative", 12500, 2],
          ["S14000021", "Conservative", 11000, 3],
          ["S14000022", "Labour", 11000, 3],
          ["S14000023", "Conservative", 13000, 3],
          ["S14000024", "Conservative", 14000, 3],
          ["S14000025", "Labour", 12000, 3],
          ["S14000026", "Labour", 10500, 3],
          ["S14000021", "Liberal Democrat", 3000, 4],
          ["S14000024", "Liberal Democrat", 4500, 4],
        ],
      },
    },
    {
      id: "window-function-5",
      num: 5,
      title: "Winners only - a window in a subquery",
      prompt: "Show the parties that won for each Edinburgh constituency in 2017.",
      query: `SELECT constituency, party
FROM (SELECT constituency, party,
             RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank
      FROM ge
      WHERE yr = 2017
        AND constituency BETWEEN 'S14000021' AND 'S14000026') AS ge_rank
WHERE rank = 1`,
      tables: ["ge"],
      steps: [
        {
          title: "Why the subquery is needed",
          body:
            "The window alias `rank` is computed during SELECT - WHERE runs earlier and cannot see it. So compute the rank in a subquery, then filter the subquery's rows.",
          clause: "WHERE",
          line: 9,
          check: "SELECT constituency, party, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank FROM ge WHERE yr = 2017 AND constituency = 'S14000021'",
          visual: [
            table(
              ["constituency", "party", "rank"],
              [
                ["S14000021", "SNP", 1],
                ["S14000021", "Labour", 2],
                ["S14000021", "Conservative", 3],
                ["S14000021", "Liberal Democrat", 4],
              ],
              { label: "inner query, one constituency", highlightColumns: [2] }
            ),
          ],
        },
        {
          title: "Filter rank = 1",
          body: "The outer query treats the subquery as a table and keeps its winners.",
          clause: "SELECT",
          line: 0,
          check: "SELECT constituency, party FROM (SELECT constituency, party, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank FROM ge WHERE yr = 2017 AND constituency BETWEEN 'S14000021' AND 'S14000026') AS ge_rank WHERE rank = 1",
          visual: [
            table(
              ["constituency", "party"],
              [
                ["S14000021", "SNP"],
                ["S14000022", "SNP"],
                ["S14000023", "Labour"],
                ["S14000024", "SNP"],
                ["S14000025", "Conservative"],
                ["S14000026", "SNP"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "6 winners" },
          ],
        },
      ],
      result: {
        columns: ["constituency", "party"],
        rows: [
          ["S14000021", "SNP"],
          ["S14000022", "SNP"],
          ["S14000023", "Labour"],
          ["S14000024", "SNP"],
          ["S14000025", "Conservative"],
          ["S14000026", "SNP"],
        ],
      },
    },
    {
      id: "window-function-6",
      num: 6,
      title: "Seats per party in Scotland",
      prompt: "Show how many seats each party won in Scotland in 2017 (Scottish constituencies start with S).",
      query: `SELECT party, COUNT(*)
FROM (SELECT party,
             RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank
      FROM ge
      WHERE yr = 2017
        AND constituency LIKE 'S%') AS ge_rank
WHERE rank = 1
GROUP BY party`,
      tables: ["ge"],
      steps: [
        {
          title: "Winners per constituency, Scotland only",
          body:
            "The inner query ranks every S% constituency; `rank = 1` keeps the winner of each. The English seat E14000007 never enters because of the LIKE filter.",
          clause: "WHERE",
          line: 8,
          check: "SELECT party, constituency FROM (SELECT party, constituency, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank FROM ge WHERE yr = 2017 AND constituency LIKE 'S%') AS ge_rank WHERE rank = 1",
          visual: [
            table(
              ["party", "constituency"],
              [
                ["SNP", "S14000021"],
                ["SNP", "S14000022"],
                ["Labour", "S14000023"],
                ["SNP", "S14000024"],
                ["Conservative", "S14000025"],
                ["SNP", "S14000026"],
              ],
              { label: "winners" }
            ),
            {
              kind: "vars",
              label: "excluded",
              items: [{ name: "E14000007", value: "does not start with S", state: "muted" }],
            },
          ],
        },
        {
          title: "Count seats per party",
          body: "GROUP BY party counts the winners: SNP 4, Labour 1, Conservative 1.",
          clause: "SELECT",
          line: 0,
          check: "SELECT party, COUNT(*) FROM (SELECT party, RANK() OVER (PARTITION BY constituency ORDER BY votes DESC) AS rank FROM ge WHERE yr = 2017 AND constituency LIKE 'S%') AS ge_rank WHERE rank = 1 GROUP BY party",
          visual: [
            table(
              ["party", "COUNT(*)"],
              [
                ["Conservative", 1],
                ["Labour", 1],
                ["SNP", 4],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "bars", label: "seats", values: [1, 1, 4], caption: "Conservative · Labour · SNP" },
          ],
        },
      ],
      result: {
        columns: ["party", "COUNT(*)"],
        rows: [
          ["Conservative", 1],
          ["Labour", 1],
          ["SNP", 4],
        ],
      },
    },
  ],
};
