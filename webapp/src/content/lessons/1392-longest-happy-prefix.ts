import type { Lesson } from "../../lib/types";

export const longestHappyPrefix: Lesson = {
  question: 1392,
  statement:
    "A string is a **happy prefix** of `s` if it is a non-empty prefix of `s` that is also a suffix of `s`, and it is not `s` itself. Given `s`, return its longest happy prefix, or `\"\"` if no such prefix exists.",
  example: {
    input: 's = "ababab"',
    output: '"abab"',
    explanation: '"abab" is both a prefix and a suffix of "ababab", and no longer happy prefix exists.',
  },
  tags: ["String", "String Matching", "Rolling Hash"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every length from longest to shortest and compare prefix with suffix.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "for k in range(n - 1, 0, -1):     # longest candidate first",
        "    if s[:k] == s[n-k:]:          # prefix == suffix?",
        "        return s[:k]",
        'return ""',
      ],
      code: `def longest_prefix(s):
    n = len(s)
    for k in range(n - 1, 0, -1):
        if s[:k] == s[n - k:]:
            return s[:k]
    return ""`,
      steps: [
        {
          title: "Longest candidate first: k = 5",
          body:
            "A happy prefix must be shorter than `s`, so the first candidate has length `n - 1 = 5`: compare the prefix `s[:5]` with the suffix `s[1:]`.\n\nTrying the longest length first means the first equality we hit is already the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prefix s[:5]",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
            },
            {
              kind: "array",
              label: "suffix s[1:]",
              chars: true,
              values: ["b", "a", "b", "a", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Compare: ababa vs babab",
          body:
            "The first characters already disagree: the prefix starts with `a`, the suffix starts with `b`. So the two strings cannot be equal and length 5 is rejected.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix s[:5]",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "suffix s[1:]",
              chars: true,
              values: ["b", "a", "b", "a", "b"],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "'ababa'", op: "==", right: "'babab'", result: "False" },
          ],
        },
        {
          title: "Shrink to k = 4",
          body:
            "The loop takes the next shorter length, `k = 4`. The prefix is now `s[:4] = abab` and the suffix is `s[2:] = abab` - one character shorter on each side.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prefix s[:4]",
              chars: true,
              values: ["a", "b", "a", "b"],
            },
            {
              kind: "array",
              label: "suffix s[2:]",
              chars: true,
              values: ["a", "b", "a", "b"],
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Compare: abab vs abab",
          body:
            "Every position agrees: `a = a`, `b = b`, `a = a`, `b = b`. The equality is true.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix s[:4]",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "suffix s[2:]",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "'abab'",
              op: "==",
              right: "'abab'",
              result: "True",
              verdict: "match",
              verdictText: "equal at every position",
            },
          ],
        },
        {
          title: "Return abab",
          body:
            "The equality held, so `return s[:k]` hands back `\"abab\"`.\n\nHad every length failed, the loop would end and line 6 would return the empty string - `s = \"leetcode\"` is such a case.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
              window: { from: 0, to: 3 },
              caption: "the returned slice s[:4]",
            },
            {
              kind: "answer",
              label: "return",
              value: '"abab"',
              sub: "longest prefix that is also a suffix",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Hash the growing prefix and suffix in O(1) per length and keep the longest match.",
      time: "O(n) on average",
      space: "O(1)",
      pseudocode: [
        "MOD, BASE = 10**9 + 7, 26",
        "best = 0;  prefix = suffix = 0;  power = 1",
        "for k in range(n - 1):            # candidate length = k + 1",
        "    prefix = (prefix * BASE + val(s[k])) % MOD",
        "    suffix = (suffix + val(s[n-1-k]) * power) % MOD",
        "    power = power * BASE % MOD",
        "    if prefix == suffix:",
        "        best = k + 1",
        "return s[:best]",
      ],
      code: `def longest_prefix(s):
    MOD, BASE = 10**9 + 7, 26
    n, best = len(s), 0
    prefix = suffix = 0
    power = 1
    for k in range(n - 1):
        prefix = (prefix * BASE + ord(s[k]) - 97) % MOD
        suffix = (suffix + (ord(s[n - 1 - k]) - 97) * power) % MOD
        power = power * BASE % MOD
        if prefix == suffix:
            best = k + 1
    return s[:best]`,
      steps: [
        {
          title: "Hash = a base-26 number",
          body:
            'Read a string as digits in base 26: `"ab"` becomes `0·26 + 1 = 1`. Two windows are equal only if their hashes are equal, and when a window grows by one character the hash updates in O(1).\n\n`MOD` keeps every value small and `power` is `BASE^k`, the weight of the next character added on the right.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "MOD", value: "10^9 + 7" },
                { name: "BASE", value: "26" },
                { name: "best", value: "0" },
                { name: "power", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 0: extend both ends",
          body:
            "The left hash absorbs `s[0] = a`: `0·26 + 0 = 0`. The right hash absorbs `s[5] = b` with weight `power = 1`: `0 + 1·1 = 1`.\n\nLine 5 performs the mirror update for the suffix; line 6 then multiplies `power` by 26.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "active", 5: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0" },
                { name: "suffix", value: "1" },
                { name: "power", value: "1 → 26" },
              ],
            },
          ],
        },
        {
          title: "k = 0: 0 vs 1 → no match",
          body:
            "The hashes disagree, which matches what we know: the 1-character prefix is `a` and the 1-character suffix is `b`. `best` stays 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "≠", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "k = 1: 1 vs 1 → best = 2",
          body:
            "Next iteration: the left hash becomes `0·26 + 1 = 1` (it covers `ab`) and the right hash becomes `1 + 0·26 = 1` (it covers `ab` too). Equal hashes mean the 2-character prefix equals the 2-character suffix, so `best` becomes 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix s[:2]",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "suffix s[4:]",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "best = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 2: 26 vs 677 → no match",
          body:
            "k = 2 compares `aba` with `bab`: the left hash is `1·26 + 0 = 26`, the right hash is `1 + 1·676 = 677` (`power` is now 676). Different, so `best` stays 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix s[:3]",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "compare" },
            },
            {
              kind: "array",
              label: "suffix s[3:]",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "26", op: "≠", right: "677", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "power", value: "676" }] },
          ],
        },
        {
          title: "k = 3: 677 vs 677 → best = 4",
          body:
            "k = 3 compares `abab` with `abab`: the left hash is `26·26 + 1 = 677` and the right hash is `677 + 0·17576 = 677`. Equal, so `best` becomes 4.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix s[:4]",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "suffix s[2:]",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "677",
              op: "==",
              right: "677",
              result: "True",
              verdict: "match",
              verdictText: "best = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "k = 4: 17602 vs 457653 → no match",
          body:
            "Last candidate: `ababa` vs `babab`. The left hash is `677·26 + 0 = 17602`, the right hash is `677 + 1·456976 = 457653`. Not equal, so `best` stays 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix s[:5]",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
            },
            {
              kind: "array",
              label: "suffix s[1:]",
              chars: true,
              values: ["b", "a", "b", "a", "b"],
            },
            { kind: "calc", left: "17602", op: "≠", right: "457653", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return s[:best]",
          body:
            "The loop ends after `n - 1 = 5` iterations. `best = 4` is the longest length whose hashes matched, so return `s[:4] = \"abab\"`.\n\nThe comparison is probabilistic - a collision could lie - but with `MOD = 10^9 + 7` we accept that risk in exchange for O(1) space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "answer",
              label: "return",
              value: '"abab"',
              sub: "O(n) average time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP prefix function",
      tagline: "Build the failure table once: pi[i] is the longest border of s[:i+1], so its last entry is the answer.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pi = [0] * n",
        "j = 0                            # border length so far",
        "for i in range(1, n):",
        "    while j > 0 and s[i] != s[j]:",
        "        j = pi[j - 1]             # fall back to a shorter border",
        "    if s[i] == s[j]:",
        "        j += 1",
        "    pi[i] = j",
        "return s[:pi[-1]]",
      ],
      code: `def longest_prefix(s):
    n = len(s)
    pi = [0] * n
    j = 0
    for i in range(1, n):
        while j > 0 and s[i] != s[j]:
            j = pi[j - 1]
        if s[i] == s[j]:
            j += 1
        pi[i] = j
    return s[:pi[-1]]`,
      steps: [
        {
          title: "pi[i] = longest border",
          body:
            "A **border** of `s[:i+1]` is a prefix of that slice which is also its suffix. `pi[i]` stores the longest border length and `j` always holds the border length of the slice ending one position earlier.\n\nThe final entry `pi[n-1]` is exactly the longest happy prefix - the whole problem is just this table.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
            },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 0, 0, 0, 0],
              caption: "entries start at 0 and are overwritten left to right",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 1: b vs a → mismatch",
          body:
            "`j = 0` means the current border is empty, so the while loop is skipped. Compare `s[1] = b` with `s[0] = a`: different, so `j` stays 0 and `pi[1] = 0`.\n\nIf `j` had been positive, line 6 would have shrunk the border to `pi[j-1]` before retrying.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 0, 0, 0, 0],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "i = 2: a vs a → match",
          body:
            "`s[2] = a` equals `s[0] = a`, so the border grows: `j` becomes 1. Record `pi[2] = 1` - the slice `aba` has border `a`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 0, label: "a = a", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "border grows to 1",
            },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 1, 0, 0, 0],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: b vs b → pi[3] = 2",
          body:
            "`s[3] = b` equals `s[1] = b`, the next character of the border `ab`. So `j` grows to 2 and `pi[3] = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 1: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 1, label: "b = b", tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 1, 2, 0, 0],
              states: { 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 4: a vs a → pi[4] = 3",
          body:
            "The border `aba` extends again: `s[4] = a` matches `s[2] = a`, so `j = 3` and `pi[4] = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 2: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 2, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 1, 2, 3, 0],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 5: b vs b → pi[5] = 4",
          body:
            "Same story one last time: `s[5] = b` matches `s[3] = b`, so `j = 4` and `pi[5] = 4`. The table is complete.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 3: "compare", 5: "active" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 3, label: "b = b", tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 1, 2, 3, 4],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return s[:pi[-1]] = abab",
          body:
            "`pi[-1] = 4`, so return the first 4 characters: `\"abab\"`.\n\nWhy is this O(n)? `j` grows by at most 1 per iteration and every fallback strictly decreases it - so the while loop runs O(n) times in total across the whole scan.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pi",
              values: [0, 0, 1, 2, 3, 4],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "pi[-1] = 4 → answer length",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "answer",
              label: "return",
              value: '"abab"',
              sub: "O(n) time · O(n) space · no collision risk",
            },
          ],
        },
      ],
    },
  ],
};
