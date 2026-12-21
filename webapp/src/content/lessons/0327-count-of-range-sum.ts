import type { Lesson } from "../../lib/types";

export const countOfRangeSum: Lesson = {
  question: 327,
  statement:
    "Given an integer array `nums` and two integers `lower` and `upper`, return the number of range sums that lie in `[lower, upper]` inclusive. A range sum is the sum of a contiguous subarray `nums[i..j]` where `i <= j`.",
  example: {
    input: "nums = [-2, 5, -1], lower = -2, upper = 2",
    output: "3",
    explanation:
      "The valid range sums are [-2] = -2, [-2, 5, -1] = 2 and [-1] = -1. The other three ([5] = 5, [5, -1] = 4, [-2, 5] = 3) are outside [-2, 2].",
  },
  tags: ["Array", "Divide and Conquer", "Binary Indexed Tree", "Merge Sort", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every subarray, keep a running sum, and test the range.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        if lower <= total <= upper:",
        "            count += 1",
        "return count",
      ],
      code: `def count_range_sum(nums, lower, upper):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if lower <= total <= upper:
                count += 1
    return count`,
      steps: [
        {
          title: "i = 0: every subarray starts here",
          body:
            "A range sum is just a subarray sum. Fix its start `i`, then let `j` walk right while `total` accumulates `nums[i..j]`.\n\nWith `n = 3` there are 3 + 2 + 1 = 6 subarrays - we will simply test them all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lower", value: "-2" },
                { name: "upper", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + (-2)",
          body:
            "Reset `total = 0` and add the first element of the subarray. Compute the sum before comparing anything.\n\n`0 + (-2) = -2` - the subarray `[-2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "(-2)", result: "-2" },
          ],
        },
        {
          title: "Check -2 in [-2, 2] → count 1",
          body:
            "Now decide: is `-2` between `lower = -2` and `upper = 2`? Yes - it equals the lower bound, and the interval is inclusive.\n\nSo `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "-2", op: "in", right: "[-2, 2]", result: "True", verdict: "match", verdictText: "-2 ≥ -2 and -2 ≤ 2" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 1: total = -2 + 5",
          body:
            "Grow the same subarray by one cell: `-2 + 5 = 3`. No restart - `total` already held the sum of `nums[0..0]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "-2", op: "+", right: "5", result: "3" },
          ],
        },
        {
          title: "3 > upper → not counted",
          body:
            "`3` is not in `[-2, 2]`: it is above the upper bound. `count` stays 1 and we keep extending.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "3", op: "in", right: "[-2, 2]", result: "False", verdict: "too-big", verdictText: "3 > 2" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "j = 2: total = 3 + (-1)",
          body:
            "Extend once more: `3 + (-1) = 2`. The subarray is now the whole array, `[-2, 5, -1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "3", op: "+", right: "(-1)", result: "2" },
          ],
        },
        {
          title: "2 in [-2, 2] → count 2",
          body:
            "`2` is exactly the upper bound, so it counts. `count` becomes 2 and `j` has reached the end - the next `i` starts a fresh `total`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "in", right: "[-2, 2]", result: "True", verdict: "match", verdictText: "2 ≤ 2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 5 and 4 are both too big",
          body:
            "Move `i` to 1 and reset `total = 0`. First `0 + 5 = 5`, then `5 + (-1) = 4` - both exceed the upper bound 2.\n\nNo new count from this start.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "out", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5", verdict: "too-big", verdictText: "5 > 2 → skip" },
            { kind: "calc", left: "5", op: "+", right: "(-1)", result: "4", verdict: "too-big", verdictText: "4 > 2 → skip" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "i = 2: total = -1 → count 3",
          body:
            "Last start: `i = 2`, `j = 2`, `total = 0 + (-1) = -1`. That lies in `[-2, 2]`, so `count` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 5, -1],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "(-1)", result: "-1" },
            { kind: "calc", left: "-1", op: "in", right: "[-2, 2]", result: "True", verdict: "match", verdictText: "-1 ≥ -2" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All 6 subarrays were tested and 3 of them had a sum in range.\n\nThe work is 3 + 2 + 1 = 6 additions for n = 3 - about n²/2 in general. The next approaches avoid re-adding the same elements over and over.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [-2, 5, -1] },
            { kind: "answer", label: "return", value: "3", sub: "6 subarrays checked" },
          ],
        },
      ],
    },
    {
      id: "sorted-prefix-list",
      name: "Prefix sums + sorted list",
      tagline: "A range sum is a prefix difference; keep old prefixes sorted and binary search the window that qualifies.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "seen, count = [], 0",
        "for p in prefix:",
        "    lo, hi = p - upper, p - lower",
        "    count += bisect_right(seen, hi) - bisect_left(seen, lo)",
        "    insort(seen, p)",
        "return count",
      ],
      code: `from bisect import bisect_left, bisect_right, insort

def count_range_sum(nums, lower, upper):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    seen, count = [], 0
    for p in prefix:
        lo, hi = p - upper, p - lower
        count += bisect_right(seen, hi) - bisect_left(seen, lo)
        insort(seen, p)
    return count`,
      steps: [
        {
          title: "Prefix sums: [0, -2, 3, 2]",
          body:
            "`prefix[0] = 0` stands for the empty prefix, and `prefix[k]` is the sum of the first k numbers: `0`, `0 + (-2) = -2`, `-2 + 5 = 3`, `3 + (-1) = 2`.\n\nNow every subarray sum is a difference: `nums[i..j] = prefix[j+1] - prefix[i]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [-2, 5, -1] },
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              caption: "prefix[k] = sum of the first k numbers",
            },
          ],
        },
        {
          title: "p = 0: window is [-2, 2]",
          body:
            "Process prefixes left to right. For the current `p`, an earlier prefix `a` forms a valid range when `lower ≤ p - a ≤ upper`, which rearranges to `p - upper ≤ a ≤ p - lower`.\n\nSo compute the window first: `lo = 0 - 2 = -2` and `hi = 0 - (-2) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            { kind: "calc", label: "lo = p - upper", left: "0", op: "−", right: "2", result: "-2" },
            { kind: "calc", label: "hi = p - lower", left: "0", op: "−", right: "(-2)", result: "2" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no earlier prefix yet" },
          ],
        },
        {
          title: "p = 0: bisects find 0 values",
          body:
            "`bisect_left(seen, -2)` and `bisect_right(seen, 2)` both return 0 because `seen` is empty: `0 - 0 = 0` new ranges.\n\nThen insert `p = 0`; `seen` stays sorted: `[0]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "bisect_left(seen, -2)", value: "0" }, { name: "bisect_right(seen, 2)", value: "0" }, { name: "count", value: "0" }] },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0" },
            { kind: "array", label: "seen (sorted)", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "p = -2: window is [-4, 0]",
          body:
            "Next prefix `p = -2`. Compute the window: `lo = -2 - 2 = -4` and `hi = -2 - (-2) = 0`.\n\nAny earlier prefix inside `[-4, 0]` would give a valid range sum.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "calc", label: "lo = p - upper", left: "-2", op: "−", right: "2", result: "-4" },
            { kind: "calc", label: "hi = p - lower", left: "-2", op: "−", right: "(-2)", result: "0" },
            { kind: "array", label: "seen (sorted)", values: [0] },
          ],
        },
        {
          title: "p = -2: 0 lies inside → count 1",
          body:
            "`bisect_right([0], 0) = 1` (everything ≤ 0) and `bisect_left([0], -4) = 0` (nothing < -4), so `1 - 0 = 1` earlier prefix qualifies.\n\nCheck the actual difference: `p - a = -2 - 0 = -2`, which is inside `[-2, 2]`. `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "bisect_left(seen, -4)", value: "0" }, { name: "bisect_right(seen, 0)", value: "1" }, { name: "count", value: "1", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "check the pair", left: "-2", op: "−", right: "0", result: "-2", verdict: "match", verdictText: "inside [-2, 2]" },
          ],
        },
        {
          title: "Insert -2: seen = [-2, 0]",
          body:
            "`insort(seen, -2)` shifts 0 one slot right and places -2 at the front. `seen` is always sorted, so the bisects stay correct.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [-2, 0], states: { 0: "active", 1: "visited" } },
          ],
        },
        {
          title: "p = 3: window [1, 5] finds nothing",
          body:
            "`lo = 3 - 2 = 1`, `hi = 3 - (-2) = 5`. In `seen = [-2, 0]`, `bisect_left(seen, 1) = 2` and `bisect_right(seen, 5) = 2`, so `2 - 2 = 0`.\n\nBoth stored prefixes are too small - `3 - (-2) = 5` and `3 - 0 = 3` both exceed the upper bound.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", label: "lo", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "hi", left: "3", op: "−", right: "(-2)", result: "5" },
            { kind: "vars", items: [{ name: "bisect_left(seen, 1)", value: "2" }, { name: "bisect_right(seen, 5)", value: "2" }, { name: "count", value: "1" }] },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "Insert 3: seen = [-2, 0, 3]",
          body:
            "The new prefix joins the sorted list at the end. Three stored values now.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [-2, 0, 3], states: { 2: "active" } },
          ],
        },
        {
          title: "p = 2: two prefixes qualify → count 3",
          body:
            "`lo = 2 - 2 = 0`, `hi = 2 - (-2) = 4`. Then `bisect_left([-2, 0, 3], 0) = 1` and `bisect_right([-2, 0, 3], 4) = 3`, so `3 - 1 = 2` new pairs.\n\nCheck them: `2 - 0 = 2` and `2 - 3 = -1` - both inside `[-2, 2]`. `count` becomes 3.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "lo", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", label: "hi", left: "2", op: "−", right: "(-2)", result: "4" },
            { kind: "vars", items: [{ name: "bisect_left(seen, 0)", value: "1" }, { name: "bisect_right(seen, 4)", value: "3" }, { name: "count", value: "3", state: "new" }] },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "pair 1", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "inside [-2, 2]" },
            { kind: "calc", label: "pair 2", left: "2", op: "−", right: "3", result: "-1", verdict: "match", verdictText: "inside [-2, 2]" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every pair of prefixes was considered exactly once and the three valid range sums were found.\n\nThe bisect is fast, but `insort` shifts up to n values each time - O(n²) overall. The next approach keeps the same window idea with an O(log n) update.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "seen (final)", values: [-2, 0, 2, 3] },
            { kind: "answer", label: "return", value: "3", sub: "3 range sums inside [-2, 2]" },
          ],
        },
      ],
    },
    {
      id: "fenwick-tree",
      name: "Fenwick tree (BIT)",
      tagline: "Compress the prefix values into positions and count the window with two tree queries in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix = cumulative sums, starting with 0",
        "values = sorted(set(prefix))",
        "tree = [0] * (len(values) + 1)",
        "update(i): while i < len(tree): tree[i] += 1; i += i & -i",
        "total(i): s = 0; while i: s += tree[i]; i -= i & -i; return s",
        "count = 0",
        "for p in prefix:",
        "    count += total(bisect_right(values, p - lower))",
        "    count -= total(bisect_left(values, p - upper))",
        "    update(bisect_left(values, p) + 1)",
        "return count",
      ],
      code: `from bisect import bisect_left, bisect_right

def count_range_sum(nums, lower, upper):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    values = sorted(set(prefix))
    tree = [0] * (len(values) + 1)
    def update(i):
        while i < len(tree):
            tree[i] += 1
            i += i & -i
    def total(i):
        s = 0
        while i:
            s += tree[i]
            i -= i & -i
        return s
    count = 0
    for p in prefix:
        count += total(bisect_right(values, p - lower))
        count -= total(bisect_left(values, p - upper))
        update(bisect_left(values, p) + 1)
    return count`,
      steps: [
        {
          title: "Compress the prefix values",
          body:
            "The prefix values are `[0, -2, 3, 2]`. Sorting the distinct ones gives `values = [-2, 0, 2, 3]`, so each value gets a small 1-based position: -2 → 1, 0 → 2, 2 → 3, 3 → 4.\n\n`bisect_left(values, v) + 1` converts any value to its position - that is the only index the tree ever sees.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [-2, 0, 2, 3],
              indexLabels: [1, 2, 3, 4],
              caption: "cell contents are the values; the small label is the 1-based position",
            },
          ],
        },
        {
          title: "How the tree stores counts",
          body:
            "`tree` has one extra slot because BIT positions start at 1. Each `tree[i]` summarizes a block of positions ending at i: the block length is the lowest set bit of i.\n\nSo `tree[4]` covers 1-4, `tree[2]` covers 1-2, `tree[3]` covers only 3. `total(i)` sums `tree[i], tree[i - lowbit]...` down to 0 - that is why `i -= i & -i`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0],
              indexLabels: [1, 2, 3, 4],
              caption: "tree[i] covers positions (i - lowbit(i), i]",
            },
            {
              kind: "vars",
              items: [
                { name: "tree[4] covers", value: "1-4" },
                { name: "tree[2] covers", value: "1-2" },
                { name: "tree[3] covers", value: "3" },
              ],
            },
          ],
        },
        {
          title: "p = 0: window [-2, 2], queries 0",
          body:
            "Compute the window first: `hi = p - lower = 0 - (-2) = 2` and `lo = p - upper = 0 - 2 = -2`. The tree is still empty, so `total(3) - total(0) = 0 - 0 = 0`.\n\nThen `update(2)`: `tree[2] += 1`, and `2 + (2 & -2) = 4` so `tree[4] += 1` as well.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "hi = p - lower", left: "0", op: "−", right: "(-2)", result: "2" },
            { kind: "calc", label: "lo = p - upper", left: "0", op: "−", right: "2", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "bisect_right(values, 2)", value: "3" },
                { name: "bisect_left(values, -2)", value: "0" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0" },
            {
              kind: "array",
              label: "tree before the update",
              values: [0, 0, 0, 0],
              indexLabels: [1, 2, 3, 4],
              caption: "after update(2): tree[2] = 1 and tree[4] = 1",
            },
          ],
        },
        {
          title: "p = -2: window [-4, 0] → count 1",
          body:
            "`hi = -2 - (-2) = 0` and `lo = -2 - 2 = -4`. `bisect_right(values, 0) = 2`, so `total(2)` reads `tree[2] = 1`; `bisect_left(values, -4) = 0`, so `total(0) = 0`. `count += 1`.\n\nThe pair check `-2 - 0 = -2` is inside the range. Then `update(1)` bumps `tree[1]`, `tree[2]` and `tree[4]`.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "hi = p - lower", left: "-2", op: "−", right: "(-2)", result: "0" },
            { kind: "calc", label: "lo = p - upper", left: "-2", op: "−", right: "2", result: "-4" },
            {
              kind: "array",
              label: "tree before the update",
              values: [0, 1, 0, 1],
              indexLabels: [1, 2, 3, 4],
              states: { 1: "active", 3: "active" },
              caption: "total(2) reads tree[2] = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "bisect_right(values, 0)", value: "2" },
                { name: "bisect_left(values, -4)", value: "0" },
                { name: "total(2) - total(0)", value: "1 - 0" },
                { name: "count", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "pair check", left: "-2", op: "−", right: "0", result: "-2", verdict: "match", verdictText: "inside [-2, 2]" },
          ],
        },
        {
          title: "p = 3: window [1, 5] → no new pairs",
          body:
            "`hi = 3 - (-2) = 5` and `lo = 3 - 2 = 1`. `bisect_right(values, 5) = 4` and `bisect_left(values, 1) = 2`, so `total(4) - total(2) = 2 - 2 = 0` - no stored prefix is large enough.\n\nThen `update(4)`: `tree[4]` becomes 3.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "hi = p - lower", left: "3", op: "−", right: "(-2)", result: "5" },
            { kind: "calc", label: "lo = p - upper", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "bisect_left(values, 1)", value: "2" },
                { name: "bisect_right(values, 5)", value: "4" },
                { name: "total(4) - total(2)", value: "2 - 2 = 0" },
                { name: "count", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "tree before the update",
              values: [1, 2, 0, 2],
              indexLabels: [1, 2, 3, 4],
              caption: "after update(4): tree[4] becomes 3",
            },
          ],
        },
        {
          title: "p = 2: window [0, 4] → count 3",
          body:
            "`hi = 2 - (-2) = 4` and `lo = 2 - 2 = 0`. `bisect_left(values, 0) = 1` and `bisect_right(values, 4) = 4`, so `total(4) - total(1) = 3 - 1 = 2`. The tree holds -2, 0 and 3; the two that qualify are 0 (`2 - 0 = 2`) and 3 (`2 - 3 = -1`).\n\n`count` becomes 3, and the final `update(3)` bumps `tree[3]` and `tree[4]`.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "hi = p - lower", left: "2", op: "−", right: "(-2)", result: "4" },
            { kind: "calc", label: "lo = p - upper", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "bisect_left(values, 0)", value: "1" },
                { name: "bisect_right(values, 4)", value: "4" },
                { name: "total(4) - total(1)", value: "3 - 1 = 2" },
                { name: "count", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "pair 1", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "inside [-2, 2]" },
            { kind: "calc", label: "pair 2", left: "2", op: "−", right: "3", result: "-1", verdict: "match", verdictText: "inside [-2, 2]" },
            {
              kind: "array",
              label: "tree before the update",
              values: [1, 2, 0, 3],
              indexLabels: [1, 2, 3, 4],
              caption: "after update(3): tree becomes [1, 2, 1, 4]",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each prefix is inserted once and queried twice, and every tree walk is O(log n): O(n log n) time in total, with O(n) space for the tree.\n\nThe last approach reaches the same bound without any tree, by counting during a merge sort.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            { kind: "array", label: "tree (final)", values: [1, 2, 1, 4], indexLabels: [1, 2, 3, 4] },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "merge-sort",
      name: "Merge sort (divide & conquer)",
      tagline: "Sort the prefix sums; while merging two halves, every cross pair in range is counted with two moving pointers.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix = cumulative sums, starting with 0",
        "def sort_count(lo, hi):        # count pairs a < b inside [lo, hi)",
        "    if hi - lo <= 1: return 0",
        "    mid = (lo + hi) // 2",
        "    count = sort_count(lo, mid) + sort_count(mid, hi)",
        "    j = k = mid",
        "    for i in range(lo, mid):",
        "        while k < hi and prefix[k] - prefix[i] < lower: k += 1",
        "        while j < hi and prefix[j] - prefix[i] <= upper: j += 1",
        "        count += j - k",
        "    merge the two sorted halves back into prefix[lo:hi]",
        "    return count",
        "return sort_count(0, len(prefix))",
      ],
      code: `from heapq import merge
from itertools import accumulate

def count_range_sum(nums, lower, upper):
    prefix = [0] + list(accumulate(nums))

    def sort_count(lo, hi):
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        count = sort_count(lo, mid) + sort_count(mid, hi)
        j = k = mid
        for i in range(lo, mid):
            while k < hi and prefix[k] - prefix[i] < lower:
                k += 1
            while j < hi and prefix[j] - prefix[i] <= upper:
                j += 1
            count += j - k
        prefix[lo:hi] = merge(prefix[lo:mid], prefix[mid:hi])
        return count

    return sort_count(0, len(prefix))`,
      steps: [
        {
          title: "Prefix sums: [0, -2, 3, 2]",
          body:
            "`accumulate(nums)` adds up the array as it walks: `-2`, then `-2 + 5 = 3`, then `3 + (-1) = 2`. Prepending 0 gives `prefix = [0, -2, 3, 2]`.\n\nWe count pairs `a < b` with `lower ≤ prefix[b] - prefix[a] ≤ upper` - exactly the range sums.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [-2, 5, -1] },
            { kind: "array", label: "prefix", values: [0, -2, 3, 2] },
            {
              kind: "vars",
              items: [
                { name: "lower", value: "-2" },
                { name: "upper", value: "2" },
              ],
            },
          ],
        },
        {
          title: "sort_count(0, 4): mid = 2",
          body:
            "The function counts pairs inside a window `[lo, hi)` of the prefix array. Window size `4 - 0 = 4` is more than 1, so it is not a base case.\n\nSplit it: `mid = (0 + 4) // 2 = 2`. Pairs are either fully left, fully right, or crossing - the recursion handles the first two and the merge step counts the crossing ones.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "sort_count", args: "lo=0 hi=4", state: "active" }],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              window: { from: 0, to: 3 },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Left window [0, 2): mid = 1",
          body:
            "Recurse left: `sort_count(0, 2)`. Compute the middle first: `(0 + 2) // 2 = 1`, so the children are `[0, 1)` and `[1, 2)`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=0 hi=2", state: "active" },
                { name: "sort_count", args: "lo=0 hi=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              window: { from: 0, to: 1 },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Single elements are base cases → 0",
          body:
            "Each child has size `hi - lo = 1`, and `1 <= 1` means it is the base case: it returns 0 without doing any work.\n\nSo the left window now holds two sorted one-element halves, and it can count the crossing pairs between them.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=0 hi=1", state: "returning" },
                { name: "sort_count", args: "lo=1 hi=2", state: "waiting" },
                { name: "sort_count", args: "lo=0 hi=2", state: "waiting" },
                { name: "sort_count", args: "lo=0 hi=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "<=", right: "1", result: "True", verdictText: "base case → return 0" },
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "visited", 1: "visited" },
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "Cross check: -2 - 0 vs lower",
          body:
            "`i` stays in the left half and `k`, `j` scan the right half, which is sorted. Compute the difference first: `prefix[1] - prefix[0] = -2 - 0 = -2`.\n\nIs it below `lower = -2`? No - `-2 < -2` is false, so `k` does not move.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "k", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "-2 - 0", tone: "amber" }],
            },
            { kind: "calc", left: "-2", op: "−", right: "0", result: "-2", verdictText: "-2 < lower (-2)? No → k stays at 1" },
          ],
        },
        {
          title: "Upper bound met → count 1",
          body:
            "Now check the upper side: `-2 ≤ upper = 2` is true, so `j` advances to 2 - every index from `k = 1` up to `j - 1` is a valid pair.\n\n`count += j - k = 2 - 1 = 1`. The left window is done counting.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, 3, 2],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "valid pair", tone: "mint" }],
            },
            { kind: "calc", left: "-2", op: "≤", right: "2", result: "True", verdict: "match", verdictText: "-2 ≤ upper → j = 2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "count += j - k" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Merge [0] and [-2] → [-2, 0]",
          body:
            "Both halves are sorted, so the merge is a single linear pass. Afterwards `prefix[0:2] = [-2, 0]` - the left window is sorted for the parent's crossing count.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=0 hi=2", state: "returning" },
                { name: "sort_count", args: "lo=0 hi=4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "prefix",
              values: [-2, 0, 3, 2],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Right window [2, 4): cross -1",
          body:
            "Recurse right: `sort_count(2, 4)` with `mid = 3`, again two single-element children. Compute the crossing difference: `prefix[3] - prefix[2] = 2 - 3 = -1`.\n\n`-1 < lower = -2` is false, so `k` stays at 3.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=2 hi=4", state: "active" },
                { name: "sort_count", args: "lo=0 hi=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "(2 + 4)", op: "//", right: "2", result: "3" },
            {
              kind: "array",
              label: "prefix",
              values: [-2, 0, 3, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "k", index: 3, tone: "mint" }],
              connectors: [{ from: 2, to: 3, label: "2 - 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "3", result: "-1", verdictText: "-1 < lower (-2)? No → k stays at 3" },
          ],
        },
        {
          title: "Right upper bound → count 2, merge",
          body:
            "`-1 ≤ 2` is true, so `j` moves to 4 and `count += 4 - 3 = 1`, giving 1 + 1 = 2. Then merge the right half: `prefix[2:4] = [2, 3]`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "-1", op: "≤", right: "2", result: "True", verdict: "match", verdictText: "-1 ≤ upper → j = 4" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdictText: "this window's count" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "left + right" },
            {
              kind: "array",
              label: "prefix",
              values: [-2, 0, 2, 3],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Top level: i = 0, 2 - (-2) = 4",
          body:
            "Back in `sort_count(0, 4)`: both halves are sorted, `[−2, 0]` and `[2, 3]`, and `j = k = 2`. For `i = 0` compute `prefix[2] - prefix[0] = 2 - (-2) = 4`.\n\n`4 < -2`? No. `4 ≤ 2`? No. Nothing crosses here.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "sort_count", args: "lo=0 hi=4", state: "active" }],
            },
            {
              kind: "array",
              label: "prefix (sorted halves)",
              values: [-2, 0, 2, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "k / j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "2 - (-2)", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "(-2)", result: "4", verdict: "too-big", verdictText: "4 > upper 2 → no pair" },
          ],
        },
        {
          title: "i = 1: 2 - 0 = 2 ≤ 2 → count 3",
          body:
            "For `i = 1` compute `prefix[2] - prefix[1] = 2 - 0 = 2`. `2 ≤ upper`, so `j` advances to 3; the next value gives `3 - 0 = 3 > 2`, so it stops.\n\n`count += j - k = 3 - 2 = 1`, bringing the total to 2 + 1 = 3.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "prefix (sorted halves)",
              values: [-2, 0, 2, 3],
              states: { 1: "active", 2: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "2 - 0", tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "2 ≤ upper → j = 3" },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "too-big", verdictText: "3 > upper → stop" },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "count += j - k" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every level of the recursion sorts its window once (O(n) merging) and there are O(log n) levels: O(n log n) time, O(n) space. The three valid range sums were `-2` ([-2]), `2` ([-2, 5, -1]) and `-1` ([-1]).",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            { kind: "array", label: "prefix (final)", values: [-2, 0, 2, 3] },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
