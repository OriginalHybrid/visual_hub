import type { Lesson } from "../../lib/types";

export const findXORSumOfAllPairsBitwiseAND: Lesson = {
  question: 1835,
  statement:
    "The XOR sum of a list is the bitwise XOR of all its elements. Given two arrays `arr1` and `arr2`, consider every pair `(x, y)` with `x` from `arr1` and `y` from `arr2`, and return the XOR sum of all the pairs' bitwise ANDs: `(arr1[0] & arr2[0]) ^ ... ^ (arr1[n-1] & arr2[m-1])`.",
  example: {
    input: "arr1 = [1, 2], arr2 = [3, 4]",
    output: "3",
    explanation: "1&3 = 1, 1&4 = 0, 2&3 = 2, 2&4 = 0, and 1 ^ 0 ^ 2 ^ 0 = 3.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force every pair",
      tagline: "The literal definition: AND each pair, XOR the results together.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for a in arr1:",
        "    for b in arr2:",
        "        pair_and = a & b",
        "        result ^= pair_and",
        "return result",
      ],
      code: `def get_xor_sum(arr1, arr2):
    result = 0
    for a in arr1:
        for b in arr2:
            pair_and = a & b
            result ^= pair_and
    return result`,
      steps: [
        {
          title: "Four pairs, result = 0",
          body:
            "Every element of `arr1` is paired with every element of `arr2`: 2 × 2 = 4 pairs. We AND each pair, then XOR all four ANDs together.\n\n`result` starts at 0 - the identity for XOR.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                ["?", "?"],
                ["?", "?"],
              ],
              caption: "row = a from arr1 · col = b from arr2 · each cell will hold a & b",
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Pair (1, 3): 01 & 11",
          body:
            "Take `a = 1` from arr1 and `b = 3` from arr2. AND keeps a bit only when both numbers have it: `01 & 11 = 01`, which is 1.\n\nThe first cell of the pair table is filled.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, "?"],
                ["?", "?"],
              ],
              states: { "0,0": "active" },
              caption: "row = a · col = b",
            },
            { kind: "calc", label: "1 & 3", left: "01", op: "&", right: "11", result: "01", verdictText: "= 1" },
          ],
        },
        {
          title: "Fold it in: 0 ^ 1 = 1",
          body:
            "XOR the pair result into `result`: `000 ^ 001 = 001`, so `result` becomes 1.\n\nXOR flips exactly the bits that appear an odd number of times - that is why it is the right accumulator.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "result ^= pair_and", left: "000", op: "^", right: "001", result: "001", verdictText: "result = 1" },
            {
              kind: "vars",
              items: [
                { name: "pair_and", value: "1" },
                { name: "result", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 4): 001 & 100",
          body:
            "`1 & 4`: 1 is `001` and 4 is `100` - they share no bit, so the AND is `000` = 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, 0],
                ["?", "?"],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", label: "1 & 4", left: "001", op: "&", right: "100", result: "000", verdictText: "= 0" },
          ],
        },
        {
          title: "Fold it in: 1 ^ 0 = 1",
          body:
            "XOR with 0 changes nothing: `001 ^ 000 = 001`.\n\n`result` is still 1 - a zero pair leaves no trace.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "001", op: "^", right: "000", result: "001", verdictText: "result unchanged = 1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "Pair (2, 3): 010 & 011",
          body: "`2 & 3`: `010 & 011 = 010` = 2 - only bit 1 is set in both numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, 0],
                [2, "?"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            { kind: "calc", label: "2 & 3", left: "010", op: "&", right: "011", result: "010", verdictText: "= 2" },
          ],
        },
        {
          title: "Fold it in: 1 ^ 2 = 3",
          body:
            "`001 ^ 010 = 011` → `result = 3`.\n\nTwo bits are now set: bit 0 from the first pair and bit 1 from this one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "001", op: "^", right: "010", result: "011", verdictText: "result = 3" },
            { kind: "vars", items: [{ name: "result", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Pair (2, 4): 010 & 100",
          body:
            "`2 & 4`: `010 & 100 = 000` = 0 - no shared bit again.\n\nThe pair table is now complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, 0],
                [2, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "2 & 4", left: "010", op: "&", right: "100", result: "000", verdictText: "= 0" },
          ],
        },
        {
          title: "Fold it in: 3 ^ 0 = 3",
          body:
            "`011 ^ 000 = 011` - the last zero pair changes nothing.\n\nAll 4 pairs are folded: `1 ^ 0 ^ 2 ^ 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "011", op: "^", right: "000", result: "011", verdictText: "result stays 3" },
            { kind: "vars", items: [{ name: "result", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The XOR sum of `[1, 0, 2, 0]` is 3.\n\nCorrect, but this costs n × m ANDs plus n × m XORs. The next approach decides each bit once instead of each pair.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, 0],
                [2, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "1 ^ 0 ^ 2 ^ 0 = 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "brute force over all 4 pairs" },
          ],
        },
      ],
    },
    {
      id: "per-bit-counting",
      name: "Count bits, one bit at a time",
      tagline: "Bit k of the XOR sum is 1 iff an odd number of pairs have bit k - and a pair has it iff both sides do.",
      time: "O(32 · (n + m))",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for k in range(32):",
        "    bit = 1 << k",
        "    ones1 = count of arr1 values with bit set",
        "    ones2 = count of arr2 values with bit set",
        "    if ones1 is odd and ones2 is odd:",
        "        result |= bit",
        "return result",
      ],
      code: `def get_xor_sum(arr1, arr2):
    result = 0
    for k in range(32):
        bit = 1 << k
        ones1 = sum(1 for x in arr1 if x & bit)
        ones2 = sum(1 for x in arr2 if x & bit)
        if ones1 % 2 == 1 and ones2 % 2 == 1:
            result |= bit
    return result`,
      steps: [
        {
          title: "Each bit can be decided alone",
          body:
            "The XOR sum is just a XOR of many values, so every bit is independent: bit k of the answer is 1 iff an **odd** number of pair-ANDs have bit k set.\n\nA pair `(a, b)` has bit k set iff both a and b do. So count the ones in each array, multiply, and keep only the odd counts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "?", "?", "?", "?"],
                ["1", "?", "?", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              caption: "one row per bit · fill it in as the loop runs",
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "k = 0: bit = 1 → count arr1",
          body:
            "`bit = 1 << 0 = 1` (`001`). Test every value of arr1 with `x & bit`: `1 & 1 = 1`, `2 & 1 = 0`.\n\nSo `ones1 = 1` - exactly one value has bit 0 set.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
              indexLabels: ["1 = 01", "2 = 10"],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "?", "?", "?"],
                ["1", "?", "?", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "bit", value: "1" }, { name: "ones1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "k = 0: count arr2",
          body:
            "Same test on arr2: `3 & 1 = 1`, `4 & 1 = 0`.\n\n`ones2 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [3, 4],
              indexLabels: ["3 = 011", "4 = 100"],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "?", "?"],
                ["1", "?", "?", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "ones2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 × 1 = 1 pair → odd → set bit 0",
          body:
            "The number of pairs with bit 0 set is `ones1 × ones2 = 1 × 1 = 1`. An odd count means bit 0 survives XOR.\n\nBoth counts are odd, so `result |= 1` → `result = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "ones1 × ones2", left: "1", op: "×", right: "1", result: "1", verdict: "match", verdictText: "odd → set bit 0" },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "?", "?", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "1,3": "found", "1,4": "found" },
            },
          ],
        },
        {
          title: "k = 1: bit = 2 → count arr1",
          body:
            "`bit = 1 << 1 = 2` (`010`). In arr1: `1 & 2 = 0`, `2 & 2 = 2` → `ones1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
              indexLabels: ["1 = 01", "2 = 10"],
              states: { 0: "muted", 1: "found" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "?", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "bit", value: "2" }, { name: "ones1", value: "1" }] },
          ],
        },
        {
          title: "k = 1: count arr2",
          body:
            "In arr2: `3 & 2 = 2`, `4 & 2 = 0` → `ones2 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [3, 4],
              indexLabels: ["3 = 011", "4 = 100"],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "?", "?"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "ones2", value: "1" }] },
          ],
        },
        {
          title: "1 × 1 = 1 pair → odd → set bit 1",
          body:
            "Again an odd count, so `result |= 2`: `001 | 010 = 011` → `result = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "ones1 × ones2", left: "1", op: "×", right: "1", result: "1", verdict: "match", verdictText: "odd → set bit 1" },
            { kind: "calc", label: "result |= bit", left: "001", op: "|", right: "010", result: "011", verdictText: "result = 3" },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "1", "3"],
                ["2", "?", "?", "?", "?"],
              ],
              states: { "2,3": "found", "2,4": "found" },
            },
          ],
        },
        {
          title: "k = 2: bit = 4 → count arr1",
          body:
            "`bit = 4` (`100`). In arr1 neither value has bit 2: `1 & 4 = 0`, `2 & 4 = 0` → `ones1 = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
              indexLabels: ["1 = 01", "2 = 10"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "1", "3"],
                ["2", "0", "?", "?", "?"],
              ],
              states: { "3,1": "active" },
            },
            { kind: "vars", items: [{ name: "bit", value: "4" }, { name: "ones1", value: "0" }] },
          ],
        },
        {
          title: "k = 2: count arr2",
          body:
            "In arr2 only 4 has bit 2: `3 & 4 = 0`, `4 & 4 = 4` → `ones2 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [3, 4],
              indexLabels: ["3 = 011", "4 = 100"],
              states: { 0: "muted", 1: "found" },
            },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "1", "3"],
                ["2", "0", "1", "?", "?"],
              ],
              states: { "3,2": "active" },
            },
            { kind: "vars", items: [{ name: "ones2", value: "1" }] },
          ],
        },
        {
          title: "0 × 1 = 0 pairs → even → skip",
          body:
            "`ones1 × ones2 = 0 × 1 = 0`. Zero pairs have bit 2, and 0 is even, so the `if` is false and bit 2 stays 0.\n\n`result` is still 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "ones1 × ones2", left: "0", op: "×", right: "1", result: "0", verdictText: "even → bit 2 stays 0" },
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "1", "3"],
                ["2", "0", "1", "0", "3"],
              ],
              states: { "3,3": "active", "3,4": "muted" },
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "For every k ≥ 3 both arrays are below 8, so all counts are 0 and no more bits can be set. The loop ends and returns `011` = 3.\n\nThis costs 32 counts per array instead of n × m pairs - a huge win when the arrays are long.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "bit table",
              rows: [
                ["bit", "arr1 ones", "arr2 ones", "pairs", "result"],
                ["0", "1", "1", "1", "1"],
                ["1", "1", "1", "1", "3"],
                ["2", "0", "1", "0", "3"],
              ],
              states: { "1,4": "found", "2,4": "found", "3,4": "muted" },
              caption: "result = 011 in binary = 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(32 · (n + m)) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "xor-then-and",
      name: "XOR each array, then AND",
      tagline: "AND distributes over XOR, so the whole pair grid collapses to (xor of arr1) & (xor of arr2).",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: ["xor1 = 0", "for x in arr1: xor1 ^= x", "xor2 = 0", "for x in arr2: xor2 ^= x", "return xor1 & xor2"],
      code: `def get_xor_sum(arr1, arr2):
    xor1 = 0
    for x in arr1:
        xor1 ^= x
    xor2 = 0
    for x in arr2:
        xor2 ^= x
    return xor1 & xor2`,
      steps: [
        {
          title: "Fold arr1 first: xor1 = 0",
          body:
            "Here is the key identity: XORing **all** pairs `ai & bj` equals `(a1 ^ a2 ^ …) & (b1 ^ b2 ^ …)`. AND distributes over XOR, so the pair grid factorises into one fold per array.\n\nStart the first fold at 0, the XOR identity.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
            },
            { kind: "vars", items: [{ name: "xor1", value: "0" }] },
          ],
        },
        {
          title: "0 ^ 1 = 1",
          body: "Fold in the first value: `0 ^ 1 = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "xor1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 ^ 2 = 3",
          body:
            "Fold in the second: `1 ^ 2 = 3`. In binary `01 ^ 10 = 11`.\n\n`xor1 = 3` - the parity of every bit across arr1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "01", op: "^", right: "10", result: "11", verdictText: "xor1 = 3" },
            { kind: "vars", items: [{ name: "xor1", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Fold arr2: xor2 = 0",
          body: "Same fold for the second array, starting from 0 again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr2", values: [3, 4] },
            { kind: "vars", items: [{ name: "xor2", value: "0" }] },
          ],
        },
        {
          title: "0 ^ 3 = 3",
          body: "`0 ^ 3 = 3` (`000 ^ 011 = 011`).",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [3, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "xor2", value: "3", state: "new" }] },
          ],
        },
        {
          title: "3 ^ 4 = 7",
          body: "`3 ^ 4 = 7`: `011 ^ 100 = 111`. The second fold is complete: `xor2 = 7`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "011", op: "^", right: "100", result: "111", verdictText: "xor2 = 7" },
            { kind: "vars", items: [{ name: "xor2", value: "7", state: "found" }] },
          ],
        },
        {
          title: "3 & 7 = 3",
          body:
            "Now AND the two folds: `011 & 111 = 011` = 3.\n\nEach bit survives only if it was odd in **both** arrays - exactly the condition for an odd number of pairs to carry it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "xor1 & xor2", left: "011", op: "&", right: "111", result: "011", verdict: "match", verdictText: "= 3" },
            {
              kind: "vars",
              items: [
                { name: "xor1", value: "3" },
                { name: "xor2", value: "7" },
                { name: "answer", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Why it equals the pair XOR sum",
          body:
            "Expand `(1 ^ 2) & (3 ^ 4)`: AND distributes over XOR, so it becomes `(1&3) ^ (1&4) ^ (2&3) ^ (2&4)` - the four cells of the pair grid, XORed.\n\nTwo linear passes replace the whole grid: O(n + m) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pairs a & b",
              rows: [
                [1, 0],
                [2, 0],
              ],
              caption: "1 ^ 0 ^ 2 ^ 0 = 3 = 3 & 7",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
