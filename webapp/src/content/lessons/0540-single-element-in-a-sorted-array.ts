import type { Lesson } from "../../lib/types";

export const singleElementInSortedArray: Lesson = {
  question: 540,
  statement:
    "You are given a sorted array `nums` in which every element appears exactly twice, except for one element which appears exactly once. Return the element that appears only once. Your solution must run in `O(log n)` time and use `O(1)` extra space.",
  example: {
    input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
    output: "2",
    explanation: "Every value is paired except 2, which appears once at index 2.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-pairs",
      name: "Linear pair scan",
      tagline: "Sorted twins sit side by side - walk in steps of two and stop at the first broken pair.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i + 1 < len(nums):",
        "    if nums[i] != nums[i + 1]:",
        "        return nums[i]",
        "    i += 2",
        "return nums[i]",
      ],
      code: `def single_non_duplicate(nums):
    i = 0
    while i + 1 < len(nums):
        if nums[i] != nums[i + 1]:
            return nums[i]
        i += 2
    return nums[i]`,
      steps: [
        {
          title: "Pair up from the left: i = 0",
          body:
            "Because `nums` is sorted, equal values are adjacent. So the array looks like (a, a), (b, b), ... with exactly one unpaired value somewhere.\n\nRead it two at a time: if `nums[i] == nums[i + 1]` the pair is complete, otherwise `nums[i]` is the single element.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "Compare 1 and 1",
          body: "`nums[0] != nums[1]` is `1 != 1` = **False** - this pair is intact.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "!=", right: "1", result: "False" },
          ],
        },
        {
          title: "Skip the pair: i = 2",
          body:
            "The pair matched, so both cells are used up and `i` jumps by 2 to index 2.\n\nThe next window is (2, 3).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
            },
          ],
        },
        {
          title: "Compare 2 and 3",
          body:
            "`nums[2] != nums[3]` is `2 != 3` = **True**. The pair is broken - and since everything before was paired, 2 has no twin.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+1", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "2", op: "!=", right: "3", result: "True", verdict: "match", verdictText: "broken pair" },
          ],
        },
        {
          title: "Return nums[2] = 2",
          body:
            "The `if` is true, so line 5 returns `nums[i] = 2`.\n\nHad the single element been the very last one, the while condition `i + 1 < len(nums)` would fail and the final `return nums[i]` would hand it back.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "the only unpaired value" },
          ],
        },
      ],
    },
    {
      id: "xor-all",
      name: "XOR everything",
      tagline: "a ^ a = 0, so every pair cancels and only the loner survives.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for num in nums:",
        "    result ^= num",
        "return result",
      ],
      code: `def single_non_duplicate(nums):
    result = 0
    for num in nums:
        result ^= num
    return result`,
      steps: [
        {
          title: "Start with result = 0",
          body:
            "Bitwise XOR has two magic properties: `a ^ a = 0` and `a ^ 0 = a`. Every value appears twice except one, so XOR-ing everything makes all pairs vanish.\n\nIt works on any order - sortedness is not even needed here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "0 ^ 1 = 1",
          body: "The first element enters the running value: `0 ^ 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1" }] },
          ],
        },
        {
          title: "1 ^ 1 = 0 - the pair cancels",
          body:
            "The second 1 undoes the first: `1 ^ 1 = 0`. A complete pair always leaves `result` unchanged.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "0 ^ 2 = 2 - the loner enters",
          body:
            "The unpaired 2 has nothing to cancel with: `0 ^ 2 = 2`. From now on `result` carries 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", left: "0", op: "^", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Every later pair cancels back to 2",
          body:
            "For the pair 3, 3: `2 ^ 3 = 1`, then `1 ^ 3 = 2` - away and back. The pairs 4, 4 and 8, 8 do exactly the same.\n\nAfter the whole array, only 2 is left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
            },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "After the loop, `result` holds the only value that never got cancelled: **2**.\n\nOne pass, no extra memory - but still O(n), because every element is visited.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "cancelled pairs",
              items: [
                { name: "1 ^ 1", value: "0", state: "muted" },
                { name: "3 ^ 3", value: "0", state: "muted" },
                { name: "4 ^ 4", value: "0", state: "muted" },
                { name: "8 ^ 8", value: "0", state: "muted" },
                { name: "2", value: "left over", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-pairs",
      name: "Binary search on pairs",
      tagline: "Before the single every even index starts a pair; after it the pattern flips - binary search the flip.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums) - 1",
        "while lo < hi:",
        "    mid = lo + (hi - lo) // 2",
        "    if mid % 2 == 1:",
        "        mid -= 1              # make mid even → pair (mid, mid + 1)",
        "    if nums[mid] == nums[mid + 1]:",
        "        lo = mid + 2          # pair intact → single is to the right",
        "    else:",
        "        hi = mid              # pair broken → single is at mid or left",
        "return nums[lo]",
      ],
      code: `def single_non_duplicate(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]`,
      steps: [
        {
          title: "Search window: lo = 0, hi = 8",
          body:
            "The key invariant: **before** the single element, pairs start at even indices (0,1), (2,3), ... **after** it, every pair shifts by one and starts at an odd index.\n\nSo an even `mid` tells us which side we are on - we just have to look at the pair `(mid, mid + 1)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "8" }] },
          ],
        },
        {
          title: "mid = (0 + 8) // 2 = 4",
          body:
            "`mid = lo + (hi - lo) // 2 = 0 + 4 = 4`.\n\n4 is even, so no adjustment is needed - the pair to inspect is `(4, 5)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 4: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 4 },
                { name: "hi", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 8)", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "mid % 2", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Compare the pair (4, 5): 3 vs 4",
          body:
            "Look at the two cells starting at `mid`: `nums[4] = 3` and `nums[5] = 4`.\n\nThey differ - the pair is **broken**.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "mid", index: 4 },
                { name: "mid+1", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "Broken pair → hi = mid = 4",
          body:
            "If (4, 5) does not match, the single element must be at index 4 or to its left - everything from 5 rightwards is already correctly paired after the shift.\n\nDiscard indices 5..8 by moving `hi` down to 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 4: "active", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "4" }] },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "New window `[0..4]`: `mid = 0 + 2 = 2`, again even - inspect the pair `(2, 3)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 5: "out", 6: "out", 7: "out", 8: "out", 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 4)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Compare the pair (2, 3): 2 vs 3",
          body: "`nums[2] = 2` and `nums[3] = 3` - different again, so this pair is broken too.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 2: "active", 3: "compare", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "mid", index: 2 },
                { name: "mid+1", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Broken again → hi = 2",
          body: "Same reasoning: the single is at index 2 or left of it. Indices 3..4 are discarded.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 2: "active", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "mid = 1 - odd index",
          body:
            "`mid = (0 + 2) // 2 = 1`. Since 1 is odd, the pair starting here is `(1, 2)`, which straddles the shift - not comparable. Subtract 1 first: `1 % 2 == 1`, so `mid` becomes 0 and the pair is `(0, 1)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 2: "active", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", label: "mid", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "parity", left: "1", op: "%", right: "2", result: "1", verdictText: "odd → mid -= 1" },
          ],
        },
        {
          title: "Shift mid to 0",
          body: "`mid -= 1` moves the probe onto the even index 0, so the pair is `(0, 1)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "active", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 0 }],
              connectors: [{ from: 1, to: 0, label: "mid − 1", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "mid", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Compare (0, 1): 1 == 1 → lo = 2",
          body:
            "`nums[0] == nums[1]` is True. The pair is intact, so the single element cannot be at 0 or 1 - it must be to the right: `lo = mid + 2 = 2`.\n\nNow `lo == hi == 2`, the window has collapsed onto the answer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "found", 1: "found", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "lo = mid + 2 = 2" },
          ],
        },
        {
          title: "Return nums[2] = 2",
          body:
            "`lo < hi` is false, so the loop ends and line 11 returns `nums[lo] = 2`.\n\nEach round halved the window: 9 → 5 → 3 → 2 cells, about log₂(n) rounds in total.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 3, 3, 4, 4, 8, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "lo = hi", index: 2 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
