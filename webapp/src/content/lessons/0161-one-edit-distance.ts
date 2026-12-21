import type { Lesson } from "../../lib/types";

export const oneEditDistance: Lesson = {
  question: 161,
  statement:
    "Given two strings `s` and `t`, return `true` if they are exactly **one edit distance** apart. One edit is inserting, deleting or replacing exactly one character. Otherwise return `false`.",
  example: {
    input: 's = "ab", t = "acb"',
    output: "true",
    explanation: "Insert 'c' after the first character of s: 'ab' → 'acb'.",
  },
  tags: ["String", "Two Pointers", "Dynamic Programming"],
  approaches: [
    {
      id: "edit-distance-dp",
      name: "Edit distance DP",
      tagline: "The most literal reading: compute the Levenshtein distance and check whether it is 1.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(s), len(t)",
        "dp = (m+1) x (n+1) grid",
        "dp[i][0] = i, dp[0][j] = j",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1]",
        "        else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])",
        "return dp[m][n] == 1",
      ],
      code: `def is_one_edit_distance(s, t):
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n] == 1`,
      steps: [
        {
          title: "Grid of prefixes",
          body:
            "`dp[i][j]` is the edit distance between the first `i` characters of s and the first `j` of t. Row 0 and column 0 compare against the empty prefix, so they are just the index: turning the empty string into a k-character prefix costs k inserts.\n\nEvery other cell starts empty and is filled from three neighbours.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, "·", "·", "·"],
                [2, "·", "·", "·"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "0,3": "muted", "1,0": "muted", "2,0": "muted" },
              caption: "rows: prefix length of s · columns: prefix length of t",
            },
            { kind: "vars", items: [{ name: "m", value: "2" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "s[0] = t[0] = 'a' → copy diagonal",
          body:
            "Compare the characters that end both prefixes: `s[0] = 'a'` and `t[0] = 'a'`. They match, so they need no edit: `dp[1][1] = dp[0][0] = 0`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "compare" }, pointers: [{ name: "s[i-1]", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "compare" }, pointers: [{ name: "t[j-1]", index: 0 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, "·", "·"],
                [2, "·", "·", "·"],
              ],
              states: { "0,0": "found", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "j", value: "1" }, { name: "match", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "a vs c → neighbours 2, 0, 1 → write 1",
          body:
            "`s[0] = 'a'` against `t[1] = 'c'` - mismatch. One edit is added on top of the best neighbour: above = delete, left = insert, diagonal = replace.\n\nThe neighbours hold 2, 0 and 1. The minimum is 0, so `dp[1][2] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "compare" }, pointers: [{ name: "s[i-1]", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 1: "compare" }, pointers: [{ name: "t[j-1]", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, "·"],
                [2, "·", "·", "·"],
              ],
              states: { "0,2": "compare", "1,1": "compare", "0,1": "compare", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "2" },
                { name: "left", value: "0" },
                { name: "diagonal", value: "1" },
                { name: "min", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "min + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "write dp[1][2] = 1" },
          ],
        },
        {
          title: "a vs b → neighbours 3, 1, 2 → write 2",
          body:
            "`s[0] = 'a'` against `t[2] = 'b'` - mismatch again. Above is 3, left is 1, diagonal is 2; the minimum is 1, so `dp[1][3] = 1 + 1 = 2`.\n\nRow 1 of the grid is now complete.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "compare" }, pointers: [{ name: "s[i-1]", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 2: "compare" }, pointers: [{ name: "t[j-1]", index: 2 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, 2],
                [2, "·", "·", "·"],
              ],
              states: { "0,3": "compare", "1,2": "compare", "0,2": "compare", "1,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "3" },
                { name: "left", value: "1" },
                { name: "diagonal", value: "2" },
                { name: "min", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "min + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "write dp[1][3] = 2" },
          ],
        },
        {
          title: "b vs a → neighbours 0, 2, 1 → write 1",
          body:
            "Start row 2 with `s[1] = 'b'` against `t[0] = 'a'`. Above `dp[1][1] = 0`, left `dp[2][0] = 2`, diagonal `dp[1][0] = 1`. The minimum is 0, so `dp[2][1] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 1: "compare" }, pointers: [{ name: "s[i-1]", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "compare" }, pointers: [{ name: "t[j-1]", index: 0 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, 2],
                [2, 1, "·", "·"],
              ],
              states: { "1,1": "compare", "2,0": "compare", "1,0": "compare", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "0" },
                { name: "left", value: "2" },
                { name: "diagonal", value: "1" },
                { name: "min", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "min + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "write dp[2][1] = 1" },
          ],
        },
        {
          title: "b vs c → neighbours 1, 1, 0 → write 1",
          body:
            "`s[1] = 'b'` against `t[1] = 'c'`. Above `dp[1][2] = 1`, left `dp[2][1] = 1`, diagonal `dp[1][1] = 0`. The minimum is 0, so `dp[2][2] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 1: "compare" }, pointers: [{ name: "s[i-1]", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 1: "compare" }, pointers: [{ name: "t[j-1]", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, 2],
                [2, 1, 1, "·"],
              ],
              states: { "1,2": "compare", "2,1": "compare", "1,1": "compare", "2,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "1" },
                { name: "left", value: "1" },
                { name: "diagonal", value: "0" },
                { name: "min", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "min + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "write dp[2][2] = 1" },
          ],
        },
        {
          title: "b = b → copy the diagonal 1",
          body:
            "Last cell: `s[1] = 'b'` equals `t[2] = 'b'`. A match costs nothing, so copy the diagonal: `dp[2][3] = dp[1][2] = 1`.\n\nNo arithmetic is needed here - the value simply travels down the diagonal.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 1: "compare" }, pointers: [{ name: "s[i-1]", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 2: "compare" }, pointers: [{ name: "t[j-1]", index: 2 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, 2],
                [2, 1, 1, 1],
              ],
              states: { "1,2": "found", "2,3": "active" },
            },
            { kind: "vars", items: [{ name: "match", value: "yes", state: "found" }, { name: "dp[2][3]", value: "dp[1][2] = 1", state: "active" }] },
          ],
        },
        {
          title: "Distance 1 → return true",
          body:
            "The edit distance between 'ab' and 'acb' is 1 - exactly one insert. The check `dp[2][3] == 1` is true, so the function returns `True`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 1, 2],
                [2, 1, 1, 1],
              ],
              states: { "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "edit distance 1 · one insert" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix",
      name: "Trim prefix + suffix",
      tagline: "Everything before and after the first/last mismatch must already agree - only the middle may differ.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "m, n = len(s), len(t)",
        "if abs(m - n) > 1: return False",
        "p = common prefix length of s and t",
        "q = common suffix length after that prefix",
        "mid_s, mid_t = m - p - q, n - p - q",
        "return max(mid_s, mid_t) == 1",
      ],
      code: `def is_one_edit_distance(s, t):
    m, n = len(s), len(t)
    if abs(m - n) > 1:
        return False
    p = 0
    while p < min(m, n) and s[p] == t[p]:
        p += 1
    q = 0
    while q < min(m, n) - p and s[m - 1 - q] == t[n - 1 - q]:
        q += 1
    mid_s, mid_t = m - p - q, n - p - q
    return max(mid_s, mid_t) == 1`,
      steps: [
        {
          title: "Lengths differ by at most 1",
          body:
            "Count first: `m = 2`, `n = 3`. One edit changes the length by at most one, and `3 - 2 = 1` passes the guard - an insert or delete is still possible.\n\nA difference of 2 or more could never be fixed by a single edit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"] },
            { kind: "calc", label: "n − m", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "≤ 1 → keep going" },
          ],
        },
        {
          title: "Common prefix: a = a → p = 1",
          body:
            "Walk from the left while the characters agree: `s[0] = 'a'` equals `t[0] = 'a'`, so `p = 1`. The next pair is `s[1] = 'b'` vs `t[1] = 'c'` - they differ, so the prefix stops there.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "p", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "p", index: 1 }] },
            { kind: "vars", items: [{ name: "p", value: "1", state: "found" }, { name: "s[1] vs t[1]", value: "'b' vs 'c'" }] },
          ],
        },
        {
          title: "Common suffix: b = b → q = 1",
          body:
            "Now from the right: `s[1] = 'b'` equals `t[2] = 'b'`, so `q = 1`. The next pair would be `s[0]` vs `t[1]` - but `q` is capped at `min(m, n) - p = 1`, so the suffix can never overlap the prefix.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 1: "found" }, pointers: [{ name: "q", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 1: "compare", 2: "found" }, pointers: [{ name: "q", index: 2 }] },
            { kind: "vars", items: [{ name: "q", value: "1", state: "found" }, { name: "bound", value: "min(2, 3) − 1 = 1" }] },
          ],
        },
        {
          title: "Untouched middle: 0 vs 1",
          body:
            "What is left between prefix and suffix: `mid_s = 2 - 1 - 1 = 0` and `mid_t = 3 - 1 - 1 = 1`.\n\nSo s is fully matched, while t still has one character ('c') unaccounted for.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "active", 2: "visited" } },
            { kind: "vars", items: [{ name: "mid_s", value: "2 − 1 − 1 = 0", state: "found" }, { name: "mid_t", value: "3 − 1 − 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "max(0, 1) = 1 → true",
          body:
            "The middles differ by exactly one character on one side - that is exactly one insert (or delete). `max(0, 1) = 1` → return `True`.\n\nIf both middles were length 0 the strings would be equal (zero edits); a middle of length 2 would need two edits.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "max(mid_s, mid_t)", value: "max(0, 1) = 1", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "one insert: add 'c' to s" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-scan",
      name: "Two pointers with a shift",
      tagline: "Find the first mismatch, then compare the rest with a one-character offset.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "m, n = len(s), len(t)",
        "if m > n: return is_one_edit_distance(t, s)",
        "if n - m > 1: return False",
        "i, shift = 0, n - m",
        "while i < m and s[i] == t[i]: i += 1",
        "if shift == 0: i += 1",
        "while i < m and s[i] == t[i + shift]: i += 1",
        "return i == m",
      ],
      code: `def is_one_edit_distance(s, t):
    m, n = len(s), len(t)
    if m > n:
        return is_one_edit_distance(t, s)
    if n - m > 1:
        return False
    i, shift = 0, n - m
    while i < m and s[i] == t[i]:
        i += 1
    if shift == 0:
        i += 1
    while i < m and s[i] == t[i + shift]:
        i += 1
    return i == m`,
      steps: [
        {
          title: "One length check first",
          body:
            "`m = 2`, `n = 3`. If s were the longer string we would swap the arguments so that s is always the shorter one. Then one edit can change the length by at most one: `3 - 2 = 1` passes.\n\n`shift = n - m = 1` records that t has one extra character.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"] },
            { kind: "calc", label: "n − m", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "≤ 1 → keep going" },
            { kind: "vars", items: [{ name: "shift", value: "1" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "a = a → i = 1",
          body:
            "Compare from the left while the characters agree: `s[0] = 'a'` equals `t[0] = 'a'`, so `i` advances to 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "s[i]", value: "'a'" }, { name: "t[i]", value: "'a'" }, { name: "equal", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "b vs c → mismatch at i = 1",
          body:
            "`s[1] = 'b'` and `t[1] = 'c'` differ. The first loop stops and `i` stays 1 - the first position where the strings disagree.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "vars", items: [{ name: "s[i]", value: "'b'" }, { name: "t[i]", value: "'c'" }, { name: "equal", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "shift = 1 → skip t's extra char",
          body:
            "The lengths differ (`shift = n - m = 1`), so the extra character must live in t. The code does **not** advance `i`; the second loop compares `s[i]` with `t[i + shift]` instead - effectively skipping `t[1] = 'c'`.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "When shift is 0",
            text: "Equal lengths mean the mismatch must be a replace, so i is advanced in both strings at once. That is the only difference between the two cases.",
          },
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "out", 2: "compare" }, pointers: [{ name: "i", index: 1 }, { name: "i + shift", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "shift", value: "1", state: "active" }, { name: "compare", value: "s[1] with t[2]" }] },
          ],
        },
        {
          title: "b = b → i = 2",
          body:
            "`s[1] = 'b'` equals `t[2] = 'b'`, so `i` becomes 2. That is `m`, the end of s - everything left matched with one extra character consumed in t.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "out", 2: "compare" }, pointers: [{ name: "i + shift", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "s[i]", value: "'b'" }, { name: "t[i+shift]", value: "'b'" }, { name: "i after", value: "2" }] },
          ],
        },
        {
          title: "i == m → true",
          body:
            "`i = 2` and `m = 2`, so every character of s was matched while t had exactly one extra character: one insert. Return `True`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "t", chars: true, values: ["a", "c", "b"], states: { 0: "visited", 1: "out", 2: "visited" } },
            { kind: "answer", label: "return", value: "true", sub: "i == m after one skipped character" },
          ],
        },
      ],
    },
  ],
};
