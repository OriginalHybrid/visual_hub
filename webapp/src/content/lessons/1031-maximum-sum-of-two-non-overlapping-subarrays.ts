import type { Lesson } from "../../lib/types";

export const maxSumTwoNonOverlappingSubarrays: Lesson = {
  question: 1031,
  statement:
    "Given an integer array `nums` and two integers `firstLen` and `secondLen`, return the maximum sum of two non-overlapping subarrays of lengths `firstLen` and `secondLen`. Either subarray may come first, but they may not share an index.",
  example: {
    input: "nums = [0,6,5,2,2,5,1,9,4], firstLen = 1, secondLen = 2",
    output: "20",
    explanation: "One optimal choice is [9] (length 1) and [6,5] (length 2): 9 + 11 = 20.",
  },
  tags: ["Array", "Prefix Sum", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force pairs",
      tagline: "Try every start for both windows, skip the overlapping ones, keep the biggest total.",
      time: "O(n² · (firstLen + secondLen))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n - firstLen + 1):",
        "    for j in range(n - secondLen + 1):",
        "        if i + firstLen <= j or j + secondLen <= i:",
        "            s1 = sum(nums[i:i + firstLen])",
        "            s2 = sum(nums[j:j + secondLen])",
        "            best = max(best, s1 + s2)",
        "return best",
      ],
      code: `def max_sum_two_no_overlap(nums, firstLen, secondLen):
    n = len(nums)
    best = 0
    for i in range(n - firstLen + 1):
        for j in range(n - secondLen + 1):
            if i + firstLen <= j or j + secondLen <= i:
                s1 = sum(nums[i:i + firstLen])
                s2 = sum(nums[j:j + secondLen])
                best = max(best, s1 + s2)
    return best`,
      steps: [
        {
          title: "Two windows, every start pair",
          body:
            "Subarray means a contiguous slice, so a length-`firstLen` window is fully described by its start `i`, and a length-`secondLen` window by its start `j`.\n\nThe literal solution tries all `i` and all `j`. `best` remembers the largest total seen so far.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "firstLen", value: "1" },
                { name: "secondLen", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: windows overlap → skip",
          body:
            "Before adding anything we test the two windows for overlap. The first window occupies `[i, i+firstLen)`, the second `[j, j+secondLen)`. They are disjoint when one ends before the other begins.\n\n`i + firstLen = 1 <= j = 0`? False. `j + secondLen = 2 <= i = 0`? False. Both windows cover index 0, so this pair is thrown away.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "overlap test",
              entries: [
                { key: "i + firstLen <= j", value: "1 <= 0 → false" },
                { key: "j + secondLen <= i", value: "2 <= 0 → false" },
                { key: "verdict", value: "windows overlap → skip", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: disjoint",
          body:
            "Move `j` one step right: `i + firstLen = 1 <= j = 1` is now true - the first window ends exactly where the second begins, which is allowed.\n\nSo this pair is summed: window `[0]` for `i` and window `[1..2]` for `j`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i + firstLen <= j", value: "1 <= 1 → true" },
                { name: "verdict", value: "no overlap", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sum them: 0 + 11 = 11",
          body:
            "The two slices are added separately, then together: `s1 = nums[0] = 0` and `s2 = nums[1] + nums[2] = 6 + 5 = 11`.\n\n`best` becomes `max(0, 0 + 11) = 11`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "s2", left: "6", op: "+", right: "5", result: "11" },
            { kind: "calc", label: "s1 + s2", left: "0", op: "+", right: "11", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 2: 6 + 7 = 13",
          body:
            "The scan continues. With `i = 1` the first window is `[6]`, and with `j = 2` the second is `[5,2] = 7`.\n\n`6 + 7 = 13` beats 11, so `best` becomes 13.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "s2", left: "5", op: "+", right: "2", result: "7" },
            { kind: "calc", label: "s1 + s2", left: "6", op: "+", right: "7", result: "13" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Deeper in the scan: 6 + 13 = 19",
          body:
            "Later, still with `i = 1` (the value 6), `j` reaches 7: the second window is `[9,4] = 13`.\n\n`6 + 13 = 19` - no pair before `i = 7` can beat it, because 6 is the largest length-1 value left of index 7 and 13 is the largest length-2 window.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "notice",
            title: "We are skipping pairs",
            text: "The loop really tries every pair. In between these snapshots it also found [6] + [1,9] = 16, which this 19 beats.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 1: "active", 7: "compare", 8: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "s2", left: "9", op: "+", right: "4", result: "13" },
            { kind: "calc", label: "s1 + s2", left: "6", op: "+", right: "13", result: "19" },
            { kind: "vars", items: [{ name: "best", value: "19", state: "found" }] },
          ],
        },
        {
          title: "The winning pair: 9 + 11 = 20",
          body:
            "Finally `i = 7`, the window holding the largest single value, 9. The best length-2 window that does not touch index 7 is `[6,5] = 11` at `j = 1`.\n\n`9 + 11 = 20` beats 19 - this is the maximum.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 7: "found", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 7 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "s2", left: "6", op: "+", right: "5", result: "11" },
            { kind: "calc", label: "s1 + s2", left: "9", op: "+", right: "11", result: "20" },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Every start pair was tried and none beat 20. Correct - but with n = 9 there were only ~70 pairs; for n = 1000 it explodes into millions of slice sums.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 1: "found", 2: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "20", sub: "[9] + [6,5] = 9 + 11" },
          ],
        },
      ],
    },
    {
      id: "prefix-best-arrays",
      name: "Prefix sums + best arrays",
      tagline: "Any window sum becomes one subtraction, then precompute the best window on each side of every split.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "p = [0]; for x in nums: p.append(p[-1] + x)",
        "for a, b in ((firstLen, secondLen), (secondLen, firstLen)):",
        "    left[i] = best a-window sum ending at or before i",
        "    right[i] = best b-window sum starting at or after i",
        "    for split in range(a - 1, n - b):",
        "        best = max(best, left[split] + right[split + 1])",
        "return best",
      ],
      code: `def max_sum_two_no_overlap(nums, firstLen, secondLen):
    n = len(nums)
    p = [0]
    for x in nums:
        p.append(p[-1] + x)
    best = 0
    for a, b in ((firstLen, secondLen), (secondLen, firstLen)):
        left, right = [0] * n, [0] * n
        for i in range(a - 1, n):
            left[i] = max(left[i - 1] if i else 0, p[i + 1] - p[i + 1 - a])
        for i in range(n - b, -1, -1):
            right[i] = max(right[i + 1] if i + 1 < n else 0, p[i + b] - p[i])
        for split in range(a - 1, n - b):
            best = max(best, left[split] + right[split + 1])
    return best`,
      steps: [
        {
          title: "Prefix sums: window = one subtraction",
          body:
            "`p[k]` is the sum of the first `k` numbers, so `p` has one extra entry: `p[0] = 0`. Then any slice `[i, i+len)` costs `p[i + len] - p[i]` - no re-adding.\n\nCheck: `p[3] = 0 + 6 + 5 = 11`, and the slice `[1..2]` is `p[3] - p[1] = 11 - 0 = 11`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
            },
            {
              kind: "array",
              label: "p",
              values: [0, 0, 6, 11, 13, 15, 20, 21, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "active", 3: "active" },
              caption: "p[k] = sum of nums[0..k-1]",
            },
            {
              kind: "calc",
              label: "sum of nums[1..2]",
              left: "p[3] = 11",
              op: "−",
              right: "p[1] = 0",
              result: "11",
            },
          ],
        },
        {
          title: "Orientation 1: best firstLen window on the left",
          body:
            "Fix the order `firstLen` then `secondLen`. For every index `i`, `left[i]` is the best length-1 window that ends at or before `i`: either the previous best `left[i-1]` or the window ending exactly at `i`, `p[i+1] - p[i]`.\n\nAt `i = 1`: `max(0, p[2] - p[1]) = max(0, 6) = 6`, and it stays 6 until the 9 at index 7 lifts it.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "left (firstLen = 1)",
              values: [0, 6, 6, 6, 6, 6, 6, 9, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "active", 7: "found" },
              caption: "best length-1 sum ending at or before i",
            },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "2" }] },
          ],
        },
        {
          title: "Orientation 1: best secondLen window on the right",
          body:
            "Mirror image: `right[i]` is the best length-2 window starting at or after `i`, built from the right: `max(right[i+1], p[i+2] - p[i])`.\n\nAt `i = 7`: `p[9] - p[7] = 34 - 21 = 13` - the `[9,4]` window.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "right (secondLen = 2)",
              values: [13, 13, 13, 13, 13, 13, 13, 13, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 7: "active" },
              caption: "best length-2 sum starting at or after i",
            },
            { kind: "calc", left: "p[9] = 34", op: "−", right: "p[7] = 21", result: "13" },
          ],
        },
        {
          title: "Best split: 6 + 13 = 19",
          body:
            "A split `s` says: first window entirely in `[0..s]`, second entirely in `[s+1..8]`. Try every `s` and add the two precomputed bests.\n\nThe maximum for this orientation is 19 - at `s = 1` (and again at `s = 6`), where the pair is `[6] + [9,4]`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "split = 1",
              left: "6",
              op: "+",
              right: "13",
              result: "19",
            },
            { kind: "vars", items: [{ name: "best (L then M)", value: "19", state: "found" }] },
          ],
        },
        {
          title: "Swap the order: 11 + 9 = 20",
          body:
            "The other orientation puts `secondLen` first: now `left` is the best length-2 window and `right` the best length-1 window.\n\nAt split 2: `left[2] = 11` (`[6,5]`) and `right[3] = 9` (the 9 at index 7) - `11 + 9 = 20`, the true answer.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left (secondLen = 2)",
              values: [0, 6, 11, 11, 11, 11, 11, 11, 13],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "right (firstLen = 1)",
              values: [9, 9, 9, 9, 9, 9, 9, 9, 4],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "active" },
            },
            { kind: "calc", label: "split = 2", left: "11", op: "+", right: "9", result: "20" },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Both orientations are covered, so the maximum over all splits is exact. Every array is built in one pass - O(n) time - but `left` and `right` cost O(n) extra space per orientation.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "20",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass, running maxima",
      tagline: "Sweep the right edge once and carry the two best left windows in two variables - no left/right arrays.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "p = [0]; for x in nums: p.append(p[-1] + x)",
        "best = first_best = second_best = 0",
        "for end in range(firstLen + secondLen, n + 1):",
        "    first_best = max(first_best, p[end - secondLen] - p[end - secondLen - firstLen])",
        "    second_best = max(second_best, p[end - firstLen] - p[end - firstLen - secondLen])",
        "    best = max(best,",
        "               first_best + p[end] - p[end - secondLen],",
        "               second_best + p[end] - p[end - firstLen])",
        "return best",
      ],
      code: `def max_sum_two_no_overlap(nums, firstLen, secondLen):
    n = len(nums)
    p = [0]
    for x in nums:
        p.append(p[-1] + x)
    best = first_best = second_best = 0
    for end in range(firstLen + secondLen, n + 1):
        first_best = max(first_best, p[end - secondLen] - p[end - secondLen - firstLen])
        second_best = max(second_best, p[end - firstLen] - p[end - firstLen - secondLen])
        best = max(best,
                   first_best + p[end] - p[end - secondLen],
                   second_best + p[end] - p[end - firstLen])
    return best`,
      steps: [
        {
          title: "Prefix sums, then three zeros",
          body:
            "Same prefix trick as before, but now we keep only three numbers: `best` (the answer so far), `first_best` (best length-`firstLen` window fully left of the current end) and `second_best` (best length-`secondLen` window fully left of it).\n\n`end` is an exclusive right edge - the first one where both windows fit is `firstLen + secondLen = 3`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [0, 0, 6, 11, 13, 15, 20, 21, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "first_best", value: "0" },
                { name: "second_best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "end = 3: grow the left candidates",
          body:
            "At `end = 3` two windows can sit strictly left of it: a length-1 window ending at index 1 (`p[1] - p[0] = 0`) and a length-2 window ending at index 2 (`p[2] - p[0] = 6`).\n\nEach tracker keeps the max of its old value and the newest window, so they only ever improve.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "first_best candidate", left: "p[1] = 0", op: "−", right: "p[0] = 0", result: "0" },
            { kind: "calc", label: "second_best candidate", left: "p[2] = 6", op: "−", right: "p[0] = 0", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "first_best", value: "0" },
                { name: "second_best", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "end = 3: combine with the trailing window",
          body:
            "Now the decision. The trailing window ending at `end` is either length 2 (`p[3] - p[1] = 11`) or length 1 (`p[3] - p[2] = 5`), and it is paired with the opposite tracker:\n\n`first_best + 11 = 0 + 11 = 11` and `second_best + 5 = 6 + 5 = 11`, so `best = max(0, 11, 11) = 11`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "trailing length-2", left: "p[3] = 11", op: "−", right: "p[1] = 0", result: "11" },
            { kind: "calc", label: "trailing length-1", left: "p[3] = 11", op: "−", right: "p[2] = 6", result: "5" },
            { kind: "calc", label: "candidate 1", left: "0", op: "+", right: "11", result: "11" },
            { kind: "calc", label: "candidate 2", left: "6", op: "+", right: "5", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "end = 4: best becomes 13",
          body:
            "One step further: `first_best` can now use the 6 at index 1, and `second_best` the `[6,5]` window (`p[3] - p[1] = 11`).\n\nThe trailing length-2 window `p[4] - p[2] = 7` gives `6 + 7 = 13`, and the trailing length-1 window `p[4] - p[3] = 2` paired with `second_best` gives `11 + 2 = 13` - both beat 11.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "candidate 1", left: "6", op: "+", right: "p[4] − p[2] = 7", result: "13" },
            { kind: "calc", label: "candidate 2", left: "11", op: "+", right: "p[4] − p[3] = 2", result: "13" },
            {
              kind: "vars",
              items: [
                { name: "first_best", value: "max(0, 6) = 6" },
                { name: "second_best", value: "max(6, 11) = 11" },
                { name: "best", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "end = 8: the winning 20",
          body:
            "The trackers have settled: `first_best = 6`, `second_best = 11` (`[6,5]`). At `end = 8` the trailing length-1 window is `p[8] - p[7] = 30 - 21 = 9`.\n\n`second_best + 9 = 11 + 9 = 20` - the two subarrays are `[6,5]` and `[9]`, exactly the optimal pair. The other candidate is `6 + (p[8] - p[6]) = 6 + 10 = 16`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 6, 5, 2, 2, 5, 1, 9, 4],
              states: { 1: "found", 2: "found", 7: "found" },
            },
            { kind: "calc", label: "trailing length-1", left: "p[8] = 30", op: "−", right: "p[7] = 21", result: "9" },
            { kind: "calc", label: "candidate 2", left: "11", op: "+", right: "9", result: "20" },
            { kind: "calc", label: "candidate 1", left: "6", op: "+", right: "10", result: "16" },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "end = 9: last check changes nothing",
          body:
            "The final end. The trailing length-2 window is `p[9] - p[7] = 13` (`[9,4]`), paired with `first_best = 6`: 19. The trailing length-1 window is `p[9] - p[8] = 4`, paired with `second_best = 11`: 15.\n\nNeither beats 20, so `best` stays 20.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "trailing length-2", left: "p[9] = 34", op: "−", right: "p[7] = 21", result: "13" },
            { kind: "calc", label: "candidate 1", left: "6", op: "+", right: "13", result: "19" },
            { kind: "calc", label: "candidate 2", left: "11", op: "+", right: "4", result: "15" },
            { kind: "vars", items: [{ name: "best", value: "20" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "One pass over the ends with two trackers - O(n) time. The prefix array is the only extra memory, and the trackers themselves are two integers.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "20",
              sub: "O(n) time · two trackers",
            },
          ],
        },
      ],
    },
  ],
};
