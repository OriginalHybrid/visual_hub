import type { Lesson } from "../../lib/types";

export const maximizePalindromeLengthFromSubsequences: Lesson = {
  question: 1771,
  statement:
    "You are given two strings `word1` and `word2`. Build a palindrome by taking a non-empty subsequence of each and concatenating them (word1's part first). Return the maximum possible length of such a palindrome, or 0 if none can be built.",
  example: {
    input: 'word1 = "cacb", word2 = "cbba"',
    output: "5",
    explanation: 'Take "acb" from word1 and "ca" from word2 -> "acbca".',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try every outer pair and recursively find the best palindrome inside it.",
      time: "O(2^(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "s = word1 + word2; m = len(word1)",
        "def lps(i, j):                  # plain recursion, no cache",
        "    if i > j: return 0",
        "    if i == j: return 1",
        "    if s[i] == s[j]: return 2 + lps(i+1, j-1)",
        "    return max(lps(i+1, j), lps(i, j-1))",
        "best = 0",
        "for i in range(m):",
        "    for j in range(m, len(s)):",
        "        if s[i] == s[j]:",
        "            best = max(best, 2 + lps(i+1, j-1))",
        "return best",
      ],
      code: `def longestPalindrome(word1, word2):
    s = word1 + word2
    m = len(word1)

    def lps(i, j):
        if i > j:
            return 0
        if i == j:
            return 1
        if s[i] == s[j]:
            return 2 + lps(i + 1, j - 1)
        return max(lps(i + 1, j), lps(i, j - 1))

    best = 0
    for i in range(m):
        for j in range(m, len(s)):
            if s[i] == s[j]:
                best = max(best, 2 + lps(i + 1, j - 1))
    return best`,
      steps: [
        {
          title: "Split at the boundary",
          body:
            "Concatenate: `s = 'cacbcbba'`, and `m = 4` marks where word1 ends. A valid palindrome has its leftmost character at some `i < 4` (from word1) and its rightmost at some `j >= 4` (from word2) - and those two characters must be equal, since they mirror each other.\n\nSo we try every equal-ended pair and measure the best palindrome inside it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s = word1 + word2",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              pointers: [
                { name: "word1", index: 0 },
                { name: "word2", index: 4, tone: "mint" },
              ],
              caption: "indices 0-3 come from word1 · 4-7 from word2",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Outer pair i=0, j=4",
          body:
            "First equal-ended pair: `s[0] = 'c'` and `s[4] = 'c'`. A palindrome with these ends looks like `'c' + (something) + 'c'`, so its length is `2 + lps(1, 3)` - the best palindrome inside the slice `'acb'`.\n\nThe window shows the inside slice we are about to recurse into.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 0: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              connectors: [{ from: 0, to: 4, label: "c = c", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "inside", value: "'acb'" }] },
          ],
        },
        {
          title: "lps(1,3): 'a' vs 'b'",
          body:
            "Inside `'acb'` the ends are `s[1] = 'a'` and `s[3] = 'b'`. They differ, so they cannot both be ends of one palindrome - the only option is to recurse on both shorter ranges and keep the larger result.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "'a'", op: "≠", right: "'b'", result: "branch into max" },
          ],
        },
        {
          title: "Base case: one character = 1",
          body:
            "The branches keep shrinking: `lps(2,3)` becomes `max(lps(3,3), lps(2,2))` and `lps(1,2)` becomes `max(lps(2,2), lps(1,1))`.\n\nEvery remaining range is a single character, and a single character is a palindrome of length 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(2, 3)", args: "'cb'", state: "active" },
                { name: "lps(3, 3)", args: "'b'", state: "waiting" },
                { name: "lps(2, 2)", args: "'c'", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "single char", value: "length 1", state: "found" }] },
          ],
        },
        {
          title: "lps(1,3) = max(1, 1) = 1",
          body:
            "Both branches came back with 1, so `lps(1, 3) = 1`: the longest palindrome inside `'acb'` is a single letter.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "lps(1, 3)", left: "lps(2,3) = 1", op: "·", right: "lps(1,2) = 1", result: "max = 1" },
          ],
        },
        {
          title: "Candidate 2 + 1 = 3 → best",
          body:
            "Plug the inside result back in: `2 + lps(1, 3) = 2 + 1 = 3`. The palindrome is `'c' + 'a' + 'c' = 'cac'`, so `best` becomes 3.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "'cac'", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Next equal pair: i=1, j=7",
          body:
            "Scanning on, the interesting pair is `s[1] = 'a'` with `s[7] = 'a'`. This time the inside slice is `'cbcbb'` - much richer than `'acb'`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 1: "found", 7: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 7, tone: "mint" },
              ],
              window: { from: 2, to: 6 },
              connectors: [{ from: 1, to: 7, label: "a = a", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "inside", value: "'cbcbb'" }] },
          ],
        },
        {
          title: "lps(2,6): c ≠ b → branch",
          body:
            "The inside ends differ (`'c'` and `'b'`), so again split into `max(lps(3,6), lps(2,5))`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 2: "active", 6: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 2, to: 6 },
            },
            { kind: "calc", left: "'c'", op: "≠", right: "'b'", result: "branch into max" },
          ],
        },
        {
          title: "lps(3,6): b = b → 2 + lps(4,5)",
          body:
            "On `'bcbb'` the ends match, so the length is `2 + lps(4, 5)`. The inside `'cb'` branches to `max(1, 1) = 1`, giving `lps(3, 6) = 3`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 3: "active", 6: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 3, to: 6 },
            },
            { kind: "calc", left: "2", op: "+", right: "lps(4,5) = 1", result: "3" },
          ],
        },
        {
          title: "lps(2,5): both sides give 3",
          body:
            "On `'cbcb'` the ends differ too. `lps(3,5)` on `'bcb'` gives `2 + lps(4,4) = 3`, and `lps(2,4)` on `'cbc'` gives `2 + lps(3,3) = 3`.\n\nSo the max is 3.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 2: "active", 5: "compare" },
              window: { from: 2, to: 5 },
            },
            { kind: "calc", label: "lps(2, 5)", left: "lps(3,5) = 3", op: "·", right: "lps(2,4) = 3", result: "max = 3" },
          ],
        },
        {
          title: "Candidate 2 + 3 = 5 → best",
          body:
            "Back at the outer pair: `2 + lps(2, 6) = 2 + 3 = 5`, the palindrome `'a' + 'cbc' + 'a' = 'acbca'`. `best` becomes 5.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 7: "found" },
              connectors: [{ from: 1, to: 7, label: "'acbca'", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "best = 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "Return `best = 5`. The result is right, but the same ranges were recomputed from many branches - `lps(4,4)` alone ran several times.\n\nOn longer strings the call tree grows like `2^(m+n)`. We need to remember subresults.",
          pseudoLine: 12,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Why this explodes",
            text: "Every mismatch spawns two calls, and the branches overlap heavily. Without a cache the same (i, j) range is solved again and again.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "'acbca' · exponential without a cache",
            },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same recursion, but store every (i, j) result so each range is solved once.",
      time: "O((m+n)²)",
      space: "O((m+n)²)",
      pseudocode: [
        "s = word1 + word2; m = len(word1)",
        "memo = {}",
        "def lps(i, j):",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if i > j: res = 0",
        "    elif i == j: res = 1",
        "    elif s[i] == s[j]: res = 2 + lps(i+1, j-1)",
        "    else: res = max(lps(i+1, j), lps(i, j-1))",
        "    memo[(i, j)] = res",
        "    return res",
        "best = 0",
        "for i in range(m):",
        "    for j in range(m, len(s)):",
        "        if s[i] == s[j]:",
        "            best = max(best, 2 + lps(i+1, j-1))",
        "return best",
      ],
      code: `def longestPalindrome(word1, word2):
    s, m = word1 + word2, len(word1)
    memo = {}

    def lps(i, j):
        if (i, j) in memo:
            return memo[(i, j)]
        if i > j:
            res = 0
        elif i == j:
            res = 1
        elif s[i] == s[j]:
            res = 2 + lps(i + 1, j - 1)
        else:
            res = max(lps(i + 1, j), lps(i, j - 1))
        memo[(i, j)] = res
        return res

    best = 0
    for i in range(m):
        for j in range(m, len(s)):
            if s[i] == s[j]:
                best = max(best, 2 + lps(i + 1, j - 1))
    return best`,
      steps: [
        {
          title: "A cache on the side",
          body:
            "`memo` maps a range `(i, j)` to its already-computed longest palindromic subsequence. Before any work, check the cache; after any work, store the answer.\n\nThat is the only change to the recursion.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - nothing solved yet" },
          ],
        },
        {
          title: "Pair (0,4): lps(1,3) is a miss",
          body:
            "The outer pair `'c' ... 'c'` asks for `lps(1, 3)`. The cache has no entry for that range, so we must actually compute it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 0: "found", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "c = c", tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(1, 3) not found → compute" },
          ],
        },
        {
          title: "Solve lps(1,3) and store it",
          body:
            "`'a'` and `'b'` differ, so `lps(1,3) = max(lps(2,3), lps(1,2)) = max(1, 1) = 1`. The range `(1, 3)` is written into the cache before returning.\n\nIf any later branch asks for `(1, 3)` again, the answer is instant.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 1: "active", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 3)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Candidate 2 + 1 = 3",
          body:
            "With the inside length known, the candidate for the pair is `2 + 1 = 3`, and `best` becomes 3.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pair (1,7): lps(2,6) misses",
          body:
            "`'a' ... 'a'` asks for the inside range `(2, 6)` - not cached. The ends `'c'` and `'b'` differ, so the first branch `lps(3, 6)` is evaluated.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 2: "active", 6: "compare" },
              window: { from: 2, to: 6 },
            },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 3)", value: "1" }] },
          ],
        },
        {
          title: "lps(3,6): b = b → store 3",
          body:
            "On `'bcbb'` the ends match: `2 + lps(4,5)`. The inside `'cb'` is solved as `max(1, 1) = 1` and cached as `(4, 5) -> 1`, so `(3, 6)` is stored as 3.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 3: "active", 6: "found" },
              window: { from: 3, to: 6 },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 3)", value: "1" },
                { key: "(5, 5)", value: "1", state: "new" },
                { key: "(4, 4)", value: "1", state: "new" },
                { key: "(4, 5)", value: "1", state: "new" },
                { key: "(3, 6)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "lps(2,5) hits (4,4)",
          body:
            "Now the second branch `lps(2, 5)` on `'cbcb'`. It calls `lps(3, 5)` -> `2 + lps(4, 4)`, and `(4, 4)` was already solved while computing `(4, 5)` - a cache hit that returns 1 immediately.\n\nSo `lps(3,5) = 3`, `lps(2,4) = 2 + lps(3,3) = 3`, and `lps(2,5) = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(2, 5)", args: "'cbcb'", state: "active" },
                { name: "lps(3, 5)", args: "'bcb'", state: "waiting" },
                { name: "lps(4, 4)", args: "'c' - cached", state: "returning" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 3)", value: "1" },
                { key: "(5, 5)", value: "1" },
                { key: "(4, 5)", value: "1" },
                { key: "(4, 4)", value: "1", state: "found" },
                { key: "(3, 6)", value: "3" },
                { key: "(3, 5)", value: "3", state: "new" },
                { key: "(2, 4)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Candidate 2 + 3 = 5",
          body:
            "`lps(2, 6) = max(3, 3) = 3` is cached, and the outer pair gives `2 + 3 = 5`. `best` becomes 5.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "best = 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "Return 5. Each of the O((m+n)²) ranges is solved at most once, so the exponential tree collapses into a table of states.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "'acbca' · O((m+n)²)",
            },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Bottom-up interval DP",
      tagline: "Fill the table by increasing range end, and record crossing palindromes as they appear.",
      time: "O((m+n)²)",
      space: "O((m+n)²)",
      pseudocode: [
        "s = word1 + word2; m = len(word1); n = len(s)",
        "dp = n x n table of 0",
        "best = 0",
        "for j in range(n):",
        "    dp[j][j] = 1",
        "    for i in range(j-1, -1, -1):",
        "        if s[i] == s[j]:",
        "            dp[i][j] = 2 if i+1 == j else dp[i+1][j-1] + 2",
        "            if i < m <= j:",
        "                best = max(best, dp[i][j])",
        "        else:",
        "            dp[i][j] = max(dp[i+1][j], dp[i][j-1])",
        "return best",
      ],
      code: `def longestPalindrome(word1, word2):
    s = word1 + word2
    m, n = len(word1), len(s)
    dp = [[0] * n for _ in range(n)]
    best = 0
    for j in range(n):
        dp[j][j] = 1
        for i in range(j - 1, -1, -1):
            if s[i] == s[j]:
                dp[i][j] = 2 if i + 1 == j else dp[i + 1][j - 1] + 2
                if i < m <= j:
                    best = max(best, dp[i][j])
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return best`,
      steps: [
        {
          title: "A table of ranges",
          body:
            "`dp[i][j]` will hold the longest palindromic subsequence inside `s[i..j]`. Concatenating gives `s = 'cacbcbba'` with `m = 4`; the table starts empty (`·`) and `best = 0`.\n\nColumns are filled left to right; inside a column `i` runs downwards from `j-1` to 0, so every dependency is already computed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              pointers: [{ name: "m", index: 4 }],
              caption: "word1 = 0-3 · word2 = 4-7",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              caption: "row i, column j · '·' = not computed yet",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "j=0: the diagonal is 1",
          body:
            "At the start of each column `j`, `dp[j][j] = 1` - a one-character range is always a palindrome. For `j = 0` there is no `i` below it, so the column is done.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "j=1, i=0: c ≠ a → take the max",
          body:
            "`s[0] = 'c'` and `s[1] = 'a'` differ, so `dp[0][1]` cannot extend both ends. It becomes `max(dp[1][1], dp[0][0]) = max(1, 1) = 1`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, "·", "·", "·", "·", "·", "·"],
                ["a", "·", 1, "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,2": "found", "2,2": "active", "1,1": "active" },
            },
            { kind: "calc", label: "dp[0][1]", left: "max(1, 1)", op: "=", right: "1", result: "1" },
          ],
        },
        {
          title: "j=2, i=0: dp = 3, no crossing",
          body:
            "`i = 1` first fills `dp[1][2] = max(1, 1) = 1` (a ≠ c). Then `i = 0`: `s[0] = 'c' = s[2]`, so `dp[0][2] = dp[1][1] + 2 = 3`.\n\nIs it a crossing palindrome? Check `i < m <= j`: `0 < 4 <= 2` is false - both ends are still in word1, so `best` stays 0.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, 3, "·", "·", "·", "·", "·"],
                ["a", "·", 1, 1, "·", "·", "·", "·", "·"],
                ["c", "·", "·", 1, "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,3": "found", "2,2": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "0 < 4 <= 2 is false → no update" },
          ],
        },
        {
          title: "j=4, i=2: first crossing → best 3",
          body:
            "`i = 3` gave `dp[3][4] = 1`. Now `i = 2`: `s[2] = 'c' = s[4]`, so `dp[2][4] = dp[3][3] + 2 = 3`.\n\nThis time `2 < 4 <= 4` is true - the palindrome starts in word1 and ends in word2 - so `best = max(0, 3) = 3`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, 3, 3, "·", "·", "·", "·"],
                ["a", "·", 1, 1, 1, "·", "·", "·", "·"],
                ["c", "·", "·", 1, 1, 3, "·", "·", "·"],
                ["b", "·", "·", "·", 1, 1, "·", "·", "·"],
                ["c", "·", "·", "·", "·", 1, "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "3,5": "found", "4,4": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "2 < 4 <= 4 → best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j=5, i=3: b = b, but 3 is not enough",
          body:
            "`s[3] = 'b' = s[5]`, so `dp[3][5] = dp[4][4] + 2 = 3`. The boundary test `3 < 4 <= 5` passes, but `best` only updates when the new value is larger - 3 is already the best, so nothing changes.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, 3, 3, 3, "·", "·", "·"],
                ["a", "·", 1, 1, 1, 3, "·", "·", "·"],
                ["c", "·", "·", 1, 1, 3, "·", "·", "·"],
                ["b", "·", "·", "·", 1, 1, 3, "·", "·"],
                ["c", "·", "·", "·", "·", 1, 1, "·", "·"],
                ["b", "·", "·", "·", "·", "·", 1, "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "4,6": "found", "5,5": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 < 4 <= 5 → but max(3, 3) = 3",
            },
          ],
        },
        {
          title: "j=7, i=1: a = a → 3 + 2",
          body:
            "At `i = 1`: `s[1] = 'a' = s[7]`, and the inner range `(2, 6)` is already filled with `dp[2][6] = 3`. So `dp[1][7] = 3 + 2 = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, 3, 3, 3, 3, 3, "·"],
                ["a", "·", 1, 1, 1, 3, 3, 3, 5],
                ["c", "·", "·", 1, 1, 3, 3, 3, 3],
                ["b", "·", "·", "·", 1, 1, 3, 3, 3],
                ["c", "·", "·", "·", "·", 1, 1, 2, 2],
                ["b", "·", "·", "·", "·", "·", 1, 2, 2],
                ["b", "·", "·", "·", "·", "·", "·", 1, 1],
                ["a", "·", "·", "·", "·", "·", "·", "·", 1],
              ],
              states: { "2,8": "found", "3,7": "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Crossing → best = 5",
          body:
            "The boundary test `1 < 4 <= 7` passes, so this palindrome really spans both words: `best = max(3, 5) = 5`. It is `'a' + 'cbc' + 'a' = 'acbca'`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "c", "b", "c", "b", "b", "a"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 7: "found" },
              connectors: [{ from: 1, to: 7, label: "'acbca'", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "max(3, 5)",
              op: "=",
              right: "5",
              result: "5",
              verdict: "match",
              verdictText: "best updated",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "Return 5. Every range was filled once, in an order where both dependencies were ready - O((m+n)²) time and space. If no crossing pair existed, `best` would stay 0.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["", "c", "a", "c", "b", "c", "b", "b", "a"],
                ["c", 1, 1, 3, 3, 3, 3, 3, 5],
                ["a", "·", 1, 1, 1, 3, 3, 3, 5],
                ["c", "·", "·", 1, 1, 3, 3, 3, 3],
                ["b", "·", "·", "·", 1, 1, 3, 3, 3],
                ["c", "·", "·", "·", "·", 1, 1, 2, 2],
                ["b", "·", "·", "·", "·", "·", 1, 2, 2],
                ["b", "·", "·", "·", "·", "·", "·", 1, 1],
                ["a", "·", "·", "·", "·", "·", "·", "·", 1],
              ],
              states: { "2,8": "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "'acbca' · O((m+n)²) time and space" },
          ],
        },
      ],
    },
  ],
};
