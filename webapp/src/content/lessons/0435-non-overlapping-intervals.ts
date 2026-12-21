import type { Lesson } from "../../lib/types";

export const nonOverlappingIntervals: Lesson = {
  question: 435,
  statement:
    "Given an array of intervals where `intervals[i] = [start_i, end_i]`, return the minimum number of intervals you must remove so that the remaining intervals do not overlap. Intervals that only touch at an endpoint - like `[1,2]` and `[2,3]` - are not overlapping.",
  example: {
    input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
    output: "1",
    explanation:
      "Remove [1,3]: [1,2], [2,3] and [3,4] only touch at their endpoints, so they do not overlap.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Sorting"],
  approaches: [
    {
      id: "take-or-skip-dp",
      name: "Take-or-skip DP",
      tagline:
        "Sort by start, then for each interval either keep it and jump past its end, or skip it - reusing already-solved suffixes.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "intervals.sort(key=start)",
        "dp = [0] * (n + 1)              # dp[n] = 0: nothing left",
        "for i from n-1 down to 0:",
        "    j = i + 1                   # first interval after i",
        "    while j < n and intervals[j].start < intervals[i].end:",
        "        j += 1",
        "    take = 1 + dp[j]            # keep i, continue at j",
        "    skip = dp[i + 1]            # drop i, continue at i+1",
        "    dp[i] = max(take, skip)",
        "return n - dp[0]",
      ],
      code: `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda iv: iv[0])
    n = len(intervals)
    dp = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        j = i + 1
        while j < n and intervals[j][0] < intervals[i][1]:
            j += 1
        dp[i] = max(dp[i + 1], 1 + dp[j])
    return n - dp[0]`,
      steps: [
        {
          title: "Sort by start",
          body:
            "After sorting by start, a kept interval only competes with the intervals to its right: anything that starts at or after its end can be kept too.\n\nThat turns the problem into a suffix question - what is the best I can keep from position `i` onward - which a small `dp` table answers.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              caption: "small numbers are the original positions",
            },
          ],
        },
        {
          title: "Start from the end: i = 3",
          body:
            "`dp[i]` will hold the maximum number of intervals we can keep from `i` onward. `dp[4] = 0` is the sentinel for “nothing left”.\n\nThe loop runs backwards from `i = 3`, because every `dp[i]` only depends on values to its right.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0],
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 3 · where does j stop?",
          body:
            "`j` looks for the first interval that starts at or after interval `i` ends - only those can be kept together with `i`.\n\nHere `j = i + 1 = 4`, already past the last interval, so the while condition fails immediately and no interval has to be compared.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "j = 4",
              op: "<",
              right: "n = 4",
              result: "False",
              verdictText: "j is out of range → the while loop ends",
            },
          ],
        },
        {
          title: "i = 3 · take it or skip it?",
          body:
            "Two futures: **take** [3,4] and continue at `j = 4` → `1 + dp[4] = 1`; **skip** it and continue at `i + 1 = 4` → `dp[4] = 0`.\n\nThe max is 1, so `dp[3] = 1` - keeping [3,4] wins.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 1, 0],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "1 + dp[4] = 1", state: "found" },
                { name: "skip", value: "dp[4] = 0" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · does [3,4] start inside [2,3]?",
          body:
            "`j = 3` now. The while condition is `intervals[j][0] < intervals[i][1]` - a strict comparison, so an interval starting exactly at the end is compatible.\n\nCompute `3 < 3` before deciding: it is False, so `j` stays 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "starts at the end, not inside → j stays",
            },
          ],
        },
        {
          title: "i = 2 · take it or skip it?",
          body:
            "`take = 1 + dp[3] = 1 + 1 = 2` and `skip = dp[3] = 1`.\n\nThe max is 2, so `dp[2] = 2`: keeping [2,3] is strictly better than dropping it.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 2, 1, 0],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "1 + dp[3] = 2", state: "found" },
                { name: "skip", value: "dp[3] = 1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · scan j from 2",
          body:
            "Check the while condition twice. `j = 2`: 2 < 3 is True, so `j` becomes 3. `j = 3`: 3 < 3 is False, so the scan stops at 3.\n\n[2,3] starts inside [1,3] and overlaps it; [3,4] only touches it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 1: "active", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "first check (j = 2)",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "starts inside → j moves to 3",
            },
            {
              kind: "calc",
              label: "second check (j = 3)",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdictText: "no longer inside → stop",
            },
          ],
        },
        {
          title: "i = 1 · take it or skip it?",
          body:
            "`take = 1 + dp[3] = 2` and `skip = dp[2] = 2`. A tie - both choices keep two intervals - so `dp[1] = 2`.\n\nTies are fine: either branch reaches the optimum.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 1, 0],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "1 + dp[3] = 2", state: "found" },
                { name: "skip", value: "dp[2] = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · scan j from 1",
          body:
            "`j = 1`: 1 < 2 is True ([1,3] starts inside [1,2]) → `j = 2`. `j = 2`: 2 < 2 is False → stop at `j = 2`.\n\nSo keeping [1,2] lets us continue at [2,3].",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "first check (j = 1)",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "starts inside → j moves to 2",
            },
            {
              kind: "calc",
              label: "second check (j = 2)",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "touches only → stop",
            },
          ],
        },
        {
          title: "i = 0 · take it or skip it?",
          body:
            "`take = 1 + dp[2] = 1 + 2 = 3` and `skip = dp[1] = 2`.\n\nThe max is 3, so `dp[0] = 3`: keep [1,2], then [2,3] and [3,4] fit after it.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [3, 2, 2, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "1 + dp[2] = 3", state: "found" },
                { name: "skip", value: "dp[1] = 2" },
              ],
            },
          ],
        },
        {
          title: "Return 4 − 3 = 1",
          body:
            "`dp[0] = 3` intervals can be kept, so the minimum number to remove is `n - dp[0] = 4 - 3 = 1`.\n\nThe DP is correct but scans ahead for every `i` - O(n²). Sorting by end will get the same answer in a single pass.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "minimum removals",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "keep 3 of 4 intervals",
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "keep [1,2], [2,3], [3,4] → remove [1,3]",
            },
          ],
        },
      ],
    },
    {
      id: "sort-start-resolve",
      name: "Sort by start, resolve overlaps",
      tagline:
        "Keep a reference interval; whenever the next one overlaps it, drop one of the two - always keeping the smaller end.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort(key=start)",
        "removed, prev = 0, 0",
        "for i from 1 to n-1:",
        "    if intervals[i].start < intervals[prev].end:      # overlap",
        "        if intervals[i].end < intervals[prev].end:   # i ends sooner",
        "            prev = i                                # keep i instead",
        "        removed += 1",
        "    else:",
        "        prev = i",
        "return removed",
      ],
      code: `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda iv: iv[0])
    removed, prev = 0, 0
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[prev][1]:
            if intervals[i][1] < intervals[prev][1]:
                prev = i
            removed += 1
        else:
            prev = i
    return removed`,
      steps: [
        {
          title: "Sort by start",
          body:
            "Once intervals are ordered by start, the kept ones are non-overlapping and ordered too - so each kept interval ends before the next begins. The **last kept interval always has the largest end**, and a new interval only needs to be compared with it.\n\n`prev` tracks that interval; `removed` counts what we drop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              caption: "small numbers are the original positions",
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · does [1,3] overlap [1,2]?",
          body:
            "The overlap test is: does the new interval start before `prev` ends? Compute `1 < 2` first.\n\nTrue - [1,3] starts inside [1,2], so exactly one of the two must be removed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "overlap?", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "starts before prev ends → overlap",
            },
          ],
        },
        {
          title: "i = 1 · which one ends sooner?",
          body:
            "When two intervals overlap, keep the one that ends first - a smaller end can only cause fewer future overlaps. Compute `3 < 2`.\n\nFalse: [1,2] ends sooner, so `prev` stays at 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 is the larger end → keep prev",
            },
          ],
        },
        {
          title: "i = 1 · count the removal",
          body:
            "The overlap was real, so one interval has to go: `removed = 1`.\n\nWe kept [1,2] and mark [1,3] as removed - the count, not the list, is what we return.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "removed", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2 · does [2,3] overlap [1,2]?",
          body:
            "Compute `2 < 2`. It is False - the intervals only touch at 2, and touching is allowed.\n\nNo overlap, so nothing is removed and `prev` can move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "equal, not inside → no overlap",
            },
          ],
        },
        {
          title: "i = 2 · advance prev",
          body:
            "The else branch runs: [2,3] is compatible, so it becomes the new reference - `prev = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 2 }],
            },
          ],
        },
        {
          title: "i = 3 · does [3,4] overlap [2,3]?",
          body:
            "Compute `3 < 3` → False again: [3,4] starts exactly where [2,3] ends, so they only touch.\n\nNo removal, and `prev` moves to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdictText: "touching is allowed → no overlap",
            },
          ],
        },
        {
          title: "i = 3 · advance prev",
          body:
            "`prev = 3` and the loop is done. Three intervals remain kept and one was removed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[1, 3]", "[2, 3]", "[3, 4]"],
              indexLabels: ["0", "3", "1", "2"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
            { kind: "vars", items: [{ name: "removed", value: "1" }] },
          ],
        },
        {
          title: "Return removed = 1",
          body:
            "Only [1,3] had to go. The sort dominates: O(n log n) time, O(1) extra space beyond the input.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "sort, then one linear pass" }],
        },
      ],
    },
    {
      id: "sort-end-greedy",
      name: "Sort by end + greedy",
      tagline:
        "Always keep the interval that ends first: it leaves the most room for everything after it.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort(key=end)",
        "removed, last_end = 0, -inf",
        "for start, end in intervals:",
        "    if start < last_end:          # starts inside the kept interval",
        "        removed += 1             # drop this one",
        "    else:",
        "        last_end = end           # keep it",
        "return removed",
      ],
      code: `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda iv: iv[1])
    removed, last_end = 0, float("-inf")
    for start, end in intervals:
        if start < last_end:
            removed += 1
        else:
            last_end = end
    return removed`,
      steps: [
        {
          title: "Sort by end, not start",
          body:
            "The interval that ends first leaves the most room for whatever comes next, so an early end is never a bad choice. Sorting by end puts the most compatible intervals first.\n\n`last_end` is the end of the last kept interval; `removed` counts the drops. Original positions are shown under the cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by end)",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              caption: "small numbers are the original positions",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "0" },
                { name: "last_end", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "[1,2] starts before −∞?",
          body:
            "`last_end = −∞` means nothing has been kept yet. Compute `1 < −∞` - it is False, so the interval fits.\n\nIt is kept and `last_end` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              states: { 0: "active" },
              pointers: [{ name: "kept", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "−∞",
              result: "False",
              verdictText: "nothing kept yet → keep it",
            },
          ],
        },
        {
          title: "[2,3] starts before 2?",
          body:
            "`last_end` is now 2. Compute `2 < 2`.\n\nFalse - they merely touch at 2, which is allowed - so [2,3] is kept and `last_end` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "kept", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "touching is not overlapping → keep it",
            },
            { kind: "vars", items: [{ name: "last_end", value: "2 → 3" }] },
          ],
        },
        {
          title: "[1,3] starts before 3?",
          body:
            "[1,3] starts at 1, inside the kept [2,3] which runs to 3. Compute `1 < 3`.\n\nTrue - they overlap, and since [2,3] ends first it is the better interval to keep.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "kept", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "1 < 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "starts inside [2,3] → overlap",
            },
          ],
        },
        {
          title: "Drop [1,3] → removed = 1",
          body:
            "The overlapping interval is discarded, `last_end` stays 3, and `removed` increments.\n\nThis greedy choice is optimal: keeping the earliest-ending interval can never hurt the intervals that follow.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "kept", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1", state: "new" },
                { name: "last_end", value: "3" },
              ],
            },
          ],
        },
        {
          title: "[3,4] starts before 3?",
          body:
            "Compute `3 < 3` → False - touching again. [3,4] is kept and `last_end` becomes 4.\n\nThat was the last interval: three kept, one removed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]", "[1, 3]", "[3, 4]"],
              indexLabels: ["0", "1", "3", "2"],
              states: { 0: "found", 1: "found", 2: "out", 3: "active" },
              pointers: [{ name: "kept", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdictText: "touching → keep it",
            },
          ],
        },
        {
          title: "Return removed = 1",
          body:
            "One sort plus one linear scan - the expected interview solution, and the same O(n log n) bound as the previous approach with a much simpler invariant.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "keep [1,2], [2,3], [3,4]" }],
        },
      ],
    },
  ],
};
