import type { Lesson } from "../../lib/types";

export const sumOfSubsequenceWidths: Lesson = {
  question: 891,
  statement:
    "Given an array of integers `nums`, return the sum of the widths of all non-empty subsequences of `nums`. A subsequence is any subset of the elements kept in their original order, and its width is `max - min`. Since the answer can be huge, return it modulo `10^9 + 7`.",
  example: {
    input: "nums = [2,1,3]",
    output: "6",
    explanation: "The 7 non-empty subsequences have widths 0, 0, 0, 1, 1, 2, 2 - they sum to 6.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate every subsequence",
      tagline: "Walk all 2ⁿ masks, take max − min of each, and add them up.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for mask in 1 .. 2^n - 1:",
        "    chosen = elements whose bit is set",
        "    total += max(chosen) - min(chosen)",
        "return total % (10^9 + 7)",
      ],
      code: `def sum_subseq_widths(nums):
    MOD = 10**9 + 7
    total = 0
    for mask in range(1, 1 << len(nums)):
        chosen = [nums[i] for i in range(len(nums)) if mask >> i & 1]
        total += max(chosen) - min(chosen)
    return total % MOD`,
      steps: [
        {
          title: "Seven non-empty subsequences",
          body:
            "With `n = 3`, every non-empty subset is a bitmask from 1 to 7 - bit `i` set means `nums[i]` is chosen. The most literal solution enumerates them all, takes each width, and adds it up.\n\nStart with `total = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [2, 1, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "1..7" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Singleton masks: width 0",
          body:
            "Mask 1 = 001 selects only `nums[0] = 2`. A single element is both max and min, so the width is 0 - and the same holds for mask 2 (010 → [1]) and mask 4 (100 → [3]).\n\nNothing is added for these three masks.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "mask", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1 (001)" },
                { name: "chosen", value: "[2]" },
                { name: "max = min", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "Mask 3 = 011 → [2, 1]",
          body:
            "Bits 0 and 1 are set, so the subsequence is `[2, 1]`. Its max is 2 and its min is 1.\n\n`2 − 1 = 1`, so `total` goes from 0 to 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "active", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "3 (011)" },
                { name: "chosen", value: "[2, 1]" },
                { name: "max", value: "2" },
                { name: "min", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "0 + 1 = 1", state: "active" }] },
          ],
        },
        {
          title: "Mask 5 = 101 → [2, 3]",
          body:
            "Bits 0 and 2: `[2, 3]`. Max 3, min 2, width 1.\n\n`total = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "out", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "5 (101)" },
                { name: "chosen", value: "[2, 3]" },
                { name: "max", value: "3" },
                { name: "min", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1 + 1 = 2", state: "active" }] },
          ],
        },
        {
          title: "Mask 6 = 110 → [1, 3]",
          body:
            "Bits 1 and 2: `[1, 3]`. Max 3, min 1, width 2.\n\n`total = 2 + 2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "out", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "6 (110)" },
                { name: "chosen", value: "[1, 3]" },
                { name: "max", value: "3" },
                { name: "min", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2 + 2 = 4", state: "active" }] },
          ],
        },
        {
          title: "Mask 7 = 111 → [2, 1, 3]",
          body:
            "The full array: max 3, min 1, width 2.\n\n`total = 4 + 2 = 6` - every subsequence has been counted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "7 (111)" },
                { name: "chosen", value: "[2, 1, 3]" },
                { name: "max", value: "3" },
                { name: "min", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "4 + 2 = 6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "`6 % (10^9 + 7) = 6`. Correct, but 2ⁿ masks is hopeless once n is large - time to count instead of enumerate.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "0+0+0+1+1+2+2" }],
        },
      ],
    },
    {
      id: "powers-of-two",
      name: "Sort + powers of two",
      tagline: "Each element is the max of 2ⁱ subsequences and the min of 2ⁿ⁻¹⁻ⁱ - count, don't list.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums)",
        "total = 0",
        "for i, x in enumerate(nums):",
        "    max_count = 2^i",
        "    min_count = 2^(n - 1 - i)",
        "    total += x * (max_count - min_count)",
        "return total % (10^9 + 7)",
      ],
      code: `def sum_subseq_widths(nums):
    MOD = 10**9 + 7
    nums = sorted(nums)
    n = len(nums)
    total = 0
    for i, x in enumerate(nums):
        total += x * (2**i - 2**(n - 1 - i))
    return total % MOD`,
      steps: [
        {
          title: "Sort first",
          body:
            "A subsequence's width only depends on its max and min, not on their order - so sorting `[2, 1, 3]` into `[1, 2, 3]` changes nothing. But now every element knows exactly which elements are smaller (left) and larger (right).\n\nThat is what makes counting possible.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "sorted nums", values: [1, 2, 3], indexLabels: [0, 1, 2] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Count instead of enumerate",
          body:
            "Instead of listing subsequences, count how many have `x` as their max and how many have `x` as their min.\n\nFor `x = 2` at index 1: it is the max when we pick any subset of the smaller `{1}` ({} or {1}) - 2 = 2¹ subsequences - and the min when we pick any subset of the larger `{3}` ({} or {3}) - again 2 = 2³⁻¹⁻¹.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "max_count = 2^1", value: "2" },
                { name: "min_count = 2^1", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 × (1 − 4)",
          body:
            "`x = 1` is the smallest element: `2^0 = 1` subsequence has it as max, but `2^2 = 4` have it as min - it is the min whenever the other two elements are chosen freely.\n\nContribution `1 × (1 − 4) = −3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "2^i − 2^(n-1-i)", left: "1", op: "−", right: "4", result: "−3" },
            { kind: "calc", label: "x × difference", left: "1", op: "×", right: "−3", result: "−3" },
            { kind: "vars", items: [{ name: "total", value: "−3", state: "active" }] },
          ],
        },
        {
          title: "i = 1: 2 × (2 − 2)",
          body:
            "`x = 2` sits in the middle: 2 subsequences have it as max, 2 as min. `2 − 2 = 0`, so it contributes nothing.\n\n`total` stays −3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", left: "2", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "−3" }] },
          ],
        },
        {
          title: "i = 2: 3 × (4 − 1)",
          body:
            "`x = 3` is the largest: 4 subsequences have it as max, only 1 has it as min. `3 × (4 − 1) = 9`.\n\n`total = −3 + 0 + 9 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6 mod 10⁹+7",
          body:
            "Every subsequence's width is counted exactly once - each has one max and one min - so the sum is 6. The modulus only matters for huge inputs.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "(−3) + 0 + 9 = 6" }],
        },
      ],
    },
    {
      id: "fold-pairs",
      name: "Fold symmetric pairs",
      tagline: "Pair the i-th smallest with the i-th largest and carry one doubling power.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "total, power = 0, 1",
        "for i in range(n):",
        "    total += (nums[i] - nums[n-1-i]) * power",
        "    power = power * 2 % MOD",
        "return total % (10^9 + 7)",
      ],
      code: `def sum_subseq_widths(nums):
    MOD = 10**9 + 7
    nums.sort()
    n = len(nums)
    total, power = 0, 1
    for i in range(n):
        total += (nums[i] - nums[n - 1 - i]) * power
        power = power * 2 % MOD
    return total % MOD`,
      steps: [
        {
          title: "Regroup by powers of two",
          body:
            "The previous approach computes two powers per element. Written out, the total is `Σ x·2^i − Σ x·2^(n−1−i)`, and the i-th smallest (weighted `2^i` as a max) shares its power with the i-th largest (weighted `2^i` as a min).\n\nSo one running `power = 2^i` is enough: `total += (nums[i] − nums[n−1−i]) × power`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              pointers: [{ name: "i", index: 0 }, { name: "n-1-i", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "share 2⁰", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "power", value: "1 = 2⁰" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: pair (1, 3), power 1",
          body:
            "Compute the difference first: `1 − 3 = −2`. Then scale by the current power: `−2 × 1 = −2`.\n\n`total` becomes −2 - it can dip below zero because small elements act as minima more often than as maxima.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "n-1-i", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "1 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "3", result: "−2" },
            { kind: "calc", left: "−2", op: "×", right: "1", result: "−2" },
            { kind: "vars", items: [{ name: "total", value: "−2", state: "active" }] },
          ],
        },
        {
          title: "Double the power",
          body: "`power = 1 × 2 = 2`. The next pair sits inside twice as many subsequences, so its weight doubles.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "2 = 2¹", state: "new" },
                { name: "total", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: pair (2, 2), power 2",
          body:
            "Both pointers land on the middle element: `2 − 2 = 0`, so the contribution is `0 × 2 = 0`.\n\n`total` stays −2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "n-1-i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "×", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "−2" }] },
          ],
        },
        {
          title: "Double the power again",
          body: "`power = 2 × 2 = 4`. The last pair gets the largest weight.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "4 = 2²", state: "new" },
                { name: "total", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: pair (3, 1), power 4",
          body:
            "Now the pointers have crossed: `3 − 1 = 2`, times 4 gives 8.\n\n`total = −2 + 0 + 8 = 6` - the negative dip cancels out.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "n-1-i", index: 0, tone: "mint" }],
              connectors: [{ from: 2, to: 0, label: "3 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "`6 % (10⁹ + 7) = 6`. After the sort this loop is a single pass with O(1) extra variables - the same sum as before, with half the multiplications.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why pairing works",
            text: "Power 2^i appears once with a plus (as max weight on nums[i]) and once with a minus (as min weight on nums[n-1-i]), so it factors out of the pair.",
          },
          visual: [
            {
              kind: "hash",
              label: "paired contributions",
              entries: [
                { key: "i = 0", value: "(1 − 3) × 1 = −2" },
                { key: "i = 1", value: "(2 − 2) × 2 = 0" },
                { key: "i = 2", value: "(3 − 1) × 4 = 8" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "−2 + 0 + 8 = 6" },
          ],
        },
      ],
    },
  ],
};
