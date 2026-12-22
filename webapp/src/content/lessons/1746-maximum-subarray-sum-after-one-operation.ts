import type { Lesson } from "../../lib/types";

export const maximumSubarraySumAfterOneOperation: Lesson = {
  question: 1746,
  statement:
    "You are given an integer array `nums`. You must perform exactly one operation: pick one element and replace it with its square, `nums[i] = nums[i] * nums[i]`. Return the maximum possible sum of a subarray after the operation. The subarray must be non-empty.",
  example: {
    input: "nums = [2,-1,-4,-3]",
    output: "17",
    explanation: "Squaring -4 gives [2,-1,16,-3]; the subarray [2,-1,16] sums to 17.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "square-each-index",
      name: "Square each index",
      tagline: "Try every element as the squared one and run Kadane on each version.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -infinity",
        "for i in range(n):",
        "    original = nums[i]",
        "    nums[i] = original * original",
        "    curr = 0",
        "    for x in nums:               # Kadane on this version",
        "        curr = max(x, curr + x)",
        "        best = max(best, curr)",
        "    nums[i] = original",
        "return best",
      ],
      code: `def max_sum_after_operation(nums):
    best = float("-inf")
    for i in range(len(nums)):
        original = nums[i]
        nums[i] = original * original
        curr = 0
        for x in nums:                  # Kadane on this version
            curr = max(x, curr + x)
            best = max(best, curr)
        nums[i] = original
    return best`,
      steps: [
        {
          title: "Fix the squared index, then Kadane",
          body:
            "The operation squares exactly one element. If we knew *which* index gets squared, the rest would be plain maximum subarray - Kadane in one pass.\n\nSo the brute force does exactly that: square index `i`, run Kadane on the whole array, restore it, and move to the next `i`. `best` keeps the largest sum ever seen.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "−∞" },
                { name: "len(nums)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 0: square 2 into 4",
          body:
            "`original = nums[0] = 2`, and the working copy becomes `nums[0] = 2 * 2 = 4`.\n\nKadane will now run on `[4, −1, −4, −3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (index 0 squared)",
              values: [4, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "nums[0] = original × original", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Kadane on this version: peak 4",
          body:
            "Running totals: `4`, `4 + (−1) = 3`, `3 + (−4) = −1`, `−1 + (−3) = −4`. The peak is 4, on the single cell `[4]`.\n\n`best = max(−∞, 4) = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (index 0 squared)",
              values: [4, -1, -4, -3],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
              caption: "running totals: 4 · 3 · −1 · −4",
            },
            {
              kind: "vars",
              items: [
                { name: "peak curr", value: "4", state: "found" },
                { name: "best", value: "max(−∞, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: square −1 into 1",
          body:
            "Restore index 0 and square index 1 instead: `(−1) * (−1) = 1`, so Kadane runs on `[2, 1, −4, −3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (index 1 squared)",
              values: [2, 1, -4, -3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "nums[1] = original × original", left: "(−1)", op: "×", right: "(−1)", result: "1" },
          ],
        },
        {
          title: "Kadane on this version: peak 3",
          body:
            "Running totals: `2`, `2 + 1 = 3`, `3 + (−4) = −1`, `−1 + (−3) = −4`. The peak is 3, on the window `[2, 1]`.\n\n`best = max(4, 3) = 4` - no improvement.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (index 1 squared)",
              values: [2, 1, -4, -3],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
              caption: "running totals: 2 · 3 · −1 · −4",
            },
            {
              kind: "vars",
              items: [
                { name: "peak curr", value: "3" },
                { name: "best", value: "max(4, 3) = 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: square −4 into 16",
          body:
            "Now the interesting one: `(−4) * (−4) = 16`. Kadane runs on `[2, −1, 16, −3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (index 2 squared)",
              values: [2, -1, 16, -3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "nums[2] = original × original", left: "(−4)", op: "×", right: "(−4)", result: "16" },
          ],
        },
        {
          title: "Kadane jumps to 17",
          body:
            "Running totals: `2`, `2 + (−1) = 1`, `1 + 16 = 17`, `17 + (−3) = 14`. The peak is 17 on the window `[2, −1, 16]`.\n\n`best = max(4, 17) = 17` - a new record.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (index 2 squared)",
              values: [2, -1, 16, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              caption: "running totals: 2 · 1 · 17 · 14",
            },
            { kind: "calc", left: "1", op: "+", right: "16", result: "17", verdict: "match", verdictText: "peak 17 beats best 4" },
            { kind: "vars", items: [{ name: "best", value: "17", state: "found" }] },
          ],
        },
        {
          title: "i = 3: square −3 into 9",
          body:
            "The last option: `(−3) * (−3) = 9`, and Kadane runs on `[2, −1, −4, 9]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (index 3 squared)",
              values: [2, -1, -4, 9],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "nums[3] = original × original", left: "(−3)", op: "×", right: "(−3)", result: "9" },
          ],
        },
        {
          title: "Kadane on this version: peak 9",
          body:
            "Running totals: `2`, `1`, `−3`, `9`. The best here is the single cell `[9]`.\n\n`best = max(17, 9) = 17` - the answer is already locked in.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (index 3 squared)",
              values: [2, -1, -4, 9],
              states: { 3: "found" },
              window: { from: 3, to: 3 },
              caption: "running totals: 2 · 1 · −3 · 9",
            },
            {
              kind: "vars",
              items: [
                { name: "peak curr", value: "9" },
                { name: "best", value: "max(17, 9) = 17", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 17",
          body:
            "All four possible squared indexes have been tried, and the best was squaring −4: `[2, −1, 16]` sums to 17.\n\nFour Kadane passes over 4 elements - O(n²) work. The next approaches find the same answer in a single pass.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              caption: "−4 was the element worth squaring",
            },
            { kind: "answer", label: "return", value: "17", sub: "2 + (−1) + 16" },
          ],
        },
      ],
    },
    {
      id: "left-right-kadane",
      name: "Left + right Kadane",
      tagline: "Precompute the best suffix before and best prefix after each index, then square in the middle.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "end[i]   = best subarray sum ending exactly at i     # forward Kadane",
        "start[i] = best subarray sum starting exactly at i   # backward Kadane",
        "best = -infinity",
        "for i in range(n):",
        "    left  = max(0, end[i-1]) if i > 0 else 0",
        "    right = max(0, start[i+1]) if i+1 < n else 0",
        "    candidate = left + nums[i] * nums[i] + right",
        "    best = max(best, candidate)",
        "return best",
      ],
      code: `def max_sum_after_operation(nums):
    n = len(nums)
    end = [0] * n      # end[i]: best subarray sum ending exactly at i
    start = [0] * n    # start[i]: best subarray sum starting exactly at i
    for i in range(n):
        prev = end[i - 1] if i > 0 else 0
        end[i] = max(nums[i], nums[i] + prev)
    for i in range(n - 1, -1, -1):
        nxt = start[i + 1] if i + 1 < n else 0
        start[i] = max(nums[i], nums[i] + nxt)
    best = float("-inf")
    for i in range(n):
        left = max(0, end[i - 1]) if i > 0 else 0
        right = max(0, start[i + 1]) if i + 1 < n else 0
        candidate = left + nums[i] * nums[i] + right
        best = max(best, candidate)
    return best`,
      steps: [
        {
          title: "Split the subarray at the squared index",
          body:
            "In the final array exactly one index `i` is squared, and the best subarray must contain it. So its sum is: best suffix of `nums[0..i−1]` + `nums[i]²` + best prefix of `nums[i+1..]`.\n\nEither side may be empty - that is why a negative suffix or prefix is replaced by 0. `end[i]` is the best sum ending exactly at `i`; `start[i]` the best starting exactly at `i`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "?" },
                { name: "start", value: "?" },
                { name: "best", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "Forward Kadane fills end",
          body:
            "`end[i] = max(nums[i], nums[i] + end[i−1])` - either start here or extend the best suffix.\n\n`end[0] = 2`; `end[1] = max(−1, 2 + (−1)) = 1`; `end[2] = max(−4, 1 + (−4)) = −3`; `end[3] = max(−3, −3 + (−3)) = −3`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "end",
              values: [2, 1, -3, -3],
              states: { 2: "active" },
              caption: "best sum ending exactly at each index",
            },
            { kind: "calc", label: "end[2] extend", left: "1", op: "+", right: "(−4)", result: "−3" },
            { kind: "vars", items: [{ name: "max(−4, −3)", value: "= −3" }] },
          ],
        },
        {
          title: "Backward Kadane fills start",
          body:
            "Now walk from the right: `start[i] = max(nums[i], nums[i] + start[i+1])`.\n\n`start[3] = −3`; `start[2] = max(−4, −4 + (−3)) = −4`; `start[1] = max(−1, −1 + (−4)) = −1`; `start[0] = max(2, 2 + (−1)) = 2`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "start",
              values: [2, -1, -4, -3],
              states: { 1: "active" },
              caption: "best sum starting exactly at each index",
            },
            { kind: "calc", label: "start[1] extend", left: "(−1)", op: "+", right: "(−4)", result: "−5" },
            { kind: "vars", items: [{ name: "max(−1, −5)", value: "= −1" }] },
          ],
        },
        {
          title: "i = 0: 0 + 4 + 0 = 4",
          body:
            "Square index 0: `2² = 4`. There is no left side, and `start[1] = −1` is negative, so the right side is dropped: `max(0, −1) = 0`.\n\nCandidate `0 + 4 + 0 = 4` becomes the first `best`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "candidate", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "max(0, −1) = 0" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 + 1 + 0 = 3",
          body:
            "Square index 1: `(−1)² = 1`. The best suffix before it is `end[0] = 2`; the best prefix after it is `start[2] = −4`, dropped to 0.\n\nCandidate `2 + 1 + 0 = 3` - below `best = 4`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "candidate", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "3 < best 4" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "max(0, 2) = 2" },
                { name: "right", value: "max(0, −4) = 0" },
                { name: "best", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 + 16 + 0 = 17",
          body:
            "Square index 2: `(−4)² = 16`. Left is `end[1] = 1`, right is `start[3] = −3` dropped to 0.\n\nCandidate `1 + 16 + 0 = 17` beats 4 - and the window `[0..2]` is exactly `[2, −1, 16]`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "16", result: "17", verdict: "match", verdictText: "new best 17" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "max(0, 1) = 1" },
                { name: "right", value: "max(0, −3) = 0" },
                { name: "best", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 0 + 9 + 0 = 9",
          body:
            "Square index 3: `(−3)² = 9`. Left is `end[2] = −3`, dropped to 0; there is no right side.\n\nCandidate `0 + 9 + 0 = 9` - still below 17.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "candidate", left: "0", op: "+", right: "9", result: "9", verdict: "too-small", verdictText: "9 < best 17" },
            { kind: "vars", items: [{ name: "best", value: "17", state: "muted" }] },
          ],
        },
        {
          title: "Return 17",
          body:
            "Every index was tried as the squared one, and each candidate was assembled from the two Kadane arrays in O(1).\n\nThree linear passes: O(n) time, O(n) space. The next approach keeps the same idea but drops the arrays.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "17", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-state-kadane",
      name: "Two-state Kadane",
      tagline: "One pass tracking the best sum ending here with and without the square used.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "without = 0    # best sum ending here, square not used",
        "with_sq = 0    # best sum ending here, square used",
        "best = 0",
        "for x in nums:",
        "    new_without = max(x, without + x)",
        "    new_with_sq = max(x*x, x*x + without, with_sq + x)",
        "    best = max(best, new_with_sq)",
        "    without, with_sq = new_without, new_with_sq",
        "return best",
      ],
      code: `def max_sum_after_operation(nums):
    without = 0    # best sum ending here, square not used
    with_sq = 0    # best sum ending here, square used
    best = 0
    for x in nums:
        new_without = max(x, without + x)
        new_with_sq = max(x * x, x * x + without, with_sq + x)
        best = max(best, new_with_sq)
        without, with_sq = new_without, new_with_sq
    return best`,
      steps: [
        {
          title: "Two states per index",
          body:
            "`without` is the best sum ending here when the square has **not** been used yet - ordinary Kadane. `with_sq` is the best sum ending here when it **has** been used exactly once.\n\nEvery element updates both, and `best` records the largest `with_sq` ever seen. Taking the answer from `with_sq` guarantees the operation was used exactly once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "without", value: "0" },
                { name: "with_sq", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 2: plain Kadane first",
          body:
            "`new_without = max(x, without + x)`: either start a fresh subarray at `x`, or extend the previous one.\n\n`max(2, 0 + 2) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "without", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 2: square it now?",
          body:
            "`new_with_sq` has three candidates: square `x` and start fresh (`4`), square `x` after the plain prefix (`4 + 0 = 4`), or extend a run that already used the square (`0 + 2 = 2`).\n\n`max(4, 4, 2) = 4`, and `best` becomes 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "x²", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "x²", value: "4" },
                { name: "x² + without", value: "4 + 0 = 4" },
                { name: "with_sq + x", value: "0 + 2 = 2" },
                { name: "with_sq", value: "max = 4", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −1: 2 + (−1) = 1",
          body:
            "`new_without = max(−1, 2 + (−1)) = max(−1, 1) = 1`.\n\nThe plain Kadane prefers extending `[2, −1]` over the single `−1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "2", op: "+", right: "(−1)", result: "1" },
            { kind: "vars", items: [{ name: "without", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = −1: square, or extend?",
          body:
            "Candidates: `x² = 1`; `x² + without = 1 + 2 = 3`; `with_sq + x = 4 + (−1) = 3`.\n\n`max(1, 3, 3) = 3`, so `with_sq = 3`. `best = max(4, 3)` stays 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "with_sq + x", left: "4", op: "+", right: "(−1)", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "x²", value: "1" },
                { name: "x² + without", value: "1 + 2 = 3" },
                { name: "with_sq", value: "max = 3", state: "found" },
                { name: "best", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = −4: 1 + (−4) = −3",
          body:
            "`new_without = max(−4, 1 + (−4)) = max(−4, −3) = −3`.\n\nA negative `without` is fine here - it still feeds the next transitions.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "(−4)", result: "−3" },
            { kind: "vars", items: [{ name: "without", value: "−3", state: "active" }] },
          ],
        },
        {
          title: "x = −4: 16 + 1 = 17",
          body:
            "Candidates: `x² = 16`; `x² + without = 16 + 1 = 17`; `with_sq + x = 3 + (−4) = −1`.\n\n`max(16, 17, −1) = 17` - a new best. The winning subarray is `[2, −1, 16]`: the plain prefix `[2, −1]` plus the squared −4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "x", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "x² + without", left: "16", op: "+", right: "1", result: "17", verdict: "match", verdictText: "new best 17" },
            {
              kind: "vars",
              items: [
                { name: "x²", value: "16" },
                { name: "with_sq + x", value: "3 + (−4) = −1" },
                { name: "with_sq", value: "max = 17", state: "found" },
                { name: "best", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −3: −3 vs −3 + (−3)",
          body:
            "`new_without = max(−3, −3 + (−3)) = max(−3, −6) = −3` - restarting at −3 beats extending the negative run.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "(−3)", op: "+", right: "(−3)", result: "−6" },
            { kind: "vars", items: [{ name: "without", value: "max(−3, −6) = −3", state: "active" }] },
          ],
        },
        {
          title: "x = −3: best stays 17",
          body:
            "Candidates: `x² = 9`; `x² + without = 9 + (−3) = 6`; `with_sq + x = 17 + (−3) = 14`.\n\n`max(9, 6, 14) = 14`, and `best = max(17, 14)` stays 17. The array is exhausted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "with_sq + x", left: "17", op: "+", right: "(−3)", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "x²", value: "9" },
                { name: "x² + without", value: "9 + (−3) = 6" },
                { name: "with_sq", value: "max = 14", state: "active" },
                { name: "best", value: "17", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 17",
          body:
            "One pass, two running states, constant extra space: O(n) time and O(1) space - the optimal solution.\n\nThe answer 17 comes from squaring −4 and keeping the window `[2, −1, 16]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, -4, -3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "17", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
