import type { Lesson } from "../../lib/types";

export const strangePrinter: Lesson = {
  question: 664,
  statement:
    "There is a strange printer with two peculiar rules: each turn it prints a sequence of one single character, and it prints over any positions, overwriting whatever was already there. Given a string `s`, return the minimum number of turns needed to print exactly `s`.",
  example: {
    input: 's = "aaabbb"',
    output: "2",
    explanation: "Turn 1 prints 'aaa' over positions 0-2, turn 2 prints 'bbb' over 3-5. (Also 'aba' needs 2: print 'aaa', then overwrite the middle with 'b'.)",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try printing the last character separately, or for free on top of an earlier equal character - with no memory.",
      time: "Exponential",
      space: "O(n)",
      pseudocode: [
        "def solve(i, j):",
        "    if i > j: return 0",
        "    best = solve(i, j-1) + 1",
        "    for k in range(i, j):",
        "        if s[k] == s[j]:",
        "            best = min(best, solve(i, k) + solve(k+1, j-1))",
        "    return best",
        "return solve(0, n-1)",
      ],
      code: `def strange_printer(s):
    def solve(i, j):
        if i > j:
            return 0
        best = solve(i, j - 1) + 1
        for k in range(i, j):
            if s[k] == s[j]:
                best = min(best, solve(i, k) + solve(k + 1, j - 1))
        return best
    return solve(0, len(s) - 1)`,
      steps: [
        {
          title: "Start solve(0, 2) on 'aba'",
          body:
            "`solve(i, j)` answers one question: how many turns print exactly `s[i..j]`? Start with the whole string - `i = 0`, `j = 2`.\n\nNo base case applies, so the first guess is the lazy one: print `s[i..j-1]` and spend one extra turn on the last character. But it has to recurse before it can add that 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 2)", args: "s[0..2] = 'aba'", state: "active" }],
            },
          ],
        },
        {
          title: "Deepest range: solve(0, 0) = 1",
          body:
            "Follow the `j - 1` calls: `solve(0, 1)` needs `solve(0, 0)`, which asks `solve(0, -1)`. That empty range hits the base case and returns 0.\n\nSo the single character gets `best = 0 + 1 = 1`, its loop has no k, and 1 travels back up the stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 0)", args: "one character", state: "active" },
                { name: "solve(0, 1)", args: "waiting", state: "waiting" },
                { name: "solve(0, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "solve(0, 1): lazy candidate 1 + 1 = 2",
          body:
            "One level up the child returned 1, so printing `'a'` then a separate turn for `'b'` costs `1 + 1 = 2`.\n\nThat is the value `best` starts with - before the loop looks for something cheaper.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "k = 0: 'a' == 'b' → no reuse",
          body:
            "The loop asks whether the last character was already printed by an earlier turn: if `s[k] == s[j]`, the turn that prints `s[k]` can also print `s[j]`.\n\nHere `'a' == 'b'` is False - no saving. `solve(0, 1)` returns 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "k", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "solve(0, 2): lazy candidate 2 + 1 = 3",
          body:
            "Back at the top range `'aba'`: `solve(0, 1) = 2`, so printing the first two characters and then a fresh turn for the last `'a'` costs `2 + 1 = 3`.\n\nNow the loop gets a chance to beat it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "k = 0: 'a' matches → 1 + 1 = 2",
          body:
            "`k = 0`: `s[0] == s[2]`, both `'a'`. So the turn that prints the left `'a'` can also paint the right one: the cost is `solve(0, 0) + solve(1, 1) = 1 + 1 = 2`.\n\nThe middle `'b'` still needs its own turn, but it is printed *between* two `'a'` prints - exactly what `solve(k+1, j-1)` covers.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "k", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "same 'a' turn", tone: "mint" }],
            },
            { kind: "calc", label: "reuse candidate", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "min(best, candidate)", left: "min(3, 2)", op: "=", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 1: 'b' ≠ 'a' → nothing cheaper",
          body:
            "The last k, `k = 1`, compares `'b'` with `'a'` - False. The loop is exhausted with `best = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "k", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
          ],
        },
        {
          title: "Return 2",
          body:
            "`solve(0, 2)` returns 2: print `'aaa'` in turn 1, then overwrite the middle with `'b'` in turn 2.\n\nCorrect - but this function re-solves the same ranges over and over, so its call tree explodes exponentially.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Same range, many times",
            text: "solve(0, 1) and solve(1, 2) overlap in bigger strings, and every overlap is recomputed from scratch. On 'aaabbb' the same code returns 2 after thousands of calls.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "2", sub: "print 'aaa', then 'b' in the middle" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "The same recurrence, but every range's answer is cached - each (i, j) is solved once.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def solve(i, j):",
        "    if i > j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    best = solve(i, j-1) + 1",
        "    for k in range(i, j):",
        "        if s[k] == s[j]:",
        "            best = min(best, solve(i, k) + solve(k+1, j-1))",
        "    memo[(i, j)] = best",
        "    return best",
        "return solve(0, n-1)",
      ],
      code: `def strange_printer(s):
    memo = {}
    def solve(i, j):
        if i > j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        best = solve(i, j - 1) + 1
        for k in range(i, j):
            if s[k] == s[j]:
                best = min(best, solve(i, k) + solve(k + 1, j - 1))
        memo[(i, j)] = best
        return best
    return solve(0, len(s) - 1)`,
      steps: [
        {
          title: "Memo empty, call solve(0, 5)",
          body:
            "Now the same recursion runs on `'aaabbb'`, but with a dictionary in front of it. Before any work, line 6 asks: has this exact range been solved before?\n\n`memo` is empty, so `(0, 5)` misses and the range is computed normally.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "active", 5: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing solved yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 5)", args: "'aaabbb'", state: "active" }],
            },
          ],
        },
        {
          title: "(0, 1): 1 + 1 = 2, then reuse 1 + 0 = 1",
          body:
            "The left spine bottoms out at `solve(0, 0) = 0 + 1 = 1`, stored as `memo[(0, 0)]`. Then `solve(0, 1)` on `'aa'`: the lazy candidate is `1 + 1 = 2`, but `s[0] == s[1]`, so `solve(0, 0) + solve(1, 0) = 1 + 0 = 1`.\n\n`min(2, 1) = 1` is stored under `(0, 1)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "same 'a'", tone: "mint" }],
            },
            { kind: "calc", label: "lazy", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "reuse", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 0)", value: "1", state: "muted" },
                { key: "(0, 1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 2): 'aaa' → 1",
          body:
            "Same story for `'aaa'`: the lazy candidate is `solve(0, 1) + 1 = 1 + 1 = 2`, and reusing the last `'a'` on `k = 1` gives `solve(0, 1) + solve(2, 1) = 1 + 0 = 1`.\n\nStored: `memo[(0, 2)] = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "k", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "lazy", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "reuse", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "1", state: "muted" },
                { key: "(0, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 3): no 'b' to reuse → 2",
          body:
            "Range `'aaab'`: the lazy candidate is `solve(0, 2) + 1 = 1 + 1 = 2`.\n\nThe loop checks every k in 0..2 for a `'b'` - there is none, so nothing improves and `memo[(0, 3)] = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 2)", value: "1", state: "muted" },
                { key: "(0, 3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 4): lazy 2 + 1 = 3, reuse 2 + 0 = 2",
          body:
            "Range `'aaabb'`: lazy gives `solve(0, 3) + 1 = 2 + 1 = 3`. At `k = 3` the last `'b'` matches an earlier `'b'`, so the candidate is `solve(0, 3) + solve(4, 3) = 2 + 0 = 2`.\n\n`min(3, 2) = 2` is stored under `(0, 4)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "k", index: 3 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "lazy", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "reuse", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 3)", value: "2", state: "muted" },
                { key: "(0, 4)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at (0, 5): lazy 2 + 1 = 3",
          body:
            "The spine has unwound - `solve(0, 4)` returned 2 - so the lazy candidate for the full string is `2 + 1 = 3`.\n\nThen the loop tries to beat it at the `'b'` positions.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "active", 5: "active" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "k = 3 and k = 4: memo hits give 3, then 2",
          body:
            "`k = 3`: `solve(0, 3)` is already in `memo` → 2, and `solve(4, 4) = 1`, so `2 + 1 = 3`. No gain.\n\n`k = 4`: `solve(0, 4)` is in `memo` → 2, and `solve(5, 4) = 0`, so `2 + 0 = 2` - a new best. The two lookups that used to be full recursive calls now cost nothing.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why the memo pays off",
            text: "solve(0, 3) and solve(0, 4) were each computed once and are now answered instantly. There are only O(n²) ranges, each doing O(n) work - hence O(n³).",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 3: "compare", 4: "compare", 5: "active" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "k = 3", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "k = 4", left: "2", op: "+", right: "0", result: "2" },
            { kind: "calc", label: "min", left: "min(3, 2)", op: "=", right: "2", result: "2" },
          ],
        },
        {
          title: "Return 2",
          body:
            "`memo[(0, 5)] = 2` and the top call returns it. Every range was solved at most once, so the exponential tree became a table of O(n²) entries.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP (bottom-up)",
      tagline: "Fill a table of every range from short to long - no recursion, no stack limit.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = n x n grid of 0",
        "for i in range(n): dp[i][i] = 1",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        dp[i][j] = dp[i][j-1] + 1",
        "        for k in range(i, j):",
        "            if s[k] == s[j]:",
        "                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j-1])",
        "return dp[0][n-1]",
      ],
      code: `def strange_printer(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = dp[i][j - 1] + 1
            for k in range(i, j):
                if s[k] == s[j]:
                    dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j - 1])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Seed the diagonal: every single character = 1",
          body:
            "The same recurrence, but read from the table instead of the call stack. `dp[i][j]` = the fewest turns for `s[i..j]`.\n\nLength-1 ranges are the base: one character, one turn. Six cells on the diagonal become 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, "·", "·", "·", "·", "·"],
                ["1", "·", 1, "·", "·", "·", "·"],
                ["2", "·", "·", 1, "·", "·", "·"],
                ["3", "·", "·", "·", 1, "·", "·"],
                ["4", "·", "·", "·", "·", 1, "·"],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found", "6,6": "found" },
              caption: "dp[i][j] = min turns for s[i..j] · the answer will sit at dp[0][5] (top right)",
            },
          ],
        },
        {
          title: "length 2: dp[2][3] = 'ab' → 1 + 1 = 2",
          body:
            "For every range of length 2, start with the lazy candidate `dp[i][j-1] + 1`. For `(2, 3)` that is `dp[2][2] + 1 = 1 + 1 = 2`.\n\nThe loop then checks k: `s[2] = 'a'` differs from `s[3] = 'b'`, so nothing improves. Ranges `'aa'` and `'bb'` do find a match and stay at 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, "·", "·", "·", "·"],
                ["1", "·", 1, 1, "·", "·", "·"],
                ["2", "·", "·", 1, 2, "·", "·"],
                ["3", "·", "·", "·", 1, 1, "·"],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "3,4": "active", "1,2": "found", "2,3": "found", "4,5": "found", "5,6": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "length 3: dp[2][4] = 'abb' → min(3, 2) = 2",
          body:
            "Range `s[2..4] = 'abb'`: lazy gives `dp[2][3] + 1 = 2 + 1 = 3`.\n\nAt `k = 3` the `'b'` matches `s[4] = 'b'`: `dp[2][3] + dp[4][3] = 2 + 0 = 2` (`dp[4][3]` is an empty range, 0). The minimum wins: 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, 1, "·", "·", "·"],
                ["1", "·", 1, 1, 2, "·", "·"],
                ["2", "·", "·", 1, 2, 2, "·"],
                ["3", "·", "·", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "3,5": "active", "3,4": "compare", "5,4": "compare" },
            },
            { kind: "calc", label: "lazy", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "reuse k = 3", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "length 4: dp[1][4] = 'aabb' → min(3, 2) = 2",
          body:
            "Every longer range reuses shorter ones that are already filled. For `s[1..4] = 'aabb'`: lazy `dp[1][3] + 1 = 2 + 1 = 3`, then `k = 3` matches the last `'b'`: `dp[1][3] + dp[4][3] = 2 + 0 = 2`.\n\nNote `dp[1][3]` (the `'aab'` cell) is read straight from the table - it was filled by the previous length pass.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, 1, 2, "·", "·"],
                ["1", "·", 1, 1, 2, 2, "·"],
                ["2", "·", "·", 1, 2, 2, 2],
                ["3", "·", "·", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "2,5": "active", "2,4": "compare", "5,4": "compare" },
            },
            { kind: "calc", label: "lazy", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "reuse k = 3", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "length 5: dp[0][4] = 'aaabb' → 2",
          body:
            "For `s[0..4] = 'aaabb'`: lazy `dp[0][3] + 1 = 2 + 1 = 3`, then the matching `'b'` at `k = 3` gives `dp[0][3] + dp[4][3] = 2 + 0 = 2`.\n\nEach pass reads only cells from shorter ranges, so the order guarantees they are already computed.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, 1, 2, 2, "·"],
                ["1", "·", 1, 1, 2, 2, 2],
                ["2", "·", "·", 1, 2, 2, 2],
                ["3", "·", "·", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "1,5": "active", "1,4": "compare", "5,4": "compare" },
            },
            { kind: "calc", label: "lazy", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "reuse k = 3", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "length 6: dp[0][5] → min(3, 3, 2) = 2",
          body:
            "The last cell, `s[0..5] = 'aaabbb'`. Lazy: `dp[0][4] + 1 = 2 + 1 = 3`.\n\n`k = 3`: `dp[0][3] + dp[4][4] = 2 + 1 = 3` - no gain. `k = 4`: `dp[0][4] + dp[5][4] = 2 + 0 = 2` - the `'b'` at 4 rides on the turn that prints 0..4's `'b'`. The minimum is 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, 1, 2, 2, 2],
                ["1", "·", 1, 1, 2, 2, 2],
                ["2", "·", "·", 1, 2, 2, 2],
                ["3", "·", "·", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: {
                "1,6": "active",
                "1,4": "compare",
                "5,5": "compare",
                "1,5": "compare",
                "6,5": "compare",
              },
            },
            { kind: "calc", label: "lazy", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "k = 3", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "k = 4", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "Return dp[0][5] = 2",
          body:
            "The top-right cell holds the answer for the whole string: 2.\n\nEvery cell costs O(n) to compute and there are O(n²) cells - O(n³) time, O(n²) space, and no recursion depth to worry about.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 1, 1, 2, 2, 2],
                ["1", "·", 1, 1, 2, 2, 2],
                ["2", "·", "·", 1, 2, 2, 2],
                ["3", "·", "·", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·", 1, 1],
                ["5", "·", "·", "·", "·", "·", 1],
              ],
              states: { "1,6": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
