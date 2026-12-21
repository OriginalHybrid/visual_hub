import type { Lesson } from "../../lib/types";

export const missingNumber: Lesson = {
  question: 268,
  statement:
    "Given an array `nums` of `n` distinct numbers taken from the range `0, 1, ..., n`, return the only number in that range that is missing from the array.",
  example: {
    input: "nums = [3, 0, 1]",
    output: "2",
    explanation: "n = 3, so the range is 0..3 and the array holds 3, 0 and 1 - only 2 is missing.",
  },
  tags: ["Array", "Hash Table", "Math", "Bit Manipulation", "Sorting"],
  approaches: [
    {
      id: "sort-scan",
      name: "Sort + index scan",
      tagline: "Line the numbers up: in a perfect array index i holds i, so the first mismatch is the gap.",
      time: "O(n log n)",
      space: "O(n)  (Python's sort)",
      pseudocode: [
        "nums.sort()",
        "for i, x in enumerate(nums):",
        "    if x != i:",
        "        return i",
        "return len(nums)",
      ],
      code: `def missing_number(nums):
    nums.sort()
    for i, x in enumerate(nums):
        if x != i:
            return i
    return len(nums)`,
      steps: [
        {
          title: "Sort: [3, 0, 1] → [0, 1, 3]",
          body:
            "In a perfect array, index `i` would hold exactly `i`. Sorting puts the values into that shape, so the first slot where `nums[i] != i` is where the missing number belongs.\n\nHere `n = 3`, so the candidates are `0, 1, 2, 3` - four numbers for only three cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 3],
              caption: "index 0 → 0, index 1 → 1, index 2 → 3",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "candidates", value: "0..3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: compare 0 with 0",
          body:
            "`i = 0` and `x = nums[0] = 0`. Compute the comparison: `0 == 0` → True.\n\nThe slot is correct, so the loop simply moves on to the next index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "x == i ?",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "slot correct · continue",
            },
          ],
        },
        {
          title: "i = 1: compare 1 with 1",
          body:
            "`i = 1`, `x = nums[1] = 1`. Compute: `1 == 1` → True again.\n\nTwo slots verified. The remaining index is 2, holding 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "x == i ?",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "slot correct · continue",
            },
          ],
        },
        {
          title: "i = 2: 3 ≠ 2 → first mismatch",
          body:
            "`i = 2`, `x = nums[2] = 3`. Compute: `3 == 2` → False.\n\nIndexes 0 and 1 already matched, so this is the first gap in the sorted row - the branch returns `i = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "x == i ?",
              left: "3",
              op: "==",
              right: "2",
              result: "False",
              verdictText: "first mismatch → return i",
            },
          ],
        },
        {
          title: "The other exit: return n",
          body:
            "What if every index matches? For `nums = [0, 1, 2]` with `n = 3` no mismatch exists - then the missing number is `n` itself, and the final `return len(nums)` answers 3.\n\nBoth exits are needed for the method to be correct.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (hypothetical)",
              values: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "missing", value: "3 = n" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "For the real input the mismatch happened at index 2, so the answer is `2`.\n\nSorting cost `O(n log n)` - the next approaches trade that away with memory or math.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "first index where nums[i] != i",
            },
          ],
        },
      ],
    },
    {
      id: "seen-set",
      name: "Seen set",
      tagline: "Remember every number, then test the candidates 0..n and return the first one missing.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set(nums)",
        "for x in range(len(nums) + 1):",
        "    if x not in seen:",
        "        return x",
      ],
      code: `def missing_number(nums):
    seen = set(nums)
    for x in range(len(nums) + 1):
        if x not in seen:
            return x`,
      steps: [
        {
          title: "Build the set: {0, 1, 3}",
          body:
            "Put every number into a set so membership becomes O(1). `set([3, 0, 1])` contains 3, 0 and 1 - shown sorted here as `0, 1, 3` because a set has no order.\n\nWith `n = 3` there are four candidates `0..3` and only three of them are present.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "present" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
              ],
            },
          ],
        },
        {
          title: "Candidates are 0..n",
          body:
            "`range(len(nums) + 1)` is `range(4)` → `0, 1, 2, 3`. Exactly one of them is missing, so we test them in order and return the first one the set does not contain.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [0, 1, 2, 3],
              caption: "range(n + 1)",
            },
            {
              kind: "vars",
              items: [{ name: "n", value: "3" }],
            },
          ],
        },
        {
          title: "x = 0: in seen → skip",
          body:
            "Compute the lookup: `0 in {0, 1, 3}` → True. The condition `x not in seen` is False, so 0 is not returned and the loop continues.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "present", state: "found" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
              ],
            },
            {
              kind: "calc",
              label: "x in seen ?",
              left: "0",
              op: "in",
              right: "{0, 1, 3}",
              result: "True",
            },
          ],
        },
        {
          title: "x = 1: in seen → skip",
          body:
            "`1 in {0, 1, 3}` → True as well, so 1 is skipped too.\n\nTwo candidates checked, two still to go.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "present", state: "muted" },
                { key: "1", value: "present", state: "found" },
                { key: "3", value: "present" },
              ],
            },
            {
              kind: "calc",
              label: "x in seen ?",
              left: "1",
              op: "in",
              right: "{0, 1, 3}",
              result: "True",
            },
          ],
        },
        {
          title: "x = 2: not in seen → return",
          body:
            "`2 in {0, 1, 3}` → False, so `x not in seen` is True and the function returns `x = 2`.\n\nNotice 3 is never even tested - the first miss is already the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "present" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
              ],
            },
            {
              kind: "calc",
              label: "x in seen ?",
              left: "2",
              op: "in",
              right: "{0, 1, 3}",
              result: "False",
              verdict: "match",
              verdictText: "missing → return 2",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The set approach is O(n) time but spends O(n) extra memory. The next two approaches keep linear time and drop that memory.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "0", value: "present" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "first candidate not in seen" },
          ],
        },
      ],
    },
    {
      id: "gauss-sum",
      name: "Gauss sum",
      tagline: "The candidates 0..n have a closed-form sum; subtract the real sum and the difference is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "expected = n * (n + 1) // 2",
        "actual = sum(nums)",
        "return expected - actual",
      ],
      code: `def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    actual = sum(nums)
    return expected - actual`,
      steps: [
        {
          title: "n = 3",
          body:
            "`len(nums) = 3`. With nothing missing, the numbers would be exactly `0, 1, 2, 3` - every candidate once.\n\nThat lets us compute the expected total in closed form instead of building any structure.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Expected sum: 3 · 4 / 2",
          body:
            "`n * (n + 1) // 2` computes `3 × 4 = 12`, then `12 // 2 = 6`.\n\nCheck by hand: `0 + 1 + 2 + 3 = 6` - it matches.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n · (n + 1)", left: "3", op: "×", right: "4", result: "12" },
            { kind: "calc", label: "// 2", left: "12", op: "//", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "expected", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Add 3: actual = 0 + 3 = 3",
          body:
            "Now add the real values one at a time, starting from an empty sum: `actual = 0 + nums[0] = 0 + 3 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "actual", value: "3" }] },
          ],
        },
        {
          title: "Add 0: 3 + 0 = 3",
          body:
            "Next value `nums[1] = 0`. The running total does not change: `3 + 0 = 3`.\n\nAdding zero is a no-op arithmetically - but 0 is still one of the present numbers.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "actual", value: "3" }] },
          ],
        },
        {
          title: "Add 1: 3 + 1 = 4",
          body:
            "Last value `nums[2] = 1`: `3 + 1 = 4`. So the array actually sums to 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "actual", value: "4", state: "new" }] },
          ],
        },
        {
          title: "6 − 4 = 2 → return",
          body:
            "`expected` counts every candidate once; `actual` counts every present value once. Whatever appears in the first sum but not the second is exactly the missing number.\n\n`6 − 4 = 2`, so return 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "match",
              verdictText: "the missing number",
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "expected 6 − actual 4 · O(n) time, O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "xor",
      name: "XOR",
      tagline: "XOR every index and every value: equal pairs cancel to 0 and the missing number is left alone.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x = 0",
        "for i, num in enumerate(nums):",
        "    x ^= i ^ num",
        "x ^= len(nums)",
        "return x",
      ],
      code: `def missing_number(nums):
    x = 0
    for i, num in enumerate(nums):
        x ^= i ^ num
    x ^= len(nums)
    return x`,
      steps: [
        {
          title: "Why XOR: a ⊕ a = 0",
          body:
            "XOR cancels equal values: `a ⊕ a = 0` and `a ⊕ 0 = a`. Across the indexes `0..n` and the values in `nums`, every number appears exactly twice - once as an index, once as a value - except the missing one.\n\nSo fold everything into one running `x` and the pairs vanish, leaving the answer. Start with `x = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
            },
            { kind: "vars", items: [{ name: "x", value: "0" }] },
          ],
        },
        {
          title: "i = 0: x = (0 ⊕ 0) ⊕ 3",
          body:
            "`x ^= i ^ num` groups left to right. First `x ⊕ i = 0 ⊕ 0 = 0`, then `0 ⊕ num = 0 ⊕ 3 = 3`.\n\nSo after index 0, `x = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "x ⊕ i", left: "0", op: "⊕", right: "0", result: "0" },
            { kind: "calc", label: "x ⊕ num", left: "0", op: "⊕", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "x", value: "3" }] },
          ],
        },
        {
          title: "i = 1: x = (3 ⊕ 1) ⊕ 0",
          body:
            "`x ⊕ i = 3 ⊕ 1 = 2`, then `2 ⊕ num = 2 ⊕ 0 = 2`.\n\n`x` is now 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "x ⊕ i", left: "3", op: "⊕", right: "1", result: "2" },
            { kind: "calc", label: "x ⊕ num", left: "2", op: "⊕", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "x", value: "2" }] },
          ],
        },
        {
          title: "i = 2: x = (2 ⊕ 2) ⊕ 1",
          body:
            "`2 ⊕ 2 = 0` - a pair cancels right in front of us - then `0 ⊕ 1 = 1`.\n\nThe loop is done, `x = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "x ⊕ i", left: "2", op: "⊕", right: "2", result: "0" },
            { kind: "calc", label: "x ⊕ num", left: "0", op: "⊕", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "x", value: "1" }] },
          ],
        },
        {
          title: "Fold in n: 1 ⊕ 3 = 2",
          body:
            "The index `n` never appears in the loop, so XOR it in once more: `x ^= len(nums)` gives `1 ⊕ 3 = 2`.\n\nNow every index 0..3 and every value has been folded exactly once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "⊕", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "x", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pairs cancel → return 2",
          body:
            "Line the appearances up: 0 appears as index and value, 1 as index and value, 3 as index (n) and value - each pair XORs to 0. Only 2 has no partner.\n\nSo `x = 2` and the function returns 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "pairing",
              entries: [
                { key: "0 ⊕ 0", value: "0", state: "muted" },
                { key: "1 ⊕ 1", value: "0", state: "muted" },
                { key: "3 ⊕ 3", value: "0", state: "muted" },
                { key: "leftover", value: "2", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
