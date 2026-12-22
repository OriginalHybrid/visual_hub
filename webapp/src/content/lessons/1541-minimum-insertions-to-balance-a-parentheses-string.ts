import type { Lesson } from "../../lib/types";

export const minimumInsertionsToBalanceAParenthesesString: Lesson = {
  question: 1541,
  statement:
    "Given a string `s` containing only `(` and `)`, return the minimum number of parentheses you must insert to make it balanced. A string is balanced when every `(` is matched by two consecutive `)` that come after it, and every `)` belongs to such a pair.",
  example: {
    input: 's = "(()))"',
    output: "1",
    explanation: "The second `(` has only one `)` after it - insert one more `)` to get `(())))`.",
  },
  tags: ["String", "Stack", "Greedy"],
  approaches: [
    {
      id: "stack",
      name: "Stack of pending closers",
      tagline: "Every '(' owes two ')': keep the debt on a stack and count an insert whenever reality disagrees.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []          # ')' still owed by each unmatched '('",
        "add = 0             # inserted characters",
        "for c in s:",
        "    if c == '(':",
        "        if stack and stack[-1] == 1:",
        "            add += 1; stack.pop()   # complete the lone ')' first",
        "        stack.append(2)",
        "    elif stack and stack[-1] == 1:",
        "        stack.pop()     # second ')' - pair complete",
        "    elif stack:",
        "        stack[-1] = 1   # first ')' of the pair",
        "    else:",
        "        add += 1        # insert '(' before this ')'",
        "        stack.append(1) # the new '(' still needs one ')'",
        "return add + sum(stack)",
      ],
      code: `def min_insertions(s):
    stack = []              # outstanding ')' per unmatched '('
    add = 0
    for c in s:
        if c == '(':
            if stack and stack[-1] == 1:
                add += 1         # a lone ')' must be matched first
                stack.pop()
            stack.append(2)
        elif stack and stack[-1] == 1:
            stack.pop()          # second ')' - pair complete
        elif stack:
            stack[-1] = 1        # first ')' of the pair
        else:
            add += 1             # insert '(' before this ')'
            stack.append(1)      # the new '(' still needs one ')'
    return add + sum(stack)`,
      steps: [
        {
          title: "Set up: what each '(' still owes",
          body:
            "Each `(` needs exactly two consecutive `)`. The stack stores, for every unmatched `(`, how many `)` it is still missing - the top is the most recent one.\n\n`add` counts characters we had to insert. Start both empty on `s = \"(()))\"`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "add", value: "0" }] },
          ],
        },
        {
          title: "c = ( → push 2",
          body:
            "Index 0 is an opener: it will need two closers, so push `2`. The stack now reads top-to-bottom as one debt of two `)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "add", value: "0" }] },
          ],
        },
        {
          title: "c = ( → push another 2",
          body:
            "Index 1 is also `(`: the stack becomes `[2, 2]` bottom-to-top. The newer `(` sits on top and must be satisfied before the older one.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = ) → one of two paid",
          body:
            "Index 2 is a closer. The top `(` still needs two, so this `)` pays one of them: the top drops from 2 to 1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
              states: { 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "top after this ')'", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "c = ) → the pair completes",
          body:
            "The next `)` finds a top that needs exactly 1, so it completes the pair and the entry pops. The stack shrinks back to `[2]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            {
              kind: "calc",
              label: "top - 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "pair complete → pop",
            },
          ],
        },
        {
          title: "c = ) → first of the last pair",
          body:
            "The last character is `)` and the remaining `(` needs two: the stack becomes `[1]`. One `)` is still owed.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "(", ")", ")", ")"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "End: one ')' still owed",
          body:
            "The loop ends with stack `[1]`: one `(` is still missing one `)`. Insert it and the total is `add + sum(stack) = 0 + 1 = 1`.\n\nIf a `(` had arrived while a lone `)` was pending, the branch on lines 6-8 would insert the missing `)` before it - a pair must be consecutive.",
          pseudoLine: 15,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why the stack works",
            text: "Every unmatched '(' contributes its remaining debt to the final sum, and every stray ')' was repaired on the spot. Nothing can be shared between two '(' - each needs its own two ')'.",
          },
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }], topLabel: "top" },
            { kind: "calc", label: "return add + sum(stack)", left: "0", op: "+", right: "1", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "one ')' inserted at the end" },
          ],
        },
      ],
    },
    {
      id: "greedy-counter",
      name: "Greedy need counter",
      tagline: "Track how many ')' are owed: '(' adds two, ')' pays one, and a debt below zero forces an inserted '('.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "add = 0; need = 0",
        "for c in s:",
        "    if c == '(':",
        "        if need is odd:",
        "            add += 1        # insert the missing ')'",
        "            need -= 1",
        "        need += 2",
        "    else:",
        "        need -= 1",
        "        if need < 0:",
        "            add += 1        # insert the missing '('",
        "            need += 2",
        "return add + need",
      ],
      code: `def min_insertions(s):
    add = 0            # inserted characters
    need = 0           # ')' still owed by '(' seen so far
    for c in s:
        if c == '(':
            if need % 2:       # a lone ')' is waiting
                add += 1       # insert its partner first
                need -= 1
            need += 2
        else:
            need -= 1
            if need < 0:       # ')' with no '(' before it
                add += 1       # insert '('
                need += 2      # this ')' pays one of its two
    return add + need`,
      steps: [
        {
          title: "One number for the whole debt",
          body:
            "`need` is the number of `)` still owed: every `(` adds 2 and every `)` pays 1. `add` counts inserted characters.\n\nNo stack needed - the total debt is enough. Trace LeetCode's third example, `s = '))())('`, where things go wrong early.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
            },
            {
              kind: "vars",
              items: [
                { name: "add", value: "0" },
                { name: "need", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First char is ) → need = 0 - 1",
          body:
            "A `)` with no `(` before it cannot be matched by anything already seen. Compute the debt first: `0 - 1 = -1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "calc", label: "need", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "need", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "Negative → insert '(' → need = 1",
          body:
            "`need < 0` means this `)` has no opener. Insert a `(` before it: `add` becomes 1, and that new `(` gives 2 units of debt, so `need = -1 + 2 = 1` - the `)` has paid one of the inserted pair's two.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 0: "compare" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "calc",
              label: "need after inserting '('",
              left: "−1",
              op: "+",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "add", value: "1", state: "new" },
                { name: "need", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next ) pays the rest: 1 → 0",
          body:
            "The second `)` pays the last owed unit: `need = 1 - 1 = 0`. The inserted `(` is now fully matched.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "calc", label: "need", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "c = ( → need = 0 + 2",
          body:
            "An opener with an even debt is simple: it just adds two. `need = 0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "calc", label: "need", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "need", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Two closers: 2 → 1 → 0",
          body:
            "The `)` at index 3 pays one unit (`need = 1`), the one at index 4 pays the last (`need = 0`). No inserts needed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Last ( → need = 2",
          body:
            "The final `(` adds two more: `need = 0 + 2 = 2`. These two `)` simply do not exist, so they will be inserted at the end.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            { kind: "calc", label: "need", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Return add + need = 3",
          body:
            "Every leftover unit of `need` becomes an inserted `)`, so the answer is `add + need = 1 + 2 = 3` - the same as LeetCode's third example.\n\nOne pass, two integers: O(n) time and O(1) space.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", ")", "(", ")", ")", "("],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", label: "return add + need", left: "1", op: "+", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
