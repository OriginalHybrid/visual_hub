import type { Lesson } from "../../lib/types";

export const minFlipsToMakeOrEqualToC: Lesson = {
  question: 1318,
  statement:
    "Given three integers `a`, `b` and `c`, a flip changes a single bit of `a` or `b` (0 → 1 or 1 → 0). Return the minimum number of flips needed so that `(a OR b) == c`.",
  example: {
    input: "a = 2, b = 6, c = 5",
    output: "3",
    explanation:
      "2 = 010, 6 = 110, 5 = 101. Bit 0 needs one flip, bit 1 needs two, bit 2 already matches.",
  },
  tags: ["Bit Manipulation"],
  approaches: [
    {
      id: "bit-loop",
      name: "Bit-by-bit loop",
      tagline: "Peel one bit off each number, fix that column, then shift right.",
      time: "O(log max(a, b, c))",
      space: "O(1)",
      pseudocode: [
        "flips = 0",
        "while a or b or c:",
        "    bit_a, bit_b, bit_c = a & 1, b & 1, c & 1",
        "    if (bit_a | bit_b) != bit_c:",
        "        flips += 2 if bit_a and bit_b else 1",
        "    a, b, c = a >> 1, b >> 1, c >> 1",
        "return flips",
      ],
      code: `def min_flips(a, b, c):
    flips = 0
    while a or b or c:
        bit_a, bit_b, bit_c = a & 1, b & 1, c & 1
        if (bit_a | bit_b) != bit_c:
            flips += 2 if bit_a and bit_b else 1
        a, b, c = a >> 1, b >> 1, c >> 1
    return flips`,
      steps: [
        {
          title: "Bits, least significant first",
          body:
            "The loop handles one bit column per round. `a & 1` reads the lowest bit, then `a >> 1` drops it - so the pointer walks from the 1s place to the 2s place and upward.\n\n`flips` starts at 0 and the loop runs while any of the three numbers still has a bit left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              pointers: [{ name: "bit", index: 0 }],
              caption: "index = bit position, least significant first",
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "flips", value: "0" }],
            },
          ],
        },
        {
          title: "Read bit 0 of each",
          body:
            "`bit_a = 2 & 1 = 0`, `bit_b = 6 & 1 = 0`, `bit_c = 5 & 1 = 1`.\n\nThese three bits are all this round looks at - the rest of the numbers is ignored.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bit_a", value: "0" },
                { name: "bit_b", value: "0" },
                { name: "bit_c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compute 0 | 0",
          body:
            "OR is `1` if at least one input is `1`. Both bits are `0`, so `0 | 0 = 0`.\n\nNow compare that with `bit_c = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "compare" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "calc",
              label: "bit_a | bit_b",
              left: "0",
              op: "|",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≠ 1 · c has a 1 here",
            },
          ],
        },
        {
          title: "Mismatch · one flip needed",
          body:
            "`(0 | 0) != 1`, so this column is wrong. To make the OR equal 1, flip exactly one of `a` or `b` from 0 to 1 - either choice works.\n\nSince the two bits are not both 1, the cost is `1`: `flips = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "both bits 1?", value: "no", state: "muted" },
                { name: "flips", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift right to bit 1",
          body:
            "`a, b, c = 2 >> 1, 6 >> 1, 5 >> 1` gives `1, 3, 2`. The lowest bit is discarded and the pointer moves to the next column.\n\nThe arrays keep the original bits - the pointer shows which column the current values expose.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "visited" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "visited" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "visited" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "3" },
                { name: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Read bit 1 of each",
          body:
            "`bit_a = 1 & 1 = 1`, `bit_b = 3 & 1 = 1`, `bit_c = 2 & 1 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bit_a", value: "1" },
                { name: "bit_b", value: "1" },
                { name: "bit_c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute 1 | 1",
          body:
            "At least one input is 1, so `1 | 1 = 1`.\n\nBut `bit_c = 0`: the OR is 1 where `c` wants 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "calc",
              label: "bit_a | bit_b",
              left: "1",
              op: "|",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "1 ≠ 0 · c has a 0 here",
            },
          ],
        },
        {
          title: "Both bits are 1 → two flips",
          body:
            "Clearing a single bit is not enough: if only `a` is flipped, `b` is still 1 and the OR stays 1. Both bits must become 0, so this column costs `2`.\n\n`flips = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "both bits 1?", value: "yes", state: "found" },
                { name: "flips", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift right to bit 2",
          body:
            "Shift again: `a, b, c = 0, 1, 1`. Only `b` and `c` still have a bit left, so the loop continues.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "bit", index: 2 }],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "bit", index: 2 }],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "bit", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "b", value: "1" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 | 1 = 1 matches c",
          body:
            "`bit_a = 0`, `bit_b = 1`, `bit_c = 1`, and `0 | 1 = 1` equals `bit_c`.\n\nNo mismatch, so nothing is added: `flips` stays 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "bit_a | bit_b",
              left: "0",
              op: "|",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 = 1 · nothing to flip",
            },
            {
              kind: "vars",
              items: [{ name: "flips", value: "3" }],
            },
          ],
        },
        {
          title: "All bits done → return 3",
          body:
            "One more shift leaves `a = b = c = 0`, so the loop ends and `flips = 3` is returned.\n\nEvery bit column was visited once - the work is proportional to the number of bits.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "1 + 2 + 0 flips across the three bit columns" },
          ],
        },
      ],
    },
    {
      id: "mask-cases",
      name: "Mask case analysis",
      tagline: "Separate the bad bits into three masks: c=1 with both 0, c=0 with both 1, c=0 with one 1.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "need_one = c & ~(a | b)",
        "both_one = a & b & ~c",
        "one_one = (a ^ b) & ~c",
        "total = popcount(need_one) + 2 * popcount(both_one)",
        "return total + popcount(one_one)",
      ],
      code: `def min_flips(a, b, c):
    need_one = c & ~(a | b)      # c=1, both 0: flip one bit
    both_one = a & b & ~c        # c=0, both 1: flip two bits
    one_one = (a ^ b) & ~c       # c=0, one is 1: flip one bit
    total = bin(need_one).count("1") + 2 * bin(both_one).count("1")
    return total + bin(one_one).count("1")`,
      steps: [
        {
          title: "Group the bad bits by c",
          body:
            "For each bit column, compare `a bit OR b bit` with `c bit`. There are only three ways to disagree:\n\n`c = 1` but both are 0 (flip one up), `c = 0` but both are 1 (flip both down), `c = 0` but exactly one is 1 (flip that one down). Each mask below collects one case, and `bin(x).count('1')` counts its bits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Compute a | b = 6",
          body:
            "First build the OR of the two numbers: `2 | 6 = 6`, i.e. `110₂`.\n\n`need_one` asks where the OR is 0 while `c` wants 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "a | b", left: "2", op: "|", right: "6", result: "6" },
            {
              kind: "array",
              label: "a | b = 6",
              values: [0, 1, 1],
              states: { 1: "active", 2: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "need_one = 5 & ~6 = 1",
          body:
            "Within the bits we care about, `~110₂` acts like `001₂`. So `need_one = 101₂ & 001₂ = 001₂ = 1`.\n\nOne bit needs a 0 → 1 flip: `1` flip for this case. (Python's `~` gives a negative number, but ANDing with `c` keeps only real bits.)",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Masks do the bookkeeping",
            text: "A bitwise AND keeps only positions where both operands have a 1 - that is exactly what a mask is for.",
          },
          visual: [
            { kind: "calc", label: "c & ~(a | b)", left: "5", op: "&", right: "1", result: "1" },
            {
              kind: "array",
              label: "need_one",
              values: [0, 0, 1],
              states: { 0: "found" },
              indexLabels: [0, 1, 2],
              caption: "bit 0: c wants 1, both a and b are 0",
            },
            {
              kind: "vars",
              items: [
                { name: "need_one", value: "001₂" },
                { name: "flips", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute a & b = 2",
          body:
            "Now the opposite case: `c = 0` but the OR is 1. If both `a` and `b` have a 1, both must be cleared.\n\n`a & b = 2 & 6 = 2`, i.e. `010₂` - only bit 1 is set in both numbers.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "a & b", left: "2", op: "&", right: "6", result: "2" },
            {
              kind: "array",
              label: "a & b = 2",
              values: [0, 1, 0],
              states: { 1: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "both_one = 2 & ~5 = 2",
          body:
            "Keep only those bits where `c` is 0: `~101₂` acts like `010₂` here, so `both_one = 010₂ & 010₂ = 010₂ = 2`.\n\nOne bit has both sides set → `2` flips for this case.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "a & b & ~c", left: "2", op: "&", right: "2", result: "2" },
            {
              kind: "array",
              label: "both_one",
              values: [0, 1, 0],
              states: { 1: "found" },
              indexLabels: [0, 1, 2],
              caption: "bit 1: c wants 0, but a and b are both 1",
            },
            {
              kind: "vars",
              items: [
                { name: "both_one", value: "010₂" },
                { name: "flips", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute a ^ b = 4",
          body:
            "The last case: `c = 0` and exactly one of `a`, `b` is 1. XOR marks bits where the two differ: `2 ^ 6 = 4`, i.e. `100₂`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "a ^ b", left: "2", op: "^", right: "6", result: "4" },
            {
              kind: "array",
              label: "a ^ b = 4",
              values: [0, 0, 1],
              states: { 2: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "one_one = 4 & ~5 = 0",
          body:
            "Bit 2 differs, but `c` is 1 there - the OR already matches, so nothing is wrong. Masking with `~c` removes it: `100₂ & 010₂ = 000₂`.\n\nNo bits left → `0` flips for this case.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "(a ^ b) & ~c", left: "4", op: "&", right: "2", result: "0" },
            {
              kind: "array",
              label: "one_one",
              values: [0, 0, 0],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "one_one", value: "000₂" },
                { name: "flips", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Total = 1 + 2 = 3",
          body:
            "Add the three cases: `1 + 2 × 1 = 3`, then add the last one: `3 + 0 = 3`.\n\nEach mask is computed with a handful of bitwise operations, independent of the number size.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3", state: "found" },
                { name: "one_one bits", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 3 + 0 = 3",
          body:
            "The final line adds the last mask's bits and returns `3`.\n\nAll three cases were counted exactly once - no bit is fixed twice or missed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "return", left: "3", op: "+", right: "0", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "popcount-formula",
      name: "Popcount formula",
      tagline: "Count the disagreements with XOR, then add one extra for every bit where both inputs are 1.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "diff = (a | b) ^ c",
        "extra = a & b & ~c",
        "return popcount(diff) + popcount(extra)",
      ],
      code: `def min_flips(a, b, c):
    diff = (a | b) ^ c
    extra = a & b & ~c
    return bin(diff).count("1") + bin(extra).count("1")`,
      steps: [
        {
          title: "Compute a | b = 6",
          body:
            "Start with the OR the bits currently produce: `2 | 6 = 6`, i.e. `110₂`.\n\nWe want it to equal `c = 101₂`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "a | b", left: "2", op: "|", right: "6", result: "6" },
            {
              kind: "array",
              label: "a | b",
              values: [0, 1, 1],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "diff = 6 ^ 5 = 3",
          body:
            "XOR keeps exactly the bits that differ: `110₂ ^ 101₂ = 011₂ = 3`.\n\nEach set bit is a column where the OR and `c` disagree - at least one flip is needed there. `popcount(3) = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "diff", left: "6", op: "^", right: "5", result: "3" },
            {
              kind: "array",
              label: "diff = 3",
              values: [1, 1, 0],
              states: { 0: "found", 1: "found" },
              indexLabels: [0, 1, 2],
              caption: "bits 0 and 1 disagree",
            },
            {
              kind: "vars",
              items: [{ name: "popcount(diff)", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "One diff bit can hide a second flip",
          body:
            "Look at bit 1: `a = 1`, `b = 1`, `c = 0`. XOR counted this column once, but clearing the OR requires clearing *both* inputs - that is 2 flips, not 1.\n\nSo `diff` is a lower bound, and `a & b & ~c` counts the columns that need the extra flip.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "a = 2",
              values: [0, 1, 0],
              states: { 1: "compare" },
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "b = 6",
              values: [0, 1, 1],
              states: { 1: "compare" },
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "c = 5",
              values: [1, 0, 1],
              states: { 1: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Compute a & b = 2",
          body:
            "`a & b` keeps bits that are 1 in both numbers: `010₂ & 110₂ = 010₂ = 2`.\n\nOnly bit 1 qualifies.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "a & b", left: "2", op: "&", right: "6", result: "2" },
            {
              kind: "array",
              label: "a & b = 2",
              values: [0, 1, 0],
              states: { 1: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "extra = 2 & ~5 = 2",
          body:
            "Mask out columns where `c` is 1 (they are already fine): `~101₂` acts like `010₂` for these bits, so `extra = 010₂ & 010₂ = 010₂ = 2`.\n\n`popcount(2) = 1` - exactly one column needs the second flip.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "a & b & ~c", left: "2", op: "&", right: "2", result: "2" },
            {
              kind: "array",
              label: "extra = 2",
              values: [0, 1, 0],
              states: { 1: "found" },
              indexLabels: [0, 1, 2],
            },
            {
              kind: "vars",
              items: [{ name: "popcount(extra)", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Total = 2 + 1 = 3",
          body:
            "`popcount(diff) + popcount(extra) = 2 + 1 = 3`.\n\nThe first term pays one flip per disagreeing column; the second pays the missing flip wherever both inputs were 1 under a 0 in `c`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "answer", left: "2", op: "+", right: "1", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
