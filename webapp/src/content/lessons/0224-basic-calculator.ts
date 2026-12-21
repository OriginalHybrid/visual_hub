import type { Lesson } from "../../lib/types";

const S_CHARS = ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"];

export const basicCalculator: Lesson = {
  question: 224,
  statement:
    "Given a string `s` representing a valid expression, evaluate it and return the integer result. `s` contains digits, `+`, `-`, parentheses and spaces - no multiplication or division - and `-` may be used as a unary sign, as in `-2 + 1`.",
  example: {
    input: 's = "(1+(4+5+2)-3)+(6+8)"',
    output: "23",
    explanation: "The inner group is 4 + 5 + 2 = 11, so the first part is 1 + 11 - 3 = 9; the second group is 6 + 8 = 14; and 9 + 14 = 23. A smaller input, 1 + 1, returns 2.",
  },
  tags: ["Math", "String", "Stack"],
  approaches: [
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "A parenthesized group is just a smaller expression - let parse call itself on it.",
      time: "O(n)",
      space: "O(depth)",
      pseudocode: [
        "parse(i): read the expression starting at i",
        "    total, num, sign = 0, 0, 1",
        '    while i < len(s) and s[i] != ")":',
        "        if s[i] is a digit: num = num * 10 + digit",
        '        elif s[i] == "+" or s[i] == "-":',
        "            total += sign * num        # flush the pending number",
        "            num, sign = 0, ±1",
        '        elif s[i] == "(":',
        "            num, i = parse(i + 1)       # the group is a sub-problem",
        "        i += 1",
        "    return total + sign * num, i",
        "return parse(0)",
      ],
      code: `def calculate(s):
    def parse(i):
        total, num, sign = 0, 0, 1
        while i < len(s) and s[i] != ")":
            ch = s[i]
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "+" or ch == "-":
                total += sign * num
                num, sign = 0, 1 if ch == "+" else -1
            elif ch == "(":
                num, i = parse(i + 1)
            i += 1
        return total + sign * num, i
    return parse(0)[0]`,
      steps: [
        {
          title: "Warm-up: 1 + 1",
          body:
            "`parse` walks left to right. Digits build `num`. An operator flushes it: `total += sign * num`, then `num` resets and `sign` is set for the next number.\n\nFor `1 + 1`: the `+` flushes 1, and the final return flushes the last number too - 1 + 1 = 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "+", "1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "at the end: total + sign × num", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "num", value: "1" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "parse(0) sees '(' → recurse",
          body:
            "A `(` cannot be evaluated in place: its value depends on everything up to the matching `)`. So `parse` simply calls itself on the inside and keeps the returned index.\n\nRight now one call is running - the outer `parse(0)` at index 0.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "parse(0)", args: "i = 0", state: "active" }] },
          ],
        },
        {
          title: "Inside: 1, then '+' flushes",
          body:
            "`parse(1)` reads `1` into `num`, then hits `+`. The flush is `total += sign * num` → `0 + 1 × 1 = 1`; `num` resets to 0 and `sign` stays +1.\n\nThe outer `parse(0)` is now waiting while `parse(1)` runs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(1)", args: "i = 2", state: "active" },
                { name: "parse(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "total = total + sign × num", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Another '(' at index 3",
          body:
            "Index 3 is `(`, so `parse(1)` recurses into `parse(4)`. Three frames are alive now; only the innermost one is running.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(4)", args: "i = 4", state: "active" },
                { name: "parse(1)", args: "waiting", state: "waiting" },
                { name: "parse(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 + 5 → total 9, 2 pending",
          body:
            "Inside the innermost call: `4`, then `+` flushes 4; `5`, then `+` flushes 4 + 5 = 9. The last `2` just sits in `num`.\n\nNothing has been returned yet - the `)` is still ahead.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              window: { from: 4, to: 8 },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9" },
                { name: "num", value: "2" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "')' → return 9 + 2 = 11",
          body:
            "The loop stops at `)`. The return value flushes the pending number: `total + sign * num = 9 + 2 = 11`, together with the index of the `)`.\n\n`parse(4)` is done - its frame disappears and `parse(1)` resumes just past index 9.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 8: "visited", 9: "found" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(1)", args: "resumes", state: "active" },
                { name: "parse(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
          ],
        },
        {
          title: "parse(1): 1 + 11 = 12, then −3",
          body:
            "Back in `parse(1)`, the returned 11 was stored in `num`. The `-` flushes it: `1 + 11 = 12`, and sets `sign = -1`.\n\nThen `3` is read into `num`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 10: "visited", 11: "active" },
              pointers: [{ name: "i", index: 11 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(1)", args: "i = 11", state: "active" },
                { name: "parse(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "11", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "−1" },
                { name: "num", value: "3" },
              ],
            },
          ],
        },
        {
          title: "')' → return 12 − 3 = 9",
          body:
            "Again the `)` ends the group: `12 + (-1) × 3 = 9` is returned with index 12. `parse(0)` is the only frame left.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 12: "found" },
              pointers: [{ name: "i", index: 12 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "parse(0)", args: "resumes", state: "active" }] },
            { kind: "calc", left: "12", op: "−", right: "3", result: "9" },
          ],
        },
        {
          title: "Last group: 6 + 8 = 14",
          body:
            "`parse(0)` flushes 9 at the `+`, then sees `(` at index 14 and recurses into `parse(15)`. Inside, `6 + 8` flushes to 14 and the final `)` returns it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 14: "active", 15: "visited", 16: "visited", 17: "visited", 18: "found" },
              window: { from: 14, to: 18 },
              pointers: [{ name: "i", index: 15 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(15)", args: "i = 15", state: "active" },
                { name: "parse(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
          ],
        },
        {
          title: "parse(0) returns 9 + 14 = 23",
          body:
            "Back at the top level: `total = 9` and `num = 14`, so `return total + sign * num` gives 23. The outer `parse(0)[0]` simply keeps the value.\n\nEvery group was evaluated exactly once - each character is visited a single time.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "14", result: "23", verdict: "match", verdictText: "the expression's value" },
            { kind: "answer", label: "return", value: "23", sub: "O(n) time · O(depth) space" },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "Keep pending numbers and operators, and fold whenever a ')' or a new operator says so.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nums, ops = [], []",
        "for tok in tokens of s:              # numbers, ( ) + -",
        "    if tok is a number: nums.append(tok)",
        '    elif tok == "(": ops.append(tok)',
        '    elif tok == ")":',
        '        while ops[-1] != "(": fold()',
        "        ops.pop()",
        '    else:                              # "+" or "-"',
        '        if tok is a unary "-": nums.append(0)',
        '        while ops and ops[-1] != "(": fold()',
        "        ops.append(tok)",
        "while ops: fold()",
        "return nums[-1]",
        "",
        "fold():                                # combine the top two numbers",
        "    right, left = nums.pop(), nums.pop()",
        '    nums.append(left + right if ops.pop() == "+" else left - right)',
      ],
      code: `import re

def calculate(s):
    nums, ops, prev = [], [], None
    for tok in re.findall(r"\\d+|[()+-]", s):
        if tok.isdigit():
            nums.append(int(tok))
        elif tok == "(":
            ops.append(tok)
        elif tok == ")":
            while ops[-1] != "(":
                fold(nums, ops)
            ops.pop()
        else:
            if tok == "-" and prev in (None, "("):
                nums.append(0)
            while ops and ops[-1] != "(":
                fold(nums, ops)
            ops.append(tok)
        prev = tok
    while ops:
        fold(nums, ops)
    return nums[-1]

def fold(nums, ops):
    right, left = nums.pop(), nums.pop()
    nums.append(left + right if ops.pop() == "+" else left - right)`,
      steps: [
        {
          title: "Tokenize: numbers, (), +, −",
          body:
            "Split `s` into tokens - whole numbers, brackets and signs - and scan them once with two stacks: `nums` for values, `ops` for pending operators.\n\nA `(` is a barrier: nothing below it may be folded until it is popped.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              pointers: [{ name: "tok", index: 0 }],
            },
            { kind: "stack", label: "nums", items: [] },
            { kind: "stack", label: "ops", items: [] },
          ],
        },
        {
          title: "First '(' → ops",
          body:
            "`(` is pushed as-is. It is not an operator to apply - it only marks where the current group starts.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 0: "visited" },
              pointers: [{ name: "tok", index: 0 }],
            },
            { kind: "stack", label: "nums", items: [] },
            { kind: "stack", label: "ops", items: [{ value: "(", state: "active" }] },
          ],
        },
        {
          title: "1 then '+': push both",
          body:
            "The number 1 goes straight onto `nums`. The `+` has only `(` below it, so there is nothing to fold - it is pushed onto `ops`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "tok", index: 2 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "1" }] },
            { kind: "stack", label: "ops", items: [{ value: "(" }, { value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Second '(' → deeper group",
          body:
            "Another `(` starts a nested group and is pushed on top; then `4` is read onto `nums`.\n\nThe stacks now describe two open groups at once - exactly the nesting of the expression.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 3: "visited", 4: "visited" },
              pointers: [{ name: "tok", index: 4 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "1" }, { value: "4", state: "active" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "(" }, { value: "+" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Next '+': fold 4 + 5 = 9",
          body:
            "After `5`, the next `+` checks the top of `ops`: it is `+`, not `(`, so the pending addition is folded first.\n\n`fold` pops 5 and 4 and pushes `4 + 5 = 9`. Only then is the new `+` pushed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "tok", index: 7 }],
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "stack", label: "nums", items: [{ value: "1" }, { value: "9", state: "found" }] },
            {
              kind: "stack",
              label: "ops",
              items: [{ value: "(" }, { value: "+" }, { value: "(" }, { value: "+", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "')' folds 9 + 2 = 11",
          body:
            "`2` lands on `nums`, then `)` appears. It folds everything above the nearest `(`: `9 + 2 = 11`. Then the `(` itself is popped.\n\nWe are back to the state of the outer group.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 8: "visited", 9: "active" },
              pointers: [{ name: "tok", index: 9 }],
            },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
            { kind: "stack", label: "nums", items: [{ value: "1" }, { value: "11", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "(" }, { value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "'-' folds 1 + 11 = 12",
          body:
            "A binary `-` first folds whatever sits on top of `ops` above the nearest `(`: `1 + 11 = 12`. Then `-` itself is pushed and `3` is read onto `nums`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 9: "visited", 10: "active" },
              pointers: [{ name: "tok", index: 10 }],
            },
            { kind: "calc", left: "1", op: "+", right: "11", result: "12" },
            { kind: "stack", label: "nums", items: [{ value: "12" }, { value: "3", state: "active" }] },
            { kind: "stack", label: "ops", items: [{ value: "(" }, { value: "-", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "')' → 12 − 3 = 9",
          body:
            "This `)` folds the remaining `-`: `12 - 3 = 9`, then pops the `(`. The first group is fully reduced to a single number.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 12: "found" },
              pointers: [{ name: "tok", index: 12 }],
            },
            { kind: "calc", left: "12", op: "−", right: "3", result: "9" },
            { kind: "stack", label: "nums", items: [{ value: "9", state: "found" }] },
            { kind: "stack", label: "ops", items: [] },
          ],
        },
        {
          title: "Second group: 6 + 8 = 14",
          body:
            "`+` is pushed, `(` is pushed, and `6 + 8` folds to 14 when the final `)` arrives. That `(` is then popped, leaving one pending `+`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "1", "+", "(", "4", "+", "5", "+", "2", ")", "-", "3", ")", "+", "(", "6", "+", "8", ")"],
              states: { 13: "visited", 14: "visited", 15: "visited", 16: "visited", 17: "visited", 18: "active" },
              window: { from: 14, to: 18 },
              pointers: [{ name: "tok", index: 18 }],
            },
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
            { kind: "stack", label: "nums", items: [{ value: "9" }, { value: "14", state: "found" }] },
            { kind: "stack", label: "ops", items: [{ value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "End of input: fold 9 + 14 = 23",
          body:
            "After the last token the operators are drained: `9 + 14 = 23` is the only number left, so it is the answer.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "14", result: "23", verdict: "match", verdictText: "nothing left to fold" },
            { kind: "stack", label: "nums (final)", items: [{ value: "23", state: "found" }] },
            { kind: "answer", label: "return", value: "23", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sign-stack",
      name: "One stack: save sign + result",
      tagline: "At every '(' remember the running result and sign; at ')' apply that sign and add the result back.",
      time: "O(n)",
      space: "O(depth)",
      pseudocode: [
        "stack = []",
        "result, num, sign = 0, 0, 1",
        "for ch in s:",
        "    if ch is a digit: num = num * 10 + digit",
        '    elif ch == "+" or ch == "-":',
        "        result += sign * num      # flush the number",
        "        num, sign = 0, ±1",
        '    elif ch == "(":',
        "        stack.append(result)      # remember what we had",
        '        stack.append(sign)        # and the sign before "("',
        "        result, sign = 0, 1",
        '    elif ch == ")":',
        "        result += sign * num      # finish the group",
        "        num = 0",
        "        result *= stack.pop()     # apply the saved sign",
        "        result += stack.pop()     # add the saved result",
        "return result + sign * num",
      ],
      code: `def calculate(s):
    stack = []
    result, num, sign = 0, 0, 1
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in "+-":
            result += sign * num
            num = 0
            sign = 1 if ch == "+" else -1
        elif ch == "(":
            stack.append(result)
            stack.append(sign)
            result, sign = 0, 1
        elif ch == ")":
            result += sign * num
            num = 0
            result *= stack.pop()
            result += stack.pop()
    return result + sign * num`,
      steps: [
        {
          title: "Save a pair at every '('",
          body:
            "The expression is only additions and subtractions, so keep a running `result`, the number being read `num`, and the current `sign`. At `(` save what we had and start fresh; at `)` restore it.\n\nStart: nothing saved, `result = 0`, `sign = +1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "stack", label: "stack (saved pairs)", items: [] },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "num", value: "0" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "'(' → push 0 and +1",
          body:
            "At index 0 the character is `(`. Push the current result and the current sign - the two things to restore later - then reset both.\n\nPush order is result first, then sign, so the sign sits on top.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "result 0" }, { value: "sign +1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "1 then '+': 0 + 1 = 1",
          body:
            "`1` fills `num`; `+` flushes it into the result: `result += sign * num` → `0 + 1 × 1 = 1`, then `num` resets. `sign` stays +1 for the next term.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "calc", label: "result = result + sign × num", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "1" },
                { name: "num", value: "0" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Second '(' → push 1 and +1",
          body:
            "Inside the first group we meet another `(`. Save `result = 1` and `sign = +1`, then reset to a clean slate.\n\nThe stack now holds two saved pairs - one per open parenthesis.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 3: "visited" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "result 0" },
                { value: "sign +1" },
                { value: "result 1", state: "active" },
                { value: "sign +1", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Inside: 4 + 5 = 9, then 2",
          body:
            "`4` then `+` gives `result = 4`; `5` then `+` gives `result = 4 + 5 = 9`. The `2` is read into `num` and waits for the closing bracket.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              window: { from: 4, to: 8 },
              pointers: [{ name: "ch", index: 8 }],
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "9" },
                { name: "num", value: "2" },
                { name: "sign", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "')' → 9 + 2 = 11",
          body: "A `)` first finishes the group: `result += sign * num` → `9 + 2 = 11`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 9: "found" },
              pointers: [{ name: "ch", index: 9 }],
            },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "result 0" }, { value: "sign +1" }, { value: "result 1" }, { value: "sign +1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result", value: "11" }, { name: "num", value: "0" }] },
          ],
        },
        {
          title: "Restore: 11 × 1 = 11, + 1 = 12",
          body:
            "Now undo the save: `result *= stack.pop()` applies the sign that stood in front of the `(`, and `result += stack.pop()` adds the result from before it.\n\n`11 × 1 = 11`, then `11 + 1 = 12`. The two saved entries are gone.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 9: "visited" },
              pointers: [{ name: "ch", index: 10 }],
            },
            { kind: "calc", left: "11", op: "×", right: "1", result: "11" },
            { kind: "calc", left: "11", op: "+", right: "1", result: "12" },
            { kind: "stack", label: "stack", items: [{ value: "result 0" }, { value: "sign +1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "12" }] },
          ],
        },
        {
          title: "'-' → sign −1, read 3",
          body:
            "The `-` flushes nothing (`num` is 0) and flips `sign` to -1. Then `3` fills `num`.\n\nAt the next `)` the group will be finished as `12 + (-1) × 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 10: "visited", 11: "active" },
              pointers: [{ name: "ch", index: 11 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "12" },
                { name: "num", value: "3" },
                { name: "sign", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "')' → 12 − 3 = 9",
          body: "Finish the first group: `12 + (-1) × 3 = 9`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 12: "found" },
              pointers: [{ name: "ch", index: 12 }],
            },
            { kind: "calc", left: "12", op: "−", right: "3", result: "9" },
            { kind: "stack", label: "stack", items: [{ value: "result 0" }, { value: "sign +1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Restore: 9 × 1 + 0 = 9",
          body:
            "Apply the last saved pair: `9 × 1 = 9`, then `9 + 0 = 9`. The stack is empty - the first group is closed and the running result is 9.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "9", op: "×", right: "1", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "0", result: "9" },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "result", value: "9" }] },
          ],
        },
        {
          title: "Final group → 23",
          body:
            "`+` keeps `result = 9`, then `(` saves 9 and +1. Inside, `6 + 8 = 14`, and the final `)` restores: `14 × 1 = 14`, then `14 + 9 = 23`.\n\nEach character was handled once with O(1) work - the stack only ever holds the nesting depth.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
            { kind: "calc", left: "14", op: "+", right: "9", result: "23", verdict: "match", verdictText: "the expression's value" },
            { kind: "answer", label: "return", value: "23", sub: "O(n) time · O(depth) space" },
          ],
        },
      ],
    },
  ],
};
