import type { SqlSection } from "../../lib/sql-types.ts";
import { pipeline, table } from "./helpers.ts";

const q = ["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"] as const;

export const moreJoin: SqlSection = {
  slug: "more-join",
  title: "More JOIN",
  blurb: "Three-table joins over movies, actors and the casting table that links them.",
  source: "https://sqlzoo.net/wiki/More_JOIN_operations",
  lessons: [
    {
      id: "more-join-1",
      num: 1,
      title: "Films from 1962",
      prompt: "List the films where the yr is 1962. Show id and title.",
      query: `SELECT id, title
FROM movie
WHERE yr = 1962`,
      tables: ["movie"],
      steps: [
        {
          title: "Filter the movie table",
          body: "One condition on one column. `yr` is a number, so no quotes are needed (the upstream solution uses `'1962'` - the database coerces it).",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, title, yr FROM movie WHERE yr = 1962",
          visual: [
            table(
              ["id", "title", "yr"],
              [
                [19, "To Kill a Mockingbird", 1962],
                [20, "Lawrence of Arabia", 1962],
                [21, "The Man Who Shot Liberty Valance", 1962],
                [22, "Dr. No", 1962],
              ],
              { label: "rows after WHERE", highlightColumns: [2] }
            ),
            pipeline([...q], "WHERE", { FROM: "read movie", WHERE: "yr = 1962" }),
          ],
        },
        {
          title: "The result",
          body: "Four films in the sample data - including the first James Bond film.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id, title FROM movie WHERE yr = 1962",
          visual: [
            table(
              ["id", "title"],
              [
                [19, "To Kill a Mockingbird"],
                [20, "Lawrence of Arabia"],
                [21, "The Man Who Shot Liberty Valance"],
                [22, "Dr. No"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 films" },
          ],
        },
      ],
      result: {
        columns: ["id", "title"],
        rows: [
          [19, "To Kill a Mockingbird"],
          [20, "Lawrence of Arabia"],
          [21, "The Man Who Shot Liberty Valance"],
          [22, "Dr. No"],
        ],
      },
    },
    {
      id: "more-join-2",
      num: 2,
      title: "When was Citizen Kane released?",
      prompt: "When was Citizen Kane released?",
      query: `SELECT yr
FROM movie
WHERE title = 'Citizen Kane'`,
      tables: ["movie"],
      steps: [
        {
          title: "Lookup by title",
          body: "Titles are unique in the sample data, so this returns exactly one row.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, title, yr FROM movie WHERE title = 'Citizen Kane'",
          visual: [
            table(["id", "title", "yr"], [[2, "Citizen Kane", 1941]], { label: "matching row" }),
            pipeline([...q], "WHERE", { FROM: "read movie", WHERE: "title = Citizen Kane" }),
          ],
        },
        {
          title: "The result",
          body: "SELECT projects just the year: 1941.",
          clause: "SELECT",
          line: 0,
          check: "SELECT yr FROM movie WHERE title = 'Citizen Kane'",
          visual: [table(["yr"], [[1941]], { label: "result" }), { kind: "answer", label: "answer", value: "1941" }],
        },
      ],
      result: { columns: ["yr"], rows: [[1941]] },
    },
    {
      id: "more-join-3",
      num: 3,
      title: "All the Star Trek movies",
      prompt: "List all of the Star Trek movies, include id, title and yr. Order results by year.",
      query: `SELECT id, title, yr
FROM movie
WHERE title LIKE '%Star Trek%'
ORDER BY yr`,
      tables: ["movie"],
      steps: [
        {
          title: "Pattern on the title",
          body: "`%Star Trek%` matches any title containing Star Trek - there are three in the sample data.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, title, yr FROM movie WHERE title LIKE '%Star Trek%'",
          visual: [
            table(
              ["id", "title", "yr"],
              [
                [4, "Star Trek: The Motion Picture", 1979],
                [5, "Star Trek II: The Wrath of Khan", 1982],
                [6, "Star Trek IV: The Voyage Home", 1986],
              ],
              { label: "rows after WHERE" }
            ),
            pipeline([...q], "WHERE", { FROM: "read movie", WHERE: "title contains Star Trek", "ORDER BY": undefined }),
          ],
        },
        {
          title: "ORDER BY yr",
          body: "The table happens to be chronological already, but ORDER BY makes it guaranteed rather than accidental.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT id, title, yr FROM movie WHERE title LIKE '%Star Trek%' ORDER BY yr",
          visual: [
            table(
              ["id", "title", "yr"],
              [
                [4, "Star Trek: The Motion Picture", 1979],
                [5, "Star Trek II: The Wrath of Khan", 1982],
                [6, "Star Trek IV: The Voyage Home", 1986],
              ],
              { label: "result", rowStates: { 0: "active", 1: "active", 2: "active" } }
            ),
            { kind: "answer", label: "answer", value: "3 films" },
          ],
        },
      ],
      result: {
        columns: ["id", "title", "yr"],
        rows: [
          [4, "Star Trek: The Motion Picture", 1979],
          [5, "Star Trek II: The Wrath of Khan", 1982],
          [6, "Star Trek IV: The Voyage Home", 1986],
        ],
      },
    },
    {
      id: "more-join-4",
      num: 4,
      title: "Glenn Close's id",
      prompt: "What is the id for actor Glenn Close?",
      query: `SELECT id
FROM actor
WHERE name = 'Glenn Close'`,
      tables: ["actor"],
      steps: [
        {
          title: "The actor table",
          body: "Each actor has a numeric id - this is the key that casting references.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, name FROM actor WHERE name = 'Glenn Close'",
          visual: [
            table(["id", "name"], [[25, "Glenn Close"]], { label: "matching row" }),
            pipeline([...q], "WHERE", { FROM: "read actor", WHERE: "name = Glenn Close" }),
          ],
        },
        {
          title: "The result",
          body: "id 25 - useful, because casting stores actor ids, never names.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id FROM actor WHERE name = 'Glenn Close'",
          visual: [table(["id"], [[25]], { label: "result" }), { kind: "answer", label: "answer", value: "25" }],
        },
      ],
      result: { columns: ["id"], rows: [[25]] },
    },
    {
      id: "more-join-5",
      num: 5,
      title: "Casablanca's id",
      prompt: "What is the id of the film Casablanca?",
      query: `SELECT id
FROM movie
WHERE title = 'Casablanca'`,
      tables: ["movie"],
      steps: [
        {
          title: "Same lookup, other table",
          body: "This id becomes the filter for the cast list in the next query.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, title FROM movie WHERE title = 'Casablanca'",
          visual: [
            table(["id", "title"], [[1, "Casablanca"]], { label: "matching row" }),
            pipeline([...q], "WHERE", { FROM: "read movie", WHERE: "title = Casablanca" }),
          ],
        },
        {
          title: "The result",
          body: "id 1.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id FROM movie WHERE title = 'Casablanca'",
          visual: [table(["id"], [[1]], { label: "result" }), { kind: "answer", label: "answer", value: "1" }],
        },
      ],
      result: { columns: ["id"], rows: [[1]] },
    },
    {
      id: "more-join-6",
      num: 6,
      title: "The cast of Casablanca",
      prompt: "Obtain the cast list for Casablanca.",
      query: `SELECT name
FROM actor
JOIN casting ON actor.id = casting.actorid
WHERE movieid = (SELECT id FROM movie WHERE title = 'Casablanca')`,
      tables: ["actor", "casting", "movie"],
      steps: [
        {
          title: "Casting is the bridge",
          body:
            "actor and movie never reference each other directly - casting holds (movieid, actorid, ord). Joining actor to casting gives names; the subquery supplies the movie id.",
          clause: "JOIN",
          line: 2,
          check: "SELECT actor.id, actor.name, casting.movieid, casting.ord FROM actor JOIN casting ON actor.id = casting.actorid WHERE movieid = (SELECT id FROM movie WHERE title = 'Casablanca')",
          visual: [
            {
              kind: "graph",
              label: "the bridge",
              nodes: [
                { id: "movie", label: "movie" },
                { id: "casting", label: "casting", state: "active" },
                { id: "actor", label: "actor" },
              ],
              edges: [
                { from: "movie", to: "casting", label: "id = movieid", directed: true },
                { from: "casting", to: "actor", label: "actorid = id", directed: true },
              ],
            },
            table(["id", "name", "movieid", "ord"], [[1, "Humphrey Bogart", 1, 1], [2, "Ingrid Bergman", 1, 2]], {
              label: "joined rows",
            }),
          ],
        },
        {
          title: "The result",
          body: "Two cast members, ord 1 and 2.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM actor JOIN casting ON actor.id = casting.actorid WHERE movieid = (SELECT id FROM movie WHERE title = 'Casablanca')",
          visual: [
            table(["name"], [["Humphrey Bogart"], ["Ingrid Bergman"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 actors" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Humphrey Bogart"], ["Ingrid Bergman"]] },
    },
    {
      id: "more-join-7",
      num: 7,
      title: "The cast of Alien (comma join)",
      prompt: "Obtain the cast list for the film Alien.",
      query: `SELECT name
FROM movie, actor, casting
WHERE title = 'Alien'
  AND actor.id = casting.actorid
  AND casting.movieid = movie.id`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Commas are an old-style inner join",
          body:
            "`FROM movie, actor, casting` builds the full cartesian product, and the WHERE conditions do the joining. It is equivalent to three INNER JOINs - just written differently.",
          clause: "FROM",
          line: 1,
          check: "SELECT m.title, a.name FROM movie m, actor a, casting c WHERE m.title = 'Alien' AND a.id = c.actorid AND c.movieid = m.id",
          visual: [
            table(["title", "name"], [["Alien", "Sigourney Weaver"]], { label: "joined rows after WHERE" }),
            {
              kind: "vars",
              label: "join conditions",
              items: [
                { name: "actor.id", value: "= casting.actorid" },
                { name: "casting.movieid", value: "= movie.id" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body: "One star in the sample data: Sigourney Weaver.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name FROM movie, actor, casting WHERE title = 'Alien' AND actor.id = casting.actorid AND casting.movieid = movie.id",
          visual: [
            table(["name"], [["Sigourney Weaver"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "Sigourney Weaver" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Sigourney Weaver"]] },
    },
    {
      id: "more-join-8",
      num: 8,
      title: "Harrison Ford's films",
      prompt: "List the films in which Harrison Ford has appeared.",
      query: `SELECT title
FROM movie, actor, casting
WHERE name = 'Harrison Ford'
  AND actor.id = casting.actorid
  AND casting.movieid = movie.id`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Filter by actor name",
          body: "The name lives in actor; the title lives in movie; casting connects them. Harrison Ford has four casting rows in the sample data.",
          clause: "WHERE",
          line: 3,
          check: "SELECT title, ord FROM movie, actor, casting WHERE name = 'Harrison Ford' AND actor.id = casting.actorid AND casting.movieid = movie.id",
          visual: [
            table(
              ["title", "ord"],
              [
                ["The Empire Strikes Back", 2],
                ["Raiders of the Lost Ark", 1],
                ["Witness", 1],
                ["Indiana Jones and the Last Crusade", 1],
              ],
              { label: "rows after WHERE" }
            ),
            pipeline([...q], "WHERE", { FROM: "movie, actor, casting", WHERE: "name = Harrison Ford" }),
          ],
        },
        {
          title: "The result",
          body: "No ord filter here - supporting roles count too.",
          clause: "SELECT",
          line: 0,
          check: "SELECT title FROM movie, actor, casting WHERE name = 'Harrison Ford' AND actor.id = casting.actorid AND casting.movieid = movie.id",
          visual: [
            table(
              ["title"],
              [["The Empire Strikes Back"], ["Raiders of the Lost Ark"], ["Witness"], ["Indiana Jones and the Last Crusade"]],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 films" },
          ],
        },
      ],
      result: {
        columns: ["title"],
        rows: [["The Empire Strikes Back"], ["Raiders of the Lost Ark"], ["Witness"], ["Indiana Jones and the Last Crusade"]],
      },
    },
    {
      id: "more-join-9",
      num: 9,
      title: "Harrison Ford, not the star",
      prompt: "List the films in which Harrison Ford has appeared but not in the starring role (ord = 1 is the starring role).",
      query: `SELECT title
FROM movie, actor, casting
WHERE name = 'Harrison Ford'
  AND actor.id = casting.actorid
  AND casting.movieid = movie.id
  AND ord <> 1`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Add one more condition",
          body: "`ord <> 1` removes the leading roles. In The Empire Strikes Back he appears as ord 2, so only that film survives.",
          clause: "WHERE",
          line: 6,
          check: "SELECT title, ord FROM movie, actor, casting WHERE name = 'Harrison Ford' AND actor.id = casting.actorid AND casting.movieid = movie.id AND ord <> 1",
          visual: [
            table(["title", "ord"], [["The Empire Strikes Back", 2]], { label: "rows after WHERE" }),
            {
              kind: "vars",
              label: "ord",
              items: [
                { name: "1", value: "starring - excluded", state: "muted" },
                { name: "2+", value: "supporting - kept", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The result",
          body: "One film.",
          clause: "SELECT",
          line: 0,
          check: "SELECT title FROM movie, actor, casting WHERE name = 'Harrison Ford' AND actor.id = casting.actorid AND casting.movieid = movie.id AND ord <> 1",
          visual: [table(["title"], [["The Empire Strikes Back"]], { label: "result" }), { kind: "answer", label: "answer", value: "1 film" }],
        },
      ],
      result: { columns: ["title"], rows: [["The Empire Strikes Back"]] },
    },
    {
      id: "more-join-10",
      num: 10,
      title: "1962's leading stars",
      prompt: "List the films together with the leading star for all 1962 films.",
      query: `SELECT title, name
FROM movie, actor, casting
WHERE yr = 1962
  AND actor.id = casting.actorid
  AND casting.movieid = movie.id
  AND ord = 1`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Year filter plus ord = 1",
          body: "Four 1962 films; each has exactly one ord 1 row in the sample data.",
          clause: "WHERE",
          line: 3,
          check: "SELECT title, name, ord FROM movie, actor, casting WHERE yr = 1962 AND actor.id = casting.actorid AND casting.movieid = movie.id AND ord = 1",
          visual: [
            table(
              ["title", "name", "ord"],
              [
                ["To Kill a Mockingbird", "Gregory Peck", 1],
                ["Lawrence of Arabia", "Peter O'Toole", 1],
                ["The Man Who Shot Liberty Valance", "James Stewart", 1],
                ["Dr. No", "Sean Connery", 1],
              ],
              { label: "rows after WHERE", highlightColumns: [2] }
            ),
            pipeline([...q], "WHERE", { FROM: "movie, actor, casting", WHERE: "1962 AND ord = 1" }),
          ],
        },
        {
          title: "The result",
          body: "Two columns: film and its star.",
          clause: "SELECT",
          line: 0,
          check: "SELECT title, name FROM movie, actor, casting WHERE yr = 1962 AND actor.id = casting.actorid AND casting.movieid = movie.id AND ord = 1",
          visual: [
            table(
              ["title", "name"],
              [
                ["To Kill a Mockingbird", "Gregory Peck"],
                ["Lawrence of Arabia", "Peter O'Toole"],
                ["The Man Who Shot Liberty Valance", "James Stewart"],
                ["Dr. No", "Sean Connery"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "4 films" },
          ],
        },
      ],
      result: {
        columns: ["title", "name"],
        rows: [
          ["To Kill a Mockingbird", "Gregory Peck"],
          ["Lawrence of Arabia", "Peter O'Toole"],
          ["The Man Who Shot Liberty Valance", "James Stewart"],
          ["Dr. No", "Sean Connery"],
        ],
      },
    },
    {
      id: "more-join-11",
      num: 11,
      title: "Rock Hudson's busiest years",
      prompt: "Which were the busiest years for Rock Hudson? Show the year and the number of movies he made each year, for any year with more than two movies.",
      query: `SELECT yr, COUNT(title)
FROM movie
JOIN casting ON movie.id = casting.movieid
JOIN actor ON casting.actorid = actor.id
WHERE name = 'Rock Hudson'
GROUP BY yr
HAVING COUNT(title) > 2`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Count his films per year",
          body:
            "After the joins, each row is one Rock Hudson role. GROUP BY yr collapses them and COUNT(title) counts roles per year.",
          clause: "GROUP BY",
          line: 6,
          note: {
            kind: "warn",
            title: "Upstream bug",
            text: "The repo's version joins movie.id = actor.id, which is meaningless. The corrected join goes through casting.",
          },
          check: "SELECT yr, COUNT(title) FROM movie JOIN casting ON movie.id = casting.movieid JOIN actor ON casting.actorid = actor.id WHERE name = 'Rock Hudson' GROUP BY yr",
          visual: [
            table(
              ["yr", "COUNT(title)"],
              [
                [1959, 1],
                [1961, 3],
                [1964, 2],
              ],
              { label: "after GROUP BY", highlightColumns: [1] }
            ),
            pipeline([...q], "GROUP BY", { FROM: "movie ⋈ casting ⋈ actor", WHERE: "Rock Hudson", "GROUP BY": "yr" }),
          ],
        },
        {
          title: "HAVING keeps the busy years",
          body: "Only 1961 has more than two films. WHERE could not do this - the count does not exist until after grouping.",
          clause: "HAVING",
          line: 7,
          check: "SELECT yr, COUNT(title) FROM movie JOIN casting ON movie.id = casting.movieid JOIN actor ON casting.actorid = actor.id WHERE name = 'Rock Hudson' GROUP BY yr HAVING COUNT(title) > 2",
          visual: [
            table(["yr", "COUNT(title)"], [[1961, 3]], { label: "result" }),
            { kind: "answer", label: "answer", value: "1961", sub: "3 films" },
          ],
        },
      ],
      result: { columns: ["yr", "COUNT(title)"], rows: [[1961, 3]] },
    },
    {
      id: "more-join-12",
      num: 12,
      title: "Leading actors of Julie Andrews films",
      prompt: "List the film title and the leading actor for all of the films Julie Andrews played in.",
      query: `SELECT title, name
FROM movie
JOIN casting ON movie.id = casting.movieid
JOIN actor ON casting.actorid = actor.id
WHERE movie.id IN (SELECT movieid FROM casting WHERE actorid = (SELECT id FROM actor WHERE name = 'Julie Andrews'))
  AND ord = 1`,
      tables: ["movie", "actor", "casting"],
      steps: [
        {
          title: "Which films did she play in?",
          body:
            "The inner subquery finds Julie Andrews's actor id; the middle one returns every movie id she is cast in. `IN` keeps those films.",
          clause: "WHERE",
          line: 4,
          check: "SELECT movie.id, movie.title FROM movie WHERE movie.id IN (SELECT movieid FROM casting WHERE actorid = (SELECT id FROM actor WHERE name = 'Julie Andrews'))",
          visual: [
            table(
              ["id", "title"],
              [
                [10, "The Sound of Music"],
                [11, "Mary Poppins"],
                [12, "Victor/Victoria"],
              ],
              { label: "her films" }
            ),
            {
              kind: "buckets",
              label: "casting",
              buckets: [
                { label: "movieid", items: [{ value: "10" }, { value: "11" }, { value: "12" }] },
                { label: "actorid", items: [{ value: "9 (Julie Andrews)" }] },
              ],
            },
          ],
        },
        {
          title: "Then take the leading actor",
          body: "For each of those films, `ord = 1` gives the star - in these three cases Julie Andrews herself.",
          clause: "SELECT",
          line: 0,
          check: "SELECT title, name FROM movie JOIN casting ON movie.id = casting.movieid JOIN actor ON casting.actorid = actor.id WHERE movie.id IN (SELECT movieid FROM casting WHERE actorid = (SELECT id FROM actor WHERE name = 'Julie Andrews')) AND ord = 1",
          visual: [
            table(["title", "name"], [["The Sound of Music", "Julie Andrews"], ["Mary Poppins", "Julie Andrews"], ["Victor/Victoria", "Julie Andrews"]], {
              label: "result",
            }),
            { kind: "answer", label: "answer", value: "3 films" },
          ],
        },
      ],
      result: {
        columns: ["title", "name"],
        rows: [
          ["The Sound of Music", "Julie Andrews"],
          ["Mary Poppins", "Julie Andrews"],
          ["Victor/Victoria", "Julie Andrews"],
        ],
      },
    },
    {
      id: "more-join-13",
      num: 13,
      title: "Actors with 15+ starring roles",
      prompt: "Obtain a list, in alphabetical order, of actors who have had at least 15 starring roles.",
      query: `SELECT name
FROM actor
JOIN casting ON actor.id = casting.actorid
WHERE ord = 1
GROUP BY name
HAVING COUNT(name) >= 15
ORDER BY name`,
      tables: ["actor", "casting"],
      steps: [
        {
          title: "Count starring roles per actor",
          body:
            "`WHERE ord = 1` keeps only leading roles, GROUP BY name collapses per actor, and HAVING filters the groups.",
          clause: "GROUP BY",
          line: 5,
          check: "SELECT name, COUNT(name) FROM actor JOIN casting ON actor.id = casting.actorid WHERE ord = 1 GROUP BY name HAVING COUNT(name) >= 15",
          visual: [
            table(["name", "COUNT(name)"], [["Sean Connery", 15]], { label: "groups with ≥ 15", highlightColumns: [1] }),
            { kind: "vars", label: "threshold", items: [{ name: "HAVING", value: "COUNT(name) ≥ 15" }] },
          ],
        },
        {
          title: "ORDER BY name",
          body: "One actor survives; the ORDER BY would matter with more.",
          clause: "ORDER BY",
          line: 7,
          check: "SELECT name FROM actor JOIN casting ON actor.id = casting.actorid WHERE ord = 1 GROUP BY name HAVING COUNT(name) >= 15 ORDER BY name",
          visual: [table(["name"], [["Sean Connery"]], { label: "result" }), { kind: "answer", label: "answer", value: "Sean Connery", sub: "15 leading roles" }],
        },
      ],
      result: { columns: ["name"], rows: [["Sean Connery"]] },
    },
    {
      id: "more-join-14",
      num: 14,
      title: "1978 films by cast size",
      prompt: "List the films released in the year 1978 ordered by the number of actors in the cast, then by title.",
      query: `SELECT title, COUNT(actorid)
FROM movie
JOIN casting ON movie.id = casting.movieid
WHERE yr = 1978
GROUP BY title
ORDER BY 2 DESC, 1`,
      tables: ["movie", "casting"],
      steps: [
        {
          title: "Group by film, count the cast",
          body: "Two 1978 films, each with two cast members in the sample data.",
          clause: "GROUP BY",
          line: 5,
          check: "SELECT title, COUNT(actorid) FROM movie JOIN casting ON movie.id = casting.movieid WHERE yr = 1978 GROUP BY title",
          visual: [
            table(
              ["title", "COUNT(actorid)"],
              [
                ["The Boys from Brazil", 2],
                ["The Great Train Robbery", 2],
              ],
              { label: "after GROUP BY", highlightColumns: [1] }
            ),
            pipeline([...q], "GROUP BY", { FROM: "movie ⋈ casting", WHERE: "yr = 1978", "GROUP BY": "title" }),
          ],
        },
        {
          title: "ORDER BY 2 DESC, 1",
          body:
            "Ordinals refer to output columns: `2` is the count, `1` is the title. Biggest cast first, ties broken alphabetically by title.",
          clause: "ORDER BY",
          line: 6,
          check: "SELECT title, COUNT(actorid) FROM movie JOIN casting ON movie.id = casting.movieid WHERE yr = 1978 GROUP BY title ORDER BY 2 DESC, 1",
          visual: [
            table(
              ["title", "COUNT(actorid)"],
              [
                ["The Boys from Brazil", 2],
                ["The Great Train Robbery", 2],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "2 films", sub: "tie broken by title" },
          ],
        },
      ],
      result: {
        columns: ["title", "COUNT(actorid)"],
        rows: [
          ["The Boys from Brazil", 2],
          ["The Great Train Robbery", 2],
        ],
      },
    },
    {
      id: "more-join-15",
      num: 15,
      title: "Who worked with Art Garfunkel?",
      prompt: "List all the people who have worked with Art Garfunkel.",
      query: `SELECT DISTINCT name
FROM actor
JOIN casting ON actor.id = casting.actorid
WHERE name <> 'Art Garfunkel'
  AND movieid IN (SELECT movieid
                  FROM actor
                  JOIN casting ON actor.id = casting.actorid
                  WHERE name = 'Art Garfunkel')`,
      tables: ["actor", "casting"],
      steps: [
        {
          title: "His films, then everyone else in them",
          body:
            "The subquery returns the movie ids Garfunkel appears in. The outer query keeps every other actor cast in those films.",
          clause: "WHERE",
          line: 4,
          check: "SELECT name, movieid FROM actor JOIN casting ON actor.id = casting.actorid WHERE name <> 'Art Garfunkel' AND movieid IN (SELECT movieid FROM actor JOIN casting ON actor.id = casting.actorid WHERE name = 'Art Garfunkel')",
          visual: [
            table(
              ["name", "movieid"],
              [
                ["Jack Nicholson", 39],
                ["Candice Bergen", 39],
              ],
              { label: "rows after WHERE" }
            ),
            {
              kind: "vars",
              label: "subquery",
              items: [{ name: "movieid", value: "39 (Carnal Knowledge)" }],
            },
          ],
        },
        {
          title: "DISTINCT collapses repeats",
          body:
            "An actor working on several films with him would appear once per film; DISTINCT keeps one row per person.",
          clause: "SELECT",
          line: 0,
          check: "SELECT DISTINCT name FROM actor JOIN casting ON actor.id = casting.actorid WHERE name <> 'Art Garfunkel' AND movieid IN (SELECT movieid FROM actor JOIN casting ON actor.id = casting.actorid WHERE name = 'Art Garfunkel')",
          visual: [
            table(["name"], [["Jack Nicholson"], ["Candice Bergen"]], { label: "result" }),
            { kind: "answer", label: "answer", value: "2 people" },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Jack Nicholson"], ["Candice Bergen"]] },
    },
  ],
};
