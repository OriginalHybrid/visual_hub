import type { Lesson } from "../../lib/types";

const S_CHARS = ["2", "*", "(", "5", "+", "5", "*", "2", ")", "/", "3", "+", "(", "6", "/", "2", "+", "8", ")"];

export const basicCalculatorIII: Lesson = {
  question: 772,
  statement:
    "Implement a calculator for a valid expression `s` containing non-negative integers, `+`, `-`, `*`, `/`, parentheses and spaces. `*` and `/` bind tighter than `+` and `-`, parentheses override that, and division truncates toward zero.",
  example: {
    input: 's = "2*(5+5*2)/3+(6/2+8)"',
    output: "21",
    explanation: "5 + 5*2 = 15, so 2*15/3 = 10; 6/2 + 8 = 11; and 10 + 11 = 21.",
  },
  tags: ["Math", "String", "Stack", "Recursion"],
  approaches: [
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "Three tiny parsers: expr eats + and -, term eats * and /, factor reads numbers and brackets.",
      time: "O(n)",
      space: "O(depth)",
      pseudocode: [
        "expr():",
        "    val = term()",
        "    while next is + or -:",
        "        val = val ± term()",
        "    return val",
        "term():",
        "    val = factor()",
        "    while next is * or /:",
        "        val = val ×÷ factor()",
        "    return val",
        "factor():",
        "    if next is '(':",
        "        val = expr()      # the group is a smaller expression",
        "        skip ')'",
        "    else:",
        "        val = read the digits",
        "    return val",
        "return expr()",
      ],
      code: `def calculate(s):
    s, i = s.replace(" ", ""), 0
    def expr():
        nonlocal i
        val = term()
        while i < len(s) and s[i] in "+-":
            op, i = s[i], i + 1
            val = val + term() if op == "+" else val - term()
        return val
    def term():
        nonlocal i
        val = factor()
        while i < len(s) and s[i] in "*/":
            op, i = s[i], i + 1
            val = val * factor() if op == "*" else int(val / factor())
        return val
    def factor():
        nonlocal i
        if s[i] == "(":
            i += 1
            val = expr()
            i += 1
            return val
        num = 0
        while i < len(s) and s[i].isdigit():
            num, i = num * 10 + int(s[i]), i + 1
        return num
    return expr()`,
      steps: [
        {
          title: "Three parsers, one per precedence level",
          body:
            "`expr` handles `+` and `-`, `term` handles `*` and `/`, and `factor` handles numbers and brackets. Because `expr` asks `term` for its operands, `5*2` is already 10 before the `+` beside it runs.\n\nSpaces are stripped first, so the input is just `2*(5+5*2)/3+(6/2+8)`.",
          pseudoLine: 1,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "The grammar",
            text: "expr := term (('+' | '-') term)* · term := factor (('*' | '/') factor)* · factor := number | '(' expr ')'",
          },
          visual: [
            { kind: "array", label: "s", chars: true, values: S_CHARS, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "factor reads the number 2",
          body:
            "`expr` calls `term`, which calls `factor`. At index 0 the character is a digit, so factor consumes digits while they last - here just `2` - and returns it. `i` advances to 1.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "factor()", args: "reads 2", state: "active" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "num", value: "2" }] },
          ],
        },
        {
          title: "term sees '*' → factor sees '('",
          body:
            "Back in `term`, `val = 2` and `s[1] = '*'`. The while loop wants another `factor()` for the right operand - and that factor finds `(` at index 2. It skips the bracket and calls `expr()` on the inside, because a group is just a smaller expression.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 2, to: 8 },
              connectors: [{ from: 2, to: 8, label: "group", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "expr()", args: "inside the group", state: "active" },
                { name: "factor()", args: "i = 2, saw '('", state: "waiting" },
                { name: "term()", args: "val = 2", state: "waiting" },
                { name: "expr()", args: "top level", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: 5, then '+' → term for the right side",
          body:
            "Inside the group, `expr` calls `term`, which reads `5`. The next character is `+`, which `term` does not handle, so it returns 5. `expr` sees the `+` and calls `term()` again for what comes after it.\n\nNothing has been added yet - the right operand must exist first.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "term()", args: "right of '+'", state: "active" },
                { name: "expr()", args: "val = 5, op = '+'", state: "waiting" },
                { name: "factor()", args: "group at i = 2", state: "waiting" },
                { name: "term()", args: "left of '*'", state: "waiting" },
                { name: "expr()", args: "top level", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "val", value: "5" }, { name: "op", value: "'+'" }] },
          ],
        },
        {
          title: "term: 5 × 2 = 10",
          body:
            "The new `term` reads `5`, sees `*`, and reads `2`. Multiplication is left to right: `5 × 2 = 10`. Only now does term return - the `+` still has not run.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "term()", args: "computes", state: "active" },
                { name: "expr()", args: "waiting", state: "waiting" },
                { name: "factor()", args: "waiting", state: "waiting" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
          ],
        },
        {
          title: "expr: 5 + 10 = 15",
          body:
            "`term` returned 10, so `expr` can finally add: `5 + 10 = 15`. That is the whole group `(5+5*2)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "expr()", args: "computes", state: "active" },
                { name: "factor()", args: "waiting", state: "waiting" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "10", result: "15" },
          ],
        },
        {
          title: "Skip the ')' → i = 9",
          body:
            "`factor` receives 15 from `expr` and steps over the closing bracket: `i` goes from 8 to 9. The group is now a single value on the stack.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 8: "found" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "factor()", args: "returns 15", state: "active" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "group", value: "15" }, { name: "i", value: "9" }] },
          ],
        },
        {
          title: "2 × 15 = 30, then 30 ÷ 3 = 10",
          body:
            "`term` multiplies: `2 × 15 = 30`. Next is `/`, the same level, so it keeps going left to right: read `3`, `30 ÷ 3 = 10`.\n\nDivision truncates toward zero (`int(a / b)`) - Python's `//` would floor instead, which differs for negatives.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 9: "visited", 10: "visited" },
              pointers: [{ name: "i", index: 11 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "term()", args: "computes", state: "active" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "15", result: "30" },
            { kind: "calc", left: "30", op: "÷", right: "3", result: "10" },
          ],
        },
        {
          title: "Second group: 6 ÷ 2 = 3",
          body:
            "`expr` sees `+`, so it calls `term` for the rest. `term` reads `(` at 12, recurses again, and inside computes `6 ÷ 2 = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 12: "visited", 13: "visited", 14: "visited", 15: "visited" },
              pointers: [{ name: "i", index: 16 }],
              window: { from: 12, to: 18 },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "term()", args: "computes", state: "active" },
                { name: "expr()", args: "waiting", state: "waiting" },
                { name: "factor()", args: "waiting", state: "waiting" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "6", op: "÷", right: "2", result: "3" },
          ],
        },
        {
          title: "3 + 8 = 11",
          body:
            "Back in the second group's `expr`: `3 + term()`, and that term reads `8`: `3 + 8 = 11`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 16: "visited", 17: "visited", 18: "compare" },
              pointers: [{ name: "i", index: 18 }],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "expr()", args: "computes", state: "active" },
                { name: "factor()", args: "waiting", state: "waiting" },
                { name: "term()", args: "waiting", state: "waiting" },
                { name: "expr()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "8", result: "11" },
          ],
        },
        {
          title: "Return 10 + 11 = 21",
          body:
            "The outer `expr` adds the two halves: `10 + 11 = 21`.\n\nEvery character was read once, and the call depth is only as deep as the bracket nesting - O(n) time, O(depth) space.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "11",
              result: "21",
              verdict: "match",
              verdictText: "the expression's value",
            },
            { kind: "answer", label: "return", value: "21", sub: "O(n) time · O(depth) space" },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "Keep values and operators on stacks and fold whenever the top operator is at least as strong as the new one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nums, ops = [], []                 # values and pending operators",
        "for tok in tokens(s):              # a whole number, ( ) or + - * /",
        "    if tok is a number: nums.append(tok)",
        "    elif tok == '(': ops.append(tok)",
        "    elif tok == ')':",
        "        while ops[-1] != '(': fold()",
        "        ops.pop()",
        "    else:                          # + - * /",
        "        while ops and ops[-1] != '(' and prec[ops[-1]] >= prec[tok]:",
        "            fold()",
        "        ops.append(tok)",
        "while ops: fold()",
        "return nums[-1]",
        "fold():                            # apply the top operator to the top two numbers",
        "    right, left, op = nums.pop(), nums.pop(), ops.pop()",
        "    nums.append(left op right)",
      ],
      code: `def calculate(s):
    nums, ops, num = [], [], 0
    prec = {"+": 1, "-": 1, "*": 2, "/": 2}
    def apply():
        right, left, op = nums.pop(), nums.pop(), ops.pop()
        if op == "+": nums.append(left + right)
        elif op == "-": nums.append(left - right)
        elif op == "*": nums.append(left * right)
        else: nums.append(int(left / right))  # truncate toward zero
    for i, ch in enumerate(s):
        if ch.isdigit():
            num = num * 10 + int(ch)
            if i + 1 == len(s) or not s[i + 1].isdigit():
                nums.append(num)
                num = 0
        elif ch == "(":
            ops.append(ch)
        elif ch == ")":
            while ops[-1] != "(":
                apply()
            ops.pop()
        elif ch in prec:
            while ops and ops[-1] != "(" and prec[ops[-1]] >= prec[ch]:
                apply()
            ops.append(ch)
    while ops:
        apply()
    return nums[-1]`,
      steps: [
        {
          title: "Two stacks and one precedence rule",
          body:
            "Scan left to right with `nums` for values and `ops` for operators and brackets. The golden rule: before pushing an operator, fold while the operator on top has greater or equal precedence.\n\nEqual matters - `8 - 3 - 2` must fold `8 - 3` first, since subtraction is left to right.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why a stack works",
            text: "An expression is a list of pending operations. The stack always holds the ones whose right operand is not complete yet.",
          },
          visual: [
            { kind: "array", label: "tokens", chars: true, values: S_CHARS },
            { kind: "stack", label: "nums", items: [] },
            { kind: "stack", label: "ops", items: [] },
          ],
        },
        {
          title: "'(' opens a group after 2 and '*'",
          body:
            "`2` is read as a number onto `nums`. `*` is pushed because `ops` was empty - nothing to fold. Then `(` is pushed as a barrier: nothing below it may be folded until it is popped.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "tok", index: 3 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "2" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "*" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "5 and '+': the '(' blocks the fold",
          body:
            "`5` goes onto `nums`. Then `+` checks the top of `ops`: it is `(`, so the while loop stops immediately - no fold - and `+` is pushed.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "tok", index: 4 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "2" }, { value: "5" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "*" }, { value: "(" }, { value: "+", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "5 and '*': 2 > 1, still no fold",
          body:
            "`5` goes onto `nums`. `*` has precedence 2, while the `+` on top has 1. The check is `prec[top] >= prec[new]` → `1 >= 2` is False, so `+` stays and `*` is pushed.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "tok", index: 6 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "2" }, { value: "5" }, { value: "5" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "*" }, { value: "(" }, { value: "+" }, { value: "*", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "')' folds twice: 5 × 2 = 10, then 5 + 10 = 15",
          body:
            "`2` lands on `nums`, then `)` folds everything above the nearest `(`. Each fold pops two numbers and one operator, computes, and pushes the result back.\n\nFirst `5 × 2 = 10`, then `5 + 10 = 15`.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 7: "visited", 8: "active" },
              pointers: [{ name: "tok", index: 8 }],
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
            { kind: "calc", left: "5", op: "+", right: "10", result: "15" },
            { kind: "stack", label: "nums", items: [{ value: "2" }, { value: "15", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "*" }, { value: "(", state: "compare" }], topLabel: "top" },
          ],
        },
        {
          title: "')' done → pop the '('",
          body:
            "`(` is now on top of `ops`, so the while loop ends and the bracket itself is popped. We are back at the outer level: `nums = [2, 15]`, `ops = ['*']`.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 8: "found" },
              pointers: [{ name: "tok", index: 9 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "2" }, { value: "15" }] },
            { kind: "stack", label: "ops", items: [{ value: "*" }], topLabel: "top" },
          ],
        },
        {
          title: "'/': fold 2 × 15 = 30 first",
          body:
            "`/` has precedence 2 and the `*` on top also has 2. Since `2 >= 2`, the pending multiplication folds **before** `/` is pushed: `2 × 15 = 30`.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 9: "active" },
              pointers: [{ name: "tok", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prec['*']", value: "2" },
                { name: "prec['/']", value: "2" },
                { name: "2 ≥ 2", value: "fold", state: "found" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "15", result: "30" },
            { kind: "stack", label: "nums", items: [{ value: "30", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "/", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "3, then '+': fold 30 ÷ 3 = 10",
          body:
            "`3` goes onto `nums`. `+` has precedence 1 and the `/` on top has 2 → fold: `30 ÷ 3 = 10`. Then `+` is pushed.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 10: "visited", 11: "active" },
              pointers: [{ name: "tok", index: 11 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prec['/']", value: "2" },
                { name: "prec['+']", value: "1" },
                { name: "2 ≥ 1", value: "fold", state: "found" },
              ],
            },
            { kind: "calc", left: "30", op: "÷", right: "3", result: "10" },
            { kind: "stack", label: "nums", items: [{ value: "10", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Second '(': push it, then 6 and '/'",
          body:
            "`(` is pushed as a barrier again, `6` lands on `nums`, and `/` sees the `(` on top - no fold - so it is pushed too.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 12: "visited", 13: "visited", 14: "active" },
              pointers: [{ name: "tok", index: 14 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "10" }, { value: "6" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "+" }, { value: "(" }, { value: "/", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "2, then '+': fold 6 ÷ 2 = 3",
          body:
            "`2` goes onto `nums`. `+` sees `/` on top (2 ≥ 1) → fold `6 ÷ 2 = 3`; then `+` is pushed. `8` lands on `nums` next.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 15: "visited", 16: "active" },
              pointers: [{ name: "tok", index: 16 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prec['/']", value: "2" },
                { name: "prec['+']", value: "1" },
                { name: "2 ≥ 1", value: "fold", state: "found" },
              ],
            },
            { kind: "calc", left: "6", op: "÷", right: "2", result: "3" },
            { kind: "stack", label: "nums", items: [{ value: "10" }, { value: "3", state: "found" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "+" }, { value: "(" }, { value: "+", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "')' folds 3 + 8 = 11",
          body:
            "`8` lands on `nums`, then `)` folds above the `(`: `3 + 8 = 11`; the `(` is popped.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: S_CHARS,
              states: { 17: "visited", 18: "found" },
              pointers: [{ name: "tok", index: 18 }],
            },
            { kind: "calc", left: "3", op: "+", right: "8", result: "11" },
            { kind: "stack", label: "nums", items: [{ value: "10" }, { value: "11", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "+" }], topLabel: "top" },
          ],
        },
        {
          title: "End of input: 10 + 11 = 21",
          body:
            "The input is exhausted, so the remaining operators are drained: `10 + 11 = 21`. The only number left is the answer.\n\nEvery token was pushed and popped once - O(n) time, and the stacks hold O(n) items.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "11", result: "21", verdict: "match", verdictText: "the expression's value" },
            { kind: "stack", label: "nums (final)", items: [{ value: "21", state: "found" }] },
            { kind: "answer", label: "return", value: "21", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
