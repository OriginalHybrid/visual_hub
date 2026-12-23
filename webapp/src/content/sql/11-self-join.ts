import type { SqlSection } from "../../lib/sql-types.ts";
import { stops } from "./data.ts";
import { joinDiagram, pipeline, table } from "./helpers.ts";

const q = ["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT"] as const;

export const selfJoin: SqlSection = {
  slug: "self-join",
  title: "Self JOIN",
  blurb: "Join a table to itself with aliases - bus routes visiting stops.",
  source: "https://sqlzoo.net/wiki/Self_join",
  lessons: [
    {
      id: "self-join-1",
      num: 1,
      title: "How many stops?",
      prompt: "How many stops are in the database?",
      query: `SELECT COUNT(*)
FROM stops`,
      tables: ["stops"],
      steps: [
        {
          title: "The stops table",
          body: "Rows are stops; the id column is what route references.",
          clause: "FROM",
          line: 1,
          check: "SELECT * FROM stops",
          visual: [table(stops.columns, stops.rows, { label: "stops" }), pipeline([...q], "FROM", { FROM: "read stops" })],
        },
        {
          title: "COUNT(*) over everything",
          body: "There are seven stops in the sample data. `COUNT(*)` counts rows and never looks at NULLs.",
          clause: "SELECT",
          line: 0,
          check: "SELECT COUNT(*) FROM stops",
          visual: [table(["COUNT(*)"], [[7]], { label: "result" }), { kind: "answer", label: "answer", value: "7 stops" }],
        },
      ],
      result: { columns: ["COUNT(*)"], rows: [[7]] },
    },
    {
      id: "self-join-2",
      num: 2,
      title: "The id of Craiglockhart",
      prompt: "Find the id value for the stop Craiglockhart.",
      query: `SELECT id
FROM stops
WHERE name = 'Craiglockhart'`,
      tables: ["stops"],
      steps: [
        {
          title: "Names to ids",
          body: "Route rows store stop ids, never names - so this lookup is the bridge from a human-readable name to the key used everywhere else.",
          clause: "WHERE",
          line: 2,
          check: "SELECT id, name FROM stops WHERE name = 'Craiglockhart'",
          visual: [
            table(["id", "name"], [[53, "Craiglockhart"]], { label: "matching row" }),
            pipeline([...q], "WHERE", { FROM: "read stops", WHERE: "name = Craiglockhart" }),
          ],
        },
      ],
      result: { columns: ["id"], rows: [[53]] },
    },
    {
      id: "self-join-3",
      num: 3,
      title: "Stops on the LRT 4",
      prompt: "Give the id and the name for the stops on the 4 LRT service.",
      query: `SELECT id, name
FROM stops, route
WHERE stops.id = route.stop
  AND num = '4'
  AND company = 'LRT'`,
      tables: ["stops", "route"],
      steps: [
        {
          title: "Join stops to their route rows",
          body:
            "`stops.id = route.stop` turns each route row into a readable name. Then num and company pick the service - the SMT 4 route is a different bus with the same number.",
          clause: "WHERE",
          line: 3,
          check: "SELECT id, name FROM stops, route WHERE stops.id = route.stop AND num = '4' AND company = 'LRT'",
          visual: [
            table(
              ["id", "name"],
              [
                [53, "Craiglockhart"],
                [24, "Chalmers Street"],
                [149, "London Road"],
                [170, "Tollcross"],
              ],
              { label: "result" }
            ),
            {
              kind: "vars",
              label: "company matters",
              items: [
                { name: "LRT 4", value: "53, 24, 149, 170", state: "found" },
                { name: "SMT 4", value: "149, 115 - different service", state: "muted" },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["id", "name"],
        rows: [
          [53, "Craiglockhart"],
          [24, "Chalmers Street"],
          [149, "London Road"],
          [170, "Tollcross"],
        ],
      },
    },
    {
      id: "self-join-4",
      num: 4,
      title: "Routes visiting both stops",
      prompt: "The query shown gives the number of routes that visit either London Road (149) or Craiglockhart (53). Add a HAVING clause to restrict the output to routes that visit both.",
      query: `SELECT company, num, COUNT(*)
FROM route
WHERE stop = 149 OR stop = 53
GROUP BY company, num
HAVING COUNT(*) = 2`,
      tables: ["route"],
      steps: [
        {
          title: "Group first",
          body:
            "Each row is one (route, stop) pair. Grouping by company and num collects all stops of a route - COUNT(*) then says how many of the two target stops it visits.",
          clause: "GROUP BY",
          line: 4,
          check: "SELECT company, num, COUNT(*) FROM route WHERE stop = 149 OR stop = 53 GROUP BY company, num",
          visual: [
            table(
              ["company", "num", "COUNT(*)"],
              [
                ["LRT", "22", 1],
                ["LRT", "4", 2],
                ["SMT", "4", 1],
              ],
              { label: "after GROUP BY", highlightColumns: [2] }
            ),
            pipeline([...q], "GROUP BY", { FROM: "read route", WHERE: "stop 149 or 53", "GROUP BY": "company, num" }),
          ],
        },
        {
          title: "HAVING COUNT(*) = 2",
          body: "Only LRT 4 visits both stops. HAVING filters the groups; a WHERE could never test COUNT(*).",
          clause: "HAVING",
          line: 5,
          check: "SELECT company, num, COUNT(*) FROM route WHERE stop = 149 OR stop = 53 GROUP BY company, num HAVING COUNT(*) = 2",
          visual: [table(["company", "num", "COUNT(*)"], [["LRT", "4", 2]], { label: "result" }), { kind: "answer", label: "answer", value: "LRT · 4" }],
        },
      ],
      result: { columns: ["company", "num", "COUNT(*)"], rows: [["LRT", "4", 2]] },
    },
    {
      id: "self-join-5",
      num: 5,
      title: "From Craiglockhart to London Road",
      prompt: "Change the query so that it shows the services from Craiglockhart to London Road.",
      query: `SELECT a.company, a.num, a.stop, b.stop
FROM route a
JOIN route b ON (a.company = b.company AND a.num = b.num)
WHERE a.stop = 53
  AND b.stop = 149`,
      checkQuery: `SELECT a.company, a.num, a.stop AS from_stop, b.stop AS to_stop
FROM route a
JOIN route b ON (a.company = b.company AND a.num = b.num)
WHERE a.stop = 53
  AND b.stop = 149`,
      tables: ["route"],
      steps: [
        {
          title: "The same table twice",
          body:
            "`route a` and `route b` are two copies of one table. A row pair (a, b) means: the same service visits both stops. The join condition matches the two copies on company and number.",
          clause: "JOIN",
          line: 3,
          visual: [
            joinDiagram(
              { title: "route a (stop 53)", rows: ["LRT 4", "LRT 22"] },
              { title: "route b (stop 149)", rows: ["LRT 4", "SMT 4"] },
              [{ left: 0, right: 0, label: "same service" }],
              { unmatchedLeft: [1], unmatchedRight: [1], caption: "only LRT 4 appears on both sides" }
            ),
            {
              kind: "vars",
              label: "aliases",
              items: [
                { name: "a", value: "the departure copy" },
                { name: "b", value: "the arrival copy" },
              ],
            },
          ],
        },
      ],
      result: { columns: ["company", "num", "stop", "stop"], rows: [["LRT", "4", 53, 149]] },
    },
    {
      id: "self-join-6",
      num: 6,
      title: "Same route, stop names",
      prompt: "Join two copies of stops as well, so the services between Craiglockhart and London Road are shown by name.",
      query: `SELECT a.company, a.num, stopa.name, stopb.name
FROM route a
JOIN route b ON (a.company = b.company AND a.num = b.num)
JOIN stops stopa ON (a.stop = stopa.id)
JOIN stops stopb ON (b.stop = stopb.id)
WHERE stopa.name = 'Craiglockhart'
  AND stopb.name = 'London Road'`,
      checkQuery: `SELECT a.company, a.num, stopa.name AS from_stop, stopb.name AS to_stop
FROM route a
JOIN route b ON (a.company = b.company AND a.num = b.num)
JOIN stops stopa ON (a.stop = stopa.id)
JOIN stops stopb ON (b.stop = stopb.id)
WHERE stopa.name = 'Craiglockhart'
  AND stopb.name = 'London Road'`,
      tables: ["route", "stops"],
      steps: [
        {
          title: "Two route copies plus two stop copies",
          body:
            "Four aliases, two copies each: route a/b pair up the service, stops stopa/stopb translate the ids into names. The WHERE then talks about names instead of magic numbers.",
          clause: "JOIN",
          line: 3,
          check: "SELECT a.company, a.num, stopa.name AS from_stop, stopb.name AS to_stop FROM route a JOIN route b ON (a.company = b.company AND a.num = b.num) JOIN stops stopa ON (a.stop = stopa.id) JOIN stops stopb ON (b.stop = stopb.id) WHERE stopa.name = 'Craiglockhart' AND stopb.name = 'London Road'",
          visual: [
            {
              kind: "graph",
              label: "alias graph",
              nodes: [
                { id: "ra", label: "route a" },
                { id: "rb", label: "route b" },
                { id: "sa", label: "stops stopa" },
                { id: "sb", label: "stops stopb" },
              ],
              edges: [
                { from: "ra", to: "rb", label: "company, num", directed: true },
                { from: "ra", to: "sa", label: "stop = id", directed: true },
                { from: "rb", to: "sb", label: "stop = id", directed: true },
              ],
            },
            table(["company", "num", "name", "name"], [["LRT", "4", "Craiglockhart", "London Road"]], { label: "result" }),
          ],
        },
      ],
      result: { columns: ["company", "num", "name", "name"], rows: [["LRT", "4", "Craiglockhart", "London Road"]] },
    },
    {
      id: "self-join-7",
      num: 7,
      title: "Haymarket and Leith",
      prompt: "Give a list of all the services which connect stops 115 and 137 (Haymarket and Leith).",
      query: `SELECT DISTINCT R1.company, R1.num
FROM route R1, route R2
WHERE R1.num = R2.num
  AND R1.company = R2.company
  AND R1.stop = 115
  AND R2.stop = 137`,
      tables: ["route"],
      steps: [
        {
          title: "Same service, two stop rows",
          body:
            "R1 is the copy that must visit 115, R2 the copy that must visit 137 - and both rows must belong to the same (company, num). DISTINCT removes duplicates, since a service could visit a stop more than once.",
          clause: "WHERE",
          line: 3,
          check: "SELECT DISTINCT R1.company, R1.num FROM route R1, route R2 WHERE R1.num = R2.num AND R1.company = R2.company AND R1.stop = 115 AND R2.stop = 137",
          visual: [
            joinDiagram(
              { title: "R1 (stop 115)", rows: ["LRT 10", "LRT 22", "SMT 4"] },
              { title: "R2 (stop 137)", rows: ["LRT 10", "SMT 22"] },
              [{ left: 0, right: 0, label: "both stops" }],
              { unmatchedLeft: [1, 2], unmatchedRight: [1], caption: "only LRT 10 connects them" }
            ),
            table(["company", "num"], [["LRT", "10"]], { label: "result" }),
          ],
        },
      ],
      result: { columns: ["company", "num"], rows: [["LRT", "10"]] },
    },
    {
      id: "self-join-8",
      num: 8,
      title: "Craiglockhart to Tollcross",
      prompt: "Give a list of the services which connect the stops Craiglockhart and Tollcross.",
      query: `SELECT R1.company, R1.num
FROM route R1, route R2, stops S1, stops S2
WHERE R1.num = R2.num
  AND R1.company = R2.company
  AND R1.stop = S1.id
  AND R2.stop = S2.id
  AND S1.name = 'Craiglockhart'
  AND S2.name = 'Tollcross'`,
      tables: ["route", "stops"],
      steps: [
        {
          title: "Names in, service out",
          body:
            "Two route copies for the service, two stops copies for the names. Both LRT 4 and LRT 22 run from Craiglockhart to Tollcross - and there is no DISTINCT, so each qualifying row pair is printed.",
          clause: "WHERE",
          line: 3,
          check: "SELECT R1.company, R1.num FROM route R1, route R2, stops S1, stops S2 WHERE R1.num = R2.num AND R1.company = R2.company AND R1.stop = S1.id AND R2.stop = S2.id AND S1.name = 'Craiglockhart' AND S2.name = 'Tollcross'",
          visual: [
            table(["company", "num"], [["LRT", "22"], ["LRT", "4"]], { label: "result" }),
            {
              kind: "vars",
              label: "two services",
              items: [
                { name: "LRT 4", value: "Craiglockhart → … → Tollcross", state: "found" },
                { name: "LRT 22", value: "Craiglockhart → … → Tollcross", state: "found" },
              ],
            },
          ],
        },
      ],
      result: { columns: ["company", "num"], rows: [["LRT", "22"], ["LRT", "4"]] },
    },
    {
      id: "self-join-9",
      num: 9,
      title: "One bus away from Craiglockhart",
      prompt: "Give a distinct list of the stops reachable from Craiglockhart by taking one bus, including Craiglockhart itself, with the company and bus number.",
      query: `SELECT DISTINCT S2.name, R2.company, R2.num
FROM stops S1, stops S2, route R1, route R2
WHERE S1.name = 'Craiglockhart'
  AND S1.id = R1.stop
  AND R1.company = R2.company
  AND R1.num = R2.num
  AND R2.stop = S2.id`,
      tables: ["route", "stops"],
      steps: [
        {
          title: "Start stop, then every stop on the same route",
          body:
            "S1/R1 find the routes through Craiglockhart. R2/S2 then list every stop on each of those routes - including the start itself, because a route contains its own stops.",
          clause: "WHERE",
          line: 3,
          check: "SELECT DISTINCT S2.name, R2.company, R2.num FROM stops S1, stops S2, route R1, route R2 WHERE S1.name = 'Craiglockhart' AND S1.id = R1.stop AND R1.company = R2.company AND R1.num = R2.num AND R2.stop = S2.id",
          visual: [
            table(
              ["name", "company", "num"],
              [
                ["Craiglockhart", "LRT", "22"],
                ["Haymarket", "LRT", "22"],
                ["Tollcross", "LRT", "22"],
                ["Chalmers Street", "LRT", "4"],
                ["Craiglockhart", "LRT", "4"],
                ["London Road", "LRT", "4"],
                ["Tollcross", "LRT", "4"],
              ],
              { label: "result" }
            ),
            {
              kind: "buckets",
              label: "reachable per service",
              buckets: [
                { label: "LRT 4", items: [{ value: "Craiglockhart" }, { value: "Chalmers St" }, { value: "London Rd" }, { value: "Tollcross" }] },
                { label: "LRT 22", items: [{ value: "Craiglockhart" }, { value: "Haymarket" }, { value: "Tollcross" }] },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["name", "company", "num"],
        rows: [
          ["Craiglockhart", "LRT", "22"],
          ["Haymarket", "LRT", "22"],
          ["Tollcross", "LRT", "22"],
          ["Chalmers Street", "LRT", "4"],
          ["Craiglockhart", "LRT", "4"],
          ["London Road", "LRT", "4"],
          ["Tollcross", "LRT", "4"],
        ],
      },
    },
  ],
};
