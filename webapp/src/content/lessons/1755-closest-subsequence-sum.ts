import type { Lesson } from "../../lib/types";

export const closestSubsequenceSum: Lesson = {
  question: 1755,
  statement:
    "You are given an integer array `nums` and an integer `goal`. Choose any subsequence of `nums` (possibly empty) and return the minimum possible value of `abs(sum(subsequence) - goal)`.",
  example: {
    input: "nums = [5, -7, 3, 5], goal = 6",
    output: "0",
    explanation: "Taking the whole array gives 5 - 7 + 3 + 5 = 6, exactly the goal.",
  },
  tags: ["Array", "Sorting", "Meet in the Middle", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force-dfs",
      name: "Brute force DFS",
      tagline: "Every element is take or skip - walk the whole decision tree and keep the closest leaf.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "best = [abs(goal)]               # empty subsequence, boxed",
        "def dfs(i, total):",
        "    if i == len(nums):",
        "        best[0] = min(best[0], abs(total - goal))",
        "        return",
        "    dfs(i + 1, total)            # skip nums[i]",
        "    dfs(i + 1, total + nums[i])   # take nums[i]",
        "dfs(0, 0)",
        "return best[0]",
      ],
      code: `def min_abs_difference(nums, goal):
    best = [abs(goal)]              # boxed so the nested dfs can update it
    def dfs(i, total):
        if i == len(nums):
            best[0] = min(best[0], abs(total - goal))
            return
        dfs(i + 1, total)           # skip nums[i]
        dfs(i + 1, total + nums[i])  # take nums[i]
    dfs(0, 0)
    return best[0]`,
      steps: [
        {
          title: "Each element: take or skip",
          body:
            "A subsequence is a per-element choice: include `nums[i]` or leave it out. The DFS walks that binary tree, so for `n = 4` it visits `2^4 = 16` leaves.\n\n`best` starts at `|goal - 0| = 6` - the empty subsequence. We follow one branch down: take, take, take, then decide on the last 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [5, -7, 3, 5] },
            {
              kind: "vars",
              items: [
                { name: "goal", value: "6" },
                { name: "n", value: "4" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Take 5: total = 0 + 5",
          body:
            "At `i = 0` we choose **take**, so the running sum becomes `0 + 5 = 5`.\n\nThe skip branch (`total` stays 0) is explored later, when the DFS backtracks to this level.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Take -7: total = 5 - 7",
          body:
            "At `i = 1` take `-7`: `5 + (-7) = -2`.\n\nThe running total can drop below the goal, so the DFS cannot prune on the way down - it must reach a leaf to know the final distance.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: "+", right: "-7", result: "-2" },
            { kind: "vars", items: [{ name: "total", value: "-2" }] },
          ],
        },
        {
          title: "Take 3: total = -2 + 3",
          body:
            "At `i = 2` take `3`: `-2 + 3 = 1`. Three decisions made, one left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "-2", op: "+", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Skip 5: total stays 1",
          body:
            "At `i = 3` take the **skip** branch: `total` stays `1`, and `i` becomes `4` - past the last index, so the next call is a leaf.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "i", value: "3 → 4" }] },
          ],
        },
        {
          title: "Leaf: |1 - 6| = 5",
          body:
            "`i == len(nums)`, so this branch ends with sum `1`. Its distance is `|1 - 6| = 5`, better than the starting `6`: `best` becomes `5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
            },
            {
              kind: "calc",
              label: "best = min(best, |total - goal|)",
              left: "best",
              op: "=",
              right: "min(6, |1 - 6|)",
              result: "5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Backtrack, take 5: total = 1 + 5",
          body:
            "The DFS returns one level up and swaps the last decision: instead of skipping the final 5, take it. `total = 1 + 5 = 6`, and `i` is 4 again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "Leaf: |6 - 6| = 0",
          body:
            "This subsequence is the whole array and its sum is exactly the goal: `|6 - 6| = 0`. So `best = min(5, 0) = 0`.\n\nNo distance can be negative, so 0 can never be beaten - the rest of the tree is irrelevant.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, -7, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              label: "best = min(best, |total - goal|)",
              left: "best",
              op: "=",
              right: "min(5, |6 - 6|)",
              result: "0",
              verdict: "match",
              verdictText: "exact hit",
            },
          ],
        },
        {
          title: "Return best = 0",
          body:
            "Every remaining branch is explored the same way, and a leaf only updates `best` when it is smaller. With `best = 0` nothing can improve, so return it.\n\nCost: 16 leaves for n = 4, `2^n` in general - exponential time, with `O(n)` recursion depth.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(2^n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "meet-in-middle-binary-search",
      name: "Meet in the middle + binary search",
      tagline: "Enumerate sums of each half, sort one, then binary search it for every sum of the other.",
      time: "O(n · 2^(n/2))",
      space: "O(2^(n/2))",
      pseudocode: [
        "def sums(arr):",
        "    res = [0]",
        "    for x in arr:",
        "        res += [s + x for s in res]",
        "    return res",
        "half = len(nums) // 2",
        "left = sorted(sums(nums[:half]))",
        "best = abs(goal)",
        "for r in sums(nums[half:]):",
        "    i = bisect_left(left, goal - r)",
        "    for j in (i - 1, i):",
        "        if 0 <= j < len(left):",
        "            best = min(best, abs(goal - r - left[j]))",
        "return best",
      ],
      code: `from bisect import bisect_left

def min_abs_difference(nums, goal):
    def sums(arr):
        res = [0]
        for x in arr:
            res += [s + x for s in res]
        return res

    half = len(nums) // 2
    left = sorted(sums(nums[:half]))
    best = abs(goal)
    for r in sums(nums[half:]):
        i = bisect_left(left, goal - r)
        for j in (i - 1, i):
            if 0 <= j < len(left):
                best = min(best, abs(goal - r - left[j]))
    return best`,
      steps: [
        {
          title: "Split the array in half",
          body:
            "`half = 4 // 2 = 2`: the left half decides 2 elements (4 subsets) and the right half the other 2 (4 subsets).\n\nInstead of combining all 16 subsets at once, we enumerate 4 + 4 partial sums and match them - that is the meet-in-the-middle idea.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "array", label: "left half", values: [5, -7], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "right half", values: [3, 5], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "All left-half sums: [-7, -2, 0, 5]",
          body:
            "`sums` doubles a list: start `[0]`, add 5 → `[0, 5]`, add -7 → `[0, 5, -7, -2]`. Sorting gives `[-7, -2, 0, 5]`.\n\nThese are every sum the left half can contribute - now any left choice is one sorted lookup instead of a whole subtree.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left sums (sorted)",
              values: [-7, -2, 0, 5],
              caption: "4 sums, sorted - ready for bisect",
            },
          ],
        },
        {
          title: "All right-half sums: [0, 3, 5, 8]",
          body:
            "Same doubling for `[3, 5]`: `[0]` → `[0, 3]` → `[0, 3, 5, 8]`. The loop will visit each of these 4 values as `r`.\n\nFor a fixed `r`, we need the left sum closest to `goal - r = 6 - r`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "array", label: "right sums", values: [0, 3, 5, 8] }],
        },
        {
          title: "r = 0: need = 6 - 0 = 6",
          body:
            "`bisect_left` finds where 6 would be inserted in `[-7, -2, 0, 5]` → index 4, past the end.\n\nSo the only usable candidate is the element just before it, index 3.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 3: "compare" },
              pointers: [{ name: "i - 1", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "need = goal - r", left: "need", op: "=", right: "6 - 0", result: "6" },
            {
              kind: "calc",
              label: "i = bisect_left(left, need)",
              left: "i",
              op: "=",
              right: "bisect_left([-7, -2, 0, 5], 6)",
              result: "4",
            },
          ],
        },
        {
          title: "Check j = 3: best = 1",
          body:
            "`left[3] = 5`, so this subsequence sums to `0 + 5 = 5` and its distance is `|5 - 6| = 1`.\n\nThat beats the empty-subsequence distance 6: `best = min(6, 1) = 1`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "left sums", values: [-7, -2, 0, 5], states: { 3: "compare" } },
            { kind: "calc", label: "r + left[j]", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "calc",
              label: "best = min(best, |sum - goal|)",
              left: "best",
              op: "=",
              right: "min(6, |5 - 6|)",
              result: "1",
            },
          ],
        },
        {
          title: "r = 3: neighbours 5 and 0",
          body:
            "`need = 6 - 3 = 3`, inserted at index 3 (the 5). Check both neighbours: `3 + 5 = 8` → `|8 - 6| = 2`; `3 + 0 = 3` → `|3 - 6| = 3`.\n\nNeither beats `best = 1`, so it stays 1.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "best = min(best, |sum - goal|)",
              left: "best",
              op: "=",
              right: "min(1, |8 - 6|, |3 - 6|)",
              result: "1",
            },
          ],
        },
        {
          title: "r = 5: neighbours 5 and 0",
          body:
            "`need = 6 - 5 = 1`, inserted at index 3 again. Candidates: `5 + 5 = 10` → distance 4; `5 + 0 = 5` → distance 1.\n\nStill no improvement - `best` remains 1.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "best = min(best, |sum - goal|)",
              left: "best",
              op: "=",
              right: "min(1, |10 - 6|, |5 - 6|)",
              result: "1",
            },
          ],
        },
        {
          title: "r = 8: need = -2 → exact match",
          body:
            "`need = 6 - 8 = -2`, inserted at index 1. `left[1]` is exactly `-2`, so the total is `8 + (-2) = 6` - distance 0.\n\n`best = min(1, 0) = 0`, the smallest possible value.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "best = min(best, |sum - goal|)",
              left: "best",
              op: "=",
              right: "min(1, |6 - 6|)",
              result: "0",
              verdict: "match",
              verdictText: "exact hit",
            },
          ],
        },
        {
          title: "Return best = 0",
          body:
            "All 4 right sums are processed and `best` is 0.\n\nWork: 2^(n/2) sums per half plus 2^(n/2) binary searches - `O(n · 2^(n/2))` time and `O(2^(n/2))` space, a square-root-sized explosion instead of `2^n`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n · 2^(n/2)) time · O(2^(n/2)) space" }],
        },
      ],
    },
    {
      id: "meet-in-middle-two-pointers",
      name: "Meet in the middle + two pointers",
      tagline: "Sort both half-sum lists, then squeeze them together like the 2-sum problem.",
      time: "O(n · 2^(n/2))",
      space: "O(2^(n/2))",
      pseudocode: [
        "left = sorted(sums(nums[:half]))",
        "right = sorted(sums(nums[half:]))",
        "i, j = 0, len(right) - 1",
        "best = abs(goal)",
        "while i < len(left) and j >= 0:",
        "    total = left[i] + right[j]",
        "    best = min(best, abs(total - goal))",
        "    if total < goal:",
        "        i += 1",
        "    elif total > goal:",
        "        j -= 1",
        "    else:",
        "        return 0",
        "return best",
      ],
      code: `def min_abs_difference(nums, goal):
    def sums(arr):
        res = [0]
        for x in arr:
            res += [s + x for s in res]
        return res

    half = len(nums) // 2
    left = sorted(sums(nums[:half]))
    right = sorted(sums(nums[half:]))
    i, j = 0, len(right) - 1
    best = abs(goal)
    while i < len(left) and j >= 0:
        total = left[i] + right[j]
        best = min(best, abs(total - goal))
        if total < goal:
            i += 1
        elif total > goal:
            j -= 1
        else:
            return 0
    return best`,
      steps: [
        {
          title: "Sort the left sums",
          body:
            "The same split as before: 4 left sums and 4 right sums. This time we keep **both** lists sorted, starting with `[-7, -2, 0, 5]`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [{ kind: "array", label: "left sums (sorted)", values: [-7, -2, 0, 5] }],
        },
        {
          title: "Sort the right sums: [0, 3, 5, 8]",
          body:
            "Sort the right half too. With both lists sorted, moving `i` right can only increase the sum and moving `j` left can only decrease it - exactly the invariant the two-pointer walk needs.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [{ kind: "array", label: "right sums (sorted)", values: [0, 3, 5, 8] }],
        },
        {
          title: "Pointers at the smallest and largest",
          body:
            "Start with `i = 0` (smallest left sum) and `j = 3` (largest right sum) - the top-right corner of the pair grid. From here, `i += 1` raises the total and `j -= 1` lowers it.\n\n`best` starts at `|0 - goal| = 6`, the empty subsequence.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right sums",
              values: [0, 3, 5, 8],
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "total = -7 + 8 = 1",
          body: "Add the two pointed-at values - nothing is decided yet, we just compute the sum.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right sums",
              values: [0, 3, 5, 8],
              states: { 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "-7", op: "+", right: "8", result: "1" },
          ],
        },
        {
          title: "best = min(6, |1 - 6|) = 5",
          body:
            "The distance of this pair is `|1 - 6| = 5`, so `best` drops from 6 to 5.\n\nNow the decision: `1 < 6`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "best = min(best, |total - goal|)",
              left: "best",
              op: "=",
              right: "min(6, |1 - 6|)",
              result: "5",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "goal", value: "6" }] },
          ],
        },
        {
          title: "1 < 6 → move i right",
          body:
            "For this `i`, every smaller `j` gives an even smaller sum - farther below the goal - and `j` is already at its largest. So `i` can never be part of a better pair: discard it and increment.\n\n`i = 1` now points at `-2`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "right sums",
              values: [0, 3, 5, 8],
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<", right: "6", result: "True", verdictText: "sum too small → raise i" },
          ],
        },
        {
          title: "total = -2 + 8 = 6",
          body: "The new pair is `left[1] + right[3] = -2 + 8 = 6`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left sums",
              values: [-7, -2, 0, 5],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "right sums",
              values: [0, 3, 5, 8],
              states: { 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "-2", op: "+", right: "8", result: "6" },
          ],
        },
        {
          title: "best = 0 → return 0",
          body:
            "`|6 - 6| = 0`, so `best` becomes 0. The `else` branch fires because `total == goal`: return immediately, no pair can do better than exact.\n\nEach pointer only moves inward, so the match loop is `O(2^(n/2))` after the sorts - the same meet-in-the-middle complexity with no binary search.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "best = min(best, |total - goal|)",
              left: "best",
              op: "=",
              right: "min(5, |6 - 6|)",
              result: "0",
              verdict: "match",
              verdictText: "total == goal → return 0",
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n · 2^(n/2)) time · O(2^(n/2)) space" },
          ],
        },
      ],
    },
  ],
};
