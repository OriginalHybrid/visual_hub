import type { SqlSection } from "../../lib/sql-types.ts";
import { world } from "./data.ts";
import { pipeline, project, table } from "./helpers.ts";

const cols3 = ["FROM", "WHERE", "SELECT"] as const;

const namePop = project(world, "name", "population");
const nameArea = project(world, "name", "area");

export const selectBasics: SqlSection = {
  slug: "select-basics",
  title: "SELECT basics",
  blurb: "The smallest complete query: pick a table, filter rows, return columns.",
  source: "https://sqlzoo.net/wiki/SELECT_basics",
  lessons: [
    {
      id: "select-basics-1",
      num: 1,
      title: "Population of Germany",
      prompt: "Show the population of Germany.",
      query: `SELECT population
FROM world
WHERE name = 'Germany'`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: start with the whole table",
          body:
            "`FROM` picks the table and hands every row to the next clause. `world` has one row per country - here we show just the `name` and `population` columns.",
          clause: "FROM",
          line: 1,
          check: "SELECT name, population FROM world",
          visual: [
            table(namePop.columns, namePop.rows, {
              label: "world",
              highlightColumns: [0],
              caption: `${namePop.rows.length} sample countries`,
            }),
            pipeline([...cols3], "FROM", { FROM: "read world", WHERE: "keep Germany", SELECT: "return population" }),
          ],
        },
        {
          title: "WHERE keeps only the Germany row",
          body:
            "`WHERE name = 'Germany'` tests every row and keeps the ones where the condition is true. Exactly one country matches - the rest are discarded before anything is selected.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE name = 'Germany'",
          visual: [
            table(["name", "population"], [["Germany", 83150000]], {
              label: "rows after WHERE",
              rowStates: { 0: "active" },
              highlightColumns: [0],
            }),
            pipeline([...cols3], "WHERE", { FROM: "read world", WHERE: "keep Germany", SELECT: "return population" }),
          ],
        },
        {
          title: "SELECT returns just the population",
          body:
            "`SELECT population` projects the surviving row down to a single column. Because the filter already ran, only one value is projected.",
          clause: "SELECT",
          line: 0,
          check: "SELECT population FROM world WHERE name = 'Germany'",
          visual: [
            table(["population"], [[83150000]], { label: "result", highlightColumns: [0] }),
            { kind: "answer", label: "answer", value: "83150000", sub: "population of Germany" },
          ],
        },
      ],
      result: { columns: ["population"], rows: [[83150000]] },
    },
    {
      id: "select-basics-2",
      num: 2,
      title: "Three Scandinavian countries",
      prompt: "Show the name and population for Sweden, Norway and Denmark.",
      query: `SELECT name, population
FROM world
WHERE name IN ('Sweden', 'Norway', 'Denmark')`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: the candidate rows",
          body: "Every country is a candidate - we only care about the `name` and `population` columns.",
          clause: "FROM",
          line: 1,
          check: "SELECT name, population FROM world",
          visual: [
            table(namePop.columns, namePop.rows, { label: "world", highlightColumns: [0] }),
            pipeline([...cols3], "FROM", { FROM: "read world", WHERE: "keep three names", SELECT: "name, population" }),
          ],
        },
        {
          title: "WHERE IN keeps three countries",
          body:
            "`IN (...)` is shorthand for a chain of ORs: `name = 'Sweden' OR name = 'Norway' OR name = 'Denmark'`. Three rows pass; note that the result keeps the table's order, not the order you wrote the names in.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population FROM world WHERE name IN ('Sweden', 'Norway', 'Denmark')",
          visual: [
            table(
              ["name", "population"],
              [
                ["Denmark", 5800000],
                ["Norway", 5379000],
                ["Sweden", 10120000],
              ],
              { label: "rows after WHERE", highlightColumns: [0] }
            ),
            pipeline([...cols3], "WHERE", { FROM: "read world", WHERE: "keep three names", SELECT: "name, population" }),
          ],
        },
        {
          title: "SELECT decides what survives",
          body:
            "The filter kept full rows; `SELECT name, population` then drops the other columns (`continent`, `area`, `gdp`, `capital`). Below are the surviving full rows with the kept columns highlighted.",
          clause: "SELECT",
          line: 0,
          check: "SELECT * FROM world WHERE name IN ('Sweden', 'Norway', 'Denmark')",
          visual: [
            table(
              world.columns,
              world.rows.filter((r) => ["Sweden", "Norway", "Denmark"].includes(String(r[0]))),
              { label: "full rows after WHERE", highlightColumns: [0, 3] }
            ),
            { kind: "answer", label: "answer", value: "3 rows × 2 columns", sub: "Denmark, Norway, Sweden" },
          ],
        },
      ],
      result: {
        columns: ["name", "population"],
        rows: [
          ["Denmark", 5800000],
          ["Norway", 5379000],
          ["Sweden", 10120000],
        ],
      },
    },
    {
      id: "select-basics-3",
      num: 3,
      title: "Area between two sizes",
      prompt: "Show the country and area for countries with an area between 200,000 and 250,000.",
      query: `SELECT name, area
FROM world
WHERE area BETWEEN 200000 AND 250000`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: name and area",
          body: "We only need two columns, so start by reading the whole table and keeping `name` and `area` in mind.",
          clause: "FROM",
          line: 1,
          check: "SELECT name, area FROM world",
          visual: [
            table(nameArea.columns, nameArea.rows, { label: "world", highlightColumns: [1] }),
            pipeline([...cols3], "FROM", { FROM: "read world", WHERE: "200000 ≤ area ≤ 250000", SELECT: "name, area" }),
          ],
        },
        {
          title: "BETWEEN is inclusive on both ends",
          body:
            "`area BETWEEN 200000 AND 250000` means `area >= 200000 AND area <= 250000` - both bounds count. Three sample countries fall inside the window.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, area FROM world WHERE area BETWEEN 200000 AND 250000",
          visual: [
            table(
              ["name", "area"],
              [
                ["Laos", 236800],
                ["Romania", 238397],
                ["United Kingdom", 242495],
              ],
              { label: "rows after WHERE", highlightColumns: [1] }
            ),
            pipeline([...cols3], "WHERE", { FROM: "read world", WHERE: "200000 ≤ area ≤ 250000", SELECT: "name, area" }),
          ],
        },
        {
          title: "The result",
          body:
            "Nothing left to drop - `SELECT` already asked for exactly the two columns the filter kept. Swap `BETWEEN` for `> / <` and the countries exactly at a boundary would fall out.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, area FROM world WHERE area BETWEEN 200000 AND 250000",
          visual: [
            table(
              ["name", "area"],
              [
                ["Laos", 236800],
                ["Romania", 238397],
                ["United Kingdom", 242495],
              ],
              { label: "result", highlightColumns: [1], caption: "same rows: SELECT cannot add or remove rows here" }
            ),
            { kind: "answer", label: "answer", value: "3 countries", sub: "Laos, Romania, United Kingdom" },
          ],
        },
      ],
      result: {
        columns: ["name", "area"],
        rows: [
          ["Laos", 236800],
          ["Romania", 238397],
          ["United Kingdom", 242495],
        ],
      },
    },
  ],
};
