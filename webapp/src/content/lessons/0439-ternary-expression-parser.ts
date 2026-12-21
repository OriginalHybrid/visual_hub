import type { Lesson } from "../../lib/types";

export const ternaryExpressionParser: Lesson = {
  question: 439,
  statement:
    "Given a string `expression` built from single-digit numbers, `T`, `F`, `?` and `:`, evaluate the ternary expression it encodes and return the result as a string. The expression is always valid, and ternaries nest right-associatively: `a?b:c?d:e` means `a ? b : (c ? d : e)`.",
  example: {
    input: 'expression = "T?2:3"',
    output: '"2"',
    explanation:
      'The condition is T, so the true branch "2" wins. A nested one: "F?1:T?4:5" resolves T?4:5 = 4 first, then F?1:4 = 4.',
  },
  tags: ["String", "Stack", "Recursion"],
  approaches: [
    {
      id: "split-last-question",
      name: "Split on the last ?",
      tagline: "The rightmost ? is the innermost condition - cut its branches out and recurse on the winner.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "if '?' not in expr: return expr",
        "q = rightmost '?'",
        "cond = expr[q - 1]",
        "depth = 0",
        "for i in q+1 .. len(expr)-1:",
        "    if expr[i] == '?': depth += 1",
        "    elif expr[i] == ':':",
        "        if depth == 0: colon = i; break",
        "        depth -= 1",
        "if cond == 'T': return solve(expr[q+1:colon])",
        "return solve(expr[colon+1:])",
      ],
      code: `def parse_ternary(expression):
    if '?' not in expression:
        return expression
    q = expression.rfind('?')
    cond = expression[q - 1]
    depth = 0
    for i in range(q + 1, len(expression)):
        if expression[i] == '?':
            depth += 1
        elif expression[i] == ':':
            if depth == 0:
                colon = i
                break
            depth -= 1
    if cond == 'T':
        return parse_ternary(expression[q + 1:colon])
    return parse_ternary(expression[colon + 1:])`,
      steps: [
        {
          title: "A ternary is a tiny tree",
          body:
            "Every ternary is `cond ? first : second`. Nested ternaries group to the right: `F?1:T?4:5` is `F ? 1 : (T ? 4 : 5)`.\n\nBecause of that, the **rightmost** `?` is always the innermost condition - resolve it and the expression gets one level shorter.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 5: "active" },
              connectors: [{ from: 5, to: 7, label: "innermost", tone: "amber" }],
              caption: "the last ? only owns '4 : 5'",
            },
          ],
        },
        {
          title: "Base case: no ? left",
          body:
            "The first check is the easiest case: if the string has no `?`, it is a plain value and is returned unchanged.\n\n`T?2:3` does contain a `?`, so we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["T", "?", "2", ":", "3"],
              caption: "does it contain a ? → yes",
            },
            { kind: "vars", items: [{ name: "expression", value: "T?2:3" }] },
          ],
        },
        {
          title: "q = rightmost ? = 1",
          body:
            "`rfind` searches from the right, so it lands on index 1. Everything after `q` belongs to this ternary's own branches - no nested `?` survives it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["T", "?", "2", ":", "3"],
              states: { 1: "compare" },
              pointers: [{ name: "q", index: 1 }],
            },
          ],
        },
        {
          title: "cond = expression[0] = T",
          body:
            "The condition is the single character just before the `?`: `expression[q - 1] = expression[0] = 'T'`.\n\nThat one character decides which of the two branches will survive.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["T", "?", "2", ":", "3"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "cond", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cond", value: "T" }] },
          ],
        },
        {
          title: "Walk right to the matching :",
          body:
            "Scan from `q + 1` with `depth = 0`: a nested `?` would add 1 and its `:` would remove 1 again.\n\nAt `i = 2` the character `'2'` is ignored. At `i = 3`, `':'` arrives while `depth == 0` - it is the matching colon, so `colon = 3` and the scan stops.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["T", "?", "2", ":", "3"],
              states: { 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 1, to: 3, label: "matches", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "colon", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cond is T → take [2:3]",
          body:
            "The condition chooses the slice: `expression[q + 1:colon] = expression[2:3] = '2'` for `T`, or `expression[colon + 1:] = '3'` for `F`.\n\n`cond` is `'T'`, so the false branch is discarded and we recurse on `'2'`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["T", "?", "2", ":", "3"],
              states: { 0: "found", 2: "found", 3: "out", 4: "out" },
              window: { from: 2, to: 2 },
              pointers: [{ name: "branch", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "branch", value: "'2'" }] },
          ],
        },
        {
          title: "'2' has no ? → return '2'",
          body:
            "The recursive call receives `'2'`: the base case fires immediately and returns `'2'`. The whole expression evaluates to `'2'`.\n\nEach level scans and copies O(n) characters and nesting can be n deep - that is the O(n²) worst case.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "recursive call", chars: true, values: ["2"], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "T?2:3" },
          ],
        },
      ],
    },
    {
      id: "left-to-right",
      name: "Left-to-right descent",
      tagline: "Read a condition, peek at the next character, and recurse only where the grammar says so.",
      time: "O(n)",
      space: "O(n) recursion depth",
      pseudocode: [
        "i = 0",
        "def parse():",
        "    cond = expr[i]; i += 1",
        "    if i < len(expr) and expr[i] == '?':",
        "        i += 1                  # skip '?'",
        "        first = parse()",
        "        i += 1                  # skip ':'",
        "        second = parse()",
        "        return first if cond == 'T' else second",
        "    return cond                 # plain value",
        "return parse()",
      ],
      code: `def parse_ternary(expression):
    i = 0
    def parse():
        nonlocal i
        cond = expression[i]
        i += 1
        if i < len(expression) and expression[i] == '?':
            i += 1
            first = parse()
            i += 1                  # skip ':'
            second = parse()
            return first if cond == 'T' else second
        return cond
    return parse()`,
      steps: [
        {
          title: "One cursor, no slicing",
          body:
            "The grammar is recursive: `expr := value ('?' expr ':' expr)?`. `parse()` reads one condition, peeks at the next character, and only then decides whether to parse branches.\n\nA single cursor `i` moves left to right - no substrings are ever copied.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "cond = F · i moves to 1",
          body:
            "The call reads `expression[0] = 'F'` and advances the cursor. The condition is only stored - nothing is decided yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "F" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "expression[1] is ? → skip it",
          body:
            "Peek at the cursor: `'?'` means this condition owns two branches. Consume it (`i = 2`) and recurse for the true branch first.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "F" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "first = parse() on '1'",
          body:
            "The true branch starts at index 2 and the recursive call reads it with the same cursor. The outer call pauses until it returns - ordinary call-stack recursion, just without building new strings.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "i = 2 · true branch", state: "active" },
                { name: "parse()", args: "cond = F · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inner call: '1' is a leaf",
          body:
            "Inside the second call `cond = '1'` and `i` becomes 3. `expression[3] = ':'` is not `'?'`, so the `if` is skipped and `return cond` hands `'1'` back to the outer call.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 2: "found", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "returns '1'", state: "returning" },
                { name: "parse()", args: "first = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip : · parse the false branch",
          body:
            "`i += 1` steps over the colon to index 4, then `second = parse()` starts on `T`. The third call reads it, sees `'?'` at index 5, and recurses once more - the nesting is handled by the same three lines.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "i = 4 · false branch", state: "active" },
                { name: "parse()", args: "cond = F · first = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "T?4:5 resolves to 4",
          body:
            "Inside `T?4:5`: `first = parse()` returns `'4'`, the cursor skips `':'`, `second = parse()` returns `'5'`. Since `cond == 'T'`, the call returns `first = 4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 4: "active", 5: "visited", 6: "found", 7: "visited", 8: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "T" },
                { name: "first", value: "4" },
                { name: "second", value: "5" },
                { name: "returns", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "F picks second → 4",
          body:
            "Back in the outer call `second = 4` (the value the nested ternary produced) and `first = 1`. With `cond = 'F'` the result is `second = 4`.\n\nEvery character is read once: O(n) time, with O(n) recursion depth in the worst case.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 0: "active", 2: "muted", 4: "visited", 6: "found", 8: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "F" },
                { name: "first", value: "1" },
                { name: "second", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "F?1:T?4:5" },
          ],
        },
      ],
    },
    {
      id: "right-to-left-stack",
      name: "Right-to-left stack",
      tagline: "Scan backwards and reduce every cond ? first : second the moment both branches sit on the stack.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for c in reversed(expr):",
        "    if stack and stack[-1] == '?':",
        "        pop()                   # '?'",
        "        first = pop()           # true branch",
        "        pop()                   # ':'",
        "        second = pop()          # false branch",
        "        push first if c == 'T' else second",
        "    else:",
        "        push c",
        "return stack[-1]",
      ],
      code: `def parse_ternary(expression):
    stack = []
    for c in reversed(expression):
        if stack and stack[-1] == '?':
            stack.pop()                  # '?'
            first = stack.pop()          # true branch
            stack.pop()                  # ':'
            second = stack.pop()         # false branch
            stack.append(first if c == 'T' else second)
        else:
            stack.append(c)
    return stack[-1]`,
      steps: [
        {
          title: "Read the expression backwards",
          body:
            "In `cond ? first : second` the pieces on the right are met first when scanning backwards: `second`, then `:`, then `first`, then `?`, and only then `cond`.\n\nSo when a condition character arrives, both of its branches are already on the stack - reduce immediately and push the winner.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              pointers: [{ name: "c", index: 8 }],
              caption: "scan ← from the last character",
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Push 5, :, 4",
          body:
            "For each character we look at the **top of the stack**: is it `?`? Not yet - so `5`, `:`, `4` are pushed in turn.\n\nThe stack from bottom to top is `5 : 4` - the pieces of a ternary still waiting for its condition.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 8: "visited", 7: "visited", 6: "visited" },
              pointers: [{ name: "c", index: 6 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: ":" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Push the ?",
          body:
            "`c = '?'`: the top is `4`, not `?`, so it is pushed too. Stack: `5 : 4 ?`.\n\nNow the next character is the condition that owns these pieces.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 8: "visited", 7: "visited", 6: "visited", 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: ":" }, { value: "4" }, { value: "?", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = T · top is ? → pop",
          body:
            "The top is `?`, so the current character must be a condition. Pop `?`, pop `first = 4`, pop `:`, pop `second = 5`.\n\nOrder matters: right after `?` comes the true branch; below the `:` sits the false branch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 4: "active", 5: "visited", 6: "compare", 8: "compare" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack before the pops",
              items: [
                { value: "5", state: "muted" },
                { value: ":", state: "muted" },
                { value: "4", state: "compare" },
                { value: "?", state: "out" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "T" },
                { name: "first", value: "4" },
                { name: "second", value: "5" },
              ],
            },
          ],
        },
        {
          title: "T picks first → push 4",
          body:
            "`c == 'T'`, so the value of `T ? 4 : 5` is the true branch, `4`. Push it - the nested ternary has collapsed to one value.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "pushed", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Push :, 1, ?",
          body:
            "Continue left over `:`, `1`, `?` - each is pushed because the top is never `?` when it arrives. Stack: `4 : 1 ?`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: {
                0: "muted",
                1: "active",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
              },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: ":" }, { value: "1" }, { value: "?", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = F · pop the parts",
          body:
            "Same trigger: the top is `?` and `c = 'F'`. Pop `?`, `first = 1`, `:`, `second = 4`.\n\nThis is `F ? 1 : 4`, where the false branch is the `4` produced by the nested ternary.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["F", "?", "1", ":", "T", "?", "4", ":", "5"],
              states: { 0: "active", 1: "visited", 2: "compare", 3: "visited", 4: "visited" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack before the pops",
              items: [
                { value: "4", state: "muted" },
                { value: ":", state: "muted" },
                { value: "1", state: "compare" },
                { value: "?", state: "out" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "cond", value: "F" },
                { name: "first", value: "1" },
                { name: "second", value: "4" },
              ],
            },
          ],
        },
        {
          title: "F picks second → push 4",
          body: "`c == 'F'`, so the false branch wins: push `second = 4`. The stack holds a single value again.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "pushed", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return the last value",
          body:
            "The scan is over, so `stack[-1]` is the fully evaluated expression: `4`.\n\nOne pass - O(n) time - and the stack holds at most O(n) characters. The same walk on `T?2:3` leaves `[2]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "F?1:T?4:5 · O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
