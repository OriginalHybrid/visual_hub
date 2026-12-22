import type { Lesson } from "../../lib/types";

export const minimumAddToMakeParenthesesValid: Lesson = {
  question: 921,
  statement:
    "A parentheses string is valid when it is empty, is the concatenation of two valid strings, or has the form `(A)` with `A` valid. Given a string `s` made of `(` and `)`, return the minimum number of parentheses you must insert (at any positions) to make it valid.",
  example: {
    input: 's = "())"',
    output: "1",
    explanation: "Insert one `(` before the last `)` - for instance `()()` or `(())` - and the string becomes valid.",
  },
  tags: ["String", "Stack", "Greedy"],
  approaches: [
    {
      id: "strip-pairs",
      name: "Strip matched pairs",
      tagline: "Delete adjacent () pairs until none remain - the leftover characters are exactly what must be fixed.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: ['while "()" in s:', '    s = s.replace("()", "")', "return len(s)"],
      code: `def min_add_to_valid(s):
    while "()" in s:
        s = s.replace("()", "")
    return len(s)`,
      steps: [
        {
          title: "Matched pairs are free to delete",
          body:
            "An adjacent `()` is already a matched pair. Removing it changes neither the number of unmatched `(` nor unmatched `)`, so it can never hurt.\n\nKeep deleting pairs; whatever survives is exactly the characters that need a partner inserted. The answer is simply the length of what is left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"] },
            { kind: "vars", items: [{ name: "to fix", value: "length after removing pairs" }] },
          ],
        },
        {
          title: "Scan finds () at 0-1",
          body:
            "Read the string left to right: `s[0] = '('` immediately followed by `s[1] = ')'` - an adjacent pair. The while condition `\"()\" in s` is True, so the body runs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", ")"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "()", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: '"()" in s', value: "True" }] },
          ],
        },
        {
          title: "Delete it: s = )",
          body:
            "The replace removes the pair, so `())` becomes `)`. Nothing else can be removed from a single character.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s (before)",
              chars: true,
              values: ["(", ")", ")"],
              states: { 0: "out", 1: "out", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "s", value: '")"', state: "new" }] },
          ],
        },
        {
          title: "Rescan: no pair left",
          body:
            "Check the condition again on the shorter string: `)` alone contains no `()`. The result is False, so the loop ends.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: [")"], states: { 0: "muted" } },
            { kind: "vars", items: [{ name: '"()" in ")"', value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Sanity check: (((",
          body:
            "For `(((` no pair ever exists, so nothing is deleted and the remainder is 3 characters - three `)` insertions. The length of the remainder always equals the number of insertions needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", "(", "("], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "vars", items: [{ name: "len(s)", value: "3" }, { name: "pairs removed", value: "0" }] },
          ],
        },
        {
          title: "Return len(s) = 1",
          body:
            "The surviving `)` is unmatched, so one `(` must be inserted. `len(s) = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "insertions needed",
              left: "len(\")\")",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "1", sub: "one unmatched ) needs one (" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of openers",
      tagline: "Push every ( ; a ) pops one if it can, otherwise it counts as a missing opener.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, missing = [], 0",
        "for ch in s:",
        '    if ch == "(":',
        "        stack.append(ch)",
        "    elif stack:",
        "        stack.pop()",
        "    else:",
        "        missing += 1",
        "return missing + len(stack)",
      ],
      code: `def min_add_to_valid(s):
    stack, missing = [], 0
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif stack:
            stack.pop()
        else:
            missing += 1
    return missing + len(stack)`,
      steps: [
        {
          title: "Keep the openers that wait",
          body:
            "Walk the string with a stack of `(` that still wait for a closer. A `)` either matches the top opener (pop) or has nothing to match - then only an inserted `(` can save it, counted in `missing`.\n\nAt the end, every opener still on the stack also needs one `)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "missing", value: "0" }] },
          ],
        },
        {
          title: "ch = ( → push",
          body: "`(` is an opener, so it joins the stack. One obligation is now pending: a `)` must close it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "(", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "missing", value: "0" }] },
          ],
        },
        {
          title: "ch = ) → 1 opener waiting, pop",
          body:
            "Before deciding, look at the stack: `len(stack) = 1` is truthy, so this `)` can close the top `(`. Pop it - the stack is empty again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "(", state: "compare" }], topLabel: "top (about to pop)" },
            { kind: "vars", items: [{ name: "len(stack)", value: "1 → pop" }, { name: "missing", value: "0" }] },
          ],
        },
        {
          title: "ch = ) → stack is empty",
          body:
            "The next `)` arrives with an empty stack: `len(stack) = 0` is falsy, so the elif fails and the else branch runs. This closer has no opener - one `(` must be inserted before it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 1: "visited", 2: "active" } },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "len(stack)", value: "0 → else", state: "muted" }] },
          ],
        },
        {
          title: "missing = 0 + 1 = 1",
          body: "The unmatched closer increments the counter: one insertion owed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "missing = missing + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "missing", value: "1", state: "found" }, { name: "stack", value: "[]" }] },
          ],
        },
        {
          title: "Return 1 + 0 = 1",
          body:
            "The loop ends: `missing` counts closers without an opener (1) and `len(stack)` counts openers without a closer (0). Total 1.\n\nFor `(((` the stack would hold 3 openers and `missing` would be 0 - still 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "insertions", left: "missing + len(stack)", op: "=", right: "1 + 0", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "balance",
      name: "Balance counter",
      tagline: "One integer tracks openers minus closers; a dip below zero is fixed on the spot.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "add, balance = 0, 0",
        "for ch in s:",
        '    balance += 1 if ch == "(" else -1',
        "    if balance == -1:",
        "        add += 1",
        "        balance += 1",
        "return add + balance",
      ],
      code: `def min_add_to_valid(s):
    add, balance = 0, 0
    for ch in s:
        balance += 1 if ch == "(" else -1
        if balance == -1:
            add += 1
            balance += 1
    return add + balance`,
      steps: [
        {
          title: "One counter instead of a stack",
          body:
            "`balance` = openers seen minus closers seen. A positive balance means openers are waiting; zero means everything is matched. If a `)` would push it to `-1`, there was no opener for it - insert one `(` (count it in `add`) and pretend it is matched by resetting the balance to 0.\n\nAfter the loop, `balance` openers still wait, so the answer is `add + balance`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"] },
            { kind: "vars", items: [{ name: "add", value: "0" }, { name: "balance", value: "0" }] },
          ],
        },
        {
          title: "ch = ( → balance 0 → 1",
          body:
            "An opener adds one: `0 + 1 = 1`. The check `balance == -1` compares `1 == -1` → False, so nothing else happens.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 0: "active" } },
            { kind: "calc", label: "update balance", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "balance == −1", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "ch = ) → balance 1 → 0",
          body:
            "A closer subtracts one: `1 - 1 = 0`. The check `0 == -1` → False. The first `)` matched the earlier `(`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "update balance", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "balance == −1", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "ch = ) → balance 0 → -1",
          body:
            "The last closer subtracts again: `0 - 1 = -1`. This is the computation; the decision comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", ")"], states: { 1: "visited", 2: "active" } },
            { kind: "calc", label: "update balance", left: "0", op: "−", right: "1", result: "−1" },
          ],
        },
        {
          title: "balance == -1 → add one opener",
          body:
            "Now the check fires: a closer pushed the balance below zero, so no opener was available for it. Count one inserted `(`: `add = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "update add", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "add", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Reset balance: -1 + 1 = 0",
          body:
            "The inserted `(` is considered matched with that `)`, so the balance returns to 0: `-1 + 1 = 0`. The counter behaves as if the missing opener had always been there.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "repair balance", left: "−1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "add", value: "1" }, { name: "balance", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return add + balance = 1",
          body:
            "`1 + 0 = 1`: one inserted opener, no openers left waiting.\n\nIf the string ended with openers - `(((` - `add` would be 0 and `balance` 3, still returning 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "insertions", left: "add + balance", op: "=", right: "1 + 0", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
