import type { Lesson } from "../../lib/types";

export const makeTheStringGreat: Lesson = {
  question: 1544,
  statement:
    "Given a string `s` of lower and upper case English letters, repeatedly remove adjacent pairs that are the same letter in different cases (`aA` or `Aa`) until none remain. Return the resulting good string - it is guaranteed to be unique.",
  example: {
    input: 's = "leEeetcode"',
    output: '"leetcode"',
    explanation:
      "`E` and the `e` before it are the same letter in different cases, so they cancel and leave `leetcode`.",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force (rescan)",
      tagline: "Delete the first bad pair you see, then start over - until a whole pass finds nothing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while True:",
        "    changed = False",
        "    for i in range(len(s) - 1):",
        "        a, b = s[i], s[i+1]",
        "        if a.lower() == b.lower() and a != b:",
        "            s = s[:i] + s[i+2:]      # drop the pair",
        "            changed = True",
        "            break                   # rescan from the left",
        "    if not changed:",
        "        return s",
      ],
      code: `def make_good(s):
    while True:
        changed = False
        for i in range(len(s) - 1):
            a, b = s[i], s[i + 1]
            if a.lower() == b.lower() and a != b:
                s = s[:i] + s[i + 2:]
                changed = True
                break
        if not changed:
            return s`,
      steps: [
        {
          title: "Start a fresh pass",
          body:
            "The plan is literal: find one bad pair, cut it out, and rescan from the left - because a cut can bring two new characters together.\n\nA pass over `leEeetcode` begins with `changed = False` and `i = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "pass state",
              items: [
                { name: "changed", value: "False" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: l vs e",
          body:
            "Take the first adjacent pair: `a = 'l'`, `b = 'e'`. Lowercased they are still `l` and `e` - different letters - so the condition is false and the scan simply moves on.\n\nNo removal; `i` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "l vs e", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "'l'" },
                { name: "b", value: "'e'" },
                { name: "same letter", value: "no" },
              ],
            },
          ],
        },
        {
          title: "i = 1: e vs E",
          body:
            "Now `a = 'e'`, `b = 'E'`. Both lowercase to `e`, and `'e' != 'E'` - same letter, different case. This is exactly a bad pair, so the if-body runs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "e vs E", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "'e'" },
                { name: "b", value: "'E'" },
                { name: "same letter", value: "yes" },
                { name: "same case", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Cut the pair out",
          body:
            "`s[:1]` is `l` and `s[3:]` is `eetcode`, so the new string is `leetcode` - two characters shorter, and every later index shifts left by 2.\n\nThe two removed cells are crossed out above.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "old s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 2: "out" },
              connectors: [{ from: 1, to: 2, label: "removed", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[:i]", value: "'l'" },
                { name: "s[i+2:]", value: "'eetcode'" },
                { name: "s", value: "'leetcode'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "changed = True",
          body:
            "Flag that this pass did something. At the end of the pass the while-loop reads this flag to decide whether another pass is needed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              caption: "s is now leetcode",
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "new" }] },
          ],
        },
        {
          title: "break → rescan from i = 0",
          body:
            "`break` leaves the for-loop and the while-loop starts a new pass. Restarting matters: once a pair vanishes, its two outer neighbours become adjacent and may now cancel too.\n\nHere no cascade happens - but the algorithm cannot know that in advance.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s (new pass)",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pass", value: "2" },
                { name: "changed", value: "False (reset)" },
              ],
            },
          ],
        },
        {
          title: "i = 1: e vs e",
          body:
            "The first pair `l/e` is fine again. Then `a = 'e'`, `b = 'e'`: same letter, but the case is identical, so `a != b` is false - keep both.\n\nEvery other adjacent pair of `leetcode` is equally harmless.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "e vs e", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "same letter", value: "yes" },
                { name: "same case", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "No change → return",
          body:
            "The for-loop ends with `changed` still `False`, so `if not changed` fires and we return the good string.\n\nBrute force is correct, but every removal triggers a full rescan - at worst O(n²).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
              },
            },
            { kind: "answer", label: "return", value: "leetcode", sub: "no bad pair remains" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack",
      tagline: "Cancel each character against the top of a stack - a bad pair annihilates itself.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        "    if stack and stack[-1].lower() == ch.lower() and stack[-1] != ch:",
        "        stack.pop()            # ch cancels the top",
        "    else:",
        "        stack.append(ch)",
        "return ''.join(stack)",
      ],
      code: `def make_good(s):
    stack = []
    for ch in s:
        if stack and stack[-1].lower() == ch.lower() and stack[-1] != ch:
            stack.pop()
        else:
            stack.append(ch)
    return ''.join(stack)`,
      steps: [
        {
          title: "Stack starts empty",
          body:
            "The stack holds the characters that survived so far. Reading left to right, each new character is compared only with the top - the most recent survivor.\n\nNothing has been read yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "ch = l → push",
          body:
            "The stack is empty, so the `if` is skipped (`stack` alone is already falsy). `l` is appended and becomes the top - and the only - survivor.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "ch = e → l vs e differ",
          body:
            "Compare the top `l` with `e`: they are different letters, so nothing cancels. Push `e`.\n\nThe stack reads `l` at the bottom, `e` on top.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l" }, { value: "e", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "ch = E: compare with top e",
          body:
            "`E` lowercases to `e`, matching the top - but `'e' != 'E'` says the cases differ. Same letter, different case: they annihilate.\n\nThis single condition is the whole problem.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "ch", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "e vs E", tone: "amber" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l" }, { value: "e", state: "compare" }],
              topLabel: "top (to pop)",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "'e'" },
                { name: "ch", value: "'E'" },
                { name: "same letter", value: "yes" },
                { name: "same case", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Pop the e",
          body:
            "`stack.pop()` removes the top. `e` and `E` disappear as a pair, and `l` is exposed as the top again.\n\nA stack is the right shape here: the character that cancels is always the most recent survivor plus the current one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 2: "out" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "ch = e → push",
          body:
            "The next `e` compares with the top `l` - different letters - so it is pushed. The stack is `l, e` again, exactly as it was before the `E`: the cancelled pair left no trace.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l" }, { value: "e", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "ch = e: same case → push",
          body:
            "Top `e`, current `e`: same letter, but `'e' != 'e'` is false - same case does not cancel. Push, and the stack becomes `l, e, e`.\n\nOnly a case flip removes characters; a doubled letter stays.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "l" }, { value: "e" }, { value: "e", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "same letter", value: "yes" },
                { name: "same case", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "t c o d e all push",
          body:
            "Each remaining letter differs from the one below it - `t` vs `e`, `c` vs `t`, `o` vs `c`, `d` vs `o`, `e` vs `d` - so all five are pushed.\n\nFinal stack, bottom to top: `l e e t c o d e`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: {
                1: "out",
                2: "out",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "active",
              },
              pointers: [{ name: "next", index: 9 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "c" },
                { value: "o" },
                { value: "d" },
                { value: "e", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Join → leetcode",
          body:
            "`''.join(stack)` walks the stack bottom to top and concatenates: `leetcode`.\n\nOne pass, one push or pop per character - O(n) time.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "The cascade case",
            text:
              "On `abBAcC` the pairs `bB`, `aA` and `cC` cancel one after another and the stack ends empty - the answer is the empty string.",
          },
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [
                { value: "l", state: "found" },
                { value: "e", state: "found" },
                { value: "e", state: "found" },
                { value: "t", state: "found" },
                { value: "c", state: "found" },
                { value: "o", state: "found" },
                { value: "d", state: "found" },
                { value: "e", state: "found" },
              ],
              topLabel: "top",
            },
            { kind: "answer", label: "return", value: "leetcode", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place",
      name: "In-place stack",
      tagline: "Reuse the string's own buffer: a write pointer keeps the stack, no separate survivor list.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "chars = list(s)",
        "end = 0                       # stack size = write pointer",
        "for ch in s:",
        "    if end > 0 and chars[end-1].lower() == ch.lower() and chars[end-1] != ch:",
        "        end -= 1              # cancel the top",
        "    else:",
        "        chars[end] = ch",
        "        end += 1",
        "return ''.join(chars[:end])",
      ],
      code: `def make_good(s):
    chars = list(s)
    end = 0
    for ch in s:
        if end > 0 and chars[end - 1].lower() == ch.lower() and chars[end - 1] != ch:
            end -= 1
        else:
            chars[end] = ch
            end += 1
    return ''.join(chars[:end])`,
      steps: [
        {
          title: "One buffer, one write pointer",
          body:
            "Rather than a separate stack, reuse a mutable copy of the string: everything left of `end` is the stack, everything from `end` on is scratch. `end` is both the stack size and the next write position.\n\nPython strings are immutable, so `list(s)` is the one unavoidable copy - but no second survivor array is allocated.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              pointers: [{ name: "end", index: 0 }],
              caption: "left of end = stack · right of end = scratch",
            },
            { kind: "vars", items: [{ name: "end", value: "0" }] },
          ],
        },
        {
          title: "ch = l → write at 0",
          body:
            "`end` is 0, so the `if` cannot fire. Write `l` at index 0 and advance `end` to 1 - the stack holds one character.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found" },
              pointers: [{ name: "end", index: 1 }],
            },
          ],
        },
        {
          title: "ch = e: l vs e differ → write",
          body:
            "The top is `chars[0] = 'l'`. It is a different letter from `e`, so write `e` at index 1 and set `end = 2`.\n\nCells 0-1 now hold `le`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "end", index: 2 }],
            },
          ],
        },
        {
          title: "ch = E: compare with top e",
          body:
            "Top is `chars[1] = 'e'`, current is `E`: same letter, different case. Instead of writing, the stack must shrink.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "compare", 2: "active" },
              pointers: [{ name: "end", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "e vs E", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "'e'" },
                { name: "ch", value: "'E'" },
                { name: "same letter", value: "yes" },
                { name: "same case", value: "no" },
              ],
            },
          ],
        },
        {
          title: "end -= 1 → pop",
          body:
            "Decrement `end` to 1. The `e` at index 1 is no longer part of the stack even though the character still sits in the buffer.\n\nNothing is erased - it is simply ignored.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: {
                0: "found",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
              },
              pointers: [{ name: "end", index: 1 }],
              caption: "cells right of end are stale",
            },
          ],
        },
        {
          title: "ch = e → write at 1",
          body:
            "The new `e` compares with the top `chars[0] = 'l'` - different letter - so it is written at index 1, overwriting the stale `e`, and `end` returns to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "E", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "end", index: 2 }],
            },
          ],
        },
        {
          title: "ch = e: same case → write at 2",
          body:
            "Top `e` and current `e` are the same letter in the same case, so no cancel. Write at index 2 and `end = 3`.\n\nStack: `lee`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
              pointers: [{ name: "end", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "same letter", value: "yes" },
                { name: "same case", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "t c o d e all append",
          body:
            "Every remaining letter differs from the one on top, so each is written in turn and `end` reaches 8.\n\nThe buffer now reads `leetcode` followed by two stale cells.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "d", "e"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "muted",
                9: "muted",
              },
              pointers: [{ name: "end", index: 8 }],
              caption: "chars[:8] = leetcode",
            },
          ],
        },
        {
          title: "Join chars[:end] → leetcode",
          body:
            "Only the first `end = 8` cells are the stack. `''.join` of them gives `leetcode`.\n\nSame O(n) time as the stack version, but the survivors live inside the existing buffer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "d", "e"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "out",
                9: "out",
              },
              pointers: [{ name: "end", index: 8 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "leetcode",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
