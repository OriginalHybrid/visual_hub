import type { Lesson } from "../../lib/types";

export const subarraySumEqualsK: Lesson = {
  question: 560,
  statement:
    "Given an integer array `nums` and an integer `k`, return the number of contiguous subarrays whose sum equals `k`. A subarray is a non-empty slice `nums[i..j]`.",
  example: {
    input: "nums = [1, 1, 1], k = 2",
    output: "2",
    explanation: "The subarrays [1, 1] at indices 0-1 and [1, 1] at indices 1-2 both sum to 2.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every start, extend the end and carry a running sum - count whenever it hits k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        if total == k:",
        "            count += 1",
        "return count",
      ],
      code: `def subarray_sum(nums, k):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                count += 1
    return count`,
      steps: [
        {
          title: "Pin the start i = 0",
          body:
            "A subarray is fixed by two ends `i <= j`. The most literal solution pins a start, then grows the end one cell at a time while carrying a running sum.\n\nWith `i = 0`, `total` resets to 0 and `count` is still 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "count", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + 1 = 1",
          body:
            "The first cell joins the window `[0..0]`: `total = 0 + 1 = 1`.\n\n`1` is not `k = 2`, so `count` stays 0 and `j` moves right.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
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
              verdictText: "1 ≠ k = 2",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 1: total = 1 + 1 = 2",
          body:
            "The window grows to `[0..1]`: `total = 1 + 1 = 2`.\n\nThis time the sum equals `k = 2`. We only computed it here - the counting happens on the next line.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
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
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 = k",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Match → count = 1",
          body:
            "`total == k`, so `count` becomes 1. The matching subarray is `[1, 1]` at indices 0-1.\n\nWe keep going - an overlapping subarray may also sum to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }, { name: "total", value: "2" }] },
          ],
        },
        {
          title: "j = 2: total = 2 + 1 = 3",
          body:
            "One more cell for the same start: `total = 2 + 1 = 3`.\n\n`3 ≠ 2`, nothing is counted - and `j` is at the end, so start 0 is finished.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 ≠ k = 2",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Next start: i = 1",
          body:
            "The outer loop advances. `i = 1` and `total` resets to 0 - a subarray starting at 1 can never include index 0.\n\n`count` keeps its value across starts.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 1: total = 0 + 1 = 1",
          body:
            "First cell of this start: `total = 0 + 1 = 1`.\n\nNot 2 yet - grow the window.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 2",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "j = 2: total = 1 + 1 = 2",
          body:
            "`total = 1 + 1 = 2` - equals `k` again. The window `[1..2]` is the second `[1, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 = k",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Match → count = 2",
          body:
            "Count it: `count = 2`. The two subarrays overlap at index 1 - that is allowed, they are different slices.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "out", 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: total = 0 + 1 = 1",
          body:
            "The last start has a single cell: `j = 2` only, `total = 0 + 1 = 1`.\n\nNo match - the loops are done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 2",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every start and every end was tried, so `count` is exact: `2`.\n\nCorrect - but for `n = 1000` this performs about half a million additions. The next approaches make each check cheaper.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "matching windows: [0..1] and [1..2]",
            },
            { kind: "answer", label: "return", value: "2", sub: "two subarrays sum to 2" },
          ],
        },
      ],
    },
    {
      id: "prefix-array",
      name: "Prefix sums",
      tagline: "Write down every running total, then count pairs of prefix cells whose difference is k.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for num in nums:",
        "    prefix.append(prefix[-1] + num)",
        "count = 0",
        "for p in range(len(prefix)):",
        "    for q in range(p + 1, len(prefix)):",
        "        if prefix[q] - prefix[p] == k:",
        "            count += 1",
        "return count",
      ],
      code: `def subarray_sum(nums, k):
    prefix = [0]
    for num in nums:
        prefix.append(prefix[-1] + num)
    count = 0
    for p in range(len(prefix)):
        for q in range(p + 1, len(prefix)):
            if prefix[q] - prefix[p] == k:
                count += 1
    return count`,
      steps: [
        {
          title: "Build the prefix array",
          body:
            "Write down every running total: `prefix[i]` is the sum of the first `i` numbers, so `prefix[0] = 0` and `prefix[i+1] = prefix[i] + nums[i]`.\n\nThe payoff: the sum of `nums[p..q-1]` is simply `prefix[q] - prefix[p]`. A subarray becomes a difference of two cells.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              caption: "prefix[i] = nums[0] + ... + nums[i-1]",
            },
            {
              kind: "calc",
              label: "last append",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
          ],
        },
        {
          title: "p = 0, q = 1: 1 − 0 = 1",
          body:
            "Take two prefix cells; `q` must be right of `p`. They describe `nums[0..0]`, worth `prefix[1] - prefix[0] = 1 - 0 = 1`.\n\n`1 ≠ k = 2` - no match.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 2",
            },
          ],
        },
        {
          title: "p = 0, q = 2: 2 − 0 = 2",
          body:
            "`q` moves one right: the subarray is `nums[0..1]` and its sum is `prefix[2] - prefix[0] = 2 - 0 = 2`.\n\nEquals `k` - the next line will count it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "2 = k",
            },
          ],
        },
        {
          title: "Match → count = 1",
          body:
            "`count` becomes 1. Notice the pair is `(p, q) = (0, 2)` - two prefix cells describe one subarray.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "p = 0, q = 3: 3 − 0 = 3",
          body:
            "Last `q` for this `p`: `prefix[3] - prefix[0] = 3 - 0 = 3`, over `nums[0..2]`.\n\n`3 ≠ 2` - no count.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "too-big",
              verdictText: "3 ≠ k = 2",
            },
          ],
        },
        {
          title: "p = 1, q = 2: 2 − 1 = 1",
          body:
            "Now `p` moves to 1: `prefix[2] - prefix[1] = 2 - 1 = 1`, over `nums[1..1]`.\n\nNo match.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ k = 2",
            },
          ],
        },
        {
          title: "p = 1, q = 3: 3 − 1 = 2",
          body:
            "`prefix[3] - prefix[1] = 3 - 1 = 2`, over `nums[1..2]`.\n\nEquals `k` again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 1: "visited", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 = k",
            },
          ],
        },
        {
          title: "Match → count = 2",
          body:
            "`count` becomes 2. The last remaining pair `(2, 3)` gives `3 - 2 = 1`, so the final count stays 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3],
              states: { 1: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All pairs were checked: six differences, two of them equal to `k`.\n\nThis is the same O(n²) work as brute force, but the prefix view is exactly what the next approach speeds up.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) pairs · O(n) prefix array" }],
        },
      ],
    },
    {
      id: "prefix-counter",
      name: "Prefix sum counter",
      tagline: "One pass: remember how many times each prefix sum appeared, and each new prefix looks up its partner instantly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "prefix = 0",
        "seen = {0: 1}",
        "for num in nums:",
        "    prefix += num",
        "    count += seen.get(prefix - k, 0)",
        "    seen[prefix] = seen.get(prefix, 0) + 1",
        "return count",
      ],
      code: `def subarray_sum(nums, k):
    count = 0
    prefix = 0
    seen = {0: 1}
    for num in nums:
        prefix += num
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count`,
      steps: [
        {
          title: "Seed seen with prefix 0",
          body:
            "A subarray `nums[p..i]` sums to `k` exactly when `prefix[i+1] - prefix[p] = k`, i.e. when `prefix[p] = prefix[i+1] - k`.\n\nSo while scanning we only need to know **how many earlier prefixes** equal the current prefix minus `k`. Before the loop, the empty prefix `0` has appeared once: `seen = {0: 1}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "seen (prefix → times)", entries: [{ key: "0", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "prefix", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "index 0: prefix = 0 + 1 = 1",
          body:
            "Add the first number to the running prefix: `prefix = 0 + 1 = 1`.\n\nCompute it first - the lookup comes next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "1" }] },
          ],
        },
        {
          title: "Look up need = 1 − 2 = −1",
          body:
            "The partner we need is `prefix - k = 1 - 2 = -1`. If a prefix sum of −1 had been seen before, the slice between it and now would sum to 2.\n\n`seen` only holds 0, so the lookup misses and `count` gains 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "need = prefix − k",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "1" }], emptyHint: "−1 not found" },
            {
              kind: "vars",
              items: [
                { name: "need", value: "−1" },
                { name: "matches", value: "0", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Record prefix 1",
          body:
            "After the lookup, store the current prefix: `seen[1] = 1`. Future positions can now find it.\n\nOrder matters - recording **before** looking up would let a subarray pair with itself.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "index 1: prefix = 1 + 1 = 2",
          body: "`prefix = 1 + 1 = 2`. Compute, then look up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Look up need = 2 − 2 = 0 → found",
          body:
            "`need = 2 - 2 = 0`, and `seen[0] = 1`: one earlier prefix equals 0 (the empty prefix).\n\nThat means `nums[0..1]` sums to `k`, so `count += 1` → `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "need = prefix − k", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "0 is in seen" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Record prefix 2",
          body: "Store the new prefix: `seen[2] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "index 2: prefix = 2 + 1 = 3",
          body: "Last number: `prefix = 2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Look up need = 3 − 2 = 1 → found",
          body:
            "`need = 3 - 2 = 1`, and `seen[1] = 1`. So `nums[1..2]` sums to `k` and `count` becomes 2.\n\nEvery prefix is inserted once and queried once - the whole scan is O(n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "need = prefix − k", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "1 is in seen" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Loop ends → return count = 2",
          body:
            "After recording `seen[3] = 1` the loop ends and `count = 2` is returned - the two `[1, 1]` subarrays.\n\nOne pass, O(n) time, O(n) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
