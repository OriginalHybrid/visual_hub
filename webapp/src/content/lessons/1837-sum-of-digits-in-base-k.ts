import type { Lesson } from "../../lib/types";

export const sumOfDigitsInBaseK: Lesson = {
  question: 1837,
  statement:
    "Given an integer `n` and an integer `k`, return the sum of the digits of `n` after converting `n` from base 10 to base `k`.",
  example: {
    input: "n = 34, k = 6",
    output: "9",
    explanation: "34 in base 6 is 54, and 5 + 4 = 9.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "collect-digits",
      name: "Collect digits, then sum",
      tagline: "Convert by hand: peel remainders into a list, reverse it, add everything up.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = []",
        "while n > 0:",
        "    r = n % k",
        "    digits.append(r)",
        "    n //= k",
        "digits.reverse()",
        "return sum(digits)",
      ],
      code: `def sum_base(n, k):
    digits = []
    while n > 0:
        r = n % k
        digits.append(r)
        n //= k
    digits.reverse()
    return sum(digits)`,
      steps: [
        {
          title: "n = 34, k = 6",
          body:
            "Converting to base 6 peels off one digit at a time: `n % k` is the next digit and `n // k` removes it. The remainders come out least-significant first, so `digits` collects them in reverse order.\n\nNothing has been peeled yet - `digits` starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "34" },
                { name: "k", value: "6" },
                { name: "digits", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "34 > 0 → enter the loop",
          body:
            "`while n > 0` guards the conversion. 34 is positive, so we enter the body and peel its last base-6 digit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "34", op: ">", right: "0", result: "True", verdictText: "keep looping" },
            { kind: "vars", items: [{ name: "n", value: "34" }] },
          ],
        },
        {
          title: "Last base-6 digit: 34 % 6",
          body:
            "The remainder of 34 divided by 6 is the least significant digit: 6·5 = 30, and 34 − 30 = 4. So `r = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "34", op: "%", right: "6", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "34" },
                { name: "k", value: "6" },
                { name: "r", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append it: digits = [4]",
          body:
            "Push `r` onto `digits`. This 4 is the rightmost digit of the base-6 form, so it sits leftmost in the list for now.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [4],
              states: { 0: "active" },
              caption: "least significant digit first",
            },
            { kind: "vars", items: [{ name: "digits", value: "[4]" }] },
          ],
        },
        {
          title: "Drop the digit: 34 // 6 = 5",
          body:
            "Integer division removes the digit we just stored: 5·6 + 4 = 34, so `n` becomes 5 and the next iteration sees only the remaining digits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "34", op: "//", right: "6", result: "5" },
            { kind: "vars", items: [{ name: "n", value: "5", state: "active" }] },
          ],
        },
        {
          title: "5 > 0 → loop again",
          body:
            "One digit is still left: 5 is positive, so the loop body runs a second time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "0", result: "True", verdictText: "keep looping" },
            { kind: "array", label: "digits", values: [4] },
          ],
        },
        {
          title: "5 % 6 = 5",
          body:
            "5 is smaller than 6, so dividing by 6 leaves it whole: quotient 0, remainder 5. `r = 5` is the most significant base-6 digit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "6", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "r", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 5: [4, 5]",
          body:
            "Now `digits = [4, 5]`. Read backwards, that is exactly 34 in base 6: `54`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits", values: [4, 5], states: { 0: "muted", 1: "active" } },
            { kind: "vars", items: [{ name: "digits", value: "[4, 5]" }] },
          ],
        },
        {
          title: "5 // 6 = 0 → stop",
          body:
            "`n` becomes 0, so the next `while n > 0` check fails. The conversion is finished - two base-6 digits were produced.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "//", right: "6", result: "0", verdict: "match", verdictText: "n is empty → exit loop" },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Reverse: [5, 4]",
          body:
            "The list was built from least to most significant, so reverse it into natural reading order: `[5, 4]`, i.e. `54` in base 6.\n\nCheck it: 5·6 + 4·1 = 30 + 4 = 34.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [5, 4],
              indexLabels: ["6¹", "6⁰"],
              states: { 0: "found", 1: "found" },
              caption: "place values: 5·6 + 4·1 = 34",
            },
            { kind: "vars", items: [{ name: "digits", value: "[5, 4]", state: "found" }] },
          ],
        },
        {
          title: "Sum the digits: 5 + 4 = 9",
          body:
            "Finally add them: `sum([5, 4]) = 9`. The digit sum does not care about order, but the conversion did.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            { kind: "answer", label: "return", value: "9", sub: "O(log n) time · O(log n) space" },
          ],
        },
      ],
    },
    {
      id: "divmod-accumulate",
      name: "Divmod accumulator",
      tagline: "Never store the digits: add each remainder to a running total as it comes out.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "while n:",
        "    n, r = divmod(n, k)",
        "    total += r",
        "return total",
      ],
      code: `def sum_base(n, k):
    total = 0
    while n:
        n, r = divmod(n, k)
        total += r
    return total`,
      steps: [
        {
          title: "One accumulator, no list",
          body:
            "The digits are only needed for their sum, so keep just `total = 0`. `divmod(n, k)` hands back the next quotient and the digit in a single call.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "34" },
                { name: "k", value: "6" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "34 is truthy → loop",
          body:
            "`while n:` is shorthand for `while n != 0`. 34 is non-zero, so enter the loop.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "34", op: "!=", right: "0", result: "True", verdictText: "keep looping" },
            { kind: "vars", items: [{ name: "n", value: "34" }] },
          ],
        },
        {
          title: "divmod(34, 6) = (5, 4)",
          body:
            "One call gives both halves of the division: `34 // 6 = 5` and `34 % 6 = 4`. So `n = 5` and `r = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "34", op: "divmod", right: "6", result: "(5, 4)" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5", state: "active" },
                { name: "r", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "total = 0 + 4 = 4",
          body:
            "Add the digit straight into the total: `total += r` → 4. No list is ever built.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "5 is truthy → loop",
          body: "`n = 5` is still non-zero, so the loop repeats.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "5", op: "!=", right: "0", result: "True", verdictText: "keep looping" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "total", value: "4" },
              ],
            },
          ],
        },
        {
          title: "divmod(5, 6) = (0, 5)",
          body:
            "5 divided by 6 has quotient 0 and remainder 5. `n` becomes 0 and the last digit is `r = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "5", op: "divmod", right: "6", result: "(0, 5)" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "r", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "total = 4 + 5 = 9",
          body:
            "The running total absorbs the last digit: 9. Now `n = 0`, so the loop is done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "`total` is the digit sum of 34 in base 6: `54` → 5 + 4 = 9.\n\nEach iteration divides n by k, so there are O(log n) iterations, and only `n`, `r` and `total` are stored - O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
