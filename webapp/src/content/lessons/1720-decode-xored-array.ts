import type { Lesson } from "../../lib/types";

export const decodeXORedArray: Lesson = {
  question: 1720,
  statement:
    "There is a hidden array `arr` of `n` non-negative integers. It was encoded into `encoded` of length `n - 1`, where `encoded[i] = arr[i] XOR arr[i + 1]`. Given `encoded` and `first = arr[0]`, reconstruct and return `arr`.",
  example: {
    input: "encoded = [1,2,3], first = 1",
    output: "[1,0,2,1]",
    explanation: "1 ^ 1 = 0, 0 ^ 2 = 2, 2 ^ 3 = 1 - each XOR undoes the previous encoding step.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "append-to-result",
      name: "Append to result",
      tagline: "Start from first and grow the answer one XOR at a time.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [first]",
        "for x in encoded:",
        "    nxt = result[-1] ^ x",
        "    result.append(nxt)",
        "return result",
      ],
      code: `def decode(encoded, first):
    result = [first]
    for x in encoded:
        nxt = result[-1] ^ x
        result.append(nxt)
    return result`,
      steps: [
        {
          title: "Only arr[0] is known",
          body:
            "`first = 1` is `arr[0]`, so the rebuilt array starts as `[1]`. The encoding is `encoded[i] = arr[i] XOR arr[i+1]`.\n\nXOR is its own inverse: `(a ^ b) ^ b = a`. So XORing an encoded value onto its left neighbour cancels the shared term and reveals the next element: `arr[i+1] = arr[i] ^ encoded[i]`.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why XOR decodes",
            text: "a ^ b gives b back when you XOR a again. That is the whole decoder - no lookup table needed.",
          },
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3] },
            { kind: "array", label: "arr (rebuilt)", values: [1] },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compute 1 ^ 1",
          body:
            "The loop takes `x = encoded[0] = 1`, and the last value of the answer is `arr[0] = 1`.\n\nBefore storing anything, do the arithmetic: `1 ^ 1 = 0` - in binary `1 ^ 1 = 0`, every bit cancels.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "active" } },
            {
              kind: "array",
              label: "arr (rebuilt)",
              values: [1],
              states: { 0: "active" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "Append 0",
          body:
            "Store the computed value: `arr = [1, 0]`. The first encoded cell is used up, so it fades to `visited`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited" } },
            { kind: "array", label: "arr (rebuilt)", values: [1, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "Compute 0 ^ 2",
          body:
            "Next `x = encoded[1] = 2`, and the last value is now `arr[1] = 0`.\n\n`0 ^ 2 = 2` - XOR with 0 leaves a value unchanged.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited", 1: "active" } },
            {
              kind: "array",
              label: "arr (rebuilt)",
              values: [1, 0],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "calc", left: "0", op: "^", right: "2", result: "2" },
          ],
        },
        {
          title: "Append 2",
          body: "`arr = [1, 0, 2]`. Two encoded values consumed, two new elements written.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "arr (rebuilt)", values: [1, 0, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Compute 2 ^ 3",
          body:
            "Last element: `x = encoded[2] = 3` with `arr[2] = 2`.\n\n`2 ^ 3 = 1` - in binary `10 ^ 11 = 01`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "arr (rebuilt)",
              values: [1, 0, 2],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "prev", index: 2 }],
            },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
          ],
        },
        {
          title: "Append 1",
          body: "`arr = [1, 0, 2, 1]` - one element longer than `encoded`. The loop is finished.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "arr (rebuilt)", values: [1, 0, 2, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "Return the array",
          body:
            "Return `[1, 0, 2, 1]`. Each element cost one XOR, so the rebuild is linear in the length of `encoded`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "decoded",
              values: [1, 0, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 0, 2, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fill-fixed-array",
      name: "Fill a fixed-size array",
      tagline: "Reserve n slots up front and write each decoded value straight to its index.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "arr = [0] * (len(encoded) + 1)",
        "arr[0] = first",
        "for i, x in enumerate(encoded):",
        "    arr[i + 1] = arr[i] ^ x",
        "return arr",
      ],
      code: `def decode(encoded, first):
    arr = [0] * (len(encoded) + 1)
    arr[0] = first
    for i, x in enumerate(encoded):
        arr[i + 1] = arr[i] ^ x
    return arr`,
      steps: [
        {
          title: "Reserve n slots",
          body:
            "`len(encoded) + 1 = 4` elements are coming back, so allocate all four slots at once - every cell starts at `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3] },
            {
              kind: "array",
              label: "arr",
              values: [0, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Seed arr[0] = 1",
          body: "The first element is given, so write it directly into slot 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3] },
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 0, 0],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 0: write arr[1]",
          body:
            "For `i = 0`, compute `arr[0] ^ encoded[0] = 1 ^ 1 = 0` and store it at index `i + 1 = 1`.\n\nThe left neighbour is always already filled - that is why the loop can run left to right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "active" } },
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 0, 0],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "i = 1: write arr[2]",
          body: "`arr[1] ^ encoded[1] = 0 ^ 2 = 2` lands in slot 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited", 1: "active" } },
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 0],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "^", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 2: write arr[3]",
          body: "`arr[2] ^ encoded[2] = 2 ^ 3 = 1` fills the last slot. The array is complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
          ],
        },
        {
          title: "Return arr",
          body:
            "Return the fully filled array `[1, 0, 2, 1]`. No appends and no `[-1]` lookups - each element is written exactly once at a known index.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 0, 2, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-xor-chain",
      name: "Running XOR chain",
      tagline: "arr[i] is first XOR a prefix of encoded - carry one running value and never look back.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "chain = accumulate(encoded, xor)",
        "# chain yields encoded[0], encoded[0]^encoded[1], ...",
        "result = [first]",
        "for p in chain:",
        "    result.append(first ^ p)",
        "return result",
      ],
      code: `from itertools import accumulate
from operator import xor

def decode(encoded, first):
    chain = accumulate(encoded, xor)      # encoded[0], encoded[0]^encoded[1], ...
    return [first] + [first ^ p for p in chain]`,
      steps: [
        {
          title: "Every element is first XOR a prefix",
          body:
            "Unroll the recurrence: `arr[1] = first ^ encoded[0]`, `arr[2] = first ^ encoded[0] ^ encoded[1]`, and so on. In general `arr[i+1] = first ^ (encoded[0] ^ ... ^ encoded[i])`.\n\n`accumulate(encoded, xor)` yields exactly those prefixes, one at a time - a running XOR chain. No need to remember the previous array element at all.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3] },
            { kind: "array", label: "arr", values: [1] },
            { kind: "hash", label: "chain", entries: [], emptyHint: "no prefix yet" },
            { kind: "vars", items: [{ name: "first", value: "1" }] },
          ],
        },
        {
          title: "p = 1 (first prefix)",
          body:
            "The chain starts with the first encoded value itself: `p = encoded[0] = 1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "active" } },
            { kind: "array", label: "arr", values: [1] },
            { kind: "hash", label: "chain", entries: [{ key: "p0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "arr[1] = 1 ^ 1 = 0",
          body:
            "XOR the prefix with `first`: `1 ^ 1 = 0`. That is the next array element.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited" },
            },
            { kind: "array", label: "arr", values: [1, 0], states: { 1: "found" } },
            { kind: "hash", label: "chain", entries: [{ key: "p0", value: "1", state: "found" }] },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "Next prefix: 1 ^ 2 = 3",
          body:
            "The chain keeps folding: `p1 = p0 ^ encoded[1] = 1 ^ 2 = 3`.\n\nThis single value summarises both encoded elements so far.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "arr", values: [1, 0] },
            {
              kind: "hash",
              label: "chain",
              entries: [
                { key: "p0", value: "1" },
                { key: "p1", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
          ],
        },
        {
          title: "arr[2] = 1 ^ 3 = 2",
          body: "`first ^ p1 = 1 ^ 3 = 2` - note `1 ^ 3 = 1 ^ (1 ^ 2) = 2`, the 1s cancel.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "encoded", values: [1, 2, 3], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "arr", values: [1, 0, 2], states: { 2: "found" } },
            {
              kind: "hash",
              label: "chain",
              entries: [
                { key: "p0", value: "1" },
                { key: "p1", value: "3", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
          ],
        },
        {
          title: "Next prefix: 3 ^ 3 = 0",
          body: "`p2 = p1 ^ encoded[2] = 3 ^ 3 = 0` - equal values cancel completely.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "array", label: "arr", values: [1, 0, 2] },
            {
              kind: "hash",
              label: "chain",
              entries: [
                { key: "p0", value: "1" },
                { key: "p1", value: "3" },
                { key: "p2", value: "0", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "^", right: "3", result: "0" },
          ],
        },
        {
          title: "arr[3] = 1 ^ 0 = 1",
          body: "`first ^ p2 = 1 ^ 0 = 1` fills the last slot.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "1", op: "^", right: "0", result: "1" },
          ],
        },
        {
          title: "Return [first] + chain",
          body:
            "Prepend `first` and return `[1, 0, 2, 1]`. Only one running value is carried between steps, so the extra space is constant.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "decoded", values: [1, 0, 2, 1] },
            {
              kind: "answer",
              label: "return",
              value: "[1, 0, 2, 1]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
