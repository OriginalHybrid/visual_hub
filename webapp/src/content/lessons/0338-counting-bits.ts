import type { Lesson } from "../../lib/types";

export const countingBits: Lesson = {
  question: 338,
  statement:
    "Given an integer `n`, return an array `ans` of length `n + 1` where `ans[i]` is the number of `1` bits in the binary representation of `i`.",
  example: {
    input: "n = 5",
    output: "[0, 1, 1, 2, 1, 2]",
    explanation: "0, 1, 10, 11, 100, 101 contain 0, 1, 1, 2, 1, 2 one-bits.",
  },
  tags: ["Dynamic Programming", "Bit Manipulation"],
  approaches: [
    {
      id: "peel-bits",
      name: "Count each number's bits",
      tagline: "For every number, peel bits off with & and >> until nothing is left.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "res = []",
        "for i in 0..n:",
        "    x, ones = i, 0",
        "    while x:",
        "        ones += x & 1",
        "        x >>= 1",
        "    res.append(ones)",
        "return res",
      ],
      code: `def count_bits(n):
    res = []
    for i in range(n + 1):
        x, ones = i, 0
        while x:
            ones += x & 1
            x >>= 1
        res.append(ones)
    return res`,
      steps: [
        {
          title: "i = 0: store the empty count",
          body:
            "`x = 0` is all zeros, so the `while x` test fails on its first check and `ones` stays 0.\n\nOnly after that empty count do we store the entry: `res[0] = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              caption: "i walks left to right",
            },
            {
              kind: "array",
              label: "res",
              values: [0, "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "ones", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: one peel → one 1",
          body:
            "`x = 1` is `1` in binary. The lowest bit is `1 & 1 = 1`, so `ones` becomes 1; then `x >> 1 = 0` and the loop stops.\n\nOnly now, with the count finished, do we store `res[1] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "res",
              values: [0, 1, "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x (binary)", value: "1 → 0" },
                { name: "ones", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 10 → one 1",
          body:
            "`x = 2` is `10`. First peel: `2 & 1 = 0` - `ones` stays 0 and `x` becomes 1. Second peel: `1 & 1 = 1` - `ones` becomes 1 and `x` becomes 0.\n\nTwo peels, one 1-bit: `res[2] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "10", op: "&", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x (binary)", value: "10 → 1 → 0" },
                { name: "ones", value: "0 → 0 → 1" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 11 → two 1s",
          body:
            "`x = 3` is `11`. `3 & 1 = 1` → `ones = 1`, `x = 1`. Then `1 & 1 = 1` → `ones = 2`, `x = 0`.\n\nBoth bits were ones, so `res[3] = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "11", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x (binary)", value: "11 → 1 → 0" },
                { name: "ones", value: "0 → 1 → 2" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 100 → one 1",
          body:
            "`x = 4` is `100`. Peel: `4 & 1 = 0` → `ones` 0, `x` 2. Peel: `2 & 1 = 0` → `ones` 0, `x` 1. Peel: `1 & 1 = 1` → `ones` 1, `x` 0.\n\nThree peels for a single 1-bit: `res[4] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "muted" },
            },
            { kind: "calc", left: "100", op: "&", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x (binary)", value: "100 → 10 → 1 → 0" },
                { name: "ones", value: "0 → 0 → 0 → 1" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 101 → two 1s",
          body:
            "`x = 5` is `101`. `5 & 1 = 1` → `ones = 1`, `x = 2`. `2 & 1 = 0` → `ones` stays 1, `x = 1`. `1 & 1 = 1` → `ones = 2`, `x = 0`.\n\nStore `res[5] = 2` - the table is full.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "calc", left: "101", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x (binary)", value: "101 → 10 → 1 → 0" },
                { name: "ones", value: "0 → 1 → 1 → 2" },
              ],
            },
          ],
        },
        {
          title: "Return the whole table",
          body:
            "Every number from 0 to n was peeled down to `x = 0`: `[0, 1, 1, 2, 1, 2]`.\n\nNumber i costs about log₂(i) peels, so all of them together are O(n log n). The next approach counts each bit only once.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Neighbouring numbers share almost all their bits, yet this approach recounts them from scratch for every i.",
          },
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 1, 1, 2, 1, 2]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-halves",
      name: "Reuse the count of i >> 1",
      tagline: "i >> 1 is i without its last bit - and its count is already in the table.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = [0] * (n + 1)",
        "for i in 1..n:",
        "    half = i >> 1",
        "    res[i] = res[half] + (i & 1)",
        "return res",
      ],
      code: `def count_bits(n):
    res = [0] * (n + 1)
    for i in range(1, n + 1):
        half = i >> 1
        res[i] = res[half] + (i & 1)
    return res`,
      steps: [
        {
          title: "res[0] = 0 seeds the table",
          body:
            "`0` has no 1-bits, so `res[0] = 0`. Every other number will be built from a smaller one that is already solved.\n\nThe bridge is `i >> 1`: i with its last bit dropped. That number is smaller than i, so its count is always ready by the time we need it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "res[0]", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 0 + last bit 1",
          body:
            "`half = 1 >> 1 = 0`, and `res[0] = 0`. The bit we dropped was `1 & 1 = 1`.\n\n`0 + 1 = 1` → `res[1] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "calc",
              label: "res[half] + last bit",
              left: "res[0] = 0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "0" },
                { name: "last bit", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 + last bit 0",
          body:
            "`half = 2 >> 1 = 1`, and `res[1] = 1` is already stored. The dropped bit is `2 & 1 = 0`.\n\n`1 + 0 = 1` → `res[2] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "calc",
              label: "res[half] + last bit",
              left: "res[1] = 1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "1" },
                { name: "last bit", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 1 + last bit 1",
          body:
            "`half = 3 >> 1 = 1` → `res[1] = 1`. The dropped bit is `3 & 1 = 1`.\n\n`1 + 1 = 2` → `res[3] = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted", 5: "muted" },
            },
            {
              kind: "calc",
              label: "res[half] + last bit",
              left: "res[1] = 1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "1" },
                { name: "last bit", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 1 + last bit 0",
          body:
            "`half = 4 >> 1 = 2` → `res[2] = 1`. The dropped bit is `4 & 1 = 0`.\n\n`1 + 0 = 1` → `res[4] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "muted" },
            },
            {
              kind: "calc",
              label: "res[half] + last bit",
              left: "res[2] = 1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "last bit", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 5: dropping the last bit",
          body:
            "`5` is `101`. Shifting right deletes the last bit: `5 >> 1 = 2` = `10`.\n\nSo 5 has the 1-bits of 2 plus whatever the deleted bit was - and `res[2] = 1` is already known.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i = 5",
              chars: true,
              values: ["1", "0", "1"],
              states: { 2: "active" },
              caption: "the last bit is about to be dropped",
            },
            {
              kind: "array",
              label: "i >> 1 = 2",
              chars: true,
              values: ["1", "0"],
            },
            { kind: "calc", left: "5", op: ">>", right: "1", result: "2" },
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, "·"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited", 5: "muted" },
            },
          ],
        },
        {
          title: "i = 5: 1 + 1 = 2",
          body:
            "The deleted bit was `5 & 1 = 1`. Add the two known pieces: `res[2] + 1 = 1 + 1 = 2`.\n\nStore `res[5] = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            {
              kind: "calc",
              label: "res[half] + last bit",
              left: "res[2] = 1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "last bit", value: "1" }] },
          ],
        },
        {
          title: "Return [0, 1, 1, 2, 1, 2]",
          body:
            "Each i does one lookup and one addition, so the whole table costs O(n) - no bit is ever recounted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 1, 1, 2, 1, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "lowest-set-bit",
      name: "Drop the lowest set bit",
      tagline: "i & (i - 1) is i with its lowest 1 erased - one lookup plus one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = [0] * (n + 1)",
        "for i in 1..n:",
        "    rest = i & (i - 1)",
        "    res[i] = res[rest] + 1",
        "return res",
      ],
      code: `def count_bits(n):
    res = [0] * (n + 1)
    for i in range(1, n + 1):
        rest = i & (i - 1)
        res[i] = res[rest] + 1
    return res`,
      steps: [
        {
          title: "i & (i - 1) erases the lowest 1",
          body:
            "`i - 1` borrows through the trailing zeros: the lowest 1 flips to 0 and every bit below it flips to 1. ANDing with i keeps only the bits above, so exactly one 1 disappears.\n\n`5` = `101`, `4` = `100`, and `101 & 100 = 100` = 4. The count of 4 is already in the table.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i = 5",
              chars: true,
              values: ["1", "0", "1"],
              states: { 2: "active" },
              caption: "the lowest 1 is the rightmost 1",
            },
            { kind: "array", label: "i - 1 = 4", chars: true, values: ["1", "0", "0"] },
            { kind: "calc", left: "101", op: "&", right: "100", result: "100" },
            { kind: "vars", items: [{ name: "rest", value: "4" }] },
          ],
        },
        {
          title: "i = 1: 1 & 0 = 0",
          body:
            "`1 & 0 = 0`, and `res[0] = 0`. Add one for the erased bit: `res[1] = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "1", op: "&", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "0" },
                { name: "res[rest]", value: "0" },
                { name: "res[1]", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 10 & 01 = 0",
          body:
            "`2` is `10` and `2 - 1` is `01`: the lowest 1 became 0 and the bit below it became 1. `10 & 01 = 00` = 0.\n\n`res[2] = res[0] + 1 = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "10", op: "&", right: "01", result: "00" },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "0" },
                { name: "res[rest]", value: "0" },
                { name: "res[2]", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 11 & 10 = 10",
          body:
            "`3` is `11`, `2` is `10`, so `11 & 10 = 10` = 2. The lowest 1 was erased and the higher one survived.\n\n`res[3] = res[2] + 1 = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "11", op: "&", right: "10", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "2" },
                { name: "res[rest]", value: "1" },
                { name: "res[3]", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 100 & 011 = 0",
          body:
            "`4` is `100`; subtracting 1 turns it into `011`. `100 & 011 = 000` = 0.\n\n`res[4] = res[0] + 1 = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "muted" },
            },
            { kind: "calc", left: "100", op: "&", right: "011", result: "000" },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "0" },
                { name: "res[rest]", value: "0" },
                { name: "res[4]", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 101 & 100 = 100",
          body:
            "`5` is `101`, `4` is `100`, so `101 & 100 = 100` = 4.\n\n`res[5] = res[4] + 1 = 1 + 1 = 2` - the table is complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "calc", left: "101", op: "&", right: "100", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "4" },
                { name: "res[rest]", value: "1" },
                { name: "res[5]", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 1, 1, 2, 1, 2]",
          body:
            "Every i does one AND, one lookup and one addition - O(n) in total. Nothing is recounted: each entry reuses the entry of a number with exactly one fewer 1-bit.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why it is O(n)",
            text: "The AND always clears a bit, so rest < i - the entry we look up is already computed when we need it.",
          },
          visual: [
            {
              kind: "array",
              label: "res",
              values: [0, 1, 1, 2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 1, 1, 2, 1, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
