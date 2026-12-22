import type { Lesson } from "../../lib/types";

export const performStringShifts: Lesson = {
  question: 1427,
  statement:
    "You are given a string `s` of lowercase English letters and a matrix `shift`, where `shift[i] = [direction, amount]`. `direction = 0` shifts `s` left by `amount` characters, `direction = 1` shifts it right. Apply every shift in order and return the final string.",
  example: {
    input: 's = "abc", shift = [[0,1],[1,2]]',
    output: '"cab"',
    explanation: '[0,1] shifts left by 1: "abc" → "bca". [1,2] shifts right by 2: "bca" → "cab".',
  },
  tags: ["String", "Array", "Math"],
  approaches: [
    {
      id: "unit-rotations",
      name: "One character at a time",
      tagline: "Treat every shift as `amount` single-character rotations and just do them.",
      time: "O(n · total amount)",
      space: "O(n)",
      pseudocode: [
        "for direction, amount in shift:",
        "    repeat amount times:",
        "        if direction == 0: move first char to the end",
        "        else:              move last char to the front",
        "return s",
      ],
      code: `def string_shift(s, shift):
    for direction, amount in shift:
        for _ in range(amount):
            if direction == 0:          # left: first char -> end
                s = s[1:] + s[:1]
            else:                       # right: last char -> front
                s = s[-1:] + s[:-1]
    return s`,
      steps: [
        {
          title: "Three letters, three unit moves",
          body:
            "Each row of `shift` is `[direction, amount]`: `0` rotates left, `1` rotates right. For `\"abc\"` with `[[0,1],[1,2]]` that is 1 left move plus 2 right moves - three single-character rotations in total.\n\nThe literal solution performs exactly those rotations, one character at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", values: ["a", "b", "c"], chars: true },
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              caption: "each row = [direction, amount]",
            },
            {
              kind: "vars",
              items: [
                { name: "direction 0", value: "left" },
                { name: "direction 1", value: "right" },
                { name: "unit moves", value: "1 + 2 = 3" },
              ],
            },
          ],
        },
        {
          title: "Left 1: a moves to the end",
          body:
            "`direction == 0`, so one unit is `s = s[1:] + s[:1]` - drop the first character and append it.\n\n`\"abc\"` becomes `\"bca\"`. The moving `a` is highlighted before and after.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s before",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "to the end", tone: "amber" }],
            },
            {
              kind: "array",
              label: "s after",
              values: ["b", "c", "a"],
              chars: true,
              states: { 2: "found" },
              caption: "a landed at index 2",
            },
            {
              kind: "vars",
              items: [
                { name: "s[1:]", value: "bc" },
                { name: "s[:1]", value: "a" },
              ],
            },
          ],
        },
        {
          title: "Right 1: a bounces back",
          body:
            "The second row is `[1, 2]`, so the next two units go right: `s = s[-1:] + s[:-1]` moves the last character to the front.\n\n`\"bca\"` becomes `\"abc\"` - the `a` we just pushed to the end is pulled right back.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s before",
              values: ["b", "c", "a"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "last", index: 2 }],
              connectors: [{ from: 2, to: 0, label: "to the front", tone: "amber" }],
            },
            {
              kind: "array",
              label: "s after",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "s[-1:]", value: "a" },
                { name: "s[:-1]", value: "bc" },
              ],
            },
          ],
        },
        {
          title: "Right 1 again: c to the front",
          body:
            "`amount = 2` had one unit left, so the same line runs once more.\n\n`\"abc\"` becomes `\"cab\"`. The second shift is now fully consumed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s before",
              values: ["a", "b", "c"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "last", index: 2 }],
              connectors: [{ from: 2, to: 0, label: "to the front", tone: "amber" }],
            },
            {
              kind: "array",
              label: "s after",
              values: ["c", "a", "b"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "units done", value: "3 / 3" }] },
          ],
        },
        {
          title: "Final string",
          body:
            "After 1 left rotation and 2 right rotations, `s = \"cab\"` - the expected output.\n\nEvery unit copies the whole string, so the cost is O(n · total amount). A shift of 100 on a 100-letter string already does 10,000 character moves.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"cab"', sub: "1 left + 2 right unit rotations" },
          ],
        },
      ],
    },
    {
      id: "slice-per-shift",
      name: "One slice per shift",
      tagline: "Compute the rotation index for a whole shift and apply it with a single slice.",
      time: "O(l · n)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "for direction, amount in shift:",
        "    k = amount % n",
        "    if direction == 1: k = (n - k) % n    # right k = left n - k",
        "    s = s[k:] + s[:k]",
        "return s",
      ],
      code: `def string_shift(s, shift):
    n = len(s)
    for direction, amount in shift:
        k = amount % n
        if direction == 1:              # right k = left n - k
            k = (n - k) % n
        s = s[k:] + s[:k]
    return s`,
      steps: [
        {
          title: "One slice per shift",
          body:
            "A left rotation by `k` is a single slice: `s[k:] + s[:k]` puts the first `k` characters after the rest.\n\nInstead of `amount` unit moves, compute `k` for the whole shift and apply it once. The length `n = 3` stays fixed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", values: ["a", "b", "c"], chars: true },
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              caption: "each row = [direction, amount]",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "k = 1 % 3 = 1",
          body:
            "First shift `[0, 1]`: `amount = 1`. Rotating by `n` or more wraps around, so reduce first: `k = amount % n = 1 % 3 = 1`.\n\n`direction == 0` means left, so `k` is already the left rotation we need.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "k = amount % n", left: "1", op: "%", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "0 → left" },
                { name: "k", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "s[1:] + s[:1] = bca",
          body:
            "Split and swap: `s[1:] = \"bc\"` is the tail, `s[:1] = \"a\"` is the part that wraps. Concatenated: `\"bc\" + \"a\" = \"bca\"`.\n\nExactly what one unit-left move produced before - but any `k` works in one shot.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active", 1: "compare", 2: "compare" },
              caption: "active = s[:1] wraps to the end · compare = s[1:] stays in front",
            },
            {
              kind: "vars",
              items: [
                { name: "s[1:]", value: "bc" },
                { name: "s[:1]", value: "a" },
                { name: "result", value: "bca", state: "new" },
              ],
            },
            { kind: "array", label: "s after", values: ["b", "c", "a"], chars: true, states: { 2: "found" } },
          ],
        },
        {
          title: "Right 2 becomes left 1",
          body:
            "Second shift `[1, 2]`: `k = 2 % 3 = 2`, but `direction == 1` means right. A right rotation by `k` is a left rotation by `n - k`: `3 - 2 = 1`.\n\nThe extra `% n` guards the case `k = 0`, where `n - k` would be `n`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "k = 2 % 3", left: "2", op: "%", right: "3", result: "2" },
            { kind: "calc", label: "right k → left", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "2 → 1", state: "active" }] },
          ],
        },
        {
          title: "s[1:] + s[:1] = cab",
          body:
            "On `\"bca\"`: `s[1:] = \"ca\"` and `s[:1] = \"b\"`, so the rotation gives `\"cab\"`.\n\nBoth shifts are applied, each with one slice.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "c", "a"],
              chars: true,
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "s[1:]", value: "ca" },
                { name: "s[:1]", value: "b" },
                { name: "result", value: "cab", state: "new" },
              ],
            },
            { kind: "array", label: "s after", values: ["c", "a", "b"], chars: true, states: { 2: "found" } },
          ],
        },
        {
          title: "Same answer, fewer copies",
          body:
            "The final string is `\"cab\"`. Each shift now costs one O(n) slice instead of O(amount · n) unit moves.\n\nStill, the string is rebuilt for every row of `shift`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"cab"', sub: "one O(n) slice per shift" },
          ],
        },
      ],
    },
    {
      id: "net-shift",
      name: "Net shift counter",
      tagline: "Add left shifts, subtract right shifts, reduce once, rotate once.",
      time: "O(n + l)",
      space: "O(n)",
      pseudocode: [
        "left = 0",
        "for direction, amount in shift:",
        "    if direction == 0:",
        "        left += amount",
        "    else:",
        "        left -= amount",
        "left %= len(s)",
        "return s[left:] + s[:left]",
      ],
      code: `def string_shift(s, shift):
    left = 0
    for direction, amount in shift:
        if direction == 0:
            left += amount
        else:
            left -= amount
    left %= len(s)
    return s[left:] + s[:left]`,
      steps: [
        {
          title: "Only the net shift matters",
          body:
            "Left and right cancel: a left shift by `a` followed by a right shift by `b` is just a left shift by `a - b`. So track one integer, `left`, and let each row add or subtract.\n\nNo string is touched until the very end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              caption: "direction 0 adds, direction 1 subtracts",
            },
            { kind: "vars", label: "net", items: [{ name: "left", value: "0" }] },
          ],
        },
        {
          title: "Left 1 → left = 1",
          body: "Row `[0, 1]`: direction 0 adds its amount. `left = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "left += amount", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", label: "net", items: [{ name: "left", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Right 2 → left − 2",
          body:
            "Row `[1, 2]`: direction 1 subtracts. `left = 1 - 2 = -1`.\n\nA negative counter simply means the net rotation is to the right - the sign is allowed to be anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "shift",
              rows: [
                [0, 1],
                [1, 2],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "left -= amount", left: "1", op: "−", right: "2", result: "-1" },
            { kind: "vars", label: "net", items: [{ name: "left", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "Wrap: −1 % 3 = 2",
          body:
            "Rotations repeat every `n` characters, so only `left % n` matters. Python's `%` always lands in `0..n-1`: `-1 % 3 = 2`.\n\nA left shift by 2 is the same as a right shift by 1 on three letters - the negative counter folded back into one rotation.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why Python's modulo is safe here",
            text: "In Python -1 % 3 is 2, not -1: the result keeps the sign of the divisor. That is exactly the rotation index we need, with no extra if.",
          },
          visual: [
            { kind: "calc", label: "left %= n", left: "-1", op: "%", right: "3", result: "2" },
            { kind: "vars", label: "net", items: [{ name: "left", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Cut at 2 and swap",
          body:
            "One rotation by 2: `s[2:] = \"c\"` goes first, `s[:2] = \"ab\"` follows.\n\n`\"c\" + \"ab\" = \"cab\"`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "active" },
              caption: "active = s[2:] moves to the front",
            },
            {
              kind: "vars",
              items: [
                { name: "s[2:]", value: "c" },
                { name: "s[:2]", value: "ab" },
                { name: "result", value: "cab", state: "new" },
              ],
            },
          ],
        },
        {
          title: "One pass over the shifts",
          body:
            "The final string is `\"cab\"`. Every row was read once and the string was rebuilt once: O(n + l) time.\n\nHuge amounts cost nothing extra - they only change the integer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"cab"', sub: "net left shift = 2 → one rotation" },
          ],
        },
      ],
    },
  ],
};
