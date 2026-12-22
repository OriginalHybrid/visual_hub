import type { Lesson } from "../../lib/types";

export const concatenationOfConsecutiveBinaryNumbers: Lesson = {
  question: 1680,
  statement:
    "Given an integer `n`, return the decimal value of the binary string formed by concatenating the binary representations of `1` to `n` in order, modulo `10⁹ + 7`.",
  example: {
    input: "n = 3",
    output: "27",
    explanation: "1 | 10 | 11 = 11011 in binary, and 11011₂ = 27.",
  },
  tags: ["Math", "Bit Manipulation"],
  approaches: [
    {
      id: "build-string",
      name: "Build the binary string",
      tagline: "Glue every binary representation together, then convert once.",
      time: "O(n log n)",
      space: "O(n log n)",
      pseudocode: [
        's = ""',
        "for i from 1 to n:",
        "    s += binary(i)",
        "return int(s, 2) % (10^9 + 7)",
      ],
      code: `def concatenated_binary(n):
    s = ""
    for i in range(1, n + 1):
        s += bin(i)[2:]
    return int(s, 2) % (10**9 + 7)`,
      steps: [
        {
          title: "Start with an empty string",
          body:
            "The most literal reading of the problem: build the concatenated string, then convert it.\n\n`bin(i)[2:]` is the binary of `i` without the `0b` prefix.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [],
              chars: true,
              caption: "empty for now",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "i = 1 → append 1",
          body:
            "`bin(1)[2:]` is `\"1\"`, so `s` becomes `\"1\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1"],
              chars: true,
              states: { 0: "found" },
              caption: "1",
            },
          ],
        },
        {
          title: "i = 2 → append 10",
          body:
            "`bin(2)[2:]` is `\"10\"`, appended to the existing `\"1\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0"],
              chars: true,
              caption: "1 | 10",
            },
          ],
        },
        {
          title: "i = 3 → append 11",
          body:
            "`bin(3)[2:]` is `\"11\"`. The loop is done and the full string is `11011`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1", "1"],
              chars: true,
              caption: "1 | 10 | 11",
            },
          ],
        },
        {
          title: "Convert 11011₂ to decimal",
          body:
            "Read the bits with their place values: `16 + 8 + 0 + 2 + 1 = 27`.\n\nPython's `int(s, 2)` does exactly this scan.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of s",
              values: ["1", "1", "0", "1", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
              indexLabels: [16, 8, 4, 2, 1],
              caption: "place values double from right to left",
            },
            {
              kind: "calc",
              label: "binary → decimal",
              left: "11011",
              op: "→",
              right: "base 10",
              result: "27",
            },
          ],
        },
        {
          title: "Apply the modulus",
          body:
            "`27 % (10⁹ + 7) = 27` - the modulus only bites for large `n`.\n\nThe string grows to about `n log n` bits, so this approach is convenient but not cheap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "27", op: "%", right: "10⁹ + 7", result: "27" },
            { kind: "answer", label: "return", value: "27", sub: "n = 3 · 11011₂" },
          ],
        },
      ],
    },
    {
      id: "shift-by-bit-length",
      name: "Shift by bit length",
      tagline: "Appending i is just: shift the result left by i's bit count, then add i.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10^9 + 7",
        "result = 0",
        "for i from 1 to n:",
        "    b = bit length of i",
        "    result = (result << b) + i",
        "    result %= MOD",
        "return result",
      ],
      code: `def concatenated_binary(n):
    MOD = 10**9 + 7
    result = 0
    for i in range(1, n + 1):
        b = i.bit_length()
        result = (result << b) + i
        result %= MOD
    return result`,
      steps: [
        {
          title: "Start with result = 0",
          body:
            "No string this time - `result` holds the decimal value of everything concatenated so far.\n\nAppending `i` in binary means making room for its bits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "MOD", value: "10⁹ + 7" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1 has 1 bit",
          body:
            "`i.bit_length()` counts the bits of `i`: `1` is `1` in binary, so `b = 1`.\n\nThe result currently holds 0 bits of information.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i = 1",
              values: ["1"],
              chars: true,
              caption: "binary of 1",
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "1" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Append 1: 0 << 1, then + 1",
          body:
            "`0 << 1 = 0` makes one empty bit slot, then adding `i = 1` fills it: `0 + 1 = 1`.\n\nThis is literally appending `1` to the result's binary representation.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "after shifting: 0, then add i",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "array", label: "result bits", values: ["1"], chars: true },
          ],
        },
        {
          title: "i = 2 has 2 bits",
          body:
            "`2` is `10` in binary, so `b = 2`.\n\n`result` is 1 (bits `1`).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i = 2",
              values: ["1", "0"],
              chars: true,
              caption: "binary of 2",
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "2" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Append 10: 1 << 2, then + 2",
          body:
            "`1 << 2 = 4` opens two slots, and `4 + 2 = 6` fills them with `10`.\n\nCheck: `6` is `110₂` - the old `1` followed by `10`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "1 << 2 = 4, then + 2",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
            },
            { kind: "array", label: "result bits", values: ["1", "1", "0"], chars: true },
          ],
        },
        {
          title: "i = 3 has 2 bits",
          body:
            "`3` is `11`, still `b = 2`.\n\n`result` is 6 (bits `110`).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i = 3",
              values: ["1", "1"],
              chars: true,
              caption: "binary of 3",
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "2" },
                { name: "result", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Append 11: 6 << 2, then + 3",
          body:
            "`6 << 2 = 24` and `24 + 3 = 27`.\n\n`27` is `11011₂` - exactly `1 | 10 | 11`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "6 << 2 = 24, then + 3",
              left: "24",
              op: "+",
              right: "3",
              result: "27",
            },
            { kind: "array", label: "result bits", values: ["1", "1", "0", "1", "1"], chars: true },
          ],
        },
        {
          title: "Mod after every step",
          body:
            "`27 % (10⁹ + 7) = 27`. Taking the modulus each iteration keeps `result` small even when `n` is huge.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "27", op: "%", right: "10⁹ + 7", result: "27" },
            { kind: "vars", items: [{ name: "result", value: "27", state: "found" }] },
          ],
        },
        {
          title: "Return 27",
          body:
            "One pass, constant extra space - only the bit length of the current `i` is inspected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "27", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "track-bit-length",
      name: "Track the bit length",
      tagline: "The bit count only grows at powers of two - so bump it when i & (i - 1) is 0.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10^9 + 7",
        "result = 0",
        "length = 0",
        "for i from 1 to n:",
        "    if i & (i - 1) == 0:      # i is a power of two",
        "        length += 1",
        "    result = (result << length) + i",
        "    result %= MOD",
        "return result",
      ],
      code: `def concatenated_binary(n):
    MOD = 10**9 + 7
    result = 0
    length = 0
    for i in range(1, n + 1):
        if i & (i - 1) == 0:
            length += 1
        result = (result << length) + i
        result %= MOD
    return result`,
      steps: [
        {
          title: "Track the bit count yourself",
          body:
            "`i.bit_length()` is already fast, but there is an even cheaper idea: the number of bits only increases when `i` is a power of two.\n\nSo keep `length` and update it at exactly those moments.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: test 1 & 0",
          body:
            "`i & (i - 1)` clears the lowest set bit. For `i = 1`: `1 & 0 = 0`.\n\nZero means `i` was a power of two - exactly the case where the bit count grows.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "i = 1",
              values: ["1"],
              chars: true,
              caption: "binary of 1",
            },
            { kind: "calc", label: "i & (i − 1)", left: "1", op: "&", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "length", value: "0" }] },
          ],
        },
        {
          title: "Power of two → length = 1",
          body:
            "The test was 0, so `length` grows from 0 to 1.\n\nEvery `i` with `b` bits is now shifted by exactly `b`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "length", value: "0 → 1", state: "new" }],
            },
          ],
        },
        {
          title: "Append 1: 0 << 1, then + 1",
          body:
            "`0 << 1 = 0`, then `0 + 1 = 1`.\n\n`result` is `1` in binary.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "result bits", values: ["1"], chars: true },
          ],
        },
        {
          title: "i = 2: test 2 & 1",
          body:
            "`2 & 1 = 0` - another power of two (bits went from `1` to `10`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "i = 2",
              values: ["1", "0"],
              chars: true,
              caption: "binary of 2",
            },
            { kind: "calc", label: "i & (i − 1)", left: "2", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "length", value: "1" }] },
          ],
        },
        {
          title: "Power of two → length = 2",
          body: "`length` becomes 2, matching `10`'s two bits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "length", value: "1 → 2", state: "new" }],
            },
          ],
        },
        {
          title: "Append 10: 1 << 2, then + 2",
          body:
            "`1 << 2 = 4` and `4 + 2 = 6` - bits `110`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "array", label: "result bits", values: ["1", "1", "0"], chars: true },
          ],
        },
        {
          title: "i = 3: test 3 & 2",
          body:
            "`3 & 2 = 2`, not zero - 3 is not a power of two, so `length` stays 2.\n\n`11` has two bits, same as `10`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "i = 3",
              values: ["1", "1"],
              chars: true,
              caption: "binary of 3",
            },
            { kind: "calc", label: "i & (i − 1)", left: "3", op: "&", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Append 11: 6 << 2, then + 3",
          body:
            "`6 << 2 = 24` and `24 + 3 = 27` - bits `11011`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "24", op: "+", right: "3", result: "27" },
            { kind: "array", label: "result bits", values: ["1", "1", "0", "1", "1"], chars: true },
          ],
        },
        {
          title: "Mod → 27",
          body: "`27 % (10⁹ + 7) = 27`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "27", op: "%", right: "10⁹ + 7", result: "27" },
            { kind: "vars", items: [{ name: "result", value: "27", state: "found" }] },
          ],
        },
        {
          title: "Return 27",
          body:
            "Same answer with one integer of state instead of the whole string.\n\nEach `i` is shifted by its exact bit count, so the concatenation is built arithmetically.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "27", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
