import type { SqlSection } from "../../lib/sql-types.ts";
import { cinema, customer, logs, number, person, point, scores, triangle, weather, world } from "./data.ts";
import { pipeline, sourceTable, table } from "./helpers.ts";

export const leetcodeBasics: SqlSection = {
  slug: "sql-basics",
  title: "SQL: basics",
  blurb: "Classic database questions that read one table: filters, sorting, CASE and window ranks.",
  source: "https://leetcode.com/problemset/database/",
  lessons: [
    {
      id: "lc-595-big-countries",
      num: 1,
      title: "Big Countries",
      prompt: "A country is big if it has an area of at least 3 million km2 or a population of at least 25 million. Report name, population and area for every big country.",
      query: `SELECT name, population, area
FROM world
WHERE area > 3000000 OR population > 25000000`,
      tables: ["world"],
      steps: [
        {
          title: "FROM world: one row per country",
          body: "The World table stores a row per country with its area and population - exactly the two numbers the problem tests.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(world),
            pipeline(["FROM", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "WHERE area > 3000000",
          body: "An OR is true as soon as one side is true, so start with the area test alone: every country larger than 3 million km2 qualifies, whatever its population.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, area FROM world WHERE area > 3000000",
          visual: [
            table(["name","population","area"], [
              ["Australia",24900000,7692024],
              ["Brazil",209500000,8515767],
              ["Canada",37060000,9984670],
              ["China",1386000000,9596961],
              ["India",1353000000,3166414],
              ["Russia",144500000,17098246],
              ["United States",327200000,9833517],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "Add population > 25000000",
          body: "The second side rescues crowded but small countries (like Singapore). The OR keeps a row when either test passes - a country only has to be big in one dimension.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, population, area FROM world WHERE area > 3000000 OR population > 25000000",
          visual: [
            table(["name","population","area"], [
              ["Argentina",44271000,2780400],
              ["Australia",24900000,7692024],
              ["Brazil",209500000,8515767],
              ["Cameroon",25800000,475442],
              ["Canada",37060000,9984670],
              ["China",1386000000,9596961],
              ["France",67060000,551695],
              ["Germany",83150000,357022],
              ["India",1353000000,3166414],
              ["Italy",60360000,301340],
              ["Mexico",126200000,1964375],
              ["Morocco",37800000,446550],
              ["Mozambique",29600000,801590],
              ["Peru",32000000,1285216],
              ["Poland",37990000,312696],
              ["Russia",144500000,17098246],
              ["United Kingdom",66440000,242495],
              ["United States",327200000,9833517],
              ["Yemen",28400000,527968],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"big countries","sub":"area > 3M OR population > 25M"},
          ],
        },
      ],
      result: {
        columns: ["name","population","area"],
        rows: [
          ["Argentina",44271000,2780400],
          ["Australia",24900000,7692024],
          ["Brazil",209500000,8515767],
          ["Cameroon",25800000,475442],
          ["Canada",37060000,9984670],
          ["China",1386000000,9596961],
          ["France",67060000,551695],
          ["Germany",83150000,357022],
          ["India",1353000000,3166414],
          ["Italy",60360000,301340],
          ["Mexico",126200000,1964375],
          ["Morocco",37800000,446550],
          ["Mozambique",29600000,801590],
          ["Peru",32000000,1285216],
          ["Poland",37990000,312696],
          ["Russia",144500000,17098246],
          ["United Kingdom",66440000,242495],
          ["United States",327200000,9833517],
          ["Yemen",28400000,527968],
        ],
      },
    },
    {
      id: "lc-620-not-boring-movies",
      num: 2,
      title: "Not Boring Movies",
      prompt: "Report the movies with an odd-numbered id and a description that is not 'boring', ordered by rating descending.",
      query: `SELECT *
FROM cinema
WHERE id % 2 = 1 AND description != 'boring'
ORDER BY rating DESC`,
      tables: ["cinema"],
      steps: [
        {
          title: "FROM cinema: the whole catalog",
          body: "Each row is one movie with its id, description and rating. Nothing is filtered yet.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(cinema),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "WHERE id % 2 = 1",
          body: "`%` is the remainder: odd ids give 1. Half the catalog disappears before we even look at the description.",
          clause: "WHERE",
          line: 2,
          check: "SELECT * FROM cinema WHERE id % 2 = 1",
          visual: [
            table(["id","movie","description","rating"], [
              [1,"War","great 3D",8.9],
              [3,"irish","boring",6.2],
              [5,"House card","Interesting",9.1],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
          ],
        },
        {
          title: "AND not boring, then sort by rating",
          body: "Both conditions must hold, so 'boring' movies are dropped too. ORDER BY rating DESC then puts the best film first - SQL applies it after the filter.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT * FROM cinema WHERE id % 2 = 1 AND description != 'boring' ORDER BY rating DESC",
          visual: [
            table(["id","movie","description","rating"], [
              [5,"House card","Interesting",9.1],
              [1,"War","great 3D",8.9],
            ], { label: "ORDER BY rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "ORDER BY"),
            {"kind":"answer","label":"answer","value":"odd ids, not boring","sub":"sorted by rating, best first"},
          ],
        },
      ],
      result: {
        columns: ["id","movie","description","rating"],
        rows: [
          [5,"House card","Interesting",9.1],
          [1,"War","great 3D",8.9],
        ],
      },
    },
    {
      id: "lc-584-find-customer-referee",
      num: 3,
      title: "Find Customer Referee",
      prompt: "Report the names of customers that are not referred by the customer with id = 2. A customer with no referee counts too.",
      query: `SELECT name
FROM customer
WHERE refereeId IS NULL OR refereeId != 2`,
      tables: ["customer"],
      steps: [
        {
          title: "FROM customer: who referred whom",
          body: "`refereeId` points at another customer, or is NULL when nobody referred this one.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(customer),
            pipeline(["FROM", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "The only rows to exclude: refereeId = 2",
          body: "Look at the complement first: customers referred by 2. Everyone else - including the NULL rows - must survive the filter.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name, refereeId FROM customer WHERE refereeId = 2",
          visual: [
            table(["name","refereeId"], [
              ["Alex",2],
              ["Mark",2],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "IS NULL OR != 2",
          body: "`!= 2` alone would silently drop NULL rows, because comparing NULL with anything yields NULL (not true). The explicit `IS NULL` is what keeps unreferred customers.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM customer WHERE refereeId IS NULL OR refereeId != 2",
          visual: [
            table(["name"], [
              ["Will"],
              ["Jane"],
              ["Bill"],
              ["Zack"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"4 customers","sub":"everyone except the two referred by 2"},
          ],
        },
      ],
      result: {
        columns: ["name"],
        rows: [
          ["Will"],
          ["Jane"],
          ["Bill"],
          ["Zack"],
        ],
      },
    },
    {
      id: "lc-610-triangle-judgement",
      num: 4,
      title: "Triangle Judgement",
      prompt: "For every row of (x, y, z) report whether the three sides can form a triangle: each pair of sides must sum to more than the third.",
      query: `SELECT x, y, z,
       CASE WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes' ELSE 'No' END AS triangle
FROM triangle`,
      tables: ["triangle"],
      steps: [
        {
          title: "FROM triangle: three candidate sides",
          body: "Each row is one triple to judge. No filtering - every row gets a verdict.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(triangle),
            pipeline(["FROM", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Evaluate the three inequalities",
          body: "The triangle inequality has to hold for every pairing: x + y > z, x + z > y and y + z > x. Show them as separate columns to see which one fails.",
          clause: "SELECT",
          line: 0,
          check: "SELECT x, y, z, x + y > z AS xy, x + z > y AS xz, y + z > x AS yz FROM triangle",
          visual: [
            table(["x","y","z","xy","xz","yz"], [
              [13,15,30,0,1,1],
              [10,20,15,1,1,1],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT"], "SELECT"),
          ],
        },
        {
          title: "CASE turns the booleans into Yes / No",
          body: "CASE is SQL's if-expression: when all three comparisons are true it returns 'Yes', otherwise 'No'. 13 + 15 = 28 is not greater than 30, so the first row is not a triangle.",
          clause: "SELECT",
          line: 0,
          check: "SELECT x, y, z, CASE WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes' ELSE 'No' END AS triangle FROM triangle",
          visual: [
            table(["x","y","z","triangle"], [
              [13,15,30,"No"],
              [10,20,15,"Yes"],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"No, Yes","sub":"one verdict per row"},
          ],
        },
      ],
      result: {
        columns: ["x","y","z","triangle"],
        rows: [
          [13,15,30,"No"],
          [10,20,15,"Yes"],
        ],
      },
    },
    {
      id: "lc-619-biggest-single-number",
      num: 5,
      title: "Biggest Single Number",
      prompt: "A single number appears exactly once in the table. Report the largest single number, or NULL if there is none.",
      query: `SELECT MAX(num) AS num
FROM (SELECT num FROM number GROUP BY num HAVING COUNT(*) = 1) AS singles`,
      tables: ["number"],
      steps: [
        {
          title: "FROM number: duplicates everywhere",
          body: "8 and 3 appear twice, the rest once. The table has no key - the same value can repeat.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(number),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "FROM"),
          ],
        },
        {
          title: "GROUP BY num counts each value",
          body: "Grouping collapses equal numbers into one row so COUNT(*) tells how often each appears.",
          clause: "GROUP BY",
          line: 1,
          check: "SELECT num, COUNT(*) AS times FROM number GROUP BY num",
          visual: [
            table(["num","times"], [
              [1,1],
              [3,2],
              [4,1],
              [5,1],
              [6,1],
              [8,2],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "HAVING keeps count = 1, MAX picks the largest",
          body: "HAVING filters groups (WHERE cannot see COUNT). The surviving singles are 1, 4, 5 and 6; MAX returns 6. With no singles at all, MAX over an empty set returns NULL - exactly what the problem asks.",
          clause: "SELECT",
          line: 0,
          check: "SELECT MAX(num) AS num FROM (SELECT num FROM number GROUP BY num HAVING COUNT(*) = 1) AS singles",
          visual: [
            table(["num"], [
              [6],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"6","sub":"largest number that appears exactly once"},
          ],
        },
      ],
      result: {
        columns: ["num"],
        rows: [
          [6],
        ],
      },
    },
    {
      id: "lc-613-shortest-distance-in-a-line",
      num: 6,
      title: "Shortest Distance in a Line",
      prompt: "The point table stores x coordinates on a line. Report the shortest distance between any two of them.",
      query: `SELECT MIN(p2.x - p1.x) AS shortest
FROM point p1
JOIN point p2 ON p1.x < p2.x`,
      tables: ["point"],
      steps: [
        {
          title: "FROM point: the coordinates",
          body: "Only x matters here - y is irrelevant on a line. Each row is one point.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(point),
            pipeline(["FROM", "JOIN", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Self-join: every ordered pair",
          body: "Joining point to itself pairs each point with a later one (`p1.x < p2.x`) so no pair is counted twice and no distance is negative.",
          clause: "JOIN",
          line: 2,
          check: "SELECT p1.x AS from_x, p2.x AS to_x, p2.x - p1.x AS gap FROM point p1 JOIN point p2 ON p1.x < p2.x",
          visual: [
            table(["from_x","to_x","gap"], [
              [-1,0,1],
              [-1,1,2],
              [-1,3,4],
              [0,1,1],
              [0,3,3],
              [1,3,2],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "MIN of the gaps",
          body: "The smallest gap is 1 - between -1 and 0 (or 0 and 1). Sorting is not needed: MIN scans every pair once.",
          clause: "SELECT",
          line: 0,
          check: "SELECT MIN(p2.x - p1.x) AS shortest FROM point p1 JOIN point p2 ON p1.x < p2.x",
          visual: [
            table(["shortest"], [
              [1],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"1","sub":"closest two points on the line"},
          ],
        },
      ],
      result: {
        columns: ["shortest"],
        rows: [
          [1],
        ],
      },
    },
    {
      id: "lc-612-shortest-distance-in-a-plane",
      num: 7,
      title: "Shortest Distance in a Plane",
      prompt: "The point table stores (x, y) coordinates. Report the shortest Euclidean distance between any two points, rounded to 2 decimals.",
      query: `SELECT ROUND(SQRT(MIN((p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y))), 2) AS shortest
FROM point p1
JOIN point p2 ON p1.x < p2.x OR (p1.x = p2.x AND p1.y < p2.y)`,
      tables: ["point"],
      steps: [
        {
          title: "FROM point: points in the plane",
          body: "Now both coordinates matter. A point is a row (x, y).",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(point),
            pipeline(["FROM", "JOIN", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Pair every two distinct points once",
          body: "The join condition is a tie-breaker: compare x first, and only when x is equal compare y. That enumerates each unordered pair exactly once, and the squared distance avoids a square root per row.",
          clause: "JOIN",
          line: 2,
          check: "SELECT p1.x AS x1, p1.y AS y1, p2.x AS x2, p2.y AS y2, (p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y) AS sq FROM point p1 JOIN point p2 ON p1.x < p2.x OR (p1.x = p2.x AND p1.y < p2.y)",
          visual: [
            table(["x1","y1","x2","y2","sq"], [
              [-1,-1,0,0,2],
              [-1,-1,1,1,8],
              [-1,-1,3,3,32],
              [0,0,1,1,2],
              [0,0,3,3,18],
              [1,1,3,3,8],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "MIN, SQRT, ROUND",
          body: "The smallest squared distance is 2 (from (-1,-1) to (0,0)); SQRT gives 1.414..., ROUND(..., 2) gives 1.41. Comparing squared distances first is safe because the square root is monotone.",
          clause: "SELECT",
          line: 0,
          check: "SELECT ROUND(SQRT(MIN((p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y))), 2) AS shortest FROM point p1 JOIN point p2 ON p1.x < p2.x OR (p1.x = p2.x AND p1.y < p2.y)",
          visual: [
            table(["shortest"], [
              [1.41],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"1.41","sub":"rounded Euclidean distance"},
          ],
        },
      ],
      result: {
        columns: ["shortest"],
        rows: [
          [1.41],
        ],
      },
    },
    {
      id: "lc-182-duplicate-emails",
      num: 8,
      title: "Duplicate Emails",
      prompt: "Report all emails that appear more than once in the Person table.",
      query: `SELECT email
FROM person
GROUP BY email
HAVING COUNT(*) > 1`,
      tables: ["person"],
      steps: [
        {
          title: "FROM person: one row per person",
          body: "Emails repeat: john@example.com and bob@example.com each belong to two people.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(person),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "FROM"),
          ],
        },
        {
          title: "GROUP BY email counts each address",
          body: "Grouping by email puts all rows with the same address in one bucket, and COUNT(*) sizes the bucket.",
          clause: "GROUP BY",
          line: 2,
          check: "SELECT email, COUNT(*) AS people FROM person GROUP BY email",
          visual: [
            table(["email","people"], [
              ["alice@example.com",1],
              ["bob@example.com",2],
              ["john@example.com",2],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "HAVING COUNT(*) > 1",
          body: "HAVING filters the groups (WHERE runs before grouping and cannot see COUNT). Only the two repeated addresses survive.",
          clause: "HAVING",
          line: 3,
          check: "SELECT email FROM person GROUP BY email HAVING COUNT(*) > 1",
          visual: [
            table(["email"], [
              ["bob@example.com"],
              ["john@example.com"],
            ], { label: "HAVING rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "HAVING"),
            {"kind":"answer","label":"answer","value":"2 emails","sub":"each used by two people"},
          ],
        },
      ],
      result: {
        columns: ["email"],
        rows: [
          ["bob@example.com"],
          ["john@example.com"],
        ],
      },
    },
    {
      id: "lc-196-delete-duplicate-emails",
      num: 9,
      title: "Delete Duplicate Emails",
      prompt: "Delete every duplicate email, keeping only the row with the smallest id for each address.",
      query: `DELETE FROM person
WHERE id NOT IN (SELECT MIN(id) FROM person GROUP BY email)`,
      checkQuery: `SELECT id, email FROM person WHERE id IN (SELECT MIN(id) FROM person GROUP BY email) ORDER BY id`,
      tables: ["person"],
      steps: [
        {
          title: "FROM person: find the keeper per email",
          body: "For each address only one row may remain. The rule: keep the smallest id, because it was inserted first.",
          clause: "FROM",
          line: 0,
          check: "SELECT email, MIN(id) AS keep FROM person GROUP BY email",
          visual: [
            table(["email","keep"], [
              ["alice@example.com",4],
              ["bob@example.com",2],
              ["john@example.com",1],
            ], { label: "FROM rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Everyone else is a duplicate",
          body: "`id NOT IN (...)` matches every row whose id is not one of the keepers - exactly the duplicates. The subquery is evaluated first, then each row is tested against it.",
          clause: "WHERE",
          line: 1,
          check: "SELECT id, email FROM person WHERE id NOT IN (SELECT MIN(id) FROM person GROUP BY email)",
          visual: [
            table(["id","email"], [
              [3,"john@example.com"],
              [5,"bob@example.com"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "DELETE removes them",
          body: "DELETE deletes every matching row in one statement - no loop needed. The table below is the surviving state: one row per email.",
          check: "SELECT id, email FROM person WHERE id IN (SELECT MIN(id) FROM person GROUP BY email) ORDER BY id",
          visual: [
            table(["id","email"], [
              [1,"john@example.com"],
              [2,"bob@example.com"],
              [4,"alice@example.com"],
            ], { label: "rows" }),
            {"kind":"answer","label":"answer","value":"3 rows left","sub":"one per email address"},
          ],
        },
      ],
      result: {
        columns: ["id","email"],
        rows: [
          [1,"john@example.com"],
          [2,"bob@example.com"],
          [4,"alice@example.com"],
        ],
      },
    },
    {
      id: "lc-627-swap-salary",
      num: 10,
      title: "Swap Salary",
      prompt: "Swap every 'm' to 'f' and every 'f' to 'm' in the sex column - with a single UPDATE and no intermediate table.",
      query: `UPDATE employee
SET sex = CASE WHEN sex = 'm' THEN 'f' ELSE 'm' END`,
      checkQuery: `SELECT id, name, CASE WHEN sex = 'm' THEN 'f' ELSE 'm' END AS sex FROM employee`,
      tables: ["employee"],
      steps: [
        {
          title: "The sex column today",
          body: "Only two values exist, so swapping is the same as mapping each value to the other one.",
          check: "SELECT id, name, sex FROM employee",
          visual: [
            table(["id","name","sex"], [
              [1,"Joe","m"],
              [2,"Henry","m"],
              [3,"Sam","m"],
              [4,"Max","m"],
              [5,"Janet","f"],
              [6,"Randy","m"],
              [7,"Will","m"],
              [8,"Bob","m"],
              [9,"Alice","f"],
              [10,"Scott","m"],
              [11,"Tom","m"],
              [12,"Kim","f"],
            ], { label: "rows" }),
          ],
        },
        {
          title: "CASE computes the new value per row",
          body: "CASE is evaluated row by row: 'm' becomes 'f', everything else becomes 'm'. The left side shows the old value, the right side the computed one.",
          check: "SELECT id, name, sex, CASE WHEN sex = 'm' THEN 'f' ELSE 'm' END AS swapped FROM employee",
          visual: [
            table(["id","name","sex","swapped"], [
              [1,"Joe","m","f"],
              [2,"Henry","m","f"],
              [3,"Sam","m","f"],
              [4,"Max","m","f"],
              [5,"Janet","f","m"],
              [6,"Randy","m","f"],
              [7,"Will","m","f"],
              [8,"Bob","m","f"],
              [9,"Alice","f","m"],
              [10,"Scott","m","f"],
              [11,"Tom","m","f"],
              [12,"Kim","f","m"],
            ], { label: "rows" }),
          ],
        },
        {
          title: "One UPDATE writes it back",
          body: "UPDATE ... SET applies the expression to every row in place. No temporary table, no second pass - and no double swap, because each row is read before it is written.",
          check: "SELECT id, name, CASE WHEN sex = 'm' THEN 'f' ELSE 'm' END AS sex FROM employee",
          visual: [
            table(["id","name","sex"], [
              [1,"Joe","f"],
              [2,"Henry","f"],
              [3,"Sam","f"],
              [4,"Max","f"],
              [5,"Janet","m"],
              [6,"Randy","f"],
              [7,"Will","f"],
              [8,"Bob","f"],
              [9,"Alice","m"],
              [10,"Scott","f"],
              [11,"Tom","f"],
              [12,"Kim","m"],
            ], { label: "rows" }),
            {"kind":"answer","label":"answer","value":"12 rows updated","sub":"m ↔ f on every row"},
          ],
        },
      ],
      result: {
        columns: ["id","name","sex"],
        rows: [
          [1,"Joe","f"],
          [2,"Henry","f"],
          [3,"Sam","f"],
          [4,"Max","f"],
          [5,"Janet","m"],
          [6,"Randy","f"],
          [7,"Will","f"],
          [8,"Bob","f"],
          [9,"Alice","m"],
          [10,"Scott","f"],
          [11,"Tom","f"],
          [12,"Kim","m"],
        ],
      },
    },
    {
      id: "lc-197-rising-temperature",
      num: 11,
      title: "Rising Temperature",
      prompt: "Report the ids of days whose temperature is higher than on the previous day.",
      query: `SELECT w1.id
FROM weather w1
JOIN weather w2 ON w1.recordDate = date(w2.recordDate, '+1 day')
WHERE w1.temperature > w2.temperature`,
      tables: ["weather"],
      steps: [
        {
          title: "FROM weather: one row per day",
          body: "Dates are stored as text 'YYYY-MM-DD', which sorts - and can be shifted - like a real date.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(weather),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Self-join each day with yesterday",
          body: "`date(recordDate, '+1 day')` is yesterday's date string, so the join puts yesterday's temperature next to today's. The first day has no yesterday and is dropped.",
          clause: "JOIN",
          line: 2,
          check: "SELECT w1.id, w1.recordDate, w1.temperature, w2.recordDate AS prev_date, w2.temperature AS prev_temp FROM weather w1 JOIN weather w2 ON w1.recordDate = date(w2.recordDate, '+1 day')",
          visual: [
            table(["id","recordDate","temperature","prev_date","prev_temp"], [
              [2,"2015-01-02",25,"2015-01-01",10],
              [3,"2015-01-03",20,"2015-01-02",25],
              [4,"2015-01-04",30,"2015-01-03",20],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "WHERE today is warmer",
          body: "Only ids 2 (25 > 10) and 4 (30 > 20) compare higher than the day before - id 3 cools down.",
          clause: "WHERE",
          line: 3,
          check: "SELECT w1.id FROM weather w1 JOIN weather w2 ON w1.recordDate = date(w2.recordDate, '+1 day') WHERE w1.temperature > w2.temperature",
          visual: [
            table(["id"], [
              [2],
              [4],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"2, 4","sub":"warmer than the previous day"},
          ],
        },
      ],
      result: {
        columns: ["id"],
        rows: [
          [2],
          [4],
        ],
      },
    },
    {
      id: "lc-180-consecutive-numbers",
      num: 12,
      title: "Consecutive Numbers",
      prompt: "Report every number that appears at least three times in a row (in id order) in the Logs table.",
      query: `SELECT DISTINCT l1.num AS ConsecutiveNums
FROM logs l1
JOIN logs l2 ON l2.id = l1.id + 1 AND l2.num = l1.num
JOIN logs l3 ON l3.id = l2.id + 1 AND l3.num = l1.num`,
      tables: ["logs"],
      steps: [
        {
          title: "FROM logs: the run of ids",
          body: "Consecutive means consecutive ids, not consecutive rows in the result - ids are the order of the log.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(logs),
            pipeline(["FROM", "JOIN", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Join three ids in a row",
          body: "Each join requires the next id and the same number: l2 is l1's neighbor, l3 is l2's. A row survives only when all three numbers agree.",
          clause: "JOIN",
          line: 2,
          check: "SELECT l1.id AS id1, l1.num, l2.id AS id2, l3.id AS id3 FROM logs l1 JOIN logs l2 ON l2.id = l1.id + 1 AND l2.num = l1.num JOIN logs l3 ON l3.id = l2.id + 1 AND l3.num = l1.num",
          visual: [
            table(["id1","num","id2","id3"], [
              [1,1,2,3],
              [8,3,9,10],
              [9,3,10,11],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "DISTINCT because runs overlap",
          body: "A run of four 3s matches the triple pattern twice (ids 8-9-10 and 9-10-11). DISTINCT keeps each number once: 1 and 3.",
          clause: "SELECT",
          line: 0,
          check: "SELECT DISTINCT l1.num AS ConsecutiveNums FROM logs l1 JOIN logs l2 ON l2.id = l1.id + 1 AND l2.num = l1.num JOIN logs l3 ON l3.id = l2.id + 1 AND l3.num = l1.num",
          visual: [
            table(["ConsecutiveNums"], [
              [1],
              [3],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"1, 3","sub":"runs of at least three"},
          ],
        },
      ],
      result: {
        columns: ["ConsecutiveNums"],
        rows: [
          [1],
          [3],
        ],
      },
    },
    {
      id: "lc-178-rank-scores",
      num: 13,
      title: "Rank Scores",
      prompt: "Rank the scores from highest to lowest. Equal scores share the same rank and the next rank is consecutive (no gaps).",
      query: `SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank
FROM scores
ORDER BY score DESC`,
      tables: ["scores"],
      steps: [
        {
          title: "FROM scores: one row per score row",
          body: "4.0 appears twice - ties are the whole point of the problem.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(scores),
            pipeline(["FROM", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Distinct scores define the ladder",
          body: "Only the different values matter for the ranking: 4.0, 3.85, 3.65, 3.5. That is what 'dense' means - one rank per distinct value.",
          clause: "ORDER BY",
          line: 0,
          check: "SELECT DISTINCT score FROM scores ORDER BY score DESC",
          visual: [
            table(["score"], [
              [4],
              [3.85],
              [3.65],
              [3.5],
            ], { label: "ORDER BY rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY"], "ORDER BY"),
          ],
        },
        {
          title: "DENSE_RANK over the sorted scores",
          body: "The window function numbers the distinct values without gaps: 4.0 → 1, 3.85 → 2, 3.65 → 3, 3.5 → 4. Both 4.0 rows get rank 1, and RANK() would have skipped to 3 afterwards - DENSE_RANK does not.",
          clause: "SELECT",
          line: 0,
          check: "SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank FROM scores ORDER BY score DESC",
          visual: [
            table(["score","rank"], [
              [4,1],
              [4,1],
              [3.85,2],
              [3.65,3],
              [3.65,3],
              [3.5,4],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY"], "SELECT"),
            {"kind":"answer","label":"answer","value":"4 ranks","sub":"ties share a rank, no gaps"},
          ],
        },
      ],
      result: {
        columns: ["score","rank"],
        rows: [
          [4,1],
          [4,1],
          [3.85,2],
          [3.65,3],
          [3.65,3],
          [3.5,4],
        ],
      },
    },
  ],
};
