import type { Lesson } from "../../lib/types";

export const validateStackSequences: Lesson = {
  question: 946,
  statement:
    "Given two integer arrays `pushed` and `popped`, each containing distinct values, return `true` if `popped` could be the result of a sequence of push and pop operations on an initially empty stack that pushes the values of `pushed` in order - and `false` otherwise.",
  example: {
    input: "pushed = [1,2,3,4,5], popped = [4,5,3,2,1]",
    output: "true",
    explanation: "push 1, 2, 3, 4 → pop 4 → push 5 → pop 5, 3, 2, 1.",
  },
  tags: ["Array", "Stack", "Simulation"],
  approaches: [
    {
      id: "backtracking",
      name: "Try every push/pop order",
      tagline: "Search both choices at every moment: push the next value, or pop when the top matches.",
      time: "O(4ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "def can(i, j, stack):",
        "    if j == len(popped):",
        "        return True",
        "    if stack and stack[-1] == popped[j]:",
        "        if can(i, j+1, stack[:-1]): return True",
        "    if i < len(pushed):",
        "        if can(i+1, j, stack + [pushed[i]]): return True",
        "    return False",
        "return can(0, 0, [])",
      ],
      code: `def validate_stack_sequences(pushed, popped):
    def can(i, j, stack):
        if j == len(popped):
            return True
        if stack and stack[-1] == popped[j]:
            if can(i, j + 1, stack[:-1]):
                return True
        if i < len(pushed):
            if can(i + 1, j, stack + [pushed[i]]):
                return True
        return False
    return can(0, 0, [])`,
      steps: [
        {
          title: "Every state has two choices",
          body:
            "The literal reading of the problem is a search: at any moment you may **push** the next value of `pushed`, or **pop** the top - and a pop is legal only when that top equals the next value `popped[j]` expects.\n\n`can(i, j, stack)` tries both choices: `i` is the next pushed index, `j` the next popped index. If either branch succeeds, the call returns True.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can", args: "i=0, j=0, stack=[]", state: "active" }],
            },
          ],
        },
        {
          title: "Empty stack → pop branch closed",
          body:
            "Before choosing, compute whether a pop is even possible: is there a top, and does it equal `popped[0] = 4`? With an empty stack there is no top, so the comparison cannot succeed and only the push branch remains.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "stack top", value: "none" },
                { name: "popped[j]", value: "4" },
                { name: "pop possible?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push 1",
          body:
            "Take the push branch: append `pushed[0] = 1` and recurse with `i = 1`. One frame deeper, the same two questions will be asked again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can", args: "i=1, j=0, stack=[1]", state: "active" },
                { name: "can", args: "i=0, j=0, stack=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Push 2, 3, 4 - top 4 matches",
          body:
            "The pop check keeps failing on the growing stack: top 1 ≠ 4, top 2 ≠ 4, top 3 ≠ 4 - each failure pushes the next value. After pushing 4 the comparison finally succeeds: `4 == 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1" },
                { value: "2" },
                { value: "3" },
                { value: "4", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "pop is allowed",
            },
          ],
        },
        {
          title: "Pop 4 → j becomes 1",
          body:
            "A successful comparison is the signal to take the pop branch: remove 4 and move on to `popped[1] = 5`.\n\nIf the deeper search eventually failed, this frame would resume and try the push branch instead - that is the backtracking.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "call", value: "can(i=4, j=1)" },
                { name: "j", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Top 3 vs target 5",
          body:
            "The pop check runs again on the new state: `stack[-1] = 3` against `popped[1] = 5`. They differ, so no pop is possible.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "3",
              op: "==",
              right: "5",
              result: "False",
            },
          ],
        },
        {
          title: "Push 5",
          body:
            "So push the last value, `pushed[4] = 5`. `i` becomes 5 and the next comparison will be `5 == 5`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1" },
                { value: "2" },
                { value: "3" },
                { value: "5", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "pop 5 next",
            },
          ],
        },
        {
          title: "Pop 5, then 3, 2, 1",
          body:
            "5 matches: pop it and move to `j = 2`. The deeper call immediately compares the new top 3 with `popped[2] = 3` - match - pops, and the same happens for 2 and 1. Every match spawns the next call, and the stack empties.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "5", state: "found" },
                { name: "len(popped)", value: "5" },
              ],
            },
          ],
        },
        {
          title: "j == len(popped) → True",
          body:
            "With `j = 5` every expected value was popped in order, so the base case returns True and the whole recursion unwinds with True. The sequence found was: push 1-4, pop 4, push 5, pop 5, 3, 2, 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "a valid push/pop sequence exists",
            },
          ],
        },
      ],
    },
    {
      id: "greedy-simulation",
      name: "Greedy stack simulation",
      tagline: "Push every value, and pop while the top is exactly what popped expects next.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "j = 0",
        "for v in pushed:",
        "    stack.append(v)",
        "    while stack and j < len(popped) and stack[-1] == popped[j]:",
        "        stack.pop()",
        "        j += 1",
        "return j == len(popped)",
      ],
      code: `def validate_stack_sequences(pushed, popped):
    stack = []
    j = 0
    for v in pushed:
        stack.append(v)
        while stack and j < len(popped) and stack[-1] == popped[j]:
            stack.pop()
            j += 1
    return j == len(popped)`,
      steps: [
        {
          title: "One stack, one target index",
          body:
            "`popped` can only be produced in order, so keep `j` = the next value that must come out. The stack top is the only value that can be popped, so the whole question at every moment is: does `stack[-1]` equal `popped[j]`?\n\nStart empty with `j = 0` - the first value that must appear is 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "pushed", values: [1, 2, 3, 4, 5] },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Push 1 - compare 1 with 4",
          body:
            "The loop takes `pushed[0] = 1` and pushes it. The while condition then compares the top with the expected value: `1 == 4` is false, so nothing pops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "1",
              op: "==",
              right: "4",
              result: "False",
            },
          ],
        },
        {
          title: "Push 2 and 3 - still no match",
          body:
            "Same story twice more: push 2 → `2 == 4` false; push 3 → `3 == 4` false. The stack keeps growing bottom-to-top: [1, 2, 3].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "3",
              op: "==",
              right: "4",
              result: "False",
            },
          ],
        },
        {
          title: "Push 4 - now 4 == 4",
          body:
            "Push `4`: the top finally equals `popped[0] = 4`. The comparison is true, so the while body runs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1" },
                { value: "2" },
                { value: "3" },
                { value: "4", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "pop 4",
            },
          ],
        },
        {
          title: "Pop 4 → j = 1",
          body:
            "`stack.pop()` removes 4 and `j += 1` makes 5 the next expected value. The while re-checks at once: the new top is 3, and `3 == 5` is false, so the popping stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1", state: "new" },
                { name: "stack[-1]", value: "3" },
                { name: "popped[j]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Push 5 - then 5 == 5",
          body:
            "Next iteration: push `pushed[4] = 5`. The top 3 never matched 5, so nothing popped before this push - now the comparison is `5 == 5`, true.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1" },
                { value: "2" },
                { value: "3" },
                { value: "5", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "stack[-1] == popped[j]",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "pop 5",
            },
          ],
        },
        {
          title: "Pop 5, 3, 2, 1 → j = 5",
          body:
            "Pop 5, `j = 2`. The while checks again: top 3 == `popped[2] = 3` → pop, `j = 3`; top 2 == 2 → pop; top 1 == 1 → pop. One loop, four pops - the stack is empty.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "vars", items: [{ name: "j", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return j == len(popped)",
          body:
            "The loop is over. `j == 5` and `len(popped) == 5`, so the expression is True.\n\nFor `popped = [4,3,5,1,2]` the same simulation would end with stack [1, 2] and `j = 3` → False - the leftover values can never be popped in that order.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "j == len(popped)",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "all values popped",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "in-place-stack",
      name: "In-place stack",
      tagline: "The same simulation, but the stack is a prefix of pushed - zero extra memory.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "top = 0",
        "j = 0",
        "for i in range(len(pushed)):",
        "    pushed[top] = pushed[i]",
        "    top += 1",
        "    while top > 0 and j < len(popped) and pushed[top-1] == popped[j]:",
        "        top -= 1",
        "        j += 1",
        "return j == len(popped)",
      ],
      code: `def validate_stack_sequences(pushed, popped):
    top = j = 0
    for i in range(len(pushed)):
        pushed[top] = pushed[i]
        top += 1
        while top > 0 and j < len(popped) and pushed[top - 1] == popped[j]:
            top -= 1
            j += 1
    return j == len(popped)`,
      steps: [
        {
          title: "The stack can live inside pushed",
          body:
            "The simulation needs a stack, but it never needs an element of `pushed` again once it has been pushed. So reuse `pushed` itself: the stack is the prefix `pushed[0:top]` and `top` is its size.\n\nSlot `top` is always free - its old value was popped earlier (or it is the element about to be pushed) - so writing there loses nothing. `j` still tracks the next expected popped value.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pushed (also the stack)",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 0: copy 1, top = 1",
          body:
            "Copy `pushed[0] = 1` into slot 0 (a no-op this time) and bump `top` to 1, so the stack is `[1]`. Compare the top `pushed[0] = 1` with `popped[0] = 4`: not equal, no pop.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "1" }, { name: "j", value: "0" }] },
            {
              kind: "calc",
              label: "pushed[top-1] == popped[j]",
              left: "1",
              op: "==",
              right: "4",
              result: "False",
            },
          ],
        },
        {
          title: "i = 1, 2: still no match",
          body:
            "Write 2 into slot 1 (top 2) and 3 into slot 2 (top 3). Each comparison with 4 fails, so the prefix keeps growing: `[1, 2, 3]`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "top", index: 2 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "3" }, { name: "j", value: "0" }] },
            {
              kind: "calc",
              label: "pushed[top-1] == popped[j]",
              left: "3",
              op: "==",
              right: "4",
              result: "False",
            },
          ],
        },
        {
          title: "i = 3: 4 == 4 → pop branch",
          body:
            "Slot 3 already holds 4, so the copy is invisible; `top` becomes 4. Now `pushed[top-1] = 4` equals `popped[0] = 4`, so the while body runs.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "top", index: 3 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "4" }, { name: "j", value: "0" }] },
            {
              kind: "calc",
              label: "pushed[top-1] == popped[j]",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "pop 4",
            },
          ],
        },
        {
          title: "Pop: top = 3, j = 1",
          body:
            "`top -= 1` drops 4 from the prefix and `j += 1` moves to 5. Re-check: `pushed[2] = 3` vs `5` - not equal, so popping stops.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              pointers: [{ name: "top", index: 2 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "vars", items: [{ name: "top", value: "3" }, { name: "j", value: "1" }] },
            {
              kind: "calc",
              label: "pushed[top-1] == popped[j]",
              left: "3",
              op: "==",
              right: "5",
              result: "False",
            },
          ],
        },
        {
          title: "i = 4: overwrite the popped 4 with 5",
          body:
            "This is the payoff. Slot `top = 3` still holds the 4 that was popped - dead data. Writing `pushed[3] = pushed[4] = 5` there is safe, and the array becomes `[1, 2, 3, 5, 5]`.\n\n`top` becomes 4, and the comparison `5 == 5` succeeds.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 5, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted" },
              pointers: [{ name: "top", index: 3 }],
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "vars", items: [{ name: "top", value: "4" }, { name: "j", value: "1" }] },
            {
              kind: "calc",
              label: "pushed[top-1] == popped[j]",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "pop 5",
            },
          ],
        },
        {
          title: "Cascade: top 4 → 0, j 1 → 5",
          body:
            "Pop 5 (`top 3, j 2`), compare `3 == 3` → pop (`top 2, j 3`), `2 == 2` → pop, `1 == 1` → pop. The prefix shrinks to nothing while `j` reaches 5.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pushed",
              values: [1, 2, 3, 5, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "array",
              label: "popped",
              values: [4, 5, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "top", value: "0" }, { name: "j", value: "5" }] },
          ],
        },
        {
          title: "Return j == len(popped) → True",
          body:
            "`j = 5 = len(popped)`: every value came out in the required order. Same O(n) time as the plain simulation, but the stack costs no extra memory - at the price of mutating the input.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(1) extra space · pushed is reused",
            },
          ],
        },
      ],
    },
  ],
};
