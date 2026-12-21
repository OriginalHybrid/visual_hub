import type { Lesson } from "../../lib/types";

export const wiggleSort: Lesson = {
  question: 280,
  statement:
    "Given an unsorted array `nums`, reorder it in place so that `nums[0] <= nums[1] >= nums[2] <= nums[3] >= ...` - even indices are valleys, odd indices are peaks. Any valid wiggle arrangement is accepted.",
  example: {
    input: "nums = [3, 5, 2, 1, 6, 4]",
    output: "[3, 5, 1, 6, 2, 4]",
    explanation: "3 <= 5 >= 1 <= 6 >= 2 <= 4. Other arrangements such as [1, 3, 2, 5, 4, 6] are equally valid.",
  },
  tags: ["Array", "Sorting", "Greedy"],
  approaches: [
    {
      id: "sort-then-swap",
      name: "Sort, then swap peaks",
      tagline: "Sort ascending so every pair is already ordered, then swap adjacent pairs at odd indices to lift each peak.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()                  # ascending",
        "for i in 1, 3, 5, ... while i + 1 < n:",
        "    # sorted order gives nums[i] <= nums[i + 1]",
        "    swap nums[i], nums[i + 1]",
        "return nums",
      ],
      code: `def wiggle_sort(nums):
    nums.sort()
    for i in range(1, len(nums) - 1, 2):
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
    return nums`,
      steps: [
        {
          title: "Sort first",
          body:
            "A wiggle array alternates direction, while sorted order is one flat nondecreasing run - but that is the perfect raw material: every adjacent pair is already ordered low → high.\n\nAfter sorting, the only thing that can be wrong is the direction at each index, and a local swap can fix that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (input)", values: [3, 5, 2, 1, 6, 4] },
            { kind: "array", label: "nums after sort()", values: [1, 2, 3, 4, 5, 6] },
            { kind: "vars", items: [{ name: "pattern", value: "≤ ≥ ≤ ≥ ≤" }] },
          ],
        },
        {
          title: "Index 1 needs a peak",
          body:
            "Odd indices are peaks: `nums[1]` must be at least both neighbours. Right now `nums[1] = 2` and `nums[2] = 3`.\n\nCompute the comparison before deciding anything: sorted order guarantees `2 <= 3`, so swapping only moves the bigger value left, onto the peak.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "i+1", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "nums[i] ≤ nums[i+1]", left: "2", op: "≤", right: "3", result: "True", verdictText: "sorted → swap is safe" },
          ],
        },
        {
          title: "Swap 2 and 3",
          body:
            "Index 1 now holds 3: `1 <= 3 >= 2` ✓. Index 2 holds 2, and sorted order gives `2 <= 4`, so the next valley is fine as well.\n\nOne swap repaired both neighbours.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 4, 5, 6],
              states: { 1: "found", 2: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "swapped", value: "2 ↔ 3" }] },
          ],
        },
        {
          title: "Next pair: 4 and 5",
          body:
            "The loop advances to `i = 3`. Same rule: compute first. Sorted order guarantees `4 <= 5`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 4, 5, 6],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "i+1", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "nums[i] ≤ nums[i+1]", left: "4", op: "≤", right: "5", result: "True", verdictText: "sorted → swap is safe" },
          ],
        },
        {
          title: "Swap → [1, 3, 2, 5, 4, 6]",
          body:
            "Index 3 holds 5: `2 <= 5 >= 4` ✓. The next `i` would be 5, but `i + 1 = 6` is out of range, so the loop stops.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 5, 4, 6],
              states: { 3: "found", 4: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "swapped", value: "4 ↔ 5" }] },
          ],
        },
        {
          title: "Check the whole pattern",
          body:
            "`1 <= 3 >= 2 <= 5 >= 4 <= 6` - every even index is a valley, every odd index a peak.\n\nSorting is O(n log n); the swaps add one linear pass and no extra array.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 5, 4, 6],
              states: { 1: "found", 3: "found", 5: "found" },
              caption: "peaks at the odd indices",
            },
            { kind: "answer", label: "return", value: "[1, 3, 2, 5, 4, 6]", sub: "valid wiggle · one of many" },
          ],
        },
      ],
    },
    {
      id: "weave-halves",
      name: "Sort + weave halves",
      tagline: "Sort, split at the middle, then deal the low half to even slots and the high half to odd slots, both from the middle outward.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums.sort()",
        "mid = (n - 1) // 2",
        "low  = nums[:mid + 1][::-1]     # largest low first",
        "high = nums[mid + 1:][::-1]     # largest high first",
        "nums[::2]  = low               # even slots",
        "nums[1::2] = high              # odd slots",
        "return nums",
      ],
      code: `def wiggle_sort(nums):
    nums.sort()
    mid = (len(nums) - 1) // 2
    low = nums[:mid + 1][::-1]
    high = nums[mid + 1:][::-1]
    nums[::2] = low
    nums[1::2] = high
    return nums`,
      steps: [
        {
          title: "Split the sorted array at mid",
          body:
            "Sort first: `[1, 2, 3, 4, 5, 6]`. The index `mid = (6 - 1) // 2 = 2` divides it into a low half (indices 0..2) and a high half (3..5).\n\nEvery low value is ≤ every high value - exactly the separation a wiggle needs, since each peak can then be fed from the high half and each valley from the low half.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [{ name: "mid", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "mid", left: "(6 - 1)", op: "//", right: "2", result: "2", verdictText: "low: 0..2 · high: 3..5" },
          ],
        },
        {
          title: "Low half, reversed: [3, 2, 1]",
          body:
            "`low = nums[:mid + 1][::-1]` reads the low half backwards, largest first. 3 is the biggest low value, so it will sit next to the smallest high value - the safest pairing when values can repeat.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "low (reversed)", values: [3, 2, 1], caption: "will fill slots 0, 2, 4" },
          ],
        },
        {
          title: "High half, reversed: [6, 5, 4]",
          body:
            "`high = nums[mid + 1:][::-1]` does the same on the upper side: 6, 5, 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "high (reversed)", values: [6, 5, 4], caption: "will fill slots 1, 3, 5" },
          ],
        },
        {
          title: "Deal lows to even slots",
          body:
            "`nums[::2] = low` writes 3, 2, 1 into indices 0, 2 and 4 - the valleys. The dots are the odd slots, still waiting.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, "·", 2, "·", 1, "·"],
              states: { 0: "found", 2: "found", 4: "found" },
              caption: "even slots filled with the low half",
            },
          ],
        },
        {
          title: "Deal highs to odd slots",
          body:
            "`nums[1::2] = high` fills the peaks with 6, 5, 4 → `[3, 6, 2, 5, 1, 4]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 2, 5, 1, 4],
              states: { 1: "found", 3: "found", 5: "found" },
              caption: "odd slots filled with the high half",
            },
          ],
        },
        {
          title: "Verify and return",
          body:
            "`3 <= 6 >= 2 <= 5 >= 1 <= 4` ✓. Every peak comes from the high half and every valley from the low half, so the pattern holds no matter how each half is ordered internally.\n\nThe reversal is what makes this the exact recipe for the strict Wiggle Sort II, where equal values must not end up side by side.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why reverse each half?",
            text: "Dealing both halves from the middle outward keeps the largest low and the smallest high adjacent. With duplicates, any other order could put equal values on a peak and its valley.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 2, 5, 1, 4],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 6, 2, 5, 1, 4]", sub: "O(n log n) · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-greedy",
      name: "One-pass greedy swap",
      tagline: "Walk left to right: whenever the current pair breaks the pattern, swap it. One pass, no sorting.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 1 .. n-1:",
        "    if i is odd and nums[i-1] > nums[i]:      # need a peak at i",
        "        swap nums[i-1], nums[i]",
        "    if i is even and nums[i-1] < nums[i]:     # need a valley at i",
        "        swap nums[i-1], nums[i]",
        "return nums",
      ],
      code: `def wiggle_sort(nums):
    for i in range(1, len(nums)):
        if i % 2 == 1 and nums[i - 1] > nums[i]:
            nums[i - 1], nums[i] = nums[i], nums[i - 1]
        elif i % 2 == 0 and nums[i - 1] < nums[i]:
            nums[i - 1], nums[i] = nums[i], nums[i - 1]
    return nums`,
      steps: [
        {
          title: "Fix one position at a time",
          body:
            "No sorting needed. Walk `i` from 1 to n-1 keeping one invariant: everything left of `i` already wiggles. At step `i` only the pair `nums[i-1]`, `nums[i]` can be wrong.\n\nOdd `i` must be a peak (`nums[i-1] <= nums[i]`); even `i` must be a valley (`nums[i-1] >= nums[i]`).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 1, 6, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "invariant", value: "0..i-1 wiggles" }] },
          ],
        },
        {
          title: "i = 1 (peak): 3 vs 5",
          body:
            "`i` is odd, so we need `nums[0] <= nums[1]`. Compute it first: `3 <= 5` is True.\n\nThe pair already peaks - nothing to do.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 1, 6, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "≤", right: "5", result: "True", verdictText: "already a peak" },
          ],
        },
        {
          title: "i = 2 (valley): 5 vs 2",
          body:
            "`i` is even, so we need `nums[1] >= nums[2]`. Compute: `5 >= 2` is True.\n\nAlready a valley - no swap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 1, 6, 4],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "≥", right: "2", result: "True", verdictText: "already a valley" },
          ],
        },
        {
          title: "i = 3 (peak): 2 vs 1",
          body:
            "Odd `i` again: we need `nums[2] <= nums[3]`. Compute: `2 <= 1` is False.\n\nThe peak is broken - index 2 holds the bigger value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 1, 6, 4],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "2 > 1 → swap needed" },
          ],
        },
        {
          title: "Swap → [3, 5, 1, 2, 6, 4]",
          body:
            "Swapping puts 2 on the peak and 1 on the valley. Index 2 got smaller, and a valley only needs to be ≤ its left neighbour (5), so the earlier pair stays valid too.\n\nThat is the invariant: a swap can only make position `i-1` more extreme in the direction the pattern already wanted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 1, 2, 6, 4],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "i = 4 (valley): 2 vs 6",
          body:
            "Even `i`: need `nums[3] >= nums[4]`. Compute: `2 >= 6` is False - 6 is bigger, so the valley is broken.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 1, 2, 6, 4],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i-1", index: 3 }, { name: "i", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≥", right: "6", result: "False", verdict: "too-small", verdictText: "2 < 6 → swap needed" },
          ],
        },
        {
          title: "Swap → [3, 5, 1, 6, 2, 4]",
          body:
            "Now index 3 holds 6 - a peak above both 1 and 2 - and index 4 holds 2, a valley below 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 1, 6, 2, 4],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 5 (peak): 2 vs 4",
          body:
            "Last pair: need `nums[4] <= nums[5]`. Compute `2 <= 4` → True, no swap.\n\n`i` reaches 6 and the loop ends.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 1, 6, 2, 4],
              states: { 4: "compare", 5: "active" },
              pointers: [{ name: "i-1", index: 4 }, { name: "i", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "4", result: "True", verdictText: "already a peak" },
          ],
        },
        {
          title: "Return the array",
          body:
            "`[3, 5, 1, 6, 2, 4]` - exactly the example output.\n\nEach index is examined once and swapped at most once: O(n) time, O(1) space. This is the optimal solution for Wiggle Sort.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 1, 6, 2, 4],
              states: { 1: "found", 3: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 5, 1, 6, 2, 4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
