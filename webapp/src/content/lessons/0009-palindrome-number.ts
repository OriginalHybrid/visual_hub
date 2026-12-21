import type { Lesson } from "../../lib/types";

export const palindromeNumber: Lesson = {
  question: 9,
  statement:
    "Given an integer `x`, return `true` if `x` reads the same forwards and backwards, and `false` otherwise. Negative numbers are never palindromes because the minus sign only appears at the front.",
  example: {
    input: "x = 121",
    output: "true",
    explanation: "121 reversed is still 121.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "string-compare",
      name: "String compare",
      tagline: "Turn the number into text and check whether it equals its own reversal.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["s = str(x)", "reversed_s = s[::-1]", "return s == reversed_s"],
      code: `def is_palindrome(x):
    s = str(x)
    reversed_s = s[::-1]
    return s == reversed_s`,
      steps: [
        {
          title: "Number → string",
          body:
            "`str(121)` gives `\"121\"`. From now on we compare characters instead of digits - no arithmetic at all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "x", value: "121" }, { name: "s", value: '"121"' }] },
          ],
        },
        {
          title: "Reverse with a slice",
          body:
            "`s[::-1]` walks from the last character to the first - a step of -1 means backwards - producing `\"121\"` again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "1"],
              connectors: [{ from: 2, to: 0, label: "read backwards", tone: "muted" }],
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["1", "2", "1"],
            },
          ],
        },
        {
          title: 'Compare: "121" == "121"',
          body:
            "Python compares character by character. All three positions match, so 121 is a palindrome.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "s == reversed_s", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Counter-example: 123",
          body:
            "`s = \"123\"` and reversed `\"321\"`. The very first comparison is `'1' != '3'`, so the result is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["3", "2", "1"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "s == reversed_s", value: "False" }] },
          ],
        },
        {
          title: "Counter-example: -121",
          body:
            "`s = \"-121\"` and reversed `\"121-\"`. The minus sign lands at the end, so the strings differ - negative numbers are rejected for free.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "1", "2", "1"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["1", "2", "1", "-"],
              states: { 3: "compare" },
            },
            { kind: "vars", items: [{ name: "s == reversed_s", value: "False" }] },
          ],
        },
        {
          title: "Return true for 121",
          body:
            "The whole approach is one comparison after building two strings: O(n) time and O(n) space for the copies.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: '"121" == "121"' },
          ],
        },
      ],
    },
    {
      id: "reverse-number",
      name: "Reverse the whole number",
      tagline: "Rebuild the number digit by digit with arithmetic, then compare it with the original.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if x < 0: return False",
        "copy, reverse = x, 0",
        "while copy:",
        "    reverse = reverse * 10 + copy % 10",
        "    copy //= 10",
        "return x == reverse",
      ],
      code: `def is_palindrome(x):
    if x < 0:
        return False
    copy, reverse = x, 0
    while copy:
        reverse = reverse * 10 + copy % 10
        copy //= 10
    return x == reverse`,
      steps: [
        {
          title: "Negative? 121 < 0 → no",
          body:
            "The sign would be lost when reversing, so negatives are rejected before any math. `121` is positive, so we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", values: [1, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "121" },
                { name: "x < 0", value: "False" },
              ],
            },
          ],
        },
        {
          title: "copy = 121, reverse = 0",
          body: "`copy` is the number still to peel; `reverse` accumulates digits from the right.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits", values: [1, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "copy", value: "121" },
                { name: "reverse", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First peel: 121 % 10 = 1 → reverse = 1",
          body:
            "`copy % 10` is the last digit. Push it onto `reverse`: `reverse = 0 * 10 + 1 = 1`.\n\n`copy` still holds 121 here - nothing is dropped yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "last digit", index: 2 }],
            },
            { kind: "calc", left: "121", op: "mod", right: "10", result: "1" },
            { kind: "calc", label: "reverse = reverse × 10 + digit", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Drop it: 121 // 10 = 12",
          body:
            "Integer division by 10 removes the digit we just used: `copy = 12`. The loop repeats while `copy` is non-zero.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "active" },
            },
            { kind: "calc", left: "121", op: "//", right: "10", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "copy", value: "12" },
                { name: "reverse", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second round: 12 → 1",
          body:
            "`12 % 10 = 2`, so `reverse = 1 * 10 + 2 = 12`. Then `copy = 12 // 10 = 1`, which is still non-zero - the loop continues.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "active" },
            },
            { kind: "calc", left: "12", op: "mod", right: "10", result: "2" },
            { kind: "calc", left: "1 × 10", op: "+", right: "2", result: "12" },
            { kind: "calc", left: "12", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "copy", value: "1" },
                { name: "reverse", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Third round: 1 → 0",
          body:
            "`1 % 10 = 1`, so `reverse = 12 * 10 + 1 = 121`. Then `copy = 1 // 10 = 0` and the loop ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "out", 0: "found" },
            },
            { kind: "calc", left: "1", op: "mod", right: "10", result: "1" },
            { kind: "calc", left: "12 × 10", op: "+", right: "1", result: "121" },
            { kind: "calc", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "copy", value: "0" },
                { name: "reverse", value: "121" },
              ],
            },
          ],
        },
        {
          title: "121 == 121 → True",
          body:
            "The rebuilt reverse equals the original, so it is a palindrome. For `120` the reverse would be `21` and the comparison fails; for `0` the loop never runs and `0 == 0` succeeds.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "x", value: "121" },
                { name: "reverse", value: "121" },
                { name: "x == reverse", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "121 == 121" },
          ],
        },
      ],
    },
    {
      id: "reverse-half",
      name: "Reverse half the number",
      tagline: "Only rebuild the right half - stop as soon as the two halves meet in the middle.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if x < 0 or (x % 10 == 0 and x != 0): return False",
        "half = 0",
        "while x > half:",
        "    half = half * 10 + x % 10",
        "    x //= 10",
        "return x == half or x == half // 10",
      ],
      code: `def is_palindrome(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    half = 0
    while x > half:
        half = half * 10 + x % 10
        x //= 10
    return x == half or x == half // 10`,
      steps: [
        {
          title: "Guard: 121 % 10 = 1",
          body:
            "A non-zero number ending in 0 can never be a palindrome (`10` reversed is `01`). Compute `121 % 10 = 1` - not 0 - and `121` is positive, so the guard passes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "active" },
            },
            { kind: "calc", left: "121", op: "mod", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x < 0", value: "False" },
                { name: "ends in 0", value: "False" },
                { name: "return False?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "half = 0; 121 > 0 → enter the loop",
          body:
            "The loop moves digits from `x` to `half` until `half` has at least as many digits as `x`. At that point the middle has been crossed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "half", value: "0" },
                { name: "x > half", value: "True (121 > 0)" },
              ],
            },
          ],
        },
        {
          title: "Move one digit: half = 0×10 + 1 = 1",
          body: "`x % 10 = 121 % 10 = 1` is appended to `half`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "x % 10", index: 2 }],
            },
            { kind: "calc", left: "121", op: "mod", right: "10", result: "1" },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Shrink x: 121 // 10 = 12",
          body:
            "The digit now lives on the other side: `x = 12`, `half = 1`. Since `12 > 1`, the loop continues.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "active" },
            },
            { kind: "calc", left: "121", op: "//", right: "10", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "12" },
                { name: "half", value: "1" },
                { name: "x > half", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Move again: half = 1×10 + 2 = 12",
          body: "`x % 10 = 12 % 10 = 2`, so `half` becomes 12.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "active" },
            },
            { kind: "calc", left: "12", op: "mod", right: "10", result: "2" },
            { kind: "calc", left: "1 × 10", op: "+", right: "2", result: "12" },
          ],
        },
        {
          title: "Shrink: 12 // 10 = 1 → stop",
          body:
            "Now `x = 1` and `half = 12`. `1 > 12` is false, so the loop stops. `x` holds the left half (plus the middle digit), `half` holds the reversed right half.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 1],
              states: { 2: "out", 1: "out", 0: "active" },
            },
            { kind: "calc", left: "12", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "half", value: "12" },
                { name: "x > half", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Compare: 1 == 12 // 10",
          body:
            "Odd length: `x` still contains the middle digit, so compare `x` with `half // 10`. Compute `12 // 10 = 1` first: `1 == 1` → true.\n\nFor even length (`1221`) the loop stops at `x = 12, half = 12` and the first check `x == half` matches directly.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "half", value: "12" },
                { name: "x == half", value: "False" },
                { name: "x == half // 10", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "odd length · middle digit ignored" },
          ],
        },
      ],
    },
  ],
};
