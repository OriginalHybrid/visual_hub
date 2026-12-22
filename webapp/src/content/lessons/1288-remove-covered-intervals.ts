import type { Lesson } from "../../lib/types";

export const removeCoveredIntervals: Lesson = {
  question: 1288,
  statement:
    "Given a list of intervals, remove every interval that is covered by another interval in the list. Interval `[a, b)` is covered by `[c, d)` when `c <= a` and `b <= d`. Return how many intervals remain.",
  example: {
    input: "intervals = [[1,4],[3,6],[2,8]]",
    output: "2",
    explanation: "[3,6] is covered by [2,8] because 2 ≤ 3 and 6 ≤ 8. [1,4] and [2,8] are not covered by anything, so 2 intervals remain.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force pairwise",
      tagline: "For every interval, test every other interval as a possible coverer.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "keep = 0",
        "for i in 0..n-1:",
        "    a, b = intervals[i]",
        "    covered = False",
        "    for j in 0..n-1:",
        "        if j == i: continue",
        "        c, d = intervals[j]",
        "        if c <= a and b <= d:",
        "            if (c, d) != (a, b) or j < i:",
        "                covered = True",
        "                break",
        "    if not covered:",
        "        keep += 1",
        "return keep",
      ],
      code: `def remove_covered(intervals):
    n = len(intervals)
    keep = 0
    for i in range(n):
        a, b = intervals[i]
        covered = False
        for j in range(n):
            if j == i:
                continue
            c, d = intervals[j]
            if c <= a and b <= d:
                if (c, d) != (a, b) or j < i:
                    covered = True
                    break
        if not covered:
            keep += 1
    return keep`,
      steps: [
        {
          title: "i = 0: test [1, 4]",
          body:
            "The brute force asks, for every interval, whether **any other** interval covers it: the other must start at or before `a` and end at or after `b`.\n\nTake `i = 0`, so `[a, b] = [1, 4]`, and reset `covered = False`. The inner loop will try every `j`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "0" },
                { name: "covered", value: "False" },
              ],
            },
          ],
        },
        {
          title: "j = 1: is 3 ≤ 1?",
          body:
            "The candidate is `[3, 6]`, so `c = 3`. The covering test needs `c ≤ a` first: `3 ≤ 1` is **False**, and Python's `and` stops immediately - `b ≤ d` is never evaluated.\n\n`[3, 6]` cannot cover `[1, 4]` because it starts after it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "cover?", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "c ≤ a",
              left: "3",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "3 > 1 → not a coverer",
            },
          ],
        },
        {
          title: "j = 2: is 2 ≤ 1?",
          body:
            "Next candidate `[2, 8]`: `c = 2`, and `2 ≤ 1` is again **False**. A wide end does not help if the start is later.\n\nNo candidate covered `[1, 4]` - the inner loop is finished.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "cover?", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "c ≤ a",
              left: "2",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "2 > 1 → not a coverer",
            },
          ],
        },
        {
          title: "Survives → keep = 1",
          body:
            "`covered` stayed False, so the interval counts: `keep` becomes 1. The cell turns solid to mark it kept.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "1", state: "new" },
                { name: "covered", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 1: test [3, 6]",
          body:
            "Move to the second interval: `[a, b] = [3, 6]`, `covered = False` again. Now `[1, 4]` and `[2, 8]` are both candidates.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "1" },
                { name: "covered", value: "False" },
              ],
            },
          ],
        },
        {
          title: "j = 0: is 1 ≤ 3 and 6 ≤ 4?",
          body:
            "Candidate `[1, 4]`: `1 ≤ 3` is True, so the `and` also evaluates `6 ≤ 4` - which is **False**.\n\nOne failed test is enough: `[1, 4]` does not cover `[3, 6]` because it ends too early.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "compare", 1: "active", 2: "muted" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
            },
            { kind: "calc", label: "c ≤ a", left: "1", op: "≤", right: "3", result: "True" },
            {
              kind: "calc",
              label: "b ≤ d",
              left: "6",
              op: "≤",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 4 → [1, 4] ends too early",
            },
          ],
        },
        {
          title: "j = 2: is 2 ≤ 3 and 6 ≤ 8?",
          body:
            "Candidate `[2, 8]`: `2 ≤ 3` is True and `6 ≤ 8` is True. Both tests pass, and the intervals are different, so this candidate really covers `[3, 6]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "covers", tone: "mint" }],
            },
            { kind: "calc", label: "c ≤ a", left: "2", op: "≤", right: "3", result: "True" },
            {
              kind: "calc",
              label: "b ≤ d",
              left: "6",
              op: "≤",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "both tests pass",
            },
          ],
        },
        {
          title: "Covered → mark and break",
          body:
            "`covered = True` and the inner loop breaks - there is no need to test more candidates. `keep` stays 1, and `[3, 6]` is struck out.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "muted", 1: "out", 2: "active" },
              pointers: [{ name: "coverer", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "1" },
                { name: "covered", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: test [2, 8]",
          body:
            "Last interval: `[a, b] = [2, 8]`. Check `j = 0`: `1 ≤ 2` is True but `8 ≤ 4` is False. Check `j = 1`: `3 ≤ 2` is False.\n\nNeither candidate covers it - an interval with the smallest start can only be covered by one with the same start and a bigger end.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "j = 0 · c ≤ a", left: "1", op: "≤", right: "2", result: "True" },
            {
              kind: "calc",
              label: "j = 0 · b ≤ d",
              left: "8",
              op: "≤",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "8 > 4 → [1, 4] ends too early",
            },
            {
              kind: "calc",
              label: "j = 1 · c ≤ a",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 > 2 → starts too late",
            },
          ],
        },
        {
          title: "keep = 2 → return",
          body:
            "`[2, 8]` also survived, so `keep` becomes 2 and the loop ends: 2 intervals are not covered.\n\nThe brute force tested every interval against every other - O(n²). The next approaches avoid that with sorting.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[3, 6]", "[2, 8]"],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "vars", items: [{ name: "keep", value: "2", state: "new" }] },
            { kind: "answer", label: "return", value: "2", sub: "[1, 4] and [2, 8] remain" },
          ],
        },
      ],
    },
    {
      id: "sort-by-end",
      name: "Sort by end, track min start",
      tagline: "Process the biggest ends first; an interval is covered exactly when an earlier start is at or before it.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort(key=lambda x: (-x[1], x[0]))",
        "keep, min_start = 0, infinity",
        "for a, b in intervals:",
        "    if a < min_start:",
        "        keep += 1",
        "        min_start = a",
        "return keep",
      ],
      code: `def remove_covered(intervals):
    intervals.sort(key=lambda x: (-x[1], x[0]))
    keep, min_start = 0, float("inf")
    for a, b in intervals:
        if a < min_start:
            keep += 1
            min_start = a
    return keep`,
      steps: [
        {
          title: "Sort by end, biggest first",
          body:
            "Walk the intervals from the largest end down. Every interval already seen then ends at or after the current one, so the current interval is covered exactly when some earlier one starts at or before it.\n\nSort by end descending, and by start ascending for ties. Here: `[2, 8], [3, 6], [1, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              caption: "sorted by (-end, start)",
            },
          ],
        },
        {
          title: "Track the smallest start seen",
          body:
            "`keep = 0` counts surviving intervals and `min_start = ∞` is the smallest start among intervals already processed.\n\nNothing has been seen yet, so the sentinel is infinity.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "0" },
                { name: "min_start", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First: is 2 < ∞?",
          body:
            "Take `[2, 8]`. Compare its start with the running minimum: `2 < ∞` is **True**.\n\nThere is no earlier interval at all, so it cannot be covered.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "interval", index: 0 }],
            },
            {
              kind: "calc",
              label: "a < min_start",
              left: "2",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "nothing seen yet",
            },
          ],
        },
        {
          title: "Keep [2, 8] → keep = 1",
          body: "The interval survives, so increment the counter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "1", state: "new" },
                { name: "min_start", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "min_start = 2",
          body:
            "Record its start as the new smallest: `min_start = 2`. Any later interval starting at or after 2 is covered by `[2, 8]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "1" },
                { name: "min_start", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "[3, 6]: is 3 < 2?",
          body:
            "Next interval `[3, 6]`. `3 < 2` is **False** - and `[2, 8]` starts at 2 and ends at 8, so it covers `[3, 6]` completely.\n\nSkip it; `keep` and `min_start` stay unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "found", 1: "out", 2: "muted" },
              pointers: [{ name: "interval", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "covers", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "a < min_start",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 ≥ 2 → covered by [2, 8]",
            },
          ],
        },
        {
          title: "[1, 4]: is 1 < 2?",
          body:
            "Last interval `[1, 4]`. Now `1 < 2` is **True**: no earlier interval starts at or before 1, so none can cover it.\n\nIt ends before `[3, 6]` and `[2, 8]`, but covering needs both a smaller start and a larger end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "interval", index: 2 }],
            },
            {
              kind: "calc",
              label: "a < min_start",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "a new smallest start",
            },
          ],
        },
        {
          title: "Keep [1, 4] → keep = 2",
          body: "It survives too: `keep` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "2", state: "new" },
                { name: "min_start", value: "2" },
              ],
            },
          ],
        },
        {
          title: "min_start = 1",
          body:
            "Update the running minimum to 1. Since every later interval ends at or before 4, any later start at or after 1 would be covered by `[1, 4]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "2" },
                { name: "min_start", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The sweep is done: `[3, 6]` was the only covered interval, so 2 remain. One sort plus one pass - O(n log n) time.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[2, 8]", "[3, 6]", "[1, 4]"],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "[1, 4] and [2, 8] remain" },
          ],
        },
      ],
    },
    {
      id: "sort-by-start",
      name: "Sort by start, sweep max end",
      tagline: "Sort by start ascending (longest first on ties) and count only the intervals that push the right edge further.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort(key=lambda x: (x[0], -x[1]))",
        "keep, max_right = 0, -1",
        "for a, b in intervals:",
        "    if b > max_right:",
        "        keep += 1",
        "        max_right = b",
        "return keep",
      ],
      code: `def remove_covered(intervals):
    intervals.sort(key=lambda x: (x[0], -x[1]))
    keep, max_right = 0, -1
    for a, b in intervals:
        if b > max_right:
            keep += 1
            max_right = b
    return keep`,
      steps: [
        {
          title: "Sort by start, longest first",
          body:
            "Sort by start ascending; when two starts are equal, put the **longer** interval first (end descending). Then anything that could cover the current interval appears earlier.\n\nSorted: `[1, 4], [2, 8], [3, 6]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              caption: "sorted by (start, -end)",
            },
          ],
        },
        {
          title: "keep = 0, max_right = -1",
          body:
            "`max_right` is the largest end seen so far. Starts are never negative, so -1 is a safe sentinel: the first interval always beats it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "0" },
                { name: "max_right", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "[1, 4]: is 4 > -1?",
          body:
            "First interval. `4 > -1` is **True**, so its end extends the covered range.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "interval", index: 0 }],
            },
            { kind: "calc", label: "b > max_right", left: "4", op: ">", right: "-1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Keep it → keep = 1",
          body: "It is not covered by anything before it, so it counts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "keep", value: "1", state: "new" }] },
          ],
        },
        {
          title: "max_right = 4",
          body: "The right edge of everything seen so far is 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "max_right", value: "4", state: "new" }] },
          ],
        },
        {
          title: "[2, 8]: is 8 > 4?",
          body:
            "`8 > 4` is **True** - this end reaches further than anything before.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "interval", index: 1 }],
            },
            { kind: "calc", label: "b > max_right", left: "8", op: ">", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Keep it → keep = 2",
          body: "No earlier interval reaches end 8, so `[2, 8]` cannot be covered.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "keep", value: "2", state: "new" }] },
          ],
        },
        {
          title: "max_right = 8",
          body: "The covered right edge jumps to 8.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "max_right", value: "8", state: "new" }] },
          ],
        },
        {
          title: "[3, 6]: is 6 > 8?",
          body:
            "Last interval. `6 > 8` is **False**: `[2, 8]` starts before 3 and ends after 6, so `[3, 6]` is covered and skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "muted", 1: "found", 2: "out" },
              pointers: [{ name: "interval", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "covers", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "b > max_right",
              left: "6",
              op: ">",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "6 ≤ 8 → covered by [2, 8]",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Only intervals that push `max_right` further survive, so each covered interval is skipped exactly once. Answer: 2.\n\nSorting is the only super-linear cost - O(n log n) time, O(1) extra space beyond sorting.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 4]", "[2, 8]", "[3, 6]"],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "[1, 4] and [2, 8] remain" },
          ],
        },
      ],
    },
  ],
};
