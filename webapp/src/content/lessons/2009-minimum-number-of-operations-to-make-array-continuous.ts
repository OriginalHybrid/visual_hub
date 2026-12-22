import type { Lesson } from "../../lib/types";

export const minimumNumberOfOperationsToMakeArrayContinuous: Lesson = {
  question: 2009,
  statement:
    "You are given an integer array `nums`. In one operation you may replace any element with any integer. Return the minimum number of operations needed to make `nums` continuous: every element is unique and `max(nums) - min(nums) == n - 1`.",
  example: {
    input: "nums = [4,2,5,3]",
    output: "0",
    explanation:
      "After sorting, [2,3,4,5] is already continuous: 4 unique values spanning 5 − 2 = 3 = n − 1. The other canonical case is [1,2,3,5,6] → 1.",
  },
  tags: ["Array", "Binary Search", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every value as the window start and count how many distinct values fit in n consecutive integers.",
      time: "O(u²)",
      space: "O(u)",
      pseudocode: [
        "n = len(nums)",
        "uniq = sorted(set(nums))",
        "best = 0",
        "for start in uniq:              # every possible window start",
        "    count = 0",
        "    for x in uniq:",
        "        if start <= x <= start + n - 1:",
        "            count += 1",
        "    best = max(best, count)",
        "return n - best",
      ],
      code: `def min_operations(nums):
    n = len(nums)
    uniq = sorted(set(nums))
    best = 0
    for start in uniq:
        count = 0
        for x in uniq:
            if start <= x <= start + n - 1:
                count += 1
        best = max(best, count)
    return n - best`,
      steps: [
        {
          title: "Sort and drop duplicates",
          body:
            "A continuous array of length `n` is exactly `n` consecutive integers, e.g. `[x, x+1, ..., x+n-1]`. Any value already inside that window can stay; everything else is replaced.\n\nDuplicates can never both stay - the final array is unique - so we work on `uniq = sorted(set(nums))`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 5, 6] },
            { kind: "array", label: "uniq", values: [1, 2, 3, 5, 6], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "start = 1 → window [1, 5]",
          body:
            "Fix the smallest value of the final window to `start = 1`. Then the consecutive block is `[1, 2, 3, 4, 5]`, and every `uniq` value inside it can be kept.\n\n1, 2, 3 and 5 fit → `count = 4`, so `best = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
              caption: "kept values lie in [1, 5]",
            },
            { kind: "vars", items: [{ name: "start", value: "1" }, { name: "limit", value: "5" }, { name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "start = 2 → still 4",
          body:
            "Window `[2, 6]`: now 2, 3, 5 and 6 fit, but 1 falls out. `count = 4` again, so `best` stays 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "vars", items: [{ name: "start", value: "2" }, { name: "limit", value: "6" }, { name: "count", value: "4" }] },
          ],
        },
        {
          title: "start = 3 → 3 values",
          body:
            "Window `[3, 7]`: only 3, 5 and 6 fit. `count = 3`, `best` remains 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "start", value: "3" }, { name: "count", value: "3" }] },
          ],
        },
        {
          title: "start = 5 → 2 values",
          body:
            "Window `[5, 9]`: 5 and 6 fit. `count = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              window: { from: 3, to: 4 },
            },
            { kind: "vars", items: [{ name: "start", value: "5" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "start = 6 → 1 value",
          body:
            "Window `[6, 10]`: only 6 fits. The best window over all starts kept 4 values.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Answer: n − best = 1",
          body:
            "We can keep at most `best = 4` values, and the array has `n = 5` slots, so `5 − 4 = 1` element must be replaced.\n\nConcretely: keep `[1,2,3,5]` and replace 6 with 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "one replacement makes [1,2,3,4,5]" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Sort + binary search",
      tagline: "For each left end, binary-search the first value that no longer fits in the window.",
      time: "O(u log u)",
      space: "O(u)",
      pseudocode: [
        "n = len(nums)",
        "uniq = sorted(set(nums))",
        "best = 0",
        "for left, x in enumerate(uniq):",
        "    limit = x + n - 1",
        "    right = bisect_right(uniq, limit)   # first index > limit",
        "    best = max(best, right - left)",
        "return n - best",
      ],
      code: `from bisect import bisect_right

def min_operations(nums):
    n = len(nums)
    uniq = sorted(set(nums))
    best = 0
    for left, x in enumerate(uniq):
        right = bisect_right(uniq, x + n - 1)
        best = max(best, right - left)
    return n - best`,
      steps: [
        {
          title: "Same idea, smarter counting",
          body:
            "The brute force recounts the window for every start. Because `uniq` is sorted, the count for a window `[x, x+n-1]` is just `right - left`, where `right` is the first index whose value exceeds `x + n - 1`.\n\n`bisect_right` finds that index in `O(log u)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "uniq", values: [1, 2, 3, 5, 6], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "left = 0, x = 1: search 1 + 4 = 5",
          body:
            "`limit = x + n - 1 = 5`. `bisect_right` returns 4 - the first index holding a value > 5.\n\nWindow indices `0..3` → `right - left = 4 - 0 = 4` kept, `best = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 4: "out" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "right", value: "4" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "left = 1 → 4 kept",
          body:
            "`limit = 6`, so `right = 5`. `right - left = 5 - 1 = 4` again - 1 dropped out and 6 came in.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "left", index: 1 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "right", value: "5" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "left = 2 → 3 kept",
          body:
            "`limit = 7`, `right = 5` (nothing is bigger than 6). `5 - 2 = 3` → `best` stays 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "left", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            { kind: "vars", items: [{ name: "right", value: "5" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "left = 3 → 2 kept",
          body: "`limit = 9`, `right = 5`, count `5 - 3 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "compare" },
              pointers: [{ name: "left", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "left = 4 → 1 kept",
          body: "`limit = 10`, `right = 5`, count 1. The maximum over all left ends is still 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "left", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Answer: 5 − 4 = 1",
          body:
            "Only one element has to change, and the search never recounted a window by hand - each window took one binary search.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(u log u) time · O(u) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "One pass: right never moves back, so each value enters and leaves the window once.",
      time: "O(u log u) (sorting dominates)",
      space: "O(u)",
      pseudocode: [
        "n = len(nums)",
        "uniq = sorted(set(nums))",
        "best = 0",
        "right = 0",
        "for left in range(len(uniq)):",
        "    while right < len(uniq) and uniq[right] <= uniq[left] + n - 1:",
        "        right += 1",
        "    best = max(best, right - left)",
        "return n - best",
      ],
      code: `def min_operations(nums):
    n = len(nums)
    uniq = sorted(set(nums))
    best = 0
    right = 0
    for left in range(len(uniq)):
        while right < len(uniq) and uniq[right] <= uniq[left] + n - 1:
            right += 1
        best = max(best, right - left)
    return n - best`,
      steps: [
        {
          title: "One window, moving right",
          body:
            "The window `[left, right)` always contains values inside `[uniq[left], uniq[left] + n - 1]`. When `left` advances the window only shrinks from the left, so `right` never has to move back.\n\nEach index enters and leaves at most once → the scan is linear after sorting.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "uniq", values: [1, 2, 3, 5, 6], indexLabels: [0, 1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Expand: 1 ≤ 5, so right → 1",
          body:
            "With `left = 0` the limit is `uniq[0] + 4 = 5`. The value at `right = 0` is 1, which fits, so the window grows.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "found" },
              pointers: [{ name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "1", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "grow the window" },
          ],
        },
        {
          title: "Keep expanding until 6 > 5",
          body:
            "2, 3 and 5 also satisfy `≤ 5`, so `right` climbs to 4. The next value is 6: `6 ≤ 5` is false, so the loop stops.\n\nWindow `0..3` has 4 values → `best = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "6", op: "≤", right: "5", result: "False", verdict: "too-big", verdictText: "stop expanding" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "left = 1: 6 now fits",
          body:
            "The limit becomes `2 + 4 = 6`, so 6 enters: `right` moves to 5. The window is `1..4`, still 4 values wide - `best` stays 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "left", index: 1 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "left = 2: window shrinks",
          body:
            "`right` is already at the end, so `right - left = 5 - 2 = 3`. The window can only shrink from here on.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "left", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "left = 3 and 4: 2, then 1",
          body:
            "The last two windows have widths `5 - 3 = 2` and `5 - 4 = 1`. The maximum was 4, reached at `left = 0` and `left = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "uniq",
              values: [1, 2, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "left", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Answer: 5 − 4 = 1",
          body:
            "Keep the 4 values of the best window and replace the rest: `n - best = 1`. The sweep did O(u) window moves instead of O(u²) recounts.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
