import type { Lesson } from "../../lib/types";

export const richestCustomerWealth: Lesson = {
  question: 1672,
  statement:
    "You are given an `m × n` grid `accounts` where `accounts[i][j]` is the money customer `i` keeps in bank `j`. A customer's wealth is the sum of their row. Return the wealth of the richest customer.",
  example: {
    input: "accounts = [[1,2,3],[3,2,1]]",
    output: "6",
    explanation:
      "Customer 0 has 1 + 2 + 3 = 6 and customer 1 has 3 + 2 + 1 = 6, so the richest wealth is 6.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "nested-loops",
      name: "Nested loops",
      tagline: "Add each customer's row by hand, then keep the biggest total.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for row in accounts:",
        "    wealth = 0",
        "    for amount in row:",
        "        wealth += amount",
        "    best = max(best, wealth)",
        "return best",
      ],
      code: `def maximum_wealth(accounts):
    best = 0
    for row in accounts:
        wealth = 0
        for amount in row:
            wealth += amount
        best = max(best, wealth)
    return best`,
      steps: [
        {
          title: "The grid: customers × banks",
          body:
            "`accounts` is a grid: one row per customer, one column per bank. The job is to add every row and keep the largest total.\n\n`best` starts at 0 - before looking at anyone, the richest wealth is 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              caption: "row = customer, column = bank",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2 customers" },
                { name: "n", value: "3 banks" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Customer 0: wealth = 0",
          body:
            "Enter the first row and reset `wealth` to 0. The inner loop will now add every bank in this row, one cell at a time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "0", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add 1: wealth = 1",
          body:
            "The first bank holds 1, so `wealth = 0 + 1 = 1`.\n\nThe cell turns solid: that bank has been counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "1", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add 2: wealth = 3",
          body:
            "Next bank: `1 + 2 = 3`. The first cell stays marked as counted while the second one is being added.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "3", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add 3: wealth = 6",
          body:
            "Last bank of the row: `3 + 3 = 6`. Customer 0's total wealth is 6.\n\nNow the row is finished and can be compared with `best`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "6", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "New best: 6",
          body:
            "6 beats the old best of 0, so `best` becomes 6. Row 0 is done - all its cells are marked as counted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "best becomes 6",
            },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Customer 1: wealth = 0",
          body:
            "The outer loop moves to the second row and `wealth` resets to 0. `best` keeps its value - it only ever grows.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "0", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Add 3: wealth = 3",
          body: "First bank of row 1: `0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
              },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "3", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Add 2: wealth = 5",
          body: "Second bank: `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "visited",
                "1,1": "active",
              },
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "5", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Add 1: wealth = 6",
          body:
            "Last bank: `5 + 1 = 6`. Customer 1 is exactly as rich as customer 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "active",
              },
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "wealth", value: "6", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Tie - best stays 6",
          body:
            "`6 > 6` is False, so `max` keeps the old value. A tie changes nothing: we only care about the maximum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "6",
              result: "False",
              verdictText: "tie - best stays 6",
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Every row was added once, so the answer is `best = 6`. Work is proportional to the number of cells: m rows × n banks.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "row-sums",
      name: "Row sums + max",
      tagline: "Python's sum() adds a whole row at once - then max() keeps the biggest.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for row in accounts:",
        "    wealth = sum(row)",
        "    best = max(best, wealth)",
        "return best",
      ],
      code: `def maximum_wealth(accounts):
    best = 0
    for row in accounts:
        wealth = sum(row)
        best = max(best, wealth)
    return best`,
      steps: [
        {
          title: "One row, one sum",
          body:
            "The inner loop from the previous approach is exactly what `sum` does - so call it once per row instead of writing the loop.\n\n`best` still starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              caption: "each customer is summed in one call",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Row 0: sum([1, 2, 3]) = 6",
          body:
            "`sum` walks the row for us: `1 + 2 + 3 = 6`. All three cells of row 0 are the ones being added.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "calc",
              left: "sum([1, 2, 3])",
              op: "=",
              right: "1 + 2 + 3",
              result: "6",
            },
          ],
        },
        {
          title: "best = max(0, 6) = 6",
          body:
            "6 is bigger than the current best, so `best` becomes 6. Row 0 is done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "best becomes 6",
            },
          ],
        },
        {
          title: "Row 1: sum([3, 2, 1]) = 6",
          body:
            "Second customer: `3 + 2 + 1 = 6`. Same total, computed in one call.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            {
              kind: "calc",
              left: "sum([3, 2, 1])",
              op: "=",
              right: "3 + 2 + 1",
              result: "6",
            },
          ],
        },
        {
          title: "max(6, 6) - a tie",
          body:
            "`6 > 6` is False, so `best` stays 6. Both customers are equally rich.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "accounts",
              rows: [
                [1, 2, 3],
                [3, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "6",
              result: "False",
              verdictText: "tie - keep 6",
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Same answer, less code. In practice the whole function is one expression: `max(map(sum, accounts))`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "max(map(sum, accounts))" },
          ],
        },
      ],
    },
  ],
};
