import type { SqlSection } from "../../lib/sql-types.ts";
import { table } from "./helpers.ts";

export const selectWithinSelect: SqlSection = {
  slug: "select-within-select",
  title: "SELECT within SELECT",
  blurb: "Subqueries: use one query's result as a value, a set, or a per-row comparison.",
  source: "https://sqlzoo.net/wiki/SELECT_within_SELECT_Tutorial",
  lessons: [
    {
      id: "select-within-select-1",
      num: 1,
      title: "More populous than Russia",
      prompt: "List each country name where the population is larger than that of Russia.",
      query: `SELECT name
FROM world
WHERE population > (SELECT population FROM world WHERE name = 'Russia')`,
      tables: ["world"],
      steps: [
        {
          title: "The inner query returns one value",
          body:
            "`(SELECT population FROM world WHERE name = 'Russia')` is a **scalar subquery** - it runs first, returns 144,500,000, and the outer WHERE compares every row against that single number.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE population > (SELECT population FROM world WHERE name = 'Russia')",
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
            { kind: "vars", label: "inner value", items: [{ name: "Russia population", value: "144500000" }] },
          ],
        },
        {
          title: "The result",
          body: "Four countries beat Russia. The subquery is invisible in the output - SELECT only returns names.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE population > (SELECT population FROM world WHERE name = 'Russia')",
          visual: [
            table(["name"], [["Brazil"], ["China"], ["India"], ["United States"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "4 countries" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Brazil"], ["China"], ["India"], ["United States"]] },
    },
    {
      id: "select-within-select-2",
      num: 2,
      title: "Richer per capita than the UK",
      prompt: "Show the countries in Europe with a per capita GDP greater than United Kingdom's.",
      query: `SELECT name
FROM world
WHERE continent = 'Europe'
  AND gdp/population > (SELECT gdp/population FROM world WHERE name = 'United Kingdom')`,
      tables: ["world"],
      steps: [
        {
          title: "A computed scalar subquery",
          body:
            "The inner query divides inside itself: UK's gdp/population is about 42,520. The outer query compares each European country's per-capita value against it.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, gdp/population FROM world WHERE continent = 'Europe' AND gdp/population > (SELECT gdp/population FROM world WHERE name = 'United Kingdom')",
          visual: [
            table(
              ["name", "gdp/population"],
              [
                ["Denmark", 61379.310345],
                ["Finland", 49637.681159],
                ["Germany", 48105.832832],
                ["Iceland", 70588.235294],
                ["Luxembourg", 116279.069767],
                ["Monaco", 179487.179487],
                ["Norway", 74920.989031],
                ["Sweden", 54940.711462],
              ],
              { label: "European rows above the UK", highlightColumns: [1] }
            ),
            { kind: "vars", label: "inner value", items: [{ name: "UK per-capita", value: "≈ 42519.57" }] },
          ],
        },
        {
          title: "The result",
          body: "The outer WHERE keeps two conditions: continent AND the per-capita comparison.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE continent = 'Europe' AND gdp/population > (SELECT gdp/population FROM world WHERE name = 'United Kingdom')",
          visual: [
            table(
              ["name"],
              [
                ["Denmark"],
                ["Finland"],
                ["Germany"],
                ["Iceland"],
                ["Luxembourg"],
                ["Monaco"],
                ["Norway"],
                ["Sweden"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "8 countries" },
          ],
        },
      ],
      result: {
        columns: ["name"],
        rows: [
          ["Denmark"],
          ["Finland"],
          ["Germany"],
          ["Iceland"],
          ["Luxembourg"],
          ["Monaco"],
          ["Norway"],
          ["Sweden"],
        ],
      },
    },
    {
      id: "select-within-select-3",
      num: 3,
      title: "Continents of Argentina and Australia",
      prompt: "List the name and continent of countries in the continents containing either Argentina or Australia. Order by name of the country.",
      query: `SELECT name, continent
FROM world
WHERE continent IN (SELECT continent FROM world WHERE name IN ('Argentina', 'Australia'))
ORDER BY name`,
      tables: ["world"],
      steps: [
        {
          title: "The inner query returns a set",
          body:
            "This subquery has two rows, so it cannot be compared with `=`. `IN (...)` tests membership: the outer rows keep the continents South America and Oceania.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, continent FROM world WHERE continent IN (SELECT continent FROM world WHERE name IN ('Argentina', 'Australia')) ORDER BY name",
          visual: [
            table(
              ["name", "continent"],
              [
                ["Argentina", "South America"],
                ["Australia", "Oceania"],
                ["Brazil", "South America"],
                ["Peru", "South America"],
              ],
              { label: "rows after WHERE (ordered)", highlightColumns: [1] }
            ),
            {
              kind: "buckets",
              label: "inner set",
              buckets: [{ label: "continents", items: [{ value: "South America" }, { value: "Oceania" }] }],
            },
          ],
        },
        {
          title: "ORDER BY name",
          body: "Without the ORDER BY the rows would come in table order; the final sort makes the list alphabetical.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT name, continent FROM world WHERE continent IN (SELECT continent FROM world WHERE name IN ('Argentina', 'Australia')) ORDER BY name",
          visual: [
            table(
              ["name", "continent"],
              [
                ["Argentina", "South America"],
                ["Australia", "Oceania"],
                ["Brazil", "South America"],
                ["Peru", "South America"],
              ],
              { label: "result", rowStates: { 0: "active", 1: "active", 2: "active", 3: "active" } }
            ),
            { kind: "answer", label: "answer", value: "4 rows" },
          ],
        },
      ],
      result: {
        columns: ["name", "continent"],
        rows: [
          ["Argentina", "South America"],
          ["Australia", "Oceania"],
          ["Brazil", "South America"],
          ["Peru", "South America"],
        ],
      },
    },
    {
      id: "select-within-select-4",
      num: 4,
      title: "More than Canada, less than Poland",
      prompt: "Which country has a population that is more than Canada but less than Poland? Show the name and the population.",
      query: `SELECT name, population
FROM world
WHERE population > (SELECT population FROM world WHERE name = 'Canada')
  AND population < (SELECT population FROM world WHERE name = 'Poland')`,
      tables: ["world"],
      steps: [
        {
          title: "Two scalar subqueries",
          body:
            "Each subquery returns one number: Canada is 37.06M, Poland 37.99M. The row must sit strictly between them.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE population > (SELECT population FROM world WHERE name = 'Canada') AND population < (SELECT population FROM world WHERE name = 'Poland')",
          visual: [
            table(["name", "population"], [["Morocco", 37800000]], { label: "rows after WHERE", highlightColumns: [1] }),
            {
              kind: "intervals",
              label: "window",
              rows: [{ label: "population between Canada and Poland", start: 37060000, end: 37990000, state: "active" }],
              markers: [37800000],
              caption: "Morocco sits inside the open interval",
            },
          ],
        },
        {
          title: "The result",
          body: "One country in the sample fits the window. Note the two comparisons use AND - both must hold.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, population FROM world WHERE population > (SELECT population FROM world WHERE name = 'Canada') AND population < (SELECT population FROM world WHERE name = 'Poland')",
          visual: [
            table(["name", "population"], [["Morocco", 37800000]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Morocco", sub: "37.8M" },
          ],
        },
      ],
      result: { columns: ["name", "population"], rows: [["Morocco", 37800000]] },
    },
    {
      id: "select-within-select-5",
      num: 5,
      title: "Europe as a share of Germany",
      prompt: "Show the name and the population of each country in Europe, as a percentage of the population of Germany.",
      query: `SELECT name,
       CONCAT(CAST(ROUND(population/(SELECT population FROM world WHERE name = 'Germany')*100, 0) AS int), '%') AS percentage
FROM world
WHERE continent = 'Europe'`,
      tables: ["world"],
      steps: [
        {
          title: "The denominator is a subquery",
          body:
            "Germany's population (83.15M) is fetched once by the subquery. For every European row, `population / 83.15M * 100` is computed, rounded to a whole number, cast to an integer and glued to a `%` sign.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, CONCAT(CAST(ROUND(population/83150000*100, 0) AS int), '%') AS percentage FROM world WHERE continent = 'Europe'",
          visual: [
            table(
              ["name", "percentage"],
              [
                ["Croatia", "5%"],
                ["Denmark", "7%"],
                ["Estonia", "2%"],
                ["Finland", "7%"],
                ["France", "81%"],
                ["Germany", "100%"],
                ["Hungary", "12%"],
                ["Iceland", "0%"],
                ["Italy", "73%"],
                ["Latvia", "2%"],
                ["Lithuania", "3%"],
                ["Luxembourg", "1%"],
                ["Monaco", "0%"],
                ["Norway", "6%"],
                ["Poland", "46%"],
                ["Romania", "23%"],
                ["Russia", "174%"],
                ["Sweden", "12%"],
                ["United Kingdom", "80%"],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            { kind: "vars", label: "inner value", items: [{ name: "Germany population", value: "83150000" }] },
          ],
        },
        {
          title: "Why CONCAT and CAST",
          body:
            "`ROUND(..., 0)` still returns a number (e.g. `7.0`); `CAST(... AS int)` makes it `7`, and `CONCAT(..., '%')` turns it into the string `7%`. A percentage column is text, not arithmetic.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, continent FROM world WHERE continent = 'Europe'",
          visual: [
            table(
              ["name", "continent"],
              [
                ["Croatia", "Europe"],
                ["Denmark", "Europe"],
                ["Estonia", "Europe"],
                ["Finland", "Europe"],
                ["France", "Europe"],
                ["Germany", "Europe"],
                ["Hungary", "Europe"],
                ["Iceland", "Europe"],
                ["Italy", "Europe"],
                ["Latvia", "Europe"],
                ["Lithuania", "Europe"],
                ["Luxembourg", "Europe"],
                ["Monaco", "Europe"],
                ["Norway", "Europe"],
                ["Poland", "Europe"],
                ["Romania", "Europe"],
                ["Russia", "Europe"],
                ["Sweden", "Europe"],
                ["United Kingdom", "Europe"],
              ],
              { label: "the 19 European sample rows", caption: "Russia is in Europe here - more than 100% of Germany's population" }
            ),
          ],
        },
      ],
      result: {
        columns: ["name", "percentage"],
        rows: [
          ["Croatia", "5%"],
          ["Denmark", "7%"],
          ["Estonia", "2%"],
          ["Finland", "7%"],
          ["France", "81%"],
          ["Germany", "100%"],
          ["Hungary", "12%"],
          ["Iceland", "0%"],
          ["Italy", "73%"],
          ["Latvia", "2%"],
          ["Lithuania", "3%"],
          ["Luxembourg", "1%"],
          ["Monaco", "0%"],
          ["Norway", "6%"],
          ["Poland", "46%"],
          ["Romania", "23%"],
          ["Russia", "174%"],
          ["Sweden", "12%"],
          ["United Kingdom", "80%"],
        ],
      },
    },
    {
      id: "select-within-select-6",
      num: 6,
      title: "Richer than all of Europe",
      prompt: "Which countries have a GDP greater than every country in Europe?",
      query: `SELECT name
FROM world
WHERE gdp > (SELECT MAX(gdp) FROM world WHERE continent = 'Europe')`,
      tables: ["world"],
      steps: [
        {
          title: "MAX collapses the subquery to one number",
          body:
            "`SELECT MAX(gdp) FROM world WHERE continent = 'Europe'` returns a single value - Germany's 4 trillion. Comparing to the maximum is the same as being greater than *every* European country.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, gdp FROM world WHERE gdp > (SELECT MAX(gdp) FROM world WHERE continent = 'Europe')",
          visual: [
            table(["name", "gdp"], [["China", 13610000000000], ["United States", 21430000000000]], {
              label: "rows after WHERE",
              highlightColumns: [1],
            }),
            { kind: "vars", label: "inner value", items: [{ name: "MAX(gdp) in Europe", value: "4000000000000" }] },
          ],
        },
        {
          title: "The result",
          body: "Only China and the United States clear Europe's maximum.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE gdp > (SELECT MAX(gdp) FROM world WHERE continent = 'Europe')",
          visual: [
            table(["name"], [["China"], ["United States"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "China, United States" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["China"], ["United States"]] },
    },
    {
      id: "select-within-select-7",
      num: 7,
      title: "The largest country per continent",
      prompt: "Find the largest country (by area) in each continent, show the continent, the name and the area.",
      query: `SELECT continent, name, area
FROM world
WHERE area IN (SELECT MAX(area) FROM world GROUP BY continent)`,
      tables: ["world"],
      steps: [
        {
          title: "A grouped subquery returns a set",
          body:
            "`GROUP BY continent` with `MAX(area)` yields one number per continent - six rows. `IN` then keeps every country whose area equals one of those maxima.",
          clause: "WHERE",
          line: 2,
          check: "SELECT continent, name, area FROM world WHERE area IN (SELECT MAX(area) FROM world GROUP BY continent)",
          visual: [
            table(
              ["continent", "name", "area"],
              [
                ["Oceania", "Australia", 7692024],
                ["South America", "Brazil", 8515767],
                ["North America", "Canada", 9984670],
                ["Asia", "China", 9596961],
                ["Africa", "Mozambique", 801590],
                ["Europe", "Russia", 17098246],
              ],
              { label: "rows after WHERE", highlightColumns: [2] }
            ),
            {
              kind: "buckets",
              label: "inner set: MAX(area) per continent",
              buckets: [
                { label: "Europe", items: [{ value: "17098246" }] },
                { label: "Asia", items: [{ value: "9596961" }] },
                { label: "N. America", items: [{ value: "9984670" }] },
                { label: "S. America", items: [{ value: "8515767" }] },
                { label: "Oceania", items: [{ value: "7692024" }] },
                { label: "Africa", items: [{ value: "801590" }] },
              ],
            },
          ],
        },
        {
          title: "The result",
          body:
            "Six rows, one per continent. The WHERE only compares areas - it does not tie a row to its own continent - so a country that happened to be the max of another continent would sneak in. With this data it works; the correlated version in query 10 is the watertight form.",
          clause: "SELECT",
          line: 0,
          check: "SELECT continent, name, area FROM world WHERE area IN (SELECT MAX(area) FROM world GROUP BY continent)",
          visual: [
            table(
              ["continent", "name", "area"],
              [
                ["Oceania", "Australia", 7692024],
                ["South America", "Brazil", 8515767],
                ["North America", "Canada", 9984670],
                ["Asia", "China", 9596961],
                ["Africa", "Mozambique", 801590],
                ["Europe", "Russia", 17098246],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "6 rows", sub: "one largest country per continent" },
          ],
        },
      ],
      result: {
        columns: ["continent", "name", "area"],
        rows: [
          ["Oceania", "Australia", 7692024],
          ["South America", "Brazil", 8515767],
          ["North America", "Canada", 9984670],
          ["Asia", "China", 9596961],
          ["Africa", "Mozambique", 801590],
          ["Europe", "Russia", 17098246],
        ],
      },
    },
    {
      id: "select-within-select-8",
      num: 8,
      title: "First alphabetically per continent",
      prompt: "List each continent and the name of the country that comes first alphabetically.",
      query: `SELECT continent, name
FROM world
WHERE name IN (SELECT MIN(name) FROM world GROUP BY continent)`,
      tables: ["world"],
      steps: [
        {
          title: "MIN(name) is a string minimum",
          body:
            "Strings sort alphabetically, so `MIN(name)` per continent gives the first name. The outer query keeps rows whose name is in that set.",
          clause: "WHERE",
          line: 2,
          check: "SELECT continent, name FROM world WHERE name IN (SELECT MIN(name) FROM world GROUP BY continent)",
          visual: [
            table(
              ["continent", "name"],
              [
                ["South America", "Argentina"],
                ["Oceania", "Australia"],
                ["Africa", "Cameroon"],
                ["North America", "Canada"],
                ["Asia", "China"],
                ["Europe", "Croatia"],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            {
              kind: "buckets",
              label: "inner set: MIN(name) per continent",
              buckets: [
                { label: "continents", items: [{ value: "Argentina" }, { value: "Australia" }, { value: "Cameroon" }, { value: "Canada" }, { value: "China" }, { value: "Croatia" }] },
              ],
            },
          ],
        },
        {
          title: "The result",
          body: "Six continents, six first names. Like query 7, the outer WHERE does not check that the continent matches - it relies on names being unique.",
          clause: "SELECT",
          line: 0,
          check: "SELECT continent, name FROM world WHERE name IN (SELECT MIN(name) FROM world GROUP BY continent)",
          visual: [
            table(
              ["continent", "name"],
              [
                ["South America", "Argentina"],
                ["Oceania", "Australia"],
                ["Africa", "Cameroon"],
                ["North America", "Canada"],
                ["Asia", "China"],
                ["Europe", "Croatia"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "6 rows" },
          ],
        },
      ],
      result: {
        columns: ["continent", "name"],
        rows: [
          ["South America", "Argentina"],
          ["Oceania", "Australia"],
          ["Africa", "Cameroon"],
          ["North America", "Canada"],
          ["Asia", "China"],
          ["Europe", "Croatia"],
        ],
      },
    },
    {
      id: "select-within-select-9",
      num: 9,
      title: "Continents where nobody exceeds 25 million",
      prompt: "Find the continents where all countries have a population <= 25,000,000, then find the names of the countries associated with these continents. Show name, continent and population.",
      query: `SELECT name, continent, population
FROM world AS x
WHERE 25000000 >= ALL (SELECT population
                       FROM world AS y
                       WHERE x.continent = y.continent
                         AND population IS NOT NULL)`,
      checkQuery: `SELECT name, continent, population
FROM world AS x
WHERE (SELECT MAX(population)
       FROM world AS y
       WHERE x.continent = y.continent
         AND population IS NOT NULL) <= 25000000`,
      tables: ["world"],
      steps: [
        {
          title: "A correlated subquery",
          body:
            "The inner query references `x.continent` from the current outer row - it re-runs for every row. `ALL` requires 25M to be >= every population in that continent.",
          clause: "WHERE",
          line: 2,
          check: `SELECT continent, MAX(population) AS max_pop FROM world GROUP BY continent`,
          visual: [
            table(
              ["continent", "max_pop"],
              [
                ["Africa", 37800000],
                ["Asia", 1386000000],
                ["Europe", 144500000],
                ["North America", 327200000],
                ["Oceania", 24900000],
                ["South America", 209500000],
              ],
              { label: "per continent", highlightColumns: [1] }
            ),
            {
              kind: "vars",
              label: "test",
              items: [
                { name: "Oceania", value: "24.9M ≤ 25M ✓", state: "found" },
                { name: "Africa", value: "37.8M ≤ 25M ✗", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body:
            "Only Oceania passes, so only its countries are listed. (SQLite has no ALL operator; the checker uses the equivalent MAX comparison.)",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, continent, population FROM world AS x WHERE (SELECT MAX(population) FROM world AS y WHERE x.continent = y.continent AND population IS NOT NULL) <= 25000000",
          visual: [
            table(["name", "continent", "population"], [["Australia", "Oceania", 24900000]], { label: "result" }),
            { kind: "answer", label: "answer", value: "1 country", sub: "Australia - the only country in the surviving continent" },
          ],
        },
      ],
      result: { columns: ["name", "continent", "population"], rows: [["Australia", "Oceania", 24900000]] },
    },
    {
      id: "select-within-select-10",
      num: 10,
      title: "More than three times any neighbour",
      prompt: "Give the countries and continents with a population more than three times that of any of their neighbours (in the same continent).",
      query: `SELECT name, continent
FROM world AS x
WHERE population > ALL (SELECT population*3
                        FROM world AS y
                        WHERE y.continent = x.continent
                          AND y.name <> x.name)`,
      checkQuery: `SELECT name, continent
FROM world AS x
WHERE population > 3 * COALESCE((SELECT MAX(population)
                                FROM world AS y
                                WHERE y.continent = x.continent
                                  AND y.name <> x.name), 0)`,
      tables: ["world"],
      steps: [
        {
          title: "ALL against every neighbour",
          body:
            "For each row, the subquery lists every other country in the same continent multiplied by 3. `>` ALL means the row beats the largest of those, i.e. more than 3× any neighbour.",
          clause: "WHERE",
          line: 2,
          check: `SELECT name, continent, population FROM world AS x WHERE population > 3 * COALESCE((SELECT MAX(population) FROM world AS y WHERE y.continent = x.continent AND y.name <> x.name), 0)`,
          visual: [
            table(["name", "continent", "population"], [["Australia", "Oceania", 24900000], ["Brazil", "South America", 209500000]], {
              label: "rows after WHERE",
              highlightColumns: [2],
            }),
            {
              kind: "vars",
              label: "why",
              items: [
                { name: "Brazil", value: "209.5M > 3 × max(Argentina, Peru) = 132.8M", state: "found" },
                { name: "Australia", value: "only country in Oceania → no neighbours to beat", state: "found" },
                { name: "Russia", value: "144.5M < 3 × Germany", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body:
            "`> ALL` over an empty set is true, which is why Australia - alone in its continent - qualifies. The MAX-based checker uses COALESCE to keep that edge case.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, continent FROM world AS x WHERE population > 3 * COALESCE((SELECT MAX(population) FROM world AS y WHERE y.continent = x.continent AND y.name <> x.name), 0)",
          visual: [
            table(["name", "continent"], [["Australia", "Oceania"], ["Brazil", "South America"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 countries" },
          ],
        },
      ],
      result: { columns: ["name", "continent"], rows: [["Australia", "Oceania"], ["Brazil", "South America"]] },
    },
  ],
};
