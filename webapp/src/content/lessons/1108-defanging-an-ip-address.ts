import type { Lesson } from "../../lib/types";

const address = ["1", ".", "1", ".", "1", ".", "1"];

export const defangingAnIPAddress: Lesson = {
  question: 1108,
  statement:
    "Given a valid IPv4 `address`, return its defanged version: every `.` is replaced by `[.]`.",
  example: {
    input: 'address = "1.1.1.1"',
    output: '"1[.]1[.]1[.]1"',
    explanation: "Each of the three dots becomes the three-character string [.].",
  },
  tags: ["String"],
  approaches: [
    {
      id: "concatenate",
      name: "Concatenate as you go",
      tagline: "Walk the address and glue each piece onto the result string immediately.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        'result = ""',
        "for ch in address:",
        "    if ch == '.': result += '[.]'",
        "    else: result += ch",
        "return result",
      ],
      code: `def defang(address):
    result = ""
    for ch in address:
        if ch == '.':
            result += "[.]"
        else:
            result += ch
    return result`,
      steps: [
        {
          title: "Start with an empty result",
          body:
            "The most literal solution: read one character at a time and append its defanged form to `result`.\n\nDigits are copied unchanged; dots are replaced by the three characters `[.]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "address", chars: true, values: address },
            { kind: "vars", items: [{ name: "result", value: '""' }] },
          ],
        },
        {
          title: "ch = '1' → not a dot, copy it",
          body:
            "Compare first: `'1' == '.'` is `False`, so the else branch runs and `'1'` is appended.\n\n`result` grows to `\"1\"`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "'1'", op: "==", right: "'.'", result: "False" },
            {
              kind: "array",
              label: "result (pieces)",
              chars: true,
              values: ["1"],
              caption: "just one character so far",
            },
          ],
        },
        {
          title: "ch = '.' → replace with [.]",
          body:
            "Now the comparison is `'.' == '.'` → `True`, so the dot branch appends `[.]` instead of a single dot.\n\nOne input character became three output characters.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "calc",
              left: "'.'",
              op: "==",
              right: "'.'",
              result: "True",
              verdict: "match",
              verdictText: "dot → append [.]",
            },
            { kind: "array", label: "result (pieces)", chars: true, values: ["1", "[.]"] },
          ],
        },
        {
          title: "ch = '1' again → copy",
          body:
            "The next character is a digit again, so the else branch appends it: `result` is now `\"1[.]1\"`.\n\nEvery remaining character takes exactly one of these two branches.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "calc", left: "'1'", op: "==", right: "'.'", result: "False" },
            { kind: "array", label: "result (pieces)", chars: true, values: ["1", "[.]", "1"] },
          ],
        },
        {
          title: "The remaining .1.1 repeats the pattern",
          body:
            "Indexes 3 to 6 alternate dot, digit, dot, digit - so the loop appends `[.]`, `1`, `[.]`, `1`. The final `result` is `\"1[.]1[.]1[.]1\"`.\n\nEach `+=` copies the whole string, which is why this version can degrade to O(n²): on a long address every append re-copies everything built before.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Why not stop here",
            text: "CPython softens the blow, but the algorithm itself is quadratic. Collecting pieces in a list avoids the repeated copying.",
          },
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "result (final pieces)",
              chars: true,
              values: ["1", "[.]", "1", "[.]", "1", "[.]", "1"],
            },
          ],
        },
        {
          title: "Return the built string",
          body: "After the loop the accumulator holds the full defanged address.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "1[.]1[.]1[.]1", sub: 'address = "1.1.1.1"' },
          ],
        },
      ],
    },
    {
      id: "list-join",
      name: "Collect pieces, join once",
      tagline: "Append each piece to a list, then join at the end - no repeated string copying.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parts = []",
        "for ch in address:",
        "    if ch == '.': parts.append('[.]')",
        "    else: parts.append(ch)",
        "return ''.join(parts)",
      ],
      code: `def defang(address):
    parts = []
    for ch in address:
        if ch == '.':
            parts.append("[.]")
        else:
            parts.append(ch)
    return "".join(parts)`,
      steps: [
        {
          title: "Swap the string for a list",
          body:
            "Same branches as before, but instead of `result += ...` we `append` to `parts`. Appending is O(1) - nothing is copied.\n\nThe big join happens only once, at the very end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "address", chars: true, values: address },
            { kind: "array", label: "parts", chars: true, values: [], caption: "empty list" },
          ],
        },
        {
          title: "ch = '1' → append '1'",
          body:
            "`'1' == '.'` is `False`, so `'1'` is appended. `parts = [\"1\"]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "array", label: "parts", chars: true, values: ["1"], states: { 0: "active" } },
          ],
        },
        {
          title: "ch = '.' → append [.]",
          body:
            "`'.' == '.'` is `True`, so the dot branch appends `[.]`. `parts = [\"1\", \"[.]\"]`.\n\nEach entry stays separate - the list grows by one element per input character.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "array",
              label: "parts",
              chars: true,
              values: ["1", "[.]"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "After 1.1 → parts = [1, [.], 1]",
          body:
            "Two characters later the list is `[\"1\", \"[.]\", \"1\"]`. The pattern is clear: seven input characters become seven list entries.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "array",
              label: "parts",
              chars: true,
              values: ["1", "[.]", "1"],
            },
          ],
        },
        {
          title: "Loop done: 7 pieces",
          body:
            "Every character was processed once: `parts = [\"1\", \"[.]\", \"1\", \"[.]\", \"1\", \"[.]\", \"1\"]`.\n\nThe expensive part is over - and it was linear, because appending never copies the earlier pieces.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "parts",
              chars: true,
              values: ["1", "[.]", "1", "[.]", "1", "[.]", "1"],
            },
            { kind: "vars", items: [{ name: "len(parts)", value: "7" }] },
          ],
        },
        {
          title: 'Join once → "1[.]1[.]1[.]1"',
          body:
            "`\"\".join(parts)` walks the list once and builds the final string. Total work: O(n) appends plus one O(n) join.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "1[.]1[.]1[.]1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "replace",
      name: "str.replace",
      tagline: "The whole loop is one library call: replace every dot in a single scan.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "find every '.' in address",
        "replace each one with '[.]'",
        "return the new string",
      ],
      code: `def defang(address):
    return address.replace('.', '[.]')`,
      steps: [
        {
          title: "The whole loop in one method",
          body:
            "`str.replace(old, new)` scans the string and substitutes every occurrence of `old` - exactly what the loop did by hand.\n\nIt returns a **new** string; `address` itself is never modified.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "address", chars: true, values: address },
            {
              kind: "vars",
              items: [
                { name: "call", value: "address.replace('.', '[.]')" },
                { name: "address", value: '"1.1.1.1" unchanged' },
              ],
            },
          ],
        },
        {
          title: "Spot the dots: indexes 1, 3, 5",
          body:
            "Scanning left to right, the dots sit at indexes 1, 3 and 5 - three occurrences to replace.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "address",
              chars: true,
              values: address,
              states: { 1: "found", 3: "found", 5: "found" },
              caption: "3 dots",
            },
          ],
        },
        {
          title: "Each dot expands to [.]",
          body:
            "Every highlighted cell is swapped for the three characters `[.]`, and all other characters are copied through unchanged.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", "[.]", "1", "[.]", "1", "[.]", "1"],
              states: { 1: "found", 3: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the new string",
          body:
            "One pass, one line - the clearest O(n) solution for this problem.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "answer", label: "return", value: "1[.]1[.]1[.]1", sub: "str.replace('.', '[.]')" },
          ],
        },
      ],
    },
  ],
};
