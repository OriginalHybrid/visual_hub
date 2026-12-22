import type { Lesson } from "../../lib/types";

export const shortestCommonSupersequence: Lesson = {
  question: 1092,
  statement:
    "Given two strings `str1` and `str2`, return the shortest string that has both `str1` and `str2` as subsequences. If several shortest answers exist, return any of them.",
  example: {
    input: 'str1 = "abac", str2 = "cab"',
    output: '"cabac"',
    explanation:
      '"cabac" contains "cab" (indices 0-2) and "abac" (indices 1-4) - the shared subsequence "ab" is written once, so the length is 4 + 3 - 2 = 5.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "At every mismatch try both orders and keep the shorter result - correct but exponential.",
      time: "O(2^(m + n))",
      space: "O(m + n)",
      pseudocode: [
        "def scs(s1, s2):",
        "    if s1 is empty: return s2",
        "    if s2 is empty: return s1",
        "    if s1[0] == s2[0]:",
        "        return s1[0] + scs(s1[1:], s2[1:])",
        "    skip1 = s1[0] + scs(s1[1:], s2)",
        "    skip2 = s2[0] + scs(s1, s2[1:])",
        "    return the shorter of skip1 and skip2",
      ],
      code: `def scs(s1, s2):
    if not s1:
        return s2
    if not s2:
        return s1
    if s1[0] == s2[0]:
        return s1[0] + scs(s1[1:], s2[1:])
    skip1 = s1[0] + scs(s1[1:], s2)
    skip2 = s2[0] + scs(s1, s2[1:])
    return skip1 if len(skip1) <= len(skip2) else skip2`,
      steps: [
        {
          title: "First characters: a vs c",
          body:
            "A shortest supersequence has to start with something. If the first characters of both strings agree, one copy satisfies both - otherwise we must try consuming from either string.\n\nHere `s1[0] = 'a'` and `s2[0] = 'c'` differ, so the recursion forks into two branches.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s1[0]", value: "a" },
                { name: "s2[0]", value: "c" },
                { name: "equal?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Branch 1: keep 'a'",
          body:
            "Option one: emit `s1[0] = 'a'` and solve the rest - `'a' + scs(\"bac\", \"cab\")`.\n\nThe outer call waits on the stack while this new call is explored.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "scs(s1, s2)", args: '"bac", "cab"', state: "active" },
                { name: "scs(s1, s2)", args: '"abac", "cab"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["c", "a", "b"],
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "Inside branch 1: b vs c",
          body:
            "The inner call compares `'b'` with `'c'` - a mismatch again, so it forks too. Every mismatch doubles the pending work.\n\nNothing computed in one branch is ever reused by another.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "scs(s1, s2)", args: '"bac", "cab"', state: "active" },
                { name: "scs(s1, s2)", args: '"abac", "cab"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "Branch 2: keep 'c', match 'a'",
          body:
            "Option two emits `s2[0] = 'c'` and recurses on `scs(\"abac\", \"ab\")`. There the front characters agree (`'a' == 'a'`), so a single `'a'` is emitted and both strings shrink: `scs(\"bac\", \"b\")`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "scs(s1, s2)", args: '"bac", "b"', state: "active" },
                { name: "scs(s1, s2)", args: '"abac", "ab"', state: "waiting" },
                { name: "scs(s1, s2)", args: '"abac", "cab"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 1: "found" },
              pointers: [{ name: "j", index: 2 }],
            },
          ],
        },
        {
          title: "The same subproblem, twice",
          body:
            "Follow the tree deeper and identical calls appear from different paths - `scs(\"ac\", \"ab\")` is reached twice, and each time its whole subtree is recomputed.\n\nMemoizing results by (i, j) would collapse these repeats... which is exactly what the DP table does next.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Exponential for nothing",
            text: "Just 4 and 3 characters already cause 19 calls. Every extra character roughly doubles that.",
          },
          visual: [
            {
              kind: "hash",
              label: "subproblems hit twice",
              entries: [
                { key: 'scs("ac", "ab")', value: "2 calls", state: "found" },
                { key: 'scs("bac", "b")', value: "2 calls", state: "found" },
                { key: 'scs("c", "b")', value: "2 calls" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total calls", value: "19" },
                { name: "distinct states", value: "fewer", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare candidates: 6 vs 5",
          body:
            "Both branches finally return: `skip1 = \"abacab\"` has length 6, `skip2 = \"cabac\"` has length 5. Since `len(skip1) <= len(skip2)` is false, the second is kept.\n\nAll that recursion only picked between two strings - a memoized table answers the same question in 20 cells.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "skip1", value: '"abacab" · 6' },
                { name: "skip2", value: '"cabac" · 5', state: "found" },
                { name: "keep", value: "skip2" },
              ],
            },
            { kind: "answer", label: "return", value: '"cabac"', sub: "the shorter branch" },
          ],
        },
      ],
    },
    {
      id: "scs-dp",
      name: "DP on SCS length",
      tagline: "Fill a table of shortest-supersequence lengths, then walk back from the corner to read the string.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp[i][j] = SCS length of str1[:i] and str2[:j]",
        "dp[i][0] = i, dp[0][j] = j        # one prefix is empty",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if str1[i-1] == str2[j-1]:",
        "            dp[i][j] = dp[i-1][j-1] + 1",
        "        else:",
        "            dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + 1",
        "i, j, out = m, n, []",
        "while i > 0 or j > 0:",
        "    if i > 0 and j > 0 and str1[i-1] == str2[j-1]:",
        "        out.append(str1[i-1]); i -= 1; j -= 1",
        "    elif i > 0 and (j == 0 or dp[i-1][j] <= dp[i][j-1]):",
        "        out.append(str1[i-1]); i -= 1",
        "    else:",
        "        out.append(str2[j-1]); j -= 1",
        "return reversed(out) joined",
      ],
      code: `def scs(str1, str2):
    m, n = len(str1), len(str2)
    dp = [[i + j for j in range(n + 1)] for i in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if str1[i - 1] == str2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = min(dp[i - 1][j], dp[i][j - 1]) + 1
    i, j, out = m, n, []
    while i or j:
        if i and j and str1[i - 1] == str2[j - 1]:
            out.append(str1[i - 1]); i -= 1; j -= 1
        elif i and (not j or dp[i - 1][j] <= dp[i][j - 1]):
            out.append(str1[i - 1]); i -= 1
        else:
            out.append(str2[j - 1]); j -= 1
    return "".join(reversed(out))`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` = length of the shortest supersequence of `str1[:i]` and `str2[:j]`. Rows are prefixes of `str1`, columns are prefixes of `str2`.\n\nWhen one side is empty the answer is simply the other string, so the first row is 0, 1, 2, 3 and the first column is 0, 1, 2, 3, 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "·", "·", "·"],
                ["b", "2", "·", "·", "·"],
                ["a", "3", "·", "·", "·"],
                ["c", "4", "·", "·", "·"],
              ],
              states: {
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "2,1": "found",
                "3,1": "found",
                "4,1": "found",
                "5,1": "found",
              },
              caption: "dp[i][0] = i and dp[0][j] = j",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "dp[1][1]: a vs c",
          body:
            "The characters differ, so neither copy can be shared: emit one character and keep the better remainder - `min(dp[i-1][j], dp[i][j-1]) + 1`.\n\n`min(dp[0][1] = 1, dp[1][0] = 1) + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "·", "·"],
                ["b", "2", "·", "·", "·"],
                ["a", "3", "·", "·", "·"],
                ["c", "4", "·", "·", "·"],
              ],
              states: { "2,2": "active", "1,2": "compare", "2,1": "compare" },
            },
            { kind: "calc", left: "dp[1][1]", op: "=", right: "min(1, 1) + 1", result: "2" },
          ],
        },
        {
          title: "dp[1][2]: a == a",
          body:
            "Now the characters match, so one copy serves both strings and we add 1 to the diagonal: `dp[0][1] + 1 = 1 + 1 = 2`.\n\nA match is always at least as good as the mismatch formula, so no min is needed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "·"],
                ["b", "2", "·", "·", "·"],
                ["a", "3", "·", "·", "·"],
                ["c", "4", "·", "·", "·"],
              ],
              states: { "2,3": "active", "1,2": "found" },
            },
            { kind: "calc", left: "dp[1][2]", op: "=", right: "dp[0][1] + 1", result: "2" },
          ],
        },
        {
          title: "dp[1][3]: a vs b",
          body:
            "Mismatch again: `min(dp[0][3] = 3, dp[1][2] = 2) + 1 = 3`. Taking the smaller neighbour is what keeps the result short.\n\nThe first row is done.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "·", "·", "·"],
                ["a", "3", "·", "·", "·"],
                ["c", "4", "·", "·", "·"],
              ],
              states: { "2,4": "active", "1,4": "compare", "2,3": "compare" },
            },
            { kind: "calc", left: "dp[1][3]", op: "=", right: "min(3, 2) + 1", result: "3" },
          ],
        },
        {
          title: "Last row: all three cases",
          body:
            "Rows 2 and 3 repeat the same rule. In the last row `'c'` matches `'c'` once: `dp[4][1] = dp[3][0] + 1 = 4`. Then two mismatches: `dp[4][2] = min(4, 4) + 1 = 5` and `dp[4][3] = min(4, 5) + 1 = 5`.\n\nThe corner `dp[4][3] = 5` is the length of the shortest common supersequence.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "5,4": "active", "4,4": "compare", "5,3": "compare" },
            },
            { kind: "calc", left: "dp[4][1]", op: "=", right: "dp[3][0] + 1", result: "4" },
            { kind: "calc", left: "dp[4][3]", op: "=", right: "min(4, 5) + 1", result: "5" },
          ],
        },
        {
          title: "Walk back: take 'c' from str1",
          body:
            "To recover the string itself, walk from the corner. `str1[3] = 'c'` and `str2[2] = 'b'` differ, so the last emitted character came from one of them: compare `dp[3][3] = 4` with `dp[4][2] = 5`.\n\nSince 4 ≤ 5 the path came from above - emit `str1[3] = 'c'` and move to (3, 3). `out` is built backwards.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "5,4": "active", "4,4": "compare", "5,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "j", value: "3" },
                { name: "out", value: '"c"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Take 'a' from str1",
          body:
            "At (3, 3): `str1[2] = 'a'` vs `str2[2] = 'b'` differ. `dp[2][3] = 3` ≤ `dp[3][2] = 4`, so again the path came from above: emit `'a'` and set i = 2.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "4,4": "active", "3,4": "compare", "4,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "3" },
                { name: "out", value: '"ca"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Match: b == b",
          body:
            "At (2, 3) the characters agree - this `'b'` is shared, so it is emitted once and both indices step back to (1, 2).\n\n`out` grows to \"cab\".",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "3,4": "active", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "2" },
                { name: "out", value: '"cab"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Match: a == a",
          body:
            "At (1, 2) both characters are `'a'`: emit a single `'a'` and move diagonally to (0, 1).\n\n`out = \"caba\"`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "2,3": "active", "1,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "out", value: '"caba"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "str1 exhausted: take 'c'",
          body:
            "`i = 0`, so only `str2` remains: emit `str2[0] = 'c'` and j drops to 0. The loop ends.\n\nReversing the collected characters gives `\"cabac\"` (it happens to be a palindrome) - the same answer as the brute force, from 20 table cells instead of a call tree.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp (SCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "1", "2", "3"],
                ["a", "1", "2", "2", "3"],
                ["b", "2", "3", "3", "3"],
                ["a", "3", "4", "4", "4"],
                ["c", "4", "4", "5", "5"],
              ],
              states: { "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "out (backwards)", value: '"cabac"' },
                { name: "reversed", value: '"cabac"', state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"cabac"', sub: "length 5 · O(m · n) time" },
          ],
        },
      ],
    },
    {
      id: "lcs-merge",
      name: "LCS + merge",
      tagline: "Find the longest shared backbone, then weave both strings around it - leftovers are written once.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp[i][j] = LCS length of str1[:i] and str2[:j]",
        "if str1[i-1] == str2[j-1]: dp[i][j] = dp[i-1][j-1] + 1",
        "else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
        "walk back from (m, n): equal characters join the LCS",
        "out, i, j = [], 0, 0",
        "for ch in LCS:",
        "    while str1[i] != ch: out.append(str1[i]); i += 1",
        "    while str2[j] != ch: out.append(str2[j]); j += 1",
        "    out.append(ch); i += 1; j += 1",
        "append the tails str1[i:] and str2[j:]",
      ],
      code: `def scs(str1, str2):
    m, n = len(str1), len(str2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if str1[i - 1] == str2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    i, j, lcs = m, n, []
    while i and j:
        if str1[i - 1] == str2[j - 1]:
            lcs.append(str1[i - 1]); i -= 1; j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    lcs.reverse()
    out, i, j = [], 0, 0
    for ch in lcs:
        while str1[i] != ch:
            out.append(str1[i]); i += 1
        while str2[j] != ch:
            out.append(str2[j]); j += 1
        out.append(ch); i += 1; j += 1
    return "".join(out) + str1[i:] + str2[j:]`,
      steps: [
        {
          title: "The LCS backbone",
          body:
            "The shortest supersequence has a longest common subsequence hidden inside it: shared characters are written once instead of twice, so `length = m + n - LCS`.\n\nBuild the LCS table first: `dp[i][j]` = LCS length of `str1[:i]` and `str2[:j]`, with the empty-prefix row and column at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "·", "·", "·"],
                ["b", "0", "·", "·", "·"],
                ["a", "0", "·", "·", "·"],
                ["c", "0", "·", "·", "·"],
              ],
              states: { "1,1": "found", "2,1": "found", "3,1": "found", "4,1": "found", "5,1": "found" },
              caption: "dp[i][j] = LCS of str1[:i] and str2[:j]",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "dp[1][2]: a == a",
          body:
            "A match extends the diagonal: `dp[0][1] + 1 = 0 + 1 = 1`.\n\nA mismatch would instead copy the better neighbour, `max(dp[i-1][j], dp[i][j-1])` - that is how the backbone survives even when the current characters differ.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "·"],
                ["b", "0", "·", "·", "·"],
                ["a", "0", "·", "·", "·"],
                ["c", "0", "·", "·", "·"],
              ],
              states: { "2,3": "active", "1,2": "found" },
            },
            { kind: "calc", left: "dp[1][2]", op: "=", right: "dp[0][1] + 1", result: "1" },
          ],
        },
        {
          title: "The table is complete: LCS = 2",
          body:
            "Following the rule to the corner gives `dp[4][3] = 2` - the shared subsequence is \"ab\".\n\nSo the shortest supersequence has length `4 + 3 - 2 = 5`: two characters are written once instead of twice.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "1"],
                ["b", "0", "0", "1", "2"],
                ["a", "0", "0", "1", "2"],
                ["c", "0", "1", "1", "2"],
              ],
              states: { "5,4": "found" },
              caption: "the corner is the LCS length",
            },
            {
              kind: "calc",
              label: "SCS length = m + n − LCS",
              left: "4 + 3",
              op: "−",
              right: "2",
              result: "5",
            },
          ],
        },
        {
          title: "Rebuild: step up from (4, 3)",
          body:
            "Walk back to collect the LCS itself. At (4, 3), `str1[3] = 'c'` and `str2[2] = 'b'` differ, so follow the larger neighbour: `dp[3][3] = 2` ≥ `dp[4][2] = 1` - move up to (3, 3).",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "1"],
                ["b", "0", "0", "1", "2"],
                ["a", "0", "0", "1", "2"],
                ["c", "0", "1", "1", "2"],
              ],
              states: { "5,4": "active", "4,4": "compare", "5,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "j", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Step up again",
          body:
            "At (3, 3): `'a'` vs `'b'` differ, and `dp[2][3] = 2` ≥ `dp[3][2] = 1` - move up to (2, 3).\n\nTwo up-moves in a row: neither `'c'` nor `'a'` is part of the LCS at this point of the strings.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "1"],
                ["b", "0", "0", "1", "2"],
                ["a", "0", "0", "1", "2"],
                ["c", "0", "1", "1", "2"],
              ],
              states: { "4,4": "active", "3,4": "compare", "4,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Match: b joins the LCS",
          body:
            "At (2, 3) both characters are `'b'`: a shared character, so add it to the LCS and move diagonally to (1, 2).\n\nThis path is exactly the backbone the merge will follow.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "1"],
                ["b", "0", "0", "1", "2"],
                ["a", "0", "0", "1", "2"],
                ["c", "0", "1", "1", "2"],
              ],
              states: { "3,4": "active", "2,3": "found" },
            },
            { kind: "vars", items: [{ name: "lcs", value: '"b"', state: "active" }] },
          ],
        },
        {
          title: "Match: a joins the LCS",
          body:
            "At (1, 2), `'a'` == `'a'` - collect it and move to (0, 1). `i = 0` ends the walk.\n\nReversed, the collected characters are `LCS = \"ab\"`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (LCS length)",
              rows: [
                ["i \\ j", "∅", "c", "a", "b"],
                ["∅", "0", "0", "0", "0"],
                ["a", "0", "0", "1", "1"],
                ["b", "0", "0", "1", "2"],
                ["a", "0", "0", "1", "2"],
                ["c", "0", "1", "1", "2"],
              ],
              states: { "2,3": "active", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "lcs", value: '"ab"', state: "found" }] },
          ],
        },
        {
          title: "Merge: write 'c' before the shared 'a'",
          body:
            "Now weave the answer around the backbone. For `ch = 'a'`: `str1[0]` is already `'a'`, but `str2[0] = 'c'` is not - so `'c'` must be written before it and j advances to 1.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "array", label: "out", chars: true, values: ["c"], caption: "written so far" },
          ],
        },
        {
          title: "Write the shared 'a' once",
          body:
            "Both strings now start with `'a'`, so one copy covers both: append `'a'` and advance i and j together (i = 1, j = 2).\n\nWithout the backbone we would have written two 'a's.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "out", chars: true, values: ["c", "a"], caption: "written so far" },
          ],
        },
        {
          title: "Write the shared 'b' once",
          body:
            "Next `ch = 'b'`: `str1[1] = 'b'` and `str2[2] = 'b'` - append it once and set i = 2, j = 3. The LCS is used up.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "out", chars: true, values: ["c", "a", "b"], caption: "written so far" },
          ],
        },
        {
          title: "Append the tails",
          body:
            "Nothing of `str2` remains, and `str1[2:] = \"ac\"` is appended untouched: `\"cab\" + \"ac\" = \"cabac\"`.\n\nEvery character of both strings is written exactly once except the shared backbone - that is what makes the result shortest.",
          pseudoLine: 10,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["a", "b", "a", "c"],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "out", chars: true, values: ["c", "a", "b", "a", "c"] },
            { kind: "answer", label: "return", value: '"cabac"', sub: "length 5 = 4 + 3 − 2" },
          ],
        },
      ],
    },
  ],
};
