import type { Lesson } from "../../lib/types";

export const signOfTheProductOfAnArray: Lesson = {
  question: 1822,
  statement:
    "There is a function `signFunc(x)` that returns `1` if `x` is positive, `-1` if `x` is negative and `0` if `x` is zero. Given an integer array `nums`, let `product` be the product of all its values. Return `signFunc(product)`.",
  example: {
    input: "nums = [-1,-2,-3,-4,3,2,1]",
    output: "1",
    explanation: "(-1)(-2)(-3)(-4)(3)(2)(1) = 144, which is positive, so signFunc(144) = 1.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "multiply-all",
      name: "Multiply everything",
      tagline: "The literal reading: build the full product, then classify it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "product = 1",
        "for x in nums:",
        "    product *= x",
        "if product > 0: return 1",
        "if product < 0: return -1",
        "return 0",
      ],
      code: `def array_sign(nums):
    product = 1
    for x in nums:
        product *= x
    if product > 0:
        return 1
    if product < 0:
        return -1
    return 0`,
      steps: [
        {
          title: "Start the accumulator at 1",
          body:
            "A product needs an identity value to fold into: 1. We walk the array left to right and multiply each element into it.\n\nOnly the accumulator exists so far - no element has been touched.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              caption: "will be folded left to right",
            },
            { kind: "vars", items: [{ name: "product", value: "1" }] },
          ],
        },
        {
          title: "× (-1) → -1",
          body:
            "First element: `product = 1 · (-1) = -1`.\n\nA single negative factor makes the product negative.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "-1", result: "-1" },
          ],
        },
        {
          title: "× (-2) → 2",
          body:
            "`product = -1 · (-2) = 2`. A second negative flips the sign back - negatives cancel in pairs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "-1", op: "×", right: "-2", result: "2" },
          ],
        },
        {
          title: "× (-3) → -6",
          body:
            "`product = 2 · (-3) = -6`. Three negatives is an odd count, so we are negative again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "×", right: "-3", result: "-6" },
          ],
        },
        {
          title: "× (-4) → 24",
          body:
            "`product = -6 · (-4) = 24`. Four negatives - an even count - so the product is positive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "-6", op: "×", right: "-4", result: "24" },
          ],
        },
        {
          title: "× 3 → 72",
          body:
            "`product = 24 · 3 = 72`. A positive factor keeps the sign - only negatives flip it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "24", op: "×", right: "3", result: "72" },
          ],
        },
        {
          title: "× 2 → 144",
          body:
            "`product = 72 · 2 = 144`.\n\nThe magnitude is growing quickly - exactly the thing that makes this approach wasteful.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "active",
              },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "calc", left: "72", op: "×", right: "2", result: "144" },
          ],
        },
        {
          title: "× 1 → 144",
          body:
            "`product = 144 · 1 = 144`. The last factor is neutral, and the loop is done.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "active",
              },
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "calc", left: "144", op: "×", right: "1", result: "144" },
          ],
        },
        {
          title: "Positive → return 1",
          body:
            "`144 > 0`, so the first branch wins and we return 1. The entire product was built just to answer one question: is it positive, negative or zero?",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The product is a red herring",
            text:
              "Only the sign matters, yet the magnitude explodes: for 10⁵ numbers around 100 the product has ~200,000 digits. Python big ints survive it, but fixed-width ints in C++ or Java overflow almost immediately.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            { kind: "vars", items: [{ name: "product", value: "144", state: "found" }] },
            { kind: "answer", label: "return", value: "1", sub: "144 > 0" },
          ],
        },
      ],
    },
    {
      id: "sign-only",
      name: "Multiply signs only",
      tagline: "A factor only matters through its sign: -1, 0 or 1.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "sign = 1",
        "for x in nums:",
        "    sign *= sign_of(x)      # -1, 0 or 1",
        "return sign",
      ],
      code: `def array_sign(nums):
    sign = 1
    for x in nums:
        sign *= (x > 0) - (x < 0)
    return sign`,
      steps: [
        {
          title: "Track only the sign",
          body:
            "Instead of the product, keep just its sign. Each factor collapses to -1, 0 or 1, so `sign` never leaves that tiny set - no big numbers, ever.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              caption: "each cell will become -1, 0 or 1",
            },
            { kind: "vars", items: [{ name: "sign", value: "1" }] },
          ],
        },
        {
          title: "x = -1 → multiply by -1",
          body:
            "For x = -1: `(x > 0) - (x < 0)` = `False - True` = `0 - 1` = -1. Then `sign = 1 · (-1) = -1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              label: "sign × sign_of(-1)",
              left: "1",
              op: "×",
              right: "-1",
              result: "-1",
            },
          ],
        },
        {
          title: "x = -2 → back to +1",
          body:
            "`sign_of(-2) = -1` again: `sign = -1 · (-1) = 1`. Two negatives cancel exactly like they did in the full product.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              label: "sign × sign_of(-2)",
              left: "-1",
              op: "×",
              right: "-1",
              result: "1",
            },
          ],
        },
        {
          title: "x = -3 → -1",
          body: "`sign = 1 · (-1) = -1`. An odd number of negatives seen so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              label: "sign × sign_of(-3)",
              left: "1",
              op: "×",
              right: "-1",
              result: "-1",
            },
          ],
        },
        {
          title: "x = -4 → +1",
          body: "`sign = -1 · (-1) = 1`. Four negatives - even - and the sign is positive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              label: "sign × sign_of(-4)",
              left: "-1",
              op: "×",
              right: "-1",
              result: "1",
            },
          ],
        },
        {
          title: "Positives are neutral",
          body:
            "For 3, 2 and 1, `sign_of(x) = 1 - 0 = 1`, so each multiplication leaves `sign` at 1.\n\nThe interesting work was already done by the negatives.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "compare",
                5: "compare",
                6: "compare",
              },
              pointers: [{ name: "x", index: 6 }],
            },
            {
              kind: "calc",
              label: "sign × (+1) × (+1) × (+1)",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Return the sign",
          body: "`sign = 1`. We never built 144 - we only ever multiplied ±1 values.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why this is exact",
            text:
              "sign(a · b) = sign(a) · sign(b), and sign_of(x) is exactly -1, 0 or 1. So the product of the signs is the sign of the product.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            { kind: "vars", items: [{ name: "sign", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "1", sub: "sign stayed inside {-1, 0, 1}" },
          ],
        },
      ],
    },
    {
      id: "count-negatives",
      name: "Count negatives",
      tagline: "Zero wins immediately; otherwise the sign is just the parity of the negative count.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "negatives = 0",
        "for x in nums:",
        "    if x == 0: return 0",
        "    if x < 0: negatives += 1",
        "return -1 if negatives % 2 else 1",
      ],
      code: `def array_sign(nums):
    negatives = 0
    for x in nums:
        if x == 0:
            return 0
        if x < 0:
            negatives += 1
    return -1 if negatives % 2 else 1`,
      steps: [
        {
          title: "Count negatives, watch for zero",
          body:
            "Two facts decide the sign: whether a zero appears, and how many negatives there are. This approach counts negatives and returns 0 on the first zero.\n\nOdd count → negative, even count → positive.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              caption: "one pass, no multiplication",
            },
            { kind: "vars", items: [{ name: "negatives", value: "0" }] },
          ],
        },
        {
          title: "x = -1 → count 1",
          body:
            "`x` is not 0, so the zero check passes. `x < 0` is true → `negatives = 1`.\n\nNo product is computed anywhere.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "negatives", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = -2 → count 2",
          body: "Another negative: `negatives = 2`. An even count means the product so far is positive.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "negatives", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = -3 → count 3",
          body: "`negatives = 3` - odd, so the product so far is negative.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "negatives", value: "3", state: "active" }] },
          ],
        },
        {
          title: "x = -4 → count 4",
          body: "`negatives = 4` - even again. Every negative flips the parity, which is exactly what multiplying by -1 does.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "vars", items: [{ name: "negatives", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Positives don't change anything",
          body:
            "3, 2 and 1 are all > 0, so `if x < 0` is false for each and the count stays 4.\n\nA zero would have returned 0 right away - no later factor can undo a zero.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "compare",
                5: "compare",
                6: "compare",
              },
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "vars", items: [{ name: "negatives", value: "4" }, { name: "zeros", value: "0" }] },
          ],
        },
        {
          title: "Even count → return 1",
          body:
            "`negatives % 2` is `4 % 2 = 0`, which is falsy, so the expression yields 1. One pass, constant space, no multiplication at all.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "The expected interview solution",
            text:
              "O(n) time and O(1) space, with an early exit on zero. Counting parity is exactly what the sign of a product needs.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, -3, -4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            {
              kind: "calc",
              label: "negatives % 2",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → positive",
            },
            { kind: "answer", label: "return", value: "1", sub: "4 negatives is an even count" },
          ],
        },
      ],
    },
  ],
};
