import type { Lesson } from "../../lib/types";

export const expressionAddOperators: Lesson = {
  question: 282,
  statement:
    "Given a string `num` of digits and an integer `target`, return every expression you can build by inserting `+`, `-` or `*` between the digits (or nothing, joining digits into a multi-digit number) whose value equals `target`. No number may have a leading zero.",
  example: {
    input: 'num = "123", target = 6',
    output: '["1+2+3", "1*2*3"]',
    explanation: "1+2+3 = 6 and 1*2*3 = 6; every other split or operator choice misses the target.",
  },
  tags: ["Math", "String", "Backtracking"],
  approaches: [
    {
      id: "enumerate-eval",
      name: "Enumerate every expression, then eval",
      tagline: "Build all expressions character by character, then keep the ones that evaluate to the target.",
      time: "O(4ⁿ · n)",
      space: "O(4ⁿ · n)",
      pseudocode: [
        "result = []",
        "build(pos, path):",
        "    if pos == len(num):",
        "        if eval(path) == target: result.append(path)",
        "        return",
        "    for end in pos+1 .. len(num):",
        "        chunk = num[pos:end]",
        "        if len(chunk) > 1 and chunk[0] == \"0\": break",
        "        if pos == 0: build(end, chunk)",
        "        else: for op in + - *: build(end, path + op + chunk)",
        "build(0, \"\")",
        "return result",
      ],
      code: `def add_operators(num, target):
    result = []

    def build(pos, path):
        if pos == len(num):
            if eval(path) == target:
                result.append(path)
            return
        for end in range(pos + 1, len(num) + 1):
            chunk = num[pos:end]
            if len(chunk) > 1 and chunk[0] == "0":
                break
            if pos == 0:
                build(end, chunk)
            else:
                for op in "+-*":
                    build(end, path + op + chunk)

    build(0, "")
    return result`,
      steps: [
        {
          title: "First number: no operator",
          body:
            "`build(0, '')` starts the enumeration. Before the first number there is no operator to insert - the only choice is how many digits it takes: `num[0:1] = '1'`, so `build(1, '1')`.\n\nThe frames panel shows the call stack; index 0 is the current call.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=1 path='1'", state: "active" },
                { name: "build", args: "pos=0 path=''", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "'1'" }] },
          ],
        },
        {
          title: "pos = 1: insert an operator",
          body:
            "Inside `'1'`, `pos = 1`, so an operator must go between the digits. The loop over `\"+-*\"` tries `+` first: `build(2, '1+2')`.\n\nAfter this whole branch unwinds, `-` and then `*` will be tried exactly the same way.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "visited", 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=2 path='1+2'", state: "active" },
                { name: "build", args: "pos=1 path='1'", state: "waiting" },
                { name: "build", args: "pos=0 path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 1+2+3: evaluate",
          body:
            "`pos = 3` reaches the end, so `'1+2+3'` is complete. First compute it: `1+2 = 3`, then `3+3 = 6`.\n\nOnly now compare with `target = 6` - it matches, so line 7 appends it to `result`.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "eval is only a demo shortcut",
            text: "Real code should never eval a string. Here num is digits and operators only, which is what makes it safe enough for a lesson - a parser is the production answer.",
          },
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              label: "left to right",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
            {
              kind: "calc",
              label: "then + 3",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "equals target 6 → append",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=3 path='1+2+3'", state: "active" },
                { name: "build", args: "pos=2 path='1+2'", state: "waiting" },
                { name: "build", args: "pos=1 path='1'", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3']", state: "new" }] },
          ],
        },
        {
          title: "Leaf 1+2*3: 7 ≠ 6",
          body:
            "The next operator branch is `*`: `'1+2*3'`. Multiplication binds tighter, so compute `2*3 = 6` first, then `1+6 = 7`.\n\n`7 ≠ 6`, so this expression is dropped.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "precedence first",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
            },
            {
              kind: "calc",
              label: "then + 1",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "too-big",
              verdictText: "7 ≠ 6 → drop",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=3 path='1+2*3'", state: "active" },
                { name: "build", args: "pos=2 path='1+2'", state: "waiting" },
                { name: "build", args: "pos=1 path='1'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 1*2*3: 6 = target",
          body:
            "Back at `pos = 1`, the `*` branch builds `'1*2'`, then `'1*2*3'`: `1*2 = 2`, `2*3 = 6`.\n\nMatches - the second expression is collected.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "left to right",
              left: "1",
              op: "×",
              right: "2",
              result: "2",
            },
            {
              kind: "calc",
              label: "then × 3",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "equals target 6 → append",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=3 path='1*2*3'", state: "active" },
                { name: "build", args: "pos=2 path='1*2'", state: "waiting" },
                { name: "build", args: "pos=1 path='1'", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3', '1*2*3']", state: "new" }] },
          ],
        },
        {
          title: "Back at the root: first number 12",
          body:
            "The whole `'1'` subtree is done. `end` grows to 2, so the first number becomes `'12'` and `build(2, '12')` runs.\n\nAt `pos = 2` the only chunk is `'3'`: `12+3 = 15`, `12-3 = 9`, `12*3 = 36` - none of them is 6.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Leading zeros",
            text: "A chunk like '02' would duplicate the number 2, so the loop breaks as soon as a multi-digit chunk starts with '0'.",
          },
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "one of the three",
              left: "12",
              op: "+",
              right: "3",
              result: "15",
              verdict: "too-big",
              verdictText: "15 > 6 · 9 and 36 miss too",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=2 path='12'", state: "active" },
                { name: "build", args: "pos=0 path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First number 123: no match",
          body:
            "The last extension is the whole string: `build(3, '123')` reaches a leaf with `eval('123') = 123`.\n\nFar from 6 - dropped.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "distance to target",
              left: "123",
              op: "−",
              right: "6",
              result: "117",
              verdict: "too-big",
              verdictText: "123 ≠ 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pos=3 path='123'", state: "active" },
                { name: "build", args: "pos=0 path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return the two matches",
          body:
            "Every split and every operator combination was tried exactly once. Exactly two expressions evaluate to 6.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "pos=0 path=''", state: "done" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["1+2+3", "1*2*3"]',
              sub: "O(4ⁿ) expressions · O(n) to eval each",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-running-value",
      name: "DFS with running value",
      tagline: "Carry the evaluated total and the last operand down the recursion; multiplication repairs the total.",
      time: "O(4ⁿ)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "dfs(pos, value, prev, path):",
        "    if pos == len(num):",
        "        if value == target: result.append(path)",
        "        return",
        "    for end in pos+1 .. len(num):",
        "        chunk = num[pos:end]",
        "        if len(chunk) > 1 and chunk[0] == \"0\": break",
        "        val = int(chunk)",
        "        if pos == 0: dfs(end, val, val, chunk)",
        "        else:",
        "            dfs(end, value + val, val, path+\"+\"+chunk)",
        "            dfs(end, value - val, -val, path+\"-\"+chunk)",
        "            dfs(end, value - prev + prev*val, prev*val, path+\"*\"+chunk)",
        "dfs(0, 0, 0, \"\")",
        "return result",
      ],
      code: `def add_operators(num, target):
    result = []
    def dfs(pos, value, prev, path):
        if pos == len(num):
            if value == target:
                result.append(path)
            return
        for end in range(pos + 1, len(num) + 1):
            chunk = num[pos:end]
            if len(chunk) > 1 and chunk[0] == "0":
                break
            val = int(chunk)
            if pos == 0:
                dfs(end, val, val, chunk)
            else:
                dfs(end, value + val, val, path + "+" + chunk)
                dfs(end, value - val, -val, path + "-" + chunk)
                dfs(end, value - prev + prev * val, prev * val, path + "*" + chunk)
    dfs(0, 0, 0, "")
    return result`,
      steps: [
        {
          title: "Start: value = 0, prev = 0",
          body:
            "`value` is the running total of the expression and `prev` is the last operand, signed. The first number has no operator before it: `dfs(1, 1, 1, '1')` sets both to 1.\n\nFrom now on every call knows the total without re-evaluating anything.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 value=1 prev=1 path='1'", state: "active" },
                { name: "dfs", args: "pos=0 value=0 prev=0 path=''", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "1" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "pos = 1: apply +2",
          body:
            "At `pos = 1` the chunk is `'2'`, so `val = 2`. Choosing `+` means `value = 1 + 2 = 3` and `prev = 2`.\n\nThe new frame starts with that total already computed.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "value + val",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=2 value=3 prev=2 path='1+2'", state: "active" },
                { name: "dfs", args: "pos=1 value=1 prev=1 path='1'", state: "waiting" },
                { name: "dfs", args: "pos=0 value=0 prev=0 path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "pos = 2: apply +3 → 6 = target",
          body:
            "The last chunk is `'3'`: `value = 3 + 3 = 6`. `pos` reaches the end, and `6 == target` - append `'1+2+3'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "value + val",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "equals target 6 → append",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 value=6 prev=3 path='1+2+3'", state: "returning" },
                { name: "dfs", args: "pos=2 value=3 prev=2 path='1+2'", state: "waiting" },
                { name: "dfs", args: "pos=1 value=1 prev=1 path='1'", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3']", state: "new" }] },
          ],
        },
        {
          title: "Backtrack: try −3 → 0",
          body:
            "Undo the choice and try `-` instead: `value = 3 − 3 = 0`, `prev = -3`.\n\n`0 ≠ 6`, so nothing is appended. Note how cheap backtracking is - the total is just an argument.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "value − val",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 value=0 prev=-3 path='1+2-3'", state: "returning" },
                { name: "dfs", args: "pos=2 value=3 prev=2 path='1+2'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Try *3: repair, don't redo",
          body:
            "Multiplication cannot simply use `value + val`. `prev = 2` was already added to the total, so remove it and add `2*3` instead: `3 − 2 + 2*3 = 7`.\n\n`prev` becomes the new product `6`. `7 ≠ 6` - still no match, but the total stayed correct.",
          pseudoLine: 14,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why value − prev + prev*val",
            text: "value contains prev once. Subtracting it and adding prev*val swaps that one term for its product - exactly what * needs, without re-evaluating the expression.",
          },
          visual: [
            { kind: "calc", label: "the new term", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "repair the total", left: "3 − 2", op: "+", right: "6", result: "7", verdict: "too-big", verdictText: "7 ≠ 6 → drop" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 value=7 prev=6 path='1+2*3'", state: "returning" },
                { name: "dfs", args: "pos=2 value=3 prev=2 path='1+2'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back to pos = 1: apply *2",
          body:
            "Now from `'1'` with `*`: `value = 1 − 1 + 1*2 = 2` and `prev = 2`.\n\nThe same repair formula, one level up.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "the new term", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=2 value=2 prev=2 path='1*2'", state: "active" },
                { name: "dfs", args: "pos=1 value=1 prev=1 path='1'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "pos = 2: *3 → 6 = target",
          body:
            "From `value = 2, prev = 2` with `val = 3`: `2 − 2 + 2*3 = 6`.\n\nEnd of the string and `6 == target` - `'1*2*3'` is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "the new term", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "repair the total", left: "2 − 2", op: "+", right: "6", result: "6", verdict: "match", verdictText: "equals target 6 → append" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 value=6 prev=6 path='1*2*3'", state: "returning" },
                { name: "dfs", args: "pos=2 value=2 prev=2 path='1*2'", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3', '1*2*3']", state: "new" }] },
          ],
        },
        {
          title: "Two expressions found",
          body:
            "The recursion visits every split and every operator exactly once, never re-evaluating a prefix - each frame carries its own `value`.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["1+2+3", "1*2*3"]',
              sub: "O(4ⁿ) time · O(n) recursion depth",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-fixed-term",
      name: "Split the total: fixed + term",
      tagline: "Keep the settled part and the current product apart, so * only touches the product.",
      time: "O(4ⁿ)",
      space: "O(n)",
      pseudocode: [
        "result, expr = [], []",
        "dfs(pos, fixed, term):",
        "    if pos == len(num):",
        "        if fixed + term == target: result.append(expr)",
        "        return",
        "    val = 0",
        "    for i in pos .. len(num)-1:",
        "        val = val * 10 + int(num[i])",
        "        chunk = num[pos:i+1]",
        "        if chunk has a leading zero: break",
        "        total = fixed + term",
        "        choices = [(chunk, 0, val)] if pos == 0 else",
        "                  [(+chunk, total, val), (-chunk, total, -val), (*chunk, fixed, term*val)]",
        "        for text, f, t in choices:",
        "            expr.append(text); dfs(i+1, f, t); expr.pop()",
        "dfs(0, 0, 0)",
        "return result",
      ],
      code: `def add_operators(num, target):
    result, expr = [], []
    def dfs(pos, fixed, term):
        if pos == len(num):
            if fixed + term == target:
                result.append("".join(expr))
            return
        val = 0
        for i in range(pos, len(num)):
            val = val * 10 + int(num[i])
            chunk = num[pos:i + 1]
            if i > pos and chunk[0] == "0":
                break
            total = fixed + term
            opts = [(chunk, 0, val)] if pos == 0 else [
                ("+" + chunk, total, val), ("-" + chunk, total, -val),
                ("*" + chunk, fixed, term * val)]
            for text, f, t in opts:
                expr.append(text)
                dfs(i + 1, f, t)
                expr.pop()
    dfs(0, 0, 0)
    return result`,
      steps: [
        {
          title: "First number: expr = ['1']",
          body:
            "With `pos = 0` there is no operator: the only choice is `(chunk, 0, val)`, so `dfs(1, 0, 1)`. `fixed` stays 0 and `term` is the first operand.\n\n`fixed` = everything already settled, `term` = the product still being built.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "active" },
                { name: "dfs", args: "pos=0 fixed=0 term=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "expr", value: "['1']" }] },
          ],
        },
        {
          title: "pos = 1: total = fixed + term",
          body:
            "Before choosing an operator, add up what is settled: `total = 0 + 1 = 1`.\n\nThis `total` is what `+` and `-` will branch from - and what `*` deliberately ignores.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "fixed + term",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "active" },
                { name: "dfs", args: "pos=0 fixed=0 term=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Choose '+2' → dfs(2, 1, 2)",
          body:
            "For `+`, the new operand joins the settled part: `fixed = total = 1`, `term = 2`. `expr` becomes `['1', '+2']`.\n\nThe `-` branch would pass `term = -2`; `*` is next.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=2 fixed=1 term=2", state: "active" },
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "waiting" },
                { name: "dfs", args: "pos=0 fixed=0 term=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "fixed", value: "1", state: "new" },
                { name: "term", value: "2", state: "new" },
                { name: "expr", value: "['1', '+2']" },
              ],
            },
          ],
        },
        {
          title: "pos = 2: total = 1 + 2 = 3",
          body: "Again compute the total first: `fixed + term = 1 + 2 = 3`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "fixed + term",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=2 fixed=1 term=2", state: "active" },
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Try '+3': 3 + 3 = 6 = target",
          body:
            "At the leaf, the expression value is `fixed + term`. With `+3`: `dfs(3, 3, 3)`, so `3 + 3 = 6` - a match, append `'1+2+3'` to `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "fixed + term", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "equals target 6 → append" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 fixed=3 term=3", state: "returning" },
                { name: "dfs", args: "pos=2 fixed=1 term=2", state: "waiting" },
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3']", state: "new" }] },
          ],
        },
        {
          title: "Try '*3': term = 6, fixed stays 1",
          body:
            "Multiplication only rescales the current term: `fixed = 1` is untouched, `term = 2*3 = 6`.\n\nAt the leaf: `1 + 6 = 7 ≠ 6` - dropped. No repair arithmetic was needed, the split did it for us.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "the new term", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "fixed + term", left: "1", op: "+", right: "6", result: "7", verdict: "too-big", verdictText: "7 ≠ 6 → drop" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 fixed=1 term=6", state: "returning" },
                { name: "dfs", args: "pos=2 fixed=1 term=2", state: "waiting" },
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back to pos = 1: choose '*2'",
          body:
            "From `dfs(1, 0, 1)` the `*` branch passes `fixed = 0` unchanged and `term = 1*2 = 2`. `expr` is now `['1', '*2']`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "the new term", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=2 fixed=0 term=2", state: "active" },
                { name: "dfs", args: "pos=1 fixed=0 term=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "pos = 2: '*3' → 0 + 6 = 6 = target",
          body:
            "`term = 2*3 = 6`, `fixed = 0`, and at the leaf `0 + 6 = 6` - a match. `'1*2*3'` is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "the new term", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "fixed + term", left: "0", op: "+", right: "6", result: "6", verdict: "match", verdictText: "equals target 6 → append" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=3 fixed=0 term=6", state: "returning" },
                { name: "dfs", args: "pos=2 fixed=0 term=2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['1+2+3', '1*2*3']", state: "new" }] },
          ],
        },
        {
          title: "Same answers, cleaner state",
          body:
            "`+` and `-` settle the term into `fixed`; `*` only grows `term`. That invariant is why the code needs no correction formula - it is the running-value DFS with the arithmetic rearranged.",
          pseudoLine: 17,
          codeLine: 23,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["1+2+3", "1*2*3"]',
              sub: "fixed + term · O(4ⁿ) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
