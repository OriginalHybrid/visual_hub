import type { Lesson } from "../../lib/types";

export const clumsyFactorial: Lesson = {
  question: 1006,
  statement:
    "The clumsy factorial of `n` applies the operations `*`, `//`, `+`, `-` - in that repeating order - to the numbers `n, n-1, ..., 1`. Normal precedence applies: all `*` and `//` first (left to right), then `+` and `-`. Division is floor division. Given `n`, return its clumsy factorial.",
  example: {
    input: "n = 4",
    output: "7",
    explanation: "4 * 3 // 2 + 1 = 12 // 2 + 1 = 6 + 1 = 7.",
  },
  tags: ["Math", "Stack", "Simulation"],
  approaches: [
    {
      id: "build-and-eval",
      name: "Build + eval",
      tagline: "Write the expression exactly as defined, then let Python evaluate it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parts = [str(n)]",
        'ops = ["*", "//", "+", "-"]',
        "for i, num in enumerate(range(n - 1, 0, -1)):",
        "    parts.append(ops[i % 4])",
        "    parts.append(str(num))",
        'return eval(" ".join(parts))',
      ],
      code: `def clumsy(n):
    parts = [str(n)]
    ops = ["*", "//", "+", "-"]
    for i, num in enumerate(range(n - 1, 0, -1)):
        parts.append(ops[i % 4])
        parts.append(str(num))
    return eval(" ".join(parts))`,
      steps: [
        {
          title: "The expression starts with 4",
          body:
            "`parts` collects the expression token by token, starting with the number `n` itself.\n\nThe operator cycle is fixed - `*`, `//`, `+`, `-` - so `ops[i % 4]` knows which one comes next.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "expression", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Append * and 3",
          body:
            "`i = 0`, so the operator is `ops[0] = '*'`. Append it, then the next number 3.\n\nThe expression reads `4 * 3` - still text, nothing has been computed yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "*", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "expression", value: "4 * 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Append // and 2",
          body:
            "`i = 1`, so `ops[1] = '//'` goes in, followed by the number 2.\n\nThe expression is `4 * 3 // 2` - `//` is floor division, exactly the operator the problem defines.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "//", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "expression", value: "4 * 3 // 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Append + and 1",
          body:
            "`i = 2`, so `ops[2] = '+'`, and the last number 1 is appended.\n\nThe range is exhausted: `parts` is complete and the expression is `4 * 3 // 2 + 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "+", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "expression", value: "4 * 3 // 2 + 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "eval: first 4 * 3 = 12",
          body:
            "`eval` parses the joined string with real Python precedence: `*` and `//` bind tighter than `+`, and they run left to right.\n\nThe first operation is `4 * 3 = 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "step 1", left: "4", op: "×", right: "3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "expression", value: "4 * 3 // 2 + 1" },
                { name: "becomes", value: "12 // 2 + 1" },
              ],
            },
          ],
        },
        {
          title: "Then 12 // 2, then + 1",
          body:
            "Then `12 // 2 = 6`, and finally the only addition: `6 + 1 = 7`.\n\n`eval` returns 7 - correct, but it is a black box: the result is only as trustworthy as the string you built.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "step 2", left: "12", op: "//", right: "2", result: "6" },
            {
              kind: "calc",
              label: "step 3",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "the whole expression",
            },
            { kind: "answer", label: "return", value: "7", sub: "4 * 3 // 2 + 1" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack simulation",
      tagline: "Scan once: multiplicative operators fold into the top term, + and - start new terms.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = [n]",
        'ops = ["*", "//", "+", "-"]',
        "for i, num in enumerate(range(n - 1, 0, -1)):",
        "    op = ops[i % 4]",
        '    if op == "*":',
        "        stack[-1] *= num",
        '    elif op == "//":',
        "        stack[-1] = int(stack[-1] / num)",
        '    elif op == "+":',
        "        stack.append(num)",
        "    else:",
        "        stack.append(-num)",
        "return sum(stack)",
      ],
      code: `def clumsy(n):
    stack = [n]
    ops = ["*", "//", "+", "-"]
    for i, num in enumerate(range(n - 1, 0, -1)):
        op = ops[i % 4]
        if op == "*":
            stack[-1] *= num
        elif op == "//":
            stack[-1] = int(stack[-1] / num)
        elif op == "+":
            stack.append(num)
        else:
            stack.append(-num)
    return sum(stack)`,
      steps: [
        {
          title: "Push 4, next op is *",
          body:
            "The stack holds the terms that are still being built. Multiplicative operators modify the top entry; `+` and `-` finish it and start a new one.\n\nStart with `stack = [4]`; `i = 0` selects `*` for the next number, 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "* // + -" },
                { name: "op", value: "*" },
              ],
            },
          ],
        },
        {
          title: "The operator cycle",
          body:
            "Every number consumes the next operator of `*`, `//`, `+`, `-`, and after four the cycle repeats - that is what `i % 4` does.\n\nHere i = 0, so the first operator is `*`; the cell under the pointer is the one about to be used.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ops",
              chars: true,
              values: ["*", "//", "+", "-"],
              states: { 0: "active" },
              pointers: [{ name: "i % 4", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "op", value: "*", state: "active" }] },
          ],
        },
        {
          title: "Multiply: 4 * 3 = 12",
          body:
            "`*` folds the next number into the top term: `stack[-1] = 4 * 3 = 12`.\n\nNo new entry is created - the term simply grew.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "3", result: "12" },
            { kind: "stack", label: "stack", items: [{ value: "12", state: "active" }], topLabel: "top" },
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
          ],
        },
        {
          title: "Divide: 12 // 2 = 6",
          body:
            "`//` also folds into the top term: `12 // 2 = 6`.\n\nWith positive terms this is plain floor division - the note explains why negative terms need `int()` instead.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why int() instead of //?",
            text:
              "For n = 10 one term is -6 * 5 // 4. Python's // rounds toward -infinity: -30 // 4 = -8. But the expression means -(6 * 5 // 4) = -7. int(-30 / 4) truncates toward zero and gives -7.",
          },
          visual: [
            { kind: "calc", left: "12", op: "//", right: "2", result: "6" },
            { kind: "stack", label: "stack", items: [{ value: "6", state: "active" }], topLabel: "top" },
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
          ],
        },
        {
          title: "Add starts a new term",
          body:
            "`+` is not multiplicative, so it cannot fold: the finished term 6 is kept and 1 is pushed as a new term.\n\n`stack = [6, 1]` - and 1 was the last number, so the loop ends.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "6" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "numbers (n, n-1, ...)",
              values: [4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
          ],
        },
        {
          title: "Sum the stack: 6 + 1 = 7",
          body:
            "Every entry is now a finished signed term, so the answer is just their sum: `6 + 1 = 7`.\n\nEach number is folded or pushed once: O(n) time, and the stack holds at most n/2 terms.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "sum of all terms",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form pattern",
      tagline: "Blocks of four cancel out, so only n % 4 survives.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n <= 2:",
        "    return n",
        "if n <= 4:",
        "    return n + 3",
        "r = n % 4",
        "if r == 0: return n + 1",
        "if r <= 2: return n + 2",
        "return n - 1",
      ],
      code: `def clumsy(n):
    if n <= 2:
        return n
    if n <= 4:
        return n + 3
    r = n % 4
    if r == 0:
        return n + 1
    if r <= 2:
        return n + 2
    return n - 1`,
      steps: [
        {
          title: "Tabulate the small cases",
          body:
            "For n = 1..4 the chain is short and irregular: 1, 2, 3 * 2 // 1 = 6, 4 * 3 // 2 + 1 = 7. The code just returns them: `n` when n <= 2, `n + 3` when n <= 4.\n\nOnly n > 4 needs the pattern.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [1, 2, 3, 4],
              indexLabels: ["1", "2", "6", "7"],
              caption: "below each n: its clumsy factorial",
            },
            {
              kind: "vars",
              items: [
                { name: "n <= 2", value: "return n" },
                { name: "n <= 4", value: "return n + 3" },
              ],
            },
          ],
        },
        {
          title: "For n > 4: r = n % 4",
          body:
            "The remainder is what is left after whole blocks of four numbers. Take the bigger LeetCode example, n = 10: `10 % 4 = 2`.\n\nFrom here only this digit matters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = n % 4", left: "10", op: "%", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "n", value: "10" }, { name: "r", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Blocks of four cancel",
          body:
            "A block of four is `i * (i-1) // (i-2) + (i-3)` - and the remainder `r` says what is left after the last full block. Inside a block, for `i >= 5`: `i * (i-1) = (i-2) * (i+1) + 2`, and 2 is smaller than the divisor i-2, so `i * (i-1) // (i-2) = i + 1`.\n\nThat makes later blocks vanish: `10 * 9 // 8 = 11 = 10 + 1`, and then `+ 7 - 6 * 5 // 4 = + 7 - 7 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "leading block", left: "10 × 9", op: "//", right: "8", result: "11", verdictText: "= 10 + 1" },
            { kind: "calc", label: "next term", left: "6 × 5", op: "//", right: "4", result: "7" },
            {
              kind: "calc",
              label: "they cancel",
              left: "7",
              op: "−",
              right: "7",
              result: "0",
              verdict: "match",
              verdictText: "the +7 and −7 disappear",
            },
          ],
        },
        {
          title: "r = 2 → n + 2",
          body:
            "With r = 2: `r == 0` is false, but `r <= 2` is true, so the answer is `n + 2`.\n\nCheck on n = 10: the rest is 11 + 0 + (3 - 2 * 1) = 12 = 10 + 2 - and directly evaluating 10*9//8+7-6*5//4+3-2*1 also gives 12.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "n = 10", left: "10", op: "+", right: "2", result: "12", verdict: "match", verdictText: "matches direct evaluation" },
            {
              kind: "vars",
              items: [
                { name: "r == 0", value: "False", state: "muted" },
                { name: "r <= 2", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back to the example: n = 4",
          body:
            "Our example stops much earlier: `4 <= 4` is true, so `return n + 3`.\n\n`4 + 3 = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [1, 2, 3, 4],
              states: { 3: "active" },
              indexLabels: ["1", "2", "6", "7"],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
          ],
        },
        {
          title: "Return 7",
          body:
            "A handful of comparisons replace the whole loop - O(1) time and O(1) space, the optimal solution.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "n = 4 · O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
