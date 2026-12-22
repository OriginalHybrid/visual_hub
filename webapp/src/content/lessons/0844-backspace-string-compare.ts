import type { Lesson } from "../../lib/types";

export const backspaceStringCompare: Lesson = {
  question: 844,
  statement:
    "Given two strings `s` and `t` where `#` is a backspace, return `true` if they are equal after every backspace is applied. A `#` deletes the character before it, and a `#` with nothing left to delete is ignored.",
  example: {
    input: 's = "ab#c", t = "ad#c"',
    output: "true",
    explanation: 'Both strings collapse to "ac".',
  },
  tags: ["String", "Stack", "Two Pointers"],
  approaches: [
    {
      id: "build-with-stack",
      name: "Build with a stack",
      tagline: "Replay each string through a stack, then compare the two survivors.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "build(text):",
        "    stack = []",
        "    for ch in text:",
        "        if ch == '#':",
        "            if stack: stack.pop()",
        "        else:",
        "            stack.append(ch)",
        "    return stack",
        "return build(s) == build(t)",
      ],
      code: `def backspace_compare(s, t):
    def build(text):
        stack = []
        for ch in text:
            if ch == '#':
                if stack:
                    stack.pop()
            else:
                stack.append(ch)
        return stack
    return build(s) == build(t)`,
      steps: [
        {
          title: "build(s): start with an empty stack",
          body:
            "Process `s = \"ab#c\"` left to right. Ordinary characters are pushed; `#` deletes the newest one - exactly like a text editor. The stack starts empty and the read pointer sits on index 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Push 'a' and 'b'",
          body:
            "`s[0] = 'a'` and `s[1] = 'b'` are not backspaces, so both are appended. The newest character sits on top of the stack.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Read '#' - inspect the top first",
          body:
            "`s[2] = '#'` is a backspace, but it does not know what to delete on its own: it always removes whatever is on top. So look first - the top is `'b'`, and that is the character at risk.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "b", state: "compare" }],
              topLabel: "top → will delete b",
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'#'" },
                { name: "top", value: "'b'" },
              ],
            },
          ],
        },
        {
          title: "Pop 'b'",
          body:
            "The pop removes `'b'`, so the stack falls back to `['a']`. The order matters: we looked at the top before deleting it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            { kind: "stack", label: "stack", items: [{ value: "a" }] },
            { kind: "vars", items: [{ name: "popped", value: "'b'" }] },
          ],
        },
        {
          title: "Push 'c' - build(s) returns",
          body:
            "`s[3] = 'c'` is pushed and the loop ends. The result is `['a', 'c']` - exactly the text left after the backspace.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "build(s)",
              items: [{ value: "a" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "build(t): push 'a' and 'd'",
          body:
            "The same function now runs on `t = \"ad#c\"` with a fresh, empty stack of its own. `'a'` and `'d'` are ordinary characters, so both are pushed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (for t)",
              items: [{ value: "a" }, { value: "d", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Read '#' - top is 'd'",
          body:
            "Inspect before deleting again: `t[2] = '#'` and the top of the stack is `'d'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (for t)",
              items: [{ value: "a" }, { value: "d", state: "compare" }],
              topLabel: "top → will delete d",
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'#'" },
                { name: "top", value: "'d'" },
              ],
            },
          ],
        },
        {
          title: "Pop 'd'",
          body: "`'d'` is removed, leaving `['a']`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            { kind: "stack", label: "stack (for t)", items: [{ value: "a" }] },
            { kind: "vars", items: [{ name: "popped", value: "'d'" }] },
          ],
        },
        {
          title: "Push 'c' - build(t) returns",
          body: "`t[3] = 'c'` is pushed, so the second stack also ends as `['a', 'c']`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "stack",
              label: "build(t)",
              items: [{ value: "a" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Compare the two stacks",
          body:
            "`['a', 'c'] == ['a', 'c']` - element-wise equal - so the function returns `True`. All the `#` characters are gone; only the surviving text matters.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "build(s)",
              items: [{ value: "a", state: "found" }, { value: "c", state: "found" }],
            },
            {
              kind: "stack",
              label: "build(t)",
              items: [{ value: "a", state: "found" }, { value: "c", state: "found" }],
            },
            { kind: "answer", label: "return", value: "True", sub: "'ac' == 'ac'" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-skip",
      name: "Two pointers from the end",
      tagline: "Walk both strings backwards with a skip counter - no stacks, no extra strings.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "next_index(text, k):",
        "    skip = 0",
        "    while k >= 0:",
        "        if text[k] == '#': skip += 1",
        "        elif skip: skip -= 1",
        "        else: return k",
        "        k -= 1",
        "    return -1",
        "i, j = len(s) - 1, len(t) - 1",
        "while i >= 0 or j >= 0:",
        "    i, j = next_index(s, i), next_index(t, j)",
        "    if s[i:i+1] != t[j:j+1]:",
        "        return False",
        "    i, j = i - 1, j - 1",
        "return True",
      ],
      code: `def backspace_compare(s, t):
    def next_index(text, k):
        skip = 0
        while k >= 0:
            if text[k] == '#':
                skip += 1
            elif skip:
                skip -= 1
            else:
                return k
            k -= 1
        return -1

    i, j = len(s) - 1, len(t) - 1
    while i >= 0 or j >= 0:
        i, j = next_index(s, i), next_index(t, j)
        if s[i:i + 1] != t[j:j + 1]:
            return False
        i, j = i - 1, j - 1
    return True`,
      steps: [
        {
          title: "Start from the end of both strings",
          body:
            "A backspace only affects characters to its left, so the right end is safe to compare first. `i` and `j` point at the last characters. The first `next_index` calls are boring: `s[3] = 'c'` and `t[3] = 'c'` are ordinary with no pending skip, so both return 3.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "skip", value: "0" }] },
          ],
        },
        {
          title: "Compare 'c' with 'c'",
          body:
            "`s[3:4] = 'c'` and `t[3:4] = 'c'`: equal, so neither string is rejected. Both pointers step inward to index 2.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 3: "found" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i:i+1]", value: "'c'" },
                { name: "t[j:j+1]", value: "'c'" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "s: '#' → skip = 1",
          body:
            "Now `next_index(s, 2)` runs. `k = 2` holds `'#'` - not a real character but an order to delete one - so `skip` becomes 1 and `k` moves left to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "text[k]", value: "'#'" },
                { name: "skip", value: "0 → 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "s: 'b' is consumed by the skip",
          body:
            "`k = 1` holds `'b'`, an ordinary character - but `skip = 1` says it is already deleted. So `skip` drops back to 0 and `k` moves to 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 1: "compare", 2: "visited", 3: "visited" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "text[k]", value: "'b'" },
                { name: "skip", value: "1 → 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "s: 'a' survives → i = 0",
          body:
            "`k = 0` holds `'a'` and nothing is pending (`skip = 0`), so this character survives: `next_index` returns 0, which becomes the new `i`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 0: "found", 1: "out", 2: "out", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "0", state: "found" },
                { name: "skip", value: "0" },
              ],
            },
          ],
        },
        {
          title: "t: '#' → skip = 1",
          body: "The same walk on `t`: `j = 2` is `'#'`, so `skip = 1` and the index moves to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "text[k]", value: "'#'" },
                { name: "skip", value: "0 → 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "t: 'd' is consumed",
          body: "`t[1] = 'd'` is swallowed by the pending skip: `skip` returns to 0 and `k` moves to 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 1: "compare", 2: "visited", 3: "visited" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "text[k]", value: "'d'" },
                { name: "skip", value: "1 → 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "t: 'a' survives → j = 0",
          body: "`t[0] = 'a'` with `skip = 0` survives, so `j = 0`. Both pointers now sit on `'a'`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 0: "found", 1: "out", 2: "out", 3: "visited" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "0", state: "found" },
                { name: "skip", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 'a' with 'a'",
          body:
            "Equal again, so both pointers step inward to -1. Slicing stays safe there: `s[-1:0]` is the empty string, not an error.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "#", "c"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "#", "c"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "-1" },
                { name: "j", value: "-1" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The `while` condition `i >= 0 or j >= 0` is now false: every character was matched. Return `True` - in O(m + n) time with O(1) extra space.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "O(m + n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
