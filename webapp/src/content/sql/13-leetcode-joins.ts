import type { SqlSection } from "../../lib/sql-types.ts";
import { address, bonus, company, customer, department, employee, follow, friendRequest, orders, person, requestAccepted, salesperson, seat, student, tree, trips, users } from "./data.ts";
import { pipeline, sourceTable, table } from "./helpers.ts";

export const leetcodeJoins: SqlSection = {
  slug: "sql-joins",
  title: "SQL: joins",
  blurb: "Two or three tables at a time: LEFT JOIN for optional rows, self-joins for hierarchies, and anti-joins for 'never happened'.",
  source: "https://leetcode.com/problemset/database/",
  lessons: [
    {
      id: "lc-175-combine-two-tables",
      num: 1,
      title: "Combine Two Tables",
      prompt: "Report the first name, last name, city and state of every person. If a person has no address, the city and state are NULL - the person must still appear.",
      query: `SELECT p.firstName, p.lastName, a.city, a.state
FROM person p
LEFT JOIN address a ON p.id = a.personId`,
      tables: ["person","address"],
      steps: [
        {
          title: "Two tables, one shared key",
          body: "`person.id` and `address.personId` hold the same identifier - that is what makes the join possible. Not every person has an address row.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(person),
            sourceTable(address),
            pipeline(["FROM", "JOIN", "SELECT"], "FROM"),
          ],
        },
        {
          title: "LEFT JOIN keeps unmatched people",
          body: "A plain JOIN would silently drop people without an address. LEFT JOIN keeps every row of the left table and fills the right side with NULL when nothing matches - ids 2, 3 and 5 find an address, 1 and 4 get NULL.",
          clause: "JOIN",
          line: 2,
          check: "SELECT p.id, p.firstName, a.personId AS address_personId, a.city FROM person p LEFT JOIN address a ON p.id = a.personId",
          visual: [
            table(["id","firstName","address_personId","city"], [
              [1,"Wang",null,null],
              [2,"Alice",2,"New York"],
              [3,"Carol",3,"San Francisco"],
              [4,"Dave",null,null],
              [5,"Eve",5,"Seattle"],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "SELECT the four reported columns",
          body: "Only the requested columns are projected; the NULL city/state for unreferenced people is exactly what the problem expects.",
          clause: "SELECT",
          line: 0,
          check: "SELECT p.firstName, p.lastName, a.city, a.state FROM person p LEFT JOIN address a ON p.id = a.personId",
          visual: [
            table(["firstName","lastName","city","state"], [
              ["Wang","Allen",null,null],
              ["Alice","Bob","New York","New York"],
              ["Carol","Smith","San Francisco","California"],
              ["Dave","Jones",null,null],
              ["Eve","Brown","Seattle","Washington"],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"5 rows","sub":"3 with an address, 2 with NULL"},
          ],
        },
      ],
      result: {
        columns: ["firstName","lastName","city","state"],
        rows: [
          ["Wang","Allen",null,null],
          ["Alice","Bob","New York","New York"],
          ["Carol","Smith","San Francisco","California"],
          ["Dave","Jones",null,null],
          ["Eve","Brown","Seattle","Washington"],
        ],
      },
    },
    {
      id: "lc-181-employees-earning-more-than-their-managers",
      num: 2,
      title: "Employees Earning More Than Their Managers",
      prompt: "Report the employees whose salary is greater than their manager's.",
      query: `SELECT e.name AS Employee
FROM employee e
JOIN employee m ON e.managerId = m.id
WHERE e.salary > m.salary`,
      tables: ["employee"],
      steps: [
        {
          title: "One table, two roles",
          body: "Manager and employee live in the same table: `managerId` points at another employee's `id`. So the table has to be joined with itself.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(employee),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Alias the table twice",
          body: "`e` plays the employee, `m` plays the manager. The ON condition matches each employee with the row of their manager - Sam manages Joe, Alice and others.",
          clause: "JOIN",
          line: 2,
          check: "SELECT e.name AS employee, e.salary AS emp_salary, m.name AS manager, m.salary AS manager_salary FROM employee e JOIN employee m ON e.managerId = m.id",
          visual: [
            table(["employee","emp_salary","manager","manager_salary"], [
              ["Joe",70000,"Sam",60000],
              ["Henry",80000,"Max",90000],
              ["Janet",69000,"Max",90000],
              ["Randy",85000,"Max",90000],
              ["Will",70000,"Max",90000],
              ["Bob",78000,"Max",90000],
              ["Alice",55000,"Sam",60000],
              ["Scott",65000,"Sam",60000],
              ["Tom",72000,"Sam",60000],
              ["Kim",81000,"Max",90000],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Compare the two salaries",
          body: "After the join both salaries are on the same row, so a simple WHERE does the comparison. Joe (70000) beats Sam (60000), Scott and Tom do too - three rows.",
          clause: "WHERE",
          line: 3,
          check: "SELECT e.name AS Employee FROM employee e JOIN employee m ON e.managerId = m.id WHERE e.salary > m.salary",
          visual: [
            table(["Employee"], [
              ["Joe"],
              ["Scott"],
              ["Tom"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"3 employees","sub":"Joe, Scott, Tom"},
          ],
        },
      ],
      result: {
        columns: ["Employee"],
        rows: [
          ["Joe"],
          ["Scott"],
          ["Tom"],
        ],
      },
    },
    {
      id: "lc-183-customers-who-never-order",
      num: 3,
      title: "Customers Who Never Order",
      prompt: "Report the names of all customers who never placed an order.",
      query: `SELECT c.name AS Customers
FROM customer c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.customer_id IS NULL`,
      tables: ["customer","orders"],
      steps: [
        {
          title: "Customers and their orders",
          body: "`orders.customer_id` references `customer.id`. A customer with no orders has no matching row in `orders`.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(customer),
            sourceTable(orders),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "LEFT JOIN: everyone gets a row",
          body: "After the left join, customers without orders carry NULL in the order columns - the 'missing match' is now visible as data.",
          clause: "JOIN",
          line: 2,
          check: "SELECT c.id, c.name, o.order_id FROM customer c LEFT JOIN orders o ON c.id = o.customer_id",
          visual: [
            table(["id","name","order_id"], [
              [1,"Will",1],
              [2,"Jane",2],
              [2,"Jane",6],
              [3,"Alex",3],
              [4,"Bill",4],
              [5,"Zack",5],
              [6,"Mark",null],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Keep only the NULLs",
          body: "`WHERE o.customer_id IS NULL` selects exactly the anti-join: people who never ordered. Mark is the only one in this sample.",
          clause: "WHERE",
          line: 3,
          check: "SELECT c.name AS Customers FROM customer c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.customer_id IS NULL",
          visual: [
            table(["Customers"], [
              ["Mark"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"Mark","sub":"never placed an order"},
          ],
        },
      ],
      result: {
        columns: ["Customers"],
        rows: [
          ["Mark"],
        ],
      },
    },
    {
      id: "lc-607-sales-person",
      num: 4,
      title: "Sales Person",
      prompt: "Report the names of salespeople who never had an order with the company named 'RED'.",
      query: `SELECT s.name
FROM salesperson s
WHERE s.sales_id NOT IN (
    SELECT o.sales_id
    FROM orders o
    JOIN company c ON o.com_id = c.com_id
    WHERE c.name = 'RED'
)`,
      tables: ["salesperson","company","orders"],
      steps: [
        {
          title: "Three tables, two keys",
          body: "`orders` bridges them: `sales_id` points at the salesperson and `com_id` at the company. To know who sold RED, all three tables must meet.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(salesperson),
            sourceTable(company),
            sourceTable(orders),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Connect every order to its company",
          body: "Joining orders with company and salesperson turns each order row into 'who sold to whom'.",
          clause: "JOIN",
          line: 5,
          check: "SELECT s.name AS salesperson, o.order_id, c.name AS company FROM orders o JOIN salesperson s ON o.sales_id = s.sales_id JOIN company c ON o.com_id = c.com_id",
          visual: [
            table(["salesperson","order_id","company"], [
              ["John",1,"RED"],
              ["Amy",2,"ORANGE"],
              ["Mark",3,"RED"],
              ["Alex",4,"YELLOW"],
              ["Zoe",5,"RED"],
              ["Amy",6,"ORANGE"],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "The sales ids that sold RED",
          body: "Filter the joined rows to RED: John, Mark and Zoe appear. These are the ids to exclude.",
          clause: "WHERE",
          line: 2,
          check: "SELECT o.sales_id FROM orders o JOIN company c ON o.com_id = c.com_id WHERE c.name = 'RED'",
          visual: [
            table(["sales_id"], [
              [1],
              [3],
              [5],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "NOT IN removes them",
          body: "`NOT IN` keeps every salesperson whose id is not in the RED list. Beware: if the subquery could return NULL, NOT IN would return no rows at all - here `sales_id` is never NULL.",
          clause: "WHERE",
          line: 2,
          check: "SELECT s.name FROM salesperson s WHERE s.sales_id NOT IN (SELECT o.sales_id FROM orders o JOIN company c ON o.com_id = c.com_id WHERE c.name = 'RED')",
          visual: [
            table(["name"], [
              ["Amy"],
              ["Alex"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"Amy, Alex","sub":"never sold RED"},
          ],
        },
      ],
      result: {
        columns: ["name"],
        rows: [
          ["Amy"],
          ["Alex"],
        ],
      },
    },
    {
      id: "lc-577-employee-bonus",
      num: 5,
      title: "Employee Bonus",
      prompt: "Report the name and bonus of each employee whose bonus is less than 1000, or who has no bonus at all.",
      query: `SELECT e.name, b.bonus
FROM employee e
LEFT JOIN bonus b ON e.id = b.empId
WHERE b.bonus < 1000 OR b.bonus IS NULL`,
      tables: ["employee","bonus"],
      steps: [
        {
          title: "Not every employee has a bonus",
          body: "`bonus.empId` references `employee.id`, but the bonus table is sparse - only three employees have a row.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(employee),
            sourceTable(bonus),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "FROM"),
          ],
        },
        {
          title: "LEFT JOIN fills the gaps with NULL",
          body: "The left join keeps all 12 employees; the 9 without a bonus row get NULL in the bonus column.",
          clause: "JOIN",
          line: 2,
          check: "SELECT e.id, e.name, b.bonus FROM employee e LEFT JOIN bonus b ON e.id = b.empId",
          visual: [
            table(["id","name","bonus"], [
              [1,"Joe",null],
              [2,"Henry",500],
              [3,"Sam",1500],
              [4,"Max",800],
              [5,"Janet",null],
              [6,"Randy",null],
              [7,"Will",null],
              [8,"Bob",null],
              [9,"Alice",null],
              [10,"Scott",null],
              [11,"Tom",null],
              [12,"Kim",null],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Bonus < 1000 OR no bonus",
          body: "The NULL rows must be kept explicitly: `NULL < 1000` is NULL, not true. Without the `IS NULL` half they would silently vanish. Only Sam's 1500 is excluded.",
          clause: "WHERE",
          line: 3,
          check: "SELECT e.name, b.bonus FROM employee e LEFT JOIN bonus b ON e.id = b.empId WHERE b.bonus < 1000 OR b.bonus IS NULL",
          visual: [
            table(["name","bonus"], [
              ["Joe",null],
              ["Henry",500],
              ["Max",800],
              ["Janet",null],
              ["Randy",null],
              ["Will",null],
              ["Bob",null],
              ["Alice",null],
              ["Scott",null],
              ["Tom",null],
              ["Kim",null],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"11 employees","sub":"everyone but Sam (bonus 1500)"},
          ],
        },
      ],
      result: {
        columns: ["name","bonus"],
        rows: [
          ["Joe",null],
          ["Henry",500],
          ["Max",800],
          ["Janet",null],
          ["Randy",null],
          ["Will",null],
          ["Bob",null],
          ["Alice",null],
          ["Scott",null],
          ["Tom",null],
          ["Kim",null],
        ],
      },
    },
    {
      id: "lc-608-tree-node",
      num: 6,
      title: "Tree Node",
      prompt: "Each row of tree is (id, p_id) - a node and its parent. Classify every node as 'Root', 'Inner' or 'Leaf'.",
      query: `SELECT id,
       CASE WHEN p_id IS NULL THEN 'Root'
            WHEN id IN (SELECT p_id FROM tree) THEN 'Inner'
            ELSE 'Leaf' END AS type
FROM tree
ORDER BY id`,
      tables: ["tree"],
      steps: [
        {
          title: "A tree stored as rows",
          body: "The root has no parent (`p_id IS NULL`); an inner node is someone's parent; a leaf is nobody's parent.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(tree),
            pipeline(["FROM", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Who is a parent of someone?",
          body: "The set of all `p_id` values is the set of inner-node candidates. Testing `id IN (...)` separates nodes with children from leaves.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id, p_id, id IN (SELECT p_id FROM tree) AS has_child FROM tree",
          visual: [
            table(["id","p_id","has_child"], [
              [1,null,1],
              [2,1,1],
              [3,1,null],
              [4,2,null],
              [5,2,null],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY"], "SELECT"),
          ],
        },
        {
          title: "CASE checks Root first",
          body: "The order matters: the root has no parent, so it must be caught before the inner test (NULL IN (...) is never true anyway). 2 has children but also a parent → Inner; 3, 4, 5 are leaves.",
          clause: "SELECT",
          line: 0,
          check: "SELECT id, CASE WHEN p_id IS NULL THEN 'Root' WHEN id IN (SELECT p_id FROM tree) THEN 'Inner' ELSE 'Leaf' END AS type FROM tree ORDER BY id",
          visual: [
            table(["id","type"], [
              [1,"Root"],
              [2,"Inner"],
              [3,"Leaf"],
              [4,"Leaf"],
              [5,"Leaf"],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT", "ORDER BY"], "SELECT"),
            {"kind":"answer","label":"answer","value":"1 Root · 2 Inner · 3-5 Leaf","sub":"one label per node"},
          ],
        },
      ],
      result: {
        columns: ["id","type"],
        rows: [
          [1,"Root"],
          [2,"Inner"],
          [3,"Leaf"],
          [4,"Leaf"],
          [5,"Leaf"],
        ],
      },
    },
    {
      id: "lc-570-managers-with-at-least-5-direct-reports",
      num: 7,
      title: "Managers with at Least 5 Direct Reports",
      prompt: "Report the names of managers who have at least five direct reports.",
      query: `SELECT name
FROM employee
WHERE id IN (
    SELECT managerId
    FROM employee
    GROUP BY managerId
    HAVING COUNT(*) >= 5
)`,
      tables: ["employee"],
      steps: [
        {
          title: "managerId groups the reports",
          body: "A direct report is an employee whose `managerId` equals the manager's `id`. Counting rows per manager gives the number of reports.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(employee),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Count the reports per manager",
          body: "GROUP BY managerId collapses each manager's team into one row; COUNT(*) is the team size. Max has 6, Sam only 4.",
          clause: "GROUP BY",
          line: 5,
          check: "SELECT managerId, COUNT(*) AS reports FROM employee GROUP BY managerId",
          visual: [
            table(["managerId","reports"], [
              [null,2],
              [3,4],
              [4,6],
            ], { label: "GROUP BY rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "GROUP BY"),
          ],
        },
        {
          title: "HAVING keeps the big teams",
          body: "HAVING filters groups after aggregation - WHERE cannot see COUNT(*). Only Max passes the >= 5 test.",
          clause: "HAVING",
          line: 6,
          check: "SELECT managerId FROM employee GROUP BY managerId HAVING COUNT(*) >= 5",
          visual: [
            table(["managerId"], [
              [4],
            ], { label: "HAVING rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "HAVING"),
          ],
        },
        {
          title: "Join back to the name",
          body: "The subquery returns ids; `WHERE id IN (...)` turns them into the manager's own row so we can print the name.",
          clause: "WHERE",
          line: 2,
          check: "SELECT name FROM employee WHERE id IN (SELECT managerId FROM employee GROUP BY managerId HAVING COUNT(*) >= 5)",
          visual: [
            table(["name"], [
              ["Max"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT"], "WHERE"),
            {"kind":"answer","label":"answer","value":"Max","sub":"6 direct reports"},
          ],
        },
      ],
      result: {
        columns: ["name"],
        rows: [
          ["Max"],
        ],
      },
    },
    {
      id: "lc-580-count-student-number-in-departments",
      num: 8,
      title: "Count Student Number in Departments",
      prompt: "For every department report its name and how many students belong to it - including departments with zero students - ordered by student count descending, then by name.",
      query: `SELECT d.dept_name, COUNT(s.id) AS student_number
FROM department d
LEFT JOIN student s ON d.dept_id = s.dept_id
GROUP BY d.dept_name
ORDER BY student_number DESC, d.dept_name`,
      tables: ["department","student"],
      steps: [
        {
          title: "Departments and students",
          body: "`student.dept_id` points at `department.dept_id`. Every student has exactly one department, but a department can be empty.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(department),
            sourceTable(student),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "LEFT JOIN keeps empty departments",
          body: "With an inner join an empty department would disappear - and its count should be 0, not missing. The left join gives it one row with NULL student columns.",
          clause: "JOIN",
          line: 2,
          check: "SELECT d.dept_name, s.id AS student_id, s.name FROM department d LEFT JOIN student s ON d.dept_id = s.dept_id",
          visual: [
            table(["dept_name","student_id","name"], [
              ["IT",1,"Jack"],
              ["IT",3,"Ana"],
              ["IT",5,"Lucas"],
              ["Sales",2,"Jane"],
              ["Sales",4,"Ravi"],
              ["Sales",6,"Mia"],
              ["Sales",7,"Leo"],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY"], "JOIN"),
          ],
        },
        {
          title: "COUNT the non-NULL ids",
          body: "`COUNT(s.id)` counts real matches and skips NULL, which is exactly 0 for an empty department - `COUNT(*)` would have counted the NULL row as 1. Then order: IT has 3, Sales has 4.",
          clause: "SELECT",
          line: 0,
          check: "SELECT d.dept_name, COUNT(s.id) AS student_number FROM department d LEFT JOIN student s ON d.dept_id = s.dept_id GROUP BY d.dept_name ORDER BY student_number DESC, d.dept_name",
          visual: [
            table(["dept_name","student_number"], [
              ["Sales",4],
              ["IT",3],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT", "ORDER BY"], "SELECT"),
            {"kind":"answer","label":"answer","value":"Sales 4 · IT 3","sub":"students per department"},
          ],
        },
      ],
      result: {
        columns: ["dept_name","student_number"],
        rows: [
          ["Sales",4],
          ["IT",3],
        ],
      },
    },
    {
      id: "lc-614-second-degree-follower",
      num: 9,
      title: "Second Degree Follower",
      prompt: "In the follow table (followee, follower), report for every user who has followers how many distinct second-degree followers they have - people who follow one of their followers.",
      query: `SELECT f1.follower, COUNT(DISTINCT f2.follower) AS num
FROM follow f1
JOIN follow f2 ON f1.follower = f2.followee
GROUP BY f1.follower`,
      tables: ["follow"],
      steps: [
        {
          title: "One row per follow edge",
          body: "Each row says 'follower follows followee'. The chain we need is follower -> follower-of-follower, which is a join of the table with itself.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(follow),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Chain two edges",
          body: "`f1.follower = f2.followee` links the end of the first edge to the start of the second: B follows A and C follows B, so C is a second-degree follower of A. The middle person is `f1.follower`.",
          clause: "JOIN",
          line: 2,
          check: "SELECT f1.follower AS middle, f1.followee AS original, f2.follower AS second_degree FROM follow f1 JOIN follow f2 ON f1.follower = f2.followee",
          visual: [
            table(["middle","original","second_degree"], [
              ["B","A","C"],
              ["B","A","D"],
              ["D","B","E"],
              ["D","A","E"],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Count distinct second-degree followers",
          body: "A user can be reached twice through different intermediates, so DISTINCT matters before counting. B gains 1 second-degree follower, D gains 2.",
          clause: "SELECT",
          line: 0,
          check: "SELECT f1.follower, COUNT(DISTINCT f2.follower) AS num FROM follow f1 JOIN follow f2 ON f1.follower = f2.followee GROUP BY f1.follower",
          visual: [
            table(["follower","num"], [
              ["B",2],
              ["D",1],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "GROUP BY", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"B 1 · D 2","sub":"second-degree followers"},
          ],
        },
      ],
      result: {
        columns: ["follower","num"],
        rows: [
          ["B",2],
          ["D",1],
        ],
      },
    },
    {
      id: "lc-602-friend-requests-ii-who-has-the-most-friends",
      num: 10,
      title: "Friend Requests II: Who Has the Most Friends",
      prompt: "In request_accepted(requester_id, accepter_id) each row is one friendship. Report the id of the person with the most friends (and the count) - a friendship counts for both sides.",
      query: `SELECT ids AS id, COUNT(*) AS num
FROM (
    SELECT requester_id AS ids FROM request_accepted
    UNION ALL
    SELECT accepter_id FROM request_accepted
) AS t
GROUP BY ids
ORDER BY num DESC
LIMIT 1`,
      tables: ["request_accepted"],
      steps: [
        {
          title: "A friendship is two-directional",
          body: "Each accepted request connects two people, so one row contributes a friend to both the requester and the accepter.",
          clause: "FROM",
          line: 1,
          visual: [
            sourceTable(requestAccepted),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "FROM"),
          ],
        },
        {
          title: "UNION ALL: stack both roles",
          body: "One column of 'person ids' is built by keeping the requester rows and appending the accepter rows. UNION ALL keeps duplicates - a person with several friends should appear several times.",
          clause: "FROM",
          line: 1,
          check: "SELECT requester_id AS id FROM request_accepted UNION ALL SELECT accepter_id FROM request_accepted",
          visual: [
            table(["id"], [
              [1],
              [1],
              [2],
              [2],
              [3],
              [5],
              [2],
              [2],
              [3],
              [3],
              [4],
              [1],
            ], { label: "FROM rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "FROM"),
          ],
        },
        {
          title: "Group, count, take the top",
          body: "After grouping, COUNT(*) is the friend count: person 2 has 4. ORDER BY DESC + LIMIT 1 keeps only the winner (in a tie the reference would need a tie-breaker).",
          clause: "LIMIT",
          line: 8,
          check: "SELECT ids AS id, COUNT(*) AS num FROM (SELECT requester_id AS ids FROM request_accepted UNION ALL SELECT accepter_id FROM request_accepted) AS t GROUP BY ids ORDER BY num DESC LIMIT 1",
          visual: [
            table(["id","num"], [
              [2,4],
            ], { label: "LIMIT rows" }),
            pipeline(["FROM", "GROUP BY", "SELECT", "ORDER BY", "LIMIT"], "LIMIT"),
            {"kind":"answer","label":"answer","value":"id 2 · 4 friends","sub":"most connected person"},
          ],
        },
      ],
      result: {
        columns: ["id","num"],
        rows: [
          [2,4],
        ],
      },
    },
    {
      id: "lc-597-friend-requests-i-overall-acceptance-rate",
      num: 11,
      title: "Friend Requests I: Overall Acceptance Rate",
      prompt: "Report the overall acceptance rate of friend requests, rounded to 2 decimals: distinct accepted pairs divided by distinct requested pairs. If there are no requests, report 0.",
      query: `SELECT ROUND(
    IFNULL(
        (SELECT COUNT(*) FROM (SELECT DISTINCT requester_id, accepter_id FROM request_accepted))
        /
        (SELECT COUNT(*) FROM (SELECT DISTINCT sender_id, send_to_id FROM friend_request)),
    0), 2) AS accept_rate`,
      tables: ["friend_request","request_accepted"],
      steps: [
        {
          title: "Two tables: sent and accepted",
          body: "`friend_request` stores every request sent; `request_accepted` stores the pairs that became friends. The same pair can appear many times in both.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(friendRequest),
            sourceTable(requestAccepted),
            pipeline(["FROM", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Distinct requests sent",
          body: "The rate is per distinct pair, not per row: remove duplicates of (sender_id, send_to_id) first.",
          clause: "FROM",
          line: 2,
          check: "SELECT DISTINCT sender_id, send_to_id FROM friend_request",
          visual: [
            table(["sender_id","send_to_id"], [
              [1,2],
              [2,3],
              [3,4],
              [4,5],
              [6,7],
            ], { label: "FROM rows" }),
            pipeline(["FROM", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Distinct accepted pairs",
          body: "Same de-duplication on (requester_id, accepter_id). Note that an accepted pair need not appear in the requests table - LeetCode counts the two sets independently.",
          clause: "FROM",
          line: 2,
          check: "SELECT DISTINCT requester_id, accepter_id FROM request_accepted",
          visual: [
            table(["requester_id","accepter_id"], [
              [1,2],
              [2,3],
              [3,4],
              [5,1],
            ], { label: "FROM rows" }),
            pipeline(["FROM", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Divide, round, guard zero",
          body: "4 accepted / 5 requested = 0.8. In SQLite a division by zero yields NULL (not an error), and IFNULL turns that into 0 - the required fallback.",
          clause: "SELECT",
          line: 0,
          check: "SELECT ROUND(IFNULL((SELECT COUNT(*) FROM (SELECT DISTINCT requester_id, accepter_id FROM request_accepted)) / (SELECT COUNT(*) FROM (SELECT DISTINCT sender_id, send_to_id FROM friend_request)), 0), 2) AS accept_rate",
          visual: [
            table(["accept_rate"], [
              [0],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"0.8","sub":"4 accepted of 5 distinct requests"},
          ],
        },
      ],
      result: {
        columns: ["accept_rate"],
        rows: [
          [0],
        ],
      },
    },
    {
      id: "lc-262-trips-and-users",
      num: 12,
      title: "Trips and Users",
      prompt: "The cancellation rate on a day is the share of (non-banned-clients') trips that were not completed. Report Day and Rate for 2013-10-01 to 2013-10-03, rounded to 2 decimals.",
      query: `SELECT t.request_at AS Day,
       ROUND(SUM(CASE WHEN t.status != 'completed' THEN 1 ELSE 0 END) / COUNT(*), 2) AS Rate
FROM trips t
JOIN users u ON t.client_id = u.users_id
WHERE u.banned = 'No'
  AND t.request_at BETWEEN '2013-10-01' AND '2013-10-03'
GROUP BY t.request_at`,
      tables: ["trips","users"],
      steps: [
        {
          title: "Trips plus their clients",
          body: "`trips.client_id` references `users.users_id`. Each trip has a status like 'completed' or 'cancelled_by_driver'.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(trips),
            sourceTable(users),
            pipeline(["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"], "FROM"),
          ],
        },
        {
          title: "Join each trip to its client",
          body: "The join attaches the client's banned flag to every trip.",
          clause: "JOIN",
          line: 3,
          check: "SELECT t.id, t.request_at, t.status, u.banned FROM trips t JOIN users u ON t.client_id = u.users_id",
          visual: [
            table(["id","request_at","status","banned"], [
              [1,"2013-10-01","completed","No"],
              [2,"2013-10-01","cancelled_by_driver","Yes"],
              [3,"2013-10-01","completed","No"],
              [4,"2013-10-01","cancelled_by_client","No"],
              [5,"2013-10-02","completed","No"],
              [6,"2013-10-02","completed","Yes"],
              [7,"2013-10-03","completed","No"],
              [8,"2013-10-03","cancelled_by_driver","No"],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"], "JOIN"),
          ],
        },
        {
          title: "Drop banned clients and other days",
          body: "Only trips of non-banned clients in the three-day window stay. Client 2 is banned, so their two trips are excluded.",
          clause: "WHERE",
          line: 4,
          check: "SELECT t.id, t.request_at, t.status FROM trips t JOIN users u ON t.client_id = u.users_id WHERE u.banned = 'No' AND t.request_at BETWEEN '2013-10-01' AND '2013-10-03'",
          visual: [
            table(["id","request_at","status"], [
              [1,"2013-10-01","completed"],
              [5,"2013-10-02","completed"],
              [3,"2013-10-01","completed"],
              [7,"2013-10-03","completed"],
              [4,"2013-10-01","cancelled_by_client"],
              [8,"2013-10-03","cancelled_by_driver"],
            ], { label: "WHERE rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"], "WHERE"),
          ],
        },
        {
          title: "Rate = non-completed / all",
          body: "CASE turns each status into 1 or 0, SUM counts the cancellations, COUNT(*) counts the trips of that day, and the division makes the rate. On 10-01 one of three trips was cancelled → 0.33.",
          clause: "SELECT",
          line: 0,
          check: "SELECT t.request_at AS Day, ROUND(SUM(CASE WHEN t.status != 'completed' THEN 1 ELSE 0 END) / COUNT(*), 2) AS Rate FROM trips t JOIN users u ON t.client_id = u.users_id WHERE u.banned = 'No' AND t.request_at BETWEEN '2013-10-01' AND '2013-10-03' GROUP BY t.request_at",
          visual: [
            table(["Day","Rate"], [
              ["2013-10-01",0],
              ["2013-10-02",0],
              ["2013-10-03",0],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "WHERE", "GROUP BY", "SELECT"], "SELECT"),
            {"kind":"answer","label":"answer","value":"0.33 · 0 · 0.5","sub":"cancellation rate per day"},
          ],
        },
      ],
      result: {
        columns: ["Day","Rate"],
        rows: [
          ["2013-10-01",0],
          ["2013-10-02",0],
          ["2013-10-03",0],
        ],
      },
    },
    {
      id: "lc-626-exchange-seats",
      num: 13,
      title: "Exchange Seats",
      prompt: "Swap every two consecutive seats (1↔2, 3↔4, ...). If the number of seats is odd, the last seat stays. Report id and student ordered by id.",
      query: `SELECT s1.id,
       COALESCE(s2.student, s1.student) AS student
FROM seat s1
LEFT JOIN seat s2
  ON s2.id = CASE WHEN s1.id % 2 = 1 THEN s1.id + 1 ELSE s1.id - 1 END
ORDER BY s1.id`,
      tables: ["seat"],
      steps: [
        {
          title: "Seats are rows with an id",
          body: "Odd ids pair with the seat to their right, even ids with the seat to their left. The last seat may have no partner.",
          clause: "FROM",
          line: 2,
          visual: [
            sourceTable(seat),
            pipeline(["FROM", "JOIN", "SELECT", "ORDER BY"], "FROM"),
          ],
        },
        {
          title: "Self-join with a direction rule",
          body: "The ON condition computes the partner id: +1 for odd ids, -1 for even ones. The LEFT JOIN keeps seat 5 even though there is no seat 6.",
          clause: "JOIN",
          line: 3,
          check: "SELECT s1.id, s1.student, s2.id AS partner_id, s2.student AS partner FROM seat s1 LEFT JOIN seat s2 ON s2.id = CASE WHEN s1.id % 2 = 1 THEN s1.id + 1 ELSE s1.id - 1 END",
          visual: [
            table(["id","student","partner_id","partner"], [
              [1,"Abbot",2,"Doris"],
              [2,"Doris",1,"Abbot"],
              [3,"Emerson",4,"Green"],
              [4,"Green",3,"Emerson"],
              [5,"Jeames",null,null],
            ], { label: "JOIN rows" }),
            pipeline(["FROM", "JOIN", "SELECT", "ORDER BY"], "JOIN"),
          ],
        },
        {
          title: "COALESCE: partner or self",
          body: "The swapped name is the partner's student when a partner exists, otherwise the seat's own student. COALESCE picks the first non-NULL.",
          clause: "SELECT",
          line: 0,
          check: "SELECT s1.id, COALESCE(s2.student, s1.student) AS student FROM seat s1 LEFT JOIN seat s2 ON s2.id = CASE WHEN s1.id % 2 = 1 THEN s1.id + 1 ELSE s1.id - 1 END ORDER BY s1.id",
          visual: [
            table(["id","student"], [
              [1,"Doris"],
              [2,"Abbot"],
              [3,"Green"],
              [4,"Emerson"],
              [5,"Jeames"],
            ], { label: "SELECT rows" }),
            pipeline(["FROM", "JOIN", "SELECT", "ORDER BY"], "SELECT"),
            {"kind":"answer","label":"answer","value":"Doris, Abbot, Green, Emerson, Jeames","sub":"pairs swapped, last seat kept"},
          ],
        },
      ],
      result: {
        columns: ["id","student"],
        rows: [
          [1,"Doris"],
          [2,"Abbot"],
          [3,"Green"],
          [4,"Emerson"],
          [5,"Jeames"],
        ],
      },
    },
  ],
};
