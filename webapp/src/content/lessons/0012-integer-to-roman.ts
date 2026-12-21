import type { Lesson } from "../../lib/types";

export const integerToRoman: Lesson = {
  question: 12,
  statement:
    "Roman numerals use seven symbols - `I = 1`, `V = 5`, `X = 10`, `L = 50`, `C = 100`, `D = 500`, `M = 1000` - plus six subtractive pairs: `IV = 4`, `IX = 9`, `XL = 40`, `XC = 90`, `CD = 400`, `CM = 900`. Given an integer `num` (1 ≤ num ≤ 3999), return its Roman numeral.",
  example: {
    input: "num = 1994",
    output: '"MCMXCIV"',
    explanation: "1994 = 1000 + 900 + 90 + 4 = M + CM + XC + IV.",
  },
  tags: ["Hash Table", "Math", "String"],
  approaches: [
    {
      id: "tally-collapse",
      name: "Tally and collapse",
      tagline: "Write num as I's, fold five equal symbols into the next one, then fix the subtractive pairs.",
      time: "O(num)",
      space: "O(num)",
      pseudocode: [
        's = "I" * num',
        's = s.replace("IIIII", "V").replace("VV", "X")',
        's = s.replace("XXXXX", "L").replace("LL", "C")',
        's = s.replace("CCCCC", "D").replace("DD", "M")',
        's = s.replace("DCCCC", "CM").replace("CCCC", "CD")',
        's = s.replace("LXXXX", "XC").replace("XXXX", "XL")',
        's = s.replace("VIIII", "IX").replace("IIII", "IV")',
        "return s",
      ],
      code: `def int_to_roman(num):
    s = "I" * num
    s = s.replace("IIIII", "V").replace("VV", "X")
    s = s.replace("XXXXX", "L").replace("LL", "C")
    s = s.replace("CCCCC", "D").replace("DD", "M")
    s = s.replace("DCCCC", "CM").replace("CCCC", "CD")
    s = s.replace("LXXXX", "XC").replace("XXXX", "XL")
    s = s.replace("VIIII", "IX").replace("IIII", "IV")
    return s`,
      steps: [
        {
          title: "Twelve tally marks",
          body:
            "The oldest Roman numerals were tallies: 12 is just twelve `I`s in a row.\n\nStart from that unary string - the next lines fold groups of equal symbols into the next symbol up. Small example: 12 → `XII`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: 's = "I" * 12',
              chars: true,
              values: ["I", "I", "I", "I", "I", "I", "I", "I", "I", "I", "I", "I"],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "12" },
                { name: "len(s)", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Five I's fold into one V",
          body:
            "`IIIII → V`: every group of five equal symbols becomes one of the next symbol.\n\nTwelve I's contain two complete groups of five, so `s` becomes `VVII` (two V's plus the leftover two I's).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["I", "I", "I", "I", "I", "I", "I", "I", "I", "I", "I", "I"],
              states: {
                0: "compare",
                1: "compare",
                2: "compare",
                3: "compare",
                4: "compare",
                5: "compare",
                6: "compare",
                7: "compare",
                8: "compare",
                9: "compare",
                10: "muted",
                11: "muted",
              },
              caption: "two full groups of five are highlighted",
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["V", "V", "I", "I"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "IIIII → V", value: "applied 2×" }] },
          ],
        },
        {
          title: "Two V's fold into one X",
          body:
            "`VV → X`, so `VVII` becomes `XII` - exactly twelve in Roman numerals.\n\nThe collapse is finished: no `IIIII` and no `VV` remain.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["V", "V", "I", "I"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["X", "I", "I"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "VV → X", value: "applied 1×" }] },
          ],
        },
        {
          title: "Higher folds find nothing",
          body:
            "Lines 3-4 repeat the same trick one level up: `XXXXX → L`, `LL → C`, `CCCCC → D`, `DD → M`. None of those patterns occur in `XII`, so the string does not change.\n\nAfter these lines the number is a purely additive skeleton - for 1994 it would be `MDCCCCLXXXXIIII`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["X", "I", "I"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "XXXXX", value: "none" },
                { name: "LL", value: "none" },
                { name: "CCCCC", value: "none" },
                { name: "DD", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Subtractive fix: IIII → IV",
          body:
            "The additive skeleton is legal arithmetic but not how Romans wrote numerals. Runs are shortened: 4 is `IV` (5 − 1), 9 is `IX` (10 − 1).\n\nCompute the value first: 5 − 1 = 4. Line 7 rewrites `VIIII → IX` and then `IIII → IV`. For 12 neither pattern exists, so `XII` survives untouched.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "array",
              label: "4 before",
              chars: true,
              values: ["I", "I", "I", "I"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "array",
              label: "4 after",
              chars: true,
              values: ["I", "V"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "s = XII", value: "no change" }] },
          ],
        },
        {
          title: "Return XII",
          body: "All seven replacement lines are done and `XII` survived untouched: 10 + 1 + 1 = 12.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["X", "I", "I"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"XII"', sub: "12 = X + I + I" },
          ],
        },
      ],
    },
    {
      id: "place-value-tables",
      name: "Place-value tables",
      tagline: "Every digit 0-9 at each place already has a fixed spelling - look it up and concatenate.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'thousands = ["", "M", "MM", "MMM"]',
        'hundreds  = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"]',
        'tens      = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"]',
        'ones      = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]',
        "return thousands[num // 1000] + hundreds[num // 100 % 10] + tens[num // 10 % 10] + ones[num % 10]",
      ],
      code: `def int_to_roman(num):
    thousands = ["", "M", "MM", "MMM"]
    hundreds = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"]
    tens = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"]
    ones = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]
    return (thousands[num // 1000] + hundreds[num // 100 % 10]
            + tens[num // 10 % 10] + ones[num % 10])`,
      steps: [
        {
          title: "Split 1994 by place",
          body:
            "A Roman numeral is just four decimal digits spelled independently: thousands, hundreds, tens, ones. Peel each digit with `//` and `%`.\n\n1994 → 1 thousand, 9 hundreds, 9 tens and 4 ones.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9, 4],
              indexLabels: ["1000s", "100s", "10s", "1s"],
            },
            { kind: "calc", label: "thousands", left: "1994", op: "//", right: "1000", result: "1" },
            { kind: "calc", label: "hundreds", left: "1994 // 100", op: "%", right: "10", result: "9" },
            { kind: "calc", label: "tens", left: "1994 // 10", op: "%", right: "10", result: "9" },
            { kind: "calc", label: "ones", left: "1994", op: "%", right: "10", result: "4" },
          ],
        },
        {
          title: "Thousands: 1 → M",
          body:
            "`thousands[1]` is `M`. The thousands table needs only four entries because the problem caps `num` at 3999.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "thousands",
              values: ["", "M", "MM", "MMM"],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "digit 1", index: 1 }],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "part", value: '"M"' }] },
          ],
        },
        {
          title: "Hundreds: 9 → CM",
          body:
            "`hundreds[9]` is `CM` - the subtractive spelling of 900 (1000 − 100). A plain greedy would write `DCCCC`; the table already knows the convention.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "hundreds",
              values: ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "digit 9", index: 9 }],
              states: { 9: "found" },
            },
            { kind: "vars", items: [{ name: "part", value: '"CM"' }] },
          ],
        },
        {
          title: "Tens: 9 → XC",
          body: "`tens[9]` is `XC` - 90 written as 100 − 10.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tens",
              values: ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "digit 9", index: 9 }],
              states: { 9: "found" },
            },
            { kind: "vars", items: [{ name: "part", value: '"XC"' }] },
          ],
        },
        {
          title: "Ones: 4 → IV",
          body: "`ones[4]` is `IV` - 4 written as 5 − 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ones",
              values: ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "digit 4", index: 4 }],
              states: { 4: "found" },
            },
            { kind: "vars", items: [{ name: "part", value: '"IV"' }] },
          ],
        },
        {
          title: "Join the parts: MCMXCIV",
          body:
            "Concatenate in place order: `M` + `CM` + `XC` + `IV` = `MCMXCIV`.\n\nEach digit costs one lookup, so the work is constant regardless of how large `num` is (up to the 3999 limit).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["M", "CM", "XC", "IV"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"MCMXCIV"', sub: "1994" },
          ],
        },
      ],
    },
    {
      id: "greedy-pairs",
      name: "Greedy from largest symbol",
      tagline: "Keep the thirteen symbol values sorted descending and subtract the biggest one that still fits.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'pairs = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"),',
        '         (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]',
        "result = []",
        "for value, symbol in pairs:",
        "    while num >= value:",
        "        num -= value",
        "        result.append(symbol)",
        'return "".join(result)',
      ],
      code: `def int_to_roman(num):
    pairs = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"),
             (100, "C"), (90, "XC"), (50, "L"), (40, "XL"),
             (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    result = []
    for value, symbol in pairs:
        while num >= value:
            num -= value
            result.append(symbol)
    return "".join(result)`,
      steps: [
        {
          title: "Thirteen pairs, largest first",
          body:
            "Instead of special-casing every digit, list every symbol value in descending order - including the six subtractive pairs `CM, CD, XC, XL, IX, IV`.\n\nGreedy is safe because Roman numerals are written largest to smallest: whatever fits first must be the leading symbol of the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "1000", value: "M", state: "active" },
                { key: "900", value: "CM" },
                { key: "500", value: "D" },
                { key: "400", value: "CD" },
                { key: "100", value: "C" },
                { key: "90", value: "XC" },
                { key: "50", value: "L" },
                { key: "40", value: "XL" },
                { key: "10", value: "X" },
                { key: "9", value: "IX" },
                { key: "5", value: "V" },
                { key: "4", value: "IV" },
                { key: "1", value: "I" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1994" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "1994 ≥ 1000 → fits",
          body:
            "Walk the pairs from the top. The while condition compares what is left of `num` with the current value: `1994 ≥ 1000` is true, so the loop body will run.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [{ key: "1000", value: "M", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1994" },
                { name: "1994 ≥ 1000", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take M: 1994 − 1000 = 994",
          body:
            "The value fits, so subtract it (line 8) and append its symbol (line 9). `M` opens the answer.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1994", op: "−", right: "1000", result: "994" },
            {
              kind: "hash",
              label: "pairs",
              entries: [{ key: "1000", value: "M", state: "found" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["M"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "994" }] },
          ],
        },
        {
          title: "994 ≥ 900 → take CM",
          body:
            "1000 no longer fits (994 < 1000), so move down to 900: `994 ≥ 900`. Subtract: 994 − 900 = 94, then append `CM`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "994", op: "−", right: "900", result: "94" },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "1000", value: "M", state: "muted" },
                { key: "900", value: "CM", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["M", "CM"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "94" }] },
          ],
        },
        {
          title: "Skip 500, 400 and 100",
          body:
            "94 is smaller than the next three values, so their while loops never run and no symbol is appended: 94 < 500, 94 < 400, 94 < 100.\n\nThe list pointer slides past them for free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "500", value: "D", state: "muted" },
                { key: "400", value: "CD", state: "muted" },
                { key: "100", value: "C", state: "muted" },
                { key: "90", value: "XC", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "94 < 500", value: "True" },
                { name: "94 < 400", value: "True" },
                { name: "94 < 100", value: "True" },
              ],
            },
          ],
        },
        {
          title: "94 ≥ 90 → take XC",
          body: "The next value fits: subtract 94 − 90 = 4 and append `XC`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "94", op: "−", right: "90", result: "4" },
            {
              kind: "hash",
              label: "pairs",
              entries: [{ key: "90", value: "XC", state: "found" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["M", "CM", "XC"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "4" }] },
          ],
        },
        {
          title: "Skip to 4: 4 − 4 = 0 → take IV",
          body:
            "4 is smaller than 50, 40, 10, 9 and 5, so those are skipped. The last value that fits is 4: 4 − 4 = 0, append `IV`.\n\n`num` is now 0, so every remaining while condition fails and the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "4", result: "0" },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "4", value: "IV", state: "found" },
                { key: "1", value: "I", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["M", "CM", "XC", "IV"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "0" }] },
          ],
        },
        {
          title: "Join and return MCMXCIV",
          body:
            '`"".join(result)` = `MCMXCIV`. Each of the 13 values fires at most three times, so the work is constant.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"MCMXCIV"', sub: "1994" }],
        },
      ],
    },
  ],
};
