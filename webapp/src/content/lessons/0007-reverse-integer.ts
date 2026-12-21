import type { Lesson } from "../../lib/types";

export const reverseInteger: Lesson = {
  question: 7,
  statement:
    "Given a signed 32-bit integer `x`, return `x` with its digits reversed. If the reversed value falls outside the signed 32-bit range `[-2^31, 2^31 - 1]`, return `0` instead.",
  example: {
    input: "x = 123",
    output: "321",
    explanation: "123 read backwards is 321.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "string-reverse",
      name: "String reverse",
      tagline: "Turn the number into text, flip the characters, turn it back.",
      time: "O(log x)",
      space: "O(log x)",
      pseudocode: [
        "sign = -1 if x < 0 else 1",
        "digits = str(abs(x))[::-1]",
        "result = sign * int(digits)",
        "if result < -2**31 or result > 2**31 - 1:",
        "    return 0",
        "return result",
      ],
      code: `def reverse(x):
    sign = -1 if x < 0 else 1
    digits = str(abs(x))[::-1]
    result = sign * int(digits)
    if result < -2**31 or result > 2**31 - 1:
        return 0
    return result`,
      steps: [
        {
          title: "x = 123: sign and digits",
          body:
            "`123` is positive, so `sign = 1`. Its digits as a string are `\"123\"`.\n\nStrings make digit reversal trivial in Python - no arithmetic at all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "str(x)",
              chars: true,
              values: ["1", "2", "3"],
              caption: "the digits of x, left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "123" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Reverse the string: [::-1]",
          body:
            "The slice `[::-1]` walks the string backwards: `\"123\"` → `\"321\"`.\n\nThe last digit of `x` becomes the first digit of the result - the small labels under the cells show where each character came from.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["3", "2", "1"],
              indexLabels: [2, 1, 0],
              caption: "reversed - index labels are the original positions",
            },
            {
              kind: "vars",
              items: [{ name: "digits", value: '"321"', state: "new" }],
            },
          ],
        },
        {
          title: "Back to int and apply the sign",
          body:
            "`int(\"321\")` is `321`, then `sign * 321 = 321`.\n\nFor `x = -123` the same code returns `-321`: the digits are reversed, the sign is carried separately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "result", left: "1", op: "×", right: "321", result: "321" },
            {
              kind: "vars",
              items: [{ name: "result", value: "321", state: "found" }],
            },
          ],
        },
        {
          title: "Overflow example: 1534236469",
          body:
            "Reversing `1534236469` gives `9646324351` - larger than `2^31 − 1 = 2147483647`.\n\nA 32-bit int cannot hold it, so this input must return `0`. This is the case the problem exists for.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str(x)[::-1]",
              chars: true,
              values: ["9", "6", "4", "6", "3", "2", "4", "3", "5", "1"],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "9646324351", state: "active" },
                { name: "max", value: "2147483647" },
                { name: "fits 32 bits", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "321 is inside the range → return",
          body:
            "Our result `321` satisfies `-2147483648 ≤ 321 ≤ 2147483647`, so the guard lets it through and we return it.\n\nThe check runs on the final Python integer, which is safe only because Python integers never overflow.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "321", state: "found" },
                { name: "min", value: "-2147483648" },
                { name: "max", value: "2147483647" },
                { name: "fits 32 bits", value: "yes", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "321",
              sub: "O(log x) time · O(log x) space",
            },
          ],
        },
      ],
    },
    {
      id: "math-pop-push",
      name: "Math pop/push",
      tagline: "Peel digits off with % 10 and push them back with result * 10 + digit.",
      time: "O(log x)",
      space: "O(1)",
      pseudocode: [
        "sign = -1 if x < 0 else 1",
        "x = abs(x)",
        "result = 0",
        "while x:",
        "    digit = x % 10",
        "    result = result * 10 + digit",
        "    x //= 10",
        "result *= sign",
        "if not -2**31 <= result <= 2**31 - 1:",
        "    return 0",
        "return result",
      ],
      code: `def reverse(x):
    sign = -1 if x < 0 else 1
    x = abs(x)
    result = 0
    while x:
        digit = x % 10
        result = result * 10 + digit
        x //= 10
    result *= sign
    if not -2**31 <= result <= 2**31 - 1:
        return 0
    return result`,
      steps: [
        {
          title: "Peel with % 10, push with * 10 + digit",
          body:
            "The arithmetic version never builds a string. `x % 10` reads the last digit, `x // 10` removes it, and `result * 10 + digit` pushes the digit onto the right of the result.\n\nSet up: `sign = 1`, `x = abs(123) = 123`, `result = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              caption: "digits of x, left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "123" },
                { name: "sign", value: "+1" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop the last digit: 123 % 10 = 3",
          body:
            "Read the rightmost digit of `x` with `% 10`: `123 % 10 = 3`.\n\nThe cell it came from is highlighted - after the next step it is gone from `x`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              states: { 2: "active" },
              pointers: [{ name: "digit", index: 2 }],
            },
            {
              kind: "calc",
              left: "123",
              op: "%",
              right: "10",
              result: "3",
            },
            {
              kind: "vars",
              items: [{ name: "digit", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: "Push it: 0 × 10 + 3 = 3",
          body:
            "Push: `result = 0 * 10 + 3 = 3`. Shift: `x = 123 // 10 = 12`.\n\n`3` is now the leftmost digit of `result`, and it has left `x`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active", 1: "active", 2: "out" },
            },
            { kind: "calc", label: "push", left: "0 × 10", op: "+", right: "3", result: "3" },
            { kind: "calc", label: "shift", left: "123", op: "//", right: "10", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "found" },
                { name: "x", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Pop again: 12 % 10 = 2",
          body:
            "The next digit of `12` is `2`.\n\nNotice the loop always works on the shortened `x` - digits already pushed are never touched again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active", 1: "active", 2: "out" },
              pointers: [{ name: "digit", index: 1 }],
            },
            { kind: "calc", left: "12", op: "%", right: "10", result: "2" },
            {
              kind: "vars",
              items: [{ name: "digit", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Push: 3 × 10 + 2 = 32",
          body:
            "`result = 3 * 10 + 2 = 32`, then `x = 12 // 10 = 1`.\n\nEach push shifts the old digits one decimal place left before adding the new one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active", 1: "out", 2: "out" },
            },
            { kind: "calc", label: "push", left: "3 × 10", op: "+", right: "2", result: "32" },
            { kind: "calc", label: "shift", left: "12", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "32", state: "found" },
                { name: "x", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last digit: 32 × 10 + 1 = 321",
          body:
            "Pop `1`, push: `32 * 10 + 1 = 321`. Then `x = 1 // 10 = 0`, so the `while x` loop stops.\n\nAll digits have been transferred, in reverse order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", label: "push", left: "32 × 10", op: "+", right: "1", result: "321" },
            { kind: "calc", label: "shift", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "321", state: "found" },
                { name: "x", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Apply the sign: 321 × 1 = 321",
          body:
            "`result *= sign` restores the original sign. For `x = -123`, `sign = -1` and the result becomes `-321`.\n\nDigits reversed, sign preserved.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "321", op: "×", right: "1", result: "321" },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "+1" },
                { name: "result", value: "321", state: "found" },
              ],
            },
          ],
        },
        {
          title: "32-bit guard: 321 fits → return",
          body:
            "The signed 32-bit range is `[-2147483648, 2147483647]`. `321` fits, so return it. An input like `1534236469` would produce `9646324351` here and be rejected with `0`.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "The guard in fixed-width languages",
            text: "In C++ or Java 9646324351 cannot even be computed - the check result > (2^31 - 1) // 10 must run before multiplying. Python integers are unbounded, so checking the final value is enough.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "321", state: "found" },
                { name: "min", value: "-2147483648" },
                { name: "max", value: "2147483647" },
                { name: "fits 32 bits", value: "yes", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "321",
              sub: "O(log x) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
