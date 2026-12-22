import type { Lesson } from "../../lib/types";

export const maximumScoreOfAGoodSubarray: Lesson = {
  question: 1793,
  statement:
    "You are given an array of integers `nums` and an integer `k`. A subarray is **good** if it contains index `k`. The score of a subarray `(i, j)` is `min(nums[i], ..., nums[j]) * (j - i + 1)`. Return the maximum possible score of a good subarray.",
  example: {
    input: "nums = [1, 4, 3, 7, 4, 5], k = 3",
    output: "15",
    explanation: "The optimal subarray is (1, 5): min(4, 3, 7, 4, 5) * (5 - 1 + 1) = 3 * 5 = 15.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Score every subarray that contains k and keep the largest min * width.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for left from k down to 0:",
        "    cur_min = min(nums[left..k])",
        "    for right from k to n-1:",
        "        cur_min = min(cur_min, nums[right])",
        "        width = right - left + 1",
        "        best = max(best, cur_min * width)",
        "return best",
      ],
      code: `def maximum_score(nums, k):
    best = 0
    n = len(nums)
    for left in range(k, -1, -1):
        cur_min = min(nums[left:k + 1])
        for right in range(k, n):
            cur_min = min(cur_min, nums[right])
            width = right - left + 1
            best = max(best, cur_min * width)
    return best`,
      steps: [
        {
          title: "Every good subarray contains k",
          body:
            "A subarray is good when index `k = 3` lies inside it, so it is fully described by its two ends: `left <= 3 <= right`.\n\nThe brute force scores all of them - `left` walks from `k` down to 0, and for each `left`, `right` walks from `k` to the end - keeping the largest `min * width`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "n", value: "6" }] },
          ],
        },
        {
          title: "left = 3 · seed cur_min",
          body:
            "First left end: `left = 3`. Every subarray from here on contains `nums[3] = 7`, so the running minimum starts as `min(nums[3..3]) = 7`.\n\nExtending `right` later only needs one new value at a time.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 3: "compare" },
              pointers: [{ name: "left", index: 3 }],
            },
            { kind: "vars", items: [{ name: "left", value: "3" }, { name: "cur_min", value: "7", state: "new" }] },
          ],
        },
        {
          title: "right = 3 · first score 7",
          body:
            "`right` also starts at `k`, so the window is just `[3, 3]`: `cur_min = min(7, 7) = 7` and width `3 - 3 + 1 = 1`.\n\nThe first candidate scores `7 × 1 = 7`, so `best` becomes 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 3 },
              states: { 3: "found" },
            },
            { kind: "calc", left: "7", op: "×", right: "1", result: "7", verdict: "match", verdictText: "7 > best 0 → new best" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "new" }] },
          ],
        },
        {
          title: "right = 4 · the min drops",
          body:
            "Slide `right` to 4 and include `nums[4] = 4`: `cur_min = min(7, 4) = 4`.\n\nThe window is now 2 wide, and `4 × 2 = 8` beats 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "compare" },
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdict: "match", verdictText: "8 > best 7 → new best" },
            {
              kind: "vars",
              items: [
                { name: "cur_min", value: "4", state: "new" },
                { name: "best", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 5 · score 12",
          body:
            "One more step: `cur_min = min(4, 5) = 4`, width `5 - 3 + 1 = 3`, so the score is `4 × 3 = 12`.\n\nThe `right` sweep is now done for `left = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 5 },
              states: { 3: "active", 4: "active", 5: "compare" },
            },
            { kind: "calc", left: "4", op: "×", right: "3", result: "12", verdict: "match", verdictText: "12 > best 8 → new best" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "new" }] },
          ],
        },
        {
          title: "left = 2 · reseed",
          body:
            "Move `left` one step to the left. The subarray now always contains `nums[2..3]`, so the running minimum is recomputed: `min(3, 7) = 3`.\n\nA lower ceiling means every window from this `left` scores at most `3 × width`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 2, to: 5 },
              states: { 2: "compare", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "cur_min", value: "3", state: "new" }] },
          ],
        },
        {
          title: "left = 2 · sweep ties 12",
          body:
            "Sweeping `right` from 3 to 5 keeps `cur_min = 3` (nothing there is smaller). The widest window is `[2, 5]`: `3 × 4 = 12`.\n\nThat only ties the best, so `best` stays 12.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 2, to: 5 },
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "ties best 12 → unchanged" },
            { kind: "vars", items: [{ name: "best", value: "12" }] },
          ],
        },
        {
          title: "left = 1 · reseed",
          body:
            "One more step left: `cur_min = min(nums[1..3]) = min(4, 3, 7) = 3`.\n\nSame ceiling as before, but the window can now be wider.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 1, to: 5 },
              states: { 1: "compare", 2: "active", 3: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "cur_min", value: "3", state: "new" }] },
          ],
        },
        {
          title: "left = 1 · best becomes 15",
          body:
            "The sweep keeps `cur_min = 3`, and the full window `[1, 5]` has width 5: `3 × 5 = 15`.\n\nThis is exactly the subarray from the example explanation, and it beats 12.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 1, to: 5 },
              states: { 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdict: "match", verdictText: "15 > best 12 → new best" },
            { kind: "vars", items: [{ name: "best", value: "15", state: "new" }] },
          ],
        },
        {
          title: "left = 0 · the floor is 1",
          body:
            "Including `nums[0] = 1` caps the minimum at 1. The widest window `[0, 5]` scores `1 × 6 = 6` - far below 15.\n\nThe outer loop has now visited every `left`, and every `right` for each of them.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 0, to: 5 },
              states: { 0: "compare", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6", verdict: "too-small", verdictText: "6 < best 15" },
          ],
        },
        {
          title: "Return 15",
          body:
            "All good subarrays were scored and the largest was 15, from `(1, 5)`.\n\nThe code is correct but it re-scans the same elements for every pair of ends - the next approaches reuse that work.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 1, to: 5 },
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "15", sub: "subarray (1, 5) · min 3 · width 5" },
          ],
        },
      ],
    },
    {
      id: "prefix-min-binary-search",
      name: "Prefix minima + binary search",
      tagline: "Precompute the minimum of every suffix ending at k, then binary search the widest window for each right end.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "from bisect import bisect_left",
        "def one_side(nums, k):",
        "    prefix = [nums[k]] * (k + 1)",
        "    for i from k-1 down to 0:",
        "        prefix[i] = min(prefix[i+1], nums[i])",
        "    best = right = nums[k]",
        "    for j from k+1 to n-1:",
        "        right = min(right, nums[j])",
        "        i = bisect_left(prefix, right)",
        "        best = max(best, right * (j - i + 1))",
        "    return best",
        "def maximum_score(nums, k):",
        "    left_side = one_side(nums, k)",
        "    right_side = one_side(nums[::-1], n-1-k)",
        "    return max(left_side, right_side)",
      ],
      code: `from bisect import bisect_left
def one_side(nums, k):
    prefix = [nums[k]] * (k + 1)
    for i in range(k - 1, -1, -1):
        prefix[i] = min(prefix[i + 1], nums[i])
    best = right = nums[k]
    for j in range(k + 1, len(nums)):
        right = min(right, nums[j])
        i = bisect_left(prefix, right)
        best = max(best, right * (j - i + 1))
    return best
def maximum_score(nums, k):
    left_side = one_side(nums, k)
    right_side = one_side(nums[::-1], len(nums) - 1 - k)
    return max(left_side, right_side)`,
      steps: [
        {
          title: "Solve one side at a time",
          body:
            "`one_side(nums, k)` only grows the subarray to the **right** of `k`: for every `j >= k` it finds the widest window ending at `j` whose minimum is still as high as possible.\n\nRunning the same helper on the reversed array with `k' = n - 1 - k` covers subarrays that grow left. The answer is the maximum of both sides.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "n", value: "6" }] },
          ],
        },
        {
          title: "prefix[2] = min(nums[2..3])",
          body:
            "`prefix[i]` records the minimum of `nums[i..k]`. Start at `i = 2`: `prefix[2] = min(prefix[3], nums[2]) = min(7, 3) = 3`.\n\n`prefix[3]` is just `nums[k] = 7`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "prefix[2]", value: "3", state: "new" },
                { key: "prefix[3]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "prefix[1] = min(3, 4) = 3",
          body:
            "One index further left: `prefix[1] = min(prefix[2], nums[1]) = min(3, 4) = 3`.\n\nEach entry reuses the one to its right, so the whole prefix costs a single pass.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 1: "compare", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "prefix[1]", value: "3", state: "new" },
                { key: "prefix[2]", value: "3" },
                { key: "prefix[3]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "prefix[0] = min(3, 1) = 1",
          body:
            "Finally `prefix[0] = min(prefix[1], nums[0]) = min(3, 1) = 1`.\n\nThe finished prefix is `[1, 3, 3, 7]` - non-decreasing from left to right, which is exactly what binary search needs.",
          pseudoLine: 5,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why it is sorted",
            text: "prefix[i] is a minimum over a bigger range than prefix[i+1], so it can only be smaller or equal: prefix[0] <= prefix[1] <= ... <= prefix[k].",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              states: { 0: "compare", 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "prefix[0]", value: "1", state: "new" },
                { key: "prefix[1]", value: "3" },
                { key: "prefix[2]", value: "3" },
                { key: "prefix[3]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Sweep right: best = right = 7",
          body:
            "Now grow `right` from `k + 1` to the end. `right` is the minimum of `nums[k..j]`; it starts at `nums[3] = 7` and can only shrink.\n\n`best` starts at `nums[k] = 7`, the score of the single-element subarray.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 3 },
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "7" },
                { name: "right", value: "7" },
                { name: "j", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 4 · right = min(7, 4) = 4",
          body:
            "Include `nums[4] = 4`: the running minimum becomes `min(7, 4) = 4`.\n\nAny window ending at 4 can now have a minimum of at most 4.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "vars", items: [{ name: "right", value: "4", state: "new" }, { name: "best", value: "7" }] },
          ],
        },
        {
          title: "How wide with min 4? i = 3",
          body:
            "A window ending at `j = 4` keeps minimum 4 while every `prefix[i] >= 4`. `bisect_left` finds the first such `i`: in `[1, 3, 3, 7]` that is `i = 3`.\n\nSo the widest window is `[3, 4]`, width `4 - 3 + 1 = 2`, score `4 × 2 = 8`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "prefix[0]", value: "1", state: "muted" },
                { key: "prefix[1]", value: "3", state: "muted" },
                { key: "prefix[2]", value: "3", state: "muted" },
                { key: "prefix[3]", value: "7", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdict: "match", verdictText: "8 > best 7 → new best" },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "j = 5 · score 12",
          body:
            "`right = min(4, 5) = 4` again, and `bisect_left([1, 3, 3, 7], 4)` is still 3. Width `5 - 3 + 1 = 3`, score `4 × 3 = 12` → new best.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 5 },
              states: { 3: "active", 4: "active", 5: "compare" },
              pointers: [{ name: "j", index: 5 }],
            },
            { kind: "calc", left: "4", op: "×", right: "3", result: "12", verdict: "match", verdictText: "12 > best 8 → new best" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Mirror for the left side",
          body:
            "The right sweep returned 12. Now reverse the array: `[5, 4, 7, 3, 4, 1]` with `k' = 5 - 3 = 2`, and rebuild its prefix: `[4, 4, 7]`.\n\nIndex `j` in the reversed array is the original index `5 - j`, so this sweep handles subarrays growing left from `k`.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "reversed nums",
              values: [5, 4, 7, 3, 4, 1],
              indexLabels: [5, 4, 3, 2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "k'", index: 2 }],
              caption: "the small number under each cell is its index in the original array",
            },
            {
              kind: "hash",
              label: "prefix (reversed)",
              entries: [
                { key: "prefix[0]", value: "4" },
                { key: "prefix[1]", value: "4" },
                { key: "prefix[2]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "j = 3 · i = 0, score 12",
          body:
            "`right = min(7, 3) = 3`. Now `bisect_left([4, 4, 7], 3) = 0`, because even `prefix[0] = 4` exceeds 3.\n\nWidth `3 - 0 + 1 = 4`, score `3 × 4 = 12` - it ties the other side.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed nums",
              values: [5, 4, 7, 3, 4, 1],
              indexLabels: [5, 4, 3, 2, 1, 0],
              window: { from: 0, to: 3 },
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "ties best 12" },
          ],
        },
        {
          title: "j = 4 · score 15",
          body:
            "`right = min(3, 4) = 3`, still `i = 0`. The width grows to 5, so `3 × 5 = 15` - a new global best.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed nums",
              values: [5, 4, 7, 3, 4, 1],
              indexLabels: [5, 4, 3, 2, 1, 0],
              window: { from: 0, to: 4 },
              states: { 0: "active", 3: "active", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdict: "match", verdictText: "15 > best 12 → new best" },
            { kind: "vars", items: [{ name: "best", value: "15", state: "new" }] },
          ],
        },
        {
          title: "j = 5 · score 6, then return",
          body:
            "`right = min(3, 1) = 1`, `i = 0`, width 6: `1 × 6 = 6` - the minimum collapsed, so the score fell and `best` stays 15.\n\nBoth sweeps are done: `max(left_side, right_side) = max(12, 15) = 15`.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "reversed nums",
              values: [5, 4, 7, 3, 4, 1],
              indexLabels: [5, 4, 3, 2, 1, 0],
              window: { from: 0, to: 5 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "compare" },
            },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6", verdict: "too-small", verdictText: "6 < best 15" },
            { kind: "answer", label: "return", value: "15", sub: "max(12, 15) · O(n log n)" },
          ],
        },
      ],
    },
    {
      id: "span-expansion",
      name: "Span expansion",
      tagline: "Grow the window outward from k, always stepping into the taller neighbor so the minimum drops as late as possible.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = cur_min = nums[k]",
        "left = right = k",
        "while left > 0 or right < n-1:",
        "    left_val = nums[left-1] if left > 0 else 0",
        "    right_val = nums[right+1] if right < n-1 else 0",
        "    if left_val <= right_val:",
        "        right += 1",
        "    else:",
        "        left -= 1",
        "    cur_min = min(cur_min, nums[left], nums[right])",
        "    best = max(best, cur_min * (right - left + 1))",
        "return best",
      ],
      code: `def maximum_score(nums, k):
    best = cur_min = nums[k]
    left = right = k
    while left > 0 or right < len(nums) - 1:
        left_val = nums[left - 1] if left > 0 else 0
        right_val = nums[right + 1] if right + 1 < len(nums) else 0
        if left_val <= right_val:
            right += 1
        else:
            left -= 1
        cur_min = min(cur_min, nums[left], nums[right])
        best = max(best, cur_min * (right - left + 1))
    return best`,
      steps: [
        {
          title: "Start at the required index",
          body:
            "Instead of enumerating subarrays, grow one window outward from `k`. It always contains `k`, so every window it passes through is a valid candidate.\n\nInitialize `left = right = k`, `cur_min = nums[3] = 7`, `best = 7`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 3 },
              states: { 3: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cur_min", value: "7" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Compare neighbors: 3 vs 4",
          body:
            "The only two ways to grow are `nums[2] = 3` on the left and `nums[4] = 4` on the right. Compute both first: `3 <= 4` is True.\n\nTaking the taller side first keeps the minimum as high as possible, so expand right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 3 },
              states: { 2: "compare", 3: "active", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "right is taller → expand right" },
          ],
        },
        {
          title: "Expand right · score 8",
          body:
            "`right` becomes 4. The minimum of the window is `min(7, 4) = 4` and the width is 2, so the score is `4 × 2 = 8` - a new best.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdict: "match", verdictText: "8 > best 7 → new best" },
            {
              kind: "vars",
              items: [
                { name: "cur_min", value: "4", state: "new" },
                { name: "best", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare again: 3 vs 5",
          body:
            "`nums[2] = 3` versus `nums[5] = 5`: `3 <= 5` is True again, so the right side is still the taller one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 4 },
              states: { 2: "compare", 3: "active", 4: "active", 5: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "right is taller → expand right" },
          ],
        },
        {
          title: "Expand right · score 12",
          body:
            "`right = 5`, `cur_min = min(4, 5) = 4`, width 3 → `4 × 3 = 12`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 5 },
              states: { 3: "active", 4: "active", 5: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "×", right: "3", result: "12", verdict: "match", verdictText: "12 > best 8 → new best" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Right edge: 3 vs 0",
          body:
            "There is nothing right of index 5, so the missing neighbor is treated as 0: `3 <= 0` is False. This time the left side wins.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 3, to: 5 },
              states: { 2: "compare", 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≤", right: "0", result: "False", verdict: "too-big", verdictText: "right edge exhausted → expand left" },
          ],
        },
        {
          title: "Expand left · score 12",
          body:
            "`left = 2`, `cur_min = min(4, 3) = 3`, width 4 → `3 × 4 = 12`.\n\nIt ties the best, so nothing changes.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 2, to: 5 },
              states: { 2: "found", 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "ties best 12" },
            { kind: "vars", items: [{ name: "cur_min", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Compare: 4 vs 0",
          body:
            "`nums[1] = 4` against the empty right side (0): `4 <= 0` is False, so expand left again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 2, to: 5 },
              states: { 1: "compare", 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "0", result: "False", verdict: "too-big", verdictText: "right edge exhausted → expand left" },
          ],
        },
        {
          title: "Expand left · score 15",
          body:
            "`left = 1`, `cur_min = min(3, 4) = 3`, width 5 → `3 × 5 = 15`, the best so far.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 1, to: 5 },
              states: { 1: "found", 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdict: "match", verdictText: "15 > best 12 → new best" },
            { kind: "vars", items: [{ name: "best", value: "15", state: "new" }] },
          ],
        },
        {
          title: "Last expansion: 1 vs 0",
          body:
            "`nums[0] = 1` against 0 → expand left. `left = 0`, `cur_min = min(3, 1) = 1`, width 6 → `1 × 6 = 6`.\n\nNow both ends are reached and the loop stops.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 0, to: 5 },
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6", verdict: "too-small", verdictText: "6 < best 15" },
          ],
        },
        {
          title: "Return 15",
          body:
            "`best` never dropped below 15. Return it - the subarray `[1, 5]` with minimum 3 and width 5 is the winner.\n\nEach expansion adds one element and both pointers only move inward-to-outward once, so the whole scan is O(n) time and O(1) extra space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 3, 7, 4, 5],
              window: { from: 1, to: 5 },
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "15", sub: "span expansion · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
