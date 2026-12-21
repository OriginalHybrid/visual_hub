import type { Lesson } from "../../lib/types";

export const findRightInterval: Lesson = {
  question: 436,
  statement:
    "Given an array of intervals where `intervals[i] = [start_i, end_i]`, the right interval for interval `i` is an interval `j` with `start_j >= end_i` and the smallest such `start_j`. Return an array holding the index of each interval's right interval, or `-1` when none exists.",
  example: {
    input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
    output: "[1, 2, -1, 2]",
    explanation:
      "[1,2] is followed by [2,3] at index 1; [2,3] and [1,3] are followed by [3,4] at index 2; [3,4] has no right interval.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every interval, scan all intervals and remember the qualifying one with the smallest start.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for i, (_, end) in intervals:",
        "    best = -1",
        "    for j, (start, _) in intervals:",
        "        if start >= end and (best == -1 or start < intervals[best].start):",
        "            best = j",
        "    result.append(best)",
        "return result",
      ],
      code: `def find_right_interval(intervals):
    result = []
    for i, (_, end) in enumerate(intervals):
        best = -1
        for j, (start, _) in enumerate(intervals):
            if start >= end and (best == -1 or start < intervals[best][0]):
                best = j
        result.append(best)
    return result`,
      steps: [
        {
          title: "i = 0 · looking for a start ≥ 2",
          body:
            "For [1,2] the end is 2: any interval whose start is at least 2 could follow it, and among those we want the smallest start.\n\n`best` remembers the winner so far; it is −1 until something qualifies.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "end", value: "2" }, { name: "best", value: "−1" }] },
          ],
        },
        {
          title: "j = 0 · is 1 ≥ 2?",
          body:
            "The inner loop tests every interval. For j = 0 the start is 1 - compute `1 ≥ 2` before deciding anything.\n\nFalse, so [1,2] cannot be its own right interval.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "False", verdictText: "start too small" },
          ],
        },
        {
          title: "j = 1 · is 2 ≥ 2?",
          body:
            "j = 1 has start 2. Compute `2 ≥ 2`.\n\nTrue - [2,3] qualifies. Since `best` is still −1 there is nothing to compare against, so it can be taken immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "start qualifies",
            },
          ],
        },
        {
          title: "Take j = 1 as best",
          body:
            "The comparison said the start qualifies and `best == -1` was true, so the whole condition is true and `best = 1`.\n\nFrom now on a new candidate must also beat start 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 2 · is 3 ≥ 2?",
          body:
            "Compute `3 ≥ 2` → True, so [3,4] qualifies too. Now the second half of the condition matters: is its start 3 smaller than `intervals[best][0] = 2`?\n\n`3 < 2` is False, so `best` stays 1 - [2,3] is still the closest follower.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active", 1: "found", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "qualifies?",
              left: "3",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
            },
            {
              kind: "calc",
              label: "smaller start?",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 > 2 → keep best = 1",
            },
          ],
        },
        {
          title: "j = 3 · is 1 ≥ 2?",
          body:
            "Last interval: `1 ≥ 2` is False.\n\nNo more candidates, so the scan for i = 0 is over.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 0: "active", 1: "found", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "False", verdictText: "start too small" },
          ],
        },
        {
          title: "Append best = 1",
          body:
            "`result` gets the winner for i = 0: `result = [1]`.\n\nThen i moves to 1 and the whole scan repeats with `end = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, "·", "·", "·"],
              states: { 0: "found" },
              caption: "one slot per original interval",
            },
          ],
        },
        {
          title: "i = 1 · end = 3 → best = 2",
          body:
            "Scan the starts: 1 and 2 are below 3, but 3 ≥ 3 qualifies at index 2. The last start 1 fails again.\n\nNo other interval has a smaller qualifying start, so `result = [1, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 1: "active", 2: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "j = 2",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "smallest qualifying start",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 2, "·", "·"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "i = 2 · end = 4 → no candidate",
          body:
            "The largest start is 3, and `3 ≥ 4` is False - every other start is even smaller.\n\n`best` stays −1 and is appended: `result = [1, 2, -1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "best possible start",
              left: "3",
              op: "≥",
              right: "4",
              result: "False",
              verdictText: "nothing starts at or after 4",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 2, -1, "·"],
              states: { 2: "out" },
            },
          ],
        },
        {
          title: "i = 3 · end = 3 → best = 2",
          body:
            "For [1,3], start 3 at index 2 satisfies `3 ≥ 3` and no smaller start qualifies.\n\nFinal result: `[1, 2, -1, 2]` - exactly the expected output.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[3, 4]", "[1, 3]"],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "index 2 is the answer",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 2, -1, 2],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Return [1, 2, -1, 2]",
          body:
            "Every interval scanned every other interval - 4 × 4 = 16 checks for n = 4, and n² in general.\n\nSorting the starts once will make each of those scans a binary search.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[1, 2, -1, 2]" }],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort starts + bisect",
      tagline: "Pair every start with its index, sort once, then binary search the first start ≥ each end.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "starts = sorted (start, index) pairs",
        "result = []",
        "for each interval (_, end):",
        "    pos = bisect_left(starts, (end,))",
        "    if pos < len(starts):",
        "        result.append(starts[pos].index)",
        "    else:",
        "        result.append(-1)",
        "return result",
      ],
      code: `import bisect

def find_right_interval(intervals):
    starts = sorted((start, i) for i, (start, _) in enumerate(intervals))
    result = []
    for _, end in intervals:
        pos = bisect.bisect_left(starts, (end,))
        if pos < len(starts):
            result.append(starts[pos][1])
        else:
            result.append(-1)
    return result`,
      steps: [
        {
          title: "Pair starts with indices, sort",
          body:
            "The answer only depends on starts, so collect `(start, index)` pairs and sort them by start.\n\nNow “the interval with the smallest start ≥ x” is just the first pair not smaller than `(x,)` - a binary search.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              caption: "(start, original index), sorted by start",
            },
          ],
        },
        {
          title: "i = 0 · search for (2,)",
          body:
            "`end = 2`, so we look for the first pair ≥ `(2,)`. `bisect_left` narrows `[lo, hi)` by checking the middle: mid = 2.\n\nTuple comparison: 2 == 2, then `(2,)` has nothing left - the shorter tuple is smaller. So `(2, 1) < (2,)` is False, meaning the answer is at mid or left of it → `hi = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "compare" },
              pointers: [{ name: "mid", index: 2 }],
              window: { from: 0, to: 3 },
              caption: "search range [lo, hi) = [0, 4)",
            },
            {
              kind: "calc",
              left: "(2, 1)",
              op: "<",
              right: "(2,)",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid = 2",
            },
          ],
        },
        {
          title: "mid = 1 · (1,3) is smaller",
          body:
            "New range [0, 2), so mid = 1: compare `(1, 3) < (2,)`.\n\n1 < 2 makes it True → the answer is strictly right of mid → `lo = 2`. Now lo == hi == 2 and the search stops: `pos = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 1: "compare" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 1 },
              caption: "search range [0, 2)",
            },
            {
              kind: "calc",
              left: "(1, 3)",
              op: "<",
              right: "(2,)",
              result: "True",
              verdictText: "smaller → lo = mid + 1 = 2",
            },
          ],
        },
        {
          title: "pos = 2 → index 1",
          body:
            "`pos = 2` is inside the list, so `starts[2][1] = 1` is appended: the right interval of [1,2] is [2,3].\n\n`result = [1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "found" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "array", label: "result", values: [1, "·", "·", "·"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1 · search for (3,)",
          body:
            "mid = 2: `(2, 1) < (3,)` is True → `lo = 3`. mid = 3: `(3, 2) < (3,)` is False (same tie as before) → `hi = 3`.\n\nSo `pos = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "muted", 3: "compare" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "calc",
              label: "mid = 2",
              left: "(2, 1)",
              op: "<",
              right: "(3,)",
              result: "True",
              verdictText: "lo = 3",
            },
            {
              kind: "calc",
              label: "mid = 3",
              left: "(3, 2)",
              op: "<",
              right: "(3,)",
              result: "False",
              verdictText: "hi = 3 · pos = 3",
            },
          ],
        },
        {
          title: "pos = 3 → index 2",
          body: "`starts[3][1] = 2` is appended: `result = [1, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 3: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "array", label: "result", values: [1, 2, "·", "·"], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2 · search for (4,)",
          body:
            "mid = 2: `(2, 1) < (4,)` True → lo = 3. mid = 3: `(3, 2) < (4,)` True → lo = 4.\n\n`pos = 4` - past the last element.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "muted", 3: "muted" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "mid = 2",
              left: "(2, 1)",
              op: "<",
              right: "(4,)",
              result: "True",
              verdictText: "lo = 3",
            },
            {
              kind: "calc",
              label: "mid = 3",
              left: "(3, 2)",
              op: "<",
              right: "(4,)",
              result: "True",
              verdictText: "lo = 4",
            },
          ],
        },
        {
          title: "pos = 4 = len → append -1",
          body:
            "The bounds check `pos < len(starts)` is `4 < 4` → False, so the else branch appends −1.\n\n`result = [1, 2, -1]` - [3,4] has no right interval.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "4",
              result: "False",
              verdictText: "no interval left → append -1",
            },
            { kind: "array", label: "result", values: [1, 2, -1, "·"], states: { 2: "out" } },
          ],
        },
        {
          title: "i = 3 · same query as i = 1",
          body:
            "`end = 3` again, so the search for `(3,)` gives `pos = 3` again → index 2.\n\nFinal result: `[1, 2, -1, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 3: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "array", label: "result", values: [1, 2, -1, 2], states: { 3: "found" } },
          ],
        },
        {
          title: "Return [1, 2, -1, 2]",
          body:
            "One sort (O(n log n)) plus n binary searches of O(log n) each - O(n log n) overall, using O(n) for the sorted pairs.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[1, 2, -1, 2]", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "offline-two-pointer",
      name: "Offline two-pointer",
      tagline: "Sort the queries by end and sweep one pointer over the sorted starts - no binary search needed.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order = indices sorted by end",
        "starts = sorted (start, index) pairs",
        "result = [-1] * n",
        "p = 0",
        "for i in order:",
        "    end = intervals[i].end",
        "    while p < n and starts[p].start < end:",
        "        p += 1",
        "    if p < n:",
        "        result[i] = starts[p].index",
        "return result",
      ],
      code: `def find_right_interval(intervals):
    order = sorted(range(len(intervals)), key=lambda i: intervals[i][1])
    starts = sorted((start, i) for i, (start, _) in enumerate(intervals))
    result = [-1] * len(intervals)
    p = 0
    for i in order:
        end = intervals[i][1]
        while p < len(starts) and starts[p][0] < end:
            p += 1
        if p < len(starts):
            result[i] = starts[p][1]
    return result`,
      steps: [
        {
          title: "Sort queries by end, starts by start",
          body:
            "The answers are asked for one end at a time. Process the **ends in increasing order**: the position of the first start ≥ end can only move right, never left.\n\n`order = [0, 1, 3, 2]` (ends 2, 3, 3, 4) and `starts = [(1,0), (1,3), (2,1), (3,2)]`; the pointer `p` begins at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              pointers: [{ name: "p", index: 0 }],
              caption: "(start, original index), sorted by start",
            },
            {
              kind: "vars",
              items: [
                { name: "order (by end)", value: "[0, 1, 3, 2]" },
                { name: "result", value: "[-1, -1, -1, -1]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · end = 2: is 1 < 2?",
          body:
            "First query: [1,2] needs a start ≥ 2. The while loop skips starts **below** the end, so compute `starts[0][0] < 2` → `1 < 2`.\n\nTrue → this pair can never be the answer for this or any later end → `p = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 0: "out" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "start too small → skip it",
            },
          ],
        },
        {
          title: "Next: is 1 < 2 again?",
          body: "`starts[1] = (1, 3)`: `1 < 2` is True → `p = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "skip it" },
          ],
        },
        {
          title: "Is 2 < 2?",
          body:
            "`starts[2] = (2, 1)`: compute `2 < 2`.\n\nFalse - 2 is exactly the end we need - so the pointer stops here.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False", verdictText: "first start ≥ 2 → stop" },
          ],
        },
        {
          title: "p = 2 → result[0] = 1",
          body:
            "`p = 2 < 4`, so `result[order[0]] = starts[2][1] = 1`.\n\nNote it is written at the **original** index 0, not at the position in the sorted order.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "found" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "array", label: "result", values: [1, -1, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1 · end = 3: advance p",
          body:
            "`(2, 1)`: `2 < 3` True → `p = 3`. `(3, 2)`: `3 < 3` False → stop.\n\nThe pointer only ever moved forward - the skipped pairs stay useless because 3 ≥ 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 2: "out", 3: "compare" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "first", left: "2", op: "<", right: "3", result: "True", verdictText: "p = 3" },
            { kind: "calc", label: "then", left: "3", op: "<", right: "3", result: "False", verdictText: "stop" },
          ],
        },
        {
          title: "result[1] = 2",
          body: "`starts[3][1] = 2` → `result = [1, 2, -1, -1]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 3: "found" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "array", label: "result", values: [1, 2, -1, -1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 3 · end = 3: p stays",
          body:
            "The next end is 3 again (`order[2] = 3`). `3 < 3` is False, so the while loop does not run and `p` is still 3.\n\n`result[3] = starts[3][1] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 3: "compare" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "nothing to skip" },
            { kind: "array", label: "result", values: [1, 2, -1, 2], states: { 3: "found" } },
          ],
        },
        {
          title: "i = 2 · end = 4: p runs out",
          body:
            "`(3, 2)`: `3 < 4` is True → `p = 4`. Now `p < n` is False, so the bounds check on the `if` fails and `result[2]` keeps its −1.\n\nEvery interval has been answered.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["(1, 0)", "(1, 3)", "(2, 1)", "(3, 2)"],
              states: { 3: "out" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdictText: "p = 4 → past the end" },
            { kind: "array", label: "result", values: [1, 2, -1, 2], states: { 2: "out" } },
          ],
        },
        {
          title: "Return [1, 2, -1, 2]",
          body:
            "Two sorts and one sweep - O(n log n) time, O(n) space, and no binary search at all. The pointer is shared across all queries, which is the whole trick.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[1, 2, -1, 2]", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
