import type { Lesson } from "../../lib/types";

export const evaluateRPN: Lesson = {
  question: 150,
  statement:
    "You are given an array of strings `tokens` that represents an arithmetic expression in Reverse Polish Notation (postfix): operands come first and each operator applies to the two most recent values. Evaluate the expression and return its integer value. The operators are `+`, `-`, `*` and `/`, and division truncates toward zero.",
  example: {
    input: 'tokens = ["2", "1", "+", "3", "*"]',
    output: "9",
    explanation: "((2 + 1) * 3) = 9 - the `+` combines 2 and 1, then `*` multiplies that 3 by the next 3.",
  },
  tags: ["Array", "Math", "Stack"],
  approaches: [
    {
      id: "recursive-from-right",
      name: "Recursive from the right",
      tagline: "Read the expression backwards: every operator is a tree node asking its right operand first, then its left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def walk(i):",
        "    if tokens[i] is a number:",
        "        return int(tokens[i]), i - 1",
        "    right, j = walk(i - 1)",
        "    left, j = walk(j)",
        "    return apply(left, tokens[i], right), j",
        "return walk(len(tokens) - 1)[0]",
      ],
      code: `def eval_rpn(tokens):
    def walk(i):
        token = tokens[i]
        if token not in "+-*/":
            return int(token), i - 1
        right, j = walk(i - 1)
        left, j = walk(j)
        if token == "+": return left + right, j
        if token == "-": return left - right, j
        if token == "*": return left * right, j
        return int(left / right), j
    return walk(len(tokens) - 1)[0]`,
      steps: [
        {
          title: "Start at the last token",
          body:
            "RPN has no parentheses, but it still hides a tree: the **last** token is the root, because it consumes everything before it. Start the recursion at index 4, the `*`.\n\n`walk(i)` evaluates `tokens[0..i]` and returns two things - the value, and the index of the first token it did not use.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "walk(4)", args: "i = 4", state: "active" }] },
          ],
        },
        {
          title: "* is an operator → go right",
          body:
            "`tokens[4] = '*'` is not a number, so `walk` needs two operands. The right operand is the closest token to the left, so it calls `walk(3)`.\n\nThe new call goes on top; `walk(4)` waits for its value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(3)", args: "i = 3", state: "active" },
                { name: "walk(4)", args: "needs right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(3): 3 is a number",
          body:
            "`tokens[3] = '3'` is a digit, so the base case returns `(3, 2)` - value 3, and the caller may continue from index 2.\n\n`walk(4)` resumes with `right = 3` and `j = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 3: "visited", 4: "active" },
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "walk(4)", args: "right = 3, j = 2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "right", value: "3" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Now the left operand: walk(2)",
          body:
            "With the right side finished, `walk(4)` calls `walk(j)` where `j = 2`. `tokens[2] = '+'` is another operator, so the recursion goes one level deeper.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 2: "active", 4: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(2)", args: "i = 2, token '+'", state: "active" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "+ needs its right operand",
          body:
            "Inside `walk(2)` the token is `+`, so the same rule applies: `walk(1)` is called first for the right operand, `tokens[1] = '1'`.\n\nThree frames are alive now - only the top one is running.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(1)", args: "i = 1", state: "active" },
                { name: "walk(2)", args: "needs right", state: "waiting" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(1): 1 is a number",
          body:
            "The base case again: return `(1, 0)`. `walk(2)` receives `right = 1` and `j = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(2)", args: "right = 1, j = 0", state: "active" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "walk(2) left operand: walk(0)",
          body:
            "`walk(2)` now calls `walk(j)` with `j = 0` - the last token before the `+`. That is `tokens[0] = '2'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 0: "active", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(0)", args: "i = 0", state: "active" },
                { name: "walk(2)", args: "needs left", state: "waiting" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(0): 2 is a number",
          body:
            "Return `(2, -1)`. The `-1` means nothing is left to the left, so the caller stops asking. `walk(2)` now holds `left = 2` and `right = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(2)", args: "left = 2, right = 1", state: "active" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1" },
                { name: "j", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Compute 2 + 1 = 3",
          body:
            "Both operands are known, so `walk(2)` applies its operator: `2 + 1 = 3`. It returns `(3, -1)` to `walk(4)` as its **left** operand.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(2)", args: "returns 3", state: "returning" },
                { name: "walk(4)", args: "needs left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in walk(4): 3 * 3",
          body:
            "`walk(4)` now holds `left = 3` and `right = 3`, so it computes `3 * 3 = 9` and returns `(9, -1)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "*", right: "3", result: "9" },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "walk(4)", args: "left = 3, right = 3", state: "returning" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "The outermost call returns its value: `9`. Every operator consumed exactly the operands computed to its left - which is the definition of postfix notation.\n\nEach token is visited once, so time is O(n); the recursion depth can reach O(n).",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "((2 + 1) * 3)" }],
        },
      ],
    },
    {
      id: "stack-operator-map",
      name: "Stack + operator map",
      tagline: "Push numbers; on an operator pop two values, compute, and push the result back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "ops = {'+': add, '-': sub, '*': mul, '/': div}",
        "for token in tokens:",
        "    if token in ops:",
        "        right = stack.pop()      # top first",
        "        left = stack.pop()       # then the next",
        "        stack.append(ops[token](left, right))",
        "    else:",
        "        stack.append(int(token))",
        "return stack[-1]",
      ],
      code: `def eval_rpn(tokens):
    stack = []
    ops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b,
           "*": lambda a, b: a * b, "/": lambda a, b: int(a / b)}
    for token in tokens:
        if token in ops:
            right = stack.pop()
            left = stack.pop()
            stack.append(ops[token](left, right))
        else:
            stack.append(int(token))
    return stack[-1]`,
      steps: [
        {
          title: "Set up the stack and the ops table",
          body:
            "A stack is exactly the memory RPN needs: operands pile up and an operator always consumes the two most recent ones. `ops` maps each symbol to the function that computes it.\n\n`stack = []` starts empty; the tokens will be read strictly left to right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "+", value: "a + b" },
                { key: "-", value: "a - b" },
                { key: "*", value: "a * b" },
                { key: "/", value: "int(a / b)" },
              ],
            },
          ],
        },
        {
          title: 'token "2" → push 2',
          body:
            "`'2'` is not an operator, so the else branch converts it to an int and pushes it. The stack holds the values still waiting for their operator.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: 'token "1" → push 1',
          body:
            "Same again: push 1. The top two values are now 1 (top) and 2 (below it) - the operands for the upcoming `+`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'token "+" → pop the right operand',
          body:
            "`'+'` is in `ops`, so the top of the stack is popped **first** and stored as `right`: `right = 1`.\n\nThe order matters: for `-` and `/` this first pop is the subtrahend or the divisor, not the left value.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "compare" }],
              topLabel: "top (popped first)",
            },
            { kind: "vars", items: [{ name: "right", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pop the left operand: 2",
          body:
            "The next pop gives `left = 2` - the value that sat below 1. The stack is empty again: both operands now live in variables.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 2: "active" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compute 2 + 1 = 3 and push",
          body:
            "`ops['+'](2, 1)` computes `2 + 1 = 3`, and the result goes back on the stack. It may become an operand of a later operator - that is how sub-expressions collapse.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "+", value: "a + b", state: "active" },
                { key: "-", value: "a - b" },
                { key: "*", value: "a * b" },
                { key: "/", value: "int(a / b)" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: 'token "3" → push 3',
          body:
            "The next token is an operand, so it is pushed on top of the 3 from the addition. Two 3s now sit on the stack for different reasons - one is a result, one is a literal.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'token "*" → pop the right operand',
          body:
            "`'*'` is an operator, so pop the top first: `right = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "3", state: "compare" }],
              topLabel: "top (popped first)",
            },
            { kind: "vars", items: [{ name: "right", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Pop the left operand: 3",
          body:
            "Pop again for `left = 3`. The stack is empty, so the multiplication owns both operands.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "+", "3", "*"],
              states: { 4: "active" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "active" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compute 3 * 3 = 9 and push",
          body:
            "`3 * 3 = 9` goes on the stack. The token list is exhausted, so this is the final value.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "*", right: "3", result: "9" },
            { kind: "stack", label: "stack", items: [{ value: "9", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Return stack[-1] = 9",
          body:
            "After the loop a valid RPN expression leaves exactly one value on the stack. Return it: `((2 + 1) * 3) = 9`.\n\nEvery token is pushed and popped at most once, so both time and space are O(n).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "9", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
