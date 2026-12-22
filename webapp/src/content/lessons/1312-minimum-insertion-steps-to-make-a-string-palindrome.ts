import type { Lesson } from "../../lib/types";

export const minInsertionStepsToPalindrome: Lesson = {
  question: 1312,
  statement:
    "Given a string `s`, you may insert any character at any position in one step. Return the minimum number of steps needed to turn `s` into a palindrome - a string that reads the same forwards and backwards.",
  example: {
    input: 's = "zzazz"',
    output: "0",
    explanation: '"zzazz" already reads the same in both directions, so no insertions are needed.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Match the two ends: equal ends peel off for free, unequal ones fork into two paid branches.",
      time: "O(2^n) worst case",
      space: "O(n)",
      pseudocode: [
        "def solve(i, j):                    # min insertions for s[i..j]",
        "    if i >= j: return 0              # 0 or 1 characters left",
        "    if s[i] == s[j]:",
        "        return solve(i + 1, j - 1)   # the ends pair up for free",
        "    return 1 + min(solve(i + 1, j), solve(i, j - 1))",
        "return solve(0, len(s) - 1)",
      ],
      code: `def min_insertions(s):
    def solve(i, j):
        if i >= j:
            return 0
        if s[i] == s[j]:
            return solve(i + 1, j - 1)
        return 1 + min(solve(i + 1, j), solve(i, j - 1))
    return solve(0, len(s) - 1)`,
      steps: [
        {
          title: "Call solve(0, 4)",
          body:
            "`solve(i, j)` answers: how many insertions fix `s[i..j]`? The outermost characters decide the most, so start with the whole string.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 4)", args: "i = 0 · j = 4", state: "active" }],
            },
          ],
        },
        {
          title: "Compare 'z' with 'z'",
          body:
            "Before paying anything, check whether the two ends already match: `s[0] = 'z'` and `s[4] = 'z'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'z'", op: "==", right: "'z'", result: "True", verdict: "match", verdictText: "ends pair up" },
          ],
        },
        {
          title: "Equal → solve(1, 3) for free",
          body:
            "Matching ends need no insertion: peel both off and solve the inside. The result is returned unchanged - there is no `+1` on this path.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "visited", 1: "active", 3: "active", 4: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 3)", args: "i = 1 · j = 3", state: "active" },
                { name: "solve(0, 4)", args: "waiting for return", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compare 'z' with 'z' again",
          body: "Inside `s[1..3] = 'zaz'` the ends are `s[1] = 'z'` and `s[3] = 'z'` - a match again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "visited", 1: "compare", 3: "compare", 4: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'z'", op: "==", right: "'z'", result: "True", verdict: "match", verdictText: "peel again" },
          ],
        },
        {
          title: "solve(2, 2): base case",
          body:
            "Only `s[2] = 'a'` is left. With `i >= j` a substring of length 0 or 1 is already a palindrome - return 0 without comparing anything.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "i = 2", op: ">=", right: "j = 2", result: "True", verdict: "match", verdictText: "base case → 0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 2)", args: "returns 0", state: "returning" },
                { name: "solve(1, 3)", args: "waiting", state: "waiting" },
                { name: "solve(0, 4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 0 → 0 → 0",
          body:
            "solve(2, 2) returns 0, so solve(1, 3) returns 0, so solve(0, 4) returns 0. \"zzazz\" is already a palindrome.\n\nOn a mismatch the call instead forks into `1 + min(solve(i+1, j), solve(i, j-1))` - two branches that re-solve the same substrings over and over, which is why this version is exponential.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack unwinds",
              frames: [
                { name: "solve(0, 4)", args: "returns 0", state: "done" },
                { name: "solve(1, 3)", args: "returns 0", state: "done" },
                { name: "solve(2, 2)", args: "returns 0", state: "done" },
              ],
            },
            { kind: "answer", label: "return", value: "0", sub: '"zzazz" is already a palindrome' },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill a table for every substring, shortest first: wrap equal ends for free, otherwise pay 1 plus the cheaper inner cut.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = n × n table of zeros        # dp[i][j] = answer for s[i..j]",
        "for length in 2 .. n:",
        "    for i in 0 .. n - length:",
        "        j = i + length - 1",
        "        if s[i] == s[j]:",
        "            dp[i][j] = dp[i + 1][j - 1]",
        "        else:",
        "            dp[i][j] = 1 + min(dp[i + 1][j], dp[i][j - 1])",
        "return dp[0][n - 1]",
      ],
      code: `def min_insertions(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table over every substring",
          body:
            "`dp[i][j]` = min insertions to make `s[i..j]` a palindrome. The diagonal (single characters) and everything below it (empty substrings) is 0 - both are already palindromes.\n\nFill by increasing length, so every inner substring is ready before the substring that wraps it. `dp[0][4]` (top right) is the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "·", "·", "·", "·"],
                ["1", "0", "0", "·", "·", "·"],
                ["2", "0", "0", "0", "·", "·"],
                ["3", "0", "0", "0", "0", "·"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              caption: "dp[i][j] = min insertions for s[i..j] · lower triangle = 0",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "length 2, i = 0: compare 'z' with 'z'",
          body:
            "The first substring of length 2 is `s[0..1] = 'zz'`. Compare its ends before writing anything into the table.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "·", "·", "·", "·"],
                ["1", "0", "0", "·", "·", "·"],
                ["2", "0", "0", "0", "·", "·"],
                ["3", "0", "0", "0", "0", "·"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,2": "active" },
              caption: "the cell being computed: dp[0][1]",
            },
            { kind: "calc", left: "'z'", op: "==", right: "'z'", result: "True", verdict: "match", verdictText: "copy the inside" },
          ],
        },
        {
          title: "dp[0][1] = dp[1][0] = 0",
          body:
            "Matching ends wrap the inner substring `s[1..0]` - empty, because i > j - and an empty substring needs 0 insertions. So `dp[0][1] = 0`: 'zz' is already a palindrome.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "·", "·", "·"],
                ["1", "0", "0", "·", "·", "·"],
                ["2", "0", "0", "0", "·", "·"],
                ["3", "0", "0", "0", "0", "·"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,2": "found", "2,1": "compare" },
              caption: "dp[1][0] (below the diagonal) is 0",
            },
            { kind: "vars", items: [{ name: "dp[1][0]", value: "0" }, { name: "dp[0][1]", value: "0", state: "active" }] },
          ],
        },
        {
          title: "length 2, i = 1: 'z' vs 'a' → mismatch",
          body:
            "`s[1..2] = 'za'`: the ends differ, so at least one character must be inserted. Pay 1 and keep the cheaper of dropping the left end (`dp[2][2]`) or the right end (`dp[1][1]`).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "·", "·", "·"],
                ["1", "0", "0", "·", "·", "·"],
                ["2", "0", "0", "0", "·", "·"],
                ["3", "0", "0", "0", "0", "·"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "2,3": "active", "3,3": "compare", "2,2": "compare" },
              caption: "dp[1][2] reads dp[2][2] below and dp[1][1] left",
            },
            { kind: "calc", label: "dp[1][2]", left: "1", op: "+", right: "min(0, 0)", result: "1", verdict: "too-big", verdictText: "one insertion needed" },
          ],
        },
        {
          title: "Finish the length-2 stripe",
          body:
            "`dp[2][3]` ('az'): ends differ → `1 + min(0, 0) = 1`. `dp[3][4]` ('zz'): ends match → `dp[4][3] = 0`.\n\nThe stripe reads 0, 1, 1, 0 - only 'zz' pairs are free.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "·", "·", "·"],
                ["1", "0", "0", "1", "·", "·"],
                ["2", "0", "0", "0", "1", "·"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,2": "visited", "2,3": "found", "3,4": "found", "4,5": "found" },
              caption: "length 2 done",
            },
          ],
        },
        {
          title: "length 3, i = 0: 1 + min(1, 0)",
          body:
            "`s[0..2] = 'zza'`: 'z' and 'a' differ. Read the two neighbours: `dp[1][2] = 1` (below) and `dp[0][1] = 0` (left) → `dp[0][2] = 1 + min(1, 0) = 1`.\n\nThe left neighbour wins here: 'zz' was already solved for free.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "·", "·", "·"],
                ["1", "0", "0", "1", "·", "·"],
                ["2", "0", "0", "0", "1", "·"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,3": "active", "2,3": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[0][2]", left: "1", op: "+", right: "min(1, 0)", result: "1" },
          ],
        },
        {
          title: "length 3, i = 1: 'z' == 'z' → 0",
          body:
            "`s[1..3] = 'zaz'`: the ends match, so `dp[1][3] = dp[2][2] = 0` - it is already a palindrome.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "1", "·", "·"],
                ["1", "0", "0", "1", "0", "·"],
                ["2", "0", "0", "0", "1", "·"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "2,4": "found", "3,3": "compare" },
            },
            { kind: "calc", left: "'z'", op: "==", right: "'z'", result: "True", verdict: "match", verdictText: "dp[2][2] = 0" },
          ],
        },
        {
          title: "length 3, i = 2: 1 + min(0, 1) = 1",
          body:
            "`s[2..4] = 'azz'`: 'a' and 'z' differ. `dp[3][4] = 0` (below) and `dp[2][3] = 1` (left) → `dp[2][4] = 1 + min(0, 1) = 1`.\n\nThis time the lower neighbour wins.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["z", "z", "a", "z", "z"],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "1", "·", "·"],
                ["1", "0", "0", "1", "0", "·"],
                ["2", "0", "0", "0", "1", "·"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "3,5": "active", "4,5": "compare", "3,4": "compare" },
            },
            { kind: "calc", label: "dp[2][4]", left: "1", op: "+", right: "min(0, 1)", result: "1" },
          ],
        },
        {
          title: "length 4: both copy their inside",
          body:
            "`dp[0][3]`: `s[0] = 'z'` equals `s[3] = 'z'` → copy `dp[1][2] = 1`. `dp[1][4]`: `s[1] = 'z'` equals `s[4] = 'z'` → copy `dp[2][3] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "1", "1", "·"],
                ["1", "0", "0", "1", "0", "1"],
                ["2", "0", "0", "0", "1", "1"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,4": "found", "2,5": "found" },
              caption: "length 4 done",
            },
            {
              kind: "vars",
              items: [
                { name: "dp[0][3]", value: "dp[1][2] = 1" },
                { name: "dp[1][4]", value: "dp[2][3] = 1" },
              ],
            },
          ],
        },
        {
          title: "length 5: dp[0][4] = dp[1][3] = 0",
          body:
            "The full string wraps 'z' around 'zaz': `dp[0][4] = dp[1][3] = 0`. Return 0 - every character already has its mirror.\n\nEach of the ~n²/2 substrings was solved once: O(n²) time, O(n²) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3", "4"],
                ["0", "0", "0", "1", "1", "0"],
                ["1", "0", "0", "1", "0", "1"],
                ["2", "0", "0", "0", "1", "1"],
                ["3", "0", "0", "0", "0", "0"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "1,5": "found" },
              caption: "top-right corner = dp[0][4] = 0",
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "lcs-rolling",
      name: "LCS with a rolling row",
      tagline: "The longest palindromic subsequence is LCS(s, reverse(s)) - keep one row of that table and the answer is n minus it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "t = s[::-1]                    # the mirror string",
        "n = len(s)",
        "dp = [0] * (n + 1)             # one row of the LCS table",
        "for i in 1 .. n:",
        "    prev_diag = 0",
        "    for j in 1 .. n:",
        "        old = dp[j]           # dp[i-1][j] before it is overwritten",
        "        if s[i-1] == t[j-1]:",
        "            dp[j] = prev_diag + 1",
        "        else:",
        "            dp[j] = max(old, dp[j-1])",
        "        prev_diag = old",
        "return n - dp[n]              # n - LPS",
      ],
      code: `def min_insertions(s):
    t = s[::-1]
    n = len(s)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        prev_diag = 0
        for j in range(1, n + 1):
            old = dp[j]
            if s[i - 1] == t[j - 1]:
                dp[j] = prev_diag + 1
            else:
                dp[j] = max(old, dp[j - 1])
            prev_diag = old
    return n - dp[n]`,
      steps: [
        {
          title: "The palindrome hides in an LCS",
          body:
            "A palindrome built from `s` matches characters from the front with characters from the back - that is exactly a common subsequence of `s` and `reverse(s)`. The longest palindromic subsequence (LPS) is therefore `LCS(s, s[::-1])`.\n\nEvery character outside that subsequence needs one inserted partner, so the answer is `n - LPS`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["z", "z", "a", "z", "z"] },
            { kind: "array", label: "s[::-1]", chars: true, values: ["z", "z", "a", "z", "z"], caption: "same here - s is a palindrome" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "One rolling row of the LCS table",
          body:
            "`dp[j]` = LCS of the first `i` characters of `s` and the first `j` of `t`. Row by row we only need the previous row, so a single array is enough - `prev_diag` saves the value the next cell needs as its diagonal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp (row 0)",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              caption: "dp[j] = LCS for t[:j]",
            },
            { kind: "vars", items: [{ name: "prev_diag", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 1: 'z' == 'z'",
          body:
            "First comparison: `s[0] = 'z'` against `t[0] = 'z'`. A match takes the diagonal plus one: `dp[1] = prev_diag + 1 = 0 + 1 = 1`.\n\nThen `prev_diag` becomes the old `dp[1]` (0).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0, 0, 0, 0],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 1: "active", 0: "compare" },
            },
            { kind: "calc", left: "'z'", op: "==", right: "'z'", result: "True", verdict: "match", verdictText: "prev_diag + 1" },
            { kind: "vars", items: [{ name: "prev_diag", value: "0" }, { name: "old", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 3: mismatch copies the left",
          body:
            "`t[2] = 'a'` differs, so `dp[3] = max(old = 0, dp[2] = 1) = 1` - the best of the cell above and the cell to the left.\n\nj = 4 and j = 5 match 'z' again, so the row ends `[0, 1, 1, 1, 1, 1]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 0, 0],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 3: "active", 2: "compare" },
            },
            { kind: "calc", left: "max(0, 1)", op: "=", right: "dp[3]", result: "1" },
          ],
        },
        {
          title: "Row i = 1 done: [0, 1, 1, 1, 1, 1]",
          body:
            "The second 'z' of the row matches at j = 4 and j = 5 as well: `dp[4] = dp[5] = 0 + 1 = 1`.\n\nLCS('z', 'zzazz') = 1, exactly as expected.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 1, 1],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "row", value: "i = 1", state: "active" }] },
          ],
        },
        {
          title: "i = 2, j = 2: the match stacks",
          body:
            "Second 'z': at j = 2, `prev_diag` holds 1 (dp[1] of the previous row) → `dp[2] = 1 + 1 = 2`.\n\nRow 2 ends `[0, 1, 2, 2, 2, 2]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 2, 2],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 2: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 3: 'a' matches at j = 3",
          body:
            "`s[2] = 'a'` only equals `t[2] = 'a'`, at j = 3. There `prev_diag = dp[2]` from row 2 = 2 → `dp[3] = 2 + 1 = 3`.\n\nEverywhere else this row copies its left value: row 3 ends `[0, 1, 2, 3, 3, 3]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 3, 3],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 3: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 4 and 5: the last z's",
          body:
            "Row 4 matches at j = 4 and j = 5 with `prev_diag = 3`: ends `[0, 1, 2, 3, 4, 4]`. Row 5 does it once more, and the last cell takes `prev_diag = 4`: `dp[5] = 4 + 1 = 5`.\n\nThe whole string is a palindromic subsequence of itself.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 1, 2, 3, 4, 5],
              indexLabels: ["∅", "z", "z", "a", "z", "z"],
              states: { 5: "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Return 5 − 5 = 0",
          body:
            "`n - dp[n] = 5 - 5 = 0`: no insertions needed. For 'mbadm' the LCS with its reverse is only 3, so the answer there would be `5 - 3 = 2`.\n\nO(n²) time with O(n) space - the reference solution.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
            { kind: "answer", label: "return", value: "0", sub: "n − LPS = 5 − 5 · O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
