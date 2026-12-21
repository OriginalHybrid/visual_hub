import type { Lesson } from "../../lib/types";

export const hammingDistance: Lesson = {
  question: 461,
  statement:
    "The Hamming distance between two integers is the number of bit positions at which their binary representations differ. Given two integers `x` and `y`, return their Hamming distance.",
  example: {
    input: "x = 1, y = 4",
    output: "2",
    explanation: "1 = 001 and 4 = 100 differ at bit 0 and bit 2.",
  },
  tags: ["Bit Manipulation"],
  approaches: [
    {
      id: "compare-bits",
      name: "Compare bit by bit",
      tagline: "Peel one bit off each number per round and count the rounds where they differ.",
      time: "O(32)",
      space: "O(1)",
      pseudocode: [
        "distance = 0",
        "while x or y:",
        "    if (x & 1) != (y & 1):",
        "        distance += 1",
        "    x, y = x >> 1, y >> 1",
        "return distance",
      ],
      code: `def hamming_distance(x, y):
    distance = 0
    while x or y:
        if (x & 1) != (y & 1):
            distance += 1
        x, y = x >> 1, y >> 1
    return distance`,
      steps: [
        {
          title: "Line up both numbers",
          body:
            "The Hamming distance counts bit positions where `x` and `y` disagree. Here `x = 1 = 001` and `y = 4 = 100` on three bits, and `distance` starts at 0.\n\nEach round compares the lowest bit - the rightmost cell - then shifts both numbers right so the next bit moves into place.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why `while x or y`?",
            text: "The loop must keep going while either number still has a bit left. Once both are 0 there is nothing more to compare.",
          },
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              caption: "rightmost cell = bit 0",
            },
            { kind: "array", label: "y", values: ["1", "0", "0"], indexLabels: [2, 1, 0] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "4" },
                { name: "distance", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Lowest bits: 1 vs 0",
          body:
            "`x & 1` keeps only bit 0: `1 & 1 = 1`. The same mask on y gives `4 & 1 = 0`.\n\nBoth numbers are aligned on the right, so these two cells are exactly the bits being compared.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "x & 1", index: 2 }],
            },
            {
              kind: "array",
              label: "y",
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "y & 1", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "4", op: "&", right: "1", result: "0" },
          ],
        },
        {
          title: "1 ≠ 0 → distance = 1",
          body:
            "The bits differ, so this position counts: `distance = 0 + 1 = 1`.\n\nIf they had matched, the `if` body would be skipped and the distance left unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "y",
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "distance", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Shift both right",
          body:
            "Drop the compared bits: `1 >> 1 = 0` and `4 >> 1 = 2`. In binary `001` becomes `000` and `100` becomes `010` - the next bit has moved into the rightmost cell.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            { kind: "calc", left: "4", op: ">>", right: "1", result: "2" },
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Lowest bits: 0 vs 0",
          body:
            "Now `x = 0` and `y = 2`: `0 & 1 = 0` and `2 & 1 = 0`. Both bits are zero.\n\nEqual bits contribute nothing to the distance.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "x & 1", index: 2 }],
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "y & 1", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
          ],
        },
        {
          title: "Equal → skip, then shift",
          body:
            "The condition is false, so line 5 is skipped and `distance` stays 1.\n\nShift anyway: `0 >> 1 = 0` and `2 >> 1 = 1` - y is now `001`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: ">>", right: "1", result: "0" },
            { kind: "calc", left: "2", op: ">>", right: "1", result: "1" },
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "distance", value: "1" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Lowest bits: 0 vs 1",
          body:
            "`0 & 1 = 0` but `1 & 1 = 1` - this time the rightmost bits differ.\n\nOnly those two cells take part in the comparison.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "x & 1", index: 2 }],
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "y & 1", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
          ],
        },
        {
          title: "0 ≠ 1 → distance = 2",
          body: "One more differing position: `distance = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "distance", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Shift again → both zero",
          body:
            "`0 >> 1 = 0` and `1 >> 1 = 0`. Both numbers are empty now, so nothing is left to compare.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: ">>", right: "1", result: "0" },
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "y",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return distance = 2",
          body:
            "`while x or y` is false, the loop ends, and `distance = 2` is returned.\n\nEvery bit of both numbers was compared exactly once, and exactly two positions disagreed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "001 vs 100 · two differing bits" }],
        },
      ],
    },
    {
      id: "xor-bin-count",
      name: "XOR then count '1's",
      tagline: "XOR turns every difference into a 1, then Python counts the ones in the binary text.",
      time: "O(32)",
      space: "O(32)",
      pseudocode: ["z = x ^ y", "return bin(z).count('1')"],
      code: `def hamming_distance(x, y):
    z = x ^ y
    return bin(z).count("1")`,
      steps: [
        {
          title: "XOR marks every difference",
          body:
            "XOR outputs 1 exactly when two bits differ (`0 ^ 1 = 1`, `1 ^ 0 = 1`) and 0 when they match. So `x ^ y` is a mask of all differing positions.\n\n`001 ^ 100 = 101`: two 1s, two differences.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "x",
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
            },
            {
              kind: "array",
              label: "y",
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
            },
            { kind: "calc", left: "001", op: "^", right: "100", result: "101" },
            {
              kind: "array",
              label: "z = x ^ y",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 2: "found" },
              caption: "each 1 is one position where x and y differ",
            },
            { kind: "vars", items: [{ name: "z", value: "5" }] },
          ],
        },
        {
          title: "Turn z into text: bin(5)",
          body:
            "`bin(5)` is `'0b101'`. The `0b` is only Python's prefix - the three characters after it are the bits.\n\n`count('1')` will scan this text left to right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bin(5)",
              chars: true,
              values: ["0", "b", "1", "0", "1"],
              states: { 0: "muted", 1: "muted" },
              caption: "'0b' is a prefix, not a bit",
            },
            { kind: "vars", items: [{ name: "z", value: "5" }] },
          ],
        },
        {
          title: "Count the 1s → 2",
          body:
            "Scan `101`: the first `1` matches (count 1), the `0` does not (still 1), the last `1` matches (count 2).\n\nTwo 1-bits means a Hamming distance of 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits of z",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "One expression, no loop - but it builds the whole binary string before counting.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "'101'.count('1')" }],
        },
      ],
    },
    {
      id: "xor-clear-lowest-bit",
      name: "XOR then clear the lowest 1",
      tagline: "z & (z - 1) deletes exactly one 1-bit per round - count the rounds until z is zero.",
      time: "O(number of differing bits)",
      space: "O(1)",
      pseudocode: [
        "z = x ^ y",
        "distance = 0",
        "while z:",
        "    z = z & (z - 1)",
        "    distance += 1",
        "return distance",
      ],
      code: `def hamming_distance(x, y):
    z = x ^ y
    distance = 0
    while z:
        z &= z - 1
        distance += 1
    return distance`,
      steps: [
        {
          title: "Start from the XOR mask",
          body:
            "XOR keeps only the differing positions: `001 ^ 100 = 101`, so `z = 5`. Every 1 in z is one unit of Hamming distance.\n\nInstead of scanning all bits, we will delete one 1 at a time and count the deletions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "001", op: "^", right: "100", result: "101" },
            {
              kind: "array",
              label: "z",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "z", value: "5" },
                { name: "distance", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: z − 1",
          body:
            "Compute the subtraction first. `5 - 1 = 4`: the lowest 1 (bit 0) becomes 0 and every 0 below it flips to 1 - here there is nothing below bit 0.\n\n`z - 1 = 100`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "101", op: "−", right: "1", result: "100" },
            {
              kind: "array",
              label: "z − 1",
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "z", value: "5" }] },
          ],
        },
        {
          title: "Round 1: AND with z",
          body:
            "`101 & 100 = 100`. Above the lowest 1 both numbers are identical, so those bits survive; at bit 0, 1 & 0 = 0 clears it.\n\nz becomes 4 - exactly one 1 disappeared.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "101", op: "&", right: "100", result: "100" },
            {
              kind: "array",
              label: "z",
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 2: "out" },
            },
            { kind: "vars", items: [{ name: "z", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Round 1: distance = 1",
          body: "One 1-bit was removed, so count it: `distance = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "distance", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Round 2: z − 1",
          body:
            "`z = 4 = 100`. Now `4 - 1 = 3 = 011`: the lowest 1 drops and both bits below it turn on.\n\nThis is the pattern `z & (z - 1)` exploits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "100", op: "−", right: "1", result: "011" },
            {
              kind: "array",
              label: "z − 1",
              values: ["0", "1", "1"],
              indexLabels: [2, 1, 0],
            },
            { kind: "vars", items: [{ name: "z", value: "4" }] },
          ],
        },
        {
          title: "Round 2: 100 & 011 = 000",
          body:
            "No bit is 1 in both numbers, so the AND is all zeros: `z = 0`.\n\nThe last 1-bit is gone.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "100", op: "&", right: "011", result: "000" },
            {
              kind: "array",
              label: "z",
              values: ["0", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "z", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Round 2: distance = 2",
          body: "Second 1-bit removed: `distance = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "distance", value: "2", state: "found" }] },
          ],
        },
        {
          title: "z = 0 → return 2",
          body:
            "`while z` fails and the distance is returned.\n\nThe loop ran once per differing bit, not once per bit - for a 32-bit word with two differences that is 2 rounds instead of 32.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "2 rounds for 2 differing bits" }],
        },
      ],
    },
  ],
};
