import type { SqlSection } from "../../lib/sql-types.ts";
import { candidate, cinemaSeats, courses, department, employee, employeeMonths, insurance, numbers, orders, salary, stadium, student, surveyLog, vote } from "./data.ts";
import { pipeline, sourceTable, table } from "./helpers.ts";

export const leetcodeAggregation: SqlSection = {
  slug: "sql-aggregation",
  title: "SQL: aggregation & windows",
  blurb: "GROUP BY, HAVING, medians and window functions - the questions where one row is not enough.",
  source: "https://leetcode.com/problemset/database/",
  lessons: [
    {
      id: "lc-176-second-highest-salary",
      num: 1,
      title: "Second Highest Salary",
      prompt: "Report the second highest salary in the Employee table, or NULL if it does not exist.",
      query: `SELECT (
    SELECT MAX(salary)
    FROM employee
    WHERE salary < (SELECT MAX(salary) FROM employee)
) AS SecondHighestSalary`,
      tables: ["employee"],
      steps: [
        {
          title: "FROM employee: salaries only",
          body: "The question needs one number, not a row - so the result is a scalar subquery.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(employee),
            pipeline(["FROM", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "The top salary is 90000",
          body: "MAX gives the highest salary. To get the second one, everything below it is capped.",
          clause: "FROM",
          line: 2,
          check: "SELECT MAX(salary) AS highest FROM employee",
          visual: [
            table(["highest"], [
              [90000],
            ], { label: "FROM rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "MAX below the top",
          body: "`salary < (SELECT MAX(...))` keeps everyone strictly below 90000; the largest of those is 85000. With only one distinct salary the subquery is empty and MAX returns NULL - no special case needed.",
          clause: "SELECT",
          line: 0,
          check: "SELECT (SELECT MAX(salary) FROM employee WHERE salary < (SELECT MAX(salary) FROM employee)) AS SecondHighestSalary",
          visual: [
            table(["SecondHighestSalary"], [
              [85000],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "WHERE", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"85000","sub":"NULL when there is no second salary"},
          ],
        },
      ],
      result: {
        columns: ["SecondHighestSalary"],
        rows: [
          [85000],
        ],
      },
    },
    {
      id: "lc-177-nth-highest-salary",
      num: 2,
      title: "Nth Highest Salary",
      prompt: "Report the N-th highest salary, or NULL if it does not exist. Example with N = 2.",
      query: `SELECT (
    SELECT DISTINCT salary
    FROM employee
    ORDER BY salary DESC
    LIMIT 1 OFFSET 1
) AS getNthHighestSalary`,
      tables: ["employee"],
      steps: [
        {
          title: "Deduplicate, then sort",
          body: "Two employees share 70000 - the N-th highest counts distinct salaries, so DISTINCT must come before LIMIT. Sorting descending puts 90000 first.",
          clause: "ORDER BY",
          line: 3,
          check: "SELECT DISTINCT salary FROM employee ORDER BY salary DESC",
          visual: [
            table(["salary"], [
              [90000],
              [85000],
              [81000],
              [80000],
              [78000],
              [72000],
              [70000],
              [69000],
              [65000],
              [60000],
              [55000],
            ], { label: "ORDER BY rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY", "LIMIT"], "ORDER BY"),
          ],
        },
        {
          title: "LIMIT 1 OFFSET N-1",
          body: "OFFSET skips N-1 rows and LIMIT takes the next one. For N = 2: skip 90000, take 85000. OFFSET beyond the end yields no row, and the outer SELECT turns that into NULL.",
          clause: "LIMIT",
          line: 4,
          check: "SELECT DISTINCT salary FROM employee ORDER BY salary DESC LIMIT 1 OFFSET 1",
          visual: [
            table(["salary"], [
              [85000],
            ], { label: "LIMIT rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY", "LIMIT"], "LIMIT"),
            {"kind":"answer","label":"answer","value":"85000","sub":"N = 2"},
          ],
        },
      ],
      result: {
        columns: ["getNthHighestSalary"],
        rows: [
          [85000],
        ],
      },
    },
    {
      id: "lc-184-department-highest-salary",
      num: 3,
      title: "Department Highest Salary",
      prompt: "Report each department's name with the employee(s) earning its highest salary: Department, Employee, Salary.",
      query: `SELECT d.dept_name AS Department, e.name AS Employee, e.salary AS Salary
FROM employee e
JOIN department d ON e.departmentId = d.dept_id
WHERE e.salary = (
    SELECT MAX(e2.salary)
    FROM employee e2
    WHERE e2.departmentId = e.departmentId
)`,
      tables: ["employee","department"],
      steps: [
        {
          title: "Salaries point at departments",
          body: "`employee.departmentId` references `department.dept_id`. The employee table alone knows salaries; the name of the department lives in the other table.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(employee),
            sourceTable(department),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Join the department name onto each employee",
          body: "Every employee row now carries its department name.",
          clause: "JOIN",
          line: 2,
          check: "SELECT d.dept_name, e.name, e.salary FROM employee e JOIN department d ON e.departmentId = d.dept_id",
          visual: [
            table(["dept_name","name","salary"], [
              ["IT","Joe",70000],
              ["Sales","Henry",80000],
              ["Sales","Sam",60000],
              ["IT","Max",90000],
              ["IT","Janet",69000],
              ["IT","Randy",85000],
              ["IT","Will",70000],
              ["IT","Bob",78000],
              ["Sales","Alice",55000],
              ["Sales","Scott",65000],
              ["Sales","Tom",72000],
              ["Sales","Kim",81000],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Each department's ceiling",
          body: "A correlated subquery recomputes MAX per department - `WHERE e2.departmentId = e.departmentId` ties it to the current row. IT peaks at 90000, Sales at 81000.",
          clause: "WHERE",
          line: 3,
          check: "SELECT departmentId, MAX(salary) AS top FROM employee GROUP BY departmentId",
          visual: [
            table(["departmentId","top"], [
              [1,90000],
              [2,81000],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "Keep employees at the ceiling",
          body: "Comparing each salary with its own department's maximum keeps Max and Kim - and would keep ties too.",
          clause: "WHERE",
          line: 3,
          check: "SELECT d.dept_name AS Department, e.name AS Employee, e.salary AS Salary FROM employee e JOIN department d ON e.departmentId = d.dept_id WHERE e.salary = (SELECT MAX(e2.salary) FROM employee e2 WHERE e2.departmentId = e.departmentId)",
          visual: [
            table(["Department","Employee","Salary"], [
              ["IT","Max",90000],
              ["Sales","Kim",81000],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"IT: Max 90000 · Sales: Kim 81000","sub":"top earner(s) per department"},
          ],
        },
      ],
      result: {
        columns: ["Department","Employee","Salary"],
        rows: [
          ["IT","Max",90000],
          ["Sales","Kim",81000],
        ],
      },
    },
    {
      id: "lc-185-department-top-three-salaries",
      num: 4,
      title: "Department Top Three Salaries",
      prompt: "Report the employees who earn a top-three salary in their department (distinct salaries), with Department, Employee and Salary.",
      query: `SELECT d.dept_name AS Department, e.name AS Employee, e.salary AS Salary
FROM employee e
JOIN department d ON e.departmentId = d.dept_id
WHERE (
    SELECT COUNT(DISTINCT e2.salary)
    FROM employee e2
    WHERE e2.departmentId = e.departmentId
      AND e2.salary > e.salary
) < 3
ORDER BY d.dept_name, e.salary DESC`,
      tables: ["employee","department"],
      steps: [
        {
          title: "Rows of salaries per department",
          body: "The rank of a salary inside its department is the number of distinct salaries above it - counting them with a subquery avoids a window function.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(employee),
            sourceTable(department),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Count the salaries above each one",
          body: "For Max (90000) nothing is higher → 0. For Randy (85000) only 90000 → 1. For Bob (78000) two higher → 2. Sam (60000) has five higher salaries in Sales... wait, in Sales salaries are 60000, 55000, 65000, 72000, 80000, 81000 → five above 60000.",
          clause: "WHERE",
          line: 3,
          check: "SELECT e.name, e.departmentId, e.salary, (SELECT COUNT(DISTINCT e2.salary) FROM employee e2 WHERE e2.departmentId = e.departmentId AND e2.salary > e.salary) AS higher FROM employee e",
          visual: [
            table(["name","departmentId","salary","higher"], [
              ["Joe",1,70000,3],
              ["Henry",2,80000,1],
              ["Sam",2,60000,4],
              ["Max",1,90000,0],
              ["Janet",1,69000,4],
              ["Randy",1,85000,1],
              ["Will",1,70000,3],
              ["Bob",1,78000,2],
              ["Alice",2,55000,5],
              ["Scott",2,65000,3],
              ["Tom",2,72000,2],
              ["Kim",2,81000,0],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
          ],
        },
        {
          title: "Keep rank < 3",
          body: "A salary with fewer than three salaries above it is in the top three. Ties share a rank because COUNT(DISTINCT ...) does not care how many people earn the same amount.",
          clause: "WHERE",
          line: 3,
          check: "SELECT d.dept_name AS Department, e.name AS Employee, e.salary AS Salary FROM employee e JOIN department d ON e.departmentId = d.dept_id WHERE (SELECT COUNT(DISTINCT e2.salary) FROM employee e2 WHERE e2.departmentId = e.departmentId AND e2.salary > e.salary) < 3 ORDER BY d.dept_name, e.salary DESC",
          visual: [
            table(["Department","Employee","Salary"], [
              ["IT","Max",90000],
              ["IT","Randy",85000],
              ["IT","Bob",78000],
              ["Sales","Kim",81000],
              ["Sales","Henry",80000],
              ["Sales","Tom",72000],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
            {"kind":"answer","label":"answer","value":"6 employees","sub":"top three distinct salaries per department"},
          ],
        },
      ],
      result: {
        columns: ["Department","Employee","Salary"],
        rows: [
          ["IT","Max",90000],
          ["IT","Randy",85000],
          ["IT","Bob",78000],
          ["Sales","Kim",81000],
          ["Sales","Henry",80000],
          ["Sales","Tom",72000],
        ],
      },
    },
    {
      id: "lc-569-median-employee-salary",
      num: 5,
      title: "Median Employee Salary",
      prompt: "For each company report the median salary: the middle row when the company's salaries are sorted (for an even count, both middle rows).",
      query: `WITH ranked AS (
    SELECT id, company, salary,
           ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary, id) AS rn,
           COUNT(*) OVER (PARTITION BY company) AS cnt
    FROM employee
)
SELECT id, company, salary
FROM ranked
WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2)`,
      tables: ["employee"],
      steps: [
        {
          title: "One row per employee",
          body: "The median is per company, and the company column lives on the same rows - a window function can see the whole partition without collapsing rows.",
          clause: "FROM",
          line: 4,
          visual: [
            sourceTable(employee),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Number the salaries inside each company",
          body: "ROW_NUMBER restarts for every company and sorts by salary (id breaks ties). COUNT(*) OVER gives the company's size on every row.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT id, company, salary, ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary, id) AS rn, COUNT(*) OVER (PARTITION BY company) AS cnt FROM employee",
          visual: [
            table(["id","company","salary","rn","cnt"], [
              [3,"Acme",60000,1,7],
              [10,"Acme",65000,2,7],
              [1,"Acme",70000,3,7],
              [7,"Acme",70000,4,7],
              [2,"Acme",80000,5,7],
              [12,"Acme",81000,6,7],
              [6,"Acme",85000,7,7],
              [9,"Beta",55000,1,5],
              [5,"Beta",69000,2,5],
              [11,"Beta",72000,3,5],
              [8,"Beta",78000,4,5],
              [4,"Beta",90000,5,5],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Pick the middle position(s)",
          body: "For an odd count both formulas give the same row (7 → 4 and 4); for an even count they give the two middle rows (4 → 2 and 3). Integer division in SQL makes this exact.",
          clause: "WHERE",
          line: 8,
          check: "WITH ranked AS (SELECT id, company, salary, ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary, id) AS rn, COUNT(*) OVER (PARTITION BY company) AS cnt FROM employee) SELECT id, company, salary FROM ranked WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2)",
          visual: [
            table(["id","company","salary"], [
              [7,"Acme",70000],
              [11,"Beta",72000],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
            {"kind":"answer","label":"answer","value":"Acme: Joe 70000 · Beta: Tom 72000","sub":"one median row per company"},
          ],
        },
      ],
      result: {
        columns: ["id","company","salary"],
        rows: [
          [7,"Acme",70000],
          [11,"Beta",72000],
        ],
      },
    },
    {
      id: "lc-571-find-median-given-frequency-of-numbers",
      num: 6,
      title: "Find Median Given Frequency of Numbers",
      prompt: "Numbers stores each value with how often it occurs. Report the median of the expanded multiset.",
      query: `WITH cumulative AS (
    SELECT number, frequency,
           SUM(frequency) OVER (ORDER BY number) AS running
    FROM numbers
), total AS (
    SELECT SUM(frequency) AS t FROM numbers
)
SELECT AVG(number) AS median
FROM cumulative, total
WHERE (running - frequency < (t + 1) / 2 AND running >= (t + 1) / 2)
   OR (running - frequency < (t + 2) / 2 AND running >= (t + 2) / 2)`,
      tables: ["numbers"],
      steps: [
        {
          title: "The multiset, stored compactly",
          body: "`frequency` says how many copies of `number` exist - 1, 2, 2, 2, 3, 4, 4, 5 when expanded. The table is 5 rows instead of 8.",
          clause: "FROM",
          line: 3,
          visual: [
            sourceTable(numbers),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Running counts locate each block",
          body: "The cumulative sum marks where each value's block ends: 2 ends at position 4, 3 at position 5, 4 at position 7. The middle positions can be read from these ranges.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT number, frequency, SUM(frequency) OVER (ORDER BY number) AS running FROM numbers",
          visual: [
            table(["number","frequency","running"], [
              [1,1,1],
              [2,3,4],
              [3,1,5],
              [4,2,7],
              [5,1,8],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Middle positions: (t+1)/2 and (t+2)/2",
          body: "With t = 8 the middle positions are 4 and 5: position 4 falls in 2's block (running 4) and position 5 in 3's block - median (2 + 3) / 2 = 2.5. For odd t both formulas hit the same position.",
          clause: "WHERE",
          line: 9,
          check: "WITH cumulative AS (SELECT number, frequency, SUM(frequency) OVER (ORDER BY number) AS running FROM numbers), total AS (SELECT SUM(frequency) AS t FROM numbers) SELECT AVG(number) AS median FROM cumulative, total WHERE (running - frequency < (t + 1) / 2 AND running >= (t + 1) / 2) OR (running - frequency < (t + 2) / 2 AND running >= (t + 2) / 2)",
          visual: [
            table(["median"], [
              [2.5],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
            {"kind":"answer","label":"answer","value":"2.5","sub":"average of the two middle values"},
          ],
        },
      ],
      result: {
        columns: ["median"],
        rows: [
          [2.5],
        ],
      },
    },
    {
      id: "lc-574-winning-candidate",
      num: 7,
      title: "Winning Candidate",
      prompt: "Votes reference candidates by id. Report the name of the candidate with the most votes.",
      query: `SELECT c.name
FROM candidate c
JOIN (
    SELECT candidateId
    FROM vote
    GROUP BY candidateId
    ORDER BY COUNT(*) DESC
    LIMIT 1
) AS winner ON c.id = winner.candidateId`,
      tables: ["candidate","vote"],
      steps: [
        {
          title: "Ids in vote, names in candidate",
          body: "`vote.candidateId` references `candidate.id` - the winner is decided on ids, then the name is looked up.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(candidate),
            sourceTable(vote),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "FROM"),
          ],
        },
        {
          title: "Count the votes per candidate",
          body: "GROUP BY candidateId collapses the votes; COUNT(*) is the tally: B has 3, C 2, A 1.",
          clause: "GROUP BY",
          line: 5,
          check: "SELECT candidateId, COUNT(*) AS votes FROM vote GROUP BY candidateId",
          visual: [
            table(["candidateId","votes"], [
              [1,1],
              [2,3],
              [3,2],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "GROUP BY"),
          ],
        },
        {
          title: "The top id wins",
          body: "ORDER BY the count descending and take one row. The subquery returns a single id, which the outer join turns into a name.",
          clause: "LIMIT",
          line: 7,
          check: "SELECT candidateId FROM vote GROUP BY candidateId ORDER BY COUNT(*) DESC LIMIT 1",
          visual: [
            table(["candidateId"], [
              [2],
            ], { label: "LIMIT rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "LIMIT"),
            {"kind":"answer","label":"answer","value":"B","sub":"3 votes"},
          ],
        },
      ],
      result: {
        columns: ["name"],
        rows: [
          ["B"],
        ],
      },
    },
    {
      id: "lc-578-get-highest-answer-rate-question",
      num: 8,
      title: "Get Highest Answer Rate Question",
      prompt: "The answer rate of a question is answers / shows. Report the question id with the highest rate.",
      query: `SELECT question_id AS survey_log
FROM survey_log
GROUP BY question_id
ORDER BY COUNT(answer_id) / COUNT(CASE WHEN action = 'show' THEN 1 END) DESC
LIMIT 1`,
      tables: ["survey_log"],
      steps: [
        {
          title: "One row per action",
          body: "Each row is a user action - show, answer or skip - tagged with its question.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(surveyLog),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "FROM"),
          ],
        },
        {
          title: "Count shows and answers per question",
          body: "COUNT(answer_id) counts non-NULL answers; COUNT(CASE ...) counts only the show rows. Question 285: 1 answer / 1 show. Question 369: 1 answer / 2 shows.",
          clause: "GROUP BY",
          line: 2,
          check: "SELECT question_id, COUNT(CASE WHEN action = 'show' THEN 1 END) AS shows, COUNT(answer_id) AS answers FROM survey_log GROUP BY question_id",
          visual: [
            table(["question_id","shows","answers"], [
              [285,1,1],
              [369,2,1],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "GROUP BY"),
          ],
        },
        {
          title: "Divide and take the best",
          body: "1.0 beats 0.5, so 285 wins. ORDER BY a ratio avoids explaining the arithmetic in a HAVING clause.",
          clause: "LIMIT",
          line: 4,
          check: "SELECT question_id AS survey_log FROM survey_log GROUP BY question_id ORDER BY COUNT(answer_id) / COUNT(CASE WHEN action = 'show' THEN 1 END) DESC LIMIT 1",
          visual: [
            table(["survey_log"], [
              [285],
            ], { label: "LIMIT rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "LIMIT"),
            {"kind":"answer","label":"answer","value":"285","sub":"answer rate 1.0"},
          ],
        },
      ],
      result: {
        columns: ["survey_log"],
        rows: [
          [285],
        ],
      },
    },
    {
      id: "lc-579-find-cumulative-salary-of-an-employee",
      num: 9,
      title: "Find Cumulative Salary of an Employee",
      prompt: "For each employee and month (except their most recent month) report the sum of their salaries over that month and the two before it. Order by id, then month descending.",
      query: `WITH monthly AS (
    SELECT id, month, salary,
           MAX(month) OVER (PARTITION BY id) AS last_month
    FROM employee_months
)
SELECT id, month,
       SUM(salary) OVER (PARTITION BY id ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS salary
FROM monthly
WHERE month < last_month
ORDER BY id, month DESC`,
      tables: ["employee_months"],
      steps: [
        {
          title: "One row per employee-month",
          body: "The id repeats - one row per month worked - which is why this needs its own table.",
          clause: "FROM",
          line: 3,
          visual: [
            sourceTable(employeeMonths),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Mark the most recent month",
          body: "A window MAX over each id's rows finds the last month. That row is a running total's endpoint and must be excluded from the report.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT id, month, salary, MAX(month) OVER (PARTITION BY id) AS last_month FROM employee_months",
          visual: [
            table(["id","month","salary","last_month"], [
              [1,1,20,4],
              [1,2,30,4],
              [1,3,40,4],
              [1,4,60,4],
              [2,1,20,2],
              [2,2,30,2],
              [3,2,40,4],
              [3,3,60,4],
              [3,4,70,4],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Three-month rolling sum",
          body: "`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` adds the current salary and the two months before it - a frame, not just a partition. Employee 1 in month 3: 20 + 30 + 40 = 90.",
          clause: "SELECT",
          line: 1,
          check: "SELECT id, month, SUM(salary) OVER (PARTITION BY id ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS running FROM employee_months",
          visual: [
            table(["id","month","running"], [
              [1,1,20],
              [1,2,50],
              [1,3,90],
              [1,4,130],
              [2,1,20],
              [2,2,50],
              [3,2,40],
              [3,3,100],
              [3,4,170],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "SELECT"),
          ],
        },
        {
          title: "Drop the latest month and order",
          body: "Month 4 of employee 1 disappears; the rest is ordered newest first within each id.",
          clause: "ORDER BY",
          line: 6,
          check: "WITH monthly AS (SELECT id, month, salary, MAX(month) OVER (PARTITION BY id) AS last_month FROM employee_months) SELECT id, month, SUM(salary) OVER (PARTITION BY id ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS salary FROM monthly WHERE month < last_month ORDER BY id, month DESC",
          visual: [
            table(["id","month","salary"], [
              [1,3,90],
              [1,2,50],
              [1,1,20],
              [2,1,20],
              [3,3,100],
              [3,2,40],
            ], { label: "ORDER BY rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "ORDER BY"),
            {"kind":"answer","label":"answer","value":"7 rows","sub":"latest month per employee excluded"},
          ],
        },
      ],
      result: {
        columns: ["id","month","salary"],
        rows: [
          [1,3,90],
          [1,2,50],
          [1,1,20],
          [2,1,20],
          [3,3,100],
          [3,2,40],
        ],
      },
    },
    {
      id: "lc-585-investments-in-2016",
      num: 10,
      title: "Investments in 2016",
      prompt: "Report the sum of tiv_2016 for policies where: tiv_2015 also appears on another policy, and the (lat, lon) location is unique. Round to 2 decimals.",
      query: `SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016
FROM insurance
WHERE tiv_2015 IN (
    SELECT tiv_2015 FROM insurance GROUP BY tiv_2015 HAVING COUNT(*) > 1
)
AND (lat, lon) IN (
    SELECT lat, lon FROM insurance GROUP BY lat, lon HAVING COUNT(*) = 1
)`,
      tables: ["insurance"],
      steps: [
        {
          title: "One policy per row",
          body: "Each row is a policy with two TIV values and a location. Both conditions are about the whole table, not about this row alone.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(insurance),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "FROM"),
          ],
        },
        {
          title: "tiv_2015 values that repeat",
          body: "Group by the 2015 value: only 10 occurs more than once, so policies 1, 3 and 4 pass the first test.",
          clause: "GROUP BY",
          line: 3,
          check: "SELECT tiv_2015, COUNT(*) AS n FROM insurance GROUP BY tiv_2015",
          visual: [
            table(["tiv_2015","n"], [
              [10,3],
              [20,1],
              [30,1],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "Locations that are unique",
          body: "Group by (lat, lon): the pair (10, 20) is shared by two policies, every other location belongs to one policy only.",
          clause: "GROUP BY",
          line: 3,
          check: "SELECT lat, lon, COUNT(*) AS n FROM insurance GROUP BY lat, lon",
          visual: [
            table(["lat","lon","n"], [
              [10,20,2],
              [30,40,1],
              [40,50,1],
              [50,60,1],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "Both tests, then sum",
          body: "Policies 3 and 4 survive both: 15 + 20 = 35. The row-value `(lat, lon) IN (...)` compares the pair as a unit.",
          clause: "WHERE",
          line: 2,
          check: "SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016 FROM insurance WHERE tiv_2015 IN (SELECT tiv_2015 FROM insurance GROUP BY tiv_2015 HAVING COUNT(*) > 1) AND (lat, lon) IN (SELECT lat, lon FROM insurance GROUP BY lat, lon HAVING COUNT(*) = 1)",
          visual: [
            table(["tiv_2016"], [
              [35],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"35","sub":"tiv_2016 of policies 3 + 4"},
          ],
        },
      ],
      result: {
        columns: ["tiv_2016"],
        rows: [
          [35],
        ],
      },
    },
    {
      id: "lc-586-customer-placing-the-largest-number-of-orders",
      num: 11,
      title: "Customer Placing the Largest Number of Orders",
      prompt: "Report the customer id that placed the most orders (each order is one row).",
      query: `SELECT customer_id AS customer_number
FROM orders
GROUP BY customer_id
ORDER BY COUNT(*) DESC
LIMIT 1`,
      tables: ["orders"],
      steps: [
        {
          title: "One row per order",
          body: "The customer id repeats once per order - counting rows per customer gives the order count.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(orders),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "FROM"),
          ],
        },
        {
          title: "Count orders per customer",
          body: "GROUP BY customer_id collapses the orders: customer 2 has 2, everyone else at most 1.",
          clause: "GROUP BY",
          line: 2,
          check: "SELECT customer_id, COUNT(*) AS orders FROM orders GROUP BY customer_id",
          visual: [
            table(["customer_id","orders"], [
              [1,1],
              [2,2],
              [3,1],
              [4,1],
              [5,1],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "GROUP BY"),
          ],
        },
        {
          title: "Order by the count, take one",
          body: "ORDER BY COUNT(*) DESC puts the most active customer first; LIMIT 1 keeps just them.",
          clause: "LIMIT",
          line: 4,
          check: "SELECT customer_id AS customer_number FROM orders GROUP BY customer_id ORDER BY COUNT(*) DESC LIMIT 1",
          visual: [
            table(["customer_number"], [
              [2],
            ], { label: "LIMIT rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "LIMIT"),
            {"kind":"answer","label":"answer","value":"2","sub":"2 orders"},
          ],
        },
      ],
      result: {
        columns: ["customer_number"],
        rows: [
          [2],
        ],
      },
    },
    {
      id: "lc-596-classes-more-than-5-students",
      num: 12,
      title: "Classes More Than 5 Students",
      prompt: "Report every class that has at least 5 distinct students. A student may be enrolled in more than one class.",
      query: `SELECT class
FROM courses
GROUP BY class
HAVING COUNT(DISTINCT student) >= 5`,
      tables: ["courses"],
      steps: [
        {
          title: "One row per enrollment",
          body: "The pair (student, class) is one row; student A appears twice because they take both Math and Science.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(courses),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Why DISTINCT matters",
          body: "COUNT(*) counts rows, COUNT(DISTINCT student) counts people. For Science they differ: 3 rows but only 2 students (A also takes Math).",
          clause: "GROUP BY",
          line: 2,
          check: "SELECT class, COUNT(*) AS rows, COUNT(DISTINCT student) AS students FROM courses GROUP BY class",
          visual: [
            table(["class","rows","students"], [
              ["Math",5,5],
              ["Science",3,3],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "HAVING the threshold",
          body: "Math has 5 distinct students and passes; Science has 2 and does not.",
          clause: "HAVING",
          line: 3,
          check: "SELECT class FROM courses GROUP BY class HAVING COUNT(DISTINCT student) >= 5",
          visual: [
            table(["class"], [
              ["Math"],
            ], { label: "HAVING rows" }),
            pipeline(["FROM", "GROUP BY", "HAVING", "SELECT"], "HAVING"),
            {"kind":"answer","label":"answer","value":"Math","sub":"5 distinct students"},
          ],
        },
      ],
      result: {
        columns: ["class"],
        rows: [
          ["Math"],
        ],
      },
    },
    {
      id: "lc-601-human-traffic-of-stadium",
      num: 13,
      title: "Human Traffic of Stadium",
      prompt: "Report the stadium rows that are part of at least three consecutive ids, all with people >= 100. Return id, visit_date, people ordered by id.",
      query: `WITH busy AS (
    SELECT id, visit_date, people,
           id - ROW_NUMBER() OVER (ORDER BY id) AS grp
    FROM stadium
    WHERE people >= 100
)
SELECT id, visit_date, people
FROM busy
WHERE grp IN (SELECT grp FROM busy GROUP BY grp HAVING COUNT(*) >= 3)
ORDER BY id`,
      tables: ["stadium"],
      steps: [
        {
          title: "All stadium rows",
          body: "A row qualifies only if it is busy (people >= 100) and sits in a busy run of at least three consecutive ids.",
          clause: "FROM",
          line: 3,
          visual: [
            sourceTable(stadium),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Keep the busy rows",
          body: "Filtering first removes id 1 (10 people), id 4 (99) and id 9 (98), leaving ids 2, 3, 5, 6, 7, 8.",
          clause: "WHERE",
          line: 4,
          check: "SELECT id, visit_date, people FROM stadium WHERE people >= 100",
          visual: [
            table(["id","visit_date","people"], [
              [2,"2017-01-02",109],
              [3,"2017-01-03",150],
              [5,"2017-01-05",145],
              [6,"2017-01-06",1455],
              [7,"2017-01-07",199],
              [8,"2017-01-08",188],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"], "WHERE"),
          ],
        },
        {
          title: "id - ROW_NUMBER() marks runs",
          body: "For consecutive ids the row number grows by 1 too, so the difference is constant: 2-1 = 1 and 3-2 = 1 share grp 1; 5-3, 6-4, 7-5, 8-6 all give 2. Gaps in ids break the run - that is the classic gaps-and-islands trick.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT id, id - ROW_NUMBER() OVER (ORDER BY id) AS grp FROM stadium WHERE people >= 100",
          visual: [
            table(["id","grp"], [
              [2,1],
              [3,1],
              [5,2],
              [6,2],
              [7,2],
              [8,2],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Keep runs of length >= 3",
          body: "grp 1 has 2 rows (too short), grp 2 has 4 → ids 5-8 are reported.",
          clause: "HAVING",
          line: 8,
          check: "WITH busy AS (SELECT id, visit_date, people, id - ROW_NUMBER() OVER (ORDER BY id) AS grp FROM stadium WHERE people >= 100) SELECT id, visit_date, people FROM busy WHERE grp IN (SELECT grp FROM busy GROUP BY grp HAVING COUNT(*) >= 3) ORDER BY id",
          visual: [
            table(["id","visit_date","people"], [
              [5,"2017-01-05",145],
              [6,"2017-01-06",1455],
              [7,"2017-01-07",199],
              [8,"2017-01-08",188],
            ], { label: "HAVING rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"], "HAVING"),
            {"kind":"answer","label":"answer","value":"ids 5-8","sub":"a busy run of four days"},
          ],
        },
      ],
      result: {
        columns: ["id","visit_date","people"],
        rows: [
          [5,"2017-01-05",145],
          [6,"2017-01-06",1455],
          [7,"2017-01-07",199],
          [8,"2017-01-08",188],
        ],
      },
    },
    {
      id: "lc-603-consecutive-available-seats",
      num: 14,
      title: "Consecutive Available Seats",
      prompt: "Report the ids of free seats that have a free seat directly before or after them, ordered by id.",
      query: `SELECT seat_id
FROM (
    SELECT seat_id, free,
           LAG(free) OVER (ORDER BY seat_id) AS prev_free,
           LEAD(free) OVER (ORDER BY seat_id) AS next_free
    FROM cinema_seats
) AS t
WHERE free = 1 AND (prev_free = 1 OR next_free = 1)
ORDER BY seat_id`,
      tables: ["cinema_seats"],
      steps: [
        {
          title: "Seats with a free flag",
          body: "1 means available, 0 occupied. A seat qualifies if it is free and has a free neighbor.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(cinemaSeats),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Look at the previous and next row",
          body: "LAG and LEAD copy the neighbor values onto each row - no self-join needed. NULL appears at the two ends.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT seat_id, free, LAG(free) OVER (ORDER BY seat_id) AS prev_free, LEAD(free) OVER (ORDER BY seat_id) AS next_free FROM cinema_seats",
          visual: [
            table(["seat_id","free","prev_free","next_free"], [
              [1,1,null,0],
              [2,0,1,1],
              [3,1,0,1],
              [4,1,1,1],
              [5,1,1,0],
              [6,0,1,1],
              [7,1,0,1],
              [8,1,1,null],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Free and adjacent to a free seat",
          body: "Seat 7 has seat 6 (occupied) before it but seat 8 after → kept. Seat 1 is free but seat 2 is taken and there is no seat 0 → dropped.",
          clause: "WHERE",
          line: 7,
          check: "SELECT seat_id FROM (SELECT seat_id, free, LAG(free) OVER (ORDER BY seat_id) AS prev_free, LEAD(free) OVER (ORDER BY seat_id) AS next_free FROM cinema_seats) AS t WHERE free = 1 AND (prev_free = 1 OR next_free = 1) ORDER BY seat_id",
          visual: [
            table(["seat_id"], [
              [3],
              [4],
              [5],
              [7],
              [8],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "SELECT", "ORDER BY"], "WHERE"),
            {"kind":"answer","label":"answer","value":"3, 4, 5, 7, 8","sub":"free seats with a free neighbor"},
          ],
        },
      ],
      result: {
        columns: ["seat_id"],
        rows: [
          [3],
          [4],
          [5],
          [7],
          [8],
        ],
      },
    },
    {
      id: "lc-615-average-salary-departments-vs-company",
      num: 15,
      title: "Average Salary: Departments VS Company",
      prompt: "For each month and department, compare the department's average salary with the company's average for that month: 'higher', 'lower' or 'same'.",
      query: `SELECT d.pay_month, d.department_id,
       CASE WHEN d.dept_avg < c.company_avg THEN 'lower'
            WHEN d.dept_avg > c.company_avg THEN 'higher'
            ELSE 'same' END AS comparison
FROM (
    SELECT substr(s.pay_date, 1, 7) AS pay_month, e.departmentId AS department_id, AVG(s.amount) AS dept_avg
    FROM salary s
    JOIN employee e ON s.employee_id = e.id
    GROUP BY pay_month, department_id
) AS d
JOIN (
    SELECT substr(pay_date, 1, 7) AS pay_month, AVG(amount) AS company_avg
    FROM salary
    GROUP BY pay_month
) AS c ON d.pay_month = c.pay_month`,
      tables: ["salary","employee"],
      steps: [
        {
          title: "Payments and the people who earned them",
          body: "`salary` stores one payment per employee per month; `employee` knows each person's department. A payment must be joined to get its department.",
          clause: "FROM",
          line: 4,
          visual: [
            sourceTable(salary),
            sourceTable(employee),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Average per department and month",
          body: "`substr(pay_date, 1, 7)` turns '2017-03-31' into '2017-03'. Grouping by that and by department gives the department average for each month.",
          clause: "GROUP BY",
          line: 8,
          check: "SELECT substr(pay_date, 1, 7) AS pay_month, departmentId, AVG(amount) AS dept_avg FROM salary JOIN employee ON salary.employee_id = employee.id GROUP BY pay_month, departmentId",
          visual: [
            table(["pay_month","departmentId","dept_avg"], [
              ["2017-02",1,8000],
              ["2017-02",2,6500],
              ["2017-03",1,10500],
              ["2017-03",2,8000],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "Average per month for the whole company",
          body: "The same grouping without the department - one average per month to compare against.",
          clause: "GROUP BY",
          line: 8,
          check: "SELECT substr(pay_date, 1, 7) AS pay_month, AVG(amount) AS company_avg FROM salary GROUP BY pay_month",
          visual: [
            table(["pay_month","company_avg"], [
              ["2017-02",7000],
              ["2017-03",9250],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "Join the two averages and compare",
          body: "Both derived tables are joined on the month; CASE labels each department-month. In March IT averages 10500 vs the company's 9250 → higher, Sales 8000 → lower.",
          clause: "SELECT",
          line: 0,
          check: "SELECT d.pay_month, d.department_id, CASE WHEN d.dept_avg < c.company_avg THEN 'lower' WHEN d.dept_avg > c.company_avg THEN 'higher' ELSE 'same' END AS comparison FROM (SELECT substr(s.pay_date, 1, 7) AS pay_month, e.departmentId AS department_id, AVG(s.amount) AS dept_avg FROM salary s JOIN employee e ON s.employee_id = e.id GROUP BY pay_month, department_id) AS d JOIN (SELECT substr(pay_date, 1, 7) AS pay_month, AVG(amount) AS company_avg FROM salary GROUP BY pay_month) AS c ON d.pay_month = c.pay_month",
          visual: [
            table(["pay_month","department_id","comparison"], [
              ["2017-02",1,"higher"],
              ["2017-02",2,"lower"],
              ["2017-03",1,"higher"],
              ["2017-03",2,"lower"],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"4 rows","sub":"2 months × 2 departments"},
          ],
        },
      ],
      result: {
        columns: ["pay_month","department_id","comparison"],
        rows: [
          ["2017-02",1,"higher"],
          ["2017-02",2,"lower"],
          ["2017-03",1,"higher"],
          ["2017-03",2,"lower"],
        ],
      },
    },
    {
      id: "lc-618-students-report-by-geography",
      num: 16,
      title: "Students Report By Geography",
      prompt: "Pivot the student table so each row holds the next student of America, Asia and Europe - the three continents side by side.",
      query: `WITH ranked AS (
    SELECT name, continent,
           ROW_NUMBER() OVER (PARTITION BY continent ORDER BY name) AS rn
    FROM student
)
SELECT
    MAX(CASE WHEN continent = 'America' THEN name END) AS America,
    MAX(CASE WHEN continent = 'Asia' THEN name END) AS Asia,
    MAX(CASE WHEN continent = 'Europe' THEN name END) AS Europe
FROM ranked
GROUP BY rn
ORDER BY rn`,
      tables: ["student"],
      steps: [
        {
          title: "Long format: one student per row",
          body: "The pivot needs every student tagged with a continent; the names are the cells of the final grid.",
          clause: "FROM",
          line: 3,
          visual: [
            sourceTable(student),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Rank inside each continent",
          body: "ROW_NUMBER restarts per continent and orders by name. Equal ranks are what line the three lists up: rank 1 of America goes with rank 1 of Asia and Europe.",
          clause: "WINDOW",
          line: 0,
          check: "SELECT name, continent, ROW_NUMBER() OVER (PARTITION BY continent ORDER BY name) AS rn FROM student",
          visual: [
            table(["name","continent","rn"], [
              ["Jack","America",1],
              ["Jane","America",2],
              ["Leo","America",3],
              ["Ana","Asia",1],
              ["Ravi","Asia",2],
              ["Lucas","Europe",1],
              ["Mia","Europe",2],
            ], { label: "WINDOW rows" }),
          ],
        },
        {
          title: "Conditional aggregation pivots it",
          body: "Group by the rank; each CASE keeps only one continent's name per row and MAX returns it (there is at most one non-NULL per group). Missing entries stay NULL.",
          clause: "SELECT",
          line: 1,
          check: "WITH ranked AS (SELECT name, continent, ROW_NUMBER() OVER (PARTITION BY continent ORDER BY name) AS rn FROM student) SELECT MAX(CASE WHEN continent = 'America' THEN name END) AS America, MAX(CASE WHEN continent = 'Asia' THEN name END) AS Asia, MAX(CASE WHEN continent = 'Europe' THEN name END) AS Europe FROM ranked GROUP BY rn ORDER BY rn",
          visual: [
            table(["America","Asia","Europe"], [
              ["Jack","Ana","Lucas"],
              ["Jane","Ravi","Mia"],
              ["Leo",null,null],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY"], "SELECT"),
            {"kind":"answer","label":"answer","value":"3 rows","sub":"Jack/Ana/Lucas · Jane/Ravi/Mia · Leo"},
          ],
        },
      ],
      result: {
        columns: ["America","Asia","Europe"],
        rows: [
          ["Jack","Ana","Lucas"],
          ["Jane","Ravi","Mia"],
          ["Leo",null,null],
        ],
      },
    },
  ],
};
