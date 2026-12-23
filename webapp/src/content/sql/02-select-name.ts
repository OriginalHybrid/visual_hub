import type { SqlSection } from "../../lib/sql-types.ts";
import { world } from "./data.ts";
import { pipeline, project, table } from "./helpers.ts";

const nameOnly = project(world, "name");
const nameCol = table(nameOnly.columns, nameOnly.rows, { label: "world", highlightColumns: [0] });

const steps3 = ["FROM", "WHERE", "SELECT"] as const;

export const selectName: SqlSection = {
  slug: "select-name",
  title: "SELECT name",
  blurb: "Pattern matching with LIKE: wildcards, fixed-length names and string functions.",
  source: "https://sqlzoo.net/wiki/SELECT_names",
  lessons: [
    {
      id: "select-name-1",
      num: 1,
      title: "Countries starting with Y",
      prompt: "Find the country that starts with Y.",
      query: `SELECT name
FROM world
WHERE name LIKE 'Y%'`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: every name",
          body: "`LIKE` compares the whole string against a pattern. Start from the full name column and see which rows match.",
          clause: "FROM",
          line: 1,
          check: "SELECT name FROM world",
          visual: [nameCol, pipeline([...steps3], "FROM", { FROM: "read names", WHERE: "start with Y", SELECT: "return name" })],
        },
        {
          title: "`Y%` anchors the first character",
          body:
            "The `%` wildcard matches any number of characters (including none), so `'Y%'` means *first character Y, then anything*. Only Yemen passes.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE 'Y%'",
          visual: [
            table(["name"], [["Yemen"]], { label: "rows after WHERE", rowStates: { 0: "active" } }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "start with Y", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "One row, one column. `SELECT name` adds nothing here - it only confirms which column is returned.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE 'Y%'",
          visual: [
            table(["name"], [["Yemen"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Yemen", sub: "the only name starting with Y" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Yemen"]] },
    },
    {
      id: "select-name-2",
      num: 2,
      title: "Countries ending with y",
      prompt: "Find the countries that end with y.",
      query: `SELECT name
FROM world
WHERE name LIKE '%y'`,
      tables: ["world"],
      steps: [
        {
          title: "`%y` anchors the last character",
          body: "A `%` in front means *anything before*, so any name whose final character is `y` matches.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%y'",
          visual: [
            table(["name"], [["Germany"], ["Hungary"], ["Italy"], ["Norway"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "end with y", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Case matters only for the pattern text: `'%y'` is lowercase, so `Norway` matches but a name ending in `Y` would not - SQL string comparison is case-sensitive on data, while `LIKE` itself is case-insensitive for ASCII letters.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%y'",
          visual: [
            table(["name"], [["Germany"], ["Hungary"], ["Italy"], ["Norway"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "4 countries", sub: "Germany, Hungary, Italy, Norway" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Germany"], ["Hungary"], ["Italy"], ["Norway"]] },
    },
    {
      id: "select-name-3",
      num: 3,
      title: "Countries containing x",
      prompt: "Find the countries that contain the letter x.",
      query: `SELECT name
FROM world
WHERE name LIKE '%x%'`,
      tables: ["world"],
      steps: [
        {
          title: "`%x%` means anywhere inside",
          body: "Wildcards on both sides: any name with an `x` somewhere matches.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%x%'",
          visual: [
            table(["name"], [["Luxembourg"], ["Mexico"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "contains x", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body:
            "Two matches - `Mexico` hides its x in the middle. Without the surrounding `%`, `'x'` would only match a name that is literally the single letter x.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%x%'",
          visual: [
            table(["name"], [["Luxembourg"], ["Mexico"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 countries", sub: "Luxembourg, Mexico" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Luxembourg"], ["Mexico"]] },
    },
    {
      id: "select-name-4",
      num: 4,
      title: "Countries ending with land",
      prompt: "Find the countries that end with land.",
      query: `SELECT name
FROM world
WHERE name LIKE '%land'`,
      tables: ["world"],
      steps: [
        {
          title: "A fixed suffix",
          body: "`'%land'` = anything followed by the literal text `land`.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%land'",
          visual: [
            table(["name"], [["Finland"], ["Iceland"], ["Poland"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "end with 'land'", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Three matches. Note `Laos` does not match - it only starts like `land`.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%land'",
          visual: [
            table(["name"], [["Finland"], ["Iceland"], ["Poland"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "3 countries", sub: "Finland, Iceland, Poland" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Finland"], ["Iceland"], ["Poland"]] },
    },
    {
      id: "select-name-5",
      num: 5,
      title: "Starts with C, ends with ia",
      prompt: "Find the countries that start with C and end with ia.",
      query: `SELECT name
FROM world
WHERE name LIKE 'C%' AND name LIKE '%ia'`,
      tables: ["world"],
      steps: [
        {
          title: "Two patterns, one row",
          body:
            "Each `LIKE` is its own condition. `AND` requires both: first character `C` **and** last two characters `ia`. Croatia satisfies both.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE 'C%' AND name LIKE '%ia'",
          visual: [
            table(["name"], [["Croatia"]], { label: "rows after WHERE" }),
            {
              kind: "vars",
              label: "conditions",
              items: [
                { name: "name LIKE 'C%'", value: "Croatia ✓", state: "found" },
                { name: "name LIKE '%ia'", value: "Croatia ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body: "Canada starts with C too, but ends with `a` - one condition fails and the row is out.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE 'C%' AND name LIKE '%ia'",
          visual: [
            table(["name"], [["Croatia"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Croatia", sub: "C… AND …ia" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Croatia"]] },
    },
    {
      id: "select-name-6",
      num: 6,
      title: "Countries with oo",
      prompt: "Find the country that has oo in the name.",
      query: `SELECT name
FROM world
WHERE name LIKE '%oo%'`,
      tables: ["world"],
      steps: [
        {
          title: "Two adjacent o's",
          body: "`'%oo%'` needs the literal `oo` - two o's in a row, not just two o's somewhere.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%oo%'",
          visual: [
            table(["name"], [["Cameroon"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "contains 'oo'", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Morocco has three o's but never two in a row, so it is correctly excluded.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%oo%'",
          visual: [
            table(["name"], [["Cameroon"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Cameroon", sub: "contains oo" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Cameroon"]] },
    },
    {
      id: "select-name-7",
      num: 7,
      title: "Three or more a's",
      prompt: "Find the countries that have three or more a in the name.",
      query: `SELECT name
FROM world
WHERE name LIKE '%a%a%a%'`,
      tables: ["world"],
      steps: [
        {
          title: "Count with wildcards",
          body:
            "Each `a` in the pattern must match a distinct `a`, with anything (`%`) allowed in between: `%a%a%a%` = at least three a's.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%a%a%a%'",
          visual: [
            table(["name"], [["Australia"], ["Canada"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "≥ 3 a's", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Australia has exactly three a's, Canada three as well. A country with two a's, like Latvia, fails the third `a`.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%a%a%a%'",
          visual: [
            table(["name"], [["Australia"], ["Canada"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 countries", sub: "Australia, Canada" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Australia"], ["Canada"]] },
    },
    {
      id: "select-name-8",
      num: 8,
      title: "t as the second character",
      prompt: "Find the countries that have t as the second character.",
      query: `SELECT name
FROM world
WHERE name LIKE '_t%'`,
      tables: ["world"],
      steps: [
        {
          title: "`_` matches exactly one character",
          body:
            "Unlike `%`, the underscore `_` matches **exactly one** character. `'_t%'` = one character, then `t`, then anything.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '_t%'",
          visual: [
            table(["name"], [["Italy"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "second char t", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Only Italy has `t` in position 2. Estonia starts with `E` then `s`, so it misses.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '_t%'",
          visual: [
            table(["name"], [["Italy"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Italy", sub: "I-t-…" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Italy"]] },
    },
    {
      id: "select-name-9",
      num: 9,
      title: "Two o's separated by two characters",
      prompt: "Find the countries that have two o characters separated by two others.",
      query: `SELECT name
FROM world
WHERE name LIKE '%o__o%'`,
      tables: ["world"],
      steps: [
        {
          title: "Mix the wildcards",
          body: "`o__o` = `o`, exactly two characters, `o`. The outer `%` allow anything before and after.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '%o__o%'",
          visual: [
            table(["name"], [["Morocco"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "o??o", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body:
            "Morocco contains `occo` - o, c, c, o. Monaco has `o` and `o` separated by three characters (`nac`), so it does not match.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '%o__o%'",
          visual: [
            table(["name"], [["Morocco"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Morocco", sub: "o-c-c-o" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Morocco"]] },
    },
    {
      id: "select-name-10",
      num: 10,
      title: "Exactly four characters",
      prompt: "Find the countries that have exactly four characters.",
      query: `SELECT name
FROM world
WHERE name LIKE '____'`,
      tables: ["world"],
      steps: [
        {
          title: "Four underscores, nothing else",
          body:
            "No `%` at all - the whole name must be exactly four characters, each matched by one `_`.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM world WHERE name LIKE '____'",
          visual: [
            table(["name"], [["Laos"], ["Peru"]], { label: "rows after WHERE" }),
            pipeline([...steps3], "WHERE", { FROM: "read names", WHERE: "length 4", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Two four-letter names. `LEN(name) = 4` would express the same condition.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name LIKE '____'",
          visual: [
            table(["name"], [["Laos"], ["Peru"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Laos, Peru", sub: "exactly 4 characters" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Laos"], ["Peru"]] },
    },
    {
      id: "select-name-11",
      num: 11,
      title: "Where the capital is the country",
      prompt: "Find the country where the name is the capital city.",
      query: `SELECT name
FROM world
WHERE name = capital`,
      tables: ["world"],
      steps: [
        {
          title: "Compare two columns",
          body: "No pattern needed - `=` compares the `name` column with the `capital` column row by row.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, capital FROM world WHERE name = capital",
          visual: [
            table(["name", "capital"], [["Luxembourg", "Luxembourg"], ["Singapore", "Singapore"]], {
              label: "rows after WHERE",
              rowStates: { 0: "active", 1: "active" },
            }),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "name = capital", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "City-states are the natural matches: the country and its capital share a name.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE name = capital",
          visual: [
            table(["name"], [["Luxembourg"], ["Singapore"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 countries", sub: "Luxembourg, Singapore" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Luxembourg"], ["Singapore"]] },
    },
    {
      id: "select-name-12",
      num: 12,
      title: "Capital is the name plus City",
      prompt: "Find the country where the capital is the country plus City.",
      query: `SELECT name
FROM world
WHERE capital = CONCAT(name, ' City')`,
      tables: ["world"],
      steps: [
        {
          title: "Build the expected capital",
          body:
            "`CONCAT(name, ' City')` glues the country name and the literal ` City` together, then `=` compares it with the real capital.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, capital, CONCAT(name, ' City') AS expected FROM world WHERE capital = CONCAT(name, ' City')",
          visual: [
            table(["name", "capital", "expected"], [["Mexico", "Mexico City", "Mexico City"]], {
              label: "rows after WHERE",
              rowStates: { 0: "active" },
            }),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "capital = name || ' City'", SELECT: "return name" }),
          ],
        },
        {
          title: "The result",
          body: "Only Mexico. Note `Monaco-Ville` starts with `Monaco` but is not `Monaco City`.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM world WHERE capital = CONCAT(name, ' City')",
          visual: [
            table(["name"], [["Mexico"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Mexico", sub: "capital: Mexico City" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Mexico"]] },
    },
    {
      id: "select-name-13",
      num: 13,
      title: "Capital contains the country name",
      prompt: "Find the capital and the name where the capital includes the name of the country.",
      query: `SELECT capital, name
FROM world
WHERE capital LIKE CONCAT('%', name, '%')`,
      tables: ["world"],
      steps: [
        {
          title: "A pattern built from a column",
          body:
            "`CONCAT('%', name, '%')` wraps each row's own name in wildcards - the pattern is different for every row. Mexico City contains Mexico, Monaco-Ville contains Monaco, and Singapore contains Singapore.",
          clause: "WHERE",
          line: 2,
          check: "SELECT capital, name FROM world WHERE capital LIKE CONCAT('%', name, '%')",
          visual: [
            table(
              ["capital", "name"],
              [
                ["Luxembourg", "Luxembourg"],
                ["Mexico City", "Mexico"],
                ["Monaco-Ville", "Monaco"],
                ["Singapore", "Singapore"],
              ],
              { label: "rows after WHERE" }
            ),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "capital LIKE %name%", SELECT: "capital, name" }),
          ],
        },
        {
          title: "The result",
          body: "The SELECT list is ordered `capital, name` - column order in the output follows the SELECT list, not the table.",
          clause: "SELECT",
          line: 0,
          check: "SELECT capital, name FROM world WHERE capital LIKE CONCAT('%', name, '%')",
          visual: [
            table(
              ["capital", "name"],
              [
                ["Luxembourg", "Luxembourg"],
                ["Mexico City", "Mexico"],
                ["Monaco-Ville", "Monaco"],
                ["Singapore", "Singapore"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 rows", sub: "capital contains name" },
          ],
        },
      ],
      result: {
        columns: ["capital", "name"],
        rows: [
          ["Luxembourg", "Luxembourg"],
          ["Mexico City", "Mexico"],
          ["Monaco-Ville", "Monaco"],
          ["Singapore", "Singapore"],
        ],
      },
    },
    {
      id: "select-name-14",
      num: 14,
      title: "Capital is an extension of the name",
      prompt: "Find the capital and the name where the capital is an extension of the name of the country.",
      query: `SELECT capital, name
FROM world
WHERE capital LIKE CONCAT(name, '_%')`,
      tables: ["world"],
      steps: [
        {
          title: "Name, then at least one more character",
          body:
            "`CONCAT(name, '_%')` requires the capital to start with the name **and** have at least one extra character. Singapore is excluded because its capital is exactly the name.",
          clause: "WHERE",
          line: 2,
          check: "SELECT capital, name FROM world WHERE capital LIKE CONCAT(name, '_%')",
          visual: [
            table(["capital", "name"], [["Mexico City", "Mexico"], ["Monaco-Ville", "Monaco"]], {
              label: "rows after WHERE",
            }),
            pipeline([...steps3], "WHERE", { FROM: "read world", WHERE: "capital = name + something", SELECT: "capital, name" }),
          ],
        },
        {
          title: "The result",
          body: "`_` matches exactly one character, `%` any number - together: at least one extra character.",
          clause: "SELECT",
          line: 0,
          check: "SELECT capital, name FROM world WHERE capital LIKE CONCAT(name, '_%')",
          visual: [
            table(["capital", "name"], [["Mexico City", "Mexico"], ["Monaco-Ville", "Monaco"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 rows", sub: "Mexico City, Monaco-Ville" },
          ],
        },
      ],
      result: {
        columns: ["capital", "name"],
        rows: [
          ["Mexico City", "Mexico"],
          ["Monaco-Ville", "Monaco"],
        ],
      },
    },
    {
      id: "select-name-15",
      num: 15,
      title: "Show the extension",
      prompt: "Show the name and the extension where the capital is an extension of name of the country.",
      query: `SELECT name, REPLACE(capital, name, '')
FROM world
WHERE capital LIKE CONCAT(name, '_%')`,
      tables: ["world"],
      steps: [
        {
          title: "Same filter, new column",
          body:
            "`REPLACE(capital, name, '')` removes the country name from the capital and leaves the extension: `Mexico City` → ` City`, `Monaco-Ville` → `-Ville`.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, REPLACE(capital, name, '') AS extension FROM world WHERE capital LIKE CONCAT(name, '_%')",
          visual: [
            table(["name", "extension"], [["Mexico", " City"], ["Monaco", "-Ville"]], { label: "result" }),
            {
              kind: "calc",
              label: "REPLACE in action",
              left: "Monaco-Ville",
              op: "− Monaco",
              right: "",
              result: "-Ville",
            },
          ],
        },
        {
          title: "Why WHERE runs first",
          body:
            "REPLACE is only applied to rows that survive the WHERE clause. The filter is about `capital`, but the SELECT list can compute anything from the surviving row.",
          clause: "WHERE",
          line: 2,
          visual: [
            { kind: "answer", label: "answer", value: "Mexico → \" City\"", sub: "Monaco → \"-Ville\"" },
          ],
        },
      ],
      result: {
        columns: ["name", "REPLACE(capital, name, '')"],
        rows: [
          ["Mexico", " City"],
          ["Monaco", "-Ville"],
        ],
      },
    },
  ],
};
