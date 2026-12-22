import type { Lesson } from "../../lib/types";

export const removeAllAdjacentDuplicates: Lesson = {
  question: 1047,
  statement:
    "You are given a string `s` of lowercase English letters. Repeatedly remove any pair of adjacent equal characters (a *duplicate removal*) until no adjacent duplicates remain. Return the final string - the answer is guaranteed to be unique.",
  example: {
    input: 's = "abbaca"',
    output: '"ca"',
    explanation: 'Remove "bb" → "aaca", then remove "aa" → "ca". No adjacent duplicates remain.',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "rescan",
      name: "Scan, delete, rescan",
      tagline: "Find an adjacent equal pair, delete it, and start the scan over - a deletion can create a new pair.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while True:",
        "    for i in range(len(s) - 1):",
        "        if s[i] == s[i + 1]:",
        "            s = s[:i] + s[i + 2:]",
        "            break",
        "    else:",
        "        return s",
      ],
      code: `def remove_duplicates(s):
    while True:
        for i in range(len(s) - 1):
            if s[i] == s[i + 1]:
                s = s[:i] + s[i + 2:]
                break
        else:
            return s`,
      steps: [
        {
          title: "Start the scan at i = 0",
          body:
            "The most literal reading of the problem: find an adjacent equal pair, delete it, then begin again from the left - a deletion can glue two equal characters together.\n\n`i` walks the string comparing each character with its right neighbour.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              pointers: [{ name: "i", index: 0 }],
              caption: "round 1 · nothing removed yet",
            },
          ],
        },
        {
          title: "'a' == 'b'? No → move on",
          body:
            "Compare the pair at `i = 0`: `s[0] = 'a'` and `s[1] = 'b'`.\n\nThey differ, so the `if` is skipped and the for loop moves `i` to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "action", value: "i += 1" }] },
          ],
        },
        {
          title: "i = 1: 'b' == 'b' → delete",
          body:
            "Now the pair is `s[1] = 'b'` and `s[2] = 'b'` - equal. The slice `s[:1] + s[3:]` keeps everything before the first `b` and everything after the second: `\"abbaca\"` becomes `\"aaca\"`.\n\n`break` leaves the for loop, and the while loop restarts the scan from `i = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 1: "found", 2: "found" },
              caption: 'after the deletion s = "aaca"',
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: '"bb" is a duplicate pair',
            },
          ],
        },
        {
          title: "Restart: 'a' == 'a' → delete again",
          body:
            "The scan starts over on `\"aaca\"`. This is exactly why we restart - removing `bb` made the two `a`s adjacent.\n\n`s[0] = 'a'` equals `s[1] = 'a'`, so `s[:0] + s[2:]` = `\"ca\"` and we break again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a"],
              states: { 0: "found", 1: "found" },
              caption: 'after the deletion s = "ca"',
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: '"aa" is a duplicate pair',
            },
          ],
        },
        {
          title: "Round 3: no pair → return",
          body:
            "On `\"ca\"` the scan compares `'c'` with `'a'` - different - and no pair is left. The for loop finishes without a break, so its `else` block runs: return `\"ca\"`.\n\nEach round rescans from the left and every deletion copies the tail of the string, so the worst case is O(n²).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "answer", label: "return", value: '"ca"', sub: "no adjacent duplicates left" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack",
      tagline: "Push each character; if it equals the top, pop instead - the stack is the string with all pairs cancelled.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for c in s:",
        "    if stack and stack[-1] == c:",
        "        stack.pop()",
        "    else:",
        "        stack.append(c)",
        'return "".join(stack)',
      ],
      code: `def remove_duplicates(s):
    stack = []
    for c in s:
        if stack and stack[-1] == c:
            stack.pop()
        else:
            stack.append(c)
    return "".join(stack)`,
      steps: [
        {
          title: "Start with an empty stack",
          body:
            "The stack keeps the characters that survived so far. Reading left to right, a new character only ever needs to look at the **top** - the most recent survivor - because any duplicate removal happens right there.\n\nThe pointer marks the next character to read.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "c = 'a': stack empty → push",
          body:
            "The guard `stack and stack[-1] == c` short-circuits: an empty stack has no top, so there is nothing to compare. The else branch appends `'a'`.\n\nStack: `['a']`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "∅ (empty)" }] },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "c = 'b': top 'a' ≠ 'b' → push",
          body:
            "Now there is a top: `'a'`. Compare it with the incoming `'b'` - different, so `'b'` is not a duplicate and gets pushed.\n\nStack: `['a', 'b']`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "c = 'b': top 'b' == 'b' → pop",
          body:
            "Compute the comparison first: `stack[-1]` is `'b'` and `c` is `'b'` - equal. This second `b` cancels the first one, exactly like deleting `bb`.\n\nPop the top; the stack falls back to `['a']`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "next", index: 2 }],
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "duplicate pair → pop",
            },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "b", state: "muted" }] },
          ],
        },
        {
          title: "c = 'a': top 'a' == 'a' → pop",
          body:
            "The pop from the previous step exposed a new top - and it is `'a'`, the same as the incoming `'a'`. Pop again; the stack is empty.\n\nThat cascade cost one comparison here, while the rescan approach had to restart the whole scan.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "duplicate pair → pop",
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "a", state: "muted" }] },
          ],
        },
        {
          title: "c = 'c': stack empty → push",
          body: "Empty stack again, so no comparison is possible: push `'c'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "vars", items: [{ name: "top", value: "∅ (empty)" }] },
            { kind: "stack", label: "stack", items: [{ value: "c", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "c = 'a': 'c' ≠ 'a' → push",
          body: "Top is `'c'`, incoming is `'a'` - different, so push. Stack: `['c', 'a']`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "next", index: 5 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "c" }, { value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Join the stack → 'ca'",
          body:
            "Input exhausted. Every character still on the stack survived all cancellations, so `\"\".join(['c', 'a'])` = `\"ca\"`.\n\nEach character is pushed once and popped at most once: O(n) time, O(n) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [{ value: "c", state: "found" }, { value: "a", state: "found" }],
              topLabel: "top",
            },
            { kind: "answer", label: "return", value: '"ca"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointer",
      name: "Two-pointer, in place",
      tagline: "The same stack, written back into the input: `write` is the stack height, no second array needed.",
      time: "O(n)",
      space: "O(n) output · O(1) extra",
      pseudocode: [
        "chars = list(s)",
        "write = 0",
        "for c in s:",
        "    if write > 0 and chars[write - 1] == c:",
        "        write -= 1",
        "    else:",
        "        chars[write] = c",
        "        write += 1",
        'return "".join(chars[:write])',
      ],
      code: `def remove_duplicates(s):
    chars = list(s)
    write = 0
    for c in s:
        if write > 0 and chars[write - 1] == c:
            write -= 1
        else:
            chars[write] = c
            write += 1
    return "".join(chars[:write])`,
      steps: [
        {
          title: "`write` is the stack height",
          body:
            "The stack does not need its own array - the answer can be written back into the input while reading it. `write` is the stack height: `chars[:write]` is the stack, everything to its right is garbage from characters already handled.\n\nStart with `write = 0`, reading index 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              pointers: [{ name: "read", index: 0 }],
            },
            { kind: "vars", items: [{ name: "write", value: "0" }] },
          ],
        },
        {
          title: "Read 'a' at 0: write = 0 → store",
          body:
            "First the guard: `write > 0` is `0 > 0` → False. An empty stack has no left neighbour to compare, so we store `chars[0] = 'a'` and bump `write` to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "found" },
              pointers: [{ name: "read", index: 0 }],
            },
            { kind: "calc", label: "guard: write > 0", left: "0", op: ">", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "write", value: "1 (after store)" }] },
          ],
        },
        {
          title: "Read 'b' at 1: 'a' ≠ 'b' → store",
          body:
            "`write = 1 > 0`, so compare `chars[write - 1] = chars[0] = 'a'` with the incoming `'b'`: different → store at index 1, `write = 2`.\n\nThe stack is now `chars[:2] = \"ab\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "read", index: 1 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "write", value: "2 (after store)" }] },
          ],
        },
        {
          title: "Read 'b' at 2: 'b' == 'b' → shrink",
          body:
            "Compare `chars[write - 1] = chars[1] = 'b'` with the incoming `'b'`: equal - a duplicate pair. Do **not** store it; just lower the stack height: `write = 2 - 1 = 1`.\n\nIndex 1 falls outside the stack again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "found", 1: "out", 2: "active" },
              pointers: [{ name: "read", index: 2 }],
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "duplicate pair → write -= 1",
            },
            { kind: "vars", items: [{ name: "write", value: "1" }] },
          ],
        },
        {
          title: "Read 'a' at 3: 'a' == 'a' → shrink to 0",
          body:
            "`chars[0] = 'a'` equals the incoming `'a'`, so `write` drops to 0 - empty stack. Same cascade as before, but nothing was copied or restarted.\n\nThe next stores will overwrite the garbage from index 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "b", "a", "c", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "read", index: 3 }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "duplicate pair → write -= 1",
            },
            { kind: "vars", items: [{ name: "write", value: "0" }] },
          ],
        },
        {
          title: "Read 'c' at 4: write = 0 → store",
          body: "Empty stack: the guard is False again, so `chars[0] = 'c'` and `write = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "b", "b", "a", "c", "a"],
              states: { 0: "found", 4: "active" },
              pointers: [{ name: "read", index: 4 }],
            },
            { kind: "calc", label: "guard: write > 0", left: "0", op: ">", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "write", value: "1 (after store)" }] },
          ],
        },
        {
          title: "Read 'a' at 5: 'c' ≠ 'a' → store",
          body:
            "`write = 1`, compare `chars[0] = 'c'` with `'a'`: different → `chars[1] = 'a'`, `write = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "a", "b", "a", "c", "a"],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "out", 5: "active" },
              pointers: [{ name: "read", index: 5 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "vars", items: [{ name: "write", value: "2 (after store)" }] },
          ],
        },
        {
          title: "Return chars[:2] → 'ca'",
          body:
            "The loop ends. Only the first `write = 2` characters are real: `\"\".join(chars[:2])` = `\"ca\"`. Every character is read once and written at most once - O(n) time with no second buffer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars (final)",
              chars: true,
              values: ["c", "a", "b", "a", "c", "a"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "chars[:2] is the answer; the rest is garbage",
            },
            { kind: "answer", label: "return", value: '"ca"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
