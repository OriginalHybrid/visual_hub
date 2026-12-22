import type { Lesson } from "../../lib/types";

export const longestCommonSubsequence: Lesson = {
  question: 1143,
  statement:
    "Given two strings `text1` and `text2`, return the length of their longest common subsequence. A subsequence keeps the original order but may delete any characters; if there is no common subsequence, return 0.",
  example: {
    input: 'text1 = "abcde", text2 = "ace"',
    output: "3",
    explanation: '"ace" appears in both strings in order, and no common subsequence is longer.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "March through both strings: equal characters extend the answer, unequal ones fork into skip-left or skip-right.",
      time: "O(2^(m+n)) worst case",
      space: "O(m + n)",
      pseudocode: [
        "def dfs(i, j):                          # LCS of text1[i:] and text2[j:]",
        "    if i == len(text1) or j == len(text2):",
        "        return 0",
        "    if text1[i] == text2[j]:",
        "        return 1 + dfs(i + 1, j + 1)",
        "    return max(dfs(i + 1, j), dfs(i, j + 1))",
        "return dfs(0, 0)",
      ],
      code: `def longest_common_subsequence(text1, text2):
    def dfs(i, j):
        if i == len(text1) or j == len(text2):
            return 0
        if text1[i] == text2[j]:
            return 1 + dfs(i + 1, j + 1)
        return max(dfs(i + 1, j), dfs(i, j + 1))
    return dfs(0, 0)`,
      steps: [
        {
          title: "Root: dfs(0, 0)",
          body:
            "`dfs(i, j)` asks for the LCS of the suffixes `text1[i:]` and `text2[j:]`. The root compares the whole strings, starting with the first characters.\n\nOne pointer per string: `i` walks `text1`, `j` walks `text2`.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }] },
          ],
        },
        {
          title: "Compare 'a' with 'a'",
          body:
            "Before deciding anything, compare the two characters the pointers sit on: `text1[0] = 'a'` and `text2[0] = 'a'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "take it for free" },
          ],
        },
        {
          title: "Match → 1 + dfs(1, 1)",
          body:
            "Equal characters can always be part of the LCS, so count 1 and advance both pointers: `dfs(1, 1)`.\n\nThat call must return before the root can finish - push it on the stack.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "after the matching 'a'", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for 1 + ...", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compare 'b' with 'c'",
          body: "At `(1, 1)` the characters are `text1[1] = 'b'` and `text2[1] = 'c'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
          ],
        },
        {
          title: "Mismatch → two branches",
          body:
            "They differ, so the LCS either skips `'b'` (`dfs(i + 1, j)`) or skips `'c'` (`dfs(i, j + 1)`), and keeps whichever is longer.\n\nPython evaluates the left branch first: `dfs(2, 1)` goes on the stack, `dfs(1, 2)` is queued.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "skip 'b'", state: "active" },
                { name: "dfs(1, 1)", args: "waiting for max(...)", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "queued next", value: "dfs(1, 2)" }] },
          ],
        },
        {
          title: "dfs(2, 1): 'c' == 'c' → push dfs(3, 2)",
          body:
            "At `(2, 1)`, `text1[2] = 'c'` equals `text2[1] = 'c'` - a match again, so this call returns `1 + dfs(3, 2)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "1 + dfs(3, 2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "after the matching 'c'", state: "active" },
                { name: "dfs(2, 1)", args: "waiting for 1 + ...", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3, 2): 'd' vs 'e' → branch",
          body:
            "`text1[3] = 'd'` and `text2[2] = 'e'` differ, so this call also forks: `max(dfs(4, 2), dfs(3, 3))`.\n\n`dfs(3, 3)` is a dead end - `j` has run past the end of `text2` - but `dfs(4, 2)` still has `'e'` against `'e'`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'d'", op: "==", right: "'e'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 2)", args: "skip 'd'", state: "active" },
                { name: "dfs(3, 2)", args: "waiting for max(...)", state: "waiting" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4, 2): 'e' == 'e' → returns 1",
          body:
            "The last pair matches: `1 + dfs(5, 3)`. But `i = 5` is the end of `text1`, so `dfs(5, 3)` hits the base case and returns 0.\n\nCompute `1 + 0 = 1` - this frame is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text1",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "out", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "text2",
              chars: true,
              values: ["a", "c", "e"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'e'", op: "==", right: "'e'", result: "True", verdict: "match", verdictText: "1 + dfs(5, 3)" },
            { kind: "calc", label: "return", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Unwind: dfs(3, 2) = max(1, 0) = 1 → dfs(2, 1) = 2",
          body:
            "`dfs(3, 2)` gets 1 from `dfs(4, 2)` and 0 from the dead end `dfs(3, 3)`: `max(1, 0) = 1`.\n\nThen `dfs(2, 1)` finishes its match: `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "max", right: "0", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "returns 2", state: "returning" },
                { name: "dfs(1, 1)", args: "left branch done", state: "active" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) = max(2, 1) = 2",
          body:
            "The right branch `dfs(1, 2)` explores `'b'` against `'e'` and returns 1. So `dfs(1, 1) = max(2, 1) = 2`.\n\nNotice `dfs(1, 2)` re-solved work that other branches already touched - nothing is shared between calls.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "max", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "returns 2", state: "returning" },
                { name: "dfs(0, 0)", args: "waiting for 1 + ...", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 0) = 1 + 2 = 3",
          body:
            "Finally the root adds its matching `'a'`: `1 + 2 = 3`. The LCS is `\"ace\"`, length 3.\n\nCorrect - but the same `(i, j)` states are solved over and over. The next approach fixes that.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: '"ace"' },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same two-pointer recursion with a dictionary: each (i, j) is solved once and reused.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, j):",
        "    if i == len(text1) or j == len(text2): return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if text1[i] == text2[j]:",
        "        memo[(i, j)] = 1 + dfs(i + 1, j + 1)",
        "    else:",
        "        memo[(i, j)] = max(dfs(i + 1, j), dfs(i, j + 1))",
        "    return memo[(i, j)]",
        "return dfs(0, 0)",
      ],
      code: `def longest_common_subsequence(text1, text2):
    memo = {}
    def dfs(i, j):
        if i == len(text1) or j == len(text2):
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        if text1[i] == text2[j]:
            memo[(i, j)] = 1 + dfs(i + 1, j + 1)
        else:
            memo[(i, j)] = max(dfs(i + 1, j), dfs(i, j + 1))
        return memo[(i, j)]
    return dfs(0, 0)`,
      steps: [
        {
          title: "Add a memo",
          body:
            "Every `(i, j)` pair is a subproblem, and the plain tree reaches the same pair from many paths. Cache each answer under its key.\n\n`memo` starts empty; `dfs(0, 0)` is called.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "memo (i, j) → LCS", entries: [], emptyHint: "empty" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }] },
          ],
        },
        {
          title: "Lookup (0, 0): miss",
          body: "`(0, 0) in memo` is false - nothing cached yet - so this call computes from scratch.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo (i, j) → LCS", entries: [], emptyHint: "(0, 0) not cached" },
            { kind: "vars", items: [{ name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "First solve of (3, 2)",
          body:
            "Deep in the tree, `(3, 2)` is solved: `'d'` vs `'e'` differs, so `max(dfs(4, 2), dfs(3, 3)) = max(1, 0) = 1`.\n\nStore it before returning: `memo[(3, 2)] = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "max", right: "0", result: "1" },
            { kind: "hash", label: "memo (i, j) → LCS", entries: [{ key: "(3, 2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "(2, 1): 1 + memo[(3, 2)] = 2",
          body:
            "`(2, 1)` matched `'c'` and needs `dfs(3, 2)` - which is now cached as 1. Compute `1 + 1 = 2` and store `memo[(2, 1)] = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo (i, j) → LCS",
              entries: [
                { key: "(3, 2)", value: "1" },
                { key: "(2, 1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(2, 2) asks for (3, 2) → HIT",
          body:
            "Later `(2, 2)` needs `dfs(3, 2)` too: `'c'` vs `'e'` differs, and its first branch is the same state. Line 7 returns the cached 1 immediately.\n\nOne lookup replaces a whole subtree.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "memo (i, j) → LCS", entries: [{ key: "(3, 2)", value: "1", state: "found" }, { key: "(2, 1)", value: "2" }] },
            { kind: "calc", label: "cache hit", left: "dfs(3, 2)", op: "=", right: "memo[(3, 2)]", result: "1", verdict: "match", verdictText: "return 1 instantly" },
          ],
        },
        {
          title: "(2, 2): max(1, 0) = 1 → store 1",
          body:
            "With the hit, `(2, 2)` computes `max(1, dfs(2, 3)) = max(1, 0) = 1` and stores `memo[(2, 2)] = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "max", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo (i, j) → LCS",
              entries: [
                { key: "(2, 2)", value: "1", state: "new" },
                { key: "(3, 2)", value: "1" },
                { key: "(2, 1)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(1, 1): max(2, 1) = 2 → store 2",
          body:
            "At `(1, 1)` the branches return `memo[(2, 1)] = 2` and `dfs(1, 2) = 1`. Compute `max(2, 1) = 2`, store `memo[(1, 1)] = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "max", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo (i, j) → LCS",
              entries: [
                { key: "(1, 1)", value: "2", state: "new" },
                { key: "(2, 1)", value: "2" },
                { key: "(2, 2)", value: "1" },
                { key: "(3, 2)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return 1 + 2 = 3",
          body:
            "The root's match contributes 1 on top of `memo[(1, 1)] = 2`: return 3.\n\nAt most (m+1)(n+1) states, each solved once - O(m · n) instead of exponential.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill a (m+1) × (n+1) grid: a match extends the diagonal by 1, a mismatch copies the best neighbour.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = lengths of text1, text2",
        "dp = (m+1) × (n+1) table of zeros",
        "for i in 1 .. m:",
        "    for j in 1 .. n:",
        "        if text1[i-1] == text2[j-1]:",
        "            dp[i][j] = dp[i-1][j-1] + 1        # extend the diagonal",
        "        else:",
        "            dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
        "return dp[m][n]",
      ],
      code: `def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` = LCS of the first `i` characters of `text1` and the first `j` of `text2`. Rows are prefixes of `text1` (∅, `a`, `ab`, ...), columns prefixes of `text2` (∅, `a`, `ac`, `ace`).\n\nThe border row and column are 0: an empty string shares nothing. `dp[5][3]` (bottom right) is the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "·", "·", "·"],
                ["b", "0", "·", "·", "·"],
                ["c", "0", "·", "·", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              caption: "dp[i][j] = LCS of text1[:i] and text2[:j]",
            },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Row a: compare 'a' with 'a'",
          body:
            "For `dp[1][1]` the characters are `text1[0] = 'a'` and `text2[0] = 'a'`. Compare first - the result decides which formula applies.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "?", "·", "·"],
                ["b", "0", "·", "·", "·"],
                ["c", "0", "·", "·", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "1,1": "compare", "2,2": "active" },
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "use the diagonal" },
          ],
        },
        {
          title: "dp[1][1] = 0 + 1 = 1 → row a",
          body:
            "A match extends the diagonal: `dp[1][1] = dp[0][0] + 1 = 0 + 1 = 1`.\n\nThe rest of row a has no matches, so it copies the best neighbour: `dp[1][2] = max(0, 1) = 1` and `dp[1][3] = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "dp[1][2]", left: "0", op: "max", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "·", "·", "·"],
                ["c", "0", "·", "·", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "2,2": "found", "2,3": "found", "2,4": "found" },
              caption: "row a filled",
            },
          ],
        },
        {
          title: "Row b: no matches, copy neighbours",
          body:
            "`'b'` appears nowhere in `text2`, so every cell takes `max(top, left)`: `dp[2][1] = max(1, 0) = 1`, then `max(1, 1) = 1` twice.\n\nRow b is a copy of row a.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "dp[2][1]", left: "1", op: "max", right: "0", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "·", "·", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "3,1": "found", "3,2": "found", "3,3": "found", "3,4": "found" },
              caption: "row b filled",
            },
          ],
        },
        {
          title: "Row c, first cell: max(1, 0) = 1",
          body:
            "`'c'` vs `'a'` differs at `dp[3][1]`, so it copies the better neighbour: `max(dp[2][1], dp[3][0]) = max(1, 0) = 1`.\n\nNext column will be more interesting.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "?", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "4,1": "active", "3,1": "compare", "4,0": "compare" },
            },
            { kind: "calc", left: "1", op: "max", right: "0", result: "1" },
          ],
        },
        {
          title: "dp[3][2]: compare 'c' with 'c'",
          body: "Now the characters are `text1[2] = 'c'` and `text2[1] = 'c'` - compare before writing anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "?", "·"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "4,2": "active", "3,1": "compare" },
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "diagonal + 1" },
          ],
        },
        {
          title: "dp[3][2] = 1 + 1 = 2 → row c",
          body:
            "`dp[3][2] = dp[2][1] + 1 = 1 + 1 = 2` - the diagonal (row b, column a) plus one.\n\nThen `dp[3][3] = max(dp[2][3], dp[3][2]) = max(1, 2) = 2` closes the row.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "dp[3][3]", left: "1", op: "max", right: "2", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "2", "2"],
                ["d", "0", "·", "·", "·"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "4,2": "found", "4,3": "found", "4,4": "found" },
              caption: "row c filled",
            },
          ],
        },
        {
          title: "Row d: copies again",
          body:
            "`'d'` has no match either: `dp[4][1] = max(1, 0) = 1`, `dp[4][2] = max(2, 1) = 2`, `dp[4][3] = max(2, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "dp[4][2]", left: "2", op: "max", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "2", "2"],
                ["d", "0", "1", "2", "2"],
                ["e", "0", "·", "·", "·"],
              ],
              states: { "5,1": "found", "5,2": "found", "5,3": "found", "5,4": "found" },
              caption: "row d filled",
            },
          ],
        },
        {
          title: "Last row: 'e' vs 'a' and 'c'",
          body:
            "`dp[5][1] = max(1, 0) = 1` and `dp[5][2] = max(2, 1) = 2` - still copying, since `'e'` matches neither `'a'` nor `'c'`.\n\nThe final cell is next.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "dp[5][2]", left: "2", op: "max", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "2", "2"],
                ["d", "0", "1", "2", "2"],
                ["e", "0", "1", "2", "?"],
              ],
              states: { "6,1": "found", "6,2": "found", "6,3": "active" },
            },
          ],
        },
        {
          title: "dp[5][3]: compare 'e' with 'e'",
          body: "The last pair is `text1[4] = 'e'` against `text2[2] = 'e'` - a match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "2", "2"],
                ["d", "0", "1", "2", "2"],
                ["e", "0", "1", "2", "?"],
              ],
              states: { "6,3": "active", "5,2": "compare" },
            },
            { kind: "calc", left: "'e'", op: "==", right: "'e'", result: "True", verdict: "match", verdictText: "diagonal + 1" },
          ],
        },
        {
          title: "Return dp[5][3] = 3",
          body:
            "`dp[5][3] = dp[4][2] + 1 = 2 + 1 = 3`. The bottom-right cell holds the LCS of the full strings: `\"ace\"`.\n\nEvery cell was computed once - O(m · n) time and space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "dp[4][2]", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "a", "c", "e"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "1", "1", "1"],
                ["b", "0", "1", "1", "1"],
                ["c", "0", "1", "2", "2"],
                ["d", "0", "1", "2", "2"],
                ["e", "0", "1", "2", "3"],
              ],
              states: { "6,3": "found" },
              caption: "bottom right = dp[5][3] = 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D DP)",
      tagline: "Keep one row of the table and overwrite it left to right, saving the diagonal in a variable first.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if len(text1) < len(text2): swap        # text2 stays the shorter",
        "dp = [0] * (len(text2) + 1)             # row 0 of the table",
        "for i in 1 .. len(text1):",
        "    prev_diag = 0                      # dp[i-1][0]",
        "    for j in 1 .. len(text2):",
        "        old = dp[j]                    # dp[i-1][j] before overwrite",
        "        if text1[i-1] == text2[j-1]:",
        "            dp[j] = prev_diag + 1",
        "        else:",
        "            dp[j] = max(old, dp[j-1])",
        "        prev_diag = old",
        "return dp[len(text2)]",
      ],
      code: `def longest_common_subsequence(text1, text2):
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    n = len(text2)
    dp = [0] * (n + 1)
    for i in range(1, len(text1) + 1):
        prev_diag = 0
        for j in range(1, n + 1):
            old = dp[j]
            if text1[i - 1] == text2[j - 1]:
                dp[j] = prev_diag + 1
            else:
                dp[j] = max(dp[j], dp[j - 1])
            prev_diag = old
    return dp[n]`,
      steps: [
        {
          title: "One row instead of a table",
          body:
            "Each cell only reads its **top** (`dp[i-1][j]`), its **left** (`dp[i][j-1]`) and its **diagonal** (`dp[i-1][j-1]`). So one array can serve as the whole table if it is overwritten left to right.\n\nThe top is `dp[j]` before the write, the left is `dp[j-1]` after it - and the diagonal must be saved in `prev_diag` first. Here `\"ace\"` is already the shorter string, so no swap.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp (row 0)",
              values: [0, 0, 0, 0],
              indexLabels: ["∅", "a", "c", "e"],
              caption: "dp[j] = LCS for text2[:j]",
            },
            { kind: "vars", items: [{ name: "text1", value: "abcde (5)" }, { name: "text2", value: "ace (3)" }] },
          ],
        },
        {
          title: "i = 1, j = 1: 'a' == 'a'",
          body:
            "For the first cell: `old = dp[1] = 0` is saved, `prev_diag = 0`, and the characters are `'a'` and `'a'`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 0, 0], indexLabels: ["∅", "a", "c", "e"], states: { 1: "active", 0: "compare" } },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "prev_diag + 1" },
            { kind: "vars", items: [{ name: "old", value: "0" }, { name: "prev_diag", value: "0" }] },
          ],
        },
        {
          title: "dp[1] = 0 + 1 = 1 → row a",
          body:
            "The match takes the diagonal plus one: `dp[1] = prev_diag + 1 = 0 + 1 = 1`.\n\nThe rest of row a mismatches and copies `max(top, left)`: `max(0, 1) = 1` twice, so `dp = [0, 1, 1, 1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "max", right: "1", result: "1" },
            { kind: "array", label: "dp", values: [0, 1, 1, 1], indexLabels: ["∅", "a", "c", "e"], states: { 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "i = 2: row b changes nothing",
          body:
            "`'b'` matches nothing: every cell is `max(top, left)` and the row stays `[0, 1, 1, 1]`. `prev_diag` still has to slide along - it carries the old `dp[j]` forward.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "j = 1", left: "1", op: "max", right: "0", result: "1" },
            { kind: "array", label: "dp", values: [0, 1, 1, 1], indexLabels: ["∅", "a", "c", "e"], caption: "unchanged after row b" },
          ],
        },
        {
          title: "i = 3, j = 1: 'c' vs 'a' → max(1, 0) = 1",
          body:
            "Row c begins. Save `old = dp[1] = 1`; `'c'` differs from `'a'`, so `dp[1] = max(old, dp[0]) = max(1, 0) = 1`.\n\nThen `prev_diag = old = 1` - ready for the next column.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "calc", left: "1", op: "max", right: "0", result: "1" },
            { kind: "array", label: "dp", values: [0, 1, 1, 1], indexLabels: ["∅", "a", "c", "e"], states: { 1: "active", 0: "compare" } },
            { kind: "vars", items: [{ name: "old", value: "1" }, { name: "prev_diag", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 3, j = 2: 'c' == 'c'",
          body:
            "Now `old = dp[2] = 1` and `prev_diag = 1`. Compare `text1[2] = 'c'` with `text2[1] = 'c'` - equal.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [0, 1, 1, 1], indexLabels: ["∅", "a", "c", "e"], states: { 2: "active", 1: "compare" } },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "prev_diag + 1" },
            { kind: "vars", items: [{ name: "old", value: "1" }, { name: "prev_diag", value: "1" }] },
          ],
        },
        {
          title: "dp[2] = 1 + 1 = 2",
          body:
            "`dp[2] = prev_diag + 1 = 1 + 1 = 2` - exactly the value the full table has at `dp[3][2]`.\n\nThen `prev_diag` becomes the saved `old = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [0, 1, 2, 1], indexLabels: ["∅", "a", "c", "e"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "prev_diag", value: "1 → 1", state: "muted" }] },
          ],
        },
        {
          title: "i = 3, j = 3: max(1, 2) = 2",
          body:
            "Last cell of row c: `old = dp[3] = 1`, `'c'` vs `'e'` differ, so `dp[3] = max(1, dp[2] = 2) = 2`.\n\nThe array now reads `[0, 1, 2, 2]` - row c of the table.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "'c'", op: "==", right: "'e'", result: "False" },
            { kind: "calc", left: "1", op: "max", right: "2", result: "2" },
            { kind: "array", label: "dp", values: [0, 1, 2, 2], indexLabels: ["∅", "a", "c", "e"], states: { 3: "found" } },
          ],
        },
        {
          title: "Rows d and e → return dp[3] = 3",
          body:
            "Row d copies again, and in row e the final `'e' == 'e'` sets `dp[3] = prev_diag + 1 = 2 + 1 = 3`.\n\nSame O(m · n) time as the table, but only one row of memory - and the swap keeps the row as short as possible.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "last cell", left: "2", op: "+", right: "1", result: "3" },
            { kind: "array", label: "dp (final)", values: [0, 1, 2, 3], indexLabels: ["∅", "a", "c", "e"], states: { 3: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(min(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
