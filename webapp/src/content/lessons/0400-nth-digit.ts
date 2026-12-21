import type { Lesson } from "../../lib/types";

export const nthDigit: Lesson = {
  question: 400,
  statement:
    "Given an integer `n`, return the `n`-th digit of the infinite sequence `123456789101112...` formed by writing the positive integers in order. `n` is 1-indexed and may be as large as `2³¹ − 1`.",
  example: {
    input: "n = 11",
    output: "0",
    explanation:
      "1..9 contribute 9 digits, then 10 and 11 follow: the 10th digit is 1 and the 11th is the 0 of 10.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "build-the-string",
      name: "Build the string",
      tagline: "Concatenate 1, 2, 3, ... until you have n characters, then index.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'digits, num = "", 1',
        "while len(digits) < n:",
        "    digits += str(num)",
        "    num += 1",
        "return int(digits[n-1])",
      ],
      code: `def find_nth_digit(n):
    digits = ""
    num = 1
    while len(digits) < n:
        digits += str(num)
        num += 1
    return int(digits[n - 1])`,
      steps: [
        {
          title: "Start: no digits yet",
          body:
            "`digits` will hold the sequence and `num` is the next number to write. Right now `digits = \"\"` and `num = 1`, and we still need 11 digits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "digits", value: '""' },
                { name: "num", value: "1" },
                { name: "len(digits)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 < 11 → enter the loop",
          body:
            "The loop condition compares what we have with what we need: `len(digits) < n` → `0 < 11` is true, so we append the next number.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "11",
              result: "true",
              verdict: "too-small",
              verdictText: "not enough digits yet",
            },
            { kind: "vars", items: [{ name: "num", value: "1" }] },
          ],
        },
        {
          title: 'Write 1 → digits = "1"',
          body:
            "`digits += str(num)` appends `\"1\"` and `num` becomes 2. Length 1 - still far from 11, so the loop repeats for 2, 3, ... 9.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1"],
              indexLabels: [1],
              states: { 0: "active" },
              caption: "the small number under a cell is its position in the sequence",
            },
            { kind: "vars", items: [{ name: "len(digits)", value: "1" }, { name: "num", value: "2" }] },
          ],
        },
        {
          title: "After 1..9: 9 < 11 → keep going",
          body:
            "Nine one-digit numbers contribute exactly 9 characters: `digits = \"123456789\"` and `num = 10`.\n\nCompare 9 with 11 - still short, so the loop continues and will now write two-digit numbers.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
              },
            },
            {
              kind: "calc",
              left: "9",
              op: "<",
              right: "11",
              result: "true",
              verdict: "too-small",
              verdictText: "append another number",
            },
          ],
        },
        {
          title: "Write 10: 9 + 2 = 11",
          body:
            "Appending `\"10\"` adds two characters: `9 + 2 = 11`. Now `digits = \"12345678910\"` has exactly 11 characters and `num` becomes 11.\n\nThe length can jump past `n` (we always append whole numbers) - here it lands exactly on 11, which is fine because we only index inside the string.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "2",
              result: "11",
              verdict: "match",
              verdictText: "reached n = 11",
            },
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "1", "0"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 9: "visited", 10: "active" },
            },
          ],
        },
        {
          title: "11 < 11 is false → stop",
          body:
            "The condition is strict (`<`), so `11 < 11` fails and the loop exits. We have enough digits - appending 11 would overshoot.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "11", op: "<", right: "11", result: "false" },
            { kind: "vars", items: [{ name: "len(digits)", value: "11" }, { name: "n", value: "11" }] },
          ],
        },
        {
          title: 'Return digits[10] = "0"',
          body:
            "Index `n - 1 = 10` (the sequence is 1-indexed, arrays are not): the 11th character is `\"0\"`. `int(\"0\")` is 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "1", "0"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 10: "found" },
              pointers: [{ name: "n = 11", index: 10, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "0", sub: 'int("0")' },
          ],
        },
      ],
    },
    {
      id: "digit-blocks",
      name: "Digit blocks",
      tagline: "Count digits block by block (9, 180, 2700, ...), skip whole blocks, then do one division.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "length, count = 1, 9      # block of 1-digit numbers",
        "while n > length * count:",
        "    n -= length * count",
        "    length += 1",
        "    count *= 10",
        "num = 10^(length-1) + (n-1) // length",
        "return digit (n-1) % length of str(num)",
      ],
      code: `def find_nth_digit(n):
    length, count = 1, 9
    while n > length * count:
        n -= length * count
        length += 1
        count *= 10
    num = 10 ** (length - 1) + (n - 1) // length
    return int(str(num)[(n - 1) % length])`,
      steps: [
        {
          title: "Start with the one-digit block",
          body:
            "There are 9 one-digit numbers (1..9), 90 two-digit numbers (10..99), 900 three-digit ones, and so on. `length` is the digit count of the current block, `count` how many numbers it holds: `length, count = 1, 9`.\n\nWe need the 11th digit overall.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "length", value: "1" },
                { name: "count", value: "9" },
              ],
            },
            {
              kind: "hash",
              label: "blocks",
              entries: [{ key: "length 1", value: "numbers 1..9 · 9 of them", state: "active" }],
            },
          ],
        },
        {
          title: "This block holds 1 × 9 = 9 digits",
          body:
            "Before comparing anything, compute the block's size: each of the 9 numbers has 1 digit, so `length × count = 1 × 9 = 9` digits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "calc", left: "1", op: "×", right: "9", result: "9", verdictText: "digits in this block" }],
        },
        {
          title: "11 > 9 → skip it: n = 11 − 9 = 2",
          body:
            "The 11th digit lies past the first 9, so remove this whole block from `n`: `11 − 9 = 2`. Then move on: two-digit numbers, `length = 2` and `count = 90`.\n\n`n = 2` now means “the 2nd digit of the two-digit block”.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "11",
              op: "−",
              right: "9",
              result: "2",
              verdict: "too-big",
              verdictText: "n was beyond the block",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "active" },
                { name: "length", value: "2" },
                { name: "count", value: "90" },
              ],
            },
          ],
        },
        {
          title: "Two-digit block: 2 × 90 = 180 digits",
          body:
            "90 numbers (10..99) × 2 digits = 180 digits in this block - far more than the 2 digits we still need.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "90", result: "180", verdictText: "digits in this block" },
            {
              kind: "hash",
              label: "blocks",
              entries: [
                { key: "length 1", value: "numbers 1..9 · 9 of them", state: "muted" },
                { key: "length 2", value: "numbers 10..99 · 90 of them", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 > 180 is false → the digit is here",
          body:
            "Compare `n` with the block size: `2 > 180` is false, so the wanted digit is inside the two-digit block and the loop stops with `length = 2`, `n = 2`.\n\nThe block starts `10111213...` - the 2nd character is already the `0` of 10.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "180",
              result: "false",
              verdictText: "stop - n fits in this block",
            },
            {
              kind: "array",
              label: "two-digit block",
              chars: true,
              values: ["1", "0", "1", "1", "1", "2"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "n = 2", index: 1, tone: "mint" }],
              caption: '"10 11 12 ..." concatenated',
            },
          ],
        },
        {
          title: "Which number? 10 + (2−1)//2 = 10",
          body:
            "The block starts at `10 ** (length - 1) = 10`. Inside it, digit `n - 1 = 1` falls in number `(n - 1) // length = 1 // 2 = 0` numbers after the start.\n\nSo the number is `10 + 0 = 10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "2", result: "0", verdictText: "numbers to skip" },
            { kind: "calc", left: "10", op: "+", right: "0", result: "10", verdict: "match", verdictText: "the number is 10" },
          ],
        },
        {
          title: "Which digit? (2−1) % 2 = 1",
          body:
            "`(n - 1) % length = 1 % 2 = 1`: we want index 1 inside `\"10\"` - the second character (index 0 would be the `1`).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdictText: "offset in the number" },
            {
              kind: "array",
              label: '"10"',
              chars: true,
              values: ["1", "0"],
              indexLabels: [0, 1],
              states: { 1: "active" },
              pointers: [{ name: "offset 1", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: 'str(10)[1] = "0" → return 0',
          body:
            "Indexing `\"10\"` at 1 gives `\"0\"`, converted to the integer 0.\n\nOnly two blocks were examined, no matter how large `n` is - that is why this is O(log n) with O(1) memory.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: '"10"',
              chars: true,
              values: ["1", "0"],
              indexLabels: [0, 1],
              states: { 1: "found" },
              pointers: [{ name: "offset 1", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "0", sub: "n = 11 · O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
