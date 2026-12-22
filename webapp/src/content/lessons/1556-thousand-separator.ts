import type { Lesson } from "../../lib/types";

const digits = ["1", "2", "3", "4"];

export const thousandSeparator: Lesson = {
  question: 1556,
  statement:
    "Given an integer `n`, return it as a string with a dot `.` as the thousands separator - one dot before every group of three digits, counted from the right.",
  example: {
    input: "n = 1234",
    output: '"1.234"',
    explanation: "The four digits split into a leading group of 1 and a group of 3: 1.234.",
  },
  tags: ["String", "Math"],
  approaches: [
    {
      id: "chunk-from-right",
      name: "Chunk from the right",
      tagline: "Repeatedly cut off the last three digits, keep the groups, and join them in reverse.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "s = str(n)",
        "parts = []",
        "while s:",
        "    parts.append(s[-3:])",
        "    s = s[:-3]",
        'return ".".join(reversed(parts))',
      ],
      code: `def thousand_separator(n):
    s = str(n)
    parts = []
    while s:
        parts.append(s[-3:])
        s = s[:-3]
    return ".".join(reversed(parts))`,
      steps: [
        {
          title: "Group from the right",
          body:
            "The separator always groups from the right, so the plan is: cut off the last three digits, save them, and repeat on what remains. `str(n)` gives the digit string and `parts` will collect the groups.\n\nThe final group may be shorter than three digits - that is expected.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: digits },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1234" },
                { name: "parts", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Take the last three: "234"',
          body:
            "`s[-3:]` slices from index 1 to the end - the three rightmost digits, one complete group.\n\nIt is pushed onto `parts`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              window: { from: 1, to: 3 },
              states: { 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "stack",
              label: "parts",
              items: [{ value: "234", state: "active" }],
              topLabel: "newest on top",
            },
          ],
        },
        {
          title: 'Cut them off: s = "1"',
          body:
            "`s[:-3]` keeps only what comes before the saved group: `\"1\"`.\n\nEvery pass removes exactly three characters, so the loop must terminate.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "active", 1: "out", 2: "out", 3: "out" },
              caption: "the saved digits are gone from s",
            },
            { kind: "stack", label: "parts", items: [{ value: "234" }] },
            { kind: "vars", items: [{ name: "s", value: '"1"' }] },
          ],
        },
        {
          title: 'Next group: just "1"',
          body:
            "`s` is still non-empty, so the loop repeats. For a one-character string `s[-3:]` is `\"1\"` - a group does not have to be exactly three digits.\n\n`parts` becomes `[\"234\", \"1\"]`, newest on top.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "active", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "stack",
              label: "parts",
              items: [{ value: "234" }, { value: "1", state: "active" }],
              topLabel: "newest on top",
            },
          ],
        },
        {
          title: "s is empty → stop",
          body:
            "Cutting again leaves `\"\"`, and `while s:` is false for an empty string.\n\n`parts` now holds every group, in reverse order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "stack", label: "parts", items: [{ value: "234" }, { value: "1" }] },
            { kind: "vars", items: [{ name: "s", value: '""' }] },
          ],
        },
        {
          title: 'Join in reverse → "1.234"',
          body:
            "`reversed(parts)` reads the stack top-down - `\"1\"`, then `\"234\"` - and `\".\".join(...)` glues them with dots.\n\nEdge cases fall out for free: `987` is a single group → `\"987\"`, and `0` → `\"0\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "parts",
              items: [
                { value: "234", state: "found" },
                { value: "1", state: "found" },
              ],
              topLabel: "joined last",
            },
            { kind: "answer", label: "return", value: '"1.234"', sub: 'groups: "1" · "234"' },
          ],
        },
      ],
    },
    {
      id: "fixed-groups",
      name: "Fixed groups from the left",
      tagline: "Find where the first group ends, then slice forward in steps of three - no shrinking copies.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s = str(n)",
        "first = len(s) % 3 or 3",
        "parts = [s[:first]]",
        "for i in range(first, len(s), 3):",
        "    parts.append(s[i:i + 3])",
        'return ".".join(parts)',
      ],
      code: `def thousand_separator(n):
    s = str(n)
    first = len(s) % 3 or 3
    parts = [s[:first]]
    for i in range(first, len(s), 3):
        parts.append(s[i:i + 3])
    return ".".join(parts)`,
      steps: [
        {
          title: "Count from the left instead",
          body:
            "Cutting from the right copies the shrinking string again and again. A left-to-right plan avoids that: find where the first group ends, then slice forward in steps of three.\n\n`s = \"1234\"` is four characters long.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: digits },
            { kind: "vars", items: [{ name: "len(s)", value: "4" }] },
          ],
        },
        {
          title: "Leading group size: 4 % 3 = 1",
          body:
            "The first group has `len(s) % 3` digits - the remainder of 4 ÷ 3 is 1. The `or 3` only matters when the remainder is 0: then the whole string is one full group (for example `987`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "first",
              left: "4",
              op: "%",
              right: "3",
              result: "1",
              verdictText: "leading group = 1 digit",
            },
            { kind: "array", label: "s", chars: true, values: digits, states: { 0: "active" } },
          ],
        },
        {
          title: 'First group: s[:1] = "1"',
          body: "Slice the leading group and seed the list with it: `parts = [\"1\"]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "found" },
              caption: "first = 1 → only index 0",
            },
            { kind: "array", label: "parts", values: ["1"], states: { 0: "active" } },
          ],
        },
        {
          title: 'Next group: s[1:4] = "234"',
          body:
            "`i` starts at `first = 1`, so the first loop slice is `s[1:4]` - exactly the remaining three digits. Append it: `parts = [\"1\", \"234\"]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              window: { from: 1, to: 3 },
              states: { 1: "active", 2: "active", 3: "active" },
            },
            { kind: "array", label: "parts", values: ["1", "234"], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 4 → range exhausted",
          body:
            "`range(1, 4, 3)` yields only 1; the next value, 4, is not below `len(s)`, so the loop ends. Every group was sliced exactly once - no string was ever copied in full.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4 → stop" },
                { name: "parts", value: '["1", "234"]' },
              ],
            },
          ],
        },
        {
          title: 'Join → "1.234"',
          body:
            "`\".\".join(parts)` gives `\"1.234\"` - the groups are already in reading order, so nothing has to be reversed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["1", "234"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '"1.234"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "left-to-right-scan",
      name: "Left-to-right scan",
      tagline: "Insert a dot exactly when the number of digits still ahead is a multiple of three.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s = str(n)",
        "result = []",
        "for i, c in enumerate(s):",
        "    if i > 0 and (len(s) - i) % 3 == 0:",
        '        result.append(".")',
        "    result.append(c)",
        'return "".join(result)',
      ],
      code: `def thousand_separator(n):
    s = str(n)
    result = []
    for i, c in enumerate(s):
        if i and (len(s) - i) % 3 == 0:
            result.append(".")
        result.append(c)
    return "".join(result)`,
      steps: [
        {
          title: "Walk the digits once",
          body:
            "A dot belongs before index `i` exactly when the number of digits from `i` to the end is a multiple of three: `(len(s) - i) % 3 == 0`. The `i` part of `if i and ...` skips the very first character, where a leading dot would be wrong.\n\n`result` collects characters and dots in order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: digits },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "4" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0: no dot can happen",
          body:
            "At the first character `i` is 0, so `i > 0` already fails and the modulo is never consulted. `'1'` is appended unchanged: `result = [\"1\"]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "i > 0", value: "False", state: "muted" }],
            },
            { kind: "array", label: "result", chars: true, values: ["1"] },
          ],
        },
        {
          title: "i = 1: three digits to go",
          body:
            "Now count digits from index 1 to the end: `4 - 1 = 3`, and `3 % 3 = 0` - a group boundary.\n\nThe digits `2, 3, 4` are exactly one group, so a dot must go before `2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdictText: "remainder 0 → boundary",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Insert the dot first",
          body:
            "`result.append(\".\")` runs before the digit is appended: `result = [\"1\", \".\"]`.\n\nThe dot separates the completed group from the new one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["1", "."], states: { 1: "active" } },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: 'Append the digit "2"',
          body:
            "Then `result.append(c)` adds the digit itself: `[\"1\", \".\", \"2\"]`.\n\nEvery iteration does the same appends - the dot one is conditional, the digit one never is.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", ".", "2"],
              states: { 2: "active" },
            },
            { kind: "array", label: "s", chars: true, values: digits, states: { 1: "visited" } },
          ],
        },
        {
          title: "i = 2, 3: no more boundaries",
          body:
            "`4 - 2 = 2` and `4 - 3 = 1`; neither is divisible by 3, so `'3'` and `'4'` are appended plainly and the string ends as `\"1.234\"`.\n\nFor `987` the counts 3, 2, 1 also never hit a boundary after index 0 - the result stays `\"987\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", ".", "2", "3", "4"],
            },
          ],
        },
        {
          title: 'Return "1.234"',
          body:
            "Each character was visited once and the output was built with cheap appends - O(n) time, no slicing, no reversing.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: digits,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1.234"', sub: "O(n) · one pass" },
          ],
        },
      ],
    },
  ],
};
