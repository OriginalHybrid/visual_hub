import type { Lesson } from "../../lib/types";

export const validParentheses: Lesson = {
  question: 20,
  statement:
    "Given a string `s` containing only the characters `()[]{}`, determine whether it is valid. Every closer must match the most recent unclosed opener of the same type, and every opener must eventually be closed in the right order.",
  example: {
    input: 's = "([])"',
    output: "true",
    explanation: "The inner `[]` closes first, then `)` closes the `(` that is still open.",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "repeated-removal",
      name: "Repeated removal",
      tagline: "Delete adjacent matching pairs until nothing changes - a valid string erases completely.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while True:",
        "    before = s",
        '    s = s.replace("()", "").replace("[]", "").replace("{}", "")',
        "    if s == before: break",
        'return s == ""',
      ],
      code: `def is_valid(s):
    while True:
        before = s
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
        if s == before:
            break
    return s == ""`,
      steps: [
        {
          title: "Delete pairs until nothing remains",
          body:
            "The literal idea: in any valid string there is always an adjacent matching pair, and deleting it can never break the rest. So delete pairs over and over - if everything disappears, the string was valid.\n\nStart the first pass on `([])`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
            },
          ],
        },
        {
          title: "Save a copy of s",
          body:
            "Each pass begins by copying the current string into `before`. After the replaces we compare against this copy to know whether the pass changed anything at all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
            },
            {
              kind: "vars",
              items: [
                { name: "before", value: '"([])"' },
                { name: "s", value: '"([])"' },
              ],
            },
          ],
        },
        {
          title: "Run the three replaces",
          body:
            "`()` is not adjacent in `([])`, but `[]` is - indexes 1-2 vanish and the neighbours join into `()`. The `{}` replace has nothing to do.\n\nOne pass turned `([])` into `()`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s (before the replaces)",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 1: "found", 2: "found" },
              connectors: [{ from: 1, to: 2, label: "[]", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [{ name: "s", value: '"()"', state: "new" }],
            },
          ],
        },
        {
          title: "Changed → run another pass",
          body:
            "Compare `s == before`: `()` is not `([])`, so the result is False and the `break` is skipped. The loop repeats with the shorter string.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")"],
            },
            {
              kind: "vars",
              items: [
                { name: "before", value: '"([])"' },
                { name: "s", value: '"()"' },
                { name: "s == before", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second pass removes ()",
          body:
            "Now `()` is adjacent, so the very first replace deletes it. `s` becomes the empty string and the other two replaces do nothing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s (before the replaces)",
              chars: true,
              values: ["(", ")"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "()", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [{ name: "s", value: '""', state: "new" }],
            },
          ],
        },
        {
          title: "Nothing changed → break",
          body:
            "One more pass: `before` is empty and all replaces leave it empty, so `s == before` is True and the loop breaks.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "before", value: '""' },
                { name: "s", value: '""' },
                { name: "s == before", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Empty → return True",
          body:
            "`return s == ''` evaluates to True: every bracket found its partner. An unmatched survivor such as `([` would leave a non-empty string and return False.\n\nEach pass scans the whole string and up to O(n) passes can run, hence O(n²).",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Worst case (like \"(((())))\") each pass removes only one pair, so the string is rescanned n/2 times.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: 's reduced to ""',
            },
          ],
        },
      ],
    },
    {
      id: "expected-closers",
      name: "Stack of expected closers",
      tagline: "On an opener, push the closer you expect; on a closer, pop and compare.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        'pairs = {"(": ")", "[": "]", "{": "}"}',
        "for ch in s:",
        "    if ch in pairs:",
        "        stack.append(pairs[ch])",
        "    elif not stack or stack.pop() != ch:",
        "        return False",
        "return not stack",
      ],
      code: `def is_valid(s):
    stack = []
    pairs = {"(": ")", "[": "]", "{": "}"}
    for ch in s:
        if ch in pairs:
            stack.append(pairs[ch])
        elif not stack or stack.pop() != ch:
            return False
    return not stack`,
      steps: [
        {
          title: "Set up: stack + expected closers",
          body:
            "A stack is the right memory for nesting: the most recent opener must close first. Instead of the opener itself, store the closer it demands - `(` pushes `)`, `[` pushes `]`, `{` pushes `}`.\n\n`pairs` encodes those demands.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(", value: ")" },
                { key: "[", value: "]" },
                { key: "{", value: "}" },
              ],
            },
          ],
        },
        {
          title: "ch = ( → push )",
          body:
            "`(` is a key of `pairs`, so push its partner. The stack now holds one obligation: the next closer must be `)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(", value: ")", state: "active" },
                { key: "[", value: "]" },
                { key: "{", value: "}" },
              ],
            },
          ],
        },
        {
          title: "ch = [ → push ]",
          body:
            "Same rule. The stack reads `)` then `]` bottom-to-top: `]` is on top because it arrived last and must be matched first - exactly what nesting means.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: ")" },
                { value: "]", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(", value: ")" },
                { key: "[", value: "]", state: "active" },
                { key: "{", value: "}" },
              ],
            },
          ],
        },
        {
          title: "ch = ] → compare with the top",
          body:
            "`]` is not an opener, so the elif runs: popping the highlighted item returns `]`. Compare it with `ch`: `] == ]` → match, so no early exit.\n\nPopping is safe because a closer can only ever match the most recent obligation.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: ")" },
                { value: "]", state: "compare" },
              ],
              topLabel: "top (about to pop)",
            },
            {
              kind: "calc",
              label: "top == ch",
              left: "']'",
              op: "==",
              right: "']'",
              result: "True",
              verdict: "match",
              verdictText: "matching pair - continue",
            },
          ],
        },
        {
          title: "ch = ) → pop and compare",
          body:
            "The previous pop left `)` alone on the stack. Now `)` arrives: popping returns `)`, and `) == )` → match again. The stack is empty - every obligation was fulfilled.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            {
              kind: "calc",
              label: "top == ch",
              left: "')'",
              op: "==",
              right: "')'",
              result: "True",
              verdict: "match",
              verdictText: "matching pair - stack now empty",
            },
          ],
        },
        {
          title: "End → return not stack",
          body:
            "The loop is over. `not stack` is `not []` → True: nothing is left waiting to be closed.\n\nFor `(]` the comparison in step 4 would have failed and line 8 would return False immediately.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "true", sub: "the stack is empty" },
          ],
        },
      ],
    },
    {
      id: "stack-of-openers",
      name: "Stack of openers",
      tagline: "Push openers, and on a closer pop the last opener and check it against the lookup table.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'stack, lookup = [], {"(": ")", "{": "}", "[": "]"}',
        "for ch in s:",
        "    if ch in lookup:",
        "        stack.append(ch)",
        "    elif not stack or lookup[stack.pop()] != ch:",
        "        return False",
        "return not stack",
      ],
      code: `def is_valid(s):
    stack, lookup = [], {"(": ")", "{": "}", "[": "]"}
    for ch in s:
        if ch in lookup:
            stack.append(ch)
        elif not stack or lookup[stack.pop()] != ch:
            return False
    return not stack`,
      steps: [
        {
          title: "Set up: stack + lookup",
          body:
            "This is the classic version: store the **openers themselves** on the stack, and use a lookup table to know which closer each opener needs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "(", value: ")" },
                { key: "{", value: "}" },
                { key: "[", value: "]" },
              ],
            },
          ],
        },
        {
          title: "ch = ( → push (",
          body:
            "`(` is in `lookup`, so it goes on the stack as-is. The stack now remembers that a `(` is waiting for its closer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "(", value: ")", state: "active" },
                { key: "{", value: "}" },
                { key: "[", value: "]" },
              ],
            },
          ],
        },
        {
          title: "ch = [ → push [",
          body:
            "`[` is also an opener, so it is pushed on top. When a closer arrives, the **top** opener is the one it must match.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(" },
                { value: "[", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "(", value: ")" },
                { key: "{", value: "}" },
                { key: "[", value: "]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "ch = ] → pop [ and look it up",
          body:
            "`]` is a closer, so pop the top opener `[` and ask the table what it needs: `lookup['['] = ']'`. Compare with `ch = ']'` → equal, so the pair matched.\n\nThe stack is back to `(`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(" },
                { value: "[", state: "compare" },
              ],
              topLabel: "top (about to pop)",
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "(", value: ")" },
                { key: "{", value: "}" },
                { key: "[", value: "]", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "after popping '[': lookup['['] vs ch",
              left: "']'",
              op: "==",
              right: "']'",
              result: "True",
              verdict: "match",
              verdictText: "matched - keep going",
            },
          ],
        },
        {
          title: "ch = ) → pop ( and check",
          body:
            "Pop the last opener `(`, look it up → `)`, compare with `ch = )` → equal. The stack is now empty.\n\nIf they differed - say `(]` - line 7 would return False right here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "[", "]", ")"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            {
              kind: "calc",
              label: "after popping '(': lookup['('] vs ch",
              left: "')'",
              op: "==",
              right: "')'",
              result: "True",
              verdict: "match",
              verdictText: "matched - stack now empty",
            },
          ],
        },
        {
          title: "Return not stack → True",
          body:
            "Nothing is left on the stack, so every opener was closed in the right order: `not []` → True.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "true", sub: "all openers matched" },
          ],
        },
      ],
    },
  ],
};
