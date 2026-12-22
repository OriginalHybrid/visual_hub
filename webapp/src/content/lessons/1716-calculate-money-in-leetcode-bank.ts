import type { Lesson } from "../../lib/types";

export const calculateMoneyInLeetcodeBank: Lesson = {
  question: 1716,
  statement:
    "Hercy deposits money in the Leetcode bank every day. On the first Monday he deposits `$1`, and each following day he deposits `$1` more than the day before. Every Monday a new week starts, and that Monday's deposit is `$1` more than the previous Monday's. Given the number of days `n`, return the total amount of money in the bank at the end of the `n`-th day.",
  example: {
    input: "n = 4",
    output: "10",
    explanation: "The four deposits are 1, 2, 3, 4 → 1 + 2 + 3 + 4 = 10.",
  },
  tags: ["Math", "Simulation"],
  approaches: [
    {
      id: "day-by-day",
      name: "Day-by-day simulation",
      tagline: "Walk every day, compute its deposit from the week and day index, and add it to a running total.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(n):",
        "    deposit = i // 7 + i % 7 + 1",
        "    total += deposit",
        "return total",
      ],
      code: `def total_money(n):
    total = 0
    for i in range(n):
        deposit = i // 7 + i % 7 + 1
        total += deposit
    return total`,
      steps: [
        {
          title: "Set up a running total",
          body:
            "Number the days `i = 0 .. n-1`. For each day, `i // 7` counts the full weeks already behind us and `i % 7` is the day inside the current week, so `deposit = i // 7 + i % 7 + 1`.\n\nWe trace the first official example, `n = 4` - four days, so `i` will run 0, 1, 2, 3. Start with `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["?", "?", "?", "?"],
              indexLabels: ["day 1", "day 2", "day 3", "day 4"],
              caption: "one cell per day - filled as the loop runs",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 → deposit 1",
          body:
            "The first day is a Monday: `0 // 7 = 0` full weeks and `0 % 7 = 0` days into the week. So `deposit = 0 + 0 + 1 = 1`.\n\nWe only compute the deposit here - `total` is not touched until the next line runs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["1", "?", "?", "?"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "deposit = week + day + 1",
              left: "0 + 0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "total = 0 + 1 → 1",
          body:
            "Add the deposit to the running total: `0 + 1 = 1`. Day 1 is finished, so its cell stays filled in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "total += deposit",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "array",
              label: "deposits",
              values: ["1", "?", "?", "?"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "i = 1 → deposit 2",
          body:
            "Still week 0 (`1 // 7 = 0`), and it is the second day of that week (`1 % 7 = 1`): `deposit = 0 + 1 + 1 = 2`.\n\nDuring the whole first week the deposit is simply `i + 1` - the `//7` and `%7` parts only start to matter from day 8.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "?", "?"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "deposit = week + day + 1",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "total = 1 + 2 → 3",
          body: "`1 + 2 = 3`. Two days done, three dollars in the bank.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "total += deposit", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "?", "?"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "i = 2 → deposit 3",
          body:
            "`2 // 7 = 0` and `2 % 7 = 2`, so `deposit = 0 + 2 + 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "3", "?"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "deposit = week + day + 1",
              left: "0 + 2",
              op: "+",
              right: "1",
              result: "3",
            },
          ],
        },
        {
          title: "total = 3 + 3 → 6",
          body: "`3 + 3 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "total += deposit", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "3", "?"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "i = 3 → deposit 4",
          body:
            "Last day: `3 // 7 = 0`, `3 % 7 = 3`, so `deposit = 0 + 3 + 1 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "3", "4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "deposit = week + day + 1",
              left: "0 + 3",
              op: "+",
              right: "1",
              result: "4",
            },
          ],
        },
        {
          title: "total = 6 + 4 → 10",
          body: "`6 + 4 = 10`. All four days have been added.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "total += deposit", left: "6", op: "+", right: "4", result: "10" },
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "3", "4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "Loop ends → return 10",
          body:
            "`i` has visited all four days, so the loop stops and we return the running total: `10`.\n\nEvery day costs O(1) work, giving O(n) time and O(1) extra space - correct, but it touches every single day.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "deposits",
              values: ["1", "2", "3", "4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "10", sub: "1 + 2 + 3 + 4" },
          ],
        },
      ],
    },
    {
      id: "week-by-week",
      name: "Week-by-week simulation",
      tagline: "A whole week is one arithmetic series - sum it in one shot instead of seven additions.",
      time: "O(n / 7)",
      space: "O(1)",
      pseudocode: [
        "weeks, rem = divmod(n, 7)",
        "total = 0",
        "for w in range(weeks):",
        "    week_sum = 7 * (w + 1) + 21",
        "    total += week_sum",
        "for d in range(rem):",
        "    total += weeks + d + 1",
        "return total",
      ],
      code: `def total_money(n):
    weeks, rem = divmod(n, 7)
    total = 0
    for w in range(weeks):
        week_sum = 7 * (w + 1) + 21
        total += week_sum
    for d in range(rem):
        total += weeks + d + 1
    return total`,
      steps: [
        {
          title: "Split n = 10 into weeks and days",
          body:
            "`n = 4` has no complete week, so this approach traces the second official example instead: `n = 10`.\n\n`divmod(10, 7) = (1, 3)` - one full week plus three extra days. The calendar shows the actual deposit of each day: `1..7`, then `2, 3, 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              caption: "each Monday restarts one higher than the previous Monday",
            },
            { kind: "calc", label: "weeks = n // 7", left: "10", op: "//", right: "7", result: "1" },
            { kind: "calc", label: "rem = n % 7", left: "10", op: "%", right: "7", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "1" },
                { name: "rem", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Week 1 deposits 1..7 → 28",
          body:
            "In week `w` (0-based) the deposits are `w+1, w+2, ..., w+7`. That is seven days starting at `w+1`, plus the fixed staircase `0+1+...+6 = 21`: `week_sum = 7·(w+1) + 21`.\n\nFor `w = 0`: `7·1 + 21 = 28`, exactly `1+2+3+4+5+6+7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" },
              window: { from: 0, to: 6 },
            },
            {
              kind: "calc",
              label: "week_sum = 7·(w+1) + 21",
              left: "7 × 1",
              op: "+",
              right: "21",
              result: "28",
            },
          ],
        },
        {
          title: "total = 0 + 28 → 28",
          body: "Add the week to the running total: `0 + 28 = 28`. The only full week is now accounted for.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "total += week_sum", left: "0", op: "+", right: "28", result: "28" },
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "28" }] },
          ],
        },
        {
          title: "d = 0 → deposit 2",
          body:
            "The extra days sit in week `weeks = 1` (0-based), and the deposit keeps climbing inside it: day `d` gets `weeks + d + 1`.\n\n`d = 0`: `1 + 0 + 1 = 2`, then `28 + 2 = 30`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "active",
              },
              pointers: [{ name: "d", index: 7, tone: "mint" }],
            },
            { kind: "calc", label: "deposit = weeks + d + 1", left: "1 + 0", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "total += deposit", left: "28", op: "+", right: "2", result: "30" },
          ],
        },
        {
          title: "d = 1 → deposit 3",
          body: "`d = 1`: `1 + 1 + 1 = 3`, then `30 + 3 = 33`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "active",
              },
              pointers: [{ name: "d", index: 8, tone: "mint" }],
            },
            { kind: "calc", label: "deposit = weeks + d + 1", left: "1 + 1", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "total += deposit", left: "30", op: "+", right: "3", result: "33" },
          ],
        },
        {
          title: "d = 2 → deposit 4",
          body: "`d = 2`: `1 + 2 + 1 = 4`, then `33 + 4 = 37`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "active",
              },
              pointers: [{ name: "d", index: 9, tone: "mint" }],
            },
            { kind: "calc", label: "deposit = weeks + d + 1", left: "1 + 2", op: "+", right: "1", result: "4" },
            { kind: "calc", label: "total += deposit", left: "33", op: "+", right: "4", result: "37" },
          ],
        },
        {
          title: "Return 37",
          body:
            "Both loops are done: `total = 37`, matching the official `n = 10 → 37` example.\n\nWe did one week-sum instead of seven additions - O(n / 7) iterations, still O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "deposits for n = 10",
              values: [1, 2, 3, 4, 5, 6, 7, 2, 3, 4],
              indexLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            { kind: "answer", label: "return", value: "37", sub: "28 (week 1) + 9 (Mon-Wed of week 2)" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form arithmetic",
      tagline: "Both loops are arithmetic series - collapse them into one constant-time formula.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "weeks, rem = divmod(n, 7)",
        "full = 28 * weeks + 7 * weeks * (weeks - 1) // 2",
        "rest = rem * (weeks + 1) + rem * (rem - 1) // 2",
        "return full + rest",
      ],
      code: `def total_money(n):
    weeks, rem = divmod(n, 7)
    full = 28 * weeks + 7 * weeks * (weeks - 1) // 2
    rest = rem * (weeks + 1) + rem * (rem - 1) // 2
    return full + rest`,
      steps: [
        {
          title: "Split n = 20: 2 weeks + 6 days",
          body:
            "We now trace the third official example, `n = 20`: `divmod(20, 7) = (2, 6)` - two complete weeks and six extra days.\n\nWhole weeks are arithmetic series, so each of the two loops from the previous approach can be replaced by a closed formula.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "weeks = n // 7", left: "20", op: "//", right: "7", result: "2" },
            { kind: "calc", label: "rem = n % 7", left: "20", op: "%", right: "7", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "20" },
                { name: "weeks", value: "2" },
                { name: "rem", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Full weeks: 56 + 7 = 63",
          body:
            "Week `w` deposits `7w + 28` (the same `7·(w+1) + 21`, regrouped). Summing `w = 0 .. weeks-1` gives `28·weeks` plus `7·(0+1+...+(weeks-1)) = 7·weeks·(weeks-1)/2`.\n\nWith `weeks = 2`: `28·2 + 7·2·1/2 = 56 + 7 = 63` - which is `28 + 35`, the sums of week 0 and week 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "full = 28·weeks + 7·weeks·(weeks-1)/2",
              left: "28 × 2",
              op: "+",
              right: "7 × 2 × 1 ÷ 2",
              result: "63",
            },
            { kind: "vars", items: [{ name: "full", value: "63" }] },
          ],
        },
        {
          title: "Cross-check: 28 + 35 = 63",
          body:
            "Summing the weeks directly confirms the formula: week 0 is `1+...+7 = 28` and week 1 is `2+...+8 = 35`.\n\n`28 + 35 = 63` - exactly what `28·2 + 7` produced.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "week 0", value: "28" },
                { name: "week 1", value: "35" },
              ],
            },
            { kind: "calc", left: "28", op: "+", right: "35", result: "63", verdict: "match", verdictText: "same as the formula" },
          ],
        },
        {
          title: "Extra days: 18 + 15 = 33",
          body:
            "The six extra days are `3, 4, 5, 6, 7, 8` - starting at `weeks+1 = 3` and climbing by one. Their sum is `6·3 + (0+1+2+3+4+5) = 18 + 15 = 33`.\n\nThat is exactly `rem·(weeks+1) + rem·(rem-1)/2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "rest = rem·(weeks+1) + rem·(rem-1)/2",
              left: "6 × 3",
              op: "+",
              right: "6 × 5 ÷ 2",
              result: "33",
            },
            { kind: "vars", items: [{ name: "rest", value: "33" }] },
          ],
        },
        {
          title: "Sanity check: n = 10",
          body:
            "The same formulas on `n = 10`: `weeks = 1, rem = 3` gives `full = 28·1 + 0 = 28` and `rest = 3·2 + 3·2/2 = 6 + 3 = 9`.\n\n`28 + 9 = 37`, matching the official `n = 10 → 37` example.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "1" },
                { name: "rem", value: "3" },
                { name: "full", value: "28" },
                { name: "rest", value: "9" },
              ],
            },
            {
              kind: "calc",
              left: "28",
              op: "+",
              right: "9",
              result: "37",
              verdict: "match",
              verdictText: "matches the official example",
            },
          ],
        },
        {
          title: "Return 63 + 33 = 96",
          body:
            "`full + rest = 63 + 33 = 96` - the same answer a day-by-day simulation would find after 20 days, but computed in constant time.\n\nNo loop depends on `n`, so both time and space are O(1).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "63",
              op: "+",
              right: "33",
              result: "96",
              verdict: "match",
              verdictText: "total after 20 days",
            },
            { kind: "answer", label: "return", value: "96", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
