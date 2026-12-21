import type { Lesson } from "../../lib/types";

export const convertNumberToHexadecimal: Lesson = {
  question: 405,
  statement:
    "Given an integer `num`, return a string with its lowercase hexadecimal representation. Negative numbers are read as 32-bit two's complement, so `-1` becomes `\"ffffffff\"`.",
  example: {
    input: "num = 26",
    output: '"1a"',
    explanation: "26 = 1·16 + 10, and 10 is the hex digit a.",
  },
  tags: ["Math", "Bit Manipulation", "String"],
  approaches: [
    {
      id: "builtin-hex",
      name: "Built-in hex()",
      tagline: "Mask to 32 unsigned bits, let hex() do the conversion, drop the 0x prefix.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "unsigned = num & 0xFFFFFFFF    # two's complement",
        'return hex(unsigned)[2:]      # drop the "0x" prefix',
      ],
      code: `def to_hex(num):
    unsigned = num & 0xFFFFFFFF   # two's complement
    return hex(unsigned)[2:]     # drop the "0x" prefix`,
      steps: [
        {
          title: "Mask 26 to 32 unsigned bits",
          body:
            "Hex output is unsigned, 32-bit. `26 & 0xFFFFFFFF = 26` - the mask changes nothing here because 26 already fits in 32 bits.\n\nOn negative numbers the very same mask performs the two's complement conversion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "keep the low 32 bits",
              left: "26",
              op: "&",
              right: "0xFFFFFFFF",
              result: "26",
              verdictText: "26 already fits",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "26" },
                { name: "unsigned", value: "26", state: "new" },
              ],
            },
          ],
        },
        {
          title: "hex(26) writes 0x1a",
          body:
            "`hex()` converts to base 16 and tags a `0x` prefix. 26 = 16 + 10, so the two digits are `1` and `a`.\n\nThe slice `[2:]` throws the prefix away.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "hex digits of 26",
              chars: true,
              values: ["1", "a"],
              indexLabels: ["16s", "1s"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "hex(26)", value: '"0x1a"' }] },
            { kind: "calc", left: '"0x1a"', op: "→", right: "without 0x", result: '"1a"' },
          ],
        },
        {
          title: "-1 becomes ffffffff",
          body:
            "In two's complement, -1 is 32 one-bits. `-1 & 0xFFFFFFFF = 4294967295`, which `hex()` writes as `0xffffffff` - eight f's, one per nibble.\n\nEvery negative input is handled by this single mask.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "-1",
              op: "&",
              right: "0xFFFFFFFF",
              result: "4294967295",
              verdictText: "all 32 bits set",
            },
            {
              kind: "vars",
              items: [
                { name: "hex(...)", value: '"0xffffffff"' },
                { name: "after [2:]", value: '"ffffffff"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1a",
          body:
            "For `num = 26` the function returns `1a`. Zero is the only input that yields a single digit: `hex(0) = '0x0'` → `'0'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "1a", sub: "hex(26 & 0xFFFFFFFF)[2:]" }],
        },
      ],
    },
    {
      id: "repeated-division",
      name: "Repeated division",
      tagline: "Divide by 16 over and over, collect the remainders as digits, then reverse.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'if num == 0: return "0"',
        "num = num & 0xFFFFFFFF      # two's complement",
        'digits = "0123456789abcdef"',
        "result = []",
        "while num > 0:",
        "    num, rem = divmod(num, 16)",
        "    result.append(digits[rem])",
        'return "".join(reversed(result))',
      ],
      code: `def to_hex(num):
    if num == 0:
        return "0"
    num &= 0xFFFFFFFF          # two's complement
    digits = "0123456789abcdef"
    result = []
    while num > 0:
        num, rem = divmod(num, 16)
        result.append(digits[rem])
    return "".join(reversed(result))`,
      steps: [
        {
          title: "Skip the zero check, mask 26",
          body:
            "`num = 26` is not 0, so the early return is skipped. The mask keeps the value in 32 bits: `26 & 0xFFFFFFFF = 26`.\n\n`digits` is the lookup table from a remainder (0-15) to one hex character.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "26", op: "&", right: "0xFFFFFFFF", result: "26" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "26" },
                { name: "remaining digits", value: "8" },
              ],
            },
          ],
        },
        {
          title: "26 ÷ 16 = 1 remainder 10",
          body:
            "`divmod(26, 16)` returns both parts at once: quotient 1, remainder 10. The quotient becomes the next `num`; the remainder picks the digit.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "26",
              op: "÷",
              right: "16",
              result: "1 r 10",
              verdictText: "quotient 1 · remainder 10",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "26" },
                { name: "next num", value: "1" },
                { name: "rem", value: "10", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Remainder 10 → digit a",
          body:
            "`digits[10]` is `a`. Append it: `result = ['a']`.\n\nRemainders come out least-significant first, so this `a` will end up as the last character.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "digits", entries: [{ key: "10", value: "a", state: "found" }] },
            { kind: "array", label: "result", values: ["a"], states: { 0: "active" } },
          ],
        },
        {
          title: "1 ÷ 16 = 0 remainder 1",
          body:
            "Divide the quotient again: `divmod(1, 16) = (0, 1)`. A quotient of 0 means the loop is about to stop.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "÷",
              right: "16",
              result: "0 r 1",
              verdictText: "quotient 0 · remainder 1",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "next num", value: "0" },
                { name: "rem", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Remainder 1 → digit 1",
          body: "`digits[1]` is `1`. Append: `result = ['a', '1']`.\n\n`num` is now 0, so the while loop exits.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "digits", entries: [{ key: "1", value: "1", state: "found" }] },
            { kind: "array", label: "result", values: ["a", "1"], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "num", value: "0" }] },
          ],
        },
        {
          title: "Reverse → 1a",
          body:
            "The digits were collected backwards, so join them reversed: `1a`.\n\nEach division removes one hex digit - at most 8 of them for a 32-bit value.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["1", "a"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "1a", sub: "26 = 0x1a" },
          ],
        },
      ],
    },
    {
      id: "nibble-extraction",
      name: "Nibble extraction",
      tagline: "Peel off the lowest 4 bits, look up the digit, shift right - at most 8 rounds.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'if num == 0: return "0"',
        'digits = "0123456789abcdef"',
        "result = []",
        "while num != 0 and len(result) < 8:",
        "    nibble = num & 15",
        "    result.append(digits[nibble])",
        "    num >>= 4",
        'return "".join(reversed(result))',
      ],
      code: `def to_hex(num):
    if num == 0:
        return "0"
    digits = "0123456789abcdef"
    result = []
    while num and len(result) < 8:
        nibble = num & 15
        result.append(digits[nibble])
        num >>= 4
    return "".join(reversed(result))`,
      steps: [
        {
          title: "One hex digit is four bits",
          body:
            "26 is `11010` in binary. Split it from the right into nibbles: `1010` (10) and `1`.\n\nSo `num & 15` peels the lowest nibble and `num >>= 4` drops it - the loop just repeats until nothing is left.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "26 in binary",
              chars: true,
              values: ["1", "1", "0", "1", "0"],
              indexLabels: [16, 8, 4, 2, 1],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "the last four bits are the low nibble: 1010 = 10",
            },
          ],
        },
        {
          title: "26 & 15 = 10",
          body: "`15` is `1111` - a mask that keeps exactly the last four bits: `11010 & 01111 = 01010 = 10`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "calc", left: "26", op: "&", right: "15", result: "10", verdictText: "low nibble" }],
        },
        {
          title: "10 is digit a",
          body: "`digits[10] = 'a'`. Append it - least significant nibble first, as always.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "digits", entries: [{ key: "10", value: "a", state: "found" }] },
            { kind: "array", label: "result", values: ["a"], states: { 0: "active" } },
          ],
        },
        {
          title: "26 >> 4 = 1",
          body: "Shift right four bits: `11010 >> 4 = 1`. The nibble we just converted is gone; only the high nibble remains.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "26", op: ">>", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "num", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 & 15 = 1",
          body: "Second round: the lowest nibble of 1 is 1 itself.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "calc", left: "1", op: "&", right: "15", result: "1" }],
        },
        {
          title: "1 is digit 1",
          body: "`digits[1] = '1'` → append. `result` now holds `['a', '1']`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "digits", entries: [{ key: "1", value: "1", state: "found" }] },
            { kind: "array", label: "result", values: ["a", "1"], states: { 1: "active" } },
          ],
        },
        {
          title: "1 >> 4 = 0 → loop ends",
          body:
            "The shift empties `num`, so `while num and ...` stops.\n\nOn `-1` the shift is arithmetic: `-1 >> 4` stays `-1`, and `-1 & 15 = 15` keeps giving `f` until the 8-digit cap ends it - that is how `ffffffff` is produced.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: ">>", right: "4", result: "0", verdictText: "nothing left" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0", state: "muted" },
                { name: "len(result)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Reverse → 1a",
          body: "`['a', '1']` reversed is `1a`. At most 8 rounds of O(1) work - the optimal bit-twiddling solution.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["1", "a"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "1a", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
