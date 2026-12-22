import type { Lesson } from "../../lib/types";

export const smallestRangeII: Lesson = {
  question: 910,
  statement:
    "You are given an integer array `nums` and an integer `k`. For every index `i`, replace `nums[i]` with either `nums[i] + k` or `nums[i] - k`. Return the smallest possible difference between the maximum and minimum values of the resulting array.",
  example: {
    input: "nums = [1, 3, 6], k = 3",
    output: "3",
    explanation: "Choosing [+, +, −] gives [1+3, 3+3, 6−3] = [4, 6, 3], whose spread is 6 − 3 = 3.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "all-signs",
      name: "Try every sign choice",
      tagline: "Each element flips +k or −k independently - enumerate all 2ⁿ assignments and keep the tightest spread.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for mask in 0 .. 2^n - 1:",
        "    values = []",
        "    for i in 0 .. n-1:",
        "        if bit i of mask is 1: values.append(nums[i] + k)",
        "        else:                 values.append(nums[i] - k)",
        "    spread = max(values) - min(values)",
        "    best = min(best, spread)",
        "return best",
      ],
      code: `def smallest_range_ii(nums, k):
    n = len(nums)
    best = float("inf")
    for mask in range(1 << n):
        values = []
        for i in range(n):
            if mask >> i & 1:
                values.append(nums[i] + k)
            else:
                values.append(nums[i] - k)
        best = min(best, max(values) - min(values))
    return best`,
      steps: [
        {
          title: "Eight masks for three elements",
          body:
            "Each element independently takes `+k` or `−k`, so there are 2ⁿ assignments - 8 masks for n = 3. Bit i of a mask decides element i: set bit → `+k`, clear bit → `−k`.\n\nStart with mask 0: no bits set, so every element takes `−k`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0 (000)" },
                { name: "k", value: "3" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Mask 0 builds [−2, 0, 3]",
          body:
            "The inner loop appends one value per element: `1 − 3 = −2`, `3 − 3 = 0`, `6 − 3 = 3`.\n\nThe result is a plain array - now measure how far apart its ends are.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (mask 0)",
              values: [-2, 0, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Spread: 3 − (−2) = 5",
          body:
            "The spread is `max − min`. The largest value is 3 and the smallest is −2, so the spread is `3 − (−2) = 5`.\n\nCompute the number first - the next step decides what to do with it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values (mask 0)",
              values: [-2, 0, 3],
              states: { 0: "active", 1: "muted", 2: "active" },
              pointers: [
                { name: "min", index: 0 },
                { name: "max", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "(−2)", result: "5" },
          ],
        },
        {
          title: "best = min(∞, 5) = 5",
          body:
            "The first spread becomes the best so far: `best = 5`. Every later mask only has to beat this number.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "5", state: "found" },
                { name: "spread", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Mask 3 flips the first two",
          body:
            "Keep scanning masks. Mask 3 is binary `011`: bits 0 and 1 set, bit 2 clear - so `1 → +3`, `3 → +3`, `6 → −3`.\n\nMixed signs are exactly where a tighter spread can appear.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6],
              states: { 0: "active", 1: "active", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "3 (011)" },
                { name: "signs", value: "+, +, −" },
              ],
            },
          ],
        },
        {
          title: "Mask 3 builds [4, 6, 3]",
          body:
            "`1 + 3 = 4`, `3 + 3 = 6`, `6 − 3 = 3`.\n\nOne high value (6) and one low value (3) - the ends are much closer than in mask 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (mask 3)",
              values: [4, 6, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "New spread: 6 − 3 = 3",
          body:
            "Largest 6, smallest 3: `6 − 3 = 3`.\n\nThat is smaller than the current best of 5, so mask 3 is a real improvement.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values (mask 3)",
              values: [4, 6, 3],
              states: { 0: "muted", 1: "active", 2: "active" },
              pointers: [
                { name: "max", index: 1 },
                { name: "min", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 5",
            },
          ],
        },
        {
          title: "best = min(5, 3) = 3",
          body:
            "Update: `best = 3`. From now on only a spread below 3 could win.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "previous best", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All 8 masks done → 3",
          body:
            "The remaining masks produce spreads 4, 8, 11, 9, 11 and 5 - none beats 3. The winner is mask 3 with values `[4, 6, 3]`.\n\nBrute force is correct but exponential: 2ⁿ masks for n elements.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "mask 3 → [4, 6, 3]" },
          ],
        },
      ],
    },
    {
      id: "sort-split",
      name: "Sort + split",
      tagline: "Sort once: the only assignments worth checking are 'a prefix gets +k, the rest −k'.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "best = nums[-1] - nums[0]",
        "for i in 0 .. n-2:",
        "    high = max(nums[-1] - k, nums[i] + k)",
        "    low  = min(nums[0] + k, nums[i+1] - k)",
        "    best = min(best, high - low)",
        "return best",
      ],
      code: `def smallest_range_ii(nums, k):
    nums.sort()
    best = nums[-1] - nums[0]
    for i in range(len(nums) - 1):
        high = max(nums[-1] - k, nums[i] + k)
        low = min(nums[0] + k, nums[i + 1] - k)
        best = min(best, high - low)
    return best`,
      steps: [
        {
          title: "Sort first",
          body:
            "Sorting keeps the same elements but lines them up, which unlocks the key observation: any assignment of signs can be rearranged so that all `+k` elements form a prefix and all `−k` elements form the suffix, without increasing the spread.\n\nSo instead of 2ⁿ masks we only need to try the n split points.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why a split is enough",
            text: "Swapping a +k element that sits left of a −k element never widens the range: the maximum can only drop and the minimum can only rise.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Baseline: one sign for all",
          body:
            "With no split (everything `+k` or everything `−k`) the spread is just `max − min` of the original array: `6 − 1 = 5`.\n\nShifting every value by the same amount never changes the spread, so both extremes give the same 5.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Split after 0: the high side",
          body:
            "A split after index `i` means `nums[0..i]` get `+k` and `nums[i+1..]` get `−k`. The maximum can only come from one of two places: the largest `−k` value (`nums[-1] − k`) or the largest `+k` value (`nums[i] + k`).\n\nFor `i = 0`: `6 − 3 = 3` and `1 + 3 = 4`, so `high = max(3, 4) = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              window: { from: 0, to: 0 },
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[-1] − k", value: "6 − 3 = 3" },
                { name: "nums[i] + k", value: "1 + 3 = 4" },
                { name: "high", value: "max = 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Split after 0: the low side",
          body:
            "Symmetrically, the minimum is either the smallest `+k` value (`nums[0] + k`) or the smallest `−k` value (`nums[i+1] − k`).\n\n`1 + 3 = 4` and `3 − 3 = 0`, so `low = min(4, 0) = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              window: { from: 0, to: 0 },
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[0] + k", value: "1 + 3 = 4" },
                { name: "nums[i+1] − k", value: "3 − 3 = 0" },
                { name: "low", value: "min = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Range 4 − 0 = 4 → best 4",
          body:
            "The transformed array for this split is `[4, 0, 3]`, so its spread is `high − low = 4 − 0 = 4`.\n\n`min(5, 4) = 4`, so `best` improves to 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "after split i = 0",
              values: [4, 0, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "0",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 5 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Split after 1: high = 6",
          body:
            "Now `i = 1`: prefix `[1, 3]` gets `+k`, suffix `[6]` gets `−k`.\n\nHigh candidates: `6 − 3 = 3` and `3 + 3 = 6` → `high = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              window: { from: 0, to: 1 },
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[-1] − k", value: "6 − 3 = 3" },
                { name: "nums[i] + k", value: "3 + 3 = 6" },
                { name: "high", value: "max = 6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Split after 1: low = 3",
          body:
            "Low candidates: `1 + 3 = 4` and `6 − 3 = 3` → `low = min(4, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              window: { from: 0, to: 1 },
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[0] + k", value: "4" },
                { name: "nums[i+1] − k", value: "6 − 3 = 3" },
                { name: "low", value: "min = 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Range 6 − 3 = 3 → best 3",
          body:
            "The transformed array is `[4, 6, 3]`, spread `6 − 3 = 3`.\n\n`min(4, 3) = 3` - this matches the example's answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "after split i = 1",
              values: [4, 6, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < 4 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Both split points have been checked and nothing beat 3.\n\nSorting dominates: `O(n log n)` time, `O(1)` extra space beyond the sort.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) · sort + split" },
          ],
        },
      ],
    },
  ],
};
