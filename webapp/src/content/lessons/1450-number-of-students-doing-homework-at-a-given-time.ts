import type { Lesson } from "../../lib/types";

export const busyStudentAtTime: Lesson = {
  question: 1450,
  statement:
    "Given two integer arrays `startTime` and `endTime` and an integer `queryTime`: the i-th student started homework at `startTime[i]` and finished at `endTime[i]`. Return the number of students doing homework at `queryTime`, i.e. how many satisfy `startTime[i] <= queryTime <= endTime[i]`.",
  example: {
    input: "startTime = [1, 2, 3], endTime = [3, 2, 7], queryTime = 4",
    output: "1",
    explanation:
      "Only the third student is busy at time 4: 3 <= 4 <= 7. The first finished at 3, the second at 2.",
  },
  tags: ["Array", "Counting"],
  approaches: [
    {
      id: "walk-every-minute",
      name: "Walk every minute",
      tagline: "Expand each student's interval into minutes and count the ones equal to queryTime.",
      time: "O(n · d)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for t in range(startTime[i], endTime[i] + 1):",
        "        if t == queryTime:",
        "            count += 1",
        "return count",
      ],
      code: `def busy_students(startTime, endTime, queryTime):
    count = 0
    for i in range(len(startTime)):
        for t in range(startTime[i], endTime[i] + 1):
            if t == queryTime:
                count += 1
    return count`,
      steps: [
        {
          title: "Set up the clock and the counter",
          body:
            "`queryTime = 4` is one fixed point on the clock, and `count` starts at 0.\n\nThe most literal plan: for every student, list every minute from `startTime[i]` to `endTime[i]` (inclusive) and count the minutes equal to 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              pointers: [{ name: "query", index: 3, tone: "mint" }],
              caption: "every minute that appears in the data",
            },
            {
              kind: "vars",
              items: [
                { name: "queryTime", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Student 0: minutes 1 to 3",
          body:
            "The inner loop expands student 0's interval: `range(1, 3 + 1)` yields 1, 2, 3. The shaded window on the clock is exactly those minutes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "1, 2, 3 vs 4: no hit",
          body:
            "Each minute in the window is compared with `queryTime`: `1 == 4`, `2 == 4` and `3 == 4` are all False. Nothing matches, so `count` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active", 3: "compare" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "1 → 2 → 3" },
                { name: "t == 4", value: "no" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Student 1: just minute 2",
          body:
            "`range(2, 2 + 1)` contains a single value: 2. The shaded window collapses to one cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              window: { from: 1, to: 1 },
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "2 == 4? No",
          body: "One comparison, one miss. `count` is still 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "==", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Student 2: minutes 3 to 7",
          body:
            "`range(3, 7 + 1)` = 3, 4, 5, 6, 7. This window covers the query point 4 - this time the walk will hit it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              window: { from: 2, to: 6 },
              states: { 2: "active", 3: "compare", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "t = 4 matches → count = 1",
          body:
            "Walking the window: 3 is not 4, but `t = 4` equals `queryTime`, so `count += 1`. Minutes 5, 6 and 7 are checked afterwards and do not match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "clock",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              window: { from: 2, to: 6 },
              states: { 2: "active", 3: "found", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "query", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "query minute found",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "Every interval was walked minute by minute and exactly one match was found. The work grows with the total number of minutes worked, not just with the number of students.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "only student 2 covers time 4" },
          ],
        },
      ],
    },
    {
      id: "interval-check",
      name: "Interval check per student",
      tagline: "A student counts only when the query lies between their start and end - test both bounds.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    if startTime[i] <= queryTime:",
        "        if queryTime <= endTime[i]:",
        "            count += 1",
        "return count",
      ],
      code: `def busy_students(startTime, endTime, queryTime):
    count = 0
    for i in range(len(startTime)):
        if startTime[i] <= queryTime:
            if queryTime <= endTime[i]:
                count += 1
    return count`,
      steps: [
        {
          title: "Two bounds instead of every minute",
          body:
            "A student is busy at time 4 exactly when 4 lies inside their interval: they started at or before 4, and finished at or after 4.\n\nTest those two bounds directly - no minute list needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "startTime", values: [1, 2, 3] },
            { kind: "array", label: "endTime", values: [3, 2, 7] },
            {
              kind: "vars",
              items: [
                { name: "queryTime", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Student 0: is 1 ≤ 4?",
          body:
            "The first `if` checks the start bound. Student 0 began at 1, before the query, so we are allowed to check the end bound too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "4", result: "True" },
          ],
        },
        {
          title: "But 4 ≤ 3 fails → not busy",
          body:
            "The end bound rejects student 0: they stopped at 3, before the query. The inner `if` is False, so `count` does not change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "out" },
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "query is past the end",
            },
          ],
        },
        {
          title: "End check fails for student 1 too",
          body:
            "`2 <= 4` passed, but `4 <= 2` is False - student 1 also finished before 4. One failed bound is enough to skip a student.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "4", result: "True" },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "query is past the end",
            },
          ],
        },
        {
          title: "Student 2: is 3 ≤ 4?",
          body:
            "The last student started at 3, still before the query - so the second `if` gets to run.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "4", result: "True" },
          ],
        },
        {
          title: "4 ≤ 7 → count = 1",
          body:
            "Student 2 is still working at 4: their end is 7. Both bounds held, so `count += 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "startTime",
              values: [1, 2, 3],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "endTime",
              values: [3, 2, 7],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "≤", right: "7", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "Each student is inspected once and no minute is ever listed: O(n) time, O(1) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "student 2 is the only interval containing 4",
            },
          ],
        },
      ],
    },
    {
      id: "zip-sum",
      name: "Zip + sum",
      tagline: "Pair each start with its end, evaluate the chained comparison, and let sum count the Trues.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pairs = zip(startTime, endTime)",
        "checks = [s <= queryTime <= e for s, e in pairs]",
        "return sum(checks)",
      ],
      code: `def busy_students(startTime, endTime, queryTime):
    pairs = zip(startTime, endTime)
    checks = [s <= queryTime <= e for s, e in pairs]
    return sum(checks)`,
      steps: [
        {
          title: "Zip the arrays into pairs",
          body:
            "`zip(startTime, endTime)` walks both arrays together, yielding one `(start, end)` pair per student: `(1, 3)`, `(2, 2)`, `(3, 7)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 3],
                [2, 2],
                [3, 7],
              ],
              caption: "row i = (startTime[i], endTime[i])",
            },
          ],
        },
        {
          title: "Student 0: 1 ≤ 4 ≤ 3?",
          body:
            "A chained comparison is an `and`: `1 <= 4` is True, but `4 <= 3` is False, so the whole check is False.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 3],
                [2, 2],
                [3, 7],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            { kind: "calc", left: "1", op: "≤", right: "4", result: "True" },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False" },
          ],
        },
        {
          title: "Student 1: 2 ≤ 4 ≤ 2?",
          body:
            "`2 <= 4` is True and `4 <= 2` is False → False. This student started and finished before the query.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 3],
                [2, 2],
                [3, 7],
              ],
              states: { "1,0": "active", "1,1": "compare" },
            },
            { kind: "calc", left: "2", op: "≤", right: "4", result: "True" },
            { kind: "calc", left: "4", op: "≤", right: "2", result: "False" },
          ],
        },
        {
          title: "Student 2: 3 ≤ 4 ≤ 7?",
          body:
            "Both parts are True, so the chained check is True. This student is working at time 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 3],
                [2, 2],
                [3, 7],
              ],
              states: { "2,0": "active", "2,1": "compare" },
            },
            { kind: "calc", left: "3", op: "≤", right: "4", result: "True" },
            { kind: "calc", left: "4", op: "≤", right: "7", result: "True" },
          ],
        },
        {
          title: "True counts as 1",
          body:
            "`checks = [False, False, True]`. In Python booleans are integers, so `sum` adds them up: `0 + 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "checks",
              values: [0, 0, 1],
              states: { 2: "found" },
              caption: "False → 0, True → 1",
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Return 1",
          body:
            "One generator expression does the counting: O(n) time, O(1) extra space, and no manual counter.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
