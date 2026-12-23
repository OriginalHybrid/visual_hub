import type { SqlSection } from "../../lib/sql-types.ts";
import { world } from "./data.ts";
import { pipeline, project, table } from "./helpers.ts";

const nameContPop = project(world, "name", "continent", "population");

const steps3 = ["FROM", "WHERE", "SELECT"] as const;

export const selectFromWorld: SqlSection = {
  slug: "select-from-world",
  title: "SELECT from world",
  blurb: "Arithmetic in the SELECT list, IN, LIKE, OR and rounding - all on the world table.",
  source: "https://sqlzoo.net/wiki/SELECT_from_WORLD_Tutorial",
  lessons: [
    {
      id: "select-from-world-1",
      num: 1,
      title: "Three columns, every country",
      prompt: "Show the name, continent and population of all countries.",
      query: `SELECT name, continent, population
FROM world`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: all six columns",
          body: "The table carries more columns than the query asks for - `name`, `continent`, `population`, `area`, `gdp`, `capital`.",
          clause: "FROM",
          line: 1,
          check: "SELECT * FROM world",
          visual: [
            table(world.columns, world.rows, { label: "world", caption: `${world.rows.length} sample rows` }),
            pipeline([...steps3], "FROM", { FROM: "read world", SELECT: "keep three columns" }),
          ],
        },
        {
          title: "SELECT keeps three of them",
          body:
            "There is no WHERE clause: every row survives. `SELECT name, continent, population` only chooses which columns are returned, in that order.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, continent, population FROM world",
          visual: [
            table(nameContPop.columns, nameContPop.rows, { label: "result", caption: "34 rows × 3 columns" }),
            { kind: "answer", label: "answer", value: `${nameContPop.rows.length} rows × 3 columns` },
          ],
        },
      ],
      result: { columns: nameContPop.columns, rows: nameContPop.rows },
    },
    {
      id: "select-from-world-2",
      num: 2,
      title: "Countries with 200 million people",
      prompt: "Show the name for the countries that have a population of at least 200 million.",
      query: `SELECT name
FROM world
WHERE population >= 200000000`,
      tables: ["world"],
      steps: [
        {
          title: "WHERE tests one number per row",
          body:
            "`population >= 200000000` keeps rows at or above the threshold - `>=`, not `>`, so exactly 200 million would count.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE population >= 200000000",
          visual: [
            table(
              ["name", "population"],
              [
                ["Brazil", 209500000],
                ["China", 1386000000],
                ["India", 1353000000],
                ["United States", 327200000],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "population ≥ 200M", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Four countries clear the bar. Russia, with 144.5 million, just misses it.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE population >= 200000000",
          visual: [
            table(["name"], [["Brazil"], ["China"], ["India"], ["United States"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "4 countries", sub: "Brazil, China, India, United States" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Brazil"], ["China"], ["India"], ["United States"]] },
    },
    {
      id: "select-from-world-3",
      num: 3,
      title: "Per-capita GDP of the giants",
      prompt: "Show the name and per capita GDP for those countries with a population of at least 200 million.",
      query: `SELECT name, gdp/population
FROM world
WHERE population >= 200000000`,
      tables: ["world"],
      steps: [
        {
          title: "The same filter, richer columns",
          body: "WHERE runs before SELECT, so the division is only computed for the four surviving rows.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, gdp FROM world WHERE population >= 200000000",
          visual: [
            table(
              ["name", "population", "gdp"],
              [
                ["Brazil", 209500000, 2061000000000],
                ["China", 1386000000, 13610000000000],
                ["India", 1353000000, 2875000000000],
                ["United States", 327200000, 21430000000000],
              ],
              { label: "rows after WHERE", highlightColumns: [1, 2] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "population ≥ 200M", SELECT: "gdp/population" }),
          ],
        },
        {
          title: "SELECT computes gdp / population",
          body:
            "Each row's GDP is divided by its population - a per-row calculation, four times, producing one output column per row.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, gdp/population FROM world WHERE population >= 200000000",
          visual: [
            table(
              ["name", "gdp/population"],
              [
                ["Brazil", 9837.708831],
                ["China", 9819.62482],
                ["India", 2124.907613],
                ["United States", 65495.110024],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "answer", label: "answer", value: "4 rows", sub: "one per-capita value per country" },
          ],
        },
      ],
      result: {
        columns: ["name", "gdp/population"],
        rows: [
          ["Brazil", 9837.708831],
          ["China", 9819.62482],
          ["India", 2124.907613],
          ["United States", 65495.110024],
        ],
      },
    },
    {
      id: "select-from-world-4",
      num: 4,
      title: "South America in millions",
      prompt: "Show the name and population in millions for the countries of the continent South America.",
      query: `SELECT name, population/1000000
FROM world
WHERE continent = 'South America'`,
      tables: ["world"],
      steps: [
        {
          title: "WHERE on a text column",
          body: "`continent = 'South America'` keeps three sample countries. Strings need single quotes.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, continent, population FROM world WHERE continent = 'South America'",
          visual: [
            table(
              ["name", "continent", "population"],
              [
                ["Argentina", "South America", 44271000],
                ["Brazil", "South America", 209500000],
                ["Peru", "South America", 32000000],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "continent = South America", SELECT: "population/1M" }),
          ],
        },
        {
          title: "Divide inside SELECT",
          body: "`population/1000000` turns raw people into millions - 44,271,000 becomes 44.271.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, population/1000000 FROM world WHERE continent = 'South America'",
          visual: [
            table(
              ["name", "population/1000000"],
              [
                ["Argentina", 44.271],
                ["Brazil", 209.5],
                ["Peru", 32],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "answer", label: "answer", value: "3 rows", sub: "Argentina 44.271M · Brazil 209.5M · Peru 32M" },
          ],
        },
      ],
      result: {
        columns: ["name", "population/1000000"],
        rows: [
          ["Argentina", 44.271],
          ["Brazil", 209.5],
          ["Peru", 32],
        ],
      },
    },
    {
      id: "select-from-world-5",
      num: 5,
      title: "Three named countries",
      prompt: "Show the name and population for France, Germany, Italy.",
      query: `SELECT name, population
FROM world
WHERE name IN ('France', 'Germany', 'Italy')`,
      tables: ["world"],
      steps: [
        {
          title: "IN matches a set",
          body: "Three countries pass. The output order follows the table, not the list inside `IN`.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE name IN ('France', 'Germany', 'Italy')",
          visual: [
            table(
              ["name", "population"],
              [
                ["France", 67060000],
                ["Germany", 83150000],
                ["Italy", 60360000],
              ],
              { label: "rows after WHERE", highlightColumns: [0] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "name IN (3)", SELECT: "name, population" }),
          ],
        },
        {
          title: "The result",
          body: "SELECT asked for exactly the columns the filter produced, so nothing changes shape here.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, population FROM world WHERE name IN ('France', 'Germany', 'Italy')",
          visual: [
            table(
              ["name", "population"],
              [
                ["France", 67060000],
                ["Germany", 83150000],
                ["Italy", 60360000],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "3 rows" },
          ],
        },
      ],
      result: {
        columns: ["name", "population"],
        rows: [
          ["France", 67060000],
          ["Germany", 83150000],
          ["Italy", 60360000],
        ],
      },
    },
    {
      id: "select-from-world-6",
      num: 6,
      title: "Countries with United in the name",
      prompt: "Show the countries which have a name that includes the word United.",
      query: `SELECT name
FROM world
WHERE name LIKE '%United%'`,
      tables: ["world"],
      steps: [
        {
          title: "Match a word anywhere",
          body: "`%United%` allows anything before and after the literal `United`.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%United%'",
          visual: [
            table(["name"], [["United Kingdom"], ["United States"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "name contains United", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Two matches. The wildcards are what make this a *contains* test rather than *equals*.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%United%'",
          visual: [
            table(["name"], [["United Kingdom"], ["United States"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 countries" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["United Kingdom"], ["United States"]] },
    },
    {
      id: "select-from-world-7",
      num: 7,
      title: "Big by area or by population",
      prompt: "Show the countries that are big by area (more than 3 million) or big by population (more than 250 million). Show name, population and area.",
      query: `SELECT name, population, area
FROM world
WHERE area > 3000000 OR population > 250000000`,
      tables: ["world"],
      steps: [
        {
          title: "OR means either test passes",
          body:
            "A row is kept when **at least one** side is true: huge area, huge population, or both. China and India qualify on both counts.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, area FROM world WHERE area > 3000000 OR population > 250000000",
          visual: [
            table(
              ["name", "population", "area"],
              [
                ["Australia", 24900000, 7692024],
                ["Brazil", 209500000, 8515767],
                ["Canada", 37060000, 9984670],
                ["China", 1386000000, 9596961],
                ["India", 1353000000, 3166414],
                ["Russia", 144500000, 17098246],
                ["United States", 327200000, 9833517],
              ],
              { label: "rows after WHERE", highlightColumns: [1, 2] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "area > 3M OR pop > 250M", SELECT: "name, population, area" }),
          ],
        },
        {
          title: "The result",
          body: "Seven countries. Brazil is big by area but not by population - OR still keeps it.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, population, area FROM world WHERE area > 3000000 OR population > 250000000",
          visual: [
            table(
              ["name", "population", "area"],
              [
                ["Australia", 24900000, 7692024],
                ["Brazil", 209500000, 8515767],
                ["Canada", 37060000, 9984670],
                ["China", 1386000000, 9596961],
                ["India", 1353000000, 3166414],
                ["Russia", 144500000, 17098246],
                ["United States", 327200000, 9833517],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "7 countries" },
          ],
        },
      ],
      result: {
        columns: ["name", "population", "area"],
        rows: [
          ["Australia", 24900000, 7692024],
          ["Brazil", 209500000, 8515767],
          ["Canada", 37060000, 9984670],
          ["China", 1386000000, 9596961],
          ["India", 1353000000, 3166414],
          ["Russia", 144500000, 17098246],
          ["United States", 327200000, 9833517],
        ],
      },
    },
    {
      id: "select-from-world-8",
      num: 8,
      title: "Big, but not both",
      prompt: "Show the countries that are big by area or big by population but not both. Show name, population and area.",
      query: `SELECT name, population, area
FROM world
WHERE (area > 3000000 AND population < 250000000)
   OR (area < 3000000 AND population > 250000000)`,
      tables: ["world"],
      steps: [
        {
          title: "XOR written as two ANDs",
          body:
            "SQL has no XOR operator: *one or the other, but not both* becomes `(A AND NOT B) OR (NOT A AND B)`. Each parenthesized pair handles one direction.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, area FROM world WHERE (area > 3000000 AND population < 250000000) OR (area < 3000000 AND population > 250000000)",
          visual: [
            table(
              ["name", "population", "area"],
              [
                ["Australia", 24900000, 7692024],
                ["Brazil", 209500000, 8515767],
                ["Canada", 37060000, 9984670],
                ["Russia", 144500000, 17098246],
              ],
              { label: "rows after WHERE", highlightColumns: [1, 2] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "A xor B", SELECT: "name, population, area" }),
          ],
        },
        {
          title: "The result",
          body: "Compared with the previous query, China, India and the United States are gone - they were big on both counts.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, population, area FROM world WHERE (area > 3000000 AND population < 250000000) OR (area < 3000000 AND population > 250000000)",
          visual: [
            table(
              ["name", "population", "area"],
              [
                ["Australia", 24900000, 7692024],
                ["Brazil", 209500000, 8515767],
                ["Canada", 37060000, 9984670],
                ["Russia", 144500000, 17098246],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 countries", sub: "big by exactly one measure" },
          ],
        },
      ],
      result: {
        columns: ["name", "population", "area"],
        rows: [
          ["Australia", 24900000, 7692024],
          ["Brazil", 209500000, 8515767],
          ["Canada", 37060000, 9984670],
          ["Russia", 144500000, 17098246],
        ],
      },
    },
    {
      id: "select-from-world-9",
      num: 9,
      title: "South America, rounded",
      prompt: "For South America show population in millions and GDP in billions, both rounded to 2 decimal places.",
      query: `SELECT name, ROUND(population/1000000, 2), ROUND(gdp/1000000000, 2)
FROM world
WHERE continent = 'South America'`,
      tables: ["world"],
      steps: [
        {
          title: "Filter first",
          body: "Same three South American rows as before - WHERE runs before any rounding.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, gdp FROM world WHERE continent = 'South America'",
          visual: [
            table(
              ["name", "population", "gdp"],
              [
                ["Argentina", 44271000, 637000000000],
                ["Brazil", 209500000, 2061000000000],
                ["Peru", 32000000, 223000000000],
              ],
              { label: "rows after WHERE", highlightColumns: [1, 2] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "South America", SELECT: "ROUND(x/1M, 2), ROUND(x/1B, 2)" }),
          ],
        },
        {
          title: "Scale, then round",
          body:
            "Division and `ROUND` happen per row inside SELECT: `population/1000000` scales to millions, `ROUND(..., 2)` keeps two decimals.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, ROUND(population/1000000, 2), ROUND(gdp/1000000000, 2) FROM world WHERE continent = 'South America'",
          visual: [
            table(
              ["name", "ROUND(population/1000000, 2)", "ROUND(gdp/1000000000, 2)"],
              [
                ["Argentina", 44.27, 637],
                ["Brazil", 209.5, 2061],
                ["Peru", 32, 223],
              ],
              { label: "result", highlightColumns: [1, 2] }
            ),
            { kind: "answer", label: "answer", value: "3 rows × 3 columns" },
          ],
        },
      ],
      result: {
        columns: ["name", "ROUND(population/1000000, 2)", "ROUND(gdp/1000000000, 2)"],
        rows: [
          ["Argentina", 44.27, 637],
          ["Brazil", 209.5, 2061],
          ["Peru", 32, 223],
        ],
      },
    },
    {
      id: "select-from-world-10",
      num: 10,
      title: "Per-capita GDP to the nearest 1000",
      prompt: "Show per-capita GDP for the trillion-dollar countries to the nearest 1000.",
      query: `SELECT name, ROUND(gdp/population, -3)
FROM world
WHERE gdp >= 1000000000000`,
      checkQuery: `SELECT name, ROUND(gdp/population/1000, 0) * 1000
FROM world
WHERE gdp >= 1000000000000`,
      tables: ["world"],
      steps: [
        {
          title: "Twelve trillion-dollar economies",
          body: "`gdp >= 1000000000000` keeps every country whose GDP is at least one trillion.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, gdp FROM world WHERE gdp >= 1000000000000",
          visual: [
            table(
              ["name", "gdp"],
              [
                ["Australia", 1320000000000],
                ["Brazil", 2061000000000],
                ["Canada", 1713000000000],
                ["China", 13610000000000],
                ["France", 2716000000000],
                ["Germany", 4000000000000],
                ["India", 2875000000000],
                ["Italy", 2085000000000],
                ["Mexico", 1220000000000],
                ["Russia", 1780000000000],
                ["United Kingdom", 2825000000000],
                ["United States", 21430000000000],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "gdp ≥ 1T", SELECT: "ROUND(gdp/pop, -3)" }),
          ],
        },
        {
          title: "Negative digits round left of the point",
          body:
            "`ROUND(x, -3)` rounds to the nearest thousand - the `-3` moves the rounding position left of the decimal point. (This is a MySQL behavior; SQLite ignores negative digits, so the checker uses an equivalent expression.)",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, ROUND(gdp/population/1000, 0) * 1000 FROM world WHERE gdp >= 1000000000000",
          visual: [
            table(
              ["name", "ROUND(gdp/population, -3)"],
              [
                ["Australia", 53000],
                ["Brazil", 10000],
                ["Canada", 46000],
                ["China", 10000],
                ["France", 41000],
                ["Germany", 48000],
                ["India", 2000],
                ["Italy", 35000],
                ["Mexico", 10000],
                ["Russia", 12000],
                ["United Kingdom", 43000],
                ["United States", 65000],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            {
              kind: "calc",
              label: "example",
              left: "1320000000000 / 24900000",
              op: "=",
              right: "53012.05 →",
              result: "53000",
              verdict: "match",
              verdictText: "nearest thousand",
            },
          ],
        },
      ],
      result: {
        columns: ["name", "ROUND(gdp/population, -3)"],
        rows: [
          ["Australia", 53000],
          ["Brazil", 10000],
          ["Canada", 46000],
          ["China", 10000],
          ["France", 41000],
          ["Germany", 48000],
          ["India", 2000],
          ["Italy", 35000],
          ["Mexico", 10000],
          ["Russia", 12000],
          ["United Kingdom", 43000],
          ["United States", 65000],
        ],
      },
    },
    {
      id: "select-from-world-11",
      num: 11,
      title: "Name and capital, same length",
      prompt: "Show the name and capital where the name and the capital have the same number of characters.",
      query: `SELECT name, capital
FROM world
WHERE LEN(name) = LEN(capital)`,
      tables: ["world"],
      steps: [
        {
          title: "LEN measures characters",
          body:
            "`LEN(name) = LEN(capital)` compares two computed numbers per row. Singapore (9) and Singapore (9) match; Mexico (6) and Mexico City (12) do not.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, capital, LEN(name) AS name_len, LEN(capital) AS capital_len FROM world WHERE LEN(name) = LEN(capital)",
          visual: [
            table(
              ["name", "capital", "name_len", "capital_len"],
              [
                ["Canada", "Ottawa", 6, 6],
                ["Estonia", "Tallinn", 7, 7],
                ["Luxembourg", "Luxembourg", 10, 10],
                ["Peru", "Lima", 4, 4],
                ["Poland", "Warsaw", 6, 6],
                ["Russia", "Moscow", 6, 6],
                ["Singapore", "Singapore", 9, 9],
              ],
              { label: "rows after WHERE", highlightColumns: [2, 3] }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "len(name) = len(capital)", SELECT: "name, capital" }),
          ],
        },
        {
          title: "The result",
          body: "The trailing `%` trick from earlier would not help here - this is a numeric comparison, not a pattern.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, capital FROM world WHERE LEN(name) = LEN(capital)",
          visual: [
            table(
              ["name", "capital"],
              [
                ["Canada", "Ottawa"],
                ["Estonia", "Tallinn"],
                ["Luxembourg", "Luxembourg"],
                ["Peru", "Lima"],
                ["Poland", "Warsaw"],
                ["Russia", "Moscow"],
                ["Singapore", "Singapore"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "7 rows" },
          ],
        },
      ],
      result: {
        columns: ["name", "capital"],
        rows: [
          ["Canada", "Ottawa"],
          ["Estonia", "Tallinn"],
          ["Luxembourg", "Luxembourg"],
          ["Peru", "Lima"],
          ["Poland", "Warsaw"],
          ["Russia", "Moscow"],
          ["Singapore", "Singapore"],
        ],
      },
    },
    {
      id: "select-from-world-12",
      num: 12,
      title: "Same first letter, different word",
      prompt: "Show the name and the capital where the first letters of each match, excluding countries where the name and capital are the same word.",
      query: `SELECT name, capital
FROM world
WHERE LEFT(name, 1) = LEFT(capital, 1)
  AND name <> capital`,
      tables: ["world"],
      steps: [
        {
          title: "Compare first letters",
          body:
            "`LEFT(name, 1)` takes the first character of each side. `<>` (not equal) throws out Singapore and Luxembourg, whose capital is the name itself.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, capital FROM world WHERE LEFT(name, 1) = LEFT(capital, 1) AND name <> capital",
          visual: [
            table(
              ["name", "capital"],
              [
                ["Brazil", "Brasília"],
                ["Mexico", "Mexico City"],
                ["Monaco", "Monaco-Ville"],
                ["Mozambique", "Maputo"],
                ["Sweden", "Stockholm"],
              ],
              { label: "rows after WHERE" }
            ),
            {
              kind: "vars",
              label: "per-row test",
              items: [
                { name: "Mexico", value: "M = M and Mexico ≠ Mexico City", state: "found" },
                { name: "Singapore", value: "S = S but the words are equal", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body: "The upstream solution has a stray `)` here - the query above is the corrected form.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, capital FROM world WHERE LEFT(name, 1) = LEFT(capital, 1) AND name <> capital",
          visual: [
            table(
              ["name", "capital"],
              [
                ["Brazil", "Brasília"],
                ["Mexico", "Mexico City"],
                ["Monaco", "Monaco-Ville"],
                ["Mozambique", "Maputo"],
                ["Sweden", "Stockholm"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "5 rows" },
          ],
        },
      ],
      result: {
        columns: ["name", "capital"],
        rows: [
          ["Brazil", "Brasília"],
          ["Mexico", "Mexico City"],
          ["Monaco", "Monaco-Ville"],
          ["Mozambique", "Maputo"],
          ["Sweden", "Stockholm"],
        ],
      },
    },
    {
      id: "select-from-world-13",
      num: 13,
      title: "All vowels, no spaces",
      prompt: "Find the country that has all the vowels and no spaces in its name.",
      query: `SELECT name
FROM world
WHERE name LIKE '%a%'
  AND name LIKE '%e%'
  AND name LIKE '%i%'
  AND name LIKE '%o%'
  AND name LIKE '%u%'
  AND name NOT LIKE '% %'`,
      tables: ["world"],
      steps: [
        {
          title: "Five ANDed patterns",
          body:
            "Each vowel gets its own LIKE. All five must hold, and the last line rejects any name containing a space.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%a%' AND name LIKE '%e%' AND name LIKE '%i%' AND name LIKE '%o%' AND name LIKE '%u%' AND name NOT LIKE '% %'",
          visual: [
            table(["name"], [["Mozambique"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "has a, e, i, o, u and no space", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Mozambique is the only sample country with all five vowels and no space - United States has all vowels but a space.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%a%' AND name LIKE '%e%' AND name LIKE '%i%' AND name LIKE '%o%' AND name LIKE '%u%' AND name NOT LIKE '% %'",
          visual: [
            table(["name"], [["Mozambique"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Mozambique", sub: "a e i o u, no space" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Mozambique"]] },
    },
  ],
};
