import type { Lesson } from "../../lib/types";

export const maxSizeSubarraySumK: Lesson = {
  question: 325,
  statement:
    "Given an integer array `nums` and an integer `k`, return the maximum length of a subarray whose elements sum to `k`. If no subarray sums to `k`, return `0`. A subarray is a contiguous slice `nums[i..j]`.",
  example: {
    input: "nums = [1, -1, 5, -2, 3], k = 3",
    output: "4",
    explanation:
      "[1, -1, 5, -2] sums to 3 and has length 4. Shorter matches like [5, -2] or [3] exist, but none is longer.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every start, extend the end one cell at a time and keep a running sum.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        if total == k:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def max_subarray_len(nums, k):
    best = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Fix a start i = 0",
          body:
            "A subarray is fully described by its two ends `i` and `j`. The most literal solution fixes the start `i`, then lets the end `j` grow one cell at a time while carrying the running sum.\n\nWith `i = 0` and no cells yet, `total = 0` and `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "total", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + 1 = 1",
          body:
            "The first cell joins the window: `total = 0 + 1 = 1`.\n\n`1` is not `k = 3`, so nothing is recorded - but we do not stop: values can be negative, so the sum may still come back to `k`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: total = 1 + (-1) = 0",
          body:
            "`total = 1 + (-1) = 0` - the window grew, yet the sum went down.\n\nThis is exactly why the usual sliding window does not work here: with negative numbers you cannot shrink on \"too big\", because a longer window may still sum to `k`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "-1",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≠ k = 3",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 2: total = 0 + 5 = 5",
          body:
            "`total = 0 + 5 = 5`, now above `k`.\n\nStill no early exit: the next value is `-2`, which can pull the sum back down to 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "5",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > k = 3, but keep going",
            },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 3: total = 5 + (-2) = 3 → equals k",
          body:
            "`total = 5 + (-2) = 3`, exactly `k`.\n\nThe subarray `[1, -1, 5, -2]` is a match - but `best` is only updated on the next line, so nothing changes yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "-2",
              result: "3",
              verdict: "match",
              verdictText: "3 = k → a match",
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Record best = 4",
          body:
            "The match spans `j - i + 1 = 3 - 0 + 1 = 4` cells, so `best` becomes 4.\n\nFour out of five elements - a strong candidate already.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "length = j − i + 1",
              left: "(3 − 0)",
              op: "+",
              right: "1",
              result: "4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "j = 4: total = 3 + 3 = 6, no match",
          body:
            "The last cell gives `total = 3 + 3 = 6 ≠ 3`.\n\n`i = 0` is exhausted: every subarray starting at 0 has now been checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-big",
              verdictText: "6 ≠ k = 3",
            },
            { kind: "vars", items: [{ name: "total", value: "6" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "The other starts cannot beat 4",
          body:
            "`i = 1` never hits 3; `i = 2` finds `[5, -2]` (length 2); `i = 3` finds nothing; `i = 4` finds `[3]` (length 1). None beats 4.\n\nThe double loop checks all `n(n+1)/2 = 15` subarrays - correct, but quadratic.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
              caption: "the winning window",
            },
            { kind: "answer", label: "return", value: "4", sub: "length of [1, -1, 5, -2]" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums + scan",
      tagline: "Precompute every prefix sum, then any subarray sum becomes a single subtraction.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0] * (n + 1)",
        "for i in range(n):",
        "    prefix[i + 1] = prefix[i] + nums[i]",
        "best = 0",
        "for j in range(1, n + 1):",
        "    for i in range(j):",
        "        if prefix[j] - prefix[i] == k:",
        "            best = max(best, j - i)",
        "return best",
      ],
      code: `def max_subarray_len(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + nums[i]
    best = 0
    for j in range(1, n + 1):
        for i in range(j):
            if prefix[j] - prefix[i] == k:
                best = max(best, j - i)
    return best`,
      steps: [
        {
          title: "Build the prefix array",
          body:
            "`prefix[t]` is the sum of the first `t` elements, with `prefix[0] = 0` for the empty prefix.\n\nEach entry is the previous one plus a single element: 0, 1, 0, 5, 3, 6. One linear pass builds the whole table.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "prefix[t] = nums[0] + ... + nums[t-1]",
            },
          ],
        },
        {
          title: "sum(i..j) = prefix[j] − prefix[i]",
          body:
            "This is the payoff. A subarray `nums[i..j-1]` is \"everything up to `j`\" minus \"everything up to `i`\", so its sum is one subtraction on the prefix table.\n\nExample: `prefix[3] - prefix[1] = 5 - 1 = 4`, which is exactly `nums[1] + nums[2] = -1 + 5`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "nums[1..2]",
              values: [-1, 5],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdictText: "= -1 + 5" },
          ],
        },
        {
          title: "j = 1: 1 − 0 = 1, no match",
          body:
            "For `j = 1` the only inner index is `i = 0`: `prefix[1] - prefix[0] = 1 - 0 = 1 ≠ 3`.\n\nThat is the subarray `[1]` - correct, but too short to be the answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 3",
            },
          ],
        },
        {
          title: "j = 2: 0 − 0 = 0 and 0 − 1 = -1",
          body:
            "Now `i` takes two values: `0 - 0 = 0` and `0 - 1 = -1`. Neither equals 3.\n\nNotice the pattern: for each `j`, every earlier `i` is tested - `j` comparisons for one `j`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i = 0", value: "0 − 0 = 0" },
                { name: "i = 1", value: "0 − 1 = -1" },
              ],
            },
          ],
        },
        {
          title: "j = 3: 5 − 0 = 5, 5 − 1 = 4, 5 − 0 = 5",
          body:
            "Three subtractions for `j = 3`, all different from 3.\n\nNothing found, but the table makes each check a single operation - and that is what we will exploit next.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i = 0", value: "5 − 0 = 5" },
                { name: "i = 1", value: "5 − 1 = 4" },
                { name: "i = 2", value: "5 − 0 = 5" },
              ],
            },
          ],
        },
        {
          title: "j = 4: 3 − 0 = 3 → match, best = 4",
          body:
            "`prefix[4] = 3` and `prefix[0] = 0` differ by exactly `k`: `3 - 0 = 3`.\n\nThe subarray is `nums[0..3]`, length `j - i = 4 - 0 = 4`, so `best = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 4 },
              ],
              connectors: [{ from: 0, to: 4, label: "3 − 0", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "= k → length 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "j = 4: i = 2 gives 3 − 0 = 3 too, but length 2",
          body:
            "`prefix[2] = 0`, so `3 - 0 = 3` matches again - for the subarray `nums[2..3] = [5, -2]`.\n\n`best = max(4, 4 - 2) = max(4, 2) = 4`: the match is real, but shorter, so the record stays.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "compare", 4: "found" },
              pointers: [
                { name: "i", index: 2, tone: "mint" },
                { name: "j", index: 4 },
              ],
              connectors: [{ from: 2, to: 4, label: "3 − 0", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "length = j − i",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "j = 5: only i = 4 matches, length 1",
          body:
            "`prefix[5] = 6`, and the only earlier prefix equal to `6 - 3 = 3` is at index 4: `6 - 3 = 3`, length `5 - 4 = 1`.\n\nThat is the subarray `[3]`. The record survives at 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "found", 5: "compare" },
              pointers: [
                { name: "i", index: 4, tone: "mint" },
                { name: "j", index: 5 },
              ],
              connectors: [{ from: 4, to: 5, label: "6 − 3", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdictText: "= k, length 1",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "All `n(n+1)/2 = 15` pairs were tested and 4 is the longest match.\n\nThe scan is still quadratic - but it reveals the question we really want to answer for each `j`: *was there an earlier prefix equal to* `prefix[j] - k`?",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 0, 5, 3, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "best = j − i over all prefix pairs" },
          ],
        },
      ],
    },
    {
      id: "prefix-hash",
      name: "Prefix sum hash map",
      tagline: "Store the earliest index of each prefix sum, then each j is one dictionary lookup.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "first = {0: -1}              # prefix sum → earliest index",
        "total = best = 0",
        "for i, num in enumerate(nums):",
        "    total += num",
        "    if total - k in first:",
        "        best = max(best, i - first[total - k])",
        "    if total not in first:",
        "        first[total] = i",
        "return best",
      ],
      code: `def max_subarray_len(nums, k):
    first = {0: -1}
    total = best = 0
    for i, num in enumerate(nums):
        total += num
        if total - k in first:
            best = max(best, i - first[total - k])
        if total not in first:
            first[total] = i
    return best`,
      steps: [
        {
          title: "Setup: first = {0: -1}",
          body:
            "The scan in the previous approach asked, for each `j`: is `prefix[j] - k` among the earlier prefixes? A dictionary answers that in O(1) - if we remember each prefix sum.\n\n`first` maps a prefix sum to the **earliest** index where it appeared. It starts as `{0: -1}`: the empty prefix has sum 0 before index 0, which is what makes `i - (-1) = i + 1` count the first element too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [{ key: "0", value: "-1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: total = 0 + 1 = 1",
          body:
            "`total` is the running prefix sum: `total = 0 + 1 = 1` after the first element.\n\nCompute it first; the lookup happens on the next line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "total += nums[0]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 0: 1 − 3 = -2 is not in first → store 1 → 0",
          body:
            "Look for `total - k = 1 - 3 = -2`: not in `first`, so no subarray ends here.\n\nRemember the new prefix: `first[1] = 0`. Later, if some prefix equals `1 + 3 = 4`, we will know a subarray summing to 3 starts right after index 0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "look for total − k",
              left: "1",
              op: "−",
              right: "3",
              result: "-2",
              verdict: "too-small",
              verdictText: "not found",
            },
          ],
        },
        {
          title: "i = 1: total = 1 + (-1) = 0, keep the old index",
          body:
            "`total` returns to 0. The lookup `0 - 3 = -3` misses.\n\nAnd `0` is **already** in `first` (at -1). Do not overwrite it: the earliest index always yields the longest subarray, so a repeated prefix is ignored.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "active" },
                { key: "1", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "look for total − k",
              left: "0",
              op: "−",
              right: "3",
              result: "-3",
              verdict: "too-small",
              verdictText: "not found",
            },
          ],
        },
        {
          title: "i = 2: total = 5, store 5 → 2",
          body:
            "`total = 0 + 5 = 5`. The lookup `5 - 3 = 2` misses, so we store `first[5] = 2`.\n\nThree entries now - each one a promise: if a later prefix equals this sum plus 3, we have a subarray.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "5", value: "2", state: "new" },
              ],
            },
            { kind: "calc", label: "look for total − k", left: "5", op: "−", right: "3", result: "2", verdict: "too-small", verdictText: "not found" },
          ],
        },
        {
          title: "i = 3: total = 3, and 3 − 3 = 0 is in first → best = 4",
          body:
            "`total = 5 + (-2) = 3`. Now `total - k = 3 - 3 = 0` **is** in `first`, stored at index -1.\n\nThe subarray is `nums[0..3]`, length `i - first[0] = 3 - (-1) = 4` - the same match we found by scanning, in one lookup. Afterwards the new prefix is stored too: `first[3] = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 5, -2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "1", value: "0" },
                { key: "5", value: "2" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "look for total − k", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "found at -1" },
            {
              kind: "calc",
              label: "length = i − first[0]",
              left: "3",
              op: "−",
              right: "(-1)",
              result: "4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }, { name: "i", value: "3" }] },
          ],
        },
        {
          title: "i = 4: total = 6, 6 − 3 = 3 at index 3 → length 1",
          body:
            "`total = 3 + 3 = 6`, and `6 - 3 = 3` was stored at index 3 one step earlier.\n\nLength `4 - 3 = 1` - the subarray `[3]`. `best = max(4, 1)` stays 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "5", value: "2" },
                { key: "3", value: "3" },
                { key: "6", value: "4", state: "new" },
              ],
            },
            { kind: "calc", label: "look for total − k", left: "6", op: "−", right: "3", result: "3", verdict: "match", verdictText: "found at 3" },
            {
              kind: "calc",
              label: "length = i − first[3]",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < best 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "One pass, one dictionary lookup and at most one insert per element: O(n) time and O(n) space.\n\nKeeping only the earliest index of each sum is what guarantees the maximum length.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "first (final)",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "5", value: "2" },
                { key: "3", value: "3" },
                { key: "6", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
