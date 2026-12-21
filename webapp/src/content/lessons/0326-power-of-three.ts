import type { Lesson } from "../../lib/types";

export const powerOfThree: Lesson = {
  question: 326,
  statement:
    "Given an integer `n`, return `true` if it is a power of three, otherwise `false`. An integer `n` is a power of three if there exists an integer `x` such that `n == 3ˣ`.",
  example: {
    input: "n = 27",
    output: "true",
    explanation: "27 = 3³.",
  },
  tags: ["Math", "Recursion"],
  approaches: [
    {
      id: "loop-division",
      name: "Loop division",
      tagline: "Strip one factor of 3 at a time - a power of 3 must land exactly on 1.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n < 1: return False",
        "while n % 3 == 0:",
        "    n //= 3",
        "return n == 1",
      ],
      code: `def is_power_of_three(n):
    if n < 1:
        return False
    while n % 3 == 0:
        n //= 3
    return n == 1`,
      steps: [
        {
          title: "n = 27 is positive",
          body:
            "Powers of three are `1, 3, 9, 27, 81, ...` - all positive. So the first gate throws away everything below 1.\n\n`27 < 1` is false, so 27 continues. With `n = 0` or `n = -1` the function would return `False` right here, before any division.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "powers of 3",
              values: [1, 3, 9, 27, 81],
              states: { 3: "active" },
              caption: "27 is 3³ - the value we are testing",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "27" },
                { name: "n < 1", value: "False" },
                { name: "action", value: "continue", state: "new" },
              ],
            },
          ],
        },
        {
          title: "27 % 3 = 0 → divide",
          body:
            "The loop asks one question: does 3 still divide `n`? Compute the remainder before deciding anything.\n\n`27 = 3 × 9` exactly, so the remainder is 0 and the loop body runs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "27",
              op: "%",
              right: "3",
              result: "0",
              verdictText: "remainder 0 → enter the loop",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "27" },
                { name: "factors removed", value: "0" },
              ],
            },
          ],
        },
        {
          title: "27 // 3 = 9",
          body:
            "Divide away one factor of 3: `27 // 3 = 9`. One factor removed, and the loop starts over with the smaller number.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "27", op: "÷", right: "3", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9", state: "active" },
                { name: "factors removed", value: "1" },
              ],
            },
          ],
        },
        {
          title: "9 % 3 = 0 → divide again",
          body:
            "`9 = 3 × 3`, so the remainder is 0 again and the body runs once more.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdictText: "remainder 0 → enter the loop",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "factors removed", value: "1" },
              ],
            },
          ],
        },
        {
          title: "9 // 3 = 3",
          body:
            "Another division: `9 // 3 = 3`. Two factors of 3 are gone; `n` is now 3 itself.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "9", op: "÷", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3", state: "active" },
                { name: "factors removed", value: "2" },
              ],
            },
          ],
        },
        {
          title: "3 % 3 = 0 → last division",
          body:
            "`3 = 3 × 1`, remainder 0 - so this is the last time the body runs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdictText: "remainder 0 → enter the loop",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "factors removed", value: "2" },
              ],
            },
          ],
        },
        {
          title: "3 // 3 = 1",
          body:
            "`3 // 3 = 1`. Three factors removed in total: `27 = 3³`, and what is left is exactly 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "÷", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "active" },
                { name: "factors removed", value: "3" },
              ],
            },
          ],
        },
        {
          title: "1 % 3 = 1 → loop stops",
          body:
            "Now `1 % 3 = 1`: 3 does not divide 1, so the loop exits without touching `n` again.\n\nThis is where a non-power gets caught - for `n = 12` the loop would stop at 4 instead of 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "3",
              result: "1",
              verdictText: "remainder 1 → exit the loop",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "12 after one division", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1 == 1 → True",
          body:
            "The final check is `n == 1`. A power of 3 has all its factors stripped away and lands on 1; anything else lands somewhere else (12 lands on 4).\n\nSo 27 is a power of three.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "all factors of 3 removed",
            },
            { kind: "answer", label: "return", value: "True", sub: "27 = 3³" },
          ],
        },
      ],
    },
    {
      id: "base3-digit-sum",
      name: "Base-3 digit sum",
      tagline: "In base 3 a power of 3 is a 1 followed by zeros - so the digit sum is exactly 1.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n < 1: return False",
        "digit_sum = 0",
        "while n:",
        "    digit_sum += n % 3",
        "    n //= 3",
        "return digit_sum == 1",
      ],
      code: `def is_power_of_three(n):
    if n < 1:
        return False
    digit_sum = 0
    while n:
        digit_sum += n % 3
        n //= 3
    return digit_sum == 1`,
      steps: [
        {
          title: "Peel digits in base 3",
          body:
            "Taking `n % 3` and then `n // 3` reads `n` digit by digit in base 3, least significant first.\n\nA power of 3 is `1` followed by zeros in base 3 (`27 = 1000₃`), so its digits sum to exactly 1 - and no other positive number has that property.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "27" },
                { name: "digit_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "27: digit 0, next n = 9",
          body:
            "`27 % 3 = 0` - the least significant digit is 0, so `digit_sum` stays 0. Then `27 // 3 = 9` shifts the number one digit right.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "27", op: "%", right: "3", result: "0", verdictText: "digit 0" },
            { kind: "calc", left: "27", op: "÷", right: "3", result: "9" },
            { kind: "array", label: "digits (least → most)", values: [0], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "digit_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "9: digit 0, next n = 3",
          body:
            "`9 % 3 = 0` → another zero digit, and `9 // 3 = 3`. The sum is still untouched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "9", op: "%", right: "3", result: "0", verdictText: "digit 0" },
            { kind: "calc", left: "9", op: "÷", right: "3", result: "3" },
            { kind: "array", label: "digits (least → most)", values: [0, 0], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "digit_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3: digit 0, next n = 1",
          body:
            "`3 % 3 = 0` and `3 // 3 = 1`. Three zeros collected - in base 3, 27 looks like 1000 so far.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdictText: "digit 0" },
            { kind: "calc", left: "3", op: "÷", right: "3", result: "1" },
            { kind: "array", label: "digits (least → most)", values: [0, 0, 0], states: { 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "digit_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1: digit 1, digit_sum = 1",
          body:
            "`1 % 3 = 1` - the leading digit. Add it: `digit_sum = 0 + 1 = 1`. Then `1 // 3 = 0`, so the next `while n` check will fail.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "3", result: "1", verdictText: "digit 1" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "÷", right: "3", result: "0" },
            {
              kind: "array",
              label: "digits (least → most)",
              values: [0, 0, 0, 1],
              states: { 3: "active" },
              caption: "read backwards: 1000₃ = 27",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "digit_sum", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → loop ends",
          body:
            "`while n` is truthy only for non-zero n. With `n = 0` the loop is over and every base-3 digit has been added.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "while n", value: "False" },
                { name: "digit_sum", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Contrast n = 12: digit_sum = 2",
          body:
            "`12 = 110₃`: digits 0, 1, 1 → `digit_sum = 2`, so the final check `2 == 1` fails. Only numbers with exactly one 1-digit and all other digits 0 pass.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "12 in base 3", values: [0, 1, 1], caption: "least → most significant" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "digit_sum = 2 ≠ 1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return digit_sum == 1 → True",
          body:
            "Every digit was peeled off and only one of them was non-zero - a single 1 - so 27 is a power of three.\n\nThe loop runs O(log₃ n) times, once per base-3 digit.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "exactly one base-3 digit is 1",
            },
            { kind: "answer", label: "return", value: "True", sub: "27 = 1000₃" },
          ],
        },
      ],
    },
    {
      id: "integer-limit",
      name: "Integer limit",
      tagline: "The largest 32-bit power of 3 is divisible by every smaller power of 3 - one modulo decides.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "biggest = 3 ** 19        # 1162261467",
        "return biggest % n == 0",
      ],
      code: `def is_power_of_three(n):
    if n <= 0:
        return False
    return (3 ** 19) % n == 0`,
      steps: [
        {
          title: "3¹⁹ is the largest 32-bit power of 3",
          body:
            "In a signed 32-bit integer the maximum is `2³¹ - 1 = 2147483647`. Compute the powers of 3 around it: `3¹⁹ = 1162261467` fits, but `3²⁰ = 3486784401` does not.\n\nSo 3¹⁹ is the biggest power of three the judge can ever hand us.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3486784401",
              op: ">",
              right: "2147483647",
              result: "True",
              verdict: "too-big",
              verdictText: "3²⁰ overflows 32 bits",
            },
            {
              kind: "vars",
              items: [
                { name: "3¹⁹", value: "1162261467", state: "active" },
                { name: "2³¹ - 1", value: "2147483647" },
                { name: "3²⁰", value: "3486784401", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → guard returns False",
          body:
            "Zero is not a power of three. The guard also matters for safety: `1162261467 % 0` would crash with a division by zero.\n\n`0 > 0` is false, so return `False` immediately.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "n > 0", value: "False" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "n = -1 → guard returns False",
          body:
            "A negative number can never be 3ˣ for an integer x. `-1 > 0` is false, so the function returns `False` without ever reaching the modulo.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "-1" },
                { name: "n > 0", value: "False" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "n = 27 passes: 27 > 0",
          body:
            "For the real test `27 > 0` is true, so the guard lets it through to the modulo.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "27" },
                { name: "n > 0", value: "True" },
                { name: "action", value: "compute modulo", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1162261467 % 27 = 0",
          body:
            "`3¹⁹ = 3³ · 3¹⁶` and `3³ = 27`, so 27 divides 1162261467 exactly - the remainder is 0.\n\nCompute it before trusting it: the division leaves nothing behind.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1162261467",
              op: "%",
              right: "27",
              result: "0",
              verdict: "match",
              verdictText: "exact divisor",
            },
            {
              kind: "vars",
              items: [
                { name: "3¹⁹", value: "3³ · 3¹⁶" },
                { name: "n", value: "3³ = 27" },
              ],
            },
          ],
        },
        {
          title: "Contrast: 1162261467 % 12 = 3",
          body:
            "Why is the remainder enough? If `d` divides 3¹⁹, every prime factor of `d` must be 3 - so `d` is itself a power of 3.\n\n12 = 3 × 4 still carries a factor 4, and the remainder is 3, not 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1162261467",
              op: "%",
              right: "12",
              result: "3",
              verdictText: "remainder 3 → not a power of 3",
            },
            {
              kind: "vars",
              items: [
                { name: "12 = 3 × 4", value: "has factor 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return True for 27",
          body:
            "The remainder was 0, so `(3 ** 19) % 27 == 0` is true and the function returns `True`.\n\nOne modulo, no loop - constant time for every input.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1162261467",
              op: "%",
              right: "27",
              result: "0",
              verdict: "match",
              verdictText: "→ True",
            },
            { kind: "answer", label: "return", value: "True", sub: "27 = 3³ · O(1) time" },
          ],
        },
      ],
    },
  ],
};
