import type { Lesson } from "../../lib/types";

export const averageSalary: Lesson = {
  question: 1491,
  statement:
    "You are given an array of unique integers `salary`, where `salary[i]` is the salary of employee `i`. Return the average salary of the employees after excluding the minimum and the maximum salary. Answers within `10⁻⁵` of the actual value are accepted.",
  example: {
    input: "salary = [4000, 3000, 1000, 2000]",
    output: "2500.00000",
    explanation:
      "The minimum is 1000 and the maximum is 4000. The remaining salaries average to (2000 + 3000) / 2 = 2500.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "sort-and-slice",
      name: "Sort + slice",
      tagline: "Sort once so the minimum and maximum sit at the ends, then average everything between them.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "salaries = sorted(salary)",
        "middle = salaries[1:-1]      # drop the min and the max",
        "return sum(middle) / len(middle)",
      ],
      code: `def average(salary):
    salaries = sorted(salary)
    middle = salaries[1:-1]
    return sum(middle) / len(middle)`,
      steps: [
        {
          title: "Sort: [1000, 2000, 3000, 4000]",
          body:
            "After sorting, the smallest salary is at index 0 and the largest at index n-1 - exactly the two values that must be excluded. `sorted` returns a new list, so the input is untouched.\n\n[4000, 3000, 1000, 2000] becomes [1000, 2000, 3000, 4000].",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "salary (input)",
              values: [4000, 3000, 1000, 2000],
              caption: "unsorted - the ends are not the min and max yet",
            },
            {
              kind: "array",
              label: "salaries (sorted)",
              values: [1000, 2000, 3000, 4000],
              states: { 0: "active", 3: "active" },
              caption: "the two ends are now the min and the max",
            },
          ],
        },
        {
          title: "Slice the ends off: [2000, 3000]",
          body:
            "`salaries[1:-1]` keeps everything except index 0 and the last index, so the minimum and maximum are gone. With n = 4 salaries, two remain.\n\nThe slice always has length n - 2 = 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "salaries",
              values: [1000, 2000, 3000, 4000],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "min", value: "1000", state: "muted" },
                { name: "max", value: "4000", state: "muted" },
                { name: "middle", value: "[2000, 3000]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sum the middle: 2000 + 3000",
          body:
            "Add the kept salaries: `2000 + 3000 = 5000`. `sum` walks the slice once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "middle",
              values: [2000, 3000],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "2000", op: "+", right: "3000", result: "5000" },
          ],
        },
        {
          title: "Divide: 5000 / 2 = 2500.0",
          body:
            "The average is the sum divided by how many salaries are left: `5000 / 2 = 2500.0`.\n\nPython's `/` always returns a float, which matches the expected 2500.00000.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "5000", op: "÷", right: "2", result: "2500.0" },
            { kind: "answer", label: "return", value: "2500.00000", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass: total, min, max",
      tagline: "Track the running sum and both extremes together - no sort, no copy, a single scan.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, lo, hi = 0, ∞, −∞",
        "for s in salary:",
        "    total += s",
        "    lo = min(lo, s)",
        "    hi = max(hi, s)",
        "return (total - lo - hi) / (len(salary) - 2)",
      ],
      code: `def average(salary):
    total, lo, hi = 0, float("inf"), float("-inf")
    for s in salary:
        total += s
        lo = min(lo, s)
        hi = max(hi, s)
    return (total - lo - hi) / (len(salary) - 2)`,
      steps: [
        {
          title: "Three numbers, no sorting",
          body:
            "One pass can track everything at once: the running sum, the smallest salary seen so far, and the largest. Start with `total = 0` and the extremes at infinity so the very first salary replaces both.\n\nNothing is copied and nothing is reordered.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              caption: "will be read left to right, once",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "lo", value: "∞" },
                { name: "hi", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "s = 4000",
          body:
            "First salary: `total = 0 + 4000 = 4000`. Both extremes were infinite, so `lo = min(∞, 4000) = 4000` and `hi = max(−∞, 4000) = 4000`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "4000", result: "4000" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "min(∞, 4000) = 4000" },
                { name: "hi", value: "max(−∞, 4000) = 4000" },
              ],
            },
          ],
        },
        {
          title: "s = 3000: a new minimum",
          body:
            "`total = 4000 + 3000 = 7000`. The minimum improves: `min(4000, 3000) = 3000`. The maximum stays 4000.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "calc", label: "total", left: "4000", op: "+", right: "3000", result: "7000" },
            { kind: "calc", label: "lo", left: "min(4000, 3000)", op: "=", right: "3000", result: "3000" },
          ],
        },
        {
          title: "s = 1000: minimum drops again",
          body:
            "`total = 7000 + 1000 = 8000`. Now `min(3000, 1000) = 1000`, while the maximum is still 4000.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            { kind: "calc", label: "total", left: "7000", op: "+", right: "1000", result: "8000" },
            { kind: "calc", label: "lo", left: "min(3000, 1000)", op: "=", right: "1000", result: "1000" },
          ],
        },
        {
          title: "s = 2000: ends unchanged",
          body:
            "`total = 8000 + 2000 = 10000`. This value is neither below 1000 nor above 4000, so `lo` and `hi` stay put - the loop is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "s", index: 3 }],
            },
            { kind: "calc", label: "total", left: "8000", op: "+", right: "2000", result: "10000" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1000" },
                { name: "hi", value: "4000" },
                { name: "hi = max(4000, 2000)", value: "4000" },
              ],
            },
          ],
        },
        {
          title: "Exclude the ends and divide",
          body:
            "Subtract the minimum and maximum from the total: `10000 - 1000 - 4000 = 5000` - the sum of the middle salaries. Divide by n - 2 = 2 to get `2500.0`.\n\nSame answer as sorting, but one pass and O(1) extra space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "salary",
              values: [4000, 3000, 1000, 2000],
              states: { 0: "out", 1: "found", 2: "out", 3: "found" },
              caption: "index 0 is the max, index 2 is the min",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10000" },
                { name: "lo", value: "1000" },
                { name: "hi", value: "4000" },
                { name: "n - 2", value: "2" },
              ],
            },
            { kind: "calc", left: "5000", op: "÷", right: "2", result: "2500.0" },
            { kind: "answer", label: "return", value: "2500.00000", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
