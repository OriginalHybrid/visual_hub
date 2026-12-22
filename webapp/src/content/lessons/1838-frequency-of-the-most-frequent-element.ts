import type { Lesson } from "../../lib/types";

export const frequencyOfTheMostFrequentElement: Lesson = {
  question: 1838,
  statement:
    "The frequency of a value is the number of times it occurs in `nums`. In one operation you may pick any index and increase `nums[i]` by 1. Given `nums` and an integer `k`, return the maximum possible frequency of any element after at most `k` operations.",
  example: {
    input: "nums = [1,2,4], k = 5",
    output: "3",
    explanation: "Raise 1 to 4 in 3 operations and 2 to 4 in 2 operations: [4,4,4] costs 5 and 4 appears 3 times.",
  },
  tags: ["Array", "Binary Search", "Sorting", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "sort-and-try-every-window",
      name: "Sort + try every window",
      tagline: "Sort, then for every right end walk left while the cost to raise the whole window to nums[right] still fits in k.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "best = 0",
        "for right in range(n):",
        "    cost = 0",
        "    for left from right down to 0:",
        "        cost += nums[right] - nums[left]",
        "        if cost > k: break",
        "        best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def max_frequency(nums, k):
    nums.sort()
    best = 0
    for right in range(len(nums)):
        cost = 0
        for left in range(right, -1, -1):
            cost += nums[right] - nums[left]
            if cost > k:
                break
            best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Sort, smallest first",
          body:
            "A group of numbers that ends up all equal should be raised to its **largest** member - going any higher only costs more operations. Sorting lets every window `[left..right]` target `nums[right]`.\n\n`[1, 2, 4]` is already sorted; only the budget `k = 5` and the best-so-far need tracking.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 4] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: a window of one",
          body:
            "The outer loop fixes the right edge. With `right = 0` the only window is `[0..0]`: cost 0, length 1, so `best = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "0" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 1: cost = 2 − 1",
          body:
            "The inner loop walks `left` from `right` down to 0. At `left = 1` the cost is 0; one step further, `left = 0`, adds `nums[1] - nums[0] = 2 - 1 = 1`.\n\nSo making both cells equal to 2 costs exactly 1 operation.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "cost to raise to 2", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 ≤ 5 → best = 2",
          body:
            "The cost 1 fits inside `k = 5`, so the window is achievable: both cells become 2 and `best = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 2: raise both to 4",
          body:
            "Now the window ends at 4. `left = 2` costs 0, `left = 1` adds `4 - 2 = 2` - window `[1..2]`, length 2, no improvement yet.\n\nEach extra cell must be lifted to 4, and lifting a smaller value is more expensive.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "cost to raise to 4", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "left = 0: cost = 2 + 3 = 5",
          body:
            "One more step left adds `4 - 1 = 3` on top of the 2 already spent, so the full window `[0..2]` costs `2 + 3 = 5`.\n\nThat is exactly `k` - the check is `cost > k`, so 5 still passes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "running cost",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "5 ≤ k = 5",
            },
          ],
        },
        {
          title: "5 is not > k → best = 3",
          body:
            "The break never fires: `left` runs out of cells and the length `2 - 0 + 1 = 3` sets `best = 3`, achieved by `[4, 4, 4]` with 5 operations.\n\nEvery right end retried every left end, so the worst case is O(n²) windows.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The scan is over: no window can be raised to a single value with at most 5 operations and be longer than 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "raise 1 → 4 and 2 → 4, cost 5" }],
        },
      ],
    },
    {
      id: "prefix-sums-binary-search",
      name: "Prefix sums + binary search",
      tagline: "A prefix sum turns each window's cost into O(1) arithmetic, and binary search finds the earliest left edge that fits.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums.sort()",
        "prefix[i] = sum of nums[0:i]        # n + 1 values, prefix[0] = 0",
        "best = 0",
        "for right in range(n):",
        "    lo, hi = 0, right",
        "    while lo < hi:",
        "        mid = (lo + hi) // 2",
        "        cost = nums[right] * (right - mid + 1) - (prefix[right + 1] - prefix[mid])",
        "        if cost <= k: hi = mid",
        "        else: lo = mid + 1",
        "    best = max(best, right - lo + 1)",
        "return best",
      ],
      code: `def max_frequency(nums, k):
    nums.sort()
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = 0
    for right in range(len(nums)):
        lo, hi = 0, right
        while lo < hi:
            mid = (lo + hi) // 2
            cost = nums[right] * (right - mid + 1) - (prefix[right + 1] - prefix[mid])
            if cost <= k:
                hi = mid
            else:
                lo = mid + 1
        best = max(best, right - lo + 1)
    return best`,
      steps: [
        {
          title: "Prefix sums in one pass",
          body:
            "`prefix[i]` is the sum of the first `i` numbers - one extra 0 sits at the front. Any window sum becomes `prefix[right + 1] - prefix[left]`, and raising a window of length `L` to `nums[right]` costs `nums[right] · L - window sum`.\n\nThat is O(1) per candidate window instead of walking it again.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 4] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 7],
              caption: "prefix[i] = nums[0] + … + nums[i-1] · e.g. prefix[2] = 1 + 2 = 3",
            },
            { kind: "vars", items: [{ name: "k", value: "5" }] },
          ],
        },
        {
          title: "right = 1: search left in [0..1]",
          body:
            "For a fixed right end the cost only shrinks as `left` moves right, so the smallest valid `left` can be binary searched. Start with `lo = 0`, `hi = right = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1" },
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mid = 0: cost = 4 − 3",
          body:
            "`mid = (0 + 1) // 2 = 0`, so try the window `[0..1]`: `nums[1] · 2 - (prefix[2] - prefix[0]) = 2·2 − 3 = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "mid", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 7],
              states: { 0: "active", 2: "compare" },
            },
            { kind: "calc", label: "cost = 2·2 − 3", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "1 ≤ 5 → hi = 0",
          body:
            "The cost fits, so keep looking for an even smaller left edge: `hi = mid = 0`. Now `lo = hi`, the search stops with `left = 0`.\n\nLength `1 - 0 + 1 = 2` → `best = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "left", index: 0, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "0" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 2: mid = 1",
          body:
            "Next right end. `lo = 0, hi = 2` → `mid = 1`: window `[1..2]`, cost `4·2 − (prefix[3] − prefix[1]) = 8 − 6 = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "mid", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 7],
              states: { 1: "active", 3: "compare" },
            },
            { kind: "calc", label: "cost = 4·2 − 6", left: "8", op: "−", right: "6", result: "2" },
          ],
        },
        {
          title: "2 ≤ 5 → hi = 1",
          body:
            "It fits again, so `hi = 1` and the loop tries `mid = 0`: cost `4·3 − (7 − 0) = 12 − 7 = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "mid", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "cost = 4·3 − 7",
              left: "12",
              op: "−",
              right: "7",
              result: "5",
              verdict: "match",
              verdictText: "5 ≤ k = 5",
            },
          ],
        },
        {
          title: "5 ≤ 5 → best = 3",
          body:
            "The boundary value is still allowed, `hi` becomes 0 and the search ends. Window `[0..2]` has length 3 → `best = 3`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Sorting is O(n log n), the prefix pass O(n), and each of the n right ends pays one O(log n) search - O(n log n) time, O(n) space.\n\nThe sliding window on the next tab removes the search entirely.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one window and its sum. While raising it all to nums[right] costs more than k, drop the left end.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "left = total = best = 0",
        "for right in range(n):",
        "    total += nums[right]",
        "    while nums[right]*(right-left+1) - total > k:",
        "        total -= nums[left]",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def max_frequency(nums, k):
    nums.sort()
    left = total = best = 0
    for right in range(len(nums)):
        total += nums[right]
        while nums[right] * (right - left + 1) - total > k:
            total -= nums[left]
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Second example: [1,4,8,13], k = 5",
          body:
            "Keep **one** window plus its sum `total`. The cost to raise `[left..right]` to `nums[right]` is `nums[right] · length - total`, and while that exceeds `k` the left end is dropped.\n\nThis is LeetCode's second example, where the window actually has to shrink.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 8, 13] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "left", value: "0" },
                { name: "total", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 1: cost = 8 − 5 = 3",
          body:
            "`right = 0` adds 1 (cost 0, `best = 1`). Then `right = 1` adds 4 → `total = 5`, and `4·2 − 5 = 3` operations would make both cells 4.\n\n3 ≤ 5, so the window survives: `best = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 8, 13],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "5",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ k = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "right = 2: cost = 24 − 13 = 11",
          body:
            "Add 8: `total = 13`. Raising all three cells to 8 would cost `8·3 − 13 = 11` - more than the budget.\n\nThe while condition is now true, so the window must lose its left end.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 8, 13],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "24",
              op: "−",
              right: "13",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > k = 5",
            },
          ],
        },
        {
          title: "Drop 1: total = 12, left = 1",
          body:
            "The left value leaves the sum: `13 − 1 = 12`, and `left` moves to 1.\n\nRe-check: `8·2 − 12 = 4 ≤ 5` - window `[1..2]` fits again. Length 2, so `best` stays 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 8, 13],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "left", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "total −= nums[left]", left: "13", op: "−", right: "1", result: "12" },
            {
              kind: "calc",
              label: "re-check cost = 8·2 − 12",
              left: "16",
              op: "−",
              right: "12",
              result: "4",
              verdict: "match",
              verdictText: "4 ≤ 5 → stop shrinking",
            },
          ],
        },
        {
          title: "right = 3: cost = 39 − 25 = 14",
          body:
            "Add 13: `total = 25`. Window `[1..3]` raised to 13 costs `13·3 − 25 = 14 > 5`.\n\nOver budget again - shrink once more.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 8, 13],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "39",
              op: "−",
              right: "25",
              result: "14",
              verdict: "too-big",
              verdictText: "14 > k = 5",
            },
          ],
        },
        {
          title: "Drop 4: total = 21, left = 2",
          body:
            "`25 − 4 = 21` and `left = 2`.\n\nNew cost: `13·2 − 21 = 5 ≤ 5` - just barely legal. Length 2, `best` stays 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 8, 13],
              states: { 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 2 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "total −= nums[left]", left: "25", op: "−", right: "4", result: "21" },
            {
              kind: "calc",
              label: "re-check cost = 13·2 − 21",
              left: "26",
              op: "−",
              right: "21",
              result: "5",
              verdict: "match",
              verdictText: "5 ≤ 5 → stop shrinking",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The window never moves backwards and each element enters and leaves at most once - after the O(n log n) sort the scan is O(n).\n\nOn the first example `[1,2,4]` with `k = 5` the same code would grow to the full window and return 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
