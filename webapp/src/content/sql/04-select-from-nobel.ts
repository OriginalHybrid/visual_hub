import type { SqlSection } from "../../lib/sql-types.ts";
import { nobel } from "./data.ts";
import { pipeline, table } from "./helpers.ts";

const all = table(nobel.columns, nobel.rows, { label: "nobel", caption: `${nobel.rows.length} sample prizes` });

/** The nobel rows matching a predicate, as a full table widget. */
const rowsWhere = (keep: (row: (string | number | null)[]) => boolean, label = "rows after WHERE") =>
  table(nobel.columns, nobel.rows.filter(keep), { label });

const q = ["FROM", "WHERE", "SELECT", "ORDER BY"] as const;

export const selectFromNobel: SqlSection = {
  slug: "select-from-nobel",
  title: "SELECT from nobel",
  blurb: "Filtering a prize table by year, subject, winner and combinations of them.",
  source: "https://sqlzoo.net/wiki/SELECT_from_Nobel_Tutorial",
  lessons: [
    {
      id: "select-from-nobel-1",
      num: 1,
      title: "Prizes in 1950",
      prompt: "Display Nobel prizes for 1950.",
      query: `SELECT yr, subject, winner
FROM nobel
WHERE yr = 1950`,
      tables: ["nobel"],
      steps: [
        {
          title: "FROM nobel: one row per prize",
          body: "Each row is a single prize: a year, a subject and a winner. There can be several rows per year.",
          clause: "FROM",
          line: 1,
          check: "SELECT * FROM nobel",
          visual: [all, pipeline([...q], "FROM", { FROM: "read nobel", WHERE: "yr = 1950" })],
        },
        {
          title: "WHERE yr = 1950",
          body: "Two prizes were awarded in 1950 in the sample data - one in Literature, one in Physics.",
          clause: "WHERE",
          line: 2,
          check: "SELECT yr, subject, winner FROM nobel WHERE yr = 1950",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1950, "Literature", "Bertrand Russell"],
                [1950, "Physics", "Cecil Powell"],
              ],
              { label: "rows after WHERE", highlightColumns: [0] }
            ),
            { kind: "answer", label: "answer", value: "2 prizes", sub: "both from 1950" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1950, "Literature", "Bertrand Russell"],
          [1950, "Physics", "Cecil Powell"],
        ],
      },
    },
    {
      id: "select-from-nobel-2",
      num: 2,
      title: "The 1962 Literature prize",
      prompt: "Show who won the 1962 prize for Literature.",
      query: `SELECT winner
FROM nobel
WHERE yr = 1962
  AND subject = 'Literature'`,
      tables: ["nobel"],
      steps: [
        {
          title: "Two conditions, one row",
          body: "`yr = 1962` alone would also match the Physics prize. `AND` narrows it to the Literature winner.",
          clause: "WHERE",
          line: 2,
          check: "SELECT yr, subject, winner FROM nobel WHERE yr = 1962 AND subject = 'Literature'",
          visual: [
            table(["yr", "subject", "winner"], [[1962, "Literature", "John Steinbeck"]], { label: "rows after WHERE" }),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "yr = 1962 AND subject = Literature", SELECT: "winner" }),
          ],
        },
        {
          title: "The result",
          body: "SELECT then throws away `yr` and `subject`, returning only the winner's name.",
          clause: "SELECT",
          line: 0,
          check: "SELECT winner FROM nobel WHERE yr = 1962 AND subject = 'Literature'",
          visual: [
            table(["winner"], [["John Steinbeck"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "John Steinbeck" },
          ],
        },
      ],
      result: { columns: ["winner"], rows: [["John Steinbeck"]] },
    },
    {
      id: "select-from-nobel-3",
      num: 3,
      title: "Einstein's year and subject",
      prompt: "Show the year and subject that won Albert Einstein his prize.",
      query: `SELECT yr, subject
FROM nobel
WHERE winner = 'Albert Einstein'`,
      tables: ["nobel"],
      steps: [
        {
          title: "One winner, many columns",
          body: "The row has a year, a subject and a winner - the WHERE clause picks it by winner.",
          clause: "WHERE",
          line: 2,
          check: "SELECT yr, subject, winner FROM nobel WHERE winner = 'Albert Einstein'",
          visual: [
            table(["yr", "subject", "winner"], [[1921, "Physics", "Albert Einstein"]], { label: "matching row" }),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "winner = Albert Einstein", SELECT: "yr, subject" }),
          ],
        },
        {
          title: "Project two columns",
          body: "SELECT year and subject only - the winner column is not part of the answer.",
          clause: "SELECT",
          line: 0,
          check: "SELECT yr, subject FROM nobel WHERE winner = 'Albert Einstein'",
          visual: [
            table(["yr", "subject"], [[1921, "Physics"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "1921 · Physics" },
          ],
        },
      ],
      result: { columns: ["yr", "subject"], rows: [[1921, "Physics"]] },
    },
    {
      id: "select-from-nobel-4",
      num: 4,
      title: "Peace winners since 2000",
      prompt: "Give the name of the Peace winners since the year 2000, including 2000.",
      query: `SELECT winner
FROM nobel
WHERE subject = 'Peace'
  AND yr >= 2000`,
      tables: ["nobel"],
      steps: [
        {
          title: "Subject AND year threshold",
          body: "`>= 2000` includes 2000 itself; `subject = 'Peace'` keeps the filter to one category.",
          clause: "WHERE",
          line: 2,
          check: "SELECT yr, subject, winner FROM nobel WHERE subject = 'Peace' AND yr >= 2000",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [2000, "Peace", "Kim Dae-jung"],
                [2001, "Peace", "Kofi Annan"],
                [2002, "Peace", "Jimmy Carter"],
                [2003, "Peace", "Shirin Ebadi"],
                [2009, "Peace", "Barack Obama"],
              ],
              { label: "rows after WHERE", highlightColumns: [0, 1] }
            ),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "Peace since 2000", SELECT: "winner" }),
          ],
        },
        {
          title: "The result",
          body: "Five winners in the sample data, in table order (no ORDER BY was requested).",
          clause: "SELECT",
          line: 0,
          check: "SELECT winner FROM nobel WHERE subject = 'Peace' AND yr >= 2000",
          visual: [
            table(["winner"], [["Kim Dae-jung"], ["Kofi Annan"], ["Jimmy Carter"], ["Shirin Ebadi"], ["Barack Obama"]], {
              label: "result",
            }),
            { kind: "answer", label: "answer", value: "5 winners" },
          ],
        },
      ],
      result: {
        columns: ["winner"],
        rows: [["Kim Dae-jung"], ["Kofi Annan"], ["Jimmy Carter"], ["Shirin Ebadi"], ["Barack Obama"]],
      },
    },
    {
      id: "select-from-nobel-5",
      num: 5,
      title: "Literature in the eighties",
      prompt: "Show all details of the Literature prize winners for 1980 to 1989 inclusive.",
      query: `SELECT *
FROM nobel
WHERE subject = 'Literature'
  AND yr BETWEEN 1980 AND 1989`,
      tables: ["nobel"],
      steps: [
        {
          title: "BETWEEN includes both ends",
          body: "1980 and 1989 themselves are inside the range. Two Literature prizes fall in the window.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE subject = 'Literature' AND yr BETWEEN 1980 AND 1989",
          visual: [
            rowsWhere((r) => r[1] === "Literature" && Number(r[0]) >= 1980 && Number(r[0]) <= 1989),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "Literature 1980-1989" }),
          ],
        },
        {
          title: "SELECT * returns every column",
          body: "With `*` the projection keeps all columns of the surviving rows - there is nothing to drop.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE subject = 'Literature' AND yr BETWEEN 1980 AND 1989",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1980, "Literature", "Czeslaw Milosz"],
                [1984, "Literature", "Jaroslav Seifert"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "2 prizes" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1980, "Literature", "Czeslaw Milosz"],
          [1984, "Literature", "Jaroslav Seifert"],
        ],
      },
    },
    {
      id: "select-from-nobel-6",
      num: 6,
      title: "Four presidents",
      prompt: "Show all details of the presidential winners: Theodore Roosevelt, Woodrow Wilson, Jimmy Carter, Barack Obama.",
      query: `SELECT *
FROM nobel
WHERE winner IN ('Theodore Roosevelt', 'Woodrow Wilson', 'Jimmy Carter', 'Barack Obama')`,
      tables: ["nobel"],
      steps: [
        {
          title: "IN with four exact names",
          body: "Each name must match exactly - `IN` is a chain of equalities, not a pattern match.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE winner IN ('Theodore Roosevelt', 'Woodrow Wilson', 'Jimmy Carter', 'Barack Obama')",
          visual: [
            rowsWhere((r) =>
              ["Theodore Roosevelt", "Woodrow Wilson", "Jimmy Carter", "Barack Obama"].includes(String(r[2]))
            ),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "winner IN (4 presidents)" }),
          ],
        },
        {
          title: "The result",
          body: "Four rows, in table order - 1906 and 1919 first, then 2002 and 2009.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE winner IN ('Theodore Roosevelt', 'Woodrow Wilson', 'Jimmy Carter', 'Barack Obama')",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1906, "Peace", "Theodore Roosevelt"],
                [1919, "Peace", "Woodrow Wilson"],
                [2002, "Peace", "Jimmy Carter"],
                [2009, "Peace", "Barack Obama"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 prizes" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1906, "Peace", "Theodore Roosevelt"],
          [1919, "Peace", "Woodrow Wilson"],
          [2002, "Peace", "Jimmy Carter"],
          [2009, "Peace", "Barack Obama"],
        ],
      },
    },
    {
      id: "select-from-nobel-7",
      num: 7,
      title: "Winners named John",
      prompt: "Show the winners with first name John.",
      query: `SELECT winner
FROM nobel
WHERE winner LIKE 'John %'`,
      tables: ["nobel"],
      steps: [
        {
          title: "`John %` - the space matters",
          body:
            "`'John %'` requires the literal `John` followed by a space. `Johnny` would not match; `John Steinbeck` does.",
          clause: "WHERE",
          line: 2,
          check: "SELECT winner FROM nobel WHERE winner LIKE 'John %'",
          visual: [
            table(["winner"], [["John Boyd Orr"], ["John Bardeen"], ["John Steinbeck"]], { label: "rows after WHERE" }),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "first name John", SELECT: "winner" }),
          ],
        },
        {
          title: "The result",
          body: "Three Johns in the sample data. Note the winner column stores the full name - there is no separate first-name column.",
          clause: "SELECT",
          line: 0,
          check: "SELECT winner FROM nobel WHERE winner LIKE 'John %'",
          visual: [
            table(["winner"], [["John Boyd Orr"], ["John Bardeen"], ["John Steinbeck"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "3 winners" },
          ],
        },
      ],
      result: { columns: ["winner"], rows: [["John Boyd Orr"], ["John Bardeen"], ["John Steinbeck"]] },
    },
    {
      id: "select-from-nobel-8",
      num: 8,
      title: "Physics 1980 or Chemistry 1984",
      prompt: "Show the year, subject, and name of Physics winners for 1980 together with the Chemistry winners for 1984.",
      query: `SELECT *
FROM nobel
WHERE (subject = 'Physics' AND yr = 1980)
   OR (subject = 'Chemistry' AND yr = 1984)`,
      tables: ["nobel"],
      steps: [
        {
          title: "One OR of two ANDs",
          body:
            "OR has lower precedence than AND, and the parentheses make the intent explicit: (Physics AND 1980) or (Chemistry AND 1984).",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE (subject = 'Physics' AND yr = 1980) OR (subject = 'Chemistry' AND yr = 1984)",
          visual: [
            rowsWhere((r) => (r[1] === "Physics" && r[0] === 1980) || (r[1] === "Chemistry" && r[0] === 1984)),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "Physics 1980 OR Chemistry 1984" }),
          ],
        },
        {
          title: "The result",
          body: "Two rows. Dropping the parentheses would still work here because AND binds tighter than OR - but the explicit grouping documents the intent.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE (subject = 'Physics' AND yr = 1980) OR (subject = 'Chemistry' AND yr = 1984)",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1980, "Physics", "James Cronin"],
                [1984, "Chemistry", "Bruce Merrifield"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "2 prizes" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1980, "Physics", "James Cronin"],
          [1984, "Chemistry", "Bruce Merrifield"],
        ],
      },
    },
    {
      id: "select-from-nobel-9",
      num: 9,
      title: "1980, not Chemistry or Medicine",
      prompt: "Show the year, subject, and name of winners for 1980 excluding Chemistry and Medicine.",
      query: `SELECT *
FROM nobel
WHERE yr = 1980
  AND subject NOT IN ('Chemistry', 'Medicine')`,
      tables: ["nobel"],
      steps: [
        {
          title: "NOT IN is the complement",
          body: "Keep 1980 rows whose subject is neither Chemistry nor Medicine - Literature and Physics survive.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE yr = 1980 AND subject NOT IN ('Chemistry', 'Medicine')",
          visual: [
            rowsWhere((r) => r[0] === 1980 && !["Chemistry", "Medicine"].includes(String(r[1]))),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "1980 AND subject NOT IN (...)" }),
          ],
        },
        {
          title: "The result",
          body: "Four prizes were awarded in 1980; two remain after the exclusion.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE yr = 1980 AND subject NOT IN ('Chemistry', 'Medicine')",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1980, "Literature", "Czeslaw Milosz"],
                [1980, "Physics", "James Cronin"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "2 prizes" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1980, "Literature", "Czeslaw Milosz"],
          [1980, "Physics", "James Cronin"],
        ],
      },
    },
    {
      id: "select-from-nobel-10",
      num: 10,
      title: "Old Medicine or recent Literature",
      prompt:
        "Show year, subject, and name of people who won a Medicine prize before 1910 (not including 1910) together with winners of a Literature prize after 2004 (including 2004).",
      query: `SELECT *
FROM nobel
WHERE (subject = 'Medicine' AND yr < 1910)
   OR (subject = 'Literature' AND yr >= 2004)`,
      tables: ["nobel"],
      steps: [
        {
          title: "Two windows in one filter",
          body:
            "Each side has its own subject and its own boundary - `< 1910` excludes 1910, `>= 2004` includes 2004.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE (subject = 'Medicine' AND yr < 1910) OR (subject = 'Literature' AND yr >= 2004)",
          visual: [
            rowsWhere((r) => (r[1] === "Medicine" && Number(r[0]) < 1910) || (r[1] === "Literature" && Number(r[0]) >= 2004)),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "old Medicine OR new Literature" }),
          ],
        },
        {
          title: "The result",
          body: "One old Medicine prize and two recent Literature ones.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE (subject = 'Medicine' AND yr < 1910) OR (subject = 'Literature' AND yr >= 2004)",
          visual: [
            table(
              ["yr", "subject", "winner"],
              [
                [1901, "Medicine", "Emil von Behring"],
                [2004, "Literature", "Elfriede Jelinek"],
                [2005, "Literature", "Harold Pinter"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "3 prizes" },
          ],
        },
      ],
      result: {
        columns: ["yr", "subject", "winner"],
        rows: [
          [1901, "Medicine", "Emil von Behring"],
          [2004, "Literature", "Elfriede Jelinek"],
          [2005, "Literature", "Harold Pinter"],
        ],
      },
    },
    {
      id: "select-from-nobel-11",
      num: 11,
      title: "Peter Grünberg",
      prompt: "Find all details of the prize won by Peter Grünberg.",
      query: `SELECT *
FROM nobel
WHERE winner = 'Peter Grünberg'`,
      tables: ["nobel"],
      steps: [
        {
          title: "Match the full name",
          body: "Exact equality on the winner column. The umlaut is part of the stored string - copy it exactly.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE winner = 'Peter Grünberg'",
          visual: [
            rowsWhere((r) => r[2] === "Peter Grünberg"),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "winner = Peter Grünberg" }),
          ],
        },
        {
          title: "The result",
          body: "One row: 2007, Physics.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE winner = 'Peter Grünberg'",
          visual: [
            table(["yr", "subject", "winner"], [[2007, "Physics", "Peter Grünberg"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2007 · Physics" },
          ],
        },
      ],
      result: { columns: ["yr", "subject", "winner"], rows: [[2007, "Physics", "Peter Grünberg"]] },
    },
    {
      id: "select-from-nobel-12",
      num: 12,
      title: "Eugene O'Neill",
      prompt: "Find all details of the prize won by Eugene O'Neill.",
      query: `SELECT *
FROM nobel
WHERE winner = 'Eugene O''Neill'`,
      tables: ["nobel"],
      steps: [
        {
          title: "Escape the apostrophe",
          body:
            "A single quote inside a string literal is written twice: `'Eugene O''Neill'`. Without the doubling the string would end at `O` and the query would be a syntax error.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM nobel WHERE winner = 'Eugene O''Neill'",
          visual: [
            rowsWhere((r) => r[2] === "Eugene O'Neill"),
            {
              kind: "vars",
              label: "string literal",
              items: [{ name: "written", value: "'Eugene O''Neill'" }, { name: "stored", value: "Eugene O'Neill" }],
            },
          ],
        },
        {
          title: "The result",
          body: "One row: 1936, Literature.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM nobel WHERE winner = 'Eugene O''Neill'",
          visual: [
            table(["yr", "subject", "winner"], [[1936, "Literature", "Eugene O'Neill"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "1936 · Literature" },
          ],
        },
      ],
      result: { columns: ["yr", "subject", "winner"], rows: [[1936, "Literature", "Eugene O'Neill"]] },
    },
    {
      id: "select-from-nobel-13",
      num: 13,
      title: "Sir winners, newest first",
      prompt: "List the winners, year and subject where the winner starts with Sir. Show the most recent first, then by name order.",
      query: `SELECT winner, yr, subject
FROM nobel
WHERE winner LIKE 'Sir %'
ORDER BY yr DESC, winner`,
      tables: ["nobel"],
      steps: [
        {
          title: "Filter to Sir",
          body: "Two knights in the sample data - one from 1945, one from 2001.",
          clause: "WHERE",
          line: 2,
          check: "SELECT winner, yr, subject FROM nobel WHERE winner LIKE 'Sir %'",
          visual: [
            table(["winner", "yr", "subject"], [["Sir Alexander Fleming", 1945, "Medicine"], ["Sir V. S. Naipaul", 2001, "Literature"]], {
              label: "rows after WHERE",
            }),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "winner starts with Sir", SELECT: "winner, yr, subject", "ORDER BY": undefined }),
          ],
        },
        {
          title: "ORDER BY yr DESC, winner",
          body:
            "The first sort key wins: newest year first. `winner` only breaks ties within the same year - here there are none.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT winner, yr, subject FROM nobel WHERE winner LIKE 'Sir %' ORDER BY yr DESC, winner",
          visual: [
            table(["winner", "yr", "subject"], [["Sir V. S. Naipaul", 2001, "Literature"], ["Sir Alexander Fleming", 1945, "Medicine"]], {
              label: "result (sorted)",
              rowStates: { 0: "active", 1: "active" },
            }),
            { kind: "answer", label: "answer", value: "Naipaul, then Fleming" },
          ],
        },
      ],
      result: {
        columns: ["winner", "yr", "subject"],
        rows: [
          ["Sir V. S. Naipaul", 2001, "Literature"],
          ["Sir Alexander Fleming", 1945, "Medicine"],
        ],
      },
    },
    {
      id: "select-from-nobel-14",
      num: 14,
      title: "1984, Chemistry and Physics last",
      prompt: "Show the 1984 winners and subject ordered by subject and winner name; but list Chemistry and Physics last.",
      query: `SELECT winner, subject
FROM nobel
WHERE yr = 1984
ORDER BY CASE WHEN subject IN ('Physics', 'Chemistry') THEN 1 ELSE 0 END,
         subject,
         winner`,
      tables: ["nobel"],
      steps: [
        {
          title: "Four 1984 prizes",
          body: "Start from the unsorted filter result: Chemistry, Literature, Medicine, Physics.",
          clause: "WHERE",
          line: 2,
          check: "SELECT winner, subject FROM nobel WHERE yr = 1984",
          visual: [
            table(
              ["winner", "subject"],
              [
                ["Bruce Merrifield", "Chemistry"],
                ["Jaroslav Seifert", "Literature"],
                ["Niels Jerne", "Medicine"],
                ["Carlo Rubbia", "Physics"],
              ],
              { label: "rows after WHERE" }
            ),
            pipeline([...q], "WHERE", { FROM: "read nobel", WHERE: "yr = 1984", SELECT: "winner, subject", "ORDER BY": "custom" }),
          ],
        },
        {
          title: "A CASE as the first sort key",
          body:
            "`CASE WHEN ... THEN 1 ELSE 0 END` turns Chemistry and Physics into 1 and everything else into 0. Sorting that key ascending puts the 0s first; `subject` and `winner` break the remaining ties.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT winner, subject FROM nobel WHERE yr = 1984 ORDER BY CASE WHEN subject IN ('Physics', 'Chemistry') THEN 1 ELSE 0 END, subject, winner",
          visual: [
            table(
              ["winner", "subject"],
              [
                ["Jaroslav Seifert", "Literature"],
                ["Niels Jerne", "Medicine"],
                ["Bruce Merrifield", "Chemistry"],
                ["Carlo Rubbia", "Physics"],
              ],
              { label: "result (sorted)" }
            ),
            {
              kind: "buckets",
              label: "sort key",
              buckets: [
                { label: "key 0", items: [{ value: "Literature" }, { value: "Medicine" }] },
                { label: "key 1", items: [{ value: "Chemistry" }, { value: "Physics" }] },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["winner", "subject"],
        rows: [
          ["Jaroslav Seifert", "Literature"],
          ["Niels Jerne", "Medicine"],
          ["Bruce Merrifield", "Chemistry"],
          ["Carlo Rubbia", "Physics"],
        ],
      },
    },
  ],
};
