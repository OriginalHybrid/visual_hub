import type { Lesson } from "../../lib/types";

export const replaceAllDigitsWithCharacters: Lesson = {
  question: 1844,
  statement:
    "You are given a string `s` where even indices hold lowercase letters and odd indices hold digits. For every odd index `i`, replace the digit `s[i]` with `shift(s[i-1], s[i])` - the letter `s[i-1]` advanced by `s[i]` places in the alphabet. Return the resulting string.",
  example: {
    input: 's = "a1c1e1"',
    output: '"abcdef"',
    explanation: "'a' + 1 = 'b', 'c' + 1 = 'd', 'e' + 1 = 'f'.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "alphabet-walk",
      name: "Walk the alphabet",
      tagline: "Take the rule literally: for each digit, step forward one letter at a time.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for i, ch in enumerate(s):",
        "    if i % 2 == 0:",
        "        result.append(ch)",
        "    else:",
        "        c = s[i - 1]",
        "        repeat int(ch) times: c = next letter after c",
        "        result.append(c)",
        'return "".join(result)',
      ],
      code: `def replace_digits(s):
    result = []
    for i, ch in enumerate(s):
        if i % 2 == 0:
            result.append(ch)
        else:
            c = s[i - 1]
            for _ in range(int(ch)):
                c = chr(ord(c) + 1)
            result.append(c)
    return "".join(result)`,
      steps: [
        {
          title: "Only the digits change",
          body:
            "Even indices already hold the letters we keep; odd indices hold one digit each. A digit at index `i` says how many alphabet steps to take from the letter right before it.\n\nSo `a1c1e1` is three little tasks: `a + 1`, `c + 1`, `e + 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "found", 2: "found", 4: "found", 1: "active", 3: "active", 5: "active" },
              caption: "green = letters to keep · blue = digits to replace",
            },
          ],
        },
        {
          title: "i = 0: copy 'a'",
          body:
            "Index 0 is even, so there is nothing to compute - the character goes straight into `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: ["a"], chars: true, states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: 'a' + 1",
          body:
            "Index 1 is odd, so start from the previous character `'a'` and move forward `1` step. `'a'` is 97 in ASCII, and `97 + 1 = 98` is `'b'`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "chr(ord('a') + 1)",
              left: "97",
              op: "+",
              right: "1",
              result: "98",
              verdictText: "chr(98) = 'b'",
            },
            { kind: "array", label: "result", values: ["a", "b"], chars: true, states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 2: copy 'c'",
          body:
            "Next index is even again: `'c'` is appended unchanged. The pattern is always letter, digit, letter, digit...",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "result", values: ["a", "b", "c"], chars: true, states: { 2: "found" } },
          ],
        },
        {
          title: "i = 3: 'c' + 1 = 'd'",
          body:
            "Shift `'c'` by the digit `1`: `99 + 1 = 100`, which is `'d'`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "chr(ord('c') + 1)",
              left: "99",
              op: "+",
              right: "1",
              result: "100",
              verdictText: "chr(100) = 'd'",
            },
            { kind: "array", label: "result", values: ["a", "b", "c", "d"], chars: true, states: { 3: "found" } },
          ],
        },
        {
          title: "i = 4: copy 'e'",
          body:
            "Back to an even index: `'e'` is appended unchanged, exactly like `'a'` and `'c'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "array", label: "result", values: ["a", "b", "c", "d", "e"], chars: true, states: { 4: "found" } },
          ],
        },
        {
          title: "i = 5: 'e' + 1 = 'f'",
          body:
            "The last digit shifts `'e'`: `101 + 1 = 102` is `'f'`. `result` now holds every character in order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "compare", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              label: "chr(ord('e') + 1)",
              left: "101",
              op: "+",
              right: "1",
              result: "102",
              verdictText: "chr(102) = 'f'",
            },
            {
              kind: "array",
              label: "result",
              values: ["a", "b", "c", "d", "e", "f"],
              chars: true,
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Join the pieces",
          body:
            "Joining `result` gives `abcdef`. Every character was visited once, so the walk is linear - and it never relies on anything beyond `ord` and `chr`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["a", "b", "c", "d", "e", "f"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "\"abcdef\"", sub: "each digit shifted its left neighbour" },
          ],
        },
      ],
    },
    {
      id: "pair-walk",
      name: "Walk in pairs",
      tagline: "Step two at a time: each letter and the digit after it form one independent pair.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for i in 0, 2, 4, ...:",
        "    result.append(s[i])",
        "    if i + 1 < len(s):",
        "        result.append(chr(ord(s[i]) + int(s[i + 1])))",
        'return "".join(result)',
      ],
      code: `def replace_digits(s):
    result = []
    for i in range(0, len(s), 2):
        result.append(s[i])
        if i + 1 < len(s):
            result.append(chr(ord(s[i]) + int(s[i + 1])))
    return "".join(result)`,
      steps: [
        {
          title: "Read the string as pairs",
          body:
            "Because letters sit on even indices and digits on odd ones, the string is really `(letter, digit)` pairs: `(a,1) (c,1) (e,1)`. A digit only ever looks at the letter immediately to its left, so each pair is independent.\n\nThe `if` guard keeps the code safe for an odd-length string that ends on a letter.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              connectors: [
                { from: 0, to: 1, label: "a+1", tone: "amber" },
                { from: 2, to: 3, label: "c+1", tone: "amber" },
                { from: 4, to: 5, label: "e+1", tone: "amber" },
              ],
              caption: "each pair is solved on its own",
            },
          ],
        },
        {
          title: "Pair 1: append 'a'",
          body:
            "Take the letter of the pair first - it is always kept as is.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: ["a"], chars: true, states: { 0: "found" } },
          ],
        },
        {
          title: "Pair 1: append 'b'",
          body:
            "Then append the shifted letter: `ord('a') + 1 = 98`, and `chr(98) = 'b'`. One pair done in two appends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "chr(ord('a') + 1)", left: "97", op: "+", right: "1", result: "98", verdictText: "chr(98) = 'b'" },
            { kind: "array", label: "result", values: ["a", "b"], chars: true },
          ],
        },
        {
          title: "Pair 2: 'c' + 1 = 'd'",
          body:
            "`i` jumps to 2. `'c'` is 99, the digit is 1, and `chr(100) = 'd'`. Both characters join `result`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "chr(ord('c') + 1)", left: "99", op: "+", right: "1", result: "100", verdictText: "chr(100) = 'd'" },
            { kind: "array", label: "result", values: ["a", "b", "c", "d"], chars: true, states: { 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Pair 3: 'e' + 1 = 'f'",
          body:
            "Last pair: `101 + 1 = 102`, so `'e'` becomes `'f'`. `i` becomes 6, which is past the end, so the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "compare", 5: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "chr(ord('e') + 1)", left: "101", op: "+", right: "1", result: "102", verdictText: "chr(102) = 'f'" },
            { kind: "array", label: "result", values: ["a", "b", "c", "d", "e", "f"], chars: true },
          ],
        },
        {
          title: "Join the result",
          body:
            "The pair walk visits each character once, so it is `O(n)` time. It reads cleanly and handles a trailing letter without any special case beyond the guard.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["a", "b", "c", "d", "e", "f"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "\"abcdef\"", sub: "O(n) time · O(n) output space" },
          ],
        },
      ],
    },
    {
      id: "in-place",
      name: "In-place running char",
      tagline: "Turn the string into a list and rewrite only the odd cells, using the character on their left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "for i in 1, 3, 5, ...:",
        "    digit = int(chars[i])",
        "    chars[i] = chr(ord(chars[i - 1]) + digit)",
        'return "".join(chars)',
      ],
      code: `def replace_digits(s):
    chars = list(s)
    for i in range(1, len(chars), 2):
        digit = int(chars[i])
        chars[i] = chr(ord(chars[i - 1]) + digit)
    return "".join(chars)`,
      steps: [
        {
          title: "Make the string mutable",
          body:
            "Python strings cannot be written into, so convert to a list of characters once. Every later step edits this list directly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              caption: "the same string, now as a writable list",
            },
          ],
        },
        {
          title: "Visit only the odd indices",
          body:
            "`range(1, len(chars), 2)` produces `1, 3, 5`: exactly the digit positions. Even positions are never touched.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "1", "c", "1", "e", "1"],
              chars: true,
              states: { 1: "active", 3: "active", 5: "active" },
              caption: "i = 1, 3, 5",
            },
          ],
        },
        {
          title: "i = 1: 97 + 1 = 98",
          body:
            "Read the digit, add it to the ASCII code of the character on the left, and write the new character back into the same cell: `chars[1] = chr(ord('a') + 1) = 'b'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "b", "c", "1", "e", "1"],
              chars: true,
              states: { 0: "compare", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "97", op: "+", right: "1", result: "98", verdictText: "chr(98) = 'b'" },
          ],
        },
        {
          title: "i = 3: 99 + 1 = 100",
          body:
            "The previous cell `chars[2]` is still the original `'c'`, because even cells are never modified. `chr(100) = 'd'` overwrites the digit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "b", "c", "d", "e", "1"],
              chars: true,
              states: { 2: "compare", 3: "found", 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "99", op: "+", right: "1", result: "100", verdictText: "chr(100) = 'd'" },
          ],
        },
        {
          title: "i = 5: 101 + 1 = 102",
          body:
            "Last cell: `chr(102) = 'f'`. The list is now `['a','b','c','d','e','f']` - no second buffer was ever needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "b", "c", "d", "e", "f"],
              chars: true,
              states: { 4: "compare", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "101", op: "+", right: "1", result: "102", verdictText: "chr(102) = 'f'" },
          ],
        },
        {
          title: "Join back into a string",
          body:
            "`\"\".join(chars)` glues the characters into `abcdef`. One pass, half as many iterations as a character-by-character loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "b", "c", "d", "e", "f"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "\"abcdef\"", sub: "O(n) time · O(n) space for the list" },
          ],
        },
      ],
    },
  ],
};
