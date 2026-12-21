import type { Lesson } from "../../lib/types";

export const maximumSubarray: Lesson = {
  question: 53,
  statement:
    "Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum. The subarray must be non-empty - a single element is allowed.",
  example: {
    input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
    output: "6",
    explanation: "The subarray [4,-1,2,1] has sum 6, the largest possible.",
  },
  tags: ["Array", "Divide and Conquer", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "All subarrays",
      tagline: "For each start, extend the end one element at a time and keep the best running total.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -infinity",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def max_sub_array(nums):
    best = float("-inf")
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "45 subarrays for n = 9",
          body:
            "A subarray is a start `i` and an end `j ≥ i`. For each start, extend the end and **add one element at a time** - no need to resum the whole window.\n\nWith 9 elements there are 9 + 8 + … + 1 = 45 subarrays. `best` remembers the largest total seen.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "subarrays", left: "9 × 10", op: "÷", right: "2", result: "45" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "−∞" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: totals peak at 2",
          body:
            "Starting at −2, the running totals after each extension are `−2, −1, −4, 0, −1, 1, 2, −3, 1` - the peak is 2 at the window `[0..6]`.\n\nSo after this start, `best = 2`. Notice the total went negative several times, but we never reset it here: the brute force keeps extending no matter what.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "muted", 8: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
              caption: "running totals: −2 −1 −4 0 −1 1 2 −3 1",
            },
            { kind: "calc", label: "at j = 6", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "new best 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: totals peak at 4",
          body:
            "Start at 1: totals `1, −2, 2, 1, 3, 4, −1, 3`. The peak 4 comes at `j = 6`, where the previous total 3 grows by `nums[6] = 1`.\n\n`best` is now 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "muted", 8: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 1, to: 6 },
              caption: "running totals: 1 −2 2 1 3 4 −1 3",
            },
            { kind: "calc", label: "at j = 6", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "new best 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 2: peak 3 does not beat 4",
          body:
            "Start at −3: totals `−3, 1, 0, 2, 3, −2, 2`. The best here is 3, reached at `j = 6` as `2 + 1 = 3`.\n\n`max(4, 3) = 4`, so `best` stays 4. Only a strictly larger total replaces it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "muted", 8: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 2, to: 6 },
              caption: "running totals: −3 1 0 2 3 −2 2",
            },
            { kind: "calc", label: "at j = 6", left: "2", op: "+", right: "1", result: "3", verdictText: "3 < 4 → best unchanged" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 3, j = 3: total = 0 + 4",
          body:
            "Now follow one start element by element. `i = 3` resets `total = 0`, and the first extension adds `nums[3] = 4`.\n\nThe window is the single cell 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "j = 4: 4 + (−1) = 3",
          body:
            "Extend the window by one cell: `total = 4 + (−1) = 3`. The subarray `[4, −1]` sums to 3.\n\n`max(4, 3) = 4` - still no improvement.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "4", op: "+", right: "(−1)", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "j = 5: 3 + 2 = 5",
          body:
            "Add the next element: `3 + 2 = 5`. The window `[4, −1, 2]` sums to 5.\n\nNow `5 > 4`, so `best` becomes 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "new best 5" },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "j = 6: 5 + 1 = 6 - the winner",
          body:
            "One more: `5 + 1 = 6`. The window `[4, −1, 2, 1]` sums to 6, the best total anywhere in the array.\n\n`best` becomes 6 and nothing later can beat it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 3, to: 6 },
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdict: "match", verdictText: "new best 6" },
            { kind: "vars", items: [{ name: "total", value: "6" }, { name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "j = 7, 8: 1 then 5 - no improvement",
          body:
            "`6 + (−5) = 1`, then `1 + 4 = 5`. The window `[4..8]` ends up summing to 5, still below 6.\n\nExtending past the best window only hurts here, but the brute force has no way to know that in advance.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 8, tone: "mint" },
              ],
              window: { from: 3, to: 8 },
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5", verdictText: "5 < 6 → best unchanged" },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "best", value: "6" }] },
          ],
        },
        {
          title: "The last five starts can't beat 6",
          body:
            "Starts 4 to 8 peak at 2, 3, 1, −1 and 4 - none reaches 6. All 45 subarrays have now been considered.\n\n`best = 6`, from `nums[3..6] = [4, −1, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 3, to: 6 },
              caption: "peaks per start: 2 · 4 · 3 · 6 · 2 · 3 · 1 · −1 · 4",
            },
            { kind: "answer", label: "return", value: "6", sub: "[4, −1, 2, 1]" },
          ],
        },
      ],
    },
    {
      id: "divide-and-conquer",
      name: "Divide and conquer",
      tagline: "Split in half; the answer is the left half, the right half, or a crossing subarray.",
      time: "O(n log n)",
      space: "O(log n) stack",
      pseudocode: [
        "def best(lo, hi):",
        "    if lo == hi: return nums[lo]",
        "    mid = (lo + hi) // 2",
        "    left  = best(lo, mid)",
        "    right = best(mid + 1, hi)",
        "    best_left  = max suffix sum ending at mid",
        "    best_right = max prefix sum starting at mid + 1",
        "    return max(left, right, best_left + best_right)",
        "return best(0, n - 1)",
      ],
      code: `def max_sub_array(nums):
    def best(lo, hi):
        if lo == hi:
            return nums[lo]
        mid = (lo + hi) // 2
        left_best = best(lo, mid)
        right_best = best(mid + 1, hi)
        left_sum = 0
        best_left = float("-inf")
        for i in range(mid, lo - 1, -1):
            left_sum += nums[i]
            best_left = max(best_left, left_sum)
        right_sum = 0
        best_right = float("-inf")
        for j in range(mid + 1, hi + 1):
            right_sum += nums[j]
            best_right = max(best_right, right_sum)
        return max(left_best, right_best, best_left + best_right)
    return best(0, len(nums) - 1)`,
      steps: [
        {
          title: "Split the problem in half",
          body:
            "Any subarray of `nums[lo..hi]` falls into exactly one of three groups: it lies entirely in the left half, entirely in the right half, or it **crosses the midpoint** (it ends at or before `mid` and starts at or after `mid + 1`).\n\nSolve the first two recursively and compute the crossing one directly. The root call covers all 9 elements.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "lo=0 · hi=8", state: "active" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
            },
          ],
        },
        {
          title: "mid = (0 + 8) // 2 = 4",
          body:
            "The midpoint splits `[0..8]` into `[0..4]` and `[5..8]` - 5 elements on the left, 4 on the right (the middle element belongs to the left half).\n\nEvery recursive call recomputes its own midpoint the same way.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mid", left: "0 + 8", op: "//", right: "2", result: "4" },
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 4: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 4, tone: "accent" },
                { name: "hi", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              caption: "left = [0..4] · right = [5..8]",
            },
          ],
        },
        {
          title: "Base case: best(3, 3) returns 4",
          body:
            "The recursion keeps splitting until a range holds a single element. Then `lo == hi` and the answer is just `nums[lo]` - here `nums[3] = 4`.\n\nThe stack shows the chain that produced this call: each parent is still waiting for its children.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "lo=3 · hi=3 → return 4", state: "returning" },
                { name: "best", args: "lo=3 · hi=4", state: "waiting" },
                { name: "best", args: "lo=0 · hi=4", state: "waiting" },
                { name: "best", args: "lo=0 · hi=8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found" },
              pointers: [{ name: "lo = hi", index: 3 }],
            },
          ],
        },
        {
          title: "Left half: best(0, 4) = 4",
          body:
            "Inside `[0..4] = [−2, 1, −3, 4, −1]`: the left part `[0..2]` is best 1, the right part `[3..4]` is best 4, and the crossing sum is `−2 + 4 = 2` (suffix of the left part −2, prefix of the right part 4).\n\n`max(1, 4, 2) = 4` - the single element 4 wins.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "lo=0 · hi=4 → 4", state: "returning" },
                { name: "best", args: "lo=0 · hi=8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "visited" },
              window: { from: 0, to: 4 },
            },
            { kind: "vars", items: [{ name: "left_best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Right half: best(5, 8) = 4",
          body:
            "Inside `[5..8] = [2, 1, −5, 4]`: left `[5..6]` is best 3, right `[7..8]` is best 4, crossing is `3 + (−1) = 2`.\n\n`max(3, 4, 2) = 4` - the lone 4 at index 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "lo=5 · hi=8 → 4", state: "returning" },
                { name: "best", args: "lo=0 · hi=8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 5: "visited", 6: "visited", 7: "visited", 8: "found" },
              window: { from: 5, to: 8 },
            },
            { kind: "vars", items: [{ name: "right_best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Crossing, left side: suffix sums −1, 3, 0, 1, −1",
          body:
            "Now the crossing subarray: it must use `mid = 4` on its left end. Walk left from 4 and add as you go:\n\n`−1` → `−1 + 4 = 3` → `3 + (−3) = 0` → `0 + 1 = 1` → `1 + (−2) = −1`. `best_left` is the largest of these: **3** (indices 3..4).\n\nWhy keep the max? Any crossing subarray takes a suffix of the left half, and 3 beats every other suffix.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "found", 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "i", index: 3, tone: "accent" }],
              window: { from: 0, to: 4 },
              caption: "suffix sums from mid = 4 going left: −1 3 0 1 −1",
            },
            { kind: "calc", label: "best suffix", left: "(−1)", op: "+", right: "4", result: "3", verdict: "match", verdictText: "largest suffix sum" },
            { kind: "vars", items: [{ name: "best_left", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Crossing, right side: prefix sums 2, 3, −2, 2",
          body:
            "The right end must start at `mid + 1 = 5`. Walk right from 5:\n\n`2` → `2 + 1 = 3` → `3 + (−5) = −2` → `−2 + 4 = 2`. The largest prefix is **3** (indices 5..6).\n\nNote we take a prefix - the crossing subarray is contiguous through the midpoint.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "found", 7: "visited", 8: "visited" },
              pointers: [{ name: "j", index: 6, tone: "mint" }],
              window: { from: 5, to: 8 },
              caption: "prefix sums from mid + 1 = 5 going right: 2 3 −2 2",
            },
            { kind: "calc", label: "best prefix", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "largest prefix sum" },
            { kind: "vars", items: [{ name: "best_right", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Cross = 3 + 3 = 6 wins",
          body:
            "The best crossing subarray is `[3..6]` with sum `best_left + best_right = 3 + 3 = 6`.\n\nCompare all three candidates: `max(left 4, right 4, cross 6) = 6`. The crossing subarray beats both halves.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 3, to: 6 },
              caption: "crossing window [3..6]",
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "crossing sum" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "4" },
                { name: "cross", value: "6", state: "found" },
                { name: "max", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root returns 6",
          body:
            "Every range reports `max(left, right, crossing)` up the tree, so the root returns 6.\n\nThe work per level is O(n) and the depth is log n - O(n log n) overall. The next approach gets O(n) with a single pass.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "lo=0 · hi=8 → return 6", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n log n) time · O(log n) stack" },
          ],
        },
      ],
    },
    {
      id: "kadane",
      name: "Kadane (greedy)",
      tagline: "Keep the best sum ending here; either extend it or restart at the current element.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = -infinity",
        "curr = 0                     # best sum ending at the current index",
        "for x in nums:",
        "    curr = max(x, curr + x)   # extend or restart",
        "    best = max(best, curr)",
        "return best",
      ],
      code: `def max_sub_array(nums):
    best = float("-inf")
    curr = 0
    for x in nums:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
      steps: [
        {
          title: "Two numbers are enough",
          body:
            "`curr` is the best sum of any subarray **ending at the current index** - it must include the current element. `best` is the best sum seen anywhere.\n\nFor each new element there are only two choices: extend the previous subarray, or restart at this element. That is the entire algorithm.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "0" },
                { name: "best", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "x = −2: 0 + (−2) = −2",
          body:
            "Compute both options: extend gives `curr + x = 0 + (−2) = −2`, restart gives `x = −2`.\n\n`max(−2, −2) = −2` - no difference yet. `curr = −2` and `best = −2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "extend", left: "0", op: "+", right: "(−2)", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "−2" },
                { name: "max(x, curr + x)", value: "max(−2, −2) = −2" },
                { name: "curr", value: "−2", state: "active" },
                { name: "best", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "x = 1: restart beats extend",
          body:
            "Extend: `−2 + 1 = −1`. Restart: `1`.\n\n`max(1, −1) = 1` - the subarray `[−2, 1]` is worse than just `[1]`, so `curr` resets to 1. `best` rises to `max(−2, 1) = 1`. This is the greedy choice: a negative prefix is always worth dropping.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", label: "extend", left: "(−2)", op: "+", right: "1", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "max(x, curr + x)", value: "max(1, −1) = 1" },
                { name: "curr", value: "1", state: "active" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −3: −3 vs 1 + (−3)",
          body:
            "Extend: `1 + (−3) = −2`. Restart: `−3`.\n\n`max(−3, −2) = −2` - extending is better here, so `curr = −2`. `best` stays 1 because `−2 < 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "extend", left: "1", op: "+", right: "(−3)", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "−3" },
                { name: "max(x, curr + x)", value: "max(−3, −2) = −2" },
                { name: "curr", value: "−2", state: "active" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4: restart at 4",
          body:
            "Extend: `−2 + 4 = 2`. Restart: `4`.\n\n`max(4, 2) = 4` - the running sum was negative, so it is dropped and a fresh subarray starts at 4. `best = max(1, 4) = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "extend", left: "(−2)", op: "+", right: "4", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "max(x, curr + x)", value: "max(4, 2) = 4" },
                { name: "curr", value: "4", state: "active" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −1: 4 + (−1) = 3",
          body:
            "Extend: `4 + (−1) = 3`. Restart: `−1`.\n\n`max(−1, 3) = 3` - keep the window `[4, −1]`. `best` stays 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "extend", left: "4", op: "+", right: "(−1)", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "−1" },
                { name: "max(x, curr + x)", value: "max(−1, 3) = 3" },
                { name: "curr", value: "3", state: "active" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "x = 2: 3 + 2 = 5",
          body:
            "Extend: `3 + 2 = 5`. Restart: `2`.\n\n`max(2, 5) = 5` - extend. `best = max(4, 5) = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "extend", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "max(x, curr + x)", value: "max(2, 5) = 5" },
                { name: "curr", value: "5", state: "active" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 1: 5 + 1 = 6 - new best",
          body:
            "Extend: `5 + 1 = 6`. Restart: `1`.\n\n`max(1, 6) = 6`, then `best = max(5, 6) = 6`. The window is `[3..6] = [4, −1, 2, 1]` - the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 3, to: 6 },
            },
            { kind: "calc", label: "extend", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "max(x, curr + x)", value: "max(1, 6) = 6" },
                { name: "curr", value: "6", state: "active" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −5: 6 + (−5) = 1",
          body:
            "Extend: `6 + (−5) = 1`. Restart: `−5`.\n\n`max(−5, 1) = 1` - keep the longer window `[3..7]`, which still sums to 1. `best` stays 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              window: { from: 3, to: 7 },
            },
            { kind: "calc", label: "extend", left: "6", op: "+", right: "(−5)", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "−5" },
                { name: "max(x, curr + x)", value: "max(−5, 1) = 1" },
                { name: "curr", value: "1", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 4: 1 + 4 = 5",
          body:
            "Extend: `1 + 4 = 5`. Restart: `4`.\n\n`max(4, 5) = 5`, and `best = max(6, 5) = 6` is unchanged. The array is exhausted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "i", index: 8 }],
              window: { from: 3, to: 8 },
            },
            { kind: "calc", label: "extend", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "max(x, curr + x)", value: "max(4, 5) = 5" },
                { name: "curr", value: "5", state: "active" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "One pass, two variables: `best = 6`, the sum of `[4, −1, 2, 1]`.\n\nEvery element was added once and compared once - O(n) time, O(1) space, the optimal solution.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 3, to: 6 },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
