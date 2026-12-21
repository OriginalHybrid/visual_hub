import type { Lesson } from "../../lib/types";

export const divideTwoIntegers: Lesson = {
  question: 29,
  statement:
    "Given two integers `dividend` and `divisor`, divide them without using multiplication, division or the `%` operator. Truncate toward zero and clamp the result into the signed 32-bit range `[-2^31, 2^31 - 1]`.",
  example: {
    input: "dividend = 10, divisor = 3",
    output: "3",
    explanation: "10 / 3 = 3.33…, truncated toward zero it is 3.",
  },
  tags: ["Math", "Bit Manipulation"],
  approaches: [
    {
      id: "repeated-subtraction",
      name: "Repeated subtraction",
      tagline: "How many times does the divisor fit? Subtract it one at a time and count.",
      time: "O(dividend / divisor)",
      space: "O(1)",
      pseudocode: [
        "negative = (dividend < 0) != (divisor < 0)",
        "dividend, divisor = abs(dividend), abs(divisor)",
        "count = 0",
        "while dividend >= divisor:",
        "    dividend -= divisor",
        "    count += 1",
        "count = -count if negative else count",
        "return min(count, 2**31 - 1)",
      ],
      code: `def divide(dividend, divisor):
    negative = (dividend < 0) != (divisor < 0)
    dividend, divisor = abs(dividend), abs(divisor)
    count = 0
    while dividend >= divisor:
        dividend -= divisor
        count += 1
    count = -count if negative else count
    return min(count, 2**31 - 1)`,
      steps: [
        {
          title: "Sign first, then magnitude",
          body:
            "The quotient is negative exactly when the inputs have different signs: `negative = False` here, since 10 and 3 are both positive.\n\nThen work with `abs(10) = 10` and `abs(3) = 3`. The loop counts how many times 3 fits into 10.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "10" },
                { name: "divisor", value: "3" },
                { name: "negative", value: "False", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "10 ≥ 3 → subtract: 10 − 3 = 7",
          body:
            "The loop condition holds, so remove one divisor: `10 − 3 = 7`, and count it: `count = 1`.\n\n7 is still at least 3, so the loop will run again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "3", result: "7", verdict: "too-big", verdictText: "7 ≥ 3 → subtract again" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "7", state: "new" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "7 ≥ 3 → subtract: 7 − 3 = 4",
          body:
            "Again: `7 − 3 = 4`, `count = 2`.\n\nEach pass removes exactly one divisor - the quotient grows by exactly 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "3", result: "4", verdict: "too-big", verdictText: "4 ≥ 3 → subtract again" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "4", state: "new" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "4 ≥ 3 → subtract: 4 − 3 = 1",
          body:
            "One more time: `4 − 3 = 1`, `count = 3`.\n\nNow the remainder 1 is smaller than the divisor 3 - nothing more fits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < 3 → stop after this" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "1", state: "new" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → loop ends",
          body:
            "The condition `1 ≥ 3` is false, so the loop exits with remainder 1 and `count = 3`.\n\nThat remainder is exactly `10 − 3·3` - the part that no longer fits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdictText: "loop condition fails → exit" },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "remainder", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "`negative` is False, so count stays 3, and the clamp `min(3, 2^31 − 1)` keeps it. The only value that can overflow is `-2^31 / -1 = 2^31`, which is capped at `2^31 − 1`.\n\nThe cost is one subtraction per unit of quotient - terrible for `dividend = 2^31 − 1, divisor = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "clamp", left: "3", op: "≤", right: "2^31 − 1", result: "True", verdict: "match", verdictText: "fits → no clamping" },
            { kind: "answer", label: "return", value: "3", sub: "10 // 3 · remainder 1" },
          ],
        },
      ],
    },
    {
      id: "double-and-subtract",
      name: "Double and subtract",
      tagline: "Subtract the divisor in growing powers of two - each pass removes many divisors at once.",
      time: "O(log² n)",
      space: "O(1)",
      pseudocode: [
        "positive = (dividend < 0) == (divisor < 0)",
        "dividend, divisor = abs(dividend), abs(divisor)",
        "result = 0",
        "while dividend >= divisor:",
        "    inc, count = divisor, 1",
        "    while dividend >= inc:",
        "        dividend -= inc",
        "        result += count",
        "        inc <<= 1          # inc = inc * 2",
        "        count <<= 1        # count = count * 2",
        "result = result if positive else -result",
        "return clamp(result, -2^31, 2^31 - 1)",
      ],
      code: `def divide(dividend, divisor):
    positive = (dividend < 0) == (divisor < 0)
    dividend, divisor = abs(dividend), abs(divisor)
    result = 0
    while dividend >= divisor:
        inc, count = divisor, 1
        while dividend >= inc:
            dividend -= inc
            result += count
            inc <<= 1
            count <<= 1
    result = result if positive else -result
    return min(max(-2**31, result), 2**31 - 1)`,
      steps: [
        {
          title: "Sign check and absolute values",
          body:
            "`positive = (10 < 0) == (3 < 0)` is `False == False` → `True`. Both inputs are made positive; the sign is applied only at the very end.\n\n`result` accumulates the quotient.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "10" },
                { name: "divisor", value: "3" },
                { name: "positive", value: "True", state: "muted" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Outer pass: 10 ≥ 3 → inc = 3, count = 1",
          body:
            "The outer loop runs while something still fits. Inside, `inc` is the current power-of-two multiple of the divisor: it starts at `3 × 1`.\n\n`count` tracks how many divisors `inc` represents - also a power of two.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "10", op: ">=", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "3", state: "new" },
                { name: "count", value: "1", state: "new" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "10 ≥ 3 → subtract 3, then double",
          body:
            "`10 − 3 = 7` and `result += 1` → 1. Then double the block: `inc = 6` represents `count = 2` divisors.\n\nSo the next subtraction removes 2 divisors at once instead of 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "3", result: "7" },
            { kind: "calc", label: "add to result", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "double the block", left: "3", op: "×", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "7", state: "new" },
                { name: "result", value: "1", state: "found" },
                { name: "inc", value: "6", state: "new" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "7 ≥ 6 → subtract 6, then double",
          body:
            "`7 − 6 = 1` and `result += 2` → 3: one more subtraction but two more divisors counted. Then `inc = 12`, `count = 4`.\n\nNow `1 < 12`, so the inner loop ends - and `1 < 3` ends the outer loop too.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "6", result: "1" },
            { kind: "calc", label: "add to result", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "double the block", left: "6", op: "×", right: "2", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "1", state: "new" },
                { name: "result", value: "3", state: "found" },
                { name: "inc", value: "12", state: "new" },
                { name: "count", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Both loops end: 1 < 12 and 1 < 3",
          body:
            "The inner check `1 ≥ 12` fails, then the outer check `1 ≥ 3` fails too - the remainder 1 is smaller than the divisor.\n\nTotal work: a few doublings instead of three one-by-one subtractions. For large quotients the saving is enormous.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "12", result: "True", verdictText: "inner loop ends" },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdictText: "outer loop ends" },
          ],
        },
        {
          title: "Return result = 3",
          body:
            "`positive` is True, so result stays 3, and the clamp keeps it inside `[-2^31, 2^31 − 1]`. With one negative input the same code returns `-3`.\n\nEach outer pass costs O(log n) doublings and there are O(log n) passes - O(log² n), effectively constant for 32-bit inputs.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "10 // 3 · remainder 1" }],
        },
      ],
    },
    {
      id: "binary-long-division",
      name: "Binary long division",
      tagline: "Walk the bits from high to low: whenever the shifted divisor fits, subtract it and set that quotient bit.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "positive = (dividend < 0) == (divisor < 0)",
        "dividend, divisor = abs(dividend), abs(divisor)",
        "result = 0",
        "for i from 31 down to 0:",
        "    if dividend >= divisor << i:",
        "        dividend -= divisor << i",
        "        result += 1 << i",
        "result = result if positive else -result",
        "return clamp(result, -2^31, 2^31 - 1)",
      ],
      code: `def divide(dividend, divisor):
    positive = (dividend < 0) == (divisor < 0)
    dividend, divisor = abs(dividend), abs(divisor)
    result = 0
    for i in range(31, -1, -1):
        if dividend >= divisor << i:
            dividend -= divisor << i
            result += 1 << i
    result = result if positive else -result
    return min(max(-2**31, result), 2**31 - 1)`,
      steps: [
        {
          title: "Sign, magnitude, and the bits of 10",
          body:
            "As before: `positive = True`, `dividend = 10`, `divisor = 3`, `result = 0`.\n\nThe loop looks at bit positions from 31 down to 0. 10 is `1010₂` - bits 31…4 are all 0, so nothing can ever be subtracted there. The array shows the low four bits; the labels are bit positions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dividend",
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
              caption: "10 = 1010₂ · high bits 31…4 are all 0",
            },
            {
              kind: "vars",
              items: [
                { name: "positive", value: "True", state: "muted" },
                { name: "dividend", value: "10" },
                { name: "divisor", value: "3" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 3 × 8 = 24 > 10 → skip",
          body:
            "`divisor << 3` means `3 × 2³ = 24`. Since `10 ≥ 24` is false, bit 3 of the quotient must be 0 - 8 divisors do not fit.\n\nNothing is subtracted; the bit stays unused.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dividend",
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "checking bit 3",
            },
            { kind: "calc", label: "divisor << 3", left: "3", op: "×", right: "8", result: "24", verdict: "too-big", verdictText: "24 > 10 → bit 3 is 0" },
          ],
        },
        {
          title: "i = 2: 3 × 4 = 12 > 10 → skip",
          body:
            "`3 × 2² = 12`, still more than 10. Bit 2 of the quotient is 0 as well.\n\nThe first two bits are decided without any subtraction.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dividend",
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "checking bit 2",
            },
            { kind: "calc", label: "divisor << 2", left: "3", op: "×", right: "4", result: "12", verdict: "too-big", verdictText: "12 > 10 → bit 2 is 0" },
          ],
        },
        {
          title: "i = 1: 3 × 2 = 6 ≤ 10 → take it",
          body:
            "`6 ≤ 10`, so 2 divisors fit: subtract `10 − 6 = 4` and set that quotient bit: `result += 2¹ = 2`.\n\nThe remaining dividend is 4 = `0100₂`, and `result = 10₂` so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dividend",
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              caption: "checking bit 1",
            },
            { kind: "calc", label: "divisor << 1", left: "3", op: "×", right: "2", result: "6", verdict: "too-small", verdictText: "6 ≤ 10 → take 2¹" },
            { kind: "calc", label: "subtract", left: "10", op: "−", right: "6", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "4 = 0100₂", state: "new" },
                { name: "result", value: "2 = 10₂", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 3 × 1 = 3 ≤ 4 → take it",
          body:
            "`3 ≤ 4`: subtract `4 − 3 = 1` and add `2⁰ = 1`, so `result = 2 + 1 = 3`.\n\nThe leftover 1 is smaller than 3 - the division is exact up to that remainder.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dividend",
              values: ["0", "1", "0", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "4 = 0100₂ · checking bit 0",
            },
            { kind: "calc", label: "divisor << 0", left: "3", op: "×", right: "1", result: "3", verdict: "too-small", verdictText: "3 ≤ 4 → take 2⁰" },
            { kind: "calc", label: "subtract", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dividend", value: "1 = 0001₂", state: "new" },
                { name: "result", value: "3 = 11₂", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Clamp and return 3",
          body:
            "`positive` is True so the sign step keeps 3. The clamp `min(max(-2^31, 3), 2^31 - 1)` changes nothing.\n\nOnly 32 bit positions are examined, each with one shift and one comparison - true O(log n), and O(1) for fixed-width integers.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "found" },
                { name: "min", value: "-2147483648" },
                { name: "max", value: "2147483647" },
                { name: "fits 32 bits", value: "yes", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "10 // 3 · remainder 1" },
          ],
        },
      ],
    },
  ],
};
