import type { Lesson } from "../../lib/types";

export const checkIfWordIsValid: Lesson = {
  question: 1003,
  statement:
    'Given a string `s`, decide whether it is valid. A string is valid if, starting from the empty string `t = ""`, you can build it by inserting the string `"abc"` into any position of `t` any number of times. Return `true` if `s` is valid, otherwise `false`.',
  example: {
    input: 's = "aabcbc"',
    output: "true",
    explanation:
      '"abc" → insert "abc" after the first "a" → "aabcbc". By contrast "abccba" is false: the first c has an a b below it, but the second c finds nothing to match.',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "remove-abc",
      name: "Remove 'abc' repeatedly",
      tagline: 'A valid string always contains "abc" - delete it again and again; valid means nothing is left.',
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'while "abc" appears in s:',
        '    remove the first "abc"',
        "return s is empty",
      ],
      code: `def is_valid(s):
    while "abc" in s:
        s = s.replace("abc", "", 1)
    return s == ""`,
      steps: [
        {
          title: 'Find "abc" in aabcbc',
          body:
            'Scan the string for the first occurrence of `"abc"`: positions 1-3 spell `a b c` (index 1 is the second `a`).\n\nA valid string always has such a block - the last inserted `"abc"` is still contiguous somewhere.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b", "c"],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              caption: 'the first "abc" starts at index 1',
            },
            { kind: "vars", items: [{ name: "found", value: '"abc" at 1-3' }] },
          ],
        },
        {
          title: 'Remove it → "abc"',
          body:
            'Deleting that block leaves `"a"` followed by `"bc"` = `"abc"`.\n\nRemoving an inserted block is the inverse of inserting it, so a valid string stays valid after the removal.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"] },
            { kind: "vars", items: [{ name: "s", value: '"abc"', state: "active" }] },
          ],
        },
        {
          title: 'Find "abc" again',
          body:
            'The string is now exactly `"abc"`, so the window covers all three cells.\n\nOne more removal should finish it.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
          ],
        },
        {
          title: "Remove → empty string",
          body:
            'Replacing the last `"abc"` with `""` leaves the empty string.\n\nThe while condition will now fail - there is nothing left to find.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "vars", items: [{ name: "s", value: '""', state: "found" }] }],
        },
        {
          title: "Return True",
          body:
            '`"abc" in ""` is false, so the loop stops and the final check `s == ""` is True.\n\nFor `s = "abccba"` the story differs: removing the leading `"abc"` leaves `"cba"`, which contains no `"abc"` - the loop stops early and `"cba" != ""` returns False.',
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text: "Each replace rescans and copies the whole string - O(n) passes of O(n) work, so O(n²) worst case.",
          },
          visual: [
            { kind: "vars", items: [{ name: "s", value: '""', state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "the string reduced to nothing" },
          ],
        },
      ],
    },
    {
      id: "stack-cancel",
      name: "Stack + suffix cancel",
      tagline: 'Push every character; whenever the top three spell "abc", pop all three - like cancelling the inserted block immediately.',
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        "    push ch",
        "    if last three are a, b, c:",
        "        remove them",
        "return stack is empty",
      ],
      code: `def is_valid(s):
    stack = []
    for ch in s:
        stack.append(ch)
        if stack[-3:] == ['a', 'b', 'c']:
            stack.pop()
            stack.pop()
            stack.pop()
    return not stack`,
      steps: [
        {
          title: "Push 'a'",
          body:
            "Every character goes on the stack first. After `'a'` the stack has one item, so `stack[-3:]` is just `['a']` - not `['a', 'b', 'c']`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "stack[-3:]", value: "['a'] ≠ ['a','b','c']" }] },
          ],
        },
        {
          title: "Push another 'a'",
          body:
            "Second `'a'`. The last three items are `['a', 'a']` - still not the block we are looking for.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "a", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "stack[-3:]", value: "['a', 'a'] ≠ ['a','b','c']" }] },
          ],
        },
        {
          title: "Push 'b'",
          body:
            "Now the stack reads `a, a, b`. The suffix check runs after every push, and `['a', 'a', 'b']` is not `['a', 'b', 'c']`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "a" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "stack[-3:]", value: "['a', 'a', 'b'] ≠ ['a','b','c']" }] },
          ],
        },
        {
          title: "Push 'c' - the top three match",
          body:
            "Pushing `'c'` makes the last three items `['a', 'b', 'c']`. Compare them with the target block: equal → the `if` is True.\n\nWe only remove after this comparison, never before it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "a" },
                { value: "a", state: "compare" },
                { value: "b", state: "compare" },
                { value: "c", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "stack[-3:] == ['a', 'b', 'c']",
              left: "['a', 'b', 'c']",
              op: "==",
              right: "['a', 'b', 'c']",
              result: "True",
              verdict: "match",
              verdictText: "the top three spell abc - remove them",
            },
          ],
        },
        {
          title: "Pop all three",
          body:
            "Three pops undo the pushed block: `c`, then `b`, then `a`. The stack is back to `['a']`.\n\nThis is exactly the inverse of one insertion - the string so far reduced to its earlier form.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 1: "out", 2: "out", 3: "out" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "c, b, a", state: "muted" }] },
          ],
        },
        {
          title: "Push 'b'",
          body:
            "Next character `'b'`. The stack is `a, b`; with only two items the suffix can never equal the three-character block.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 1: "out", 2: "out", 3: "out", 4: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "stack[-3:]", value: "['a', 'b'] ≠ ['a','b','c']" }] },
          ],
        },
        {
          title: "Push 'c' - match again",
          body:
            "The final `'c'` completes `['a', 'b', 'c']` on top of the stack, so the comparison is True once more.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 1: "out", 2: "out", 3: "out", 5: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a", state: "compare" }, { value: "b", state: "compare" }, { value: "c", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "stack[-3:] == ['a', 'b', 'c']",
              left: "['a', 'b', 'c']",
              op: "==",
              right: "['a', 'b', 'c']",
              result: "True",
              verdict: "match",
              verdictText: "remove them",
            },
          ],
        },
        {
          title: "Pop again → empty",
          body:
            "Popping the last three leaves an empty stack.\n\nEvery `abc` block was cancelled as soon as it appeared, so nothing is left over.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "popped", value: "c, b, a", state: "muted" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop ends; `not stack` is `not []` → True.\n\nIf any character had remained, the suffix would never have cancelled it and the answer would be False.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "true", sub: "every pushed block was cancelled" },
          ],
        },
      ],
    },
    {
      id: "stack-c-check",
      name: "Stack with c check",
      tagline: "Only a and b are pushed; each c must sit on top of a b over an a, then both are popped.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        "    if ch is 'a' or 'b':",
        "        push ch",
        "    else:",
        "        if top two are not a, b: return False",
        "        pop b, pop a",
        "return stack is empty",
      ],
      code: `def is_valid(s):
    stack = []
    for ch in s:
        if ch == 'c':
            if stack[-2:] != ['a', 'b']:
                return False
            stack.pop()
            stack.pop()
        else:
            stack.append(ch)
    return not stack`,
      steps: [
        {
          title: "Push 'a'",
          body:
            "`'a'` is not `'c'`, so it goes on the stack. The stack stores only `a` and `b` - `c` is never pushed, it is the signal to close a block.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push another 'a'",
          body: "Second `'a'` pushed. Opening characters just accumulate until a `'c'` arrives to close them.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push 'b'",
          body:
            "Stack reads `a, a, b` bottom-to-top. The next character decides whether this `b` closes a block.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "'c' arrives - inspect the top two",
          body:
            "`'c'` must close `a` then `b`. Read `stack[-2:]`: the top is `b` and below it `a`, so the list is `['a', 'b']` - equal to the required pair, the condition `!= ['a', 'b']` is False and we do **not** return.\n\nThe comparison happens before any pop.",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "a", state: "compare" }, { value: "b", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "stack[-2:] == ['a', 'b']",
              left: "['a', 'b']",
              op: "==",
              right: "['a', 'b']",
              result: "True",
              verdict: "match",
              verdictText: "valid pair - pop both",
            },
          ],
        },
        {
          title: "Pop b, then a",
          body:
            "Two pops remove the matched pair, leaving `['a']`.\n\nIf the top two had not been `a, b`, line 6 would have returned False right away - for `s = \"abccba\"` the first `c` pops `a, b`, then the second `c` finds an empty stack.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 2: "out", 3: "out" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "b, a", state: "muted" }] },
          ],
        },
        {
          title: "Push 'b'",
          body: "Next is `'b'` - pushed like any other opening character. Stack: `['a', 'b']`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 1: "out", 2: "out", 3: "out", 4: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Final 'c' - top two match",
          body:
            "`stack[-2:]` is `['a', 'b']` again, so the pair check passes and the pops are safe.",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "c", "b", "c"], states: { 1: "out", 2: "out", 3: "out", 5: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a", state: "compare" }, { value: "b", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "stack[-2:] == ['a', 'b']",
              left: "['a', 'b']",
              op: "==",
              right: "['a', 'b']",
              result: "True",
              verdict: "match",
              verdictText: "valid pair - pop both",
            },
          ],
        },
        {
          title: "Pop both → empty",
          body:
            "The stack is empty again. Nothing is waiting to be closed.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "popped", value: "b, a", state: "muted" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop is over and `not stack` is `not []` → True.\n\n`s = \"aabcbc\"` is exactly `\"abc\"` nested inside `\"abc\"`, which is what the stack unwinds.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "true", sub: "nothing left on the stack" },
          ],
        },
      ],
    },
  ],
};
