import type { SqlSection } from "../../lib/sql-types.ts";
import { dept, teacher } from "./data.ts";
import { joinDiagram, pipeline, table } from "./helpers.ts";

const teacherRows = teacher.rows as (string | number | null)[][];
const deptRows = dept.rows as (string | number | null)[][];

const q = ["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"] as const;

export const usingNull: SqlSection = {
  slug: "using-null",
  title: "Using NULL",
  blurb: "Missing values: IS NULL, LEFT and RIGHT joins, COALESCE and CASE.",
  source: "https://sqlzoo.net/wiki/Using_Null",
  lessons: [
    {
      id: "using-null-1",
      num: 1,
      title: "Teachers without a department",
      prompt: "List the teachers who have NULL for their department.",
      query: `SELECT name
FROM teacher
WHERE dept IS NULL`,
      tables: ["teacher"],
      steps: [
        {
          title: "The teacher table has holes",
          body: "`dept` stores the department id - or NULL when the teacher has none. Two rows are missing it.",
          clause: "FROM",
          line: 1,
          check: "SELECT * FROM teacher",
          visual: [
            table(teacher.columns, teacher.rows, { label: "teacher", highlightColumns: [2] }),
            pipeline([...q], "FROM", { FROM: "read teacher", WHERE: "dept IS NULL" }),
          ],
        },
        {
          title: "IS NULL, never = NULL",
          body:
            "`dept = NULL` is never true - comparing with NULL yields *unknown*, not true. The only test that works is `IS NULL`.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM teacher WHERE dept IS NULL",
          visual: [
            table(["name"], [["Spiregrain"], ["Deadyawn"]], { label: "result" }),
            {
              kind: "vars",
              label: "why the operator matters",
              items: [
                { name: "dept = NULL", value: "unknown (never true)", state: "muted" },
                { name: "dept IS NULL", value: "true for missing values", state: "found" },
              ],
            },
          ],
        },
      ],
      result: { columns: ["name"], rows: [["Spiregrain"], ["Deadyawn"]] },
    },
    {
      id: "using-null-2",
      num: 2,
      title: "INNER JOIN drops the holes",
      prompt: "Note the INNER JOIN misses the teachers with no department and the departments with no teacher.",
      query: `SELECT teacher.name, dept.name
FROM teacher
INNER JOIN dept ON (teacher.dept = dept.id)`,
      checkQuery: `SELECT teacher.name AS teacher, dept.name AS department
FROM teacher
INNER JOIN dept ON (teacher.dept = dept.id)`,
      tables: ["teacher", "dept"],
      steps: [
        {
          title: "Only rows matching on both sides survive",
          body:
            "`teacher.dept = dept.id` cannot match when dept is NULL - and no teacher belongs to Science (id 4). INNER JOIN drops all of that.",
          clause: "JOIN",
          line: 2,
          visual: [
            joinDiagram(
              { title: "teacher (dept)", rows: teacherRows.map((r) => `${r[1]} · ${r[2] ?? "NULL"}`) },
              { title: "dept (id)", rows: deptRows.map((r) => `${r[0]} · ${r[1]}`) },
              teacherRows
                .map((r, ti) => ({ left: ti, right: deptRows.findIndex((d) => d[0] === r[2]) }))
                .filter((m) => m.right >= 0)
                .map((m) => ({ ...m })),
              { unmatchedLeft: [3, 5], unmatchedRight: [3], caption: "Spiregrain, Deadyawn and Science have no partner" }
            ),
          ],
        },
        {
          title: "The result",
          body: "Five rows - two teachers and one department are missing.",
          clause: "SELECT",
          line: 0,
          check: "SELECT teacher.name AS teacher, dept.name AS department FROM teacher INNER JOIN dept ON (teacher.dept = dept.id)",
          visual: [
            table(
              ["name", "name"],
              [
                ["Shrivell", "Computing"],
                ["Throd", "Computing"],
                ["Sprong", "Design"],
                ["Cutflower", "Engineering"],
                ["Dumbwaite", "Design"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "5 rows", sub: "7 teachers and 4 departments went in" },
          ],
        },
      ],
      result: {
        columns: ["name", "name"],
        rows: [
          ["Shrivell", "Computing"],
          ["Throd", "Computing"],
          ["Sprong", "Design"],
          ["Cutflower", "Engineering"],
          ["Dumbwaite", "Design"],
        ],
      },
    },
    {
      id: "using-null-3",
      num: 3,
      title: "LEFT JOIN keeps every teacher",
      prompt: "Use a different JOIN so that all teachers are listed.",
      query: `SELECT teacher.name, dept.name
FROM teacher
LEFT JOIN dept ON (teacher.dept = dept.id)`,
      checkQuery: `SELECT teacher.name AS teacher, dept.name AS department
FROM teacher
LEFT JOIN dept ON (teacher.dept = dept.id)`,
      tables: ["teacher", "dept"],
      steps: [
        {
          title: "Left side is authoritative",
          body:
            "LEFT JOIN keeps every teacher row. When no department matches, the dept columns are filled with NULL.",
          clause: "JOIN",
          line: 2,
          visual: [
            joinDiagram(
              { title: "teacher", rows: teacherRows.map((r) => `${r[1]}`) },
              { title: "dept", rows: deptRows.map((r) => `${r[0]} · ${r[1]}`) },
              teacherRows
                .map((r, ti) => ({ left: ti, right: deptRows.findIndex((d) => d[0] === r[2]) }))
                .filter((m) => m.right >= 0)
                .map((m) => ({ ...m })),
              { unmatchedLeft: [3, 5], caption: "unmatched teachers survive with NULL dept columns" }
            ),
          ],
        },
        {
          title: "The result",
          body: "Seven rows. Spiregrain and Deadyawn now appear - with NULL in the second column.",
          clause: "SELECT",
          line: 0,
          check: "SELECT teacher.name AS teacher, dept.name AS department FROM teacher LEFT JOIN dept ON (teacher.dept = dept.id)",
          visual: [
            table(
              ["name", "name"],
              [
                ["Shrivell", "Computing"],
                ["Throd", "Computing"],
                ["Sprong", "Design"],
                ["Spiregrain", null],
                ["Cutflower", "Engineering"],
                ["Deadyawn", null],
                ["Dumbwaite", "Design"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "7 rows" },
          ],
        },
      ],
      result: {
        columns: ["name", "name"],
        rows: [
          ["Shrivell", "Computing"],
          ["Throd", "Computing"],
          ["Sprong", "Design"],
          ["Spiregrain", null],
          ["Cutflower", "Engineering"],
          ["Deadyawn", null],
          ["Dumbwaite", "Design"],
        ],
      },
    },
    {
      id: "using-null-4",
      num: 4,
      title: "RIGHT JOIN keeps every department",
      prompt: "Use a different JOIN so that all departments are listed.",
      query: `SELECT teacher.name, dept.name
FROM teacher
RIGHT JOIN dept ON (teacher.dept = dept.id)`,
      checkQuery: `SELECT teacher.name AS teacher, dept.name AS department
FROM teacher
RIGHT JOIN dept ON (teacher.dept = dept.id)`,
      tables: ["teacher", "dept"],
      steps: [
        {
          title: "Right side is authoritative",
          body:
            "RIGHT JOIN is the mirror image: every department survives, even Science with no teacher. Teachers without a department are dropped.",
          clause: "JOIN",
          line: 2,
          check: "SELECT teacher.name AS teacher, dept.name AS department FROM teacher RIGHT JOIN dept ON (teacher.dept = dept.id)",
          visual: [
            table(
              ["name", "name"],
              [
                ["Shrivell", "Computing"],
                ["Throd", "Computing"],
                ["Sprong", "Design"],
                ["Cutflower", "Engineering"],
                ["Dumbwaite", "Design"],
                [null, "Science"],
              ],
              { label: "result" }
            ),
            joinDiagram(
              { title: "teacher", rows: teacherRows.map((r) => `${r[1]}`) },
              { title: "dept", rows: deptRows.map((r) => `${r[0]} · ${r[1]}`) },
              teacherRows
                .map((r, ti) => ({ left: ti, right: deptRows.findIndex((d) => d[0] === r[2]) }))
                .filter((m) => m.right >= 0)
                .map((m) => ({ ...m })),
              { unmatchedRight: [3], caption: "Science survives with a NULL teacher" }
            ),
          ],
        },
      ],
      result: {
        columns: ["name", "name"],
        rows: [
          ["Shrivell", "Computing"],
          ["Throd", "Computing"],
          ["Sprong", "Design"],
          ["Cutflower", "Engineering"],
          ["Dumbwaite", "Design"],
          [null, "Science"],
        ],
      },
    },
    {
      id: "using-null-5",
      num: 5,
      title: "Fill in a missing mobile",
      prompt: "Use COALESCE to print the mobile number, using 07986 444 2266 if there is no number given. Show teacher name and mobile number.",
      query: `SELECT name, COALESCE(mobile, '07986 444 2266')
FROM teacher`,
      tables: ["teacher"],
      steps: [
        {
          title: "COALESCE returns the first non-NULL",
          body:
            "`COALESCE(mobile, '07986 444 2266')` uses the mobile when it exists and the fallback string when it is NULL. Four teachers have no number.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, COALESCE(mobile, '07986 444 2266') FROM teacher",
          visual: [
            table(
              ["name", "COALESCE(mobile, ...)"],
              [
                ["Shrivell", "07986 444 2266"],
                ["Throd", "07966 233 333"],
                ["Sprong", "07986 444 2266"],
                ["Spiregrain", "07966 333 444"],
                ["Cutflower", "07986 555 555"],
                ["Deadyawn", "07986 444 2266"],
                ["Dumbwaite", "07986 444 2266"],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            {
              kind: "vars",
              label: "per row",
              items: [
                { name: "Sprong", value: "NULL → fallback", state: "new" },
                { name: "Throd", value: "'07966 233 333' kept", state: "found" },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["name", "COALESCE(mobile, '07986 444 2266')"],
        rows: [
          ["Shrivell", "07986 444 2266"],
          ["Throd", "07966 233 333"],
          ["Sprong", "07986 444 2266"],
          ["Spiregrain", "07966 333 444"],
          ["Cutflower", "07986 555 555"],
          ["Deadyawn", "07986 444 2266"],
          ["Dumbwaite", "07986 444 2266"],
        ],
      },
    },
    {
      id: "using-null-6",
      num: 6,
      title: "Department name, or None",
      prompt: "Use COALESCE and a LEFT JOIN to print the teacher name and department name, using the string None where there is no department.",
      query: `SELECT teacher.name, COALESCE(dept.name, 'None')
FROM teacher
LEFT JOIN dept ON teacher.dept = dept.id`,
      tables: ["teacher", "dept"],
      steps: [
        {
          title: "LEFT JOIN first, COALESCE second",
          body:
            "The LEFT JOIN produces NULL department names for two teachers; COALESCE then replaces those NULLs with the text `None`.",
          clause: "SELECT",
          line: 0,
          check: "SELECT teacher.name, COALESCE(dept.name, 'None') FROM teacher LEFT JOIN dept ON teacher.dept = dept.id",
          visual: [
            table(
              ["name", "COALESCE(dept.name, 'None')"],
              [
                ["Shrivell", "Computing"],
                ["Throd", "Computing"],
                ["Sprong", "Design"],
                ["Spiregrain", "None"],
                ["Cutflower", "Engineering"],
                ["Deadyawn", "None"],
                ["Dumbwaite", "Design"],
              ],
              { label: "result" }
            ),
            { kind: "answer", label: "answer", value: "7 rows", sub: "2 departments replaced by None" },
          ],
        },
      ],
      result: {
        columns: ["name", "COALESCE(dept.name, 'None')"],
        rows: [
          ["Shrivell", "Computing"],
          ["Throd", "Computing"],
          ["Sprong", "Design"],
          ["Spiregrain", "None"],
          ["Cutflower", "Engineering"],
          ["Deadyawn", "None"],
          ["Dumbwaite", "Design"],
        ],
      },
    },
    {
      id: "using-null-7",
      num: 7,
      title: "COUNT skips NULLs",
      prompt: "Use COUNT to show the number of teachers and the number of mobile phones.",
      query: `SELECT COUNT(name), COUNT(mobile)
FROM teacher`,
      tables: ["teacher"],
      steps: [
        {
          title: "COUNT(column) ignores NULL",
          body:
            "`COUNT(name)` counts all seven teachers because every name exists. `COUNT(mobile)` counts only the four rows where a number is present - NULL is not counted. `COUNT(*)` would count rows regardless.",
          clause: "SELECT",
          line: 0,
          check: "SELECT COUNT(name), COUNT(mobile), COUNT(*) FROM teacher",
          visual: [
            table(["COUNT(name)", "COUNT(mobile)", "COUNT(*)"], [[7, 4, 7]], { label: "result", highlightColumns: [1] }),
            {
              kind: "buckets",
              label: "mobile column",
              buckets: [
                { label: "has a number", items: [{ value: "Shrivell" }, { value: "Throd" }, { value: "Spiregrain" }, { value: "Cutflower" }] },
                { label: "NULL", items: [{ value: "Sprong" }, { value: "Deadyawn" }, { value: "Dumbwaite" }] },
              ],
            },
          ],
        },
      ],
      result: { columns: ["COUNT(name)", "COUNT(mobile)"], rows: [[7, 4]] },
    },
    {
      id: "using-null-8",
      num: 8,
      title: "Staff per department, including empty ones",
      prompt: "Use COUNT and GROUP BY dept.name to show each department and the number of staff. Use a RIGHT JOIN so that Engineering is listed.",
      query: `SELECT dept.name, COUNT(teacher.name)
FROM teacher
RIGHT JOIN dept ON teacher.dept = dept.id
GROUP BY dept.name`,
      tables: ["teacher", "dept"],
      steps: [
        {
          title: "RIGHT JOIN brings in empty departments",
          body:
            "With an INNER JOIN Science would vanish entirely. The RIGHT JOIN keeps it, and COUNT(teacher.name) - not COUNT(*) - returns 0 for it, because its teacher column is NULL.",
          clause: "GROUP BY",
          line: 3,
          check: "SELECT dept.name, COUNT(teacher.name) FROM teacher RIGHT JOIN dept ON teacher.dept = dept.id GROUP BY dept.name",
          visual: [
            table(
              ["name", "COUNT(teacher.name)"],
              [
                ["Computing", 2],
                ["Design", 2],
                ["Engineering", 1],
                ["Science", 0],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            {
              kind: "vars",
              label: "COUNT(*) vs COUNT(column)",
              items: [
                { name: "COUNT(*)", value: "Science would count 1" },
                { name: "COUNT(teacher.name)", value: "Science counts 0" },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["name", "COUNT(teacher.name)"],
        rows: [
          ["Computing", 2],
          ["Design", 2],
          ["Engineering", 1],
          ["Science", 0],
        ],
      },
    },
    {
      id: "using-null-9",
      num: 9,
      title: "CASE: Sci or Art",
      prompt: "Use CASE to show each teacher's name followed by Sci if the teacher is in dept 1 or 2 and Art otherwise.",
      query: `SELECT name, CASE WHEN dept IN (1, 2) THEN 'Sci' ELSE 'Art' END
FROM teacher`,
      tables: ["teacher"],
      steps: [
        {
          title: "Two-way CASE",
          body:
            "`CASE WHEN condition THEN ... ELSE ... END` is an expression per row. Every teacher not in dept 1 or 2 gets Art - including the NULL departments, because `NULL IN (1,2)` is unknown, not true.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, CASE WHEN dept IN (1, 2) THEN 'Sci' ELSE 'Art' END FROM teacher",
          visual: [
            table(
              ["name", "CASE ... END"],
              [
                ["Shrivell", "Sci"],
                ["Throd", "Sci"],
                ["Sprong", "Sci"],
                ["Spiregrain", "Art"],
                ["Cutflower", "Art"],
                ["Deadyawn", "Art"],
                ["Dumbwaite", "Sci"],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            {
              kind: "vars",
              label: "NULL dept",
              items: [{ name: "dept IN (1,2)", value: "unknown → ELSE branch" }],
            },
          ],
        },
      ],
      result: {
        columns: ["name", "CASE WHEN dept IN (1, 2) THEN 'Sci' ELSE 'Art' END"],
        rows: [
          ["Shrivell", "Sci"],
          ["Throd", "Sci"],
          ["Sprong", "Sci"],
          ["Spiregrain", "Art"],
          ["Cutflower", "Art"],
          ["Deadyawn", "Art"],
          ["Dumbwaite", "Sci"],
        ],
      },
    },
    {
      id: "using-null-10",
      num: 10,
      title: "CASE with three outcomes",
      prompt: "Use CASE to show Sci for dept 1 or 2, Art for dept 3 and None otherwise.",
      query: `SELECT name, CASE WHEN dept IN (1, 2) THEN 'Sci'
                        WHEN dept = 3 THEN 'Art'
                        ELSE 'None' END
FROM teacher`,
      tables: ["teacher"],
      steps: [
        {
          title: "Three branches, first match wins",
          body:
            "CASE evaluates the WHENs in order and stops at the first true one. A NULL dept matches nothing, so it falls to ELSE.",
          clause: "SELECT",
          line: 0,
          check: "SELECT name, CASE WHEN dept IN (1, 2) THEN 'Sci' WHEN dept = 3 THEN 'Art' ELSE 'None' END FROM teacher",
          visual: [
            table(
              ["name", "CASE ... END"],
              [
                ["Shrivell", "Sci"],
                ["Throd", "Sci"],
                ["Sprong", "Sci"],
                ["Spiregrain", "None"],
                ["Cutflower", "Art"],
                ["Deadyawn", "None"],
                ["Dumbwaite", "Sci"],
              ],
              { label: "result", highlightColumns: [1] }
            ),
            {
              kind: "buckets",
              label: "branches",
              buckets: [
                { label: "Sci", items: [{ value: "dept 1, 2" }] },
                { label: "Art", items: [{ value: "dept 3" }] },
                { label: "None", items: [{ value: "dept NULL" }] },
              ],
            },
          ],
        },
      ],
      result: {
        columns: ["name", "CASE WHEN dept IN (1, 2) THEN 'Sci' WHEN dept = 3 THEN 'Art' ELSE 'None' END"],
        rows: [
          ["Shrivell", "Sci"],
          ["Throd", "Sci"],
          ["Sprong", "Sci"],
          ["Spiregrain", "None"],
          ["Cutflower", "Art"],
          ["Deadyawn", "None"],
          ["Dumbwaite", "Sci"],
        ],
      },
    },
  ],
};
