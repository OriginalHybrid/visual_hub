import type { Lesson } from "../../lib/types";

export const minimumOperationsToReduceXToZero: Lesson = {
  question: 1658,
  statement:
    "You are given an integer array `nums` and an integer `x`. In one operation you remove the leftmost or rightmost element of `nums` and subtract its value from `x`. Return the minimum number of operations needed to reduce `x` to exactly 0, or `-1` if it is impossible.",
  example: {
    input: "nums = [1, 1, 4, 2, 3], x = 5",
    output: "2",
    explanation: "Remove 3 and then 2 from the right end: 5 − 3 − 2 = 0 in two operations.",
  },
  tags: ["Array", "Hash Table", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Fix how many elements come off the left, then try every number off the right.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "suffix[j] = sum of the last j elements",
        "best = infinity",
        "left_sum = 0",
        "for i in 0..n:                # i removals from the left",
        "    if i > 0: left_sum += nums[i-1]",
        "    if left_sum > x: break",
        "    for j in 0..n-i:          # j removals from the right",
        "        if left_sum + suffix[j] == x:",
        "            best = min(best, i + j)",
        "return -1 if best is infinity else best",
      ],
      code: `def minOperations(nums, x):
    n = len(nums)
    suffix = [0] * (n + 1)           # suffix[j] = sum of the last j elements
    for j in range(1, n + 1):
        suffix[j] = suffix[j - 1] + nums[n - j]
    best = float("inf")
    left_sum = 0
    for i in range(n + 1):           # remove i elements from the left
        if i:
            left_sum += nums[i - 1]
        if left_sum > x:            # all values are positive
            break
        for j in range(n - i + 1):   # remove j elements from the right
            if left_sum + suffix[j] == x:
                best = min(best, i + j)
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Every answer is a split (i, j)",
          body:
            "Taking elements from both ends leaves one **contiguous middle** untouched, so any answer is described by two counts: `i` elements removed from the left and `j` from the right.\n\nThe brute-force plan: try every pair with `i + j <= n` and test whether prefix sum + suffix sum equals `x`. That is O(n²) pairs - slow but completely literal.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "n", value: "5" },
                { name: "pairs to try", value: "21" },
              ],
            },
          ],
        },
        {
          title: "Precompute the suffix sums",
          body:
            "For a fast right-side sum, build `suffix[j] = sum of the last j elements` by walking from the end: `suffix[1] = 3`, then `suffix[2] = 3 + 2 = 5`, and so on.\n\nAfter this, the sum of any right suffix is one lookup instead of a loop.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "suffix sums",
              values: [0, 3, 5, 9, 10, 11],
              indexLabels: ["0", "1", "2", "3", "4", "5"],
              states: { 2: "active" },
              caption: "suffix[j] = sum of the last j elements",
            },
            {
              kind: "calc",
              label: "suffix[2] = suffix[1] + nums[4]",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
            },
          ],
        },
        {
          title: "i = 0, j = 0: sum 0",
          body:
            "Start with nothing removed: `left_sum + suffix[0] = 0 + 0 = 0`. It is smaller than `x = 5`, so this split fails - simply try one more element from the right.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < x = 5 → keep scanning",
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "j = 1: 0 + 3 = 3",
          body:
            "One element from the right: the sum is `0 + 3 = 3`, still below 5. No split is discarded - we just widen the right suffix.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 4: "active" },
              window: { from: 4, to: 4 },
              caption: "right suffix of length 1",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < x = 5",
            },
          ],
        },
        {
          title: "j = 2: 0 + 5 = 5 → match",
          body:
            "Two elements from the right: `3 + 2 = 5`. The sum equals `x`, so 2 operations is a candidate: `best = 2`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
              caption: "right suffix of length 2",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "5",
              result: "5",
              verdict: "match",
              verdictText: "equals x → best = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: add nums[0] to left_sum",
          body:
            "Now remove one element from the left: `left_sum = 1`. The right scan restarts from `j = 0`, and the first cell is already spent.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out" },
              caption: "the removed prefix",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "left_sum", value: "1" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 + 5 = 6 → overshoot",
          body:
            "At `j = 2`: `1 + 5 = 6 > 5`. Every value is positive, so growing `j` only makes the sum bigger - no later `j` can equal 5 either.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out", 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > 5 → larger j cannot match",
            },
          ],
        },
        {
          title: "i = 2: 2 + 3 = 5 → match, 3 ops",
          body:
            "With two removed from the left, `j = 1` gives `2 + 3 = 5`. It matches, but it costs `2 + 1 = 3` operations - worse than the best of 2, so `best` stays 2.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out", 1: "out", 4: "active" },
              window: { from: 4, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "matches, but 3 operations > best 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 3: left_sum 6 > x → break",
          body:
            "The prefix `1 + 1 + 4 = 6` already exceeds 5. Adding anything from the right can only increase the total, so the loop stops instead of scanning the remaining splits.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "prefix alone already exceeds x",
            },
          ],
        },
        {
          title: "Return the best",
          body:
            "No split beat 2 operations, so return 2. The brute force is correct but its double loop makes it O(n²) - the next approaches remove that inner scan.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "remove 3 and 2 from the right end" },
          ],
        },
      ],
    },
    {
      id: "prefix-hash",
      name: "Prefix sums + hash map",
      tagline: "Minimizing removals is the same as maximizing the middle that stays - then it is a classic longest-subarray lookup.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "target = sum(nums) - x",
        "if target < 0: return -1",
        "if target == 0: return n",
        "first = {0: -1}",
        "prefix = 0, longest = -1",
        "for i, num in enumerate(nums):",
        "    prefix += num",
        "    if prefix - target in first:",
        "        longest = max(longest, i - first[prefix - target])",
        "    if prefix not in first:",
        "        first[prefix] = i",
        "return n - longest if longest != -1 else -1",
      ],
      code: `def minOperations(nums, x):
    target = sum(nums) - x          # sum of the elements we KEEP
    if target < 0:                  # x is bigger than the whole array
        return -1
    if target == 0:                 # keep everything = remove everything
        return len(nums)
    first = {0: -1}                 # prefix sum -> earliest index
    prefix, longest = 0, -1
    for i, num in enumerate(nums):
        prefix += num
        if prefix - target in first:
            longest = max(longest, i - first[prefix - target])
        if prefix not in first:
            first[prefix] = i
    return len(nums) - longest if longest != -1 else -1`,
      steps: [
        {
          title: "Removals are the outside - keep the middle",
          body:
            "After `i` removals on the left and `j` on the right, the survivors are exactly `nums[i : n-j]`: one contiguous middle. So minimizing removals is the same as **maximizing the kept middle**, whose sum must be `total - x`.\n\nHere `target = 11 - 5 = 6`. Find the longest subarray summing to 6; the answer will be `n - length`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              caption: "sum(nums) = 11",
            },
            {
              kind: "calc",
              label: "target = sum(nums) − x",
              left: "11",
              op: "−",
              right: "5",
              result: "6",
            },
          ],
        },
        {
          title: "i = 0: prefix 1, look for -5",
          body:
            "Walk the array keeping a running `prefix`. A subarray ending at `i` sums to `target` exactly when an **earlier prefix** equal to `prefix - target` was seen.\n\nAt `i = 0`: `prefix = 1`, so we need `1 - 6 = -5`. The map only holds `{0: -1}` - a miss. Store `first[1] = 0` for later.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "first (prefix → earliest index)",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "6", result: "−5" },
          ],
        },
        {
          title: "i = 1: prefix 2, look for -4",
          body:
            "`prefix = 1 + 1 = 2`, so we need `2 - 6 = -4`. Another miss - record `first[2] = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "6", result: "−4" },
          ],
        },
        {
          title: "i = 2: prefix 6, look for 0",
          body:
            "`prefix = 2 + 4 = 6`, so we need `6 - 6 = 0` - and 0 was seeded with index `-1`. A hit! The subarray `nums[0..2]` sums to 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "1", value: "0" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "6",
              result: "0",
              verdict: "match",
              verdictText: "0 is in the map at index −1",
            },
          ],
        },
        {
          title: "The kept middle [0..2] has length 3",
          body:
            "The middle spans `first[0] + 1 = 0` through `i = 2`, so `longest = 2 - (-1) = 3`.\n\nRemoving the other `5 - 3 = 2` elements (3 and 2 from the right) is exactly the answer the brute force found.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              caption: "kept middle · sum 6",
            },
            {
              kind: "vars",
              items: [
                { name: "longest", value: "3", state: "found" },
                { name: "answer so far", value: "5 − 3 = 2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: prefix 8, look for 2",
          body:
            "`prefix = 6 + 2 = 8`, need `8 - 6 = 2` - found at index 1. The candidate middle `[2..3]` has length `3 - 1 = 2`, which does not beat 3, so `longest` stays 3.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 2: "compare", 3: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "6",
              result: "2",
              verdict: "match",
              verdictText: "length 2 < best 3",
            },
          ],
        },
        {
          title: "i = 4: prefix 11, look for 5",
          body:
            "`prefix = 8 + 3 = 11`, need `11 - 6 = 5` - a miss. The scan is over and the longest middle is still 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "11", op: "−", right: "6", result: "5" },
            { kind: "vars", items: [{ name: "5 in first?", value: "no" }] },
          ],
        },
        {
          title: "Answer: 5 - 3 = 2",
          body:
            "Return `n - longest = 5 - 3 = 2`. Each index is visited once and every map lookup is O(1) on average - O(n) time, at the price of an O(n) map.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "All values are positive, so one window can grow and shrink its way to the longest middle.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "target = sum(nums) - x",
        "best = -1, curr = 0, left = 0",
        "for right, num in enumerate(nums):",
        "    curr += num",
        "    while curr > target and left <= right:",
        "        curr -= nums[left]",
        "        left += 1",
        "    if curr == target:",
        "        best = max(best, right - left + 1)",
        "return n - best if best != -1 else -1",
      ],
      code: `def minOperations(nums, x):
    target = sum(nums) - x          # longest window with this sum
    best, curr, left = -1, 0, 0
    for right, num in enumerate(nums):
        curr += num
        while curr > target and left <= right:
            curr -= nums[left]
            left += 1
        if curr == target:
            best = max(best, right - left + 1)
    return len(nums) - best if best != -1 else -1`,
      steps: [
        {
          title: "Positive values → one moving window",
          body:
            "Same target `6`, but now exploit that every `nums[i]` is positive: extending the window right only increases `curr`, and moving `left` right only decreases it.\n\nSo a single window can hunt for the longest sum equal to 6: grow on the right, shrink from the left while the sum is too big.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
            },
            { kind: "calc", label: "target = sum(nums) − x", left: "11", op: "−", right: "5", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "curr", value: "0" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "right = 0: curr = 1",
          body:
            "Add `nums[0] = 1`: `curr = 1`, window `[0..0]`. Too small to match, so just keep growing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "right", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "left", value: "0" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "right = 1: curr = 2",
          body:
            "Add `nums[1] = 1`: `curr = 1 + 1 = 2`, window `[0..1]`. Still below 6 - nothing to shrink yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "right", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "best", value: "-1" }] },
          ],
        },
        {
          title: "right = 2: curr = 6 → match",
          body:
            "Add `nums[2] = 4`: `curr = 2 + 4 = 6` equals the target. Window `[0..2]` has length 3, so `best = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "right", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
              verdict: "match",
              verdictText: "equals target → best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }, { name: "left", value: "0" }] },
          ],
        },
        {
          title: "right = 3: curr = 8 → too big",
          body:
            "Add `nums[3] = 2`: `curr = 8 > 6`. The window is too large - and because all values are positive, the only way to fix it is to drop cells from the left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 3: "active" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "right", index: 3 }, { name: "left", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > target 6 → shrink",
            },
          ],
        },
        {
          title: "Shrink: 8 - 1 = 7",
          body:
            "Remove `nums[left] = nums[0] = 1`: `curr = 7` and `left = 1`. Still greater than 6, so the while loop repeats.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "left", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7", verdict: "too-big", verdictText: "7 > 6" },
          ],
        },
        {
          title: "Shrink again: 7 - 1 = 6",
          body:
            "Remove `nums[1] = 1`: `curr = 6` and `left = 2`. Window `[2..3]` now matches, but its length 2 does not beat `best = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "left", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "equals 6, but length 2 < best 3",
            },
          ],
        },
        {
          title: "right = 4: 6 + 3 = 9 → shrink to 5",
          body:
            "Add `nums[4] = 3`: `9 > 6`, so remove `nums[2] = 4`: `curr = 5`, window `[3..4]`. Now `5 < 6` - shrinking further would only make it smaller, so stop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 4, 2, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "left", index: 3, tone: "mint" }, { name: "right", index: 4 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "−",
              right: "4",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < 6 → stop shrinking",
            },
          ],
        },
        {
          title: "Answer: 5 - 3 = 2",
          body:
            "The longest valid middle is 3, so remove the rest: `5 - 3 = 2`. Each index enters and leaves the window at most once - O(n) time and O(1) extra space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
