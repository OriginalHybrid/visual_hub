import type { Lesson } from "../../lib/types";

export const longestPalindromicSubsequenceII: Lesson = {
  question: 1682,
  statement:
    "A subsequence of `s` is a **good palindromic subsequence** if it is a palindrome, has even length, and no two consecutive characters are equal - except the two middle ones. Return the length of the longest good palindromic subsequence of `s`.",
  example: {
    input: 's = "bbabab"',
    output: "4",
    explanation: 'The longest good palindromic subsequence is "baab" (indices 1, 2, 4, 5): the outer pair b differs from the middle pair aa, which is allowed to match.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every subsequence and test the three rules literally.",
      time: "O(2^n · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in 1 .. 2^n - 1:",
        "    t = subsequence of s chosen by mask",
        "    if t is not a palindrome or len(t) is odd: continue",
        "    if some adjacent pair before the middle is equal: continue",
        "    best = max(best, len(t))",
        "return best",
      ],
      code: `def longest_palindrome_subseq(s):
    n = len(s)
    best = 0
    for mask in range(1, 1 << n):
        t = [s[i] for i in range(n) if mask >> i & 1]
        if t != t[::-1] or len(t) % 2:
            continue
        if any(t[i] == t[i + 1] for i in range(len(t) // 2 - 1)):
            continue
        best = max(best, len(t))
    return best`,
      steps: [
        {
          title: "Every subsequence is a mask",
          body:
            "A subsequence is any subset of indices kept in order, so a bitmask from `1` to `2^n - 1` generates them all. For `n = 6` that is **63 candidates**.\n\nFor each one we check: palindrome? even length? consecutive characters different except the middle pair?",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "b", "a", "b", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "masks", value: "2^6 - 1 = 63" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Mask 1,2,4,5 gives \"baab\"",
          body:
            "Keeping indices 1, 2, 4 and 5 produces `b a a b`. The chosen cells are highlighted; the extracted subsequence is shown below them.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 1: "active", 2: "active", 4: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["b", "a", "a", "b"],
              caption: "subsequence extracted from the mask",
            },
          ],
        },
        {
          title: "Is \"baab\" a palindrome?",
          body:
            "Reverse `t`: it reads `b a a b` backwards too - a palindrome. Length 4 is even, so the first two rules pass.\n\nAn odd-length candidate would stop here: a good palindrome must have an even length.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["b", "a", "a", "b"] },
            { kind: "array", label: "reversed", chars: true, values: ["b", "a", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "palindrome", value: "yes", state: "found" },
                { name: "length", value: "4 (even)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pairs: only the middle may match",
          body:
            "Walk adjacent pairs from the outside: `b-a` and `a-b` must differ, while the middle `a-a` is the one allowed match.\n\nThe check only needs the first half - the second half mirrors it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["b", "a", "a", "b"],
              connectors: [
                { from: 0, to: 1, label: "b≠a", tone: "mint" },
                { from: 1, to: 2, label: "middle", tone: "amber" },
                { from: 2, to: 3, label: "a≠b", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs checked", value: "i = 0 only" },
                { name: "best", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "\"babab\" is length 5: rejected",
          body:
            "Indices 1 to 5 give `b a b a b` - a perfect palindrome with all neighbours different, but **odd** length, so it is not a good palindromic subsequence.\n\nThis is the trap: the ordinary longest palindromic subsequence can be longer than the good one.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["b", "a", "b", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "palindrome", value: "yes" },
                { name: "length", value: "5 (odd)", state: "muted" },
                { name: "verdict", value: "rejected", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "\"bbbb\" is even but fails",
          body:
            "Indices 0, 1, 3, 5 give `b b b b`: a palindrome of even length. But the first adjacent pair `b-b` is equal and it is **not** the middle pair, so this one is rejected too.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["b", "b", "b", "b"],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "b=b early", tone: "amber" }],
            },
          ],
        },
        {
          title: "Answer 4",
          body:
            "All 63 subsequences are tested and the best good one has length 4. Exponential work for a tiny answer - the next approaches exploit the palindrome structure instead.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "\"baab\"" }],
        },
      ],
    },
    {
      id: "memo-interval-dfs",
      name: "Memoized interval DFS",
      tagline: "Grow matching pairs from the outside in; remember the last pair's letter so neighbours differ.",
      time: "O(n² · 26)",
      space: "O(n² · 26)",
      pseudocode: [
        "dfs(i, j, prev):",
        "    if i >= j: return 0",
        "    if s[i] == s[j] and s[i] != prev:",
        "        return 2 + dfs(i + 1, j - 1, s[i])",
        "    return max(dfs(i + 1, j, prev), dfs(i, j - 1, prev))",
        "return dfs(0, n - 1, \"none\")",
      ],
      code: `from functools import lru_cache

def longest_palindrome_subseq(s):
    @lru_cache(None)
    def dfs(i, j, prev):
        if i >= j:
            return 0
        if s[i] == s[j] and s[i] != prev:
            return 2 + dfs(i + 1, j - 1, s[i])
        return max(dfs(i + 1, j, prev), dfs(i, j - 1, prev))
    return dfs(0, len(s) - 1, "")`,
      steps: [
        {
          title: "The state: interval + last pair",
          body:
            "`dfs(i, j, prev)` asks: what is the longest good palindrome inside `s[i..j]` if the pair just outside it used the letter `prev`?\n\nThe next pair inward must differ from `prev`, and `\"none\"` means nothing is outside yet.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "5" },
                { name: "prev", value: "none" },
              ],
            },
          ],
        },
        {
          title: "dfs(0,5): ends match \"b\"",
          body:
            "`s[0] = b` equals `s[5] = b`, and `prev` is empty, so this pair is legal. Both cells are compared first: the ends match and nothing blocks them.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 0: "compare", 5: "compare" },
              window: { from: 1, to: 4 },
              connectors: [{ from: 0, to: 5, label: "b = b", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0, j=5, prev=none", state: "active" }],
            },
          ],
        },
        {
          title: "Take the pair: 2 + dfs(1,4,\"b\")",
          body:
            "The pair is accepted, so it contributes `2` and we shrink the interval: `dfs(1, 4, \"b\")`. The parent frame waits for that result.\n\nThe `prev = b` now forbids the next inner pair from being `b`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1, j=4, prev=b", state: "active" },
                { name: "dfs", args: "i=0, j=5, prev=none", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 0: "found", 5: "found" },
              window: { from: 1, to: 4 },
            },
          ],
        },
        {
          title: "dfs(1,4,\"b\"): ends differ",
          body:
            "`s[1] = b` but `s[4] = a` - they cannot form a pair. So drop one end and take the better of the two smaller intervals: `max(dfs(2,4,\"b\"), dfs(1,3,\"b\"))`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 1: "compare", 4: "compare" },
              window: { from: 1, to: 4 },
              connectors: [{ from: 1, to: 4, label: "b ≠ a", tone: "muted" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1, j=4, prev=b", state: "active" },
                { name: "dfs", args: "i=0, j=5, prev=none", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2,4,\"b\"): \"a\" pairs with \"a\"",
          body:
            "`s[2] = a` equals `s[4] = a`, and `a` differs from `prev = b`, so this pair is accepted: `2 + dfs(3, 3, \"a\")`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 2: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
              connectors: [{ from: 2, to: 4, label: "a = a", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2, j=4, prev=b", state: "active" },
                { name: "dfs", args: "i=1, j=4, prev=b", state: "waiting" },
                { name: "dfs", args: "i=0, j=5, prev=none", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: dfs(3,3) = 0",
          body:
            "The interval collapses to one index (`i >= j`), and a single character can never be part of an even palindrome, so it returns `0`.\n\nThat makes `dfs(2,4,\"b\") = 2 + 0 = 2`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3, j=3, prev=a", state: "active" },
                { name: "dfs", args: "i=2, j=4, prev=b", state: "waiting" },
                { name: "dfs", args: "i=1, j=4, prev=b", state: "waiting" },
                { name: "dfs", args: "i=0, j=5, prev=none", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "dfs(1,3,\"b\"): pair blocked by prev",
          body:
            "`s[1] = b` equals `s[3] = b`, but the enclosing pair already used `b` - two matching pairs with the same letter would sit next to each other, which is forbidden.\n\nSo it splits again, and both sides are empty: this branch returns `0`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 1: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
              connectors: [{ from: 1, to: 3, label: "b = b but prev = b", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "b", state: "muted" },
                { name: "ends", value: "b, b", state: "muted" },
                { name: "verdict", value: "blocked", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Back up: 2 + 2 = 4",
          body:
            "`dfs(1,4,\"b\") = max(2, 0) = 2`, and the outermost frame adds its own pair: `2 + 2 = 4`.\n\nWith `lru_cache` every `(i, j, prev)` is solved once, so the exponential tree becomes `O(n² · 26)` states.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0, j=5, prev=none", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "\"baab\"" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Bottom-up interval DP",
      tagline: "dp[i][j][c] = best good palindrome in s[i..j] whose outer pair is letter c.",
      time: "O(n² · 26)",
      space: "O(n² · 26)",
      pseudocode: [
        "dp[i][j][c] = best good palindrome in s[i..j] with outer pair c",
        "for i from n-1 down to 0:",
        "    for j from i+1 to n-1:",
        "        a, b = s[i], s[j]",
        "        if j == i+1:",
        "            if a == b: dp[i][j][a] = 2",
        "            continue",
        "        for c in 0 .. 25:",
        "            if a == b and a != c:",
        "                dp[i][j][a] = max(dp[i][j][a], dp[i+1][j-1][c] + 2)",
        "            dp[i][j][c] = max(dp[i][j][c], dp[i+1][j][c], dp[i][j-1][c])",
        "return max(dp[0][n-1])",
      ],
      code: `def longest_palindrome_subseq(s):
    n = len(s)
    dp = [[[0] * 26 for _ in range(n)] for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            a, b = ord(s[i]) - 97, ord(s[j]) - 97
            if j == i + 1:
                if a == b:
                    dp[i][j][a] = 2
                continue
            for c in range(26):
                if a == b and a != c:
                    dp[i][j][a] = max(dp[i][j][a], dp[i+1][j-1][c] + 2)
                dp[i][j][c] = max(dp[i][j][c], dp[i+1][j][c], dp[i][j-1][c])
    return max(dp[0][n-1])`,
      steps: [
        {
          title: "The state: interval + outer letter",
          body:
            "Instead of recursing, fill a table. `dp[i][j][c]` stores the best good palindrome inside `s[i..j]` whose outermost pair is the letter `c`.\n\nIntervals are processed by growing length: `i` goes down, `j` goes up, so every shorter interval is ready when needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "table", value: "dp[n][n][26]" },
                { name: "dp[i][j][c]", value: "best with outer pair c" },
              ],
            },
          ],
        },
        {
          title: "Base: [0,1] = \"bb\" -> 2",
          body:
            "For a length-2 interval with equal ends, the pair itself is a good palindrome of length 2: `dp[0][1][b] = 2`.\n\nThis is the seed - every longer good palindrome is built by wrapping `+2` around a shorter one.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "dp[0][1]",
              entries: [{ key: "b", value: "2", state: "new" }],
              emptyHint: "all other letters 0",
            },
          ],
        },
        {
          title: "Length 2, different letters: [1,2]",
          body:
            "`s[1] = b` and `s[2] = a` differ, so there is no pair to seed: `dp[1][2]` stays all zeros.\n\nThe `continue` skips the rest of the loop for length-2 intervals - they have no shorter interval inside worth copying from.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "hash", label: "dp[1][2]", entries: [], emptyHint: "b ≠ a -> nothing stored" },
          ],
        },
        {
          title: "Length 3: [2,4] = \"aba\"",
          body:
            "The ends `a` and `a` match. For every `c` different from `a`, we may wrap the inner interval `[3,3]` (empty, all zeros): `dp[2][4][a] = 0 + 2 = 2`.\n\nFor `c = a` the wrap is forbidden - that would put two `a` pairs side by side.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 2: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "hash",
              label: "dp[2][4]",
              entries: [{ key: "a", value: "2", state: "new" }],
              emptyHint: "other letters 0",
            },
          ],
        },
        {
          title: "Propagate from shorter intervals",
          body:
            "When the ends differ there is no new pair, but the best palindrome may live entirely in a sub-interval: `dp[i][j][c] = max(dp[i+1][j][c], dp[i][j-1][c])`.\n\nFor `[1,4] = \"baba\"`: the ends `b` and `a` differ, `[1,3] = \"bab\"` stored `b -> 2` and `[2,4] = \"aba\"` stored `a -> 2`, so `dp[1][4]` inherits both.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              window: { from: 1, to: 4 },
              states: { 1: "compare", 4: "compare" },
            },
            {
              kind: "hash",
              label: "dp[1][4]",
              entries: [
                { key: "b", value: "2", state: "new" },
                { key: "a", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Length 5: [1,5] = \"babab\"",
          body:
            "Ends `b` and `b` match. Wrapping the inner `[2,4]` whose `a` entry is 2: `dp[1][5][b] = 2 + 2 = 4` (choose `c = a`).\n\nChoosing `c = b` is forbidden, and the other letters would add only `0`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 1: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "dp[1][5]",
              entries: [{ key: "b", value: "4", state: "new" }],
            },
          ],
        },
        {
          title: "Full interval [0,5]",
          body:
            "Ends are `b` and `b`, and the inner `[1,4]` has `a -> 2`: `dp[0][5][b] = 2 + 2 = 4`.\n\nThe answer is the best entry of `dp[0][n-1]` over all 26 letters.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "a", "b", "a", "b"],
              states: { 0: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "dp[0][5]",
              entries: [{ key: "b", value: "4", state: "found" }],
              emptyHint: "max over all letters is 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n² · 26) time" },
          ],
        },
      ],
    },
  ],
};
