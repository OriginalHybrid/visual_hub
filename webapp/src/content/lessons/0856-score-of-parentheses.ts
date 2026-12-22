import type { Lesson } from "../../lib/types";

const s856 = ["(", "(", ")", "(", "(", ")", ")", ")"];
const inner856 = ["(", ")", "(", "(", ")", ")"];
const atom856 = ["(", ")"];

export const scoreOfParentheses: Lesson = {
  question: 856,
  statement:
    "Given a balanced parentheses string `s`, compute its score: `()` is worth 1, concatenation adds the parts (`AB` = score(A) + score(B)), and a wrapped part doubles (`(A)` = 2 × score(A)).",
  example: {
    input: 's = "(()(()))"',
    output: "6",
    explanation:
      'The outer pair wraps "()(())" = 1 + 2, so its score is 2 × 3 = 6. For comparison, "()()" scores 1 + 1 = 2 and "(())" scores 2.',
  },
  tags: ["String", "Stack", "Recursion"],
  approaches: [
    {
      id: "recursive-parse",
      name: "Recursive parse",
      tagline: "The definition is already recursive - score one balanced block at a time and call yourself for the inside.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "total, i = 0, 0",
        "while i < len(s):          # one balanced block per iteration",
        "    j = partner of s[i]    # the matching ')'",
        "    inner = s[i+1 : j]",
        "    if inner is empty: total += 1",
        "    else: total += 2 * score(inner)",
        "    i = j + 1",
        "return total",
      ],
      code: `def score(s):
    total, i = 0, 0
    while i < len(s):
        j, depth = i, 0
        while True:                 # find the partner of the '(' at i
            depth += 1 if s[j] == '(' else -1
            if depth == 0:
                break
            j += 1
        inner = s[i + 1:j]
        total += 2 * score(inner) if inner else 1
        i = j + 1
    return total`,
      steps: [
        {
          title: "The definition is recursive",
          body:
            "`()` scores 1, `(A)` scores 2 × score(A) and `AB` scores score(A) + score(B). That definition is already an algorithm: a function that scores one balanced block at a time and calls itself for the inside.\n\nStart with the whole string: one call is running, `total = 0` and `i = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: '"(()(()))"', state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Match the first pair",
          body:
            "Walk from `i = 0` with a depth counter: `(` adds 1, `)` subtracts 1. The counter first returns to 0 at index 7, so index 7 is the partner of index 0.\n\nThe arc marks the pair - everything strictly between them is `inner`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 7, label: "matching pair", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: '"(()(()))"', state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "7" },
                { name: "depth", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'inner = "()(())" → recurse',
          body:
            '`inner = s[1:7] = "()(())"` is not empty, so this block is worth `2 × score(inner)`. To get that number the current call has to pause and `score("()(())")` starts on the slice.\n\nThe outer call waits with its `2 ×` pending.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "muted", 7: "muted" },
              window: { from: 1, to: 6 },
              caption: "inner = s[1:7]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()(())"', state: "active" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "inner", value: '"()(())"', state: "active" }] },
          ],
        },
        {
          title: 'Inside: "()" is an atom',
          body:
            'In the new call `s = "()(())"`. The first block starts at 0 and its partner is 1, so `inner = ""` - empty. The rule says an empty inside is worth 1: `total += 1`.\n\nA pair with nothing inside is the base case.',
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s in this call",
              chars: true,
              values: inner856,
              states: { 0: "active", 1: "found" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "()", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()(())"', state: "active" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "inner", value: '""' },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Next block "(())" → recurse',
          body:
            '`i` moves to 2. Its partner is 5, and `inner = s[3:5] = "()"` - not empty again, so we recurse once more. The stack is now three calls deep.\n\nNotice the window: each call only looks at its own slice.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s in this call",
              chars: true,
              values: inner856,
              states: { 0: "visited", 1: "visited", 2: "active", 5: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 5, label: "matching pair", tone: "amber" }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()"', state: "active" },
                { name: "score", args: '"()(())"', state: "waiting" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "inner", value: '"()"' },
                { name: "total so far", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Innermost "()" → returns 1',
          body:
            'The smallest call sees `s = "()"`: partner 1, `inner = ""`, so it adds 1 to its total and returns 1.\n\nThat 1 travels back to the `(())` block as the value of `score(inner)`.',
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s in this call",
              chars: true,
              values: atom856,
              states: { 0: "active", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()"', state: "returning" },
                { name: "score", args: '"()(())"', state: "waiting" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "inner", value: '""' },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Back in "(())": double it',
          body:
            "Now the pending `2 × score(inner)` is evaluated: `2 × 1 = 2`.\n\nSo the block `(())` is worth 2 - one level of nesting doubles the atom inside.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s in this call",
              chars: true,
              values: inner856,
              states: { 3: "found", 4: "found" },
              window: { from: 2, to: 5 },
              connectors: [{ from: 2, to: 5, label: "(())", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()(())"', state: "active" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            { kind: "calc", label: "the (()) block", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: 'total for "()(())" is 3',
          body:
            "The two blocks of this call contributed 1 and 2, so `total = 1 + 2 = 3`, and the call returns 3 to its parent.\n\nOne frame pops; the outer call is running again.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: '"()(())"', state: "returning" },
                { name: "score", args: '"(()(()))"', state: "waiting" },
              ],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "returns", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Outer block: 2 × 3",
          body:
            "The outer call was waiting with `2 ×` pending. Now it has the inner score: `2 × 3 = 6`.\n\nThe whole string is one wrapped block, so this is the final score.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              window: { from: 1, to: 6 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: '"(()(()))"', state: "active" }],
            },
            { kind: "calc", label: "the outer block", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "All calls are done and the outermost `total` is 6. The same function answers `()()` with 1 + 1 = 2 and `(())` with 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: '"(()(()))"', state: "done" }],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "stack-of-scores",
      name: "Stack of scores",
      tagline: "One frame per open pair. A closing pair becomes max(1, 2 × top) and is folded into its parent frame.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = [0]",
        "for c in s:",
        "    if c == '(':",
        "        stack.push(0)",
        "    else:",
        "        last = stack.pop()",
        "        stack[-1] += max(1, 2 * last)",
        "return stack[0]",
      ],
      code: `def score(s):
    stack = [0]
    for c in s:
        if c == '(':
            stack.append(0)
        else:
            last = stack.pop()
            stack[-1] += max(1, 2 * last)
    return stack[0]`,
      steps: [
        {
          title: "A frame for every open pair",
          body:
            "Walk the string once and keep a stack of scores. Each `(` pushes a fresh frame holding 0 - the score of the pair we just entered.\n\nA `)` pops that frame and folds it into the frame below, so when the string ends the bottom frame holds the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
            },
            { kind: "stack", label: "stack", items: [{ value: "0" }], topLabel: "whole string" },
          ],
        },
        {
          title: "i = 0: '(' pushes a frame",
          body: "An open pair starts a new score slot: push 0. The bottom frame still represents the whole string.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "0" }, { value: "0", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1: '(' pushes again",
          body: "Another open pair, another frame: the stack is now three slots deep. Nothing has been scored yet - every frame is still 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "0" }, { value: "0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 2: ')' → max(1, 2×0) = 1",
          body:
            "Pop the top frame: it holds 0, meaning the pair `()` was empty. An empty pair is worth 1, so the parent receives `max(1, 2 × 0) = 1`.\n\nStack from bottom: 0 (whole string), 1 (the pair just closed).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "calc", label: "pair score", left: "2", op: "×", right: "0", result: "0", verdictText: "max(1, 0) = 1" },
            { kind: "stack", label: "stack", items: [{ value: "0" }, { value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 3: '(' pushes",
          body: "After the atom was folded in, the next character opens a new pair: push 0 on top of the 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "0" }, { value: "1" }, { value: "0", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 4: '(' pushes",
          body: "One more open pair - the stack is four deep: 0, 1, 0, 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "1" }, { value: "0" }, { value: "0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 5: ')' → max(1, 2×0) = 1",
          body:
            "Pop the 0 on top. Its parent is also 0, so the parent becomes `0 + max(1, 2 × 0) = 1`.\n\nTwo sibling atoms now sit at the same level: the stack is 0, 1, 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            { kind: "calc", label: "pair score", left: "2", op: "×", right: "0", result: "0", verdictText: "max(1, 0) = 1 → parent 0 + 1" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "1" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 6: ')' → 2×1 = 2, parent 1 + 2",
          body:
            "The popped frame holds 1 - it wrapped a non-empty block, so the pair is worth `2 × 1 = 2`. Its parent holds 1 as well, giving `1 + 2 = 3`.\n\nThis is where nesting doubles: one level turns 1 into 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "c", index: 6 }],
            },
            { kind: "calc", label: "pair score", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", label: "parent", left: "1", op: "+", right: "2", result: "3" },
            { kind: "stack", label: "stack", items: [{ value: "0" }, { value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 7: ')' → 2×3 = 6",
          body:
            "The last close pops 3 and doubles it: `2 × 3 = 6`. The bottom frame receives it: `0 + 6 = 6`.\n\nEvery character did O(1) stack work - this is O(n).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "c", index: 7 }],
            },
            { kind: "calc", label: "pair score", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "parent", left: "0", op: "+", right: "6", result: "6" },
            { kind: "stack", label: "stack", items: [{ value: "6", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Return stack[0] = 6",
          body: "Only the base frame remains and it holds 6. Total work: n pushes and n pops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "6", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "depth-counting",
      name: "Depth counting",
      tagline: "An atom at depth d is worth 2^d - so track only the depth, not the scores.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, depth = 0, 0",
        "for i, c in enumerate(s):",
        "    if c == '(':",
        "        depth += 1",
        "    else:",
        "        depth -= 1",
        "        if s[i-1] == '(':      # this ')' closes an atom",
        "            result += 2 ** depth",
        "return result",
      ],
      code: `def score(s):
    result, depth = 0, 0
    for i, c in enumerate(s):
        if c == '(':
            depth += 1
        else:
            depth -= 1
            if s[i - 1] == '(':
                result += 2 ** depth
    return result`,
      steps: [
        {
          title: "Every atom is worth 2^depth",
          body:
            "Expand the rules: a pair that contains nothing - an atom `()` - contributes `2^depth`, where depth is how many pairs enclose it. Wrapping doubles, which is exactly one more power of two; concatenation just adds.\n\nSo we never need the stack of scores - only the current depth. `(` raises it, `)` lowers it, and right after a `)` we check whether the previous char was `(`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: s856, states: { 0: "muted" } },
            { kind: "stack", label: "open pairs (depth)", items: [], topLabel: "depth 0" },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, 1: two opens → depth 2",
          body:
            "Each `(` opens a pair: depth goes 0 → 1 → 2. The stack of open parentheses grows by two - depth is just its height.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "open pairs (depth)", items: [{ value: "(" }, { value: "(", state: "active" }], topLabel: "depth 2" },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: ')' → depth 2 − 1 = 1",
          body:
            "A close pops one pair: `depth = 2 - 1 = 1`.\n\nNow look at the previous character, `s[1] = '('`: this `)` closes an atom, so the next step must add `2^depth`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "atom", tone: "mint" }],
            },
            { kind: "calc", label: "depth", left: "2", op: "−", right: "1", result: "1" },
            { kind: "stack", label: "open pairs (depth)", items: [{ value: "(" }], topLabel: "depth 1" },
          ],
        },
        {
          title: "Atom at depth 1 → +2^1 = 2",
          body:
            "The atom sits inside one pair, so it is worth `2^1 = 2`. Add it: `result = 0 + 2 = 2`.\n\nIf this pair had contained something, the previous char would be `)` and nothing would be added - the inside was already counted at a deeper level.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "atom value", left: "2", op: "^", right: "1", result: "2" },
            { kind: "calc", label: "result", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 3, 4: two opens → depth 3",
          body:
            "After the atom, depth is 1. Two more opens bring it to 3: we are now three pairs deep, and the stack holds three `(`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "open pairs (depth)",
              items: [{ value: "(" }, { value: "(" }, { value: "(", state: "active" }],
              topLabel: "depth 3",
            },
            { kind: "vars", items: [{ name: "depth", value: "3", state: "active" }, { name: "result", value: "2" }] },
          ],
        },
        {
          title: "i = 5: ')' → depth 3 − 1 = 2",
          body:
            "Pop one pair: `depth = 3 - 1 = 2`. The previous char `s[4] = '('`, so this `)` closes another atom - it will add `2^2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 4, to: 5, label: "atom", tone: "mint" }],
            },
            { kind: "calc", label: "depth", left: "3", op: "−", right: "1", result: "2" },
            { kind: "stack", label: "open pairs (depth)", items: [{ value: "(" }, { value: "(" }], topLabel: "depth 2" },
          ],
        },
        {
          title: "Atom at depth 2 → +2^2 = 4",
          body:
            "Two levels of nesting make the atom worth `2^2 = 4`. Add it: `result = 2 + 4 = 6`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "atom value", left: "2", op: "^", right: "2", result: "4" },
            { kind: "calc", label: "result", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "result", value: "6", state: "found" }] },
          ],
        },
        {
          title: "i = 6: ')' → depth 1, no add",
          body:
            "`depth = 2 - 1 = 1`. The previous char is `s[5] = ')'`, not `'('` - this close ends a wrapped block whose score was already added by the atoms inside.\n\nSo only the depth changes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "depth", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "s[i-1]", value: "')' → skip", state: "muted" }, { name: "result", value: "6" }] },
          ],
        },
        {
          title: "i = 7: ')' → depth 0, no add",
          body:
            "The final close: `depth = 1 - 1 = 0`, previous char `)` again, so nothing is added. The whole string has been consumed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: s856,
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", label: "depth", left: "1", op: "−", right: "1", result: "0" },
            { kind: "stack", label: "open pairs (depth)", items: [], topLabel: "depth 0" },
          ],
        },
        {
          title: "Return result = 6",
          body:
            "No stack of scores, no slicing: one pass with two integers. `()()` would add 2^0 + 2^0 = 2 and `(())` would add 2^1 = 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: s856, states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
