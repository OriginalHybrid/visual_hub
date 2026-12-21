import type { Lesson } from "../../lib/types";

export const excelSheetColumnTitle: Lesson = {
  question: 168,
  statement:
    "Given an integer `columnNumber`, return its corresponding column title as it appears in an Excel sheet. Columns are 1-indexed: A = 1, B = 2, ..., Z = 26, then AA = 27, AB = 28, and so on - there is no zero digit.",
  example: {
    input: "columnNumber = 701",
    output: '"ZY"',
    explanation: 'Also 28 → "AB": after Z = 26 the title rolls over to AA = 27.',
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "odometer",
      name: "Excel odometer",
      tagline: "Start at A and bump the title one column at a time, carrying Z back to A.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "title = ['A']",
        "repeat n - 1 times:",
        "    i = len(title) - 1",
        "    while i >= 0 and title[i] == 'Z':",
        "        title[i] = 'A'",
        "        i -= 1",
        "    if i < 0: title.insert(0, 'A')",
        "    else: title[i] = next letter",
        "return ''.join(title)",
      ],
      code: `def convert_to_title(n):
    title = ['A']
    for _ in range(n - 1):
        i = len(title) - 1
        while i >= 0 and title[i] == 'Z':
            title[i] = 'A'
            i -= 1
        if i < 0:
            title.insert(0, 'A')
        else:
            title[i] = chr(ord(title[i]) + 1)
    return ''.join(title)`,
      steps: [
        {
          title: "Column 1 starts as 'A'",
          body:
            "The most literal model of Excel: column 1 is `A`, and every next column is the previous title plus one. Reaching column 701 means bumping the title 700 times.\n\nThe title is a list of letters so a carry can rewrite letters in place.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "title", values: ["A"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "target", value: "701" }, { name: "column", value: "1" }] },
          ],
        },
        {
          title: "The loop runs 701 − 1 = 700 times",
          body:
            "`A` already is column 1, so only `n - 1` increments are needed: `701 - 1 = 700`.\n\nEach pass adds exactly one column - the loop is the spreadsheet itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "increments", left: "701", op: "−", right: "1", result: "700" },
            { kind: "array", label: "title", values: ["A"], states: { 0: "active" } },
          ],
        },
        {
          title: "Column 26 is 'Z'",
          body:
            "Plain increments only touch the last letter: A → B → ... → Z. After 25 increments the title is `Z`, which is column `1 + 25 = 26`.\n\nUp to here every increment was a simple letter bump.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "title", values: ["Z"], states: { 0: "active" } },
            { kind: "calc", label: "column", left: "1", op: "+", right: "25", result: "26" },
          ],
        },
        {
          title: "Next pass: title[0] == 'Z' → wrap",
          body:
            "The next increment enters the while loop. Its condition is checked first: with `i = 0`, `title[0]` is `Z`, and `'Z' == 'Z'` is true.\n\nSo this letter cannot simply advance - it must wrap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "title", values: ["Z"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "title[0]", value: "'Z' → wrap" }] },
          ],
        },
        {
          title: "The digit wraps: 'Z' → 'A'",
          body:
            "The body of the loop resets the letter to `A` - one full cycle of 26 columns is complete. It is exactly `9 + 1 = 10` in decimal, where 9 turns into 0 and carries.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "title", values: ["A"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "title[0]", value: "'A'", state: "new" }] },
          ],
        },
        {
          title: "Carry left: i = 0 − 1 = −1",
          body:
            "After wrapping, the carry moves one cell left: `i = 0 - 1 = -1`.\n\nA negative index means the carry ran off the front - every letter was a `Z`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "i", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "i", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i < 0 → prepend a fresh 'A'",
          body:
            "With `i < 0` there is no letter left to advance, so a new `A` is inserted at the front: `Z + 1` becomes `AA`, column 27.\n\nThe title grew one letter longer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "title", values: ["A", "A"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "column", value: "27" }, { name: "length", value: "2" }] },
          ],
        },
        {
          title: "Next increment: 'AA' → 'AB'",
          body:
            "Now `i = 1` and `title[1]` is `A`, so the while condition is false immediately and the else branch advances the last letter to `B`. `AB` is column 28 - the second value from the example.\n\nOnly trailing letters are ever rewritten; everything left of a carry stays put.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "title", values: ["A", "B"], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "column", value: "28" }] },
          ],
        },
        {
          title: "Repeat until column 701 → 'ZY'",
          body:
            "The same rule keeps running until the title reaches column 701. Check the result by converting back: `Z` = 26 and `Y` = 25, so the column is `26 · 26 + 25 = 701`.\n\nThe odometer is correct but slow - one increment per column.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why this is the “easy” approach",
            text: "700 passes for 701. The maximum input 2³¹ − 1 would need about two billion increments.",
          },
          visual: [
            { kind: "array", label: "title", values: ["Z", "Y"], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              label: "verify",
              left: "26·26",
              op: "+",
              right: "25",
              result: "701",
              verdict: "match",
              verdictText: "ZY is column 701",
            },
            { kind: "answer", label: "return", value: '"ZY"', sub: "after 700 increments" },
          ],
        },
      ],
    },
    {
      id: "base26-carry",
      name: "Base 26 with a carry fix",
      tagline: "Convert like ordinary base 26, but a remainder of 0 means Z and borrows one from the quotient.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "letters = []",
        "while n > 0:",
        "    r = n % 26",
        "    if r == 0:",
        "        letters.append('Z')",
        "        n = n // 26 - 1",
        "    else:",
        "        letters.append(chr(r + ord('A') - 1))",
        "        n //= 26",
        "return ''.join(reversed(letters))",
      ],
      code: `def convert_to_title(n):
    letters = []
    while n > 0:
        r = n % 26
        if r == 0:
            letters.append('Z')
            n = n // 26 - 1
        else:
            letters.append(chr(r + ord('A') - 1))
            n //= 26
    return ''.join(reversed(letters))`,
      steps: [
        {
          title: "First remainder: 701 % 26",
          body:
            "A first instinct is ordinary base 26: take `n % 26` for the last letter, then divide. `26 · 26 = 676` and `701 - 676 = 25`, so the remainder is 25.\n\nCompute it before choosing a letter.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "701", op: "%", right: "26", result: "25" },
            { kind: "vars", items: [{ name: "n", value: "701" }] },
          ],
        },
        {
          title: "r = 25 ≠ 0 → letter 'Y'",
          body:
            "Excel letters are 1-indexed, so `r` maps to `chr(r + ord('A') - 1)`: 1 is A and 26 is Z. For `r = 25` that is the 25th letter, `Y`.\n\nPush it - it is the rightmost letter of the title.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "Y", state: "active" }], topLabel: "rightmost" },
            { kind: "vars", items: [{ name: "r", value: "25" }, { name: "letter", value: "'Y'" }] },
          ],
        },
        {
          title: "Shift the number: 701 // 26 = 26",
          body:
            "The digit is consumed, so divide it away: `701 // 26 = 26`.\n\nThe next remainder will pick the letter to the left.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "701", op: "//", right: "26", result: "26" },
            { kind: "stack", label: "letters", items: [{ value: "Y" }], topLabel: "rightmost" },
          ],
        },
        {
          title: "Next remainder: 26 % 26 = 0",
          body:
            "`26 % 26 = 0`. In ordinary base 26 a zero digit is written as `0`, but Excel has no zero letter - A is 1, not 0.\n\nCompute it first: the zero needs a special rule.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "26", op: "%", right: "26", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "26" }] },
          ],
        },
        {
          title: "r = 0 → the digit is 'Z'",
          body:
            "Remainder 0 means the current letter is the 26th one, `Z` - the cycle ended exactly here. Push it instead of a zero.\n\nBut the quotient counted that full cycle as if it belonged to the next place, so it must give one back.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the borrow",
            text: "With digits 1..26 a remainder of 0 is the last digit of a complete cycle. The quotient already moved past it, so subtract 1 to stay aligned.",
          },
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "Y" }, { value: "Z", state: "active" }], topLabel: "rightmost" },
            { kind: "vars", items: [{ name: "r", value: "0" }, { name: "letter", value: "'Z'" }] },
          ],
        },
        {
          title: "Borrow one: n = 26 // 26 − 1 = 0",
          body:
            "First `26 // 26 = 1`, then subtract the borrowed cycle: `1 - 1 = 0`.\n\nNow `n = 0`, so the while loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "26",
              op: "//",
              right: "26",
              result: "1",
              verdictText: "then borrow: 1 − 1 = 0",
            },
            { kind: "vars", items: [{ name: "n", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Reverse the collected letters → 'ZY'",
          body:
            "Letters were peeled from right to left, so reverse them: `Y, Z` becomes `Z, Y`.\n\nSanity check with 28: `28 % 26 = 2 → B`, `28 // 26 = 1`; then `1 % 26 = 1 → A`, so the title is `AB`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "letters (reversed)",
              chars: true,
              values: ["Z", "Y"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '"ZY"', sub: "701 = 26 · 26 + 25" },
          ],
        },
      ],
    },
    {
      id: "bijective-base26",
      name: "Shift to 0-based base 26",
      tagline: "Subtract 1 each round: Excel digits become ordinary base-26 digits, A = 0 ... Z = 25.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "letters = []",
        "while n > 0:",
        "    n -= 1",
        "    digit = n % 26",
        "    letters.append(chr(digit + ord('A')))",
        "    n //= 26",
        "return ''.join(reversed(letters))",
      ],
      code: `def convert_to_title(n):
    letters = []
    while n > 0:
        n -= 1
        digit = n % 26
        letters.append(chr(digit + ord('A')))
        n //= 26
    return ''.join(reversed(letters))`,
      steps: [
        {
          title: "Excel digits start at 1, not 0",
          body:
            "Ordinary base 26 has digits 0..25 and a zero symbol. Excel has no zero: A = 1 ... Z = 26, so every place is one higher.\n\nSubtracting 1 at the start of each round converts Excel's digits into ordinary 0-based digits (A = 0 ... Z = 25). Start with `n = 701`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "701" }, { name: "letters", value: "[]" }] },
            {
              kind: "array",
              label: "Excel values",
              chars: true,
              values: ["A", "B", "Y", "Z"],
              indexLabels: [1, 2, 25, 26],
              caption: "the letter's value in Excel (1-based)",
            },
          ],
        },
        {
          title: "701 − 1 = 700",
          body:
            "First round: `n -= 1` gives `700`. Nothing is appended yet - this only removes the 1-based offset.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "701", op: "−", right: "1", result: "700" },
            { kind: "vars", items: [{ name: "n", value: "700", state: "active" }] },
          ],
        },
        {
          title: "700 % 26 = 24",
          body:
            "The last 0-based digit is the remainder: `700 % 26 = 24`, since `26 · 26 = 676` and `700 - 676 = 24`.\n\nCompute it first; the letter comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "700", op: "%", right: "26", result: "24" },
            { kind: "vars", items: [{ name: "n", value: "700" }] },
          ],
        },
        {
          title: "Digit 24 → 'Y'",
          body:
            "With A = 0 the letter is `chr(digit + ord('A'))`: digit 24 is the 25th letter, `Y`.\n\nPush it - collection starts at the rightmost letter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "Y", state: "active" }], topLabel: "newest" },
            { kind: "vars", items: [{ name: "digit", value: "24" }, { name: "letter", value: "'Y'" }] },
          ],
        },
        {
          title: "Drop the digit: 700 // 26 = 26",
          body:
            "`700 // 26 = 26` removes the digit just used.\n\nThe remaining value has its own base-26 digits - the next round reads them.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "700", op: "//", right: "26", result: "26" },
            { kind: "stack", label: "letters", items: [{ value: "Y" }], topLabel: "newest" },
          ],
        },
        {
          title: "Second round: 26 − 1 = 25",
          body:
            "Loop again: shift first, `26 - 1 = 25`.\n\nThe offset is removed again before reading the next digit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "26", op: "−", right: "1", result: "25" },
            { kind: "stack", label: "letters", items: [{ value: "Y" }], topLabel: "newest" },
          ],
        },
        {
          title: "25 % 26 = 25",
          body:
            "`25 % 26 = 25` - 25 is smaller than 26, so the whole value is the digit.\n\nDigit 25 is the last letter of the alphabet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "25", op: "%", right: "26", result: "25" },
            { kind: "vars", items: [{ name: "n", value: "25" }] },
          ],
        },
        {
          title: "Digit 25 → 'Z'",
          body: "`chr(25 + ord('A'))` is `Z`. Push it on top of `Y`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "Y" }, { value: "Z", state: "active" }], topLabel: "newest" },
            { kind: "vars", items: [{ name: "digit", value: "25" }, { name: "letter", value: "'Z'" }] },
          ],
        },
        {
          title: "25 // 26 = 0 → loop ends",
          body:
            "`25 // 26 = 0`, so the while condition `n > 0` is false and the loop stops.\n\nEvery digit has been extracted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "25", op: "//", right: "26", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Reverse → 'ZY'",
          body:
            "Digits came out right to left, so reverse the collected letters: `Y, Z` → `Z, Y`.\n\nFor 28 the same code runs: `27 % 26 = 1 → B`, `27 // 26 = 1`; then `0 % 26 = 0 → A`, giving `AB`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Bijective base 26",
            text: "The -1 shift is the standard trick for 1-based digit systems: no zero digit, yet every place still behaves like base 26.",
          },
          visual: [
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["Z", "Y"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '"ZY"', sub: "O(log n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
