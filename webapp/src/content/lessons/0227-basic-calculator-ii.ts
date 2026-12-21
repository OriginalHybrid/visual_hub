import type { Lesson } from "../../lib/types";

export const basicCalculatorII: Lesson = {
  question: 227,
  statement:
    "Given a string `s` representing an expression, evaluate it and return its value. `s` contains non-negative integers, the operators `+`, `-`, `*`, `/` and spaces. Multiplication and division bind tighter than addition and subtraction, and integer division truncates toward zero.",
  example: {
    input: 's = "3+2*2"',
    output: "7",
    explanation:
      '2 * 2 = 4 runs first, then 3 + 4 = 7. Division truncates toward zero: " 3/2 " -> 1, and " 3+5 / 2 " -> 3 + (5 / 2) = 3 + 2 = 5.',
  },
  tags: ["Math", "String", "Stack"],
  approaches: [
    {
      id: "collapse-mul-div",
      name: "Multiply first, then add",
      tagline: "Resolve every * and / literally on the token list, then walk the remaining + / - chain.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "tokens = numbers and operators parsed from s",
        "while tokens still contain * or /:",
        "    i = position of the first * or /",
        "    a, b = the numbers on either side of it",
        "    replace a op b by its value",
        "total = the first number",
        "for every remaining + or -:",
        "    add or subtract the next number",
        "return total",
      ],
      code: `def calculate(s):
    tokens = []
    num = 0
    for ch in s + "+":
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch != " ":
            tokens += [num, ch]
            num = 0
    tokens.pop()
    while "*" in tokens or "/" in tokens:
        i = next(i for i in range(1, len(tokens) - 1, 2)
                 if tokens[i] in ("*", "/"))
        a, b = tokens[i - 1], tokens[i + 1]
        value = a * b if tokens[i] == "*" else a // b
        tokens[i - 1:i + 2] = [value]
    total = tokens[0]
    for i in range(1, len(tokens), 2):
        total += tokens[i + 1] if tokens[i] == "+" else -tokens[i + 1]
    return total`,
      steps: [
        {
          title: "Split into numbers and operators",
          body:
            "Parsing first: walk the characters and keep a running `num`. A digit extends it (`num = num * 10 + int(ch)`); any non-space character means the number ended, so append `[num, ch]` and reset.\n\nThe trailing `\"+\"` sentinel flushes the last number, then `tokens.pop()` throws the sentinel away. For `\"3+2*2\"` the list is `[3, +, 2, *, 2]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["3", "+", "2", "*", "2"],
              caption: "numbers and operators, interleaved",
            },
          ],
        },
        {
          title: "First * sits at index 3",
          body:
            "Scan left to right for the first `*` or `/`. Here it is at index 3, with `a = tokens[2] = 2` and `b = tokens[4] = 2` on either side.\n\nMultiplicative operators must be resolved before any + or - can be applied - that is exactly what precedence means.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["3", "+", "2", "*", "2"],
              states: { 2: "active", 3: "compare", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "a op b", tone: "amber" }],
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Compute 2 * 2 = 4",
          body:
            "Apply the operator to its two numbers - nothing in the list changes yet.\n\nSeeing the result first makes the next step easy to verify.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["3", "+", "2", "*", "2"],
              states: { 2: "active", 3: "compare", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "2 * 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "*", right: "2", result: "4" },
          ],
        },
        {
          title: "Replace the triple with 4",
          body:
            "Slice out the three tokens and put the value in their place: `[3, +, 2, *, 2]` becomes `[3, +, 4]`.\n\nThe `while` loop re-checks and finds no `*` or `/` left, so it stops. Each replacement rebuilds part of the list - that is where the quadratic cost comes from.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["3", "+", "4"],
              states: { 2: "found" },
              caption: "the * and its two numbers are gone",
            },
          ],
        },
        {
          title: "Add the remaining chain: 3 + 4",
          body:
            "Only `+` and `-` remain, so evaluate left to right: `total` starts at 3, then the loop adds `tokens[i + 1]` for a `+` (or subtracts it for `-`).\n\n`3 + 4 = 7`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["3", "+", "4"],
              states: { 0: "visited", 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "the final value" },
          ],
        },
        {
          title: "Return 7",
          body:
            "The token list is down to one value, so return it: **7**.\n\nThe same loop handles division on other inputs: `\" 3/2 \"` collapses to `3 // 2 = 1`, and `\" 3+5 / 2 \"` gives `5 // 2 = 2` first, then `3 + 2 = 5`.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "7", sub: 'from "3+2*2"' }],
        },
      ],
    },
    {
      id: "two-stacks-precedence",
      name: "Two stacks with precedence",
      tagline: "Keep numbers on one stack and pending operators on another; pop while the top operator is at least as urgent.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'prec = {"+": 1, "-": 1, "*": 2, "/": 2}',
        "operands, operators = [], []",
        "num = 0",
        'for ch in s + "+":',
        "    if ch is a digit:",
        "        num = num * 10 + int(ch)",
        "    elif ch is not a space:",
        "        operands.push(num); num = 0",
        "        while operators and prec[top] >= prec[ch]:",
        "            compute the top operator on the top two operands",
        "        operators.push(ch)",
        "return operands[-1]",
      ],
      code: `def calculate(s):
    prec = {"+": 1, "-": 1, "*": 2, "/": 2}
    operands, operators = [], []
    num = 0
    for ch in s + "+":
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch != " ":
            operands.append(num)
            num = 0
            while operators and prec[operators[-1]] >= prec[ch]:
                op = operators.pop()
                b = operands.pop()
                a = operands.pop()
                value = (a + b if op == "+" else
                         a - b if op == "-" else
                         a * b if op == "*" else a // b)
                operands.append(value)
            operators.append(ch)
    return operands[-1]`,
      steps: [
        {
          title: "Read '3' into num",
          body:
            "`num` accumulates digits. Right now it is 3; no operator has arrived, so nothing is pushed yet.\n\nA multi-digit number would grow the same way: for `12`, `num` becomes 1, then `1 * 10 + 2 = 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "num", value: "3" }] },
          ],
        },
        {
          title: "See '+': push 3 and '+'",
          body:
            "An operator means the current number is finished: push `num = 3` and reset `num` to 0.\n\nThe while loop compares the top operator with `'+'` - but the operator stack is empty, so it is skipped and `'+'` is pushed to wait.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3", state: "active" }] },
            { kind: "stack", label: "operators", items: [{ value: "+" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "num", value: "0 (reset)" }] },
          ],
        },
        {
          title: "Read '2' into num",
          body:
            "`num = 2`. The `'+'` on the operator stack is still waiting for its right-hand operand.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "stack", label: "operators", items: [{ value: "+" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "num", value: "2" }] },
          ],
        },
        {
          title: "See '*': push 2",
          body:
            "Flush the number again: `operands = [3, 2]`, `num = 0`.\n\nNow the while loop matters - `'*'` must first compare itself with the waiting `'+'`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [{ value: "+" }], topLabel: "top" },
          ],
        },
        {
          title: "Precedence: 1 vs 2 -> no pop",
          body:
            "`prec['+'] = 1` and `prec['*'] = 2`. The condition `prec[top] >= prec[ch]` asks whether the waiting operator is at least as urgent.\n\n`1 >= 2` is false, so `'+'` stays - it cannot consume 2 yet, because a multiplication is still coming.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "operators", items: [{ value: "+", state: "compare" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "prec('+')", value: "1" },
                { name: "prec('*')", value: "2" },
                { name: "pop?", value: "no (1 < 2)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push '*' onto the operators",
          body:
            "The comparison said “keep”, so `'*'` is simply pushed: `operators = ['+', '*']`.\n\nOrder on the stack is bottom-to-top: the `'*'` on top will be applied first.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "stack", label: "operators", items: [{ value: "+" }, { value: "*", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Sentinel '+': flush the last 2",
          body:
            "The loop runs over `s + \"+\"`, a virtual trailing `'+'`, so the final number is flushed too: `operands = [3, 2, 2]`.\n\nNow the while loop has real work - the top operator is `'*'`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 4: "found" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "2" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [{ value: "+" }, { value: "*", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Top '*' wins: compute 2 * 2",
          body:
            "`prec['*'] = 2 >= prec['+'] = 1`, so the loop pops `op = '*'`, `b = 2`, `a = 2`.\n\nThe arithmetic: `2 * 2 = 4`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "2" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [{ value: "+" }, { value: "*", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "pop, then compute", left: "2", op: "*", right: "2", result: "4" },
          ],
        },
        {
          title: "Push the result 4 back",
          body:
            "The two operands and the `'*'` are replaced by 4: `operands = [3, 4]`, `operators = ['+']`.\n\nThe while loop checks again - the top is now `'+'`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "4", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [{ value: "+" }], topLabel: "top" },
          ],
        },
        {
          title: "Top '+' also wins: 3 + 4",
          body:
            "`prec['+'] = 1 >= prec['+'] = 1` - equal precedence is enough, because `+` is left-associative. Pop `op = '+'`, `b = 4`, `a = 3` and compute `3 + 4 = 7`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "4", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [{ value: "+", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
          ],
        },
        {
          title: "Push 7 and return",
          body:
            "`operands = [7]`, and the operator stack holds only the sentinel `'+'`, which is never applied. Return the single remaining operand: **7**.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "stack", label: "operands", items: [{ value: "7", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "7", sub: 'from "3+2*2"' },
          ],
        },
      ],
    },
    {
      id: "signed-terms-stack",
      name: "Signed terms on a stack",
      tagline: "Push each finished term already signed; * and / fold straight into the top of the stack.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "num = 0",
        'op = "+"      # the operator waiting for its right operand',
        'for ch in s + "+":',
        "    if ch is a digit:",
        "        num = num * 10 + int(ch)",
        "    elif ch is not a space:",
        '        if op == "+": stack.push(num)',
        '        elif op == "-": stack.push(-num)',
        '        elif op == "*": stack.push(stack.pop() * num)',
        "        else: stack.push(int(stack.pop() / num))",
        "        op = ch; num = 0",
        "return sum(stack)",
      ],
      code: `def calculate(s):
    stack = []
    num = 0
    op = "+"
    for ch in s + "+":
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch != " ":
            if op == "+":
                stack.append(num)
            elif op == "-":
                stack.append(-num)
            elif op == "*":
                stack.append(stack.pop() * num)
            else:
                stack.append(int(stack.pop() / num))
            op = ch
            num = 0
    return sum(stack)`,
      steps: [
        {
          title: "One stack of signed terms",
          body:
            "`op` is the operator that has been seen but not applied yet - it waits for its right operand. Finished terms go on `stack` already signed, so the answer is simply `sum(stack)`.\n\nOnly `*` and `/` ever combine two numbers; `+` and `-` just start a new term.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "num", value: "0" }, { name: "op", value: '"+ "' }] },
          ],
        },
        {
          title: "Read '3' into num",
          body: "Digits only grow `num` - `num = 3`. Nothing is pushed until an operator shows up.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "num", value: "3" }] },
          ],
        },
        {
          title: "See '+': push 3",
          body:
            "The pending `op` is applied to `num`: `'+'` pushes 3 as-is. Then the new `'+'` becomes pending and `num` resets.\n\nNothing was combined - the stack simply grew by one signed term.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "op", value: '"+" (pending)' }, { name: "num", value: "0" }] },
          ],
        },
        {
          title: "Read '2' into num",
          body: "`num = 2`. The pending `'+'` is still waiting for its right operand.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "num", value: "2" }] },
          ],
        },
        {
          title: "See '*': push 2",
          body:
            "Again the pending operator is `'+'`, so 2 is pushed as-is: `stack = [3, 2]`.\n\nThe `'*'` we just read now waits - it will combine the **top of the stack** with the next number.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "op", value: '"*" (pending)' }, { name: "num", value: "0" }] },
          ],
        },
        {
          title: "Read the last '2'",
          body: "`num = 2`, and the string is exhausted - the sentinel `'+'` is next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "vars", items: [{ name: "num", value: "2" }, { name: "op", value: '"*" (pending)' }] },
          ],
        },
        {
          title: "Sentinel: apply the waiting '*'",
          body:
            "The virtual trailing `'+'` triggers the pending `'*'`: pop the top (2), multiply by `num` (2), push 4.\n\n`2 * 2 = 4`, so the stack becomes `[3, 4]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack (before)", items: [{ value: "3" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "*", right: "2", result: "4" },
            { kind: "stack", label: "stack (after)", items: [{ value: "3" }, { value: "4", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Sum the stack: 3 + 4 = 7",
          body:
            "Every term is signed and independent, so `sum(stack)` finishes the job: `3 + 4 = 7`.\n\nDivision uses `int(top / num)` so it truncates toward zero: `\" 3/2 \"` pushes `int(3 / 2) = 1`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "3" }, { value: "4", state: "found" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            { kind: "answer", label: "return", value: "7", sub: "sum of signed terms" },
          ],
        },
      ],
    },
    {
      id: "running-total-term",
      name: "Running total + term",
      tagline: "Same idea as the stack, but the top term lives in a variable - O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, term = 0, 0",
        "num = 0",
        'op = "+"',
        'for ch in s + "+":',
        "    if ch is a digit: num = num * 10 + int(ch)",
        "    elif ch is not a space:",
        '        if op == "+": total += term; term = num',
        '        elif op == "-": total += term; term = -num',
        '        elif op == "*": term *= num',
        "        else: term = int(term / num)",
        "        op = ch; num = 0",
        "return total + term",
      ],
      code: `def calculate(s):
    total, term = 0, 0
    num = 0
    op = "+"
    for ch in s + "+":
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch != " ":
            if op == "+":
                total += term
                term = num
            elif op == "-":
                total += term
                term = -num
            elif op == "*":
                term *= num
            else:
                term = int(term / num)
            op = ch
            num = 0
    return total + term`,
      steps: [
        {
          title: "Two accumulators instead of a stack",
          body:
            "`term` is the multiplicative chunk being built; `total` is everything already settled to its left. `op` is the operator waiting for its right operand.\n\nAt the end `total + term` is the answer - the last term is added once, no matter which operator ended the string.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "term", value: "0" },
                { name: "num", value: "0" },
                { name: "op", value: '"+ "' },
              ],
            },
          ],
        },
        {
          title: "Read '3' into num",
          body: "`num = 3`. Digits never touch `total` or `term` directly.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "num", value: "3" }] },
          ],
        },
        {
          title: "See '+': seal term 0, start 3",
          body:
            "The pending `'+'` means the previous term is finished: `total += term` gives `0 + 0 = 0`, then `term = 3` starts a new one.\n\n`+` and `-` only ever move a term into `total` and begin the next.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "total += term", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "term", value: "3", state: "active" },
                { name: "op", value: '"+ "' },
              ],
            },
          ],
        },
        {
          title: "Read '2' into num",
          body: "`num = 2`, waiting for the next operator.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "vars", items: [{ name: "num", value: "2" }, { name: "term", value: "3" }] },
          ],
        },
        {
          title: "See '*': total = 0 + 3, term = 2",
          body:
            "The waiting `'+'` settles the term 3 into `total` (`0 + 3 = 3`), and `term` restarts at 2.\n\nThe `'*'` now waits - it will multiply `term` by the next number.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "total += term", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3", state: "active" },
                { name: "term", value: "2", state: "active" },
                { name: "op", value: '"*" (pending)' },
              ],
            },
          ],
        },
        {
          title: "Read the last '2'",
          body: "`num = 2`. The virtual trailing `'+'` will apply the pending `'*'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "+", "2", "*", "2"],
              states: { 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "vars", items: [{ name: "num", value: "2" }, { name: "term", value: "2" }] },
          ],
        },
        {
          title: "Sentinel: term = 2 * 2 = 4",
          body:
            "The pending `'*'` folds the new number straight into `term`: `term *= num` gives `2 * 2 = 4`. No new term is created.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "term *= num", left: "2", op: "*", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "term", value: "4", state: "found" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return total + term = 7",
          body:
            "Nothing is left to settle: `3 + 4 = 7`.\n\nThis is the whole expression in two integers - the stack version needs O(n) cells, this one is O(1). Division truncates toward zero with `int(term / num)`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "total + term" },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
