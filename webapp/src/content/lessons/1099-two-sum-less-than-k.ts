import type { Lesson } from "../../lib/types";

export const twoSumLessThanK: Lesson = {
  question: 1099,
  statement:
    "Given an array `nums` and an integer `k`, return the maximum sum `nums[i] + nums[j]` over all pairs `i < j` with `nums[i] + nums[j] < k`, or `-1` if no pair qualifies. This problem is premium-only on LeetCode.",
  example: {
    input: "nums = [34, 23, 1, 24, 75, 33, 54, 8], k = 60",
    output: "58",
    explanation: "34 + 24 = 58 is the largest pair sum below 60 - 54 + 8 = 62 and 34 + 33 = 67 overshoot.",
  },
  tags: ["Array", "Two Pointers", "Sorting", "Binary Search"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every pair, keep the best sum that stays below k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        total = nums[i] + nums[j]",
        "        if total < k:",
        "            best = max(best, total)",
        "return best",
      ],
      code: `def two_sum_less_than_k(nums, k):
    best = -1
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            total = nums[i] + nums[j]
            if total < k:
                best = max(best, total)
    return best`,
      steps: [
        {
          title: "Two loops over every pair",
          body:
            "Every choice `i < j` is a candidate, so with `n = 8` there are 8·7/2 = **28 pairs** to test.\n\n`best` starts at `-1`: that is what we return if no pair stays below `k = 60`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "60" },
                { name: "best", value: "-1" },
                { name: "pairs", value: "28" },
              ],
            },
          ],
        },
        {
          title: "Add the pair: 34 + 23",
          body:
            "Compute the sum of exactly the two pointed cells - nothing else happens yet.\n\n`34 + 23 = 57`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "34 + 23", tone: "amber" }],
            },
            { kind: "calc", left: "34", op: "+", right: "23", result: "57" },
          ],
        },
        {
          title: "57 < 60 → best = 57",
          body:
            "Compare with `k = 60`: `57 < 60`, so the pair is valid and `best = max(-1, 57) = 57`.\n\nThis is the first bar every later pair must beat.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "34 + 23", tone: "mint" }],
            },
            { kind: "calc", left: "34", op: "+", right: "23", result: "57", verdict: "too-small", verdictText: "57 < k = 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "57", state: "found" }] },
          ],
        },
        {
          title: "Next pair: 34 + 1",
          body: "`j` advances to 2. Compute `34 + 1 = 35`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "34 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "34", op: "+", right: "1", result: "35" },
          ],
        },
        {
          title: "35 is valid but 35 < 57",
          body:
            "`35 < 60`, so the pair counts - but `max(57, 35)` is still 57. `best` only ever grows, so nothing changes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "34", op: "+", right: "1", result: "35", verdict: "too-small", verdictText: "valid, but below best 57" },
            { kind: "vars", items: [{ name: "best", value: "57", state: "muted" }] },
          ],
        },
        {
          title: "Next pair: 34 + 24",
          body: "`j = 3`: compute `34 + 24 = 58`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "34 + 24", tone: "amber" }],
            },
            { kind: "calc", left: "34", op: "+", right: "24", result: "58" },
          ],
        },
        {
          title: "58 < 60 → best = 58",
          body:
            "58 is below `k` and above the old best: `best = max(57, 58) = 58`.\n\nAs it turns out, no other pair in the array beats this one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "34 + 24", tone: "mint" }],
            },
            { kind: "calc", left: "34", op: "+", right: "24", result: "58", verdict: "too-small", verdictText: "58 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "58", state: "found" }] },
          ],
        },
        {
          title: "34 + 75 = 109 → rejected",
          body:
            "Compute `34 + 75 = 109`. This one is **not** below `k`, so the `if` body is skipped entirely - no max, no update.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "active", 3: "muted", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "34 + 75", tone: "amber" }],
            },
            { kind: "calc", left: "34", op: "+", right: "75", result: "109", verdict: "too-big", verdictText: "109 ≥ 60 → skip" },
          ],
        },
        {
          title: "All 28 pairs checked → 58",
          body:
            "The loops keep scanning the remaining pairs, but every valid sum is ≤ 58.\n\nReturn `best = 58`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "found", 3: "found", 1: "muted", 2: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            { kind: "answer", label: "return", value: "58", sub: "34 + 24" },
          ],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort + binary search",
      tagline: "Sort once, then for each number binary search the largest partner below k − x.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "best = -1",
        "for i, x in enumerate(nums):",
        "    want = k - x                  # partner must be < want",
        "    j = bisect_left(nums, want, i + 1) - 1",
        "    if j > i:",
        "        best = max(best, x + nums[j])",
        "return best",
      ],
      code: `import bisect
def two_sum_less_than_k(nums, k):
    nums.sort()
    best = -1
    for i, x in enumerate(nums):
        j = bisect.bisect_left(nums, k - x, i + 1) - 1
        if j > i:
            best = max(best, x + nums[j])
    return best`,
      steps: [
        {
          title: "Sort once: [1, 8, 23, 24, 33, 34, 54, 75]",
          body:
            "Sorted order makes the array searchable: for any limit, the values below it form a prefix.\n\n`bisect_left(nums, want, lo)` returns the first index ≥ `lo` whose value is ≥ `want` - exactly the boundary we need.",
          pseudoLine: 1,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Pay the sort once",
            text: "Sorting costs O(n log n), but every one of the n binary searches then costs only O(log n) instead of a full scan.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
            },
            { kind: "vars", items: [{ name: "k", value: "60" }, { name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 0: want = 60 − 1 = 59",
          body:
            "For `x = 1` a partner must satisfy `1 + y < 60`, i.e. `y < 60 − 1 = 59`.\n\n`want` is an exclusive limit - the partner must be strictly smaller.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "want = k − x", left: "60", op: "−", right: "1", result: "59" },
          ],
        },
        {
          title: "bisect_left(59) = 7 → j = 6",
          body:
            "The first value ≥ 59 is 75 at index 7, so every index before 7 qualifies and the largest partner is `j = 7 − 1 = 6` → `nums[6] = 54`.\n\n`j = 6 > i = 0`, so the pair is legal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active", 6: "compare", 7: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 1, to: 7 },
              caption: "search window starts at i + 1 = 1",
            },
            { kind: "vars", items: [{ name: "insertion", value: "7" }, { name: "j", value: "6" }, { name: "nums[j]", value: "54" }] },
          ],
        },
        {
          title: "Add: 1 + 54",
          body: "Compute the candidate sum before touching `best`: `1 + 54 = 55`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active", 6: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 6, label: "1 + 54", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "54", result: "55" },
          ],
        },
        {
          title: "55 < 60 → best = 55",
          body: "The sum is below `k`, so `best = max(-1, 55) = 55`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "54", result: "55", verdict: "too-small", verdictText: "55 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "55", state: "found" }] },
          ],
        },
        {
          title: "i = 1: want = 52 → j = 5 → 42",
          body:
            "`want = 60 − 8 = 52`; the first value ≥ 52 in the suffix is 54 at index 6, so `j = 5` (34).\n\nCompute `8 + 34 = 42`: valid, but below 55, so `best` stays.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 1: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "want = k − x", left: "60", op: "−", right: "8", result: "52" },
            { kind: "calc", left: "8", op: "+", right: "34", result: "42", verdict: "too-small", verdictText: "42 < best 55" },
            { kind: "vars", items: [{ name: "best", value: "55", state: "muted" }] },
          ],
        },
        {
          title: "i = 2: want = 37 → j = 5 → 57",
          body:
            "`want = 60 − 23 = 37`; the boundary is again index 6, so `j = 5`.\n\n`23 + 34 = 57 < 60` → `best = 57`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 2: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "want = k − x", left: "60", op: "−", right: "23", result: "37" },
            { kind: "calc", left: "23", op: "+", right: "34", result: "57", verdict: "too-small", verdictText: "57 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "57", state: "found" }] },
          ],
        },
        {
          title: "i = 3: want = 36 → j = 5 → 58",
          body:
            "`want = 60 − 24 = 36`, again `j = 5`.\n\n`24 + 34 = 58 < 60` → `best = 58` - the maximum for this input.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 3: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "want = k − x", left: "60", op: "−", right: "24", result: "36" },
            { kind: "calc", left: "24", op: "+", right: "34", result: "58", verdict: "too-small", verdictText: "58 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "58", state: "found" }] },
          ],
        },
        {
          title: "i = 4: want = 27 → j = 4 = i",
          body:
            "`want = 60 − 33 = 27`. Searching only the suffix `[5..7]`, the first value ≥ 27 is 34 at index 5, so `j = 4` - which is `i` itself.\n\nThe guard `j > i` fails, so nothing is counted. The same happens for `i = 5, 6, 7`: the only qualifying values lie at or before `i`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "muted" },
              ],
            },
            { kind: "calc", label: "want = k − x", left: "60", op: "−", right: "33", result: "27" },
            { kind: "vars", items: [{ name: "j > i", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 58",
          body:
            "No later starting index finds a better partner, so return 58.\n\nEach of the n numbers does one O(log n) binary search: O(n log n) overall, dominated by the sort.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "58", sub: "34 + 24 · O(n log n)" }],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Squeeze the ends: a valid sum moves left up, a too-big sum moves right down.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "best = -1",
        "left, right = 0, len(nums) - 1",
        "while left < right:",
        "    total = nums[left] + nums[right]",
        "    if total < k:",
        "        best = max(best, total)",
        "        left += 1",
        "    else:",
        "        right -= 1",
        "return best",
      ],
      code: `def two_sum_less_than_k(nums, k):
    nums.sort()
    best = -1
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total < k:
            best = max(best, total)
            left += 1
        else:
            right -= 1
    return best`,
      steps: [
        {
          title: "Start at both ends",
          body:
            "In sorted order the smallest value is at the left end and the largest at the right, so their sum is the biggest sum the current range can make.\n\n`left = 0`, `right = 7`, and `best = -1` until a valid sum appears.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "60" }, { name: "best", value: "-1" }] },
          ],
        },
        {
          title: "Add the ends: 1 + 75",
          body: "Compute the current pair first: `1 + 75 = 76`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active", 7: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 7, label: "1 + 75", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "75", result: "76" },
          ],
        },
        {
          title: "76 ≥ 60 → right moves left",
          body:
            "75 is the largest value left. Even paired with the smallest value (1) the sum is 76, so **every** pair containing 75 is at least 76 - all too big.\n\nDiscard 75: `right = 6`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active", 7: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 7, label: "discarded", tone: "muted" }],
            },
            { kind: "calc", left: "1", op: "+", right: "75", result: "76", verdict: "too-big", verdictText: "76 ≥ 60 → discard 75" },
          ],
        },
        {
          title: "Add again: 1 + 54",
          body: "`1 + 54 = 55`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "active", 6: "compare", 7: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 6, label: "1 + 54", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "54", result: "55" },
          ],
        },
        {
          title: "55 < 60 → best = 55, left = 1",
          body:
            "The sum is valid, and it is the best 1 can ever do - any smaller partner gives a smaller sum. Record `best = max(-1, 55) = 55` and move `left`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "found", 6: "found", 7: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 6, label: "1 + 54", tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "54", result: "55", verdict: "too-small", verdictText: "55 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "55", state: "found" }] },
          ],
        },
        {
          title: "8 + 54 = 62 ≥ 60 → right = 5",
          body:
            "`8 + 54 = 62`, still too big, so 54 is discarded too: `right = 5`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "out", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 6, label: "8 + 54", tone: "muted" }],
            },
            { kind: "calc", left: "8", op: "+", right: "54", result: "62", verdict: "too-big", verdictText: "62 ≥ 60 → discard 54" },
          ],
        },
        {
          title: "8 + 34 = 42 → best stays 55",
          body:
            "`8 + 34 = 42 < 60` - valid, but `max(55, 42) = 55`, so there is no update.\n\n34 is the largest partner 8 can get, so move `left` to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "out", 1: "found", 5: "found", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 5, label: "8 + 34", tone: "mint" }],
            },
            { kind: "calc", left: "8", op: "+", right: "34", result: "42", verdict: "too-small", verdictText: "42 < best 55" },
            { kind: "vars", items: [{ name: "best", value: "55", state: "muted" }] },
          ],
        },
        {
          title: "23 + 34 = 57 → best = 57",
          body:
            "`23 + 34 = 57 < 60`, which beats 55: `best = 57`, `left = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "out", 1: "out", 2: "found", 5: "found", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "23 + 34", tone: "mint" }],
            },
            { kind: "calc", left: "23", op: "+", right: "34", result: "57", verdict: "too-small", verdictText: "57 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "57", state: "found" }] },
          ],
        },
        {
          title: "24 + 34 = 58 → best = 58",
          body:
            "`24 + 34 = 58 < 60` → `best = 58`, `left = 4`.\n\nThis is the maximum: a larger sum with 24 would need a partner above 34, and every such sum overshoots 60.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 5: "found", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 5, label: "24 + 34", tone: "mint" }],
            },
            { kind: "calc", left: "24", op: "+", right: "34", result: "58", verdict: "too-small", verdictText: "58 < 60 → valid" },
            { kind: "vars", items: [{ name: "best", value: "58", state: "found" }] },
          ],
        },
        {
          title: "33 + 34 = 67 ≥ 60 → right = 4",
          body:
            "`33 + 34 = 67` is too big, so `right` moves to 4. Now `left == right == 4` and the loop ends.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "out", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 5, label: "33 + 34", tone: "muted" }],
            },
            { kind: "calc", left: "33", op: "+", right: "34", result: "67", verdict: "too-big", verdictText: "67 ≥ 60 → right moves" },
          ],
        },
        {
          title: "Return best = 58",
          body:
            "The window is empty (`left == right`), so every pair has been considered. Return `58`.\n\nEach iteration moves one pointer inward, so at most n sums are computed after the O(n log n) sort - optimal.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "58", sub: "34 + 24 · O(n log n)" }],
        },
      ],
    },
  ],
};
