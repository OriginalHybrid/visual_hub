import type { Lesson } from "../../lib/types";

export const containsDuplicateIII: Lesson = {
  question: 220,
  statement:
    "Given an integer array `nums` and two integers `indexDiff` and `valueDiff`, return `true` if there are two distinct indices `i` and `j` such that `abs(i - j) <= indexDiff` and `abs(nums[i] - nums[j]) <= valueDiff`. Return `false` otherwise.",
  example: {
    input: "nums = [1, 2, 3, 1], indexDiff = 3, valueDiff = 1",
    output: "true",
    explanation:
      "indices 0 and 1 hold 1 and 2: |1 - 0| = 1 <= 3 and |1 - 2| = 1 <= 1.",
  },
  tags: ["Array", "Sliding Window", "Bucket Sort", "Ordered Set"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force pairs",
      tagline: "Every pair inside the index window, checked for a small value gap.",
      time: "O(n · indexDiff)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    for j from i+1 to min(n-1, i+indexDiff):",
        "        if abs(nums[i] - nums[j]) <= valueDiff:",
        "            return True",
        "return False",
      ],
      code: `def contains_nearby_almost_duplicate(nums, index_diff, value_diff):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, min(n, i + index_diff + 1)):
            if abs(nums[i] - nums[j]) <= value_diff:
                return True
    return False`,
      steps: [
        {
          title: "Only j within indexDiff matter",
          body:
            "Both conditions must hold: indexes close **and** values close. The loop bound `j <= i + indexDiff` takes care of the index condition for free - so inside we only test the value gap.\n\nPin `i = 0`: `j` may be 1, 2 or 3.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "indexDiff", value: "3" },
                { name: "valueDiff", value: "1" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: value gap 2 − 1",
          body:
            "The two cells under the pointers are `1` and `2`. Compute their absolute difference before comparing anything: `|1 - 2| = 2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1 − 2|", tone: "amber" }],
            },
            { kind: "calc", label: "value gap", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Gap 1 ≤ valueDiff 1 → value condition holds",
          body:
            "`1 <= valueDiff = 1`, so the values are close enough - no need to try any other `j` for this `i`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1 − 2|", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "value gap",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ valueDiff = 1",
            },
          ],
        },
        {
          title: "Index gap 1 − 0 = 1 ≤ 3 → return true",
          body:
            "`j` never went past `i + indexDiff`, so the index condition is already guaranteed: `1 - 0 = 1 <= 3`. Both conditions hold - return `True`.\n\nWorst case this checks about n · indexDiff pairs: fine for small inputs, slow for large ones.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1 − 2|", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "index gap",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ indexDiff = 3",
            },
            { kind: "answer", label: "return", value: "true", sub: "indices 0 and 1" },
          ],
        },
      ],
    },
    {
      id: "sorted-window",
      name: "Sorted window (bisect)",
      tagline: "Keep the last indexDiff values sorted - only the immediate neighbours can be close in value.",
      time: "O(n · indexDiff) with a list · O(n log indexDiff) with a balanced BST",
      space: "O(indexDiff)",
      pseudocode: [
        "window = []                     # sorted",
        "for i, num in enumerate(nums):",
        "    if i > indexDiff:",
        "        remove nums[i - indexDiff - 1] from window",
        "    pos = position for num in window",
        "    if pos > 0 and num - window[pos - 1] <= valueDiff:",
        "        return True",
        "    if pos < len(window) and window[pos] - num <= valueDiff:",
        "        return True",
        "    insert num at pos",
        "return False",
      ],
      code: `from bisect import bisect_left

def contains_nearby_almost_duplicate(nums, index_diff, value_diff):
    window = []
    for i, num in enumerate(nums):
        if i > index_diff:
            window.pop(bisect_left(window, nums[i - index_diff - 1]))
        pos = bisect_left(window, num)
        if pos > 0 and num - window[pos - 1] <= value_diff:
            return True
        if pos < len(window) and window[pos] - num <= value_diff:
            return True
        window.insert(pos, num)
    return False`,
      steps: [
        {
          title: "Sorted window = nearest neighbours",
          body:
            "Keep the last `indexDiff` values in a **sorted** list. For a new value, the only candidates within `valueDiff` are its immediate neighbours in that order: the closest one below and the closest one above.\n\n`bisect_left` gives the insertion position `pos` - then compare `num` with `window[pos-1]` and `window[pos]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "indexDiff", value: "3" },
                { name: "valueDiff", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: bisect 1 into [] → pos 0",
          body:
            "The window is empty, so `pos = 0`. There is no left neighbour (`pos > 0` is false) and no right value (`pos < len` is false) - nothing to compare with.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "window", value: "[]" }, { name: "pos", value: "0" }] },
          ],
        },
        {
          title: "Insert 1 → window [1]",
          body:
            "No neighbour qualified, so `1` joins the sorted window at position 0. The window now mirrors the last `indexDiff` indexes - here just index 0.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "window (sorted)", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "i = 1: bisect 2 into [1] → pos 1",
          body:
            "`bisect_left([1], 2) = 1`: everything at index 0 is smaller. So the left neighbour is `window[0] = 1`, and the right neighbour `window[1]` does not exist.\n\nAlso `i > indexDiff` is false (`1 > 3`), so nothing is evicted yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "window (sorted)", values: [1], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "pos", value: "1" }] },
          ],
        },
        {
          title: "Left neighbour: 2 − 1",
          body:
            "Compute the gap to the closest smaller value: `num - window[pos-1] = 2 - 1 = 1`. This is the smallest possible gap to anything below 2 - if it fails, everything below fails.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "window (sorted)", values: [1], states: { 0: "compare" } },
            { kind: "calc", label: "num − window[pos−1]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 ≤ valueDiff 1 → return true",
          body:
            "The gap is within `valueDiff`, so indices 0 and 1 form a valid pair - and their index gap `1 <= 3` is guaranteed by the window. Return `True`.\n\nEviction (`i > indexDiff`) never fired on this short example; on longer arrays it keeps the window at most `indexDiff` values wide.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "num − window[pos−1]",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ valueDiff = 1",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(n log indexDiff) with a balanced BST",
            },
          ],
        },
      ],
    },
    {
      id: "buckets",
      name: "Buckets",
      tagline: "Split the number line into buckets of width valueDiff + 1 - check only three of them.",
      time: "O(n) expected",
      space: "O(indexDiff)",
      pseudocode: [
        "width = valueDiff + 1",
        "buckets = {}",
        "for i, num in enumerate(nums):",
        "    if i > indexDiff:",
        "        del buckets[nums[i - indexDiff - 1] // width]",
        "    b = num // width",
        "    for key in (b - 1, b, b + 1):",
        "        if key in buckets and abs(num - buckets[key]) <= valueDiff:",
        "            return True",
        "    buckets[b] = num",
        "return False",
      ],
      code: `def contains_nearby_almost_duplicate(nums, index_diff, value_diff):
    if index_diff <= 0 or value_diff < 0:
        return False
    width = value_diff + 1
    buckets = {}
    for i, num in enumerate(nums):
        if i > index_diff:
            del buckets[nums[i - index_diff - 1] // width]
        b = num // width
        for key in (b - 1, b, b + 1):
            if key in buckets and abs(num - buckets[key]) <= value_diff:
                return True
        buckets[b] = num
    return False`,
      steps: [
        {
          title: "Bucket width = valueDiff + 1",
          body:
            "Divide the number line into buckets of width `valueDiff + 1 = 2`. Two values within `valueDiff` can only land in the **same or adjacent** buckets - so three hash probes cover every candidate.\n\nEach bucket keeps at most one value: two values in one bucket already differ by less than the width.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "buckets", entries: [], emptyHint: "empty at the start" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "2" },
                { name: "indexDiff", value: "3" },
                { name: "valueDiff", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: bucket of 1 is 1 // 2 = 0",
          body:
            "Integer-divide the value by the width: `1 // 2 = 0`. That is the bucket index `b` - compute it first, then look around it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "bucket", left: "1", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Buckets −1, 0, 1 are empty → store 1",
          body:
            "Probe `b-1 = -1`, `b = 0` and `b+1 = 1`: all miss. Nothing nearby, so keep the value: `buckets[0] = 1`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "buckets", entries: [{ key: "0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1: bucket of 2 is 2 // 2 = 1",
          body:
            "`2 // 2 = 1`, so the buckets to probe are 0, 1 and 2. Also `i > indexDiff` is false (`1 > 3`), so nothing is evicted yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "bucket", left: "2", op: "//", right: "2", result: "1" },
            { kind: "hash", label: "buckets", entries: [{ key: "0", value: "1" }] },
          ],
        },
        {
          title: "Bucket 0 holds 1: |2 − 1|",
          body:
            "Probe the neighbours in order: bucket 0 contains the value 1. Compute the actual gap before comparing: `|2 - 1| = 2 - 1 = 1`.\n\nAdjacent buckets are not automatically close - the width only bounds values in the *same* bucket - so this explicit check is necessary.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [{ key: "0", value: "1", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "probe order", value: "0, 1, 2" },
                { name: "buckets[0]", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "value gap", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 ≤ valueDiff 1 → return true",
          body:
            "The gap is within `valueDiff` and the index gap is `1 <= 3`, so return `True`.\n\nEvery value costs at most three hash probes: O(n) expected time, O(indexDiff) space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "value gap",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ valueDiff = 1",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(n) expected · O(indexDiff) space",
            },
          ],
        },
      ],
    },
  ],
};
