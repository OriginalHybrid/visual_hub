import type { Lesson } from "../../lib/types";

export const repeatedSubstringPattern: Lesson = {
  question: 459,
  statement:
    "Given a string `s`, return `true` if it can be built by repeating one of its own substrings, and `false` otherwise. The repeated piece must tile `s` exactly - at least two copies, no leftover characters.",
  example: {
    input: 's = "abab"',
    output: "true",
    explanation: '"ab" repeated twice is "abab". For "aba" no piece tiles it, so the answer is false.',
  },
  tags: ["String", "String Matching"],
  approaches: [
    {
      id: "try-every-divisor",
      name: "Try every divisor length",
      tagline: "The repeated piece must be a prefix whose length divides n - test each candidate by rebuilding the string.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "for size from 1 to n // 2:",
        "    if n % size != 0: continue    # only divisors can tile",
        "    piece = s[:size]",
        "    if piece * (n // size) == s:",
        "        return True",
        "return False",
      ],
      code: `def repeated_substring_pattern(s):
    n = len(s)
    for size in range(1, n // 2 + 1):
        if n % size:                  # must tile evenly
            continue
        piece = s[:size]
        if piece * (n // size) == s:
            return True
    return False`,
      steps: [
        {
          title: "Only a prefix can be the pattern",
          body:
            "If `s` is `piece` repeated, then `piece` must be a prefix of `s`, and its length must divide `n`. So only lengths `1..n//2` need trying - anything longer cannot appear twice.\n\nWith `s = \"abab\"`, `n = 4`, so sizes 1 and 2 are the only candidates.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "sizes to try", value: "1, 2" },
              ],
            },
            { kind: "calc", label: "n // 2", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "size = 1: 4 % 1 = 0",
          body:
            "First candidate: a single character. Before slicing anything, run the divisibility test - `4 % 1 = 0`, so length 1 tiles `s` evenly and deserves a real check.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "n % size",
              left: "4",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → size 1 is allowed",
            },
          ],
        },
        {
          title: '"a" repeated 4 times is not s',
          body:
            '`piece = s[:1] = "a"`. Repeating it `n // size = 4` times gives `"aaaa"`, which is not `"abab"` - so size 1 is rejected and the loop moves on.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "piece * (n // size)",
              left: '"a"',
              op: "×",
              right: "4",
              result: '"aaaa"',
              verdictText: '"aaaa" ≠ "abab" → reject',
            },
          ],
        },
        {
          title: "size = 2: 4 % 2 = 0",
          body:
            "Next candidate: half the string. `4 % 2 = 0`, so length 2 can tile `s` as well - check it the same way.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "n % size",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → size 2 is allowed",
            },
          ],
        },
        {
          title: '"ab" repeated twice equals s',
          body:
            '`piece = s[:2] = "ab"`, repeated `4 // 2 = 2` times: `"ab" + "ab" = "abab"`. That is exactly `s`, so the first matching size wins immediately.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "piece * (n // size)",
              left: '"ab"',
              op: "×",
              right: "2",
              result: '"abab"',
              verdict: "match",
              verdictText: "equals s → return True",
            },
          ],
        },
        {
          title: "Return True",
          body:
            'The loop returns `True` at the first size that rebuilds `s`. For contrast, `s = "aba"`: `n = 3`, only size 1 is tried, `"a" × 3 = "aaa" ≠ "aba"`, so the loop ends and returns `False`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: '"ab" × 2 = "abab"' },
          ],
        },
      ],
    },
    {
      id: "double-and-cut",
      name: "Double and cut (s + s)",
      tagline: "s is a repetition exactly when it appears inside (s + s) after removing the first and last character.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "middle = (s + s)[1:-1]",
        "if s in middle:",
        "    return True",
        "return False",
      ],
      code: `def repeated_substring_pattern(s):
    middle = (s + s)[1:-1]
    return s in middle`,
      steps: [
        {
          title: "Double the string",
          body:
            "Every rotation of a periodic string appears inside `s + s`. For `s = \"abab\"`, doubling gives `\"abababab\"` - the pattern restarts at index 2 and again at index 4.\n\nIf `s` is `piece` repeated, then a shifted copy of `s` is hidden one character after the original.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b", "a", "b"],
            },
            {
              kind: "calc",
              label: "s + s",
              left: '"abab"',
              op: "+",
              right: '"abab"',
              result: '"abababab"',
            },
          ],
        },
        {
          title: "Every shift lives in s + s",
          body:
            'The doubled string contains `s` starting at many offsets - here at 0, 2 and 4. If `s` is periodic, one of the *shifted* copies equals `s` itself: `"abab"` at offset 2 is the same word.\n\nSo the question becomes: does `s` occur somewhere after the first character?',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "active", 3: "active", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 2, label: "copy 2", tone: "mint" },
                { from: 2, to: 4, label: "copy 3", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "matches at", value: "0, 2, 4" }] },
          ],
        },
        {
          title: "Drop the first and last character",
          body:
            'Cut the outermost characters: `(s + s)[1:-1] = "bababa"`. The cut matters - without it, the original `s` at offset 0 would always match and every string would look periodic.\n\nWhat remains contains exactly the shifted copies of `s`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "(s + s)[1:-1]",
              chars: true,
              values: ["b", "a", "b", "a", "b", "a"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              caption: "characters 1..6 of \"abababab\"",
            },
            { kind: "vars", items: [{ name: "middle", value: '"bababa"' }] },
          ],
        },
        {
          title: 'Offset 0: "baba" vs "abab"',
          body:
            'Slide a window of length 4 over `"bababa"` and compare with `s`. At offset 0 the window is `"baba"` - the very first characters `b` and `a` already differ, so this alignment cannot match.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "middle",
              chars: true,
              values: ["b", "a", "b", "a", "b", "a"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "calc",
              left: '"baba"',
              op: "==",
              right: '"abab"',
              result: "False",
              verdictText: "mismatch → slide one position right",
            },
          ],
        },
        {
          title: 'Offset 1: "abab" matches',
          body:
            'Shift the window one position: `"abab"` - all four characters equal `s`. The search `s in middle` succeeds at index 1, exactly where the pattern would start its second copy.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "middle",
              chars: true,
              values: ["b", "a", "b", "a", "b", "a"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              window: { from: 1, to: 4 },
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: '"abab"',
              op: "==",
              right: '"abab"',
              result: "True",
              verdict: "match",
              verdictText: "found inside the middle",
            },
          ],
        },
        {
          title: "Return True",
          body:
            'A match means `s` lines up with a shifted copy of itself, which is exactly what a repeated pattern allows - return `True`.\n\nFor `s = "aba"`: `(s + s)[1:-1] = "baab"` and `"aba"` is not inside it, so the same one-liner returns `False`.',
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: 'match at index 1 of "bababa"' },
          ],
        },
      ],
    },
    {
      id: "kmp-prefix",
      name: "KMP prefix table",
      tagline: "Build the longest-border table once: a full string with a big border is exactly a repetition.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "lps = [0] * n",
        "j = 0",
        "for i from 1 to n-1:",
        "    while j > 0 and s[i] != s[j]:",
        "        j = lps[j - 1]",
        "    if s[i] == s[j]:",
        "        j += 1",
        "    lps[i] = j",
        "border = lps[n - 1]",
        "if border > 0 and n % (n - border) == 0:",
        "    return True",
        "return False",
      ],
      code: `def repeated_substring_pattern(s):
    n = len(s)
    lps = [0] * n
    j = 0
    for i in range(1, n):
        while j > 0 and s[i] != s[j]:
            j = lps[j - 1]
        if s[i] == s[j]:
            j += 1
        lps[i] = j
    border = lps[-1]
    return border > 0 and n % (n - border) == 0`,
      steps: [
        {
          title: "lps[i] = longest border",
          body:
            "`lps[i]` is the length of the longest proper prefix of `s[:i+1]` that is also a suffix of it - the longest **border**. A repeated string always has a big border: `\"abab\"` starts and ends with `\"ab\"`.\n\nFill the table left to right, keeping `j` = border length of the prefix that ends at `i - 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "a", "b"] },
            {
              kind: "array",
              label: "lps",
              values: ["?", "?", "?", "?"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'b' vs 'a' → mismatch",
          body:
            "Compare `s[1] = 'b'` with `s[j] = s[0] = 'a'`. They differ, and `j = 0` so the while loop cannot fall back further: `j` stays 0 and `lps[1] = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "'a' vs 'b'", tone: "amber" }],
            },
            {
              kind: "array",
              label: "lps",
              values: [0, "?", "?", "?"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "s[1] vs s[0]", value: "'b' ≠ 'a'" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 'a' matches s[0]",
          body:
            "Now `s[2] = 'a'` equals `s[0] = 'a'`, so the border grows: `j = 0 + 1 = 1`. Record `lps[2] = 1` - the prefix `\"a\"` is also a suffix of `\"aba\"`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "match", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "j grows",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "border of s[:3] is 1",
            },
            { kind: "array", label: "lps", values: [0, 0, 1, "?"] },
          ],
        },
        {
          title: "i = 3: 'b' matches s[1]",
          body:
            "`s[3] = 'b'` equals `s[1] = 'b'`, so `j = 1 + 1 = 2` and `lps[3] = 2`. The whole string `\"abab\"` has border `\"ab\"`.\n\nIf the characters had differed while `j > 0`, the while loop would fall back with `j = lps[j - 1]` instead of starting over.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 1: "compare", 3: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "match", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "j grows",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "border of s[:4] is 2",
            },
            { kind: "array", label: "lps", values: [0, 0, 1, 2] },
          ],
        },
        {
          title: "border = lps[-1] = 2",
          body:
            "The last entry describes the whole string: `border = 2`, because the prefix `\"ab\"` is also the suffix `\"ab\"`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 2, label: "prefix", tone: "mint" },
                { from: 1, to: 3, label: "suffix", tone: "amber" },
              ],
            },
            { kind: "array", label: "lps", values: [0, 0, 1, 2], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "border", value: "2", state: "found" }] },
          ],
        },
        {
          title: "The period is n − border = 2",
          body:
            "If `s` is a repetition, its repeating unit has length `n - border`: removing the border leaves the period. Here `4 - 2 = 2`, so the only possible piece length is 2.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "candidate period", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "border", value: "2" },
                { name: "period", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "4 % 2 = 0 → return True",
          body:
            'The period must tile the string exactly: `4 % 2 = 0`. Both guards pass - `border > 0` and the divisibility check - so return `True`.\n\nFor `"aba"`: `lps = [0, 0, 1]`, border 1, period `3 - 1 = 2`, and `3 % 2 = 1` - not a repetition, return `False`.',
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "n % period",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "period 2 tiles 4 → True",
            },
            { kind: "answer", label: "return", value: "True", sub: "border 2, period 2" },
          ],
        },
      ],
    },
  ],
};
