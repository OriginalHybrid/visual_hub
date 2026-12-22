import type { Lesson } from "../../lib/types";

export const buildArrayFromPermutation: Lesson = {
  question: 1920,
  statement:
    "Given a zero-based permutation `nums`, build an array `ans` of the same length where `ans[i] = nums[nums[i]]` for every `0 <= i < len(nums)`, and return it. A zero-based permutation contains each integer from `0` to `n - 1` exactly once.",
  example: {
    input: "nums = [0, 2, 1, 5, 3, 4]",
    output: "[0, 1, 2, 4, 5, 3]",
    explanation:
      "ans = [nums[0], nums[2], nums[1], nums[5], nums[3], nums[4]] = [0, 1, 2, 4, 5, 3].",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "new-array",
      name: "New array, one pass",
      tagline: "Read the double jump nums[nums[i]] and write it into a fresh answer array.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ans = [0] * n",
        "for i in range(n):",
        "    ans[i] = nums[nums[i]]",
        "return ans",
      ],
      code: `def build_array(nums):
    ans = [0] * len(nums)
    for i in range(len(nums)):
        ans[i] = nums[nums[i]]
    return ans`,
      steps: [
        {
          title: "Two jumps per index",
          body:
            "`nums` is a permutation of 0..n-1, so every index has exactly one destination. `ans[i]` is the result of jumping twice: first to `nums[i]`, then to `nums[nums[i]]`.\n\nStart at `i = 0`: `nums[0] = 0`, then `nums[0] = 0` again → `ans[0] = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first jump", value: "nums[0] = 0" },
                { name: "second jump", value: "nums[0] = 0" },
              ],
            },
            { kind: "array", label: "ans", values: [0] },
          ],
        },
        {
          title: "i = 1: 1 → 2 → 1",
          body:
            "`nums[1] = 2`, so jump to index 2; `nums[2] = 1`. Therefore `ans[1] = 1`.\n\nThe two arcs show the two jumps - first to 2, then back to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 1, to: 2, label: "nums[1] = 2", tone: "amber" },
                { from: 2, to: 1, label: "nums[2] = 1", tone: "mint" },
              ],
            },
            { kind: "array", label: "ans", values: [0, 1], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 2: 2 → 1 → 2",
          body:
            "`nums[2] = 1` and `nums[1] = 2`, so `ans[2] = 2`.\n\nNotice the symmetry with i = 1 - a permutation can point back and forth.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 2, to: 1, label: "nums[2] = 1", tone: "amber" },
                { from: 1, to: 2, label: "nums[1] = 2", tone: "mint" },
              ],
            },
            { kind: "array", label: "ans", values: [0, 1, 2], states: { 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "i = 3: 3 → 5 → 4",
          body:
            "`nums[3] = 5`, then `nums[5] = 4` → `ans[3] = 4`.\n\nThis is the first index that jumps forward past itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 3: "active", 5: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [
                { from: 3, to: 5, label: "nums[3] = 5", tone: "amber" },
                { from: 5, to: 4, label: "nums[5] = 4", tone: "mint" },
              ],
            },
            { kind: "array", label: "ans", values: [0, 1, 2, 4], states: { 2: "visited", 3: "active" } },
          ],
        },
        {
          title: "i = 4: 4 → 3 → 5",
          body:
            "`nums[4] = 3` and `nums[3] = 5` → `ans[4] = 5`.\n\nIndex 3 was already read in the previous step - reads change nothing, only the write to `ans` does.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [
                { from: 4, to: 3, label: "nums[4] = 3", tone: "amber" },
                { from: 3, to: 5, label: "nums[3] = 5", tone: "mint" },
              ],
            },
            { kind: "array", label: "ans", values: [0, 1, 2, 4, 5], states: { 3: "visited", 4: "active" } },
          ],
        },
        {
          title: "i = 5: 5 → 4 → 3",
          body:
            "`nums[5] = 4` and `nums[4] = 3` → `ans[5] = 3`.\n\nThe last slot is filled - all six positions are done.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 5, 3, 4],
              states: { 4: "compare", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [
                { from: 5, to: 4, label: "nums[5] = 4", tone: "amber" },
                { from: 4, to: 3, label: "nums[4] = 3", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "ans",
              values: [0, 1, 2, 4, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
            },
          ],
        },
        {
          title: "Return ans",
          body:
            "Every slot was filled with exactly one double jump: `[0, 1, 2, 4, 5, 3]`.\n\nOne pass over n indices - O(n) time, and the ans array is O(n) extra space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 4, 5, 3]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "in-place-encoding",
      name: "In-place encoding",
      tagline: "Store old and new value in one cell: value = old + n * new. Unpack later with % and //.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for i in range(n):",
        "    nums[i] += n * (nums[nums[i]] % n)",
        "for i in range(n):",
        "    nums[i] //= n",
        "return nums",
      ],
      code: `def build_array(nums):
    n = len(nums)
    for i in range(n):
        nums[i] += n * (nums[nums[i]] % n)
    for i in range(n):
        nums[i] //= n
    return nums`,
      steps: [
        {
          title: "Pack old and new into one cell",
          body:
            "Let `n = 6`. After encoding, a cell holds `old + n * new`. Because every old value is in 0..n-1:\n\n`cell % n` recovers **old**, `cell // n` recovers **new**. No second array needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [0, 2, 1, 5, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "cell", value: "old + 6 · new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 0 + 6·0 = 0",
          body:
            "`nums[0] = 0`, so the lookup is `nums[0] = 0`. Encode: `0 + 6 * (0 % 6) = 0`.\n\nThe cell is unchanged - both values are 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 2, 1, 5, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "6 · 0", result: "0" },
          ],
        },
        {
          title: "i = 1: 2 + 6·1 = 8",
          body:
            "`nums[1] = 2` → look at `nums[2] = 1`. Encode: `2 + 6 * 1 = 8`.\n\nCell 1 now means old 2, new 1: `8 % 6 = 2` and `8 // 6 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 8, 1, 5, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "nums[1] = 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "6 · 1", result: "8" },
          ],
        },
        {
          title: "i = 2: 1 + 6·2 = 13",
          body:
            "`nums[2] = 1` → look at index 1, which is already encoded as 8. Use `8 % 6 = 2` to recover its old value.\n\nEncode: `1 + 6 * 2 = 13` - old 1, new 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 8, 13, 5, 3, 4],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 1, label: "nums[2] = 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[1]", value: "8 (encoded)" },
                { name: "8 % 6", value: "2 (its old value)", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "6 · 2", result: "13" },
          ],
        },
        {
          title: "i = 3: 5 + 6·4 = 29",
          body:
            "`nums[3] = 5` → `nums[5] = 4` (not encoded yet). Encode: `5 + 6 * 4 = 29`.\n\n`29 % 6 = 5` and `29 // 6 = 4` - both values survive in one cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 8, 13, 29, 3, 4],
              states: { 3: "active", 5: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 5, label: "nums[3] = 5", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "+", right: "6 · 4", result: "29" },
          ],
        },
        {
          title: "i = 4: 29 % 6 = 5 → 3 + 6·5 = 33",
          body:
            "`nums[4] = 3` → index 3 holds 29. Recover: `29 % 6 = 5`. Encode: `3 + 6 * 5 = 33`.\n\nThe encoded cell is both a value and a hiding place for the original.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 8, 13, 29, 33, 4],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 3, label: "nums[4] = 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[3]", value: "29 (encoded)" },
                { name: "29 % 6", value: "5 (its old value)", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "6 · 5", result: "33" },
          ],
        },
        {
          title: "i = 5: 33 % 6 = 3 → 4 + 6·3 = 22",
          body:
            "`nums[5] = 4` → index 4 holds 33, and `33 % 6 = 3`. Encode: `4 + 6 * 3 = 22`.\n\nAll six cells are now packed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (encoding)",
              values: [0, 8, 13, 29, 33, 22],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 5, to: 4, label: "nums[5] = 4", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[4]", value: "33 (encoded)" },
                { name: "33 % 6", value: "3 (its old value)", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "6 · 3", result: "22" },
          ],
        },
        {
          title: "Unpack: divide every cell by 6",
          body:
            "`// n` throws away the old value and keeps the new one: 8 // 6 = 1, 13 // 6 = 2, 29 // 6 = 4, 33 // 6 = 5, 22 // 6 = 3.\n\nThe result is exactly `[0, 1, 2, 4, 5, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "packed",
              values: [0, 8, 13, 29, 33, 22],
              caption: "cell = old + 6 · new",
            },
            {
              kind: "array",
              label: "after // 6",
              values: [0, 1, 2, 4, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "new = cell // 6",
            },
          ],
        },
        {
          title: "Return nums",
          body:
            "Two linear passes, one array, no extra memory: O(n) time and O(1) space beyond the input.\n\nThe trick only works because every value is smaller than n - that is what makes `% n` a lossless undo.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 4, 5, 3]",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
