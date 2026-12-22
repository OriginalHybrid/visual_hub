import type { Lesson } from "../../lib/types";

export const reverseOnlyLetters: Lesson = {
  question: 917,
  statement:
    "Given a string `s`, reverse it but only the letters: every English letter (lowercase or uppercase) is reversed, while every non-letter stays exactly where it is. Return the resulting string.",
  example: {
    input: 's = "ab-cd"',
    output: '"dc-ba"',
    explanation: "The letters a, b, c, d reverse to d, c, b, a, while the '-' at index 2 keeps its place.",
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "collect-refill",
      name: "Collect + refill",
      tagline: "Pull out every letter, reverse that list, then walk the string again putting letters back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "letters = [ch for ch in s if ch.isalpha()]",
        "letters.reverse()",
        "result = []",
        "i = 0",
        "for ch in s:",
        "    if ch.isalpha():",
        "        result.append(letters[i]); i += 1",
        "    else:",
        "        result.append(ch)",
        "return \"\".join(result)",
      ],
      code: `def reverse_only_letters(s):
    letters = [ch for ch in s if ch.isalpha()]
    letters.reverse()
    result = []
    i = 0
    for ch in s:
        if ch.isalpha():
            result.append(letters[i])
            i += 1
        else:
            result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "Collect the letters",
          body:
            "First pass: keep only the letters of `s = \"ab-cd\"` → `['a','b','c','d']`. The `-` is skipped because `isalpha()` is False for it.\n\nThe array below marks which cells survive the filter.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "-", "c", "d"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "array", label: "letters", chars: true, values: ["a", "b", "c", "d"], caption: "letters only, original order" },
          ],
        },
        {
          title: "Reverse the letters",
          body:
            "`letters.reverse()` turns `['a','b','c','d']` into `['d','c','b','a']`. This is exactly the order the letters must appear in the final string.\n\nNow the second pass refills the letter positions left to right from this reversed list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "letters (reversed)", chars: true, values: ["d", "c", "b", "a"], states: { 0: "active", 1: "active", 2: "active", 3: "active" }, caption: "the old last letter is now first" },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "ch = “a” → take “d”",
          body:
            "Walk `s` with a pointer `i` into the reversed letters. `s[0] = 'a'` is a letter, so take `letters[0] = 'd'`, append it, and bump `i` to 1.\n\nThe result already looks like the final string: `\"d\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "active" } },
            { kind: "array", label: "letters", chars: true, values: ["d", "c", "b", "a"], states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "vars", items: [{ name: "ch", value: "'a'" }, { name: "i", value: "0 → 1", state: "active" }] },
            { kind: "array", label: "result", chars: true, values: ["d"], caption: "built left to right" },
          ],
        },
        {
          title: "ch = “b” → take “c”",
          body:
            "`s[1] = 'b'` is a letter → `letters[1] = 'c'` is appended and `i` becomes 2.\n\n`result` is now `\"dc\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "letters", chars: true, values: ["d", "c", "b", "a"], states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" } },
            { kind: "vars", items: [{ name: "ch", value: "'b'" }, { name: "i", value: "1 → 2", state: "active" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c"] },
          ],
        },
        {
          title: "ch = “-” is not a letter → keep it",
          body:
            "`s[2] = '-'` fails `isalpha()`, so the else branch appends the character unchanged and `i` stays at 2.\n\nThe dash never consumes a letter from the reversed list.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "array", label: "letters", chars: true, values: ["d", "c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" } },
            { kind: "vars", items: [{ name: "ch", value: "'-'" }, { name: "isalpha", value: "False", state: "muted" }, { name: "i", value: "2" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-"] },
          ],
        },
        {
          title: "ch = “c” → take “b”",
          body:
            "Back to a letter: `letters[2] = 'b'` is appended, `i` becomes 3.\n\n`result` = `\"dc-b\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "array", label: "letters", chars: true, values: ["d", "c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" } },
            { kind: "vars", items: [{ name: "ch", value: "'c'" }, { name: "i", value: "2 → 3", state: "active" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-", "b"] },
          ],
        },
        {
          title: "ch = “d” → take “a”",
          body:
            "The last letter consumes the last reversed letter: `letters[3] = 'a'`.\n\nAll four letters have been placed and the dash stayed at index 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" } },
            { kind: "array", label: "letters", chars: true, values: ["d", "c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "vars", items: [{ name: "ch", value: "'d'" }, { name: "i", value: "3 → 4", state: "active" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-", "b", "a"] },
          ],
        },
        {
          title: "Join and return",
          body:
            "`\"\".join(result)` = `\"dc-ba\"`. Two linear passes plus one reverse - O(n) time and O(n) space for the letters and the result.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '"dc-ba"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "letter-stack",
      name: "Letter stack",
      tagline: "Push every letter on a stack - pop() hands them back in reverse order for free.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "letters = [ch for ch in s if ch.isalpha()]",
        "result = []",
        "for ch in s:",
        "    if ch.isalpha():",
        "        result.append(letters.pop())",
        "    else:",
        "        result.append(ch)",
        "return \"\".join(result)",
      ],
      code: `def reverse_only_letters(s):
    letters = [ch for ch in s if ch.isalpha()]
    result = []
    for ch in s:
        if ch.isalpha():
            result.append(letters.pop())
        else:
            result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "Load the letters onto a stack",
          body:
            "A stack pops the **last** letter first - exactly the reversed order we need. Push every letter of `s` in order: bottom `a`, top `d`.\n\nNo separate `reverse()` call: `pop()` does the reversing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "stack",
              label: "letters",
              items: [{ value: "a" }, { value: "b" }, { value: "c" }, { value: "d", state: "active" }],
              topLabel: "top · pop() takes d",
            },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "ch = “a” → pop “d”",
          body:
            "`s[0] = 'a'` is a letter, so `letters.pop()` removes the top `d` and appends it to the result. The stack shrinks to `a, b, c`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "a" }, { value: "b" }, { value: "c", state: "active" }], topLabel: "top · pop() takes c" },
            { kind: "vars", items: [{ name: "ch", value: "'a'" }, { name: "pop()", value: "'d'", state: "found" }] },
            { kind: "array", label: "result", chars: true, values: ["d"] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "active" } },
          ],
        },
        {
          title: "ch = “b” → pop “c”",
          body:
            "Another letter → pop the new top `c`. The stack is now `a, b` and `result` is `\"dc\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "a" }, { value: "b", state: "active" }], topLabel: "top · pop() takes b" },
            { kind: "vars", items: [{ name: "ch", value: "'b'" }, { name: "pop()", value: "'c'", state: "found" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c"] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "ch = “-” → keep it",
          body:
            "Not a letter → **no pop**. The dash is appended as-is and the stack is untouched.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "a" }, { value: "b" }], topLabel: "top · unchanged" },
            { kind: "vars", items: [{ name: "ch", value: "'-'" }, { name: "isalpha", value: "False", state: "muted" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-"] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "ch = “c” → pop “b”",
          body:
            "`s[3] = 'c'` is a letter, so pop `b`. Stack: `a`. Result: `\"dc-b\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [{ value: "a", state: "active" }], topLabel: "top · pop() takes a" },
            { kind: "vars", items: [{ name: "ch", value: "'c'" }, { name: "pop()", value: "'b'", state: "found" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-", "b"] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
          ],
        },
        {
          title: "ch = “d” → pop “a”",
          body:
            "The last letter empties the stack: pop `a`, append it.\n\nEvery letter was pushed once and popped once - O(n) total.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "letters", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "ch", value: "'d'" }, { name: "pop()", value: "'a'", state: "found" }] },
            { kind: "array", label: "result", chars: true, values: ["d", "c", "-", "b", "a"] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "-", "c", "d"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" } },
          ],
        },
        {
          title: "Join and return",
          body:
            "`\"\".join(result)` = `\"dc-ba\"`. The stack approach is the classic trick for \"reverse something\" problems - but it still stores every letter.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: '"dc-ba"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk from both ends, skip non-letters, swap the letters in place - no extra list of letters.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "chars = list(s)",
        "left, right = 0, len(s) - 1",
        "while left < right:",
        "    if not chars[left].isalpha(): left += 1",
        "    elif not chars[right].isalpha(): right -= 1",
        "    else: swap; left += 1; right -= 1",
        "return \"\".join(chars)",
      ],
      code: `def reverse_only_letters(s):
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        if not chars[left].isalpha():
            left += 1
        elif not chars[right].isalpha():
            right -= 1
        else:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1
    return "".join(chars)`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "Work on a mutable list `['a','b','-','c','d']`. `left` starts at 0 and `right` at 4 - the outermost pair is `a` and `d`.\n\nOnly letters will ever be swapped; the pointers are responsible for skipping everything else.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "-", "c", "d"],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "4" }] },
          ],
        },
        {
          title: "Check both ends: “a” ✓, “d” ✓",
          body:
            "Before touching anything, test each end: `chars[left].isalpha()` is True for `a`, and `chars[right].isalpha()` is True for `d`.\n\nNeither skip branch fires, so the swap branch is next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "-", "c", "d"],
              states: { 0: "compare", 4: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              label: "isalpha checks",
              items: [
                { name: "chars[left] = 'a'", value: "True", state: "found" },
                { name: "chars[right] = 'd'", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Swap “a” and “d”",
          body:
            "Both ends are letters → swap them, then move both pointers inward: `left = 1`, `right = 3`.\n\n`chars` is now `['d','b','-','c','a']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "b", "-", "c", "a"],
              states: { 0: "found", 4: "found" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 4, label: "swap", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "active" }, { name: "right", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Next pair: “b” ✓, “c” ✓",
          body:
            "`chars[1] = 'b'` and `chars[3] = 'c'` are both letters, so no pointer needs to skip anything this round.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "b", "-", "c", "a"],
              states: { 1: "compare", 3: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              label: "isalpha checks",
              items: [
                { name: "chars[left] = 'b'", value: "True", state: "found" },
                { name: "chars[right] = 'c'", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Swap “b” and “c”",
          body:
            "Swap → `['d','c','-','b','a']`, then `left = 2` and `right = 2`.\n\nThe pointers have crossed into the dash.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "c", "-", "b", "a"],
              states: { 1: "found", 3: "found" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 3, label: "swap", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "active" }, { name: "right", value: "2", state: "active" }] },
          ],
        },
        {
          title: "left == right → stop",
          body:
            "The while condition is `left < right`, and `2 < 2` is False - the loop ends. The `-` at index 2 was never examined: it could never be swapped anyway.\n\nEvery letter was swapped exactly once, in pairs from the outside in.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "c", "-", "b", "a"],
              states: { 2: "active" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "while condition", left: "2", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "Join and return",
          body:
            "`\"\".join(chars)` = `\"dc-ba\"`. Each character is visited at most once and only the output list is allocated - the optimal O(n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: '"dc-ba"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
