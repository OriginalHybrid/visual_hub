import type { SqlSection } from "../../lib/sql-types.ts";
import { world } from "./data.ts";
import { pipeline, project, table } from "./helpers.ts";

const pop = project(world, "population");
const q = ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"] as const;

export const sumAndCount: SqlSection = {
  slug: "sum-and-count",
  title: "SUM and COUNT",
  blurb: "Aggregate functions collapse many rows into one number - or one per group.",
  source: "https://sqlzoo.net/wiki/SUM_and_COUNT",
  lessons: [
    {
      id: "sum-and-count-1",
      num: 1,
      title: "Total world population",
      prompt: "Show the total population of the world.",
      query: `SELECT SUM(population)
FROM world`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: the values to add",
          body: "The table hands every population value to the aggregate.",
          clause: "FROM",
          line: 1,
          check: "SELECT population FROM world",
          visual: [
            table(pop.columns, pop.rows, { label: "world.population", caption: `${pop.rows.length} values` }),
            pipeline([...q], "FROM", { FROM: "read world" }),
          ],
        },
        {
          title: "SUM folds the column into one row",
          body:
            "Without GROUP BY, the whole table is a single group: SUM adds all 34 values and returns one row, one column. Note the column name is the expression, not a friendly alias.",
          clause: "SELECT",
          line: 0,
          check: "SELECT SUM(population) FROM world",
          visual: [
            table(["SUM(population)"], [[4201231000]], { label: "result", highlightColumns: [0] }),
            { kind: "answer", label: "answer", value: "4,201,231,000", sub: "people across the sample countries" },
          ],
        },
      ],
      result: { columns: ["SUM(population)"], rows: [[4201231000]] },
    },
    {
      id: "sum-and-count-2",
      num: 2,
      title: "List the continents",
      prompt: "List all the continents - just once each.",
      query: `SELECT DISTINCT continent
FROM world`,
      tables: ["world"],
      steps: [
        {
          title: "The raw continent column",
          body: "34 rows, but only a handful of distinct values - Europe alone repeats 19 times.",
          clause: "FROM",
          line: 1,
          check: "SELECT continent FROM world",
          visual: [
            table(["continent"], world.rows.map((r) => [r[1]]), { label: "world.continent", caption: "with duplicates" }),
            pipeline([...q], "FROM", { FROM: "read world" }),
          ],
        },
        {
          title: "DISTINCT removes duplicates",
          body:
            "`SELECT DISTINCT` keeps the first occurrence of each value and drops the rest. The order is the first time each continent appears in the table.",
          clause: "SELECT",
          line: 0,
          check: "SELECT DISTINCT continent FROM world",
          visual: [
            table(["continent"], [["South America"], ["Oceania"], ["Africa"], ["North America"], ["Asia"], ["Europe"]], {
              label: "result",
            }),
            { kind: "answer", label: "answer", value: "6 continents" },
          ],
        },
      ],
      result: {
        columns: ["continent"],
        rows: [["South America"], ["Oceania"], ["Africa"], ["North America"], ["Asia"], ["Europe"]],
      },
    },
    {
      id: "sum-and-count-3",
      num: 3,
      title: "Total GDP of Africa",
      prompt: "Show the total GDP of Africa.",
      query: `SELECT SUM(gdp)
FROM world
WHERE continent = 'Africa'`,
      tables: ["world"],
      steps: [
        {
          title: "WHERE first, then SUM",
          body:
            "WHERE keeps the African rows before the aggregate sees anything: Cameroon, Morocco and Mozambique. SUM then adds their GDPs.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, gdp FROM world WHERE continent = 'Africa'",
          visual: [
            table(
              ["name", "gdp"],
              [
                ["Cameroon", 38000000000],
                ["Morocco", 119000000000],
                ["Mozambique", 15000000000],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...q], "WHERE", { FROM: "read world", WHERE: "Africa" }),
          ],
        },
        {
          title: "The sum",
          body: "38B + 119B + 15B = 172B. One row comes out even though three went in.",
          clause: "SELECT",
          line: 0,
          check: "SELECT SUM(gdp) FROM world WHERE continent = 'Africa'",
          visual: [
            table(["SUM(gdp)"], [[172000000000]], { label: "result" }),
            { kind: "calc", left: "38B", op: "+", right: "119B + 15B", result: "172B", verdict: "match", verdictText: "SUM of the African rows" },
          ],
        },
      ],
      result: { columns: ["SUM(gdp)"], rows: [[172000000000]] },
    },
    {
      id: "sum-and-count-4",
      num: 4,
      title: "Count countries with a big area",
      prompt: "How many countries have an area of at least 1,000,000?",
      query: `SELECT COUNT(name)
FROM world
WHERE area >= 1000000`,
      tables: ["world"],
      steps: [
        {
          title: "Filter to the big ones",
          body: "`>=` includes exactly 1,000,000. Ten sample countries qualify.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, area FROM world WHERE area >= 1000000",
          visual: [
            table(
              ["name", "area"],
              [
                ["Argentina", 2780400],
                ["Australia", 7692024],
                ["Brazil", 8515767],
                ["Canada", 9984670],
                ["China", 9596961],
                ["India", 3166414],
                ["Mexico", 1964375],
                ["Peru", 1285216],
                ["Russia", 17098246],
                ["United States", 9833517],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...q], "WHERE", { FROM: "read world", WHERE: "area ≥ 1M" }),
          ],
        },
        {
          title: "COUNT counts rows",
          body:
            "`COUNT(name)` counts non-NULL values of name - one per surviving row. `COUNT(*)` would count rows and give the same 10 here.",
          clause: "SELECT",
          line: 0,
          check: "SELECT COUNT(name) FROM world WHERE area >= 1000000",
          visual: [
            table(["COUNT(name)"], [[10]], { label: "result" }),
            { kind: "answer", label: "answer", value: "10 countries" },
          ],
        },
      ],
      result: { columns: ["COUNT(name)"], rows: [[10]] },
    },
    {
      id: "sum-and-count-5",
      num: 5,
      title: "Population of the Baltics",
      prompt: "What is the total population of Estonia, Latvia, and Lithuania?",
      query: `SELECT SUM(population)
FROM world
WHERE name IN ('Estonia', 'Latvia', 'Lithuania')`,
      tables: ["world"],
      steps: [
        {
          title: "Three rows in",
          body: "IN keeps exactly the three Baltic states.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE name IN ('Estonia', 'Latvia', 'Lithuania')",
          visual: [
            table(
              ["name", "population"],
              [
                ["Estonia", 1320000],
                ["Latvia", 1920000],
                ["Lithuania", 2790000],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...q], "WHERE", { FROM: "read world", WHERE: "name IN (3)" }),
          ],
        },
        {
          title: "One row out",
          body: "1.32M + 1.92M + 2.79M = 6.03M.",
          clause: "SELECT",
          line: 0,
          check: "SELECT SUM(population) FROM world WHERE name IN ('Estonia', 'Latvia', 'Lithuania')",
          visual: [
            table(["SUM(population)"], [[6030000]], { label: "result" }),
            { kind: "calc", left: "1.32M", op: "+", right: "1.92M + 2.79M", result: "6.03M", verdict: "match", verdictText: "combined population" },
          ],
        },
      ],
      result: { columns: ["SUM(population)"], rows: [[6030000]] },
    },
    {
      id: "sum-and-count-6",
      num: 6,
      title: "Countries per continent",
      prompt: "For each continent show the continent and number of countries.",
      query: `SELECT continent, COUNT(name)
FROM world
GROUP BY continent`,
      tables: ["world"],
      steps: [
        {
          title: "GROUP BY builds buckets",
          body:
            "Every row is dropped into the bucket of its continent. The aggregate then runs **once per bucket** instead of once for the whole table.",
          clause: "GROUP BY",
          line: 2,
          visual: [
            {
              kind: "buckets",
              label: "buckets by continent",
              buckets: [
                { label: "Africa", items: [{ value: "Cameroon" }, { value: "Morocco" }, { value: "Mozambique" }] },
                { label: "Asia", items: [{ value: "China" }, { value: "India" }, { value: "Laos" }, { value: "Singapore" }, { value: "Yemen" }] },
                { label: "Europe", items: [{ value: "Croatia" }, { value: "Denmark" }, { value: "… 17 more" }] },
                { label: "North America", items: [{ value: "Canada" }, { value: "Mexico" }, { value: "United States" }] },
                { label: "Oceania", items: [{ value: "Australia" }] },
                { label: "South America", items: [{ value: "Argentina" }, { value: "Brazil" }, { value: "Peru" }] },
              ],
            },
            pipeline([...q], "GROUP BY", { FROM: "read world", "GROUP BY": "continent" }),
          ],
        },
        {
          title: "COUNT runs per bucket",
          body:
            "One output row per group - six groups, six rows. Without ORDER BY the group order is not guaranteed; SQLite happens to return them sorted by continent.",
          clause: "SELECT",
          line: 0,
          check: "SELECT continent, COUNT(name) FROM world GROUP BY continent",
          visual: [
            table(
              ["continent", "COUNT(name)"],
              [
                ["Africa", 3],
                ["Asia", 5],
                ["Europe", 19],
                ["North America", 3],
                ["Oceania", 1],
                ["South America", 3],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "answer", label: "answer", value: "6 rows", sub: "3 + 5 + 19 + 3 + 1 + 3 = 34 countries" },
          ],
        },
      ],
      result: {
        columns: ["continent", "COUNT(name)"],
        rows: [
          ["Africa", 3],
          ["Asia", 5],
          ["Europe", 19],
          ["North America", 3],
          ["Oceania", 1],
          ["South America", 3],
        ],
      },
    },
    {
      id: "sum-and-count-7",
      num: 7,
      title: "Countries of 10 million or more",
      prompt: "For each continent show the continent and number of countries with populations of at least 10 million.",
      query: `SELECT continent, COUNT(name)
FROM world
WHERE population >= 10000000
GROUP BY continent`,
      tables: ["world"],
      steps: [
        {
          title: "WHERE runs before GROUP BY",
          body:
            "Small countries are removed first, so they never enter a bucket. The continent groups that remain only count big countries.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, continent, population FROM world WHERE population >= 10000000",
          visual: [
            table(
              ["name", "continent", "population"],
              [
                ["Argentina", "South America", 44271000],
                ["Australia", "Oceania", 24900000],
                ["Brazil", "South America", 209500000],
                ["Cameroon", "Africa", 25800000],
                ["Canada", "North America", 37060000],
                ["China", "Asia", 1386000000],
                ["France", "Europe", 67060000],
                ["Germany", "Europe", 83150000],
                ["India", "Asia", 1353000000],
                ["Italy", "Europe", 60360000],
                ["Mexico", "North America", 126200000],
                ["Morocco", "Africa", 37800000],
                ["Mozambique", "Africa", 29600000],
                ["Peru", "South America", 32000000],
                ["Poland", "Europe", 37990000],
                ["Romania", "Europe", 19500000],
                ["Russia", "Europe", 144500000],
                ["Sweden", "Europe", 10120000],
                ["United Kingdom", "Europe", 66440000],
                ["United States", "North America", 327200000],
                ["Yemen", "Asia", 28400000],
              ],
              { label: "rows after WHERE (21)", highlightColumns: [1] }
            ),
            pipeline([...q], "WHERE", { FROM: "read world", WHERE: "population ≥ 10M", "GROUP BY": "continent" }),
          ],
        },
        {
          title: "Count each group",
          body: "Europe keeps the most big countries (8); Oceania only has Australia.",
          clause: "SELECT",
          line: 0,
          check: "SELECT continent, COUNT(name) FROM world WHERE population >= 10000000 GROUP BY continent",
          visual: [
            table(
              ["continent", "COUNT(name)"],
              [
                ["Africa", 3],
                ["Asia", 3],
                ["Europe", 8],
                ["North America", 3],
                ["Oceania", 1],
                ["South America", 3],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "answer", label: "answer", value: "6 rows" },
          ],
        },
      ],
      result: {
        columns: ["continent", "COUNT(name)"],
        rows: [
          ["Africa", 3],
          ["Asia", 3],
          ["Europe", 8],
          ["North America", 3],
          ["Oceania", 1],
          ["South America", 3],
        ],
      },
    },
    {
      id: "sum-and-count-8",
      num: 8,
      title: "Continents with 100 million people",
      prompt: "List the continents that have a total population of at least 100 million.",
      query: `SELECT continent
FROM world
GROUP BY continent
HAVING SUM(population) >= 100000000`,
      tables: ["world"],
      steps: [
        {
          title: "Aggregate per continent",
          body:
            "Group first, sum inside each group. Africa's three countries add up to less than 100M, so it will not survive the next step.",
          clause: "GROUP BY",
          line: 2,
          check: "SELECT continent, SUM(population) FROM world GROUP BY continent",
          visual: [
            table(
              ["continent", "SUM(population)"],
              [
                ["Africa", 93200000],
                ["Asia", 2780200000],
                ["Europe", 526700000],
                ["North America", 490460000],
                ["Oceania", 24900000],
                ["South America", 285771000],
              ],
              { label: "after GROUP BY", highlightColumns: [1] }
            ),
            pipeline([...q], "GROUP BY", { FROM: "read world", "GROUP BY": "continent" }),
          ],
        },
        {
          title: "HAVING filters groups",
          body:
            "HAVING is to groups what WHERE is to rows. It runs **after** the aggregation, so it can test `SUM(population)` - something WHERE could never do.",
          clause: "HAVING",
          line: 3,
          check: "SELECT continent FROM world GROUP BY continent HAVING SUM(population) >= 100000000",
          visual: [
            table(["continent"], [["Asia"], ["Europe"], ["North America"], ["South America"]], {
              label: "result",
              rowStates: { 0: "found", 1: "found", 2: "found", 3: "found" },
            }),
            { kind: "answer", label: "answer", value: "4 continents", sub: "Oceania and Africa are below 100M" },
          ],
        },
      ],
      result: { columns: ["continent"], rows: [["Asia"], ["Europe"], ["North America"], ["South America"]] },
    },
  ],
};
