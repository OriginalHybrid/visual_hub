import type { Lesson } from "../../lib/types";

export const superPow: Lesson = {
  question: 372,
  statement:
    "Calculate `a^b mod 1337`, where `a` is a positive integer and `b` is an extremely large positive integer given as an array of its decimal digits. Return the result as an integer.",
  example: {
    input: "a = 2, b = [3]",
    output: "8",
    explanation: "The digits [3] mean b = 3, and 2³ = 8. With b = [1, 0] the exponent is 10 and 2¹⁰ = 1024.",
  },
  tags: ["Math", "Divide and Conquer"],
  approaches: [
    {
      id: "expand-exponent",
      name: "Expand the exponent",
      tagline: "Turn the digits into the actual exponent, then multiply a by itself that many times.",
      time: "O(10ⁿ) - the exponent has n digits",
      space: "O(1)",
      pseudocode: [
        "exp = 0",
        "for digit in b:",
        "    exp = exp * 10 + digit",
        "result = 1",
        "for _ in range(exp):",
        "    result = result * a % 1337",
        "return result",
      ],
      code: `def super_pow(a, b):
    exp = 0
    for digit in b:
        exp = exp * 10 + digit
    result = 1
    for _ in range(exp):
        result = result * a % 1337
    return result`,
      steps: [
        {
          title: "Digits → exponent",
          body:
            "`b` stores the exponent in decimal, most significant digit first. Each digit shifts the value so far by one decimal place: `exp = exp * 10 + digit`.\n\nWith `b = [3]`: `0 * 10 + 3 = 3`, so the exponent is 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "b", values: [3], pointers: [{ name: "digit", index: 0 }] },
            { kind: "calc", left: "0 × 10", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "exp", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pass 1: 1 × 2 = 2",
          body:
            "`result` starts at 1 - the multiplicative identity - and absorbs one factor of `a` per pass: `result = result * a % 1337`.\n\nPass 1: `1 × 2 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "active" }, { name: "passes left", value: "2" }] },
          ],
        },
        {
          title: "Pass 2: 2 × 2 = 4",
          body:
            "The loop body never changes - only the running product does.\n\nAfter two passes `result = 2² = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "result", value: "4", state: "active" }, { name: "passes left", value: "1" }] },
          ],
        },
        {
          title: "Pass 3: 4 × 2 = 8 → loop ends",
          body:
            "One more factor: `4 × 2 = 8`. `range(3)` is exhausted, so the loop stops.\n\nThe `% 1337` never triggered here because 8 is tiny, but it keeps `result` small once the numbers grow.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdictText: "3 of 3 passes done" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "found" }, { name: "passes left", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "`result = 8 = 2³`, the answer for `a = 2, b = [3]`.\n\nNow look at the pass count: `b = [1, 0]` means 10 passes, `b = [9, 9, 9]` means 999. A 200,000-digit `b` would mean about 10^200000 multiplications.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Exponential in the number of digits",
            text: "Each extra digit multiplies the work by 10, so the loop grows as fast as the number b represents. Correct, but hopeless for real input.",
          },
          visual: [{ kind: "answer", label: "return", value: "8", sub: "2³" }],
        },
      ],
    },
    {
      id: "builtin-pow",
      name: "Build the exponent + pow",
      tagline: "Assemble the exponent as a real integer, then let pow(base, exp, mod) do fast modular exponentiation.",
      time: "O(n) modular multiplications after building exp",
      space: "O(n) for the big exponent",
      pseudocode: [
        "exp = 0",
        "for digit in b:",
        "    exp = exp * 10 + digit",
        "return pow(a, exp, 1337)",
      ],
      code: `def super_pow(a, b):
    exp = 0
    for digit in b:
        exp = exp * 10 + digit
    return pow(a, exp, 1337)`,
      steps: [
        {
          title: "First digit: exp = 1",
          body:
            "Rebuild the exponent from the digits, exactly as before. First digit of `b = [1, 0]`: `0 * 10 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "b", values: [1, 0], pointers: [{ name: "digit", index: 0 }] },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "exp", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Second digit: exp = 1·10 + 0 = 10",
          body:
            "Appending a digit shifts everything left: `1 * 10 + 0 = 10`.\n\nThis is the whole number b - and for a long array it would be a big integer with thousands of digits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "b", values: [1, 0], pointers: [{ name: "digit", index: 1 }] },
            { kind: "calc", left: "1 × 10", op: "+", right: "0", result: "10" },
            { kind: "vars", items: [{ name: "exp", value: "10", state: "found" }] },
          ],
        },
        {
          title: "pow squares its way up: 2¹⁰ = 1024",
          body:
            "`pow(2, 10, 1337)` never multiplies ten times. It uses the binary form of the exponent, `10 = 1010₂`, repeatedly squaring the base and multiplying in the powers whose bit is set.\n\n`2^10 = 2^8 · 2^2 = 256 × 4 = 1024`, and `1024 % 1337 = 1024`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "squares of 2",
              entries: [
                { key: "2^1", value: "2" },
                { key: "2^2", value: "4", state: "found" },
                { key: "2^4", value: "16" },
                { key: "2^8", value: "256", state: "found" },
              ],
            },
            { kind: "calc", label: "bits 8 and 2 are set", left: "256", op: "×", right: "4", result: "1024" },
            { kind: "calc", label: "take the modulus", left: "1024", op: "%", right: "1337", result: "1024" },
          ],
        },
        {
          title: "Return 1024",
          body:
            "`2^10 mod 1337 = 1024`, matching the known 2¹⁰ = 1024 (smaller than 1337, so the modulus changes nothing).\n\nThis is O(log exp) = O(n) multiplications - fast. The catch: `exp` itself is still an n-digit big integer sitting in memory, which is what the next approach avoids.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "1024", sub: "pow(2, 10, 1337)" }],
        },
      ],
    },
    {
      id: "digit-by-digit",
      name: "Pow digit by digit",
      tagline: "Never build the huge exponent: each new digit only needs result^10 · a^digit mod 1337.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 1",
        "for digit in b:",
        "    result = pow(result, 10, 1337) * pow(a, digit, 1337) % 1337",
        "return result",
      ],
      code: `def super_pow(a, b):
    result = 1
    for digit in b:
        result = pow(result, 10, 1337) * pow(a, digit, 1337) % 1337
    return result`,
      steps: [
        {
          title: "result = 1 · scan digits left to right",
          body:
            "Keep the invariant **result = a^prefix mod 1337**, where prefix is the number read so far. Appending a digit `d` turns prefix `P` into `10P + d`, and `a^(10P+d) = (a^P)^10 · a^d`.\n\nSo one digit costs one `pow(result, 10)` and one `pow(a, digit)` - never more. Trace `a = 2, b = [1, 0]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "b", values: [1, 0], pointers: [{ name: "digit", index: 0 }] },
            { kind: "vars", items: [{ name: "result", value: "1" }, { name: "a", value: "2" }] },
          ],
        },
        {
          title: "Digit 1 · result¹⁰ = 1¹⁰ = 1",
          body:
            "First half of the update: raise the current result to the 10th power, mod 1337. With `result = 1`: `1¹⁰ = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1^10", op: "%", right: "1337", result: "1" },
            { kind: "vars", items: [{ name: "prefix", value: "0" }, { name: "result", value: "1" }] },
          ],
        },
        {
          title: "Digit 1 · a^digit = 2¹ = 2",
          body: "Second half: `a` raised to the digit, mod 1337. `2¹ = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2^1", op: "%", right: "1337", result: "2" },
          ],
        },
        {
          title: "Combine: 1 × 2 % 1337 = 2",
          body:
            "Multiply the two halves and take the modulus: `1 × 2 = 2`, and `2 % 1337 = 2`.\n\nCheck: prefix 1 → a¹ = 2. ✓",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "reduce", left: "2", op: "%", right: "1337", result: "2" },
            { kind: "vars", items: [{ name: "prefix", value: "1" }, { name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Digit 0 · result¹⁰ = 2¹⁰ = 1024",
          body:
            "Next digit 0. Raise the result to the 10th power: `2¹⁰ = 1024`, and `1024 % 1337 = 1024`.\n\nThis is the old exponent multiplied by 10 - the digit shift in action.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2^10", op: "%", right: "1337", result: "1024" },
            { kind: "vars", items: [{ name: "prefix", value: "1" }, { name: "result", value: "2" }] },
          ],
        },
        {
          title: "Digit 0 · a^digit = 2⁰ = 1",
          body: "Anything to the power 0 is 1: `2⁰ = 1`. Appending a 0 changes the prefix but contributes no extra factor of `a`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2^0", op: "%", right: "1337", result: "1" },
          ],
        },
        {
          title: "Combine: 1024 × 1 % 1337 = 1024",
          body:
            "`1024 × 1 = 1024`, already below 1337, so the modulus keeps it.\n\nCheck: prefix 10 → a¹⁰ = 1024. ✓ The loop is done - two digits, two constant-size updates.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why not pow(a, b mod 1336)?",
            text: "Fermat's little theorem needs a prime modulus and a coprime base. 1337 = 7 × 191 is not prime, so reducing the exponent like that can give a wrong answer - this recurrence is always safe.",
          },
          visual: [
            { kind: "calc", left: "1024", op: "×", right: "1", result: "1024" },
            { kind: "calc", label: "reduce", left: "1024", op: "%", right: "1337", result: "1024" },
            { kind: "answer", label: "return", value: "1024", sub: "a = 2, b = [1, 0] · for b = [3] it returns 8" },
          ],
        },
      ],
    },
  ],
};
