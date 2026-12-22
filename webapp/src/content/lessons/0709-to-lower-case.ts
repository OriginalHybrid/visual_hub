import type { Lesson } from "../../lib/types";

export const toLowerCase: Lesson = {
  question: 709,
  statement:
    "Given a string `s`, return the string after replacing every uppercase letter with the same lowercase letter. Non-letter characters - digits, spaces and punctuation - stay exactly as they are.",
  example: {
    input: 's = "Hello"',
    output: '"hello"',
    explanation: "H becomes h; e, l, l and o are already lowercase and stay unchanged.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "alphabet-scan",
      name: "Scan the alphabet",
      tagline: "For each character, search the 26 uppercase letters and swap in the matching lowercase one.",
      time: "O(26·n) = O(n)",
      space: "O(n)",
      pseudocode: [
        'upper = "A..Z", lower = "a..z"',
        "out = []",
        "for c in s:",
        "    for i in 0..25:",
        "        if c == upper[i]:",
        "            c = lower[i]",
        "            break",
        "    out.append(c)",
        'return "".join(out)',
      ],
      code: `def to_lower_case(s):
    upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    lower = "abcdefghijklmnopqrstuvwxyz"
    out = []
    for c in s:
        for i in range(26):
            if c == upper[i]:
                c = lower[i]
                break
        out.append(c)
    return "".join(out)`,
      steps: [
        {
          title: "Start: out = [], first char H",
          body:
            "We walk `s` left to right and build the result in `out`. Each character is looked up in `upper`; if it is found at position `i`, the answer is `lower[i]` - the two tables are aligned index by index.\n\nFirst character: 'H'.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "vars", items: [{ name: "out", value: "[]" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "Compare H with upper[0] = A",
          body:
            "The inner loop asks one question per index: is the character equal to `upper[i]`?\n\nAt `i = 0` that is 'H' vs 'A' - not equal, so nothing is swapped and `i` advances to 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "upper",
              chars: true,
              values: ["A", "B", "C", "D", "E", "F", "G", "H"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'H'" },
                { name: "upper[0]", value: "'A'" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 7: H matches → c = h",
          body:
            "Seven misses later the scan reaches `i = 7`, where `upper[7] = 'H'` equals the character. Now the swap runs: `c = lower[7] = 'h'`, and `break` exits the inner loop.\n\nEvery cell before 7 was compared and rejected; only index 7 matched.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "upper",
              chars: true,
              values: ["A", "B", "C", "D", "E", "F", "G", "H"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "found" },
              pointers: [{ name: "i", index: 7, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper[7]", value: "'H'" },
                { name: "lower[7]", value: "'h'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append h → out = [h]",
          body:
            "After the inner loop ends, `out.append(c)` stores 'h'. The outer loop then moves on to the next character, 'e'.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "found" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "array", label: "out", chars: true, values: ["h"] },
          ],
        },
        {
          title: "e: all 26 comparisons miss",
          body:
            "'e' is already lowercase, so none of the 26 uppercase letters equals it. The inner loop runs to completion - no `break`, no swap.\n\nThat is the hidden cost: 26 comparisons for a character that needed none.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "array",
              label: "upper",
              chars: true,
              values: ["A", "B", "C", "D", "E", "F", "G", "H"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              caption: "A..Z: 26 comparisons, 0 matches",
            },
            { kind: "vars", items: [{ name: "matches", value: "0" }] },
          ],
        },
        {
          title: "l, l, o are kept too",
          body:
            "Each of them misses the table as well, so `c` is appended unchanged. `out` now holds the full result: ['h', 'e', 'l', 'l', 'o'].",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "out", chars: true, values: ["h", "e", "l", "l", "o"] },
          ],
        },
        {
          title: "Join → hello",
          body:
            "`\"\".join(out)` glues the characters into the final string. Correct - but the alphabet scan wastes up to 26 comparisons per character.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "hello", sub: "same letters, lowercase" }],
        },
      ],
    },
    {
      id: "ord-arithmetic",
      name: "ord arithmetic",
      tagline: "The alphabet mapping is a constant offset: every uppercase code is 32 below its lowercase twin.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "out = []",
        "for c in s:",
        "    if 'A' <= c <= 'Z':",
        "        out.append(chr(ord(c) + 32))",
        "    else:",
        "        out.append(c)",
        'return "".join(out)',
      ],
      code: `def to_lower_case(s):
    out = []
    for c in s:
        if 'A' <= c <= 'Z':
            out.append(chr(ord(c) + 32))
        else:
            out.append(c)
    return "".join(out)`,
      steps: [
        {
          title: "The gap is always 32",
          body:
            "In ASCII the letters are contiguous per case: 'A' = 65 ... 'Z' = 90 and 'a' = 97 ... 'z' = 122. So every uppercase letter sits exactly `97 - 65 = 32` below its lowercase twin.\n\nConverting is pure arithmetic - but only for A-Z.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "ASCII codes",
              entries: [
                { key: "'A'", value: "65" },
                { key: "'Z'", value: "90" },
                { key: "'a'", value: "97" },
                { key: "'z'", value: "122" },
              ],
            },
            { kind: "calc", label: "the offset", left: "97", op: "−", right: "65", result: "32" },
          ],
        },
        {
          title: "c = H → code 72",
          body:
            "`ord(c)` gives the numeric code of the character. For 'H' that is 72.\n\nCompute the code first - the range check in the next step needs it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'H'" },
                { name: "ord(c)", value: "72" },
              ],
            },
          ],
        },
        {
          title: "72 is inside 65..90 → uppercase",
          body:
            "Compare the code with the uppercase range: `65 <= 72 <= 90` is true, so 'H' takes the `if` branch.\n\nA lowercase letter like 'e' = 101 would fail this test - that is exactly how the code tells the cases apart.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "'A'", value: "65" },
                { name: "'Z'", value: "90" },
                { name: "65 ≤ 72 ≤ 90", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "72 + 32 = 104 → chr → h",
          body:
            "Add the offset: `72 + 32 = 104`. `chr(104)` turns the code back into a character - 'h' - which is appended to `out`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "72", op: "+", right: "32", result: "104" },
            {
              kind: "vars",
              items: [
                { name: "chr(104)", value: "'h'", state: "new" },
                { name: "out", value: "['h']" },
              ],
            },
          ],
        },
        {
          title: "e → 101, outside the range → keep",
          body:
            "Next character 'e': `ord('e') = 101`. Since `101 > 90`, the condition fails and the `else` branch appends the character unchanged.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ord('e')", value: "101" },
                { name: "101 ≤ 90", value: "false", state: "muted" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["h", "e"] },
          ],
        },
        {
          title: "l, l, o all stay",
          body:
            "Their codes are 108, 108 and 111 - all above 90 - so each is appended as-is. Only uppercase letters ever change.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "out", chars: true, values: ["h", "e", "l", "l", "o"] },
            {
              kind: "vars",
              items: [
                { name: "ord('l')", value: "108" },
                { name: "ord('o')", value: "111" },
              ],
            },
          ],
        },
        {
          title: "Join → hello",
          body:
            "One pass over the string, one comparison (and at most one addition) per character: O(n) time and O(1) extra space beyond the output.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "hello", sub: "O(n) · O(1) extra space" }],
        },
      ],
    },
    {
      id: "builtin-lower",
      name: "Built-in str.lower()",
      tagline: "Python's Unicode-aware lower() in C: the practical winner, hiding all the table work.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["return s.lower()"],
      code: `def to_lower_case(s):
    return s.lower()`,
      steps: [
        {
          title: "One call does everything",
          body:
            "`str.lower()` returns a new string with every uppercase letter lowercased. Input 'Hello', goal: 'hello'.\n\nThe next steps open the box and see what it really handles.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "call", value: "lower('Hello')" }] },
          ],
        },
        {
          title: "H → h, the rest already lowercase",
          body:
            "It walks the string once: 'H' has a lowercase form 'h'; 'e', 'l' and 'o' are already lowercase and come back unchanged.\n\nSo the result for this input is 'hello'.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "case table",
              entries: [
                { key: "'H'", value: "'h'", state: "found" },
                { key: "'e'", value: "'e'" },
                { key: "'l'", value: "'l'" },
                { key: "'o'", value: "'o'" },
              ],
            },
          ],
        },
        {
          title: "It is Unicode, not ASCII arithmetic",
          body:
            "`lower()` does not add 32. It consults Unicode's case data, so other scripts work too: 'Ä' → 'ä', 'Ł' → 'ł' (321 → 322, an offset of 1), and Greek 'Σ' becomes 'σ' or final 'ς' depending on position.\n\nA hand-rolled `+ 32` loop would leave all of those unchanged.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "Unicode examples",
              entries: [
                { key: "'Ä' (196)", value: "'ä' (228)" },
                { key: "'Ł' (321)", value: "'ł' (322)" },
                { key: "'Σ' (931)", value: "'σ' or 'ς'" },
              ],
            },
          ],
        },
        {
          title: "Length can even change",
          body:
            "'İ' (U+0130) is one code point, but its lowercase is 'i' followed by a combining dot above - two code points.\n\nThat is why `lower()` returns a brand-new string instead of editing in place.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len('İ')", value: "1" },
                { name: "len('i̇')", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "lower() is not casefold()",
          body:
            "For case-insensitive comparison Python offers `casefold()` instead: 'ß'.lower() is still 'ß', but 'ß'.casefold() is 'ss'.\n\nHere `lower()` is exactly the requested operation - just don't confuse the two.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "ß (U+00DF)",
              entries: [
                { key: "'ß'.lower()", value: "'ß'" },
                { key: "'ß'.casefold()", value: "'ss'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Cost: O(n), in C",
          body:
            "One pass, one table lookup per code point, implemented in C - far faster than a Python loop and correct for every script.\n\nThat makes it the practical winner, even though it hides all the work.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "answer", label: "return", value: "hello", sub: "O(n) · Unicode-correct" }],
        },
      ],
    },
  ],
};
