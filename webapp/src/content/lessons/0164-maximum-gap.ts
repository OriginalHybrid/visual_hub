import type { Lesson } from "../../lib/types";

export const maximumGap: Lesson = {
  question: 164,
  statement:
    "Given an integer array `nums`, return the maximum difference between two successive elements in its sorted form. If the array has fewer than two elements, return `0`. The hard part: reach linear time and space without sorting the array.",
  example: {
    input: "nums = [3, 6, 9, 1]",
    output: "3",
    explanation: "Sorted: [1, 3, 6, 9]. The gaps are 2, 3 and 3 - the largest is 3.",
  },
  tags: ["Array", "Sorting", "Bucket Sort"],
  approaches: [
    {
      id: "nearest-bigger",
      name: "Brute force: nearest bigger",
      tagline: "For every x, scan the whole array for the smallest y greater than x. The best such jump is the answer.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "if len(nums) < 2: return 0",
        "best = 0",
        "for x in nums:",
        "    nxt = infinity",
        "    for y in nums:",
        "        if x < y < nxt: nxt = y",
        "    if nxt != infinity:",
        "        best = max(best, nxt - x)",
        "return best",
      ],
      code: `def maximum_gap(nums):
    if len(nums) < 2:
        return 0
    best = 0
    for x in nums:
        nxt = float("inf")
        for y in nums:
            if x < y < nxt:
                nxt = y
        if nxt != float("inf"):
            best = max(best, nxt - x)
    return best`,
      steps: [
        {
          title: "x = 3: search for the nearest bigger",
          body:
            "The maximum gap in sorted order is exactly the largest jump from an element to its **nearest bigger neighbour**. Without sorting, we can still find that neighbour: for each `x`, scan every `y` and keep the smallest `y` that is still larger than `x`.\n\n`nums` has 4 elements, so the `len < 2` guard does not fire. Start with `x = nums[0] = 3` and `nxt = ∞`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "nxt", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Scan y: 6 becomes the candidate",
          body:
            "Walk every `y` and keep the smallest one still bigger than 3. `y = 6`: `3 < 6 < ∞` is true, so `nxt` becomes 6.\n\nThen `y = 9` fails `9 < 6`, and `y = 1` fails `3 < 1`. So 6 survives the whole scan.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "3 < 6", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "∞ → 6", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Gap 6 − 3 = 3 → best = 3",
          body:
            "`nxt` is 6, so the jump after 3 is `6 - 3 = 3`. That beats the current best of 0, so `best` becomes 3.\n\nNow move on to `x = 6`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [{ name: "x", index: 0, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "gap 3", tone: "mint" }],
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3", verdictText: "3 > best 0 → update" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "x = 6: nearest bigger is 9",
          body:
            "For `x = 6` the scan tests `3` (not bigger), then `9` (`6 < 9 < ∞`, so `nxt = 9`), then `1` (not bigger).\n\nOne full scan, one candidate.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 1: "active", 2: "compare", 0: "muted", 3: "muted" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "6 < 9", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "9", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Gap 9 − 6 = 3 → best stays 3",
          body:
            "`9 - 6 = 3`, but `best` is already 3. `max(3, 3)` keeps 3 - a tie never shrinks the answer.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 1: "found", 2: "found", 0: "out", 3: "out" },
            },
            { kind: "calc", left: "9", op: "−", right: "6", result: "3", verdictText: "3 = best 3 → no change" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "x = 9: nothing is bigger → skip",
          body:
            "The scan finds no `y > 9`, so `nxt` stays ∞ and the `if` is false - nothing is updated.\n\nThat guard is what stops the largest element from producing a bogus gap.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 2: "active", 0: "muted", 1: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "∞", state: "muted" },
                { name: "best", value: "3" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "x = 1: nearest bigger is 3",
          body:
            "Last element: `x = 1`. The scan gives `3` as the first candidate (`1 < 3 < ∞`), and 6 and 9 can never replace it because they are not smaller than 3.\n\nSo `nxt = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 3: "active", 0: "compare", 1: "muted", 2: "muted" },
              pointers: [
                { name: "x", index: 3 },
                { name: "y", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 0, label: "1 < 3", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "3", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Gap 3 − 1 = 2 → best stays 3",
          body:
            "`3 - 1 = 2` is smaller than the best 3, so nothing changes. Every element has now been used as `x`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 3: "found", 0: "found" },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "2 < best 3 → no change" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The largest jump between sorted neighbours is 3. Correct - but every `x` rescanned the whole array, which is n² comparisons. That fails the linear-time follow-up.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              caption: "unsorted on purpose - the brute force never sorts",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan neighbours",
      tagline: "Sort once, then the maximum gap can only sit between two adjacent elements.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) < 2: return 0",
        "nums.sort()",
        "best = 0",
        "for i in 1..n-1:",
        "    gap = nums[i] - nums[i-1]",
        "    best = max(best, gap)",
        "return best",
      ],
      code: `def maximum_gap(nums):
    if len(nums) < 2:
        return 0
    nums.sort()
    best = 0
    for i in range(1, len(nums)):
        gap = nums[i] - nums[i - 1]
        best = max(best, gap)
    return best`,
      steps: [
        {
          title: "Sort once: [1, 3, 6, 9]",
          body:
            "Once the array is sorted, any non-adjacent pair spans at least two gaps, so the largest gap must be between **neighbours**. Sorting turns the problem into one linear scan.\n\nThe `len < 2` guard returns 0 early; here n = 4, so we continue.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              caption: "after nums.sort()",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "n", value: "4" }] },
          ],
        },
        {
          title: "i = 1: gap = 3 − 1",
          body:
            "Compare the first two neighbours: `nums[1] - nums[0] = 3 - 1 = 2`.\n\nCompute the gap first - the update comes next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "best = max(0, 2) = 2",
          body: "The first gap is the best so far: `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: gap = 6 − 3",
          body: "Next pair of neighbours: `6 - 3 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body: "A new record: `3 > 2`, so `best` becomes 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: gap = 9 − 6",
          body: "Last pair: `9 - 6 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "9", op: "−", right: "6", result: "3" },
          ],
        },
        {
          title: "best = max(3, 3) = 3 - unchanged",
          body: "A tie leaves `best` at 3. The scan is done.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              states: { 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The sorted array [1, 3, 6, 9] has gaps 2, 3, 3 - the maximum is 3.\n\nThis is simple and correct, but sorting costs O(n log n). The follow-up asks for linear time.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6, 9],
              connectors: [
                { from: 0, to: 1, label: "2", tone: "muted" },
                { from: 1, to: 2, label: "3", tone: "mint" },
                { from: 2, to: 3, label: "3", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bucket-pigeonhole",
      name: "Buckets (pigeonhole)",
      tagline: "Cut the range into buckets one average-gap wide. Only each bucket's min and max matter.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) < 2: return 0",
        "lo, hi = min(nums), max(nums)",
        "width = max(1, ceil((hi - lo) / (len(nums) - 1)))",
        "buckets = (hi - lo) // width + 1 empty [inf, -inf] buckets",
        "for x in nums:",
        "    b = buckets[(x - lo) // width]",
        "    b.min, b.max = min(b.min, x), max(b.max, x)",
        "best, prev = 0, lo",
        "for each bucket in order:",
        "    if bucket is non-empty:",
        "        best = max(best, bucket.min - prev)",
        "        prev = bucket.max",
        "return best",
      ],
      code: `def maximum_gap(nums):
    if len(nums) < 2:
        return 0
    lo, hi = min(nums), max(nums)
    n = len(nums)
    width = max(1, (hi - lo + n - 2) // (n - 1))
    buckets = [[float("inf"), float("-inf")] for _ in range((hi - lo) // width + 1)]
    for x in nums:
        b = buckets[(x - lo) // width]
        b[0], b[1] = min(b[0], x), max(b[1], x)
    best, prev = 0, lo
    for bmin, bmax in buckets:
        if bmin != float("inf"):
            best = max(best, bmin - prev)
            prev = bmax
    return best`,
      steps: [
        {
          title: "Range first: lo = 1, hi = 9",
          body:
            "Key idea: with n numbers spread over `hi - lo`, the **average** gap is `(hi - lo) / (n - 1)`, so the maximum gap is at least that. Cut the range into buckets of that width and the maximum gap must cross a bucket boundary - meaning we only need each bucket's min and max, never the values inside it.\n\nStart with the extremes.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 2: "found", 3: "found", 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "9" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Bucket width = ceil(8 / 3) = 3",
          body:
            "Average gap: `(9 - 1) / (4 - 1) = 8 / 3 ≈ 2.67`. Round **up** to 3 so every bucket is at least one average gap wide.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            { kind: "calc", left: "8", op: "÷", right: "3", result: "2.67", verdictText: "ceil → width 3" },
            { kind: "vars", items: [{ name: "width", value: "3", state: "active" }] },
          ],
        },
        {
          title: "How many buckets? 8 // 3 + 1 = 3",
          body:
            "Bucket `i` covers values `lo + i·width` up to `lo + (i+1)·width - 1`, so we need `(hi - lo) // width + 1 = 3` buckets: 1-3, 4-6 and 7-9.\n\nEach bucket only remembers its min and max.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "8", op: "// 3 +", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "buckets",
              rows: [
                ["1-3", "-", "-"],
                ["4-6", "-", "-"],
                ["7-9", "-", "-"],
              ],
              caption: "one row per bucket: value range · min · max",
            },
          ],
        },
        {
          title: "3 → bucket (3 − 1) // 3 = 0",
          body:
            "Place each element by subtracting `lo` and dividing by the width. First the arithmetic, then the update.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "//", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "bucket", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Store 3 in bucket 0",
          body:
            "Bucket 0 is still empty (`min = inf, max = -inf`), so `min(inf, 3) = 3` and `max(-inf, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "buckets",
              rows: [
                ["1-3", "3", "3"],
                ["4-6", "-", "-"],
                ["7-9", "-", "-"],
              ],
              states: { "0,1": "active", "0,2": "active" },
              caption: "one row per bucket: value range · min · max",
            },
          ],
        },
        {
          title: "6 → bucket (6 − 1) // 3 = 1",
          body: "Next element: `6 - 1 = 5`, then `5 // 3 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 1: "active", 0: "visited", 2: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", left: "5", op: "//", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "bucket", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Store 6 in bucket 1",
          body: "Same as before: bucket 1 was empty, so it becomes `min = 6, max = 6`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "buckets",
              rows: [
                ["1-3", "3", "3"],
                ["4-6", "6", "6"],
                ["7-9", "-", "-"],
              ],
              states: { "1,1": "active", "1,2": "active" },
              caption: "one row per bucket: value range · min · max",
            },
          ],
        },
        {
          title: "9 → bucket 2 and 1 → bucket 0",
          body:
            "`(9 - 1) // 3 = 2` and `(1 - 1) // 3 = 0`.\n\nNotice 1 lands in the same bucket as 3 - that is fine, a bucket is just a range of values.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              states: { 2: "active", 3: "active", 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "8", op: "//", right: "3", result: "2" },
            { kind: "calc", left: "0", op: "//", right: "3", result: "0" },
          ],
        },
        {
          title: "Store 9 and 1",
          body:
            "Bucket 2 gets `[9, 9]`. Bucket 0 already held 3, so `min(3, 1) = 1` but `max(3, 1)` stays 3 - the bucket now spans `[1, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "buckets",
              rows: [
                ["1-3", "1", "3"],
                ["4-6", "6", "6"],
                ["7-9", "9", "9"],
              ],
              states: { "0,1": "active", "0,2": "active", "2,1": "active", "2,2": "active" },
              caption: "one row per bucket: value range · min · max",
            },
          ],
        },
        {
          title: "Sweep: 1 − 1 = 0, then 6 − 3 = 3",
          body:
            "Walk the buckets in order with `prev` = the largest value seen so far, starting at `lo = 1`.\n\nBucket 0: `min - prev = 1 - 1 = 0`, then `prev` becomes 3. Bucket 1: `6 - 3 = 3`, a new best, and `prev` becomes 6.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "prev → 3" },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3", verdictText: "new best 3" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "prev", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Bucket 2: 9 − 6 = 3",
          body:
            "`9 - 6 = 3` ties the best. Every adjacent pair of the sorted array has now been covered by some boundary gap - the empty space inside buckets can never beat 3, because a bucket is only 3 wide.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "buckets",
              rows: [
                ["1-3", "1", "3"],
                ["4-6", "6", "6"],
                ["7-9", "9", "9"],
              ],
              states: { "0,1": "visited", "0,2": "visited", "1,1": "visited", "1,2": "visited", "2,1": "found", "2,2": "found" },
              caption: "prev moves 1 → 3 → 6 → 9",
            },
            { kind: "calc", left: "9", op: "−", right: "6", result: "3", verdictText: "3 = best 3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Linear time and linear space: one pass to bucket the values, one pass over the buckets.\n\nThe pigeonhole argument guarantees the answer crosses a boundary, so min/max per bucket is all we ever needed.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 1],
              caption: "sorted gaps: 2, 3, 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
