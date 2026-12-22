import type { Lesson } from "../../lib/types";

export const replaceAllQuestionMarks: Lesson = {
  question: 1576,
  statement:
    "Given a string `s` made of lowercase English letters and `'?'`, replace every `'?'` with a letter so that no two adjacent characters are equal. Fixed letters cannot change, and a valid answer always exists. Return any valid string.",
  example: {
    input: 's = "?zs"',
    output: '"azs"',
    explanation:
      "The only '?' sits at index 0: 'a' differs from the following 'z', so \"azs\" is valid. 25 letters would work there - only 'z' is forbidden because it would create \"zzs\".",
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every way to fill the blanks and keep the first string with no equal neighbours.",
      time: "O(26^k · n)",
      space: "O(n)",
      pseudocode: [
        "spots = indexes where s[i] == '?'",
        "for combo in every 26^k letter combination:",
        "    t = s with combo placed at spots",
        "    if all adjacent pairs of t differ:",
        "        return t",
      ],
      code: `import itertools
import string

def modify_string(s):
    spots = [i for i, ch in enumerate(s) if ch == '?']
    options = itertools.product(string.ascii_lowercase, repeat=len(spots))
    for combo in options:
        t = list(s)
        for i, c in zip(spots, combo):
            t[i] = c
        if all(t[i] != t[i + 1] for i in range(len(t) - 1)):
            return ''.join(t)`,
      steps: [
        {
          title: "Find the blanks",
          body:
            "`?zs` has one `'?'`, at index 0, so `spots = [0]`. Each blank can take any of the 26 letters, which gives 26^1 = **26 candidate strings**.\n\nThe plan is the most literal one possible: build every candidate and test it, until one survives.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["?", "z", "s"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "spots", value: "[0]" },
                { name: "candidates", value: "26^1 = 26" },
              ],
            },
          ],
        },
        {
          title: "Candidate 1: 'a'",
          body:
            "The product iterator starts with `('a',)` - the first letter for the first blank. Writing it into the copy gives `t = ['a', 'z', 's']`.\n\nNothing is decided yet: the candidate still has to pass a full check.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "combo", value: "('a',)" }] },
          ],
        },
        {
          title: "Check pair 0-1: a vs z",
          body:
            "The check walks every adjacent pair. First pair: `t[0] = 'a'` against `t[1] = 'z'`.\n\n`'a' != 'z'`, so this pair is fine.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "a ≠ z", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "t[0]", value: "a" },
                { name: "t[1]", value: "z" },
                { name: "equal?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check pair 1-2: z vs s",
          body:
            "Second pair: `t[1] = 'z'` against `t[2] = 's'`.\n\n`'z' != 's'` as well, so the candidate has no equal neighbours at all.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "z", "s"],
              chars: true,
              states: { 1: "compare", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "z ≠ s", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "t[1]", value: "z" },
                { name: "t[2]", value: "s" },
                { name: "equal?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All pairs differ - accept",
          body:
            "Both pairs passed, so `all(...)` is `True` for this candidate and the `if` fires.\n\nOn `?zs` the very first candidate wins. On a string like `??` it would not: `\"aa\"` fails and the iterator would move on to `\"ab\"`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "ok", tone: "mint" },
                { from: 1, to: 2, label: "ok", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "valid", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return azs",
          body:
            "The first valid candidate is returned immediately.\n\nIn the worst case - many blanks and late rejections - this explores up to 26^k candidates, each checked in O(n).",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '"azs"', sub: "first candidate with no equal neighbours" },
          ],
        },
      ],
    },
    {
      id: "greedy-alphabet",
      name: "Greedy over a-z",
      tagline: "Fix blanks left to right with the first letter of the alphabet that avoids both neighbours.",
      time: "O(26n) = O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "for i in range(n):",
        "    if chars[i] != '?': continue",
        "    for c in 'a'..'z':",
        "        if c differs from both neighbours:",
        "            chars[i] = c",
        "            break",
        "return ''.join(chars)",
      ],
      code: `def modify_string(s):
    chars = list(s)
    n = len(chars)
    for i in range(n):
        if chars[i] != '?':
            continue
        for c in 'abcdefghijklmnopqrstuvwxyz':
            ok = (i == 0 or chars[i - 1] != c) and (i == n - 1 or chars[i + 1] != c)
            if ok:
                chars[i] = c
                break
    return ''.join(chars)`,
      steps: [
        {
          title: "Scan left to right",
          body:
            "Work on a mutable list of characters and fix the blanks in order. When index `i` is processed, everything to its left is already final.\n\n`chars = ['?', 'z', 's']`, so only index 0 actually needs a letter.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "chars", values: ["?", "z", "s"], chars: true },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "i = 0 holds '?'",
          body:
            "`chars[0]` is `'?'`, so the `continue` is skipped and the inner loop starts hunting for a letter.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["?", "z", "s"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Try c = 'a'",
          body:
            "`i == 0`, so there is no left neighbour and the left half of `ok` is automatically true. The right neighbour is `'z'`, and `'z' != 'a'` - so the right half is true as well.\n\nBoth conditions hold for the very first letter.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["?", "z", "s"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "a vs z", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'a'" },
                { name: "left ok", value: "True (i = 0)" },
                { name: "right ok", value: "'z' ≠ 'a' → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Accept: chars[0] = 'a'",
          body:
            "`ok` is true, so the blank is filled and `break` leaves the letter loop: `chars = ['a', 'z', 's']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 1 and i = 2 are letters",
          body:
            "Both remaining characters are already letters, so each iteration hits `continue` immediately - nothing is modified.\n\nThe scan ends with no more blanks.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Join → azs",
          body:
            "The loop is over, so the characters are joined back into a string: `\"azs\"`.\n\nEvery blank was resolved with at most 26 letter comparisons.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '"azs"', sub: "no two neighbours are equal" },
          ],
        },
      ],
    },
    {
      id: "greedy-three-letters",
      name: "Greedy with a, b, c",
      tagline: "Two neighbours forbid at most two letters - so a, b or c always has a survivor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "for i in range(n):",
        "    if chars[i] != '?': continue",
        "    for c in ('a', 'b', 'c'):",
        "        if c differs from both neighbours:",
        "            chars[i] = c",
        "            break",
        "return ''.join(chars)",
      ],
      code: `def modify_string(s):
    chars = list(s)
    n = len(chars)
    for i in range(n):
        if chars[i] != '?':
            continue
        for c in 'abc':
            ok = (i == 0 or chars[i - 1] != c) and (i == n - 1 or chars[i + 1] != c)
            if ok:
                chars[i] = c
                break
    return ''.join(chars)`,
      steps: [
        {
          title: "Only three letters to try",
          body:
            "A blank has at most two neighbours, so at most **two letters** are forbidden there. Among `'a'`, `'b'` and `'c'` at least one is therefore always allowed - the other 23 letters are never needed.\n\nSame left-to-right scan, smaller alphabet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "chars", values: ["?", "z", "s"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "forbidden", value: "at most 2" },
                { name: "candidates", value: "a, b, c" },
              ],
            },
          ],
        },
        {
          title: "i = 0 holds '?'",
          body: "Index 0 is a blank, so the letter loop begins.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["?", "z", "s"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Forbidden letters: only z",
          body:
            "The left neighbour does not exist and the right one is `'z'`, so `'z'` is the only letter index 0 must avoid.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "neighbours of i = 0",
              entries: [
                { key: "left", value: "none", state: "muted" },
                { key: "right", value: "z", state: "active" },
              ],
            },
          ],
        },
        {
          title: "c = 'a' is allowed",
          body:
            "`'a'` is not the left neighbour (there is none) and not the right neighbour (`'z' != 'a'`), so the condition is true.\n\nHad `'a'` been forbidden, `'b'` would be tried next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["?", "z", "s"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "a ≠ z", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'a'" },
                { name: "c != left?", value: "yes (none)" },
                { name: "c != right?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "chars[0] = 'a'",
          body: "The letter is written and the loop breaks: `chars = ['a', 'z', 's']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Skip the fixed letters",
          body:
            "Indices 1 and 2 hold `'z'` and `'s'`, so both iterations `continue` without touching anything.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["a", "z", "s"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Join → azs",
          body:
            "`''.join(chars)` gives `\"azs\"`. Each blank costs at most three comparisons, so the whole scan is O(n).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"azs"',
              sub: "one pass · at most 3 letters per blank",
            },
          ],
        },
      ],
    },
  ],
};
