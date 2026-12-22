import type { Lesson } from "../../lib/types";

export const palindromePartitioningIV: Lesson = {
  question: 1745,
  statement:
    "Given a string `s`, return `true` if it can be split into three non-empty palindromic substrings, and `false` otherwise.",
  example: {
    input: 's = "abcbdd"',
    output: "true",
    explanation: '"a" | "bcb" | "dd" - all three parts read the same forwards and backwards.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force cuts",
      tagline: "Try every pair of cuts and reverse-check the three parts.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for i in 1 .. n-2:               # first cut",
        "    for j in i+1 .. n-1:         # second cut",
        "        a, b, c = s[:i], s[i:j], s[j:]",
        "        if a == a[::-1] and b == b[::-1] and c == c[::-1]:",
        "            return True",
        "return False",
      ],
      code: `def checkPartitioning(s):
    n = len(s)
    for i in range(1, n - 1):
        for j in range(i + 1, n):
            a, b, c = s[:i], s[i:j], s[j:]
            if a == a[::-1] and b == b[::-1] and c == c[::-1]:
                return True
    return False`,
      steps: [
        {
          title: "Two cuts make three parts",
          body:
            "A split is fixed by two cut positions: `i` ends the first part and `j` ends the second, giving `s[:i]`, `s[i:j]`, `s[j:]`. All three must be non-empty, so `i` runs 1..n-2 and `j` runs `i+1`..n-1.\n\nFor `n = 6` that is 10 cut pairs - try them all.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "cut pairs", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i=1, j=2: a | b | cbdd",
          body:
            "First pair: the parts are `\"a\"`, `\"b\"` and `\"cbdd\"`. Single characters are always palindromes; the last part is checked against its reverse.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "\"a\"", state: "found" },
                { name: "b", value: "\"b\"", state: "found" },
                { name: "c", value: "\"cbdd\"", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Compare "cbdd" with "ddbc"',
          body:
            "The reverse check walks the part from both ends: `c` against `d` already differs, so `\"cbdd\"` is not a palindrome and this pair is rejected.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted", 4: "muted", 5: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 2, to: 5 },
              connectors: [{ from: 2, to: 5, label: "c ≠ d", tone: "muted" }],
            },
            { kind: "calc", left: "\"cbdd\"", op: "vs", right: "\"ddbc\"", result: "mismatch (c ≠ d)" },
          ],
        },
        {
          title: "i=1, j=3: a | bc | bdd",
          body:
            "Move `j` right: the middle becomes `\"bc\"` and the tail `\"bdd\"`. Comparing `\"bc\"` with `\"cb\"` fails immediately, so reject again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "b ≠ c", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "\"a\"", state: "found" },
                { name: "b", value: "\"bc\"", state: "muted" },
                { name: "c", value: "\"bdd\"", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i=1, j=4: a | bcb | dd",
          body:
            "Now `j` moves to 4: `\"a\"`, `\"bcb\"` (b = b, c in the middle) and `\"dd\"` are all palindromes. The `if` is true and the function returns immediately.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              connectors: [
                { from: 1, to: 3, label: "b = b", tone: "mint" },
                { from: 4, to: 5, label: "d = d", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The first successful pair returns `True`; if every pair failed we would fall through to `False`.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text: "O(n²) cut pairs and each palindrome check compares up to O(n) characters - O(n³) overall. For n = 2000 that is billions of comparisons.",
          },
          visual: [
            { kind: "answer", label: "return", value: "true", sub: '"a" | "bcb" | "dd"' },
          ],
        },
      ],
    },
    {
      id: "palindrome-dp",
      name: "Palindrome DP",
      tagline: "Precompute every palindromic substring once, then each cut pair is two table reads.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "pal = n x n table of False",
        "for i from n-1 down to 0:",
        "    for j from i to n-1:",
        "        pal[i][j] = s[i] == s[j] and (j-i < 2 or pal[i+1][j-1])",
        "for i in 1 .. n-2:",
        "    if not pal[0][i-1]: continue",
        "    for j in i+1 .. n-1:",
        "        if pal[i][j-1] and pal[j][n-1]:",
        "            return True",
        "return False",
      ],
      code: `def checkPartitioning(s):
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            if s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1]):
                pal[i][j] = True
    for i in range(1, n - 1):
        if not pal[0][i - 1]:
            continue
        for j in range(i + 1, n):
            if pal[i][j - 1] and pal[j][n - 1]:
                return True
    return False`,
      steps: [
        {
          title: "pal[i][j]: is s[i..j] a palindrome?",
          body:
            "A 6×6 boolean table. `pal[i][j]` is true when `s[i..j]` reads the same both ways. Fill it from the bottom-right backwards, so the inside `pal[i+1][j-1]` is already known when a cell needs it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
              ],
              caption: "rows and columns are indexes of s",
            },
          ],
        },
        {
          title: "i=5: 'd' is a palindrome",
          body:
            "`s[5] == s[5]` and the length is 1 (`j - i < 2`), so `pal[5][5] = True` without any inside lookup.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "5,5": "found" },
            },
          ],
        },
        {
          title: "i=4: 'd' and 'dd'",
          body:
            "`pal[4][4]` is one character → true. `pal[4][5]`: `s[4] == s[5] = 'd'` and the length is 2, so it is true without looking inside either.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "4,4": "found", "4,5": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "s[4]", value: "d" },
                { name: "s[5]", value: "d", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i=3 and i=2: single characters",
          body:
            "Rows 3 and 2 are filled the same way: `'b'` and `'c'` are palindromes, everything longer that starts there (`'bd'`, `'cb'`, ...) is not.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "2,2": "found", "3,3": "found" },
            },
          ],
        },
        {
          title: "i=1, j=3: 'bcb' reuses 'c'",
          body:
            "The ends match (`b == b`), so the answer is exactly the inside cell: `pal[2][2]`, which is `'c'` → true. This is why the table is filled backwards - the inner cell was already computed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·", "·", "·", "·"],
                ["·", "T", "F", "T", "·", "·"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "1,3": "active", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "s[1]", value: "b" },
                { name: "s[3]", value: "b" },
                { name: "pal[2][2]", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cut scan: i = 1, first part 'a'",
          body:
            "The table is complete. Now test the cuts: `pal[0][i-1] = pal[0][0] = 'a'` is true, so the first part is a palindrome and we continue with this `i`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F", "F", "F", "F"],
                ["·", "T", "F", "T", "F", "F"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "j=2: middle ok, tail fails",
          body:
            "`pal[1][1] = 'b'` is a palindrome, but the tail `pal[2][5] = 'cbdd'` is not → try the next `j`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F", "F", "F", "F"],
                ["·", "T", "F", "T", "F", "F"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "1,1": "found", "2,5": "muted" },
            },
          ],
        },
        {
          title: "j=3: 'bc' is not a palindrome",
          body: "`pal[1][2]` is false, so this `j` fails before the tail is even checked.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [{ name: "j", index: 3, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F", "F", "F", "F"],
                ["·", "T", "F", "T", "F", "F"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "1,2": "out" },
            },
          ],
        },
        {
          title: "j=4: both checks pass",
          body:
            "`pal[1][3] = 'bcb'` and `pal[4][5] = 'dd'` are both true - together with `'a'` that is a valid three-way split.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F", "F", "F", "F"],
                ["·", "T", "F", "T", "F", "F"],
                ["·", "·", "T", "F", "F", "F"],
                ["·", "·", "·", "T", "F", "F"],
                ["·", "·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "·", "T"],
              ],
              states: { "1,3": "found", "4,5": "found" },
            },
          ],
        },
        {
          title: "Return True - O(n²)",
          body:
            "The table is n² cells filled in O(1) each, and the cut scan is at most n² checks - O(n²) time. The price is the O(n²) table; the next approach keeps the same speed with linear memory.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "expand-middle",
      name: "Expand around the middle",
      tagline: "Flag palindromic prefixes and suffixes, then grow every possible middle palindrome.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pre[k] = s[:k] is a palindrome",
        "suf[k] = s[k:] is a palindrome",
        "for center in 0 .. 2n-2:",
        "    lo, hi = center // 2, center // 2 + center % 2",
        "    while lo >= 0 and hi < n and s[lo] == s[hi]:",
        "        if pre[lo] and suf[hi + 1]: return True",
        "        lo, hi = lo - 1, hi + 1",
        "return False",
      ],
      code: `def checkPartitioning(s):
    n = len(s)
    pre = [False] * (n + 1)
    suf = [False] * (n + 1)
    for k in range(1, n):
        pre[k] = s[:k] == s[:k][::-1]
        suf[n - k] = s[n - k:] == s[n - k:][::-1]
    for center in range(2 * n - 1):
        lo, hi = center // 2, center // 2 + center % 2
        while lo >= 0 and hi < n and s[lo] == s[hi]:
            if pre[lo] and suf[hi + 1]:
                return True
            lo -= 1
            hi += 1
    return False`,
      steps: [
        {
          title: "Flag palindromic prefixes",
          body:
            "A valid split is `A | B | C` with all three palindromes. Instead of trying every middle, expand outward from every possible center of `B` - each expansion is automatically a palindrome.\n\nFirst precompute `pre[k]`: is `s[:k]` a palindrome? `pre[1] = 'a'` is true, `pre[2] = 'ab'` is not, and `pre[0]` stays false because the first part may not be empty.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
            },
            {
              kind: "array",
              label: "pre",
              values: ["F", "T", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "pre[k]: s[:k] is a palindrome",
            },
          ],
        },
        {
          title: "Flag palindromic suffixes",
          body:
            "The same from the right: `suf[k]` is true when `s[k:]` is a palindrome. Only `suf[4] = 'dd'` and `suf[5] = 'd'` qualify, and `suf[6]` stays false because the last part may not be empty.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
            },
            {
              kind: "array",
              label: "suf",
              values: ["F", "F", "F", "F", "T", "T", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "suf[k]: s[k:] is a palindrome",
            },
          ],
        },
        {
          title: "Center 0: 'a'",
          body:
            "`lo = hi = 0`. The sides check `pre[0]`, which is false - an empty first part is not allowed - so this middle cannot work.\n\nExpand anyway: `lo` becomes -1 and the loop stops.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "pre[0]", value: "false", state: "muted" },
                { name: "suf[1]", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Center 1: 'ab' - ends differ",
          body:
            "Even center between indexes 0 and 1: `lo = 0, hi = 1`. `s[0] = 'a'` and `s[1] = 'b'` differ, so the while loop never runs - there is no palindrome here at all.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Center 2: 'b', then 'abc'",
          body:
            "`lo = hi = 1` gives `'b'`: `pre[1]` is true but `suf[2]` is false (`'cbdd'`), so no split yet.\n\nExpanding gives `lo = 0, hi = 2` = `'abc'`: `'a'` vs `'c'` mismatch, stop.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "pre[1]", value: "true", state: "found" },
                { name: "suf[2]", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Center 4: 'c' grows into 'bcb'",
          body:
            "`lo = hi = 2` is `'c'`; `pre[2]` is false, so keep expanding. Now `lo = 1, hi = 3`: `s[1] == s[3] = 'b'`, so `'bcb'` is a palindrome - and this time `pre[1]` and `suf[4]` are both true.\n\nThat means `'a' | 'bcb' | 'dd'` exists.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "b", "d", "d"],
              states: { 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              connectors: [{ from: 1, to: 3, label: "b = b", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pre[1]", value: "true", state: "found" },
                { name: "suf[4]", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True - O(n) space",
          body:
            "`pre[lo] and suf[hi + 1]` holds, so return true. There are 2n-1 centers and each expands at most n steps → O(n²) time, the same as the DP, but the only structures are two arrays of length n+1 → O(n) space.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
