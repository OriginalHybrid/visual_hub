import type { Lesson } from "../../lib/types";

export const romanToInteger: Lesson = {
  question: 13,
  statement:
    "Given a Roman numeral `s`, return its integer value. Symbols are normally added (`XII` = 12), but when a smaller symbol appears before a larger one the pair is subtracted: `IV` = 4, `IX` = 9, `XL` = 40, `XC` = 90, `CD` = 400, `CM` = 900.",
  example: {
    input: 's = "MCMXCIV"',
    output: "1994",
    explanation: "M + CM + XC + IV = 1000 + 900 + 90 + 4.",
  },
  tags: ["String", "Hash Table", "Math"],
  approaches: [
    {
      id: "expand-and-sum",
      name: "Expand the shortcuts, then sum",
      tagline: "Rewrite every subtractive pair as repeated symbols, then add up what is left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        's = s.replace("IV", "IIII").replace("IX", "VIIII")',
        's = s.replace("XL", "XXXX").replace("XC", "LXXXX")',
        's = s.replace("CD", "CCCC").replace("CM", "DCCCC")',
        'values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}',
        "return sum(values[ch] for ch in s)",
      ],
      code: `def roman_to_int(s):
    s = s.replace("IV", "IIII").replace("IX", "VIIII")
    s = s.replace("XL", "XXXX").replace("XC", "LXXXX")
    s = s.replace("CD", "CCCC").replace("CM", "DCCCC")
    values = {"I": 1, "V": 5, "X": 10, "L": 50,
              "C": 100, "D": 500, "M": 1000}
    return sum(values[ch] for ch in s)`,
      steps: [
        {
          title: "The seven symbol values",
          body:
            "Each Roman symbol has a fixed value, and normally values decrease left to right: in `MCM` they are 1000, 100, 1000. When a smaller symbol comes **before** a larger one it is subtracted instead.\n\nKeep the value table handy and start from `MCMXCIV`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
            },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "I", value: "1" },
                { key: "V", value: "5" },
                { key: "X", value: "10" },
                { key: "L", value: "50" },
                { key: "C", value: "100" },
                { key: "D", value: "500" },
                { key: "M", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "IV: compute 5 − 1",
          body:
            "Look at the last two symbols: `I = 1` sits before `V = 5`. The pair is a subtraction, so it is worth 5 − 1 = 4, not 1 + 5 = 6.\n\nCompute that before touching the string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              states: { 5: "active", 6: "compare" },
              connectors: [{ from: 5, to: 6, label: "IV", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "Rewrite IV as IIII",
          body:
            "If the shortcut is expanded into four plain I's, the string becomes purely additive - no special rule is needed later.\n\n`MCMXCIV` → `MCMXCIIII`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              states: { 5: "compare", 6: "compare" },
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "I", "I", "I"],
              states: { 5: "found", 6: "found", 7: "found", 8: "found" },
            },
          ],
        },
        {
          title: "XC: 100 − 10 = 90",
          body:
            "The same pattern appears mid-string: `X = 10` before `C = 100`. Expand `XC` into `LXXXX` (50 + 4×10 = 90).\n\n`MCMXCIIII` → `MCMLXXXXIIII`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "MCMXCIIII",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "I", "I", "I"],
              states: { 3: "active", 4: "compare" },
              connectors: [{ from: 3, to: 4, label: "XC", tone: "amber" }],
            },
            { kind: "calc", left: "100", op: "−", right: "10", result: "90" },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["M", "C", "M", "L", "X", "X", "X", "X", "I", "I", "I", "I"],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "CM: 1000 − 100 = 900",
          body:
            "`C = 100` before `M = 1000` expands to `DCCCC` (500 + 4×100 = 900).\n\n`MCMLXXXXIIII` → `MDCCCCLXXXXIIII`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "MCMLXXXXIIII",
              chars: true,
              values: ["M", "C", "M", "L", "X", "X", "X", "X", "I", "I", "I", "I"],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "CM", tone: "amber" }],
            },
            { kind: "calc", left: "1000", op: "−", right: "100", result: "900" },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["M", "D", "C", "C", "C", "C", "L", "X", "X", "X", "X", "I", "I", "I", "I"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Sum: every symbol is positive now",
          body:
            "With no shortcuts left, the value is a plain sum: 1000 + 500 + 4×100 + 50 + 4×10 + 4×1.\n\nRunning total: 1500, then + 400 = 1900, then + 90 = 1990, then + 4 = 1994. The small label under each cell is the value it contributes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expanded",
              chars: true,
              values: ["M", "D", "C", "C", "C", "C", "L", "X", "X", "X", "X", "I", "I", "I", "I"],
              indexLabels: [1000, 500, 100, 100, 100, 100, 50, 10, 10, 10, 10, 1, 1, 1, 1],
            },
            { kind: "calc", left: "1000 + 500", op: "+", right: "400", result: "1900" },
            { kind: "calc", left: "1900", op: "+", right: "90", result: "1990" },
            { kind: "calc", left: "1990", op: "+", right: "4", result: "1994" },
          ],
        },
        {
          title: "Return 1994",
          body: "The expanded string is worth exactly what the original numeral encodes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "1994", sub: "MCMXCIV" }],
        },
      ],
    },
    {
      id: "add-correct",
      name: "Add, then correct",
      tagline: "Add every symbol; when one is larger than its left neighbour, subtract twice the smaller.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}',
        "total = 0",
        "for i, ch in enumerate(s):",
        "    total += values[ch]",
        "    if i > 0 and values[ch] > values[s[i - 1]]:",
        "        total -= 2 * values[s[i - 1]]",
        "return total",
      ],
      code: `def roman_to_int(s):
    values = {"I": 1, "V": 5, "X": 10, "L": 50,
              "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        total += values[ch]
        if i > 0 and values[ch] > values[s[i - 1]]:
            total -= 2 * values[s[i - 1]]
    return total`,
      steps: [
        {
          title: "Add first, correct later",
          body:
            "Sum every symbol as if it were positive: `MCMXCIV` gives 1000 + 100 + 1000 + 10 + 100 + 1 + 5 = 2216. Each subtractive pair was over-counted by exactly twice its smaller symbol (200 + 20 + 2 = 222).\n\nSo a single left-to-right pass can fix each pair the moment it closes.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 0: M → total = 1000",
          body:
            "The first symbol has no left neighbour, so only the addition runs: `0 + 1000 = 1000`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1000", result: "1000" },
            { kind: "vars", items: [{ name: "total", value: "1000", state: "found" }] },
          ],
        },
        {
          title: "i = 1: C → 1100, but 100 > 1000 is false",
          body:
            "Add `C = 100`: total = 1100. Then compare with the previous symbol M: `100 > 1000` is false, so this is a normal descending pair and nothing is corrected.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "1000", op: "+", right: "100", result: "1100" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1100" },
                { name: "100 > 1000", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 2: M → 2100, then −200 → 1900",
          body:
            "Add `M = 1000`: total = 2100. Now the comparison flips: `1000 > 100`, so `CM` is a subtractive pair. C was counted as +100 but should be −100 - a difference of 200.\n\nSubtract `2 × 100 = 200`: total = 1900.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 2 }],
              states: { 1: "visited", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "CM", tone: "amber" }],
            },
            { kind: "calc", left: "1100", op: "+", right: "1000", result: "2100" },
            { kind: "calc", left: "2100", op: "−", right: "200", result: "1900" },
            { kind: "vars", items: [{ name: "total", value: "1900", state: "found" }] },
          ],
        },
        {
          title: "i = 3: X → 1910, no correction",
          body: "Add 10: total = 1910. `10 > 1000` is false, so nothing changes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 3 }],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "1900", op: "+", right: "10", result: "1910" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1910" },
                { name: "10 > 1000", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 4: C → 2010, then −20 → 1990",
          body:
            "Add 100: total = 2010. `100 > 10` is true - this is `XC` - so subtract `2 × 10 = 20`: total = 1990.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 4 }],
              states: { 3: "visited", 4: "active" },
              connectors: [{ from: 3, to: 4, label: "XC", tone: "amber" }],
            },
            { kind: "calc", left: "1910", op: "+", right: "100", result: "2010" },
            { kind: "calc", left: "2010", op: "−", right: "20", result: "1990" },
            { kind: "vars", items: [{ name: "total", value: "1990", state: "found" }] },
          ],
        },
        {
          title: "i = 5: I → 1991, no correction",
          body: "Add 1: total = 1991. `1 > 100` is false.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 5 }],
              states: { 4: "visited", 5: "active" },
            },
            { kind: "calc", left: "1990", op: "+", right: "1", result: "1991" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1991" },
                { name: "1 > 100", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 6: V → 1996, then −2 → 1994",
          body:
            "Add 5: total = 1996. `5 > 1` is true - this is `IV` - so subtract `2 × 1 = 2`: total = 1994.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["M", "C", "M", "X", "C", "I", "V"],
              pointers: [{ name: "i", index: 6 }],
              states: { 5: "visited", 6: "active" },
              connectors: [{ from: 5, to: 6, label: "IV", tone: "amber" }],
            },
            { kind: "calc", left: "1991", op: "+", right: "5", result: "1996" },
            { kind: "calc", left: "1996", op: "−", right: "2", result: "1994" },
            { kind: "vars", items: [{ name: "total", value: "1994", state: "found" }] },
          ],
        },
        {
          title: "Return 1994",
          body: "One pass: every symbol added once, every subtractive pair corrected once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1994", sub: "MCMXCIV" }],
        },
      ],
    },
    {
      id: "running-max",
      name: "Right-to-left running max",
      tagline: "Scan from the end; a symbol smaller than the biggest one seen so far must be subtracted.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}',
        "total, biggest = 0, 0",
        "for ch in reversed(s):",
        "    v = values[ch]",
        "    if v < biggest:",
        "        total -= v",
        "    else:",
        "        total += v",
        "        biggest = v",
        "return total",
      ],
      code: `def roman_to_int(s):
    values = {"I": 1, "V": 5, "X": 10, "L": 50,
              "C": 100, "D": 500, "M": 1000}
    total, biggest = 0, 0
    for ch in reversed(s):
        v = values[ch]
        if v < biggest:
            total -= v
        else:
            total += v
            biggest = v
    return total`,
      steps: [
        {
          title: "Read from the right",
          body:
            "A symbol is subtracted exactly when a **larger** symbol comes after it. Scanning right-to-left turns that into one question: is this symbol smaller than the biggest one seen so far?\n\n`MCMXCIV` reversed is `V I C X M C M`. Keep two counters: `total` and `biggest`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 0 }],
              caption: "the small label under each cell is its index in the original string",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "biggest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "V = 5: 5 < 0 is false → add",
          body: "Nothing bigger has been seen yet, so V is added: `0 + 5 = 5`, and `biggest` becomes 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "5 < 0", value: "False" },
                { name: "total", value: "5" },
                { name: "biggest", value: "5" },
              ],
            },
          ],
        },
        {
          title: "I = 1: 1 < 5 → subtract",
          body:
            "This I sits directly left of the V in the original string - it is the `IV` pair. Since 1 is smaller than the biggest seen (5), subtract: `5 − 1 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 1 }],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "IV", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "1 < 5", value: "True" },
                { name: "total", value: "4" },
                { name: "biggest", value: "5" },
              ],
            },
          ],
        },
        {
          title: "C = 100: 100 < 5 is false → add",
          body: "Add 100: `4 + 100 = 104`, and `biggest` becomes 100.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 2 }],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "100", result: "104" },
            {
              kind: "vars",
              items: [
                { name: "100 < 5", value: "False" },
                { name: "total", value: "104" },
                { name: "biggest", value: "100" },
              ],
            },
          ],
        },
        {
          title: "X = 10: 10 < 100 → subtract",
          body:
            "The X is left of C - the `XC` pair. Subtract: `104 − 10 = 94`. `biggest` stays 100.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 3 }],
              states: { 2: "visited", 3: "active" },
              connectors: [{ from: 3, to: 2, label: "XC", tone: "amber" }],
            },
            { kind: "calc", left: "104", op: "−", right: "10", result: "94" },
            {
              kind: "vars",
              items: [
                { name: "10 < 100", value: "True" },
                { name: "total", value: "94" },
                { name: "biggest", value: "100" },
              ],
            },
          ],
        },
        {
          title: "M = 1000: 1000 < 100 is false → add",
          body: "Add 1000: `94 + 1000 = 1094`, and `biggest` becomes 1000.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 4 }],
              states: { 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "94", op: "+", right: "1000", result: "1094" },
            {
              kind: "vars",
              items: [
                { name: "1000 < 100", value: "False" },
                { name: "total", value: "1094" },
                { name: "biggest", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "C = 100: 100 < 1000 → subtract",
          body: "This C belongs to `CM`. Subtract 100: `1094 − 100 = 994`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 5 }],
              states: { 4: "visited", 5: "active" },
              connectors: [{ from: 5, to: 4, label: "CM", tone: "amber" }],
            },
            { kind: "calc", left: "1094", op: "−", right: "100", result: "994" },
            {
              kind: "vars",
              items: [
                { name: "100 < 1000", value: "True" },
                { name: "total", value: "994" },
                { name: "biggest", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "M = 1000: 1000 < 1000 is false → add",
          body:
            "The strict `<` matters: this M equals `biggest`, so it is the thousands symbol itself, not a subtraction. Add: `994 + 1000 = 1994`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "reversed s",
              chars: true,
              values: ["V", "I", "C", "X", "M", "C", "M"],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 6 }],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "calc", left: "994", op: "+", right: "1000", result: "1994" },
            {
              kind: "vars",
              items: [
                { name: "1000 < 1000", value: "False" },
                { name: "total", value: "1994", state: "found" },
                { name: "biggest", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "Return 1994",
          body: "One pass, two counters, no corrections: O(n) time and O(1) space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1994", sub: "MCMXCIV" }],
        },
      ],
    },
  ],
};
