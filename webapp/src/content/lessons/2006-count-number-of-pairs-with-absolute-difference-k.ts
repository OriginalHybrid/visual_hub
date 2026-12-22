import type { Lesson } from "../../lib/types";

export const countNumberOfPairsWithAbsoluteDifferenceK: Lesson = {
  question: 2006,
  statement:
    "Given an integer array `nums` and an integer `k`, return the number of pairs `(i, j)` where `i < j` and `|nums[i] - nums[j]| == k`.",
  example: {
    input: "nums = [1,2,2,1], k = 1",
    output: "4",
    explanation: "The pairs with difference 1 are (0,1), (0,2), (1,3) and (2,3).",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Check every pair once and count the differences that equal k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if abs(nums[i] - nums[j]) == k:",
        "            count += 1",
        "return count",
      ],
      code: `def count_pairs(nums, k):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if abs(nums[i] - nums[j]) == k:
                count += 1
    return count`,
      steps: [
        {
          title: "Pin i = 0, scan j to its right",
          body:
            "A valid pair needs two **different** indices with `i < j`, so we pin `i` and only look at `j` after it.\n\nWith `n = 4` there are 4·3/2 = **6 pairs** in total. Start at `i = 0`, `j = 1`, `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair: |1 − 2|",
          body:
            "Take the two cells the loops point at: `nums[0] = 1` and `nums[1] = 2`.\n\nThe absolute difference is `|1 - 2| = 1`, which equals `k`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1 − 2|", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "|1 − 2|",
              op: "==",
              right: "k = 1",
              result: "True",
              verdict: "match",
              verdictText: "difference equals k → count it",
            },
          ],
        },
        {
          title: "count becomes 1",
          body:
            "The condition held, so `count += 1`.\n\nPair (0, 1) is a hit. The inner loop then moves `j` to the next index.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Second hit: count = 2",
          body:
            "`j = 2` holds another 2, so `|1 - 2| = 1 = k` again and `count` grows to 2.\n\nOne pair is left for `i = 0`: the value at `j = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "|1 − 2|", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "|1 − 2|",
              op: "==",
              right: "k = 1",
              result: "True",
              verdict: "match",
              verdictText: "count → 2",
            },
          ],
        },
        {
          title: "j = 3: |1 − 1| = 0",
          body:
            "The last pair for `i = 0` is (0, 3): `|1 - 1| = 0`, which is not `k`.\n\nNo increment - `count` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "|1 − 1|", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "|1 − 1|",
              op: "==",
              right: "k = 1",
              result: "False",
              verdict: "too-small",
              verdictText: "0 ≠ 1 → skip",
            },
          ],
        },
        {
          title: "The rest of the scan",
          body:
            "`i = 1` checks (1, 2) and (1, 3); `i = 2` checks (2, 3). Their differences are `|2 - 2| = 0`, `|2 - 1| = 1` and `|2 - 1| = 1`, adding two more hits.\n\nFinal count: 2 + 2 = **4**.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "(1,2)", value: "|2−2| = 0" },
                { name: "(1,3)", value: "|2−1| = 1 ✓" },
                { name: "(2,3)", value: "|2−1| = 1 ✓" },
                { name: "count", value: "4" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "pairs: (0,1), (0,2), (1,3), (2,3)",
            },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Sort once, then bisect the block of x + k instead of scanning for it.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "count = 0",
        "for i, x in enumerate(nums):",
        "    target = x + k",
        "    lo = first index >= i+1 with value >= target",
        "    hi = first index >= i+1 with value > target",
        "    count += hi - lo",
        "return count",
      ],
      code: `import bisect

def count_pairs(nums, k):
    nums.sort()
    count = 0
    for i, x in enumerate(nums):
        target = x + k
        lo = bisect.bisect_left(nums, target, i + 1)
        hi = bisect.bisect_right(nums, target, i + 1)
        count += hi - lo
    return count`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, all copies of a value sit in one **contiguous block**.\n\nSo instead of scanning for partners one by one, we can binary-search the block of `x + k`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · target = 2",
          body:
            "For `x = nums[0] = 1`, the only possible partner value is `x + k = 1 + 1 = 2`.\n\nWe need copies of 2 that sit **after** index 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "target", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Bisect the block of 2s",
          body:
            "`bisect_left` finds the first 2 at index 2; `bisect_right` finds the end of the block at index 4.\n\n`hi - lo = 4 - 2 = 2` matching partners.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 2, to: 3 },
              caption: "the block of values equal to target",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "4" },
                { name: "count", value: "2" },
              ],
            },
            { kind: "calc", left: "hi − lo", op: "=", right: "4 − 2", result: "2" },
          ],
        },
        {
          title: "i = 1 · same block again",
          body:
            "`x` is another 1, so `target = 2` again and the block is still indices 2..3: two more pairs.\n\n`count` becomes 2 + 2 = 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
              states: { 1: "active", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "count", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "i = 2 · target = 3",
          body:
            "`x = 2` needs a 3: `2 + 1 = 3`. There is no 3, so `lo = hi = 4` and nothing is added.\n\nThe same happens for the last 2 at `i = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "lo", value: "4" },
                { name: "hi", value: "4" },
                { name: "count", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return count",
          body:
            "No more pairs: the answer is 4.\n\nEach index costs two binary searches, so the loop is O(n log n) - far fewer checks than comparing all n² pairs.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "hash-pair-counting",
      name: "Hash pair counting",
      tagline: "One pass: each value counts the partners already seen in a dictionary.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = {}            # value -> times seen",
        "count = 0",
        "for x in nums:",
        "    count += seen[x - k] + seen[x + k]   # missing keys are 0",
        "    seen[x] += 1",
        "return count",
      ],
      code: `def count_pairs(nums, k):
    seen = {}
    count = 0
    for x in nums:
        count += seen.get(x - k, 0)
        count += seen.get(x + k, 0)
        seen[x] = seen.get(x, 0) + 1
    return count`,
      steps: [
        {
          title: "x = 1 · partners 0 and 2",
          body:
            "An earlier value differs from `x` by `k` exactly when it is `x - k` or `x + k`.\n\nFor `x = 1`: `1 - 1 = 0` and `1 + 1 = 2`. `seen` is empty, so neither exists yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "x − k", op: "=", right: "1 − 1", result: "0" },
            { kind: "calc", left: "x + k", op: "=", right: "1 + 1", result: "2" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
          ],
        },
        {
          title: "Remember 1",
          body:
            "Both lookups return 0, so `count` stays 0.\n\nThen the current value is recorded: `seen[1] = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 2 · partner 1 exists",
          body:
            "`2 - 1 = 1` and `2 + 1 = 3`.\n\nThis time `seen` already contains 1 - one earlier element can pair with the current 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "x − k", op: "=", right: "2 − 1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count += seen[1] → 1",
          body:
            "The lookup `seen.get(1, 0)` returns 1, so `count` becomes 1. The lookup for 3 misses.\n\nStore the current value as well: `seen[2] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "count + seen[1]", op: "=", right: "0 + 1", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The second 2 pairs too",
          body:
            "At index 2, `x = 2` again: `seen[1]` is still 1, so `count` grows to 2.\n\n`seen[2]` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "count + seen[1]", op: "=", right: "1 + 1", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "x = 1 finds two 2s",
          body:
            "At index 3, `x = 1`: the partners are 0 (miss) and 2 (seen **twice**).\n\n`count = 2 + 2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              connectors: [
                { from: 3, to: 1, label: "2", tone: "mint" },
                { from: 3, to: 2, label: "2", tone: "mint" },
              ],
            },
            { kind: "calc", left: "count + seen[2]", op: "=", right: "2 + 2", result: "4" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop is done: every pair was counted exactly once - when its **right** element was processed.\n\nOne dictionary pass, O(n) time and O(n) space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
