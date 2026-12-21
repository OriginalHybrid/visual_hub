import type { Lesson } from "../../lib/types";

export const totalHammingDistance: Lesson = {
  question: 477,
  statement:
    "The Hamming distance between two integers is the number of bit positions where their binary representations differ. Given an integer array `nums`, return the sum of the Hamming distances between all pairs of the integers in `nums` (each unordered pair counted once).",
  example: {
    input: "nums = [4, 14, 2]",
    output: "6",
    explanation:
      "4 ^ 14 = 1010, 4 ^ 2 = 0110 and 14 ^ 2 = 1100 - every pair differs in 2 bits, so 2 + 2 + 2 = 6.",
  },
  tags: ["Array", "Math", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force pairs",
      tagline: "XOR every pair and count the set bits of the result.",
      time: "O(n² · B)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(n):",
        "    for j in range(i+1, n):",
        "        x = nums[i] ^ nums[j]      # 1 where bits differ",
        "        while x:",
        "            total += 1",
        "            x &= x - 1            # clear lowest set bit",
        "return total",
      ],
      code: `def total_hamming_distance(nums):
    total = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            x = nums[i] ^ nums[j]
            while x:
                total += 1
                x &= x - 1
    return total`,
      steps: [
        {
          title: "3 numbers → 3 pairs",
          body:
            "Every unordered pair contributes its Hamming distance, so with `n = 3` there are n(n−1)/2 = 3·2/2 = **3 pairs**: (4, 14), (4, 2) and (14, 2).\n\nFor each pair we XOR the two numbers - the result has a 1 exactly where their bits differ - and then count those 1s.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 14, 2],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pairs", value: "3" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "XOR the first pair: 4 ^ 14",
          body:
            "Take the numbers under the pointers and XOR them bit by bit: 0100 ^ 1110 = 1010 - a 1 appears wherever one number has a 1 and the other a 0.\n\nThe result 1010 = 10 holds exactly the differing positions, so next we only need to count them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 14, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "4 ^ 14", tone: "amber" }],
            },
            { kind: "calc", left: "4 = 0100", op: "^", right: "14 = 1110", result: "10 = 1010" },
          ],
        },
        {
          title: "Count the 1s in 1010 → 2",
          body:
            "Kernighan's trick: `x & (x - 1)` clears the lowest set bit, so the loop runs exactly once per 1-bit. 1010 & 1001 = 1000, then 1000 & 0111 = 0000 - two clears means two differing bits.\n\nAdd 2 to `total`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              values: ["1", "0", "1", "0"],
              chars: true,
              states: { 0: "found", 2: "found" },
              indexLabels: ["bit 3", "bit 2", "bit 1", "bit 0"],
            },
            { kind: "calc", left: "1010", op: "&", right: "1001", result: "1000" },
            {
              kind: "vars",
              items: [
                { name: "next", value: "1000 & 0111 = 0000" },
                { name: "set bits", value: "2" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next pair: 4 ^ 2",
          body:
            "`j` moves right: 0100 ^ 0010 = 0110. Two set bits again, so `total = 2 + 2 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 14, 2],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "4 ^ 2", tone: "amber" }],
            },
            { kind: "calc", left: "4 = 0100", op: "^", right: "2 = 0010", result: "6 = 0110" },
            {
              kind: "vars",
              items: [
                { name: "set bits", value: "2" },
                { name: "total", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last pair: 14 ^ 2",
          body:
            "`i` advances to 1 and `j` to 2: 1110 ^ 0010 = 1100 - two set bits again. `total = 4 + 2 = 6`.\n\nBoth loops are now exhausted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 14, 2],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "14 ^ 2", tone: "amber" }],
            },
            { kind: "calc", left: "14 = 1110", op: "^", right: "2 = 0010", result: "12 = 1100" },
            {
              kind: "vars",
              items: [
                { name: "set bits", value: "2" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return total = 6",
          body: "The three pairs measured 2 + 2 + 2 = **6**.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "n = 10^4 numbers give ~5·10^7 pairs, and each pair needs up to 30 bit-clears. That is far too slow - pairs must not be visited one by one.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 14, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "6", sub: "2 + 2 + 2 from the three pairs" },
          ],
        },
      ],
    },
    {
      id: "per-bit-count",
      name: "Per bit: ones × zeros",
      tagline: "A bit adds one differing pair for every (1, 0) combination - count ones and zeros instead of pairs.",
      time: "O(32 · n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for b in range(32):",
        "    ones = 0",
        "    for num in nums:",
        "        ones += (num >> b) & 1",
        "    zeros = len(nums) - ones",
        "    total += ones * zeros",
        "return total",
      ],
      code: `def total_hamming_distance(nums):
    total = 0
    for b in range(32):
        ones = 0
        for num in nums:
            ones += (num >> b) & 1
        zeros = len(nums) - ones
        total += ones * zeros
    return total`,
      steps: [
        {
          title: "Every bit is independent",
          body:
            "Hamming distance is a sum over bit positions, so handle each bit alone. At bit `b`, a pair differs exactly when one number has the bit set and the other does not.\n\nWith `ones` numbers set and `zeros = n − ones` clear, every (one, zero) combination is one differing pair: **ones × zeros**. Counting beats pairing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              caption: "rows: bit 3 → bit 0 · columns: 4, 14, 2",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "bit 3: column 0, 1, 0 → ones = 1",
          body:
            "Read the bit-3 row across 4, 14, 2: `0, 1, 0`. Exactly one number - 14 - has bit 3 set, so `ones = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "reading row bit 3",
            },
            { kind: "vars", items: [{ name: "bit", value: "3" }, { name: "ones", value: "1" }] },
          ],
        },
        {
          title: "bit 3: zeros = 3 − 1 = 2 → 2 pairs",
          body:
            "The other two numbers have 0 there, and each of them pairs with 14: `ones × zeros = 1 × 2 = 2` differing pairs at bit 3.\n\nAdd them to the total.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "0,1": "found", "0,2": "active" },
              caption: "zeros highlighted · the single 1 in green",
            },
            { kind: "calc", label: "zeros = n − ones", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "pairs = ones × zeros", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "bit 2: column 1, 1, 0 → ones = 2",
          body: "4 and 14 both have bit 2 set; only 2 does not.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare" },
              caption: "reading row bit 2",
            },
            { kind: "vars", items: [{ name: "bit", value: "2" }, { name: "ones", value: "2" }] },
          ],
        },
        {
          title: "bit 2: zeros = 1 → 2 more",
          body: "3 − 2 = 1 number has 0, so 2 × 1 = 2 pairs. `total = 2 + 2 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "active" },
              caption: "zeros highlighted · the two 1s in green",
            },
            { kind: "calc", label: "zeros = n − ones", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "pairs = ones × zeros", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "bit 1: column 0, 1, 1 → ones = 2",
          body: "14 and 2 have bit 1 set; 4 does not.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "reading row bit 1",
            },
            { kind: "vars", items: [{ name: "bit", value: "1" }, { name: "ones", value: "2" }] },
          ],
        },
        {
          title: "bit 1: zeros = 1 → total 6",
          body: "2 × 1 = 2 pairs again: `total = 4 + 2 = 6`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "2,0": "active", "2,1": "found", "2,2": "found" },
              caption: "zeros highlighted · the two 1s in green",
            },
            { kind: "calc", label: "zeros = n − ones", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "pairs = ones × zeros", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "bit 0: column 0, 0, 0 → ones = 0",
          body: "No number is odd, so every bit-0 entry is 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "3,0": "compare", "3,1": "compare", "3,2": "compare" },
              caption: "reading row bit 0",
            },
            { kind: "vars", items: [{ name: "bit", value: "0" }, { name: "ones", value: "0" }] },
          ],
        },
        {
          title: "bit 0: zeros = 3 → 0 pairs",
          body:
            "`0 × 3 = 0`. Bits 4 to 31 are all zero as well, so each of them also contributes 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "bits of nums",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
              caption: "all zeros - nothing to multiply",
            },
            { kind: "calc", label: "zeros = n − ones", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", label: "pairs = ones × zeros", left: "0", op: "×", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "The used bits contributed 2 + 2 + 2 + 0 = **6**, with 32 column scans instead of one scan per pair.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why 32 is enough",
            text: "nums[i] ≤ 10^9 < 2^30 here, and 32 covers every non-negative int. The loop cost is constant, so the whole thing is O(32 · n) = O(n).",
          },
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(32 · n) time · O(1) space" }],
        },
      ],
    },
  ],
};
