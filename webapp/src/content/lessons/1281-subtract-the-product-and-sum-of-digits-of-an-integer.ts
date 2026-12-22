import type { Lesson } from "../../lib/types";

export const subtractProductAndSum: Lesson = {
  question: 1281,
  statement:
    "Given an integer `n`, return the difference between the product of its digits and the sum of its digits.",
  example: {
    input: "n = 234",
    output: "15",
    explanation: "Product of digits = 2 × 3 × 4 = 24, sum of digits = 2 + 3 + 4 = 9, and 24 − 9 = 15.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "string-digits",
      name: "String digits",
      tagline: "Let Python split the number into digits, then multiply and add them in one loop.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = [int(ch) for ch in str(n)]",
        "product, total = 1, 0",
        "for d in digits:",
        "    product *= d",
        "    total += d",
        "return product - total",
      ],
      code: `def subtract_product_and_sum(n):
    digits = [int(ch) for ch in str(n)]
    product, total = 1, 0
    for d in digits:
        product *= d
        total += d
    return product - total`,
      steps: [
        {
          title: "234 becomes three digits",
          body:
            "`str(234)` gives the text `'234'`, and `int(ch)` turns each character back into a number: `[2, 3, 4]`.\n\nNow every digit is a plain integer we can multiply and add. This is the most literal solution - no arithmetic tricks, just Python's own digit splitting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              caption: "n = 234 split into its digits",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "234" },
                { name: "digits", value: "[2, 3, 4]" },
              ],
            },
          ],
        },
        {
          title: "Start product at 1, total at 0",
          body:
            "`product` starts at **1** - the identity for multiplication, so the first digit is not swallowed by a zero - and `total` starts at **0** for addition.\n\nAfter each digit, `product` holds the product so far and `total` the sum so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits", values: [2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "product", value: "1", state: "new" },
                { name: "total", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 2 · multiply: 1 × 2",
          body:
            "The loop takes the first digit, `d = 2`, and folds it into the product: `product = 1 × 2 = 2`.\n\nThe active cell is the digit being consumed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "2", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "d = 2 · add: 0 + 2",
          body:
            "Same digit, the other accumulator: `total = 0 + 2 = 2`. Product and sum are built side by side from the exact same digit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "2" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "d = 3 · multiply: 2 × 3",
          body:
            "Next digit `d = 3`: `product = 2 × 3 = 6`. The cell just used is now marked as visited.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "6", state: "found" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "d = 3 · add: 2 + 3",
          body: "`total = 2 + 3 = 5`. Two digits down, one to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "6" },
                { name: "total", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "d = 4 · multiply: 6 × 4",
          body:
            "Last digit `d = 4`: `product = 6 × 4 = 24`. Multiplication grows fast - 24 already dwarfs the running sum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "6", op: "×", right: "4", result: "24" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "24", state: "found" },
                { name: "total", value: "5" },
              ],
            },
          ],
        },
        {
          title: "d = 4 · add: 5 + 4",
          body:
            "`total = 5 + 4 = 9`. The loop is finished: `product = 24` and `total = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "24" },
                { name: "total", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subtract: 24 − 9",
          body:
            "Finally `product - total = 24 - 9 = 15`.\n\nOrder matters: 24 − 9 is the product minus the sum, not the other way round. Every digit was read exactly once, so the work grows with the number of digits, O(log n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "product − total",
              left: "24",
              op: "−",
              right: "9",
              result: "15",
              verdict: "match",
              verdictText: "the answer",
            },
            {
              kind: "answer",
              label: "return",
              value: "15",
              sub: "24 − 9 for n = 234",
            },
          ],
        },
      ],
    },
    {
      id: "divmod-one-pass",
      name: "One pass with divmod",
      tagline: "Peel the last digit off with divmod and fold it into both accumulators - no digit list at all.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "product, total = 1, 0",
        "while n > 0:",
        "    n, r = divmod(n, 10)    # r = last digit",
        "    product *= r",
        "    total += r",
        "return product - total",
      ],
      code: `def subtract_product_and_sum(n):
    product, total = 1, 0
    while n:
        n, r = divmod(n, 10)
        product *= r
        total += r
    return product - total`,
      steps: [
        {
          title: "Read digits off the end",
          body:
            "No string conversion this time: `divmod(n, 10)` returns the quotient and remainder in one call - the remainder is the last digit, the quotient is the rest of the number.\n\n`product` and `total` start at 1 and 0, and each digit is used the moment it is removed. Nothing is stored.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              pointers: [{ name: "ones", index: 2 }],
              caption: "we always peel from the right",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "divmod(234, 10) = (23, 4)",
          body:
            "`234 // 10 = 23` keeps the front digits, and `234 % 10 = 4` isolates the last one. `n` shrinks to 23 and `r = 4`.\n\nBoth results come from the single call on this line.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 2: "active" },
              pointers: [{ name: "r", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "quotient", left: "234", op: "//", right: "10", result: "23" },
            { kind: "calc", label: "remainder", left: "234", op: "%", right: "10", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "23" },
                { name: "r", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "product = 1 × 4",
          body:
            "Fold the digit into the product: `1 × 4 = 4`. The digit 4 has been consumed, so its cell is marked out.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 2: "out" },
            },
            { kind: "calc", left: "1", op: "×", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "4", state: "found" },
                { name: "total", value: "0" },
                { name: "r", value: "4" },
              ],
            },
          ],
        },
        {
          title: "total = 0 + 4",
          body: "And into the sum: `0 + 4 = 4`. One digit, two accumulators updated.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [2, 3, 4], states: { 2: "out" } },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "4" },
                { name: "total", value: "4", state: "found" },
                { name: "r", value: "4" },
              ],
            },
          ],
        },
        {
          title: "divmod(23, 10) = (2, 3)",
          body:
            "`while n:` is still true (23 > 0), so the loop repeats: `23 // 10 = 2` and `23 % 10 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 1: "active", 2: "out" },
              pointers: [{ name: "r", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "quotient", left: "23", op: "//", right: "10", result: "2" },
            { kind: "calc", label: "remainder", left: "23", op: "%", right: "10", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "r", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "product = 4 × 3",
          body: "`4 × 3 = 12`. The product keeps compounding.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 1: "out", 2: "out" },
            },
            { kind: "calc", left: "4", op: "×", right: "3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "12", state: "found" },
                { name: "total", value: "4" },
                { name: "r", value: "3" },
              ],
            },
          ],
        },
        {
          title: "total = 4 + 3",
          body: "`4 + 3 = 7`. Sum and product now disagree by 5 - and they will disagree more.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [2, 3, 4], states: { 1: "out", 2: "out" } },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "12" },
                { name: "total", value: "7", state: "found" },
                { name: "r", value: "3" },
              ],
            },
          ],
        },
        {
          title: "divmod(2, 10) = (0, 2)",
          body:
            "Last pass: `2 // 10 = 0` and `2 % 10 = 2`. `n` becomes 0, so after this digit the `while n:` check will fail and the loop ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 4],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "r", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "quotient", left: "2", op: "//", right: "10", result: "0" },
            { kind: "calc", label: "remainder", left: "2", op: "%", right: "10", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "r", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "product = 12 × 2",
          body: "`12 × 2 = 24`. All digits have now been multiplied in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "×", right: "2", result: "24" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "24", state: "found" },
                { name: "total", value: "7" },
                { name: "r", value: "2" },
              ],
            },
          ],
        },
        {
          title: "total = 7 + 2",
          body:
            "`7 + 2 = 9`. The loop ends here: `product = 24`, `total = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "24" },
                { name: "total", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 24 − 9 = 15",
          body:
            "`return product - total` gives `24 - 9 = 15`, the same answer as the string approach.\n\nBut this version keeps only two integers alive - no digit list - so it is O(1) space. That is the optimal solution.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why O(log n)",
            text: "A number n has about log10(n) digits, and each loop pass removes one, so the loop runs once per digit.",
          },
          visual: [
            {
              kind: "calc",
              label: "product − total",
              left: "24",
              op: "−",
              right: "9",
              result: "15",
              verdict: "match",
              verdictText: "the answer",
            },
            {
              kind: "answer",
              label: "return",
              value: "15",
              sub: "O(log n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
