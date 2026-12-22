import type { Lesson } from "../../lib/types";

const expression = ["&", "(", "|", "(", "f", ")", ")"];

export const parsingABooleanExpression: Lesson = {
  question: 1106,
  statement:
    "A boolean expression is `'t'` (true), `'f'` (false), `!(expr)`, `&(expr, expr, ...)` (AND) or `|(expr, expr, ...)` (OR). Given a valid `expression`, evaluate it and return the boolean result.",
  example: {
    input: 'expression = "&(|(f))"',
    output: "false",
    explanation: "|(f) is false, so &(false) is false.",
  },
  tags: ["String", "Stack", "Recursion"],
  approaches: [
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "Parse the grammar literally: one function, one index, recurse on every sub-expression.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parse(i):",
        "    ch = expression[i]",
        "    if ch is 't' or 'f': return ch == 't', i + 1",
        "    op = ch; i += 2            # skip op and '('",
        "    values = []",
        "    while expression[i] != ')':",
        "        if expression[i] == ',': i += 1; continue",
        "        value, i = parse(i)    # recurse on the sub-expression",
        "        values.append(value)",
        "    i += 1                    # skip ')'",
        "    if op == '&': return all(values), i",
        "    if op == '|': return any(values), i",
        "    return not values[0], i",
      ],
      code: `def parse_bool(expression, i=0):
    ch = expression[i]
    if ch in 'tf':
        return ch == 't', i + 1
    op = ch
    i += 2                      # skip op and '('
    values = []
    while expression[i] != ')':
        if expression[i] == ',':
            i += 1
            continue
        value, i = parse_bool(expression, i)
        values.append(value)
    i += 1                      # skip ')'
    if op == '&':
        return all(values), i
    if op == '|':
        return any(values), i
    return not values[0], i`,
      steps: [
        {
          title: "Read the first character",
          body:
            "`parse_bool` starts at `i = 0` and reads `expression[0]`. The first question is always: is this a bare literal `'t'`/`'f'`, or the start of an operator group?\n\nHere it is `'&'`, so we take the operator path.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse_bool", args: "i=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'&'", state: "active" },
                { name: "literal?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "op = &, jump to index 2",
          body:
            "Record the operator and skip `&(`: `i = 0 + 2 = 2`. The `(` is never inspected - the grammar guarantees it right after the operator.\n\nThe parser now looks at `'|'`, the start of the only sub-expression.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse_bool", args: "i=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "'&'" },
                { name: "i", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "expression[2] = | is not ) → recurse",
          body:
            "`&` needs its operand list, which ends at the matching `)`. Since `expression[2]` is `'|'`, not `')'`, the while body calls `parse_bool` again - this time with `i = 2`.\n\nThe outer call freezes until the inner one returns.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=2", state: "active" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "expression[2]", value: "'|'" },
                { name: "== ')'", value: "False" },
              ],
            },
          ],
        },
        {
          title: "In |: op = |, i = 4",
          body:
            "The new frame reads `'|'` and skips `|(`: `i = 2 + 2 = 4`. One more operator frame, one more level of nesting.\n\nAt index 4 sits `'f'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 2: "visited", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=2", state: "active" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "'|'" },
                { name: "i", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "expression[4] = f is not ) → recurse",
          body:
            "Again the current character is not `')'`, so the loop recurses - now three calls deep, all reading index 4.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=4", state: "active" },
                { name: "parse_bool", args: "i=2", state: "waiting" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "expression[4]", value: "'f'" },
                { name: "== ')'", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Literal f → 'f' == 't' is False",
          body:
            "The innermost call reads `'f'`. It is a literal, so the base case computes `'f' == 't'` → `False` and returns `(False, 5)`.\n\nThis is the first real value in the whole evaluation.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=4", state: "returning" },
                { name: "parse_bool", args: "i=2", state: "waiting" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "literal value",
              left: "'f'",
              op: "==",
              right: "'t'",
              result: "False",
            },
            { kind: "vars", items: [{ name: "return", value: "(False, 5)", state: "found" }] },
          ],
        },
        {
          title: "Back in |: append False, hit )",
          body:
            "The `|` frame receives `(False, 5)` and appends `False` to its `values`. Then `expression[5] = ')'` ends the while loop, and `i` moves to 6.\n\nOne operand was collected: `[False]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=2", state: "active" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "values of the | call",
              items: [{ value: "False", state: "found" }],
              topLabel: "last",
            },
          ],
        },
        {
          title: "any([False]) = False → return",
          body:
            "The frame combines its operands. `any([False])` asks “is at least one True?” - no - so the result is `False`. `parse_bool` returns `(False, 6)`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "combine with |",
              left: "any",
              op: "of",
              right: "[False]",
              result: "False",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse_bool", args: "i=2", state: "returning" },
                { name: "parse_bool", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in &: append False, hit )",
          body:
            "The outer `&` frame gets `False`, appends it, and continues at `i = 6`. That is `')'`, so its loop ends and `i` becomes 7.\n\nIts operand list is also `[False]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 6: "visited" },
              caption: "i = 7 - past the end",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse_bool", args: "i=0", state: "active" }],
            },
            {
              kind: "stack",
              label: "values of the & call",
              items: [{ value: "False", state: "found" }],
              topLabel: "last",
            },
          ],
        },
        {
          title: "all([False]) = False → answer",
          body:
            "`all([False])` asks “are all operands True?” - one is False - so the answer is `False`.\n\nEvery character was visited once: O(n) time, O(n) call-stack space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "combine with &",
              left: "all",
              op: "of",
              right: "[False]",
              result: "False",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse_bool", args: "i=0", state: "done" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: '&(|(f)) evaluated bottom-up',
            },
          ],
        },
      ],
    },
    {
      id: "stack-evaluate",
      name: "Stack of pending operators",
      tagline: "One pass, one stack: push operators and values, evaluate whenever a ) closes a group.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in expression:",
        "    if ch is 't' or 'f': push its boolean value",
        "    elif ch is '&', '|' or '!': push the operator",
        "    elif ch == ')':",
        "        pop operands until an operator is on top",
        "        op = pop the operator",
        "        push op applied to the operands    # & = all, | = any, ! = not",
        "return stack[-1]        # '(' and ',' are ignored",
      ],
      code: `def parse_bool(expression):
    stack = []
    values = {'t': True, 'f': False}
    for ch in expression:
        if ch in values:
            stack.append(values[ch])
        elif ch in '&|!':
            stack.append(ch)
        elif ch == ')':
            items = []
            while isinstance(stack[-1], bool):
                items.append(stack.pop())
            op = stack.pop()
            if op == '&':
                stack.append(all(items))
            elif op == '|':
                stack.append(any(items))
            else:
                stack.append(not items[0])
    return stack[-1]`,
      steps: [
        {
          title: "One stack for operators and values",
          body:
            "Sweep left to right and keep everything on a single stack. `t`/`f` become booleans, `&|!` are pushed as operators, and a `)` means “evaluate what is above the nearest operator”.\n\n`(` and `,` are pure syntax - they are ignored.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "t", value: "True" },
                { key: "f", value: "False" },
              ],
            },
          ],
        },
        {
          title: "& → push the operator",
          body:
            "`'&'` matches the operator branch, so it is pushed. The stack now holds one pending AND.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Skip ( and push |",
          body:
            "`'('` matches no branch - nothing happens. Then `'|'` is pushed on top.\n\nOrder matters: the newest operator sits on top, so it is the first one evaluated - exactly like the innermost parentheses.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 1: "muted", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&" }, { value: "|", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "f → push False",
          body:
            "Another `(` is skipped, then `'f'` is looked up in `values` and `False` is pushed.\n\nFrom now on the stack mixes operator strings and booleans - which is exactly what the `)` handling expects.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 3: "muted", 4: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&" }, { value: "|" }, { value: "False", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "t", value: "True" },
                { key: "f", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: ") → pop operands until an operator",
          body:
            "The top is `False`, a boolean, so it is popped into `items`. The next item is `'|'` - an operator - so the while loop stops.\n\nCollected: `items = [False]`, and `'|'` is the operator to apply.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&" }, { value: "|", state: "active" }, { value: "False", state: "compare" }],
              topLabel: "pop until an operator",
            },
            {
              kind: "vars",
              items: [
                { name: "items", value: "[False]" },
                { name: "op", value: "'|'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "any([False]) = False → push",
          body:
            "`|` means OR: `any([False])` is `False`. Push it back - the whole `|` group is replaced by its value.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "apply |",
              left: "any",
              op: "of",
              right: "[False]",
              result: "False",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&" }, { value: "False", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: ") → pop again, op = &",
          body:
            "The second `)` repeats the ritual: `False` is popped into `items`, then `'&'` is popped as the operator. Nothing is left below it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "&", state: "active" }, { value: "False", state: "compare" }],
              topLabel: "pop until an operator",
            },
            {
              kind: "vars",
              items: [
                { name: "items", value: "[False]" },
                { name: "op", value: "'&'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "all([False]) = False → push",
          body: "`&` means AND: `all([False])` is `False`. Push it - now the stack holds a single value.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "apply &",
              left: "all",
              op: "of",
              right: "[False]",
              result: "False",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "False", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return stack[-1] = False",
          body:
            "The loop ends and the only item left is the value of the whole expression: `False`.\n\nEvery character is pushed and popped at most once - O(n) time, O(n) space, and no recursion.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: expression,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "stack",
              label: "stack (final)",
              items: [{ value: "False", state: "found" }],
              topLabel: "top",
            },
            { kind: "answer", label: "return", value: "false", sub: "the stack collapsed to one value" },
          ],
        },
      ],
    },
  ],
};
