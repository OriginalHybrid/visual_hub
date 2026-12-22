import type { Lesson } from "../../lib/types";

export const maximumXORForEachQuery: Lesson = {
  question: 1829,
  statement:
    "You are given a sorted array `nums` of `n` non-negative integers and an integer `maximumBit`. Perform `n` queries: find `k < 2^maximumBit` that maximizes the XOR of the whole current array with `k`, record `k`, then remove the last element. Return the recorded answers in order.",
  example: {
    input: "nums = [0,1,1,3], maximumBit = 2",
    output: "[0,3,2,3]",
    explanation:
      "Query 1: 0⊕1⊕1⊕3 = 3, and k = 0 gives 3⊕0 = 3, the largest 2-bit value. Remove 3 and repeat on [0,1,1].",
  },
  tags: ["Array", "Bit Manipulation", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Recompute the XOR of the living array, then test every allowed k.",
      time: "O(n² + n·2^maximumBit)",
      space: "O(n)",
      pseudocode: [
        "for q in range(n):",
        "    x = 0",
        "    for i in range(n - q):     # the array still alive",
        "        x ^= nums[i]",
        "    best_k, best = 0, -1",
        "    for k in range(2 ** maximumBit):",
        "        if (x ^ k) > best:",
        "            best_k, best = k, x ^ k",
        "    answers.append(best_k)",
        "return answers",
      ],
      code: `def get_maximum_xor(nums, maximumBit):
    answers = []
    n = len(nums)
    for q in range(n):
        alive = n - q
        x = 0
        for i in range(alive):
            x ^= nums[i]
        best_k, best = 0, -1
        for k in range(2 ** maximumBit):
            if (x ^ k) > best:
                best_k, best = k, x ^ k
        answers.append(best_k)
    return answers`,
      steps: [
        {
          title: "n queries on a shrinking array",
          body:
            "Query `q` sees only the first `n - q` elements: after every answer the last element is removed. With `n = 4` and `maximumBit = 2`, `k` may be 0, 1, 2 or 3.\n\nThis first approach takes the problem literally: recompute the array XOR from scratch, then try every `k`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "maximumBit", value: "2" },
                { name: "k range", value: "0 .. 3" },
              ],
            },
          ],
        },
        {
          title: "Query 1: XOR the array",
          body:
            "First compute what the whole array XORs to - the choice of `k` comes after.\n\n`0 ⊕ 1 ⊕ 1 ⊕ 3 = 3`. Every element is highlighted because every element takes part.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "0 ^ 1 ^ 1", op: "^", right: "3", result: "3" },
          ],
        },
        {
          title: "Try every k against x = 3",
          body:
            "Now scan `k = 0..3` and keep the best `x ⊕ k`: `3⊕0 = 3`, `3⊕1 = 2`, `3⊕2 = 1`, `3⊕3 = 0`.\n\nThe bars show those four values; the best is 3, reached at `k = 0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "x ⊕ k",
              values: [3, 2, 1, 0],
              states: { 0: "found" },
              caption: "bar index = k · height = x ⊕ k",
            },
            {
              kind: "vars",
              items: [
                { name: "best_k", value: "0", state: "found" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Record 0, drop the 3",
          body:
            "`answers = [0]` and the last element (3) leaves the array. The next query runs on `[0, 1, 1]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 3: "out" } },
            { kind: "vars", items: [{ name: "answers", value: "[0]" }] },
          ],
        },
        {
          title: "Query 2: x = 0 ⊕ 1 ⊕ 1 = 0",
          body:
            "Only three elements remain. Their XOR is `0 ⊕ 1 ⊕ 1 = 0`.\n\nWith `x = 0`, `x ⊕ k` is just `k` - so the largest allowed `k = 3` wins.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "out" },
            },
            { kind: "calc", left: "0 ^ 1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "k = 3 → x ⊕ k = 3",
          body:
            "`0 ⊕ 3 = 3` is the maximum this query can reach - 3 is the biggest 2-bit number. Record it and drop the next element.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "x ⊕ k",
              values: [0, 1, 2, 3],
              states: { 3: "found" },
              caption: "bar index = k · height = x ⊕ k",
            },
            {
              kind: "vars",
              items: [
                { name: "best_k", value: "3", state: "found" },
                { name: "answers", value: "[0, 3]" },
              ],
            },
          ],
        },
        {
          title: "Query 3: x = 1 → k = 2",
          body:
            "The array `[0, 1]` XORs to 1. Among `k = 0..3` the best is `1 ⊕ 2 = 3`, so `k = 2`.\n\nRecord 2, then drop the last 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "active", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              left: "1",
              op: "^",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "largest possible",
            },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2]" }] },
          ],
        },
        {
          title: "Query 4: x = 0 → k = 3",
          body:
            "Only `[0]` is left, so `x = 0` again and `k = 3` gives `0 ⊕ 3 = 3`.\n\nAfter this query the array is empty and the loop ends.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2, 3]" }] },
          ],
        },
        {
          title: "Return [0, 3, 2, 3]",
          body:
            "Four queries, four answers - matching the official example.\n\nThe cost: each query rescans up to n elements and up to 2^maximumBit candidates, so O(n² + n·2^maximumBit). Both loops are wasteful.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Quadratic rescanning",
            text: "n queries × (n elements + 2^maximumBit candidates): with n = 100,000 and maximumBit = 20 that is more than 10¹⁰ checks.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 2, 3]", sub: "brute force · O(n² + n·2^maximumBit)" },
          ],
        },
      ],
    },
    {
      id: "prefix-xor-greedy-bits",
      name: "Prefix XOR + greedy bits",
      tagline: "Prefix XORs answer each query in O(1); then choose k one bit at a time, highest first.",
      time: "O(n · maximumBit)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0",
        "for i in range(n):",
        "    prefix[i + 1] = prefix[i] ^ nums[i]",
        "for q in range(n):",
        "    x = prefix[n - q]          # XOR of the surviving array",
        "    k = 0",
        "    for bit in range(maximumBit - 1, -1, -1):",
        "        if (x >> bit) & 1 == 0:",
        "            k |= 1 << bit       # make this bit of x ^ k a 1",
        "    answers.append(k)",
        "return answers",
      ],
      code: `def get_maximum_xor(nums, maximumBit):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] ^ nums[i]
    answers = []
    for q in range(n):
        x = prefix[n - q]
        k = 0
        for bit in range(maximumBit - 1, -1, -1):
            if (x >> bit) & 1 == 0:
                k |= 1 << bit
        answers.append(k)
    return answers`,
      steps: [
        {
          title: "Prefix XORs: any suffix XOR in O(1)",
          body:
            "`prefix[i]` is the XOR of the first `i` elements, so `prefix[i+1] = prefix[i] ⊕ nums[i]`. Query `q` needs the XOR of the first `n - q` elements - exactly `prefix[n - q]`.\n\nFor `nums = [0, 1, 1, 3]`: `prefix = [0, 0, 1, 0, 3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 0, 3],
              caption: "prefix[i] = nums[0] ⊕ ... ⊕ nums[i-1]",
            },
          ],
        },
        {
          title: "Query 1: x = prefix[4] = 3",
          body:
            "Read the last prefix cell: the XOR of all four elements is 3.\n\nNow decide the bits of `k`, from the highest bit down.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 0, 3],
              states: { 4: "active" },
              pointers: [{ name: "n - q", index: 4 }],
            },
            { kind: "vars", items: [{ name: "x", value: "3" }] },
          ],
        },
        {
          title: "Bit 1: x = 1 → k = 0",
          body:
            "The result bit is `x_bit ⊕ k_bit`. For the high bit `x` has 1, so choose `k = 0` and the XOR keeps a 1 there.\n\nChoosing the opposite would make this bit 0 - and the high bit outweighs every lower bit combined.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["x", 1, 1],
                ["k", 0, "?"],
                ["x ⊕ k", 1, "?"],
              ],
              states: { "0,1": "active", "1,1": "found", "2,1": "found" },
              caption: "bit 1 (high) first · ? = undecided",
            },
            { kind: "vars", items: [{ name: "k", value: "0?₂" }] },
          ],
        },
        {
          title: "Bit 0: x = 1 → k = 0",
          body:
            "Same at the low bit: `x` has 1, choose `k = 0`. So `k = 00₂ = 0` and `x ⊕ k = 3`.\n\nBit decisions never interfere - XOR has no carry - so every bit can be optimized independently.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["x", 1, 1],
                ["k", 0, 0],
                ["x ⊕ k", 1, 1],
              ],
              caption: "all bits decided",
            },
            { kind: "vars", items: [{ name: "answers", value: "[0]" }] },
          ],
        },
        {
          title: "Query 2: x = prefix[3] = 0 → k = 3",
          body:
            "Now `x = 0 = 00₂`. Every bit of `x` is 0, so set every bit of `k` to 1: `k = 11₂ = 3`, and `x ⊕ k = 3`.\n\nThe greedy rule is simply `k_bit = 1 - x_bit`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 0, 3],
              states: { 3: "active" },
              pointers: [{ name: "n - q", index: 3 }],
            },
            {
              kind: "matrix",
              rows: [
                ["x", 0, 0],
                ["k", 1, 1],
                ["x ⊕ k", 1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3]" }] },
          ],
        },
        {
          title: "Query 3: x = prefix[2] = 1 → k = 2",
          body:
            "`x = 1 = 01₂`: the high bit is 0 → `k` high bit 1; the low bit is 1 → `k` low bit 0.\n\nSo `k = 10₂ = 2` and `x ⊕ k = 11₂ = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 0, 3],
              states: { 2: "active" },
              pointers: [{ name: "n - q", index: 2 }],
            },
            {
              kind: "matrix",
              rows: [
                ["x", 0, 1],
                ["k", 1, 0],
                ["x ⊕ k", 1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2]" }] },
          ],
        },
        {
          title: "Query 4: x = prefix[1] = 0 → k = 3",
          body:
            "Last query: `x = 0`, so again `k = 3`.\n\nThe answers are `[0, 3, 2, 3]` - already the expected output.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 0, 3],
              states: { 1: "active" },
              pointers: [{ name: "n - q", index: 1 }],
            },
            {
              kind: "matrix",
              rows: [
                ["x", 0, 0],
                ["k", 1, 1],
                ["x ⊕ k", 1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2, 3]" }] },
          ],
        },
        {
          title: "Return [0, 3, 2, 3]",
          body:
            "Every query now costs only `maximumBit` bit checks: O(n·maximumBit) time and O(n) space for the prefix table.\n\nThe bit loop always produces `mask ⊕ x` - and each query only removes one element, so the XOR itself can be maintained incrementally.",
          pseudoLine: 11,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Greedy is safe here",
            text: "Each output bit depends on one x bit and one k bit only. Making every bit 1 simultaneously is possible, so per-bit greedy is truly optimal.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 2, 3]", sub: "prefix table + bit greedy · O(n·maximumBit)" },
          ],
        },
      ],
    },
    {
      id: "running-xor-from-right",
      name: "Running XOR from the right",
      tagline: "Keep one XOR total, answer with mask ⊕ x, then strip the last element before the next query.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "mask = (1 << maximumBit) - 1    # biggest k allowed",
        "x = 0",
        "for num in nums:",
        "    x ^= num                   # XOR of the whole array",
        "answers = []",
        "for i in range(n - 1, -1, -1):",
        "    answers.append(mask ^ x)    # best k for the current array",
        "    x ^= nums[i]               # remove nums[i] for the next query",
        "return answers",
      ],
      code: `def get_maximum_xor(nums, maximumBit):
    mask = (1 << maximumBit) - 1
    x = 0
    for num in nums:
        x ^= num
    answers = []
    for i in range(len(nums) - 1, -1, -1):
        answers.append(mask ^ x)
        x ^= nums[i]
    return answers`,
      steps: [
        {
          title: "mask = 2² − 1 = 3",
          body:
            "`k` must stay below `2^maximumBit`, so the largest value `x ⊕ k` can ever have is `mask = 2^maximumBit − 1`: all `maximumBit` bits set.\n\nFor `maximumBit = 2`: `1 << 2 = 4`, minus 1 is `3 = 11₂`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "2", result: "4" },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "mask", value: "11₂ = 3", state: "found" }] },
          ],
        },
        {
          title: "Fold the array: x = 0⊕1⊕1⊕3",
          body:
            "One pass over `nums` builds the XOR of everything: `0 ⊕ 1 ⊕ 1 ⊕ 3 = 3`.\n\nThis is the XOR of the full array - the starting point for the first (longest) query.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "0 ^ 1 ^ 1", op: "^", right: "3", result: "3" },
          ],
        },
        {
          title: "Query 1: k = mask ⊕ x = 3 ⊕ 3 = 0",
          body:
            "Whatever `k` we pick, `x ⊕ k` has at most `maximumBit` bits, so it is at most `mask`. Picking `k = mask ⊕ x` reaches `mask` exactly - it is the best possible answer.\n\n`3 ⊕ 3 = 0`: every bit of `x` is already 1, so `k` must be all zeros.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "^",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "x ⊕ k = 3 = mask",
            },
            { kind: "vars", items: [{ name: "answers", value: "[0]" }] },
          ],
        },
        {
          title: "Drop 3: x = 3 ⊕ 3 = 0",
          body:
            "The next query sees the array without its last element. XOR-ing `x` with that element removes it from the total: `3 ⊕ 3 = 0`.\n\nNo rescanning - the update is a single XOR.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 3: "out" } },
            { kind: "calc", left: "3", op: "^", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "x", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Query 2: k = 3 ⊕ 0 = 3",
          body:
            "`x = 0` now, so `k = mask ⊕ x = 3`: with `k = 11₂` the XOR becomes `0 ⊕ 3 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 3: "out" } },
            { kind: "calc", left: "3", op: "^", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3]" }] },
          ],
        },
        {
          title: "Drop 1: x = 0 ⊕ 1 = 1",
          body: "Remove the last 1 from the total: `0 ⊕ 1 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 2: "out", 3: "out" } },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "x", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Query 3: k = 3 ⊕ 1 = 2",
          body: "`mask ⊕ x = 11₂ ⊕ 01₂ = 10₂ = 2`, so `x ⊕ k = 1 ⊕ 2 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 2: "out", 3: "out" } },
            { kind: "calc", left: "3", op: "^", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2]" }] },
          ],
        },
        {
          title: "Drop 1: x = 1 ⊕ 1 = 0",
          body: "One element left: `1 ⊕ 1 = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 1: "out", 2: "out", 3: "out" } },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "x", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Query 4: k = 3 ⊕ 0 = 3",
          body: "Last query on `[0]`: `k = mask ⊕ x = 3`, giving `0 ⊕ 3 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 1, 3], states: { 1: "out", 2: "out", 3: "out" } },
            { kind: "calc", left: "3", op: "^", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "answers", value: "[0, 3, 2, 3]" }] },
          ],
        },
        {
          title: "Return [0, 3, 2, 3]",
          body:
            "One pass to build the total and one pass to peel elements off: O(n) time, O(1) extra space. That is optimal - the output alone has n entries.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why k = mask ⊕ x is always best",
            text: "x ⊕ k can never exceed mask, and k = mask ⊕ x hits mask exactly. So no other k can do better.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 2, 3]", sub: "running XOR · O(n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
