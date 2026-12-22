import type { Lesson } from "../../lib/types";

export const monotoneIncreasingDigits: Lesson = {
  question: 738,
  statement:
    "Given an integer `n`, return the largest number `≤ n` whose digits are monotone increasing - reading left to right, each digit is at least the digit before it. Single-digit numbers are always monotone.",
  example: {
    input: "n = 10",
    output: "9",
    explanation: "10 has digits 1 then 0 - a decrease - so the largest monotone number ≤ 10 is 9.",
  },
  tags: ["Math", "Greedy"],
  approaches: [
    {
      id: "count-down",
      name: "Count down and check",
      tagline: "Try n, n−1, n−2 … and return the first number whose digits never decrease.",
      time: "O(n · log n)",
      space: "O(log n)",
      pseudocode: [
        "def is_monotone(x):",
        "    digits = str(x)",
        "    for i in 1..len(digits)-1:",
        "        if digits[i-1] > digits[i]: return False",
        "    return True",
        "for x from n down to 0:",
        "    if is_monotone(x): return x",
      ],
      code: `def monotone_increasing_digits(n):
    def is_monotone(x):
        digits = str(x)
        for i in range(1, len(digits)):
            if digits[i - 1] > digits[i]:
                return False
        return True
    for x in range(n, -1, -1):
        if is_monotone(x):
            return x`,
      steps: [
        {
          title: "Start at x = 10",
          body:
            "The most literal idea: the answer is ≤ n, so try every number downwards and return the first monotone one.\n\nFirst candidate: `x = 10`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: [1, 0],
            },
            { kind: "vars", items: [{ name: "x", value: "10" }] },
          ],
        },
        {
          title: "Read the digits of 10",
          body:
            "`digits = \"10\"` - two digits, so the loop runs for `i = 1` only. Compare the pair `(digits[0], digits[1]) = (1, 0)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: [1, 0],
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pair", value: "(1, 0)" }] },
          ],
        },
        {
          title: "1 > 0 → a decrease",
          body:
            "Compute the comparison first: `1 > 0` is true. A monotone number needs every left digit ≤ its right neighbour - this one fails immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: [1, 0],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "1 > 0", value: "true", state: "found" }] },
          ],
        },
        {
          title: "10 rejected → try 9",
          body: "`is_monotone(10)` returns False, so the countdown moves to `x = 9`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: [1, 0],
              states: { 0: "out", 1: "out" },
            },
            { kind: "vars", items: [{ name: "x", value: "9", state: "active" }] },
          ],
        },
        {
          title: "9 has one digit → monotone",
          body:
            "For `x = 9` the loop `range(1, 1)` is empty - a single digit can never decrease. `is_monotone(9)` returns True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits of 9",
              values: [9],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(digits)", value: "1" },
                { name: "comparisons", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 9",
          body:
            "The first monotone candidate is returned: `9`.\n\nCorrect, but think about n = 1,000,000,000 - the countdown may test a billion numbers. The next approaches fix that.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "first monotone number counting down from 10" }],
        },
      ],
    },
    {
      id: "scan-and-repair",
      name: "Scan left to right, then repair",
      tagline: "Find the first decrease, walk back over equal digits, lower one digit and fill the rest with 9s.",
      time: "O(d)",
      space: "O(d)",
      pseudocode: [
        "digits = list(map(int, str(n)))",
        "for i in 0..d-2:",
        "    if digits[i] > digits[i+1]:",
        "        j = i",
        "        while j > 0 and digits[j-1] == digits[j]:",
        "            j -= 1",
        "        digits[j] -= 1",
        "        digits[j+1:] = [9] * (d - j - 1)",
        "        break",
        "return int(\"\".join(map(str, digits)))",
      ],
      code: `def monotone_increasing_digits(n):
    digits = list(map(int, str(n)))
    for i in range(len(digits) - 1):
        if digits[i] > digits[i + 1]:
            j = i
            while j > 0 and digits[j - 1] == digits[j]:
                j -= 1
            digits[j] -= 1
            for k in range(j + 1, len(digits)):
                digits[k] = 9
            break
    return int("".join(map(str, digits)))`,
      steps: [
        {
          title: "Digits of 332",
          body:
            "Work digit by digit instead of counting down. `digits = [3, 3, 2]`.\n\nIdea: find the first place where the digits decrease, repair it, and stop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "digits", values: [3, 3, 2] }],
        },
        {
          title: "i = 0: compare 3 and 3",
          body:
            "`digits[0] > digits[1]` → `3 > 3` is false. No repair needed; move to the next index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 3, 2],
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "3 > 3", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "i = 1: compare 3 and 2",
          body:
            "`digits[1] > digits[2]` → `3 > 2` is true. This is the first decrease - the digits stop being monotone here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 3, 2],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i+1", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "3 > 2", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Walk back over the equal 3s",
          body:
            "Lowering only `digits[1]` and filling the rest with 9s would give 329 - still not monotone (`3 > 2` at the front). So walk `j` left while the digit to its left is equal: `digits[0] == digits[1]` (3 == 3) → `j = 0`.\n\nNow `digits[j-1]` is strictly smaller, or j is already 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 3, 2],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "digits[0] == digits[1]", value: "true → j = 0", state: "found" }] },
          ],
        },
        {
          title: "Lower it: 3 − 1 = 2",
          body:
            "`digits[0] = 3 − 1 = 2`. The prefix is now strictly below n's prefix, so the remaining digits can be as large as possible.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "digits[j] − 1",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            {
              kind: "array",
              label: "digits",
              values: [2, 3, 2],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Fill the rest with 9s",
          body: "Everything after `j` becomes 9: `digits = [2, 9, 9]`. That is the largest possible suffix once the prefix is smaller.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 9, 9],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Break out of the scan",
          body:
            "The repair is done, so the loop breaks - there is nothing more to fix.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 9, 9],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "repair", value: "done", state: "found" }] },
          ],
        },
        {
          title: "Return 299",
          body:
            "`int(\"299\")` is returned.\n\nIf no decrease exists (like `1234`), the loop simply ends and the number is returned unchanged.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "299", sub: "largest monotone number ≤ 332" }],
        },
      ],
    },
    {
      id: "scan-from-right",
      name: "Scan from right",
      tagline: "Walk from the last digit leftwards; whenever a digit exceeds its right neighbour, lower it and remember where 9s must start.",
      time: "O(d)",
      space: "O(d)",
      pseudocode: [
        "digits = [int(d) for d in str(n)]",
        "fill = len(digits)",
        "for i from d-1 down to 1:",
        "    if digits[i-1] > digits[i]:",
        "        fill = i",
        "        digits[i-1] -= 1",
        "for i from fill to d-1:",
        "    digits[i] = 9",
        "return int(\"\".join(map(str, digits)))",
      ],
      code: `def monotone_increasing_digits(n):
    digits = [int(d) for d in str(n)]
    fill = len(digits)
    for i in range(len(digits) - 1, 0, -1):
        if digits[i - 1] > digits[i]:
            fill = i
            digits[i - 1] -= 1
    for i in range(fill, len(digits)):
        digits[i] = 9
    return int("".join(str(d) for d in digits))`,
      steps: [
        {
          title: "Digits and the fill marker",
          body:
            "One right-to-left pass is enough if we remember the **leftmost** place where a drop is needed. `digits = [3, 3, 2]` and `fill = 3` (nothing to fill yet).\n\nWhy right to left? A digit can only be fixed after its right neighbour is final.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits", values: [3, 3, 2] },
            { kind: "vars", items: [{ name: "fill", value: "3" }] },
          ],
        },
        {
          title: "i = 2: compare 3 and 2",
          body:
            "`digits[1] > digits[2]` → `3 > 2` is true. Compute the comparison before changing anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 3, 2],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "3 > 2", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Drop 3 → 2, mark fill = 2",
          body:
            "Remember `fill = 2` and lower the left digit: `digits[1] = 3 − 1 = 2`. The array is now `[3, 2, 2]`.\n\nIndex 0 is still `3 > 2` - the repair may cascade left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "digits[i-1] − 1", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "digits",
              values: [3, 2, 2],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "fill", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 1: compare 3 and 2",
          body: "Next step left: `digits[0] > digits[1]` → `3 > 2` is true again. The cascade continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 2, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "3 > 2", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Drop again: fill = 1, digits[0] = 2",
          body:
            "`fill` moves to 1 and `digits[0] = 3 − 1 = 2` → `[2, 2, 2]`.\n\nBecause we overwrite `fill` each time, it ends up at the **leftmost** drop - exactly where the 9s must begin.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "digits[i-1] − 1", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "digits",
              values: [2, 2, 2],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "fill", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Fill from index 1 with 9s",
          body: "The scan is done. Every position from `fill = 1` to the end becomes 9: `[2, 9, 9]`.\n\nMaximum suffix, because the prefix was just lowered.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 9, 9],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return 299",
          body:
            "`299` is monotone and ≤ 332, and it is the largest such number.\n\nFor `1234` no comparison ever fires, `fill` stays 4, and the number returns unchanged.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "299", sub: "one right-to-left pass · O(d)" },
          ],
        },
      ],
    },
  ],
};
