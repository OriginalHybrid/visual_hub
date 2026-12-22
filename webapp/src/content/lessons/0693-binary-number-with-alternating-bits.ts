import type { Lesson } from "../../lib/types";

const BITS = ["1", "0", "1"];
const BIT_LABELS = ["b2", "b1", "b0"];

export const binaryNumberWithAlternatingBits: Lesson = {
  question: 693,
  statement:
    "Given a positive integer `n`, return `true` if and only if its binary representation alternates - no two adjacent bits are equal, so every `0` sits between `1`s and every `1` between `0`s.",
  example: {
    input: "n = 5",
    output: "true",
    explanation: "5 is 101 in binary: 1 → 0 → 1, every adjacent pair differs.",
  },
  tags: ["Bit Manipulation"],
  approaches: [
    {
      id: "binary-string",
      name: "Binary string scan",
      tagline: "Turn n into its bit string and compare every neighbouring pair.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "bits = bin(n)[2:]",
        "for i in range(len(bits) - 1):",
        "    if bits[i] == bits[i + 1]:",
        "        return False",
        "return True",
      ],
      code: `def has_alternating_bits(n):
    bits = bin(n)[2:]
    for i in range(len(bits) - 1):
        if bits[i] == bits[i + 1]:
            return False
    return True`,
      steps: [
        {
          title: "5 in binary is 101",
          body:
            "`bin(5)` returns `'0b101'`; slicing off the `'0b'` prefix leaves `'101'`.\n\nRead left to right this is the sequence to check: every neighbouring pair must differ.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "bits", chars: true, values: BITS, indexLabels: BIT_LABELS },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "bits", value: "'101'" },
                { name: "pairs", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Set up the scan: i = 0",
          body:
            "The loop visits each adjacent pair: `i` runs from 0 to `len(bits) - 2 = 1`, and the pair under inspection is `bits[i]` with `bits[i + 1]`.\n\nStart with the leftmost pair, indexes 0 and 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "i + 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare: '1' vs '0'",
          body:
            "`bits[0] = '1'` and `bits[1] = '0'` - the two bits differ, so `bits[i] == bits[i + 1]` is `False`.\n\nThe comparison comes first; only an equal pair would trigger the return.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits[0]", value: "'1'" },
                { name: "bits[1]", value: "'0'" },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Differ → advance to i = 1",
          body:
            "The `if` body is skipped and the loop moves on. Now the pair is `bits[1]` and `bits[2]` - the last two bits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i + 1", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compare: '0' vs '1'",
          body:
            "`'0'` and `'1'` differ again, so the `if` stays false. No adjacent pair has been equal so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits[1]", value: "'0'" },
                { name: "bits[2]", value: "'1'" },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No pairs left → return True",
          body:
            "`i` would become 2, but `range(len(bits) - 1)` stops at 1, so the loop ends and every pair has differed: return `True`.\n\nFor contrast, `n = 6` is `'110'` - the first pair `'1' == '1'` would return `False` immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "101 alternates" },
          ],
        },
      ],
    },
    {
      id: "peel-bits",
      name: "Peel bits with divmod",
      tagline: "Strip the lowest bit one at a time and compare it with the bit before it.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "prev = n % 2",
        "n //= 2",
        "while n > 0:",
        "    curr = n % 2",
        "    if curr == prev: return False",
        "    prev = curr",
        "    n //= 2",
        "return True",
      ],
      code: `def has_alternating_bits(n):
    prev = n % 2
    n //= 2
    while n > 0:
        curr = n % 2
        if curr == prev:
            return False
        prev = curr
        n //= 2
    return True`,
      steps: [
        {
          title: "Read the lowest bit: 5 % 2 = 1",
          body:
            "`n % 2` is the rightmost bit. For 5 = `101` that is 1 - the first bit of the pair we will check next.\n\nThe bit is highlighted; `n` itself is not changed yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "active" },
              pointers: [{ name: "bit", index: 2 }],
            },
            { kind: "calc", label: "lowest bit", left: "5", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "prev", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Drop it: 5 // 2 = 2",
          body:
            "Integer division by 2 shifts every bit one place right: `101` becomes `10` (2). The bit we already read is discarded.\n\nLoop invariant from here on: `prev` holds the lowest bit, `n` holds everything above it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited" },
            },
            { kind: "calc", label: "shift right", left: "5", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "active" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next bit: 2 % 2 = 0",
          body:
            "The lowest bit of the remaining number is the middle bit of the original: `2 % 2 = 0`.\n\nCompute it first - the comparison happens in the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", label: "lowest bit", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "curr", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare: 0 vs 1 → differ",
          body:
            "`curr == prev` is `0 == 1` → `False`. Adjacent bits differ, so the function does not return.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "0" },
                { name: "prev", value: "1" },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "prev = 0",
          body: "The current bit becomes the previous bit for the next round.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0", state: "new" },
                { name: "n", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Drop it: 2 // 2 = 1",
          body: "Shift again: `10` becomes `1`. One bit left.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "visited" },
            },
            { kind: "calc", label: "shift right", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "active" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Last bit: 1 % 2 = 1",
          body:
            "`n = 1` is the final bit, and `1 % 2 = 1`. The whole number has been peeled down to its most significant bit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "visited", 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            { kind: "calc", label: "lowest bit", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "curr", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare: 1 vs 0 → differ",
          body:
            "`1 == 0` is `False` again. Every adjacent pair has differed so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 2: "visited", 1: "visited", 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "prev", value: "0" },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "prev = 1",
          body: "Keep the last bit as `prev`, then shift it away.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1", state: "new" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Shift: 1 // 2 = 0 → loop ends",
          body:
            "After the shift `n = 0`, so `while n > 0` fails and the loop exits.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "shift right", left: "1", op: "//", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "All bits were compared against their neighbour and none matched, so the bits alternate. Only one integer and two bits of state were ever held - O(1) space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits of 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "101 · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "xor-shift",
      name: "XOR with the shifted copy",
      tagline: "n ^ (n >> 1) turns every differing neighbour into a 1 - alternating bits give all 1s.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "x = n ^ (n >> 1)        # 1 where a bit differs from its neighbour",
        "# alternating bits make x all 1s: 2^k - 1",
        "return x & (x + 1) == 0 # all 1s shares no 1 with x + 1",
      ],
      code: `def has_alternating_bits(n):
    x = n ^ (n >> 1)
    return x & (x + 1) == 0`,
      steps: [
        {
          title: "Line up n with n >> 1",
          body:
            "Shifting `n` right by one drops its lowest bit, so each bit of `n >> 1` sits directly under its left neighbour in `n`.\n\n5 = `101` and 2 = `010` - the two rows are aligned column by column.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n = 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "n >> 1 = 2",
              chars: true,
              values: ["0", "1", "0"],
              indexLabels: BIT_LABELS,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "n >> 1", value: "2" },
              ],
            },
          ],
        },
        {
          title: "XOR column by column: 5 ^ 2 = 7",
          body:
            "XOR is 1 exactly when the two bits differ: `1^0 = 1`, `0^1 = 1`, `1^0 = 1`.\n\nBecause the rows are neighbours, `x` has a 1 wherever a pair differs - and a 0 wherever a pair is equal.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "x = n ^ (n >> 1)",
              chars: true,
              values: ["1", "1", "1"],
              indexLabels: BIT_LABELS,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "xor", left: "5", op: "^", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "x in binary", value: "111" },
              ],
            },
          ],
        },
        {
          title: "All ones → x = 2³ − 1",
          body:
            "Alternating bits make every column differ, so `x` is a solid run of 1s: `7 = 2³ - 1`.\n\nThe question is now: how do we test 'all ones' with a bit operation? An all-ones number plus one carries into a single 1 above a run of zeros.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "1", "1"],
              indexLabels: BIT_LABELS,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "111 = 7" },
                { name: "2³ − 1", value: "7", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add 1: 7 + 1 = 8",
          body:
            "`0111 + 1 = 1000`: the carry flips every 1 to 0 and sets the next bit. `x + 1` is the bitwise opposite of `x` in exactly those positions.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "x + 1", left: "7", op: "+", right: "1", result: "8" },
            {
              kind: "array",
              label: "x + 1",
              chars: true,
              values: ["1", "0", "0", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0111" },
                { name: "x + 1", value: "1000", state: "new" },
              ],
            },
          ],
        },
        {
          title: "AND: 7 & 8 = 0",
          body:
            "`x & (x + 1)` lines up `0111` with `1000` - no column has a 1 in both, so the result is `0`.\n\nFor an all-ones `x` the AND is always 0. If any neighbouring pair had been equal, `x` would contain a 0, `x + 1` would keep a 1 underneath it, and the AND would be non-zero.",
          pseudoLine: 3,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "A failing case",
            text: "n = 6 = 110 → n >> 1 = 011 → x = 101 = 5. Then x + 1 = 6 and 5 & 6 = 4 ≠ 0, so the test correctly returns False.",
          },
          visual: [
            {
              kind: "array",
              label: "x & (x + 1)",
              chars: true,
              values: ["0", "0", "0", "0"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              label: "and",
              left: "7",
              op: "&",
              right: "8",
              result: "0",
              verdict: "match",
              verdictText: "no column shares a 1 → all bits alternated",
            },
          ],
        },
        {
          title: "Zero → return True",
          body:
            "The expression `x & (x + 1) == 0` is true, so `n = 5` has alternating bits. Two bit operations and no loop - constant time regardless of how many bits `n` has.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "n = 5",
              chars: true,
              values: BITS,
              indexLabels: BIT_LABELS,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
