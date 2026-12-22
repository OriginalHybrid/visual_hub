import type { Lesson } from "../../lib/types";

export const xorOperationInAnArray: Lesson = {
  question: 1486,
  statement:
    "You are given two integers `n` and `start`. Build `nums` where `nums[i] = start + 2 * i` for `0 <= i < n`, then return the bitwise XOR of every element in it.",
  example: {
    input: "n = 5, start = 0",
    output: "8",
    explanation: "nums = [0, 2, 4, 6, 8], and 0 ^ 2 ^ 4 ^ 6 ^ 8 = 8.",
  },
  tags: ["Bit Manipulation", "Math"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate",
      tagline: "Generate each term and fold it into a running XOR - exactly what the statement says.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for i from 0 to n-1:",
        "    result = result ^ (start + 2*i)",
        "return result",
      ],
      code: `def xor_operation(n, start):
    result = 0
    for i in range(n):
        result ^= start + 2 * i
    return result`,
      steps: [
        {
          title: "The sequence: 0, 2, 4, 6, 8",
          body:
            "`nums[i] = start + 2*i` - each term is the previous one plus 2. With `n = 5` and `start = 0` we will XOR five numbers: 0, 2, 4, 6, 8.\n\n`result` starts at 0, the identity of XOR: `x ^ 0 = x`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              caption: "generated as start + 2*i",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "start", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · fold in 0",
          body:
            "The first term is `0 + 2·0 = 0`. XOR it into the running value: `0 ^ 0 = 0`.\n\nXORing with 0 changes nothing, so after one term `result` is still 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "i = 1 · fold in 2",
          body:
            "Next term: `0 + 2·1 = 2`. Now `0 ^ 2 = 2` - the 0 leaves no trace and the 2 passes straight through.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "^", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "i = 2 · fold in 4",
          body:
            "Term `0 + 2·2 = 4`. `2 ^ 4 = 6`: XOR keeps a bit when exactly one side has it, so 010 ^ 100 = 110.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "^", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "result", value: "6" }] },
          ],
        },
        {
          title: "i = 3 · 6 ^ 6 cancels",
          body:
            "Term `0 + 2·3 = 6`. The running value is already 6, and `6 ^ 6 = 0` - every bit appears twice, so everything cancels.\n\nXOR is its own inverse: `x ^ x = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why equal values cancel",
            text: "Each bit of 6 appears twice in 6 ^ 6, and two 1s XOR to 0. This is also why XOR is its own inverse.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "6", op: "^", right: "6", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "i = 4 · fold in 8",
          body:
            "Last term: `0 + 2·4 = 8`, and `0 ^ 8 = 8`.\n\nThe loop is done - the running value holds the XOR of all five terms.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "0", op: "^", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "8" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "The loop ends with `result = 8` - the XOR of 0, 2, 4, 6 and 8.\n\nOne pass, one XOR per term: O(n) time and O(1) extra space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "0 ^ 2 ^ 4 ^ 6 ^ 8",
            },
          ],
        },
      ],
    },
    {
      id: "low-bit-prefix",
      name: "Low bit + prefix XOR",
      tagline: "Peel off the shared last bit, then XOR a plain run of consecutive numbers with the mod-4 pattern.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "prefix(k):                    # xor of 0..k",
        "    if k < 0: return 0",
        "    r = k % 4",
        "    return [k, 1, k+1, 0][r]",
        "low = start & 1",
        "a = start >> 1",
        "x = prefix(a + n - 1) ^ prefix(a - 1)",
        "return 2*x + (low if n is odd else 0)",
      ],
      code: `def xor_operation(n, start):
    low = start & 1
    a = start >> 1
    def prefix(k):            # xor of 0..k
        if k < 0:
            return 0
        r = k % 4
        return (k, 1, k + 1, 0)[r]
    x = prefix(a + n - 1) ^ prefix(a - 1)
    return 2 * x + (low if n % 2 else 0)`,
      steps: [
        {
          title: "Every term shares its last bit",
          body:
            "Adding 2 never changes the lowest bit, so all five terms have the same last bit: `low = start & 1`.\n\nWith `start = 0`, `low = 0` - every term is even.",
          pseudoLine: 5,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 4, 6, 8],
              caption: "last bit = 0 for all of them",
            },
            { kind: "vars", items: [{ name: "low", value: "0" }] },
          ],
        },
        {
          title: "Shift that bit away: a = 0",
          body:
            "`a = start >> 1` drops the shared bit. Each term is `2*(a + i) + low`, so the upper bits are just the consecutive run `a .. a+n-1 = 0..4`.\n\nBits XOR independently, so the answer is `2 * (0^1^2^3^4)` plus the low-bit part.",
          pseudoLine: 6,
          codeLine: 3,
          visual: [
            { kind: "array", label: "consecutive run", values: [0, 1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "a + n - 1", value: "4" },
              ],
            },
          ],
        },
        {
          title: "r = 4 % 4 = 0",
          body:
            "XOR of `0..k` repeats every 4 values: `4t ^ (4t+1) ^ (4t+2) ^ (4t+3) = 0`, so each block of four cancels.\n\nFor the upper end `k = 4`: `r = 4 % 4 = 0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Row 0 → prefix(4) = 4",
          body:
            "The pattern is `[k, 1, k+1, 0]`, so row 0 returns `k` itself: `prefix(4) = 4`.\n\nSanity check: 0^1^2^3 = 0, and 0^4 = 4.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "pattern[r]",
              entries: [
                { key: "r = 0", value: "k", state: "found" },
                { key: "r = 1", value: "1" },
                { key: "r = 2", value: "k + 1" },
                { key: "r = 3", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "prefix(4)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "prefix(-1) = 0",
          body:
            "The lower end is `a - 1 = -1` - the XOR of an empty range. The guard `if k < 0` returns 0, the identity.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "prefix(-1)", value: "0" }] }],
        },
        {
          title: "Range XOR: 4 ^ 0 = 4",
          body:
            "XOR of `0..4` is `prefix(4) ^ prefix(-1) = 4 ^ 0 = 4`: the prefix trick cancels everything below the range.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "^", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "x", value: "4" }] },
          ],
        },
        {
          title: "Assemble the answer",
          body:
            "The low bits: `low` appears n times, so they XOR to `low` exactly when n is odd. Here `n = 5` is odd and `low = 0`, contributing 0.\n\nFinal: `2·4 + 0 = 8`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2·4",
              op: "+",
              right: "0",
              result: "8",
              verdict: "match",
              verdictText: "constant time, constant work",
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "O(1) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
