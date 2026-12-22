import type { Lesson } from "../../lib/types";

export const minDaysToMakeMBouquets: Lesson = {
  question: 1482,
  statement:
    "You are given an integer array `bloomDay`, an integer `m` and an integer `k`. You want to make `m` bouquets, each needing `k` adjacent flowers, and the flower at index `i` blooms on day `bloomDay[i]`. Return the minimum number of days after which it is possible, or `-1` if it can never be done.",
  example: {
    input: "bloomDay = [1,10,3,10,2], m = 3, k = 1",
    output: "3",
    explanation:
      "On day 3 the flowers at indices 0, 2 and 4 have bloomed - 3 bouquets of 1 flower. Day 2 gives only 2 bouquets.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan-days",
      name: "Try every day",
      tagline: "Count bouquets day by day and stop at the first day that is enough.",
      time: "O(maxDay · n)",
      space: "O(1)",
      pseudocode: [
        "if m * k > len(bloom): return -1",
        "for day = min(bloom) to max(bloom):",
        "    bouquets = run = 0",
        "    for d in bloom:",
        "        run = run + 1 if d <= day else 0",
        "        if run == k:",
        "            bouquets += 1",
        "            run = 0",
        "    if bouquets >= m:",
        "        return day",
        "return -1",
      ],
      code: `def min_days(bloom_day, m, k):
    if m * k > len(bloom_day):
        return -1
    for day in range(min(bloom_day), max(bloom_day) + 1):
        bouquets = run = 0
        for d in bloom_day:
            run = run + 1 if d <= day else 0
            if run == k:
                bouquets += 1
                run = 0
        if bouquets >= m:
            return day
    return -1`,
      steps: [
        {
          title: "Can it ever work?",
          body:
            "We need `m * k = 3 * 1 = 3` flowers in total, and the array has 5. Since `3 ≤ 5`, the answer exists - otherwise we would return -1 immediately.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "flowers needed = m × k",
              left: "3",
              op: "×",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ 5 available",
            },
          ],
        },
        {
          title: "Start at day 1",
          body:
            "The earliest day anything can bloom is `min(bloomDay) = 1`. On day 1 only the flower at index 0 (bloomDay 1) has bloomed.\n\nWe count bouquets with a single scan: a run of `k` consecutive bloomed flowers closes one bouquet.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "highlighted = bloomed on or before the current day",
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "m", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Day 1: one bouquet",
          body:
            "Scanning: index 0 has `d = 1 ≤ 1`, so `run = 1`. With `k = 1` that is already a bouquet - `bouquets = 1`, `run` resets to 0.\n\nEvery other `d` is greater than 1, so the run stays 0. `1 < 3` → next day.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "k=1", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "bouquets", value: "1" },
                { name: "run", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 2: two bouquets",
          body:
            "Now `1` and `2` have bloomed (indices 0 and 4). Each bloomed flower is its own bouquet because `k = 1` - that is 2 bouquets, still short of 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "2" },
                { name: "bouquets", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Day 3: three bouquets",
          body:
            "On day 3 the flowers at indices 0, 2 and 4 have bloomed (`1, 3, 2 ≤ 3`). With `k = 1` each one closes a bouquet: `bouquets = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "bouquets", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ m → return day",
          body:
            "The check `bouquets >= m` is finally true: `3 ≥ 3`. Return the current day, 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "enough bouquets",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Day-by-day scanning is correct but does up to `max(bloomDay)` full scans - here 10. Binary search will cut that to a handful.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "first day with 3 bouquets" },
          ],
        },
      ],
    },
    {
      id: "binary-search-days",
      name: "Binary search the sorted days",
      tagline: "Feasibility only grows with the day, so binary search the distinct bloom days instead of trying all of them.",
      time: "O(n log n + n log u)",
      space: "O(n)",
      pseudocode: [
        "if m * k > len(bloom): return -1",
        "days = sorted(unique bloom days)",
        "lo, hi = 0, len(days) - 1",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    day = days[mid]",
        "    bouquets = run = 0",
        "    for d in bloom:",
        "        run = run + 1 if d <= day else 0",
        "        if run == k: bouquets += 1; run = 0",
        "    if bouquets >= m: hi = mid",
        "    else: lo = mid + 1",
        "return days[lo]",
      ],
      code: `def min_days(bloom_day, m, k):
    if m * k > len(bloom_day):
        return -1
    days = sorted(set(bloom_day))
    lo, hi = 0, len(days) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        day = days[mid]
        bouquets = run = 0
        for d in bloom_day:
            run = run + 1 if d <= day else 0
            if run == k:
                bouquets += 1
                run = 0
        if bouquets >= m:
            hi = mid
        else:
            lo = mid + 1
    return days[lo]`,
      steps: [
        {
          title: "Collect the candidate days",
          body:
            "`m * k = 3 ≤ 5`, so a solution exists. The only days worth testing are the ones on which some flower blooms: `sorted(set([1,10,3,10,2])) = [1, 2, 3, 10]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              caption: "candidate days, sorted",
            },
          ],
        },
        {
          title: "Window of candidates: lo = 0, hi = 3",
          body:
            "We search for the first candidate day that works. `hi` starts on the largest day, which always works when the guard passed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body:
            "Probe the middle of the window: index 1, so `day = days[1] = 2`. Nothing is decided yet - first test day 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              states: { 1: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 3)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Day 2: only two bouquets",
          body:
            "Testing day 2: indices 0 and 4 have bloomed (`1, 2 ≤ 2`), giving 2 bouquets. `2 ≥ 3` is false, so day 2 is not feasible.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "2" },
                { name: "bouquets", value: "2" },
                { name: "bouquets ≥ m", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not feasible → lo = mid + 1 = 2",
          body:
            "A failed day can be discarded together with everything before it - a later day blooms at least as many flowers. `lo` jumps to index 2.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = (2 + 3) // 2 = 2",
          body:
            "Probe again: index 2, so `day = days[2] = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(2 + 3)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Day 3: three bouquets ✓",
          body:
            "Testing day 3: indices 0, 2 and 4 have bloomed (`1, 3, 2 ≤ 3`) → 3 bouquets, and `3 ≥ 3` is true.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "bouquets", value: "3", state: "found" },
                { name: "bouquets ≥ m", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Feasible → hi = mid = 2",
          body:
            "Day 3 works, so it is a candidate answer - but something earlier might work too. `hi` moves onto `mid`, and now `lo = hi = 2`: the window has one index and the loop ends.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 10],
              states: { 0: "out", 1: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return days[2] = 3",
          body:
            "The window collapsed onto index 2. `days[2] = 3` is the smallest feasible candidate day - checked against 4 candidates instead of scanning all 10 days.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "days[2] · the first feasible day" },
          ],
        },
      ],
    },
    {
      id: "binary-search-range",
      name: "Binary search the day range",
      tagline: "No sorting needed: binary search the numeric range [min, max] and test the midpoint directly.",
      time: "O(n log(maxDay − minDay))",
      space: "O(1)",
      pseudocode: [
        "if m * k > len(bloom): return -1",
        "lo, hi = min(bloom), max(bloom)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    bouquets = run = 0",
        "    for d in bloom:",
        "        run = run + 1 if d <= mid else 0",
        "        if run == k: bouquets += 1; run = 0",
        "    if bouquets >= m: hi = mid",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `def min_days(bloom_day, m, k):
    if m * k > len(bloom_day):
        return -1
    lo, hi = min(bloom_day), max(bloom_day)
    while lo < hi:
        mid = (lo + hi) // 2
        bouquets = run = 0
        for d in bloom_day:
            run = run + 1 if d <= mid else 0
            if run == k:
                bouquets += 1
                run = 0
        if bouquets >= m:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Search the range [1, 10]",
          body:
            "The answer must lie between the first bloom (`min = 1`) and the day everything has bloomed (`max = 10`). We keep the invariant: the answer is inside `[lo, hi]`, and `hi` is always feasible.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "10" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 10) // 2 = 5",
          body: "Split the range in half and test the midpoint first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "(1 + 10)", op: "//", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "mid", value: "5", state: "active" },
                { name: "hi", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Day 5: three bouquets",
          body:
            "At day 5 the flowers at indices 0, 2 and 4 have bloomed (`1, 3, 2 ≤ 5`). With `k = 1` that is 3 bouquets - enough.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "5" },
                { name: "bouquets", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ 3 → hi = 5",
          body:
            "Day 5 works, so the answer is at most 5. Keep `mid` in the window by setting `hi = mid` - we want the **first** feasible day, not just any.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "feasible - shrink from the right",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body: "The window is now [1, 5] - test its midpoint, day 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "(1 + 5)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "mid", value: "3", state: "active" },
                { name: "hi", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Day 3: still three bouquets",
          body:
            "At day 3 the bloomed indices are 0, 2 and 4 again (`1, 3, 2 ≤ 3`) → 3 bouquets. Day 3 also works.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "3" },
                { name: "bouquets", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ 3 → hi = 3",
          body: "Shrink again from the right: `hi = 3`. The window is [1, 3].",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body: "Last probe: day 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "(1 + 3)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "mid", value: "2", state: "active" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Day 2: only two bouquets",
          body:
            "At day 2 only indices 0 and 4 have bloomed → 2 bouquets. `2 ≥ 3` is false, so day 2 is too early.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bloomDay",
              values: [1, 10, 3, 10, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "2" },
                { name: "bouquets", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Too early → lo = mid + 1 = 3",
          body:
            "`lo` moves past day 2. Now `lo = hi = 3` and the loop ends - the window holds exactly one feasible day.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "active" },
                { name: "hi", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return lo = 3",
          body:
            "No sorting and no extra memory: each probe scans the array once, and the range is halved each time - `O(n log(maxDay))` time, `O(1)` space.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n log maxDay) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
