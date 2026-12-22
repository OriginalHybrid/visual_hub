import type { Lesson } from "../../lib/types";

export const findNumbersWithEvenDigits: Lesson = {
  question: 1295,
  statement:
    "Given an array `nums` of integers, return how many of them contain an even number of digits.",
  example: {
    input: "nums = [12, 345, 2, 6, 7896]",
    output: "2",
    explanation:
      "12 has 2 digits and 7896 has 4 digits - both even. 345, 2 and 6 have 3, 1 and 1 digits.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "count-digits",
      name: "Count digits by dividing",
      tagline:
        "Peel off the last digit with // 10 until nothing is left - the number of peels is the digit count.",
      time: "O(n · log m)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for n in nums:",
        "    digits = 0",
        "    while n > 0:",
        "        n = n // 10",
        "        digits += 1",
        "    if digits % 2 == 0:",
        "        count += 1",
        "return count",
      ],
      code: `def find_numbers(nums):
    count = 0
    for n in nums:
        digits = 0
        while n > 0:
            n //= 10
            digits += 1
        if digits % 2 == 0:
            count += 1
    return count`,
      steps: [
        {
          title: "Two counters to start",
          body:
            "`count` tracks how many numbers have an even digit count, and `digits` tracks the digits of the number in front of us.\n\nBoth start at 0, and the outer loop hands us `n = 12` first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              pointers: [{ name: "n", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
            {
              kind: "hash",
              label: "digits per number",
              entries: [],
              emptyHint: "nothing measured yet",
            },
          ],
        },
        {
          title: "n = 12 · reset digits",
          body:
            "`digits` is reset for every new number - it is a tally, not a running total.\n\nThe while loop now runs as long as `n > 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "digits", value: "0" },
              ],
            },
          ],
        },
        {
          title: "12 // 10 = 1",
          body:
            "Integer division by 10 drops the last digit: `12 // 10 = 1`. One digit has been peeled off, so `digits = 1`.\n\n`n` is now 1, still greater than 0, so the loop repeats.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            { kind: "calc", left: "12", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "digits", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 // 10 = 0 → loop ends",
          body:
            "`1 // 10 = 0`: the final digit is gone and `digits` becomes 2.\n\n`n` is 0, so the while condition fails. 12 has exactly two digits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited" },
              pointers: [{ name: "n", index: 0 }],
            },
            { kind: "calc", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "digits", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 digits is even → count = 1",
          body:
            "`2 % 2 = 0`, so 12 has an even digit count and `count` becomes 1.\n\nThe hash table records the measurement.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count it",
            },
            {
              kind: "hash",
              label: "digits per number",
              entries: [{ key: "12", value: "2", state: "found" }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "345: three divisions",
          body:
            "`345 // 10 = 34`, then `34 // 10 = 3`, then `3 // 10 = 0` - three peels, so `digits = 3`.\n\nThe first division is shown; the loop keeps going until `n` hits 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "n", index: 1 }],
            },
            { kind: "calc", left: "345", op: "//", right: "10", result: "34" },
            {
              kind: "hash",
              label: "digits per number",
              entries: [
                { key: "12", value: "2", state: "found" },
                { key: "345", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 is odd → skip",
          body:
            "`3 % 2 = 1`, so 345 has an odd digit count and `count` stays 1.\n\nOdd entries stay grey in the table.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "digits per number",
              entries: [
                { key: "12", value: "2", state: "found" },
                { key: "345", value: "3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "2 and 6: one digit each",
          body:
            "`2 // 10 = 0` and `6 // 10 = 0` - a single division each, so both have 1 digit.\n\n1 is odd, so neither is counted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "2", op: "//", right: "10", result: "0" },
            { kind: "calc", left: "6", op: "//", right: "10", result: "0" },
            {
              kind: "hash",
              label: "digits per number",
              entries: [
                { key: "12", value: "2", state: "found" },
                { key: "345", value: "3", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "7896: four divisions",
          body:
            "`7896 → 789 → 78 → 7 → 0`: four peels, so `digits = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "n", index: 4 }],
            },
            { kind: "calc", left: "7896", op: "//", right: "10", result: "789" },
            {
              kind: "hash",
              label: "digits per number",
              entries: [
                { key: "12", value: "2", state: "found" },
                { key: "345", value: "3", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "7896", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "4 is even → count = 2",
          body:
            "`4 % 2 = 0`, so 7896 is counted too: `count = 2`.\n\nEvery number has been measured now.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count it",
            },
            {
              kind: "hash",
              label: "digits per number",
              entries: [
                { key: "12", value: "2", state: "found" },
                { key: "345", value: "3", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "7896", value: "4", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count",
          body:
            "The outer loop is done, so return `count = 2`.\n\nOnly 12 (2 digits) and 7896 (4 digits) had an even number of digits.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two numbers with an even digit count" },
          ],
        },
      ],
    },
    {
      id: "string-length",
      name: "String length",
      tagline: "Convert each number to text and measure it - Python's len does the digit counting for you.",
      time: "O(n · log m)",
      space: "O(log m)",
      pseudocode: [
        "count = 0",
        "for n in nums:",
        "    length = len(str(n))",
        "    if length % 2 == 0:",
        "        count += 1",
        "return count",
      ],
      code: `def find_numbers(nums):
    count = 0
    for n in nums:
        length = len(str(n))
        if length % 2 == 0:
            count += 1
    return count`,
      steps: [
        {
          title: "12 becomes '12'",
          body:
            "`str(n)` turns the number into text and `len` counts its characters. For 12 that is `\"12\"` - two characters.\n\nCounting characters is exactly counting digits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              pointers: [{ name: "n", index: 0 }],
            },
            { kind: "array", label: "str(12)", values: ["1", "2"], chars: true },
            { kind: "vars", items: [{ name: "length", value: "2" }] },
          ],
        },
        {
          title: "2 is even → count = 1",
          body: "`2 % 2 = 0`, so 12 passes the check and `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "str(12)",
              values: ["1", "2"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "345 → '345'",
          body: "Three characters this time: `len(\"345\") = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited" },
              pointers: [{ name: "n", index: 1 }],
            },
            { kind: "array", label: "str(345)", values: ["3", "4", "5"], chars: true },
            { kind: "vars", items: [{ name: "length", value: "3" }] },
          ],
        },
        {
          title: "3 is odd → skip",
          body: "`3 % 2 = 1`, so 345 fails the check and `count` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str(345)",
              values: ["3", "4", "5"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "2 → '2'",
          body: "One character: `len(\"2\") = 1`. `1 % 2 = 1`, odd, so skip.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "n", index: 2 }],
            },
            { kind: "array", label: "str(2)", values: ["2"], chars: true },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "6 → '6'",
          body: "Same story for 6: one character, odd, skip. `count` is still 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "n", index: 3 }],
            },
            { kind: "array", label: "str(6)", values: ["6"], chars: true },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "7896 → '7896'",
          body: "Four characters: `len(\"7896\") = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "n", index: 4 }],
            },
            { kind: "array", label: "str(7896)", values: ["7", "8", "9", "6"], chars: true },
            { kind: "vars", items: [{ name: "length", value: "4" }] },
          ],
        },
        {
          title: "4 is even → count = 2",
          body: "`4 % 2 = 0`, so 7896 is counted as well and `count` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "str(7896)",
              values: ["7", "8", "9", "6"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The loop ends and returns `count = 2`.\n\nThe string version is short and readable; its cost is the conversion of every number to text.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "12 and 7896 have even digit counts" },
          ],
        },
      ],
    },
    {
      id: "range-check",
      name: "Range check",
      tagline:
        "With 1 <= nums[i] <= 10^5, an even digit count means 10..99, 1000..9999 or exactly 100000 - three comparisons, no counting.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for n in nums:",
        "    if 10 <= n <= 99 or 1000 <= n <= 9999 or n == 100000:",
        "        count += 1",
        "return count",
      ],
      code: `def find_numbers(nums):
    count = 0
    for n in nums:
        if 10 <= n <= 99 or 1000 <= n <= 9999 or n == 100000:
            count += 1
    return count`,
      steps: [
        {
          title: "Even digit counts form three ranges",
          body:
            "The constraints guarantee `1 <= nums[i] <= 10^5`, so every number has between 1 and 6 digits. An even digit count means exactly 2, 4 or 6 digits.\n\nSo a number qualifies if it lies in 10..99, in 1000..9999, or is exactly 100000 - no conversion or division needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "even-digit ranges",
              rows: [
                ["2 digits", "10 - 99"],
                ["4 digits", "1000 - 9999"],
                ["6 digits", "100000"],
              ],
              caption: "the only ranges with an even number of digits",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "12 is inside 10..99",
          body:
            "Check the first number: `10 <= 12 <= 99` is true, so 12 has 2 digits - even. `count` becomes 1.\n\nOnly the matching row lights up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "found" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "matrix",
              label: "even-digit ranges",
              rows: [
                ["2 digits", "10 - 99"],
                ["4 digits", "1000 - 9999"],
                ["6 digits", "100000"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
            },
            { kind: "vars", items: [{ name: "n", value: "12" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "345 falls between the ranges",
          body:
            "345 is bigger than 99 but smaller than 1000 - that is the 3-digit gap. It is not 100000 either, so no range matches.\n\nNo row lights up and `count` stays 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "n", index: 1 }],
            },
            {
              kind: "matrix",
              label: "even-digit ranges",
              rows: [
                ["2 digits", "10 - 99"],
                ["4 digits", "1000 - 9999"],
                ["6 digits", "100000"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
            },
            { kind: "vars", items: [{ name: "n", value: "345" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "2 is below 10",
          body: "`2 < 10`, so the first range already fails. One digit - odd - and `count` stays 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "n", index: 2 }],
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "6 is below 10 too",
          body: "Same for 6: one digit, odd, skip.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "n", index: 3 }],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "7896 is inside 1000..9999",
          body: "`1000 <= 7896 <= 9999` is true - 4 digits, even. `count` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 345, 2, 6, 7896],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [{ name: "n", index: 4 }],
            },
            {
              kind: "matrix",
              label: "even-digit ranges",
              rows: [
                ["2 digits", "10 - 99"],
                ["4 digits", "1000 - 9999"],
                ["6 digits", "100000"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "found", "1,1": "found", "2,0": "muted", "2,1": "muted" },
            },
            { kind: "vars", items: [{ name: "n", value: "7896" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All numbers checked: return `count = 2`.\n\nEach number costs at most three comparisons, so the scan is O(n) time with O(1) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
