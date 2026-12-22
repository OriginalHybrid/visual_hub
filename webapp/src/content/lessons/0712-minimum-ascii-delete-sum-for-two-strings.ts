import type { Lesson } from "../../lib/types";

export const minimumASCIIDeleteSum: Lesson = {
  question: 712,
  statement:
    "Given two strings `s1` and `s2`, return the lowest ASCII sum of deleted characters that makes the two strings equal. You may delete characters from either string; what remains must be the same string on both sides.",
  example: {
    input: 's1 = "sea", s2 = "eat"',
    output: "231",
    explanation:
      "Delete 's' (ASCII 115) from \"sea\" and 't' (ASCII 116) from \"eat\": both become \"ea\", and 115 + 116 = 231.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline:
        "At every mismatch delete a character from one side or the other and keep the cheaper - with no memory at all.",
      time: "O(2^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "def dfs(i, j):",
        "    if i == len(s1): return sum of ord in s2[j:]",
        "    if j == len(s2): return sum of ord in s1[i:]",
        "    if s1[i] == s2[j]:",
        "        return dfs(i + 1, j + 1)",
        "    drop1 = ord(s1[i]) + dfs(i + 1, j)",
        "    drop2 = ord(s2[j]) + dfs(i, j + 1)",
        "    return min(drop1, drop2)",
        "return dfs(0, 0)",
      ],
      code: `def minimum_delete_sum(s1, s2):
    def dfs(i, j):
        if i == len(s1):
            return sum(ord(ch) for ch in s2[j:])
        if j == len(s2):
            return sum(ord(ch) for ch in s1[i:])
        if s1[i] == s2[j]:
            return dfs(i + 1, j + 1)
        drop1 = ord(s1[i]) + dfs(i + 1, j)
        drop2 = ord(s2[j]) + dfs(i, j + 1)
        return min(drop1, drop2)
    return dfs(0, 0)`,
      steps: [
        {
          title: "Start dfs(0,0): s vs e",
          body:
            "`dfs(i, j)` asks: what is the cheapest way to make the suffixes `s1[i:]` and `s2[j:]` equal? At the root `i = 0, j = 0`, so the characters in question are `'s'` and `'e'`.\n\nFirst the code checks whether they are equal - a shared character is kept for free.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'s'", op: "==", right: "'e'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Two ways to delete",
          body:
            "They differ, so one of them must go. Deleting `'s'` costs `ord('s') = 115` plus `dfs(1, 0)`; deleting `'e'` costs `ord('e') = 101` plus `dfs(0, 1)`.\n\nPython evaluates left to right, so the drop-`'s'` branch is explored first - and nothing is remembered between branches.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "drop1", value: "115 + dfs(1, 0)", state: "active" },
                { name: "drop2", value: "101 + dfs(0, 1)" },
              ],
            },
          ],
        },
        {
          title: "Follow drop-'s': dfs(1,0)",
          body:
            "In `dfs(1, 0)` the characters are `'e'` and `'e'` - equal, so both are kept and the call moves on to `dfs(2, 1)` without spending anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'e'", op: "==", right: "'e'", result: "True", verdict: "match", verdictText: "keep both for free" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "called from dfs(1, 0)", state: "active" },
                { name: "dfs(1, 0)", args: "'e' == 'e'", state: "waiting" },
                { name: "dfs(0, 0)", args: "drop1 branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2,1): a == a",
          body:
            "`'a'` matches `'a'` too, so `dfs(2, 1)` simply returns `dfs(3, 2)`.\n\nThree levels deep and still no cost has been paid.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "recurse on (3, 2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "called from dfs(2, 1)", state: "active" },
                { name: "dfs(2, 1)", args: "'a' == 'a'", state: "waiting" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: i ran out",
          body:
            "At `dfs(3, 2)`, `i == len(s1)` - no `s1` is left. The only option is to delete the rest of `s2`: `s2[2:] = \"t\"`, and `ord('t') = 116`.\n\nThat 116 travels back up: `dfs(2, 1) = 116`, then `dfs(1, 0) = 116`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "i = 3 = len(s1) - nothing left to read",
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "sum(s2[2:])", op: "=", right: "ord('t')", result: "116" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "i exhausted → return 116", state: "returning" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at the root: drop1 = 231",
          body: "`dfs(1, 0)` returned 116, so deleting `'s'` costs `115 + 116 = 231`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "115", op: "+", right: "116", result: "231" },
            { kind: "vars", items: [{ name: "drop1", value: "231", state: "found" }, { name: "drop2", value: "pending" }] },
          ],
        },
        {
          title: "The other branch re-solves the same states",
          body:
            "Now `drop2 = 101 + dfs(0, 1)`. Working it out gives `dfs(0, 1) = 332` - and inside it `dfs(1, 1)` and `dfs(2, 2)` are solved again, states the left branch had already computed. Same subproblems, over and over.\n\n`min(231, 101 + 332) = min(231, 433) = 231`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "101", op: "+", right: "332", result: "433" },
            {
              kind: "calc",
              left: "min(231, 433)",
              op: "=",
              right: "231",
              result: "231",
              verdict: "match",
              verdictText: "keep the cheaper delete",
            },
            { kind: "answer", label: "return", value: "231", sub: "but the same states were solved many times" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but each (i, j) is solved once and stored in a dictionary.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, j):",
        "    if i == len(s1): return sum of ord in s2[j:]",
        "    if j == len(s2): return sum of ord in s1[i:]",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if s1[i] == s2[j]:",
        "        memo[(i, j)] = dfs(i + 1, j + 1)",
        "    else:",
        "        memo[(i, j)] = min(ord(s1[i]) + dfs(i + 1, j),",
        "                          ord(s2[j]) + dfs(i, j + 1))",
        "    return memo[(i, j)]",
        "return dfs(0, 0)",
      ],
      code: `def minimum_delete_sum(s1, s2):
    memo = {}
    def dfs(i, j):
        if i == len(s1):
            return sum(ord(ch) for ch in s2[j:])
        if j == len(s2):
            return sum(ord(ch) for ch in s1[i:])
        if (i, j) in memo:
            return memo[(i, j)]
        if s1[i] == s2[j]:
            memo[(i, j)] = dfs(i + 1, j + 1)
        else:
            memo[(i, j)] = min(ord(s1[i]) + dfs(i + 1, j),
                              ord(s2[j]) + dfs(i, j + 1))
        return memo[(i, j)]
    return dfs(0, 0)`,
      steps: [
        {
          title: "A notebook for repeated states",
          body:
            "The plain recursion solves the same `(i, j)` many times. Add a dictionary: look a state up before computing it, store it right after.\n\n`memo` starts empty and `dfs(0, 0)` is called.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entries yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(0,0): mismatch → left branch first",
          body:
            "`'s' != 'e'`, so the code evaluates `ord('s') + dfs(1, 0)` first. Nothing is stored for `(0, 0)` yet - it is written only after both branches return.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "'s'", op: "==", right: "'e'", result: "False" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            { kind: "vars", items: [{ name: "next call", value: "dfs(1, 0)", state: "active" }] },
          ],
        },
        {
          title: "dfs(1,0) → dfs(2,1) → base",
          body:
            "`'e' == 'e'` and `'a' == 'a'` are free matches, so the chain reaches `dfs(3, 2)`, where `i` is exhausted and the rest of `s2` (`'t'`, 116) must be deleted.\n\nUnwinding stores the matches: `memo[(2, 1)] = 116`, then `memo[(1, 0)] = 116`. The base case itself is not stored - it returns directly.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1)", value: "116", state: "new" },
                { key: "(1, 0)", value: "116", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "dfs(3, 2)", value: "116 (base case)" }] },
          ],
        },
        {
          title: "Left branch costs 231",
          body: "Back at the root, `ord('s') + dfs(1, 0) = 115 + 116 = 231`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "115", op: "+", right: "116", result: "231" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1)", value: "116" },
                { key: "(1, 0)", value: "116" },
              ],
            },
          ],
        },
        {
          title: "Right branch: dfs(0,1) needs dfs(1,1)",
          body:
            "Now `ord('e') + dfs(0, 1)`. Inside `dfs(0, 1)`: `'s'` vs `'a'` mismatch → `min(115 + dfs(1,1), 97 + dfs(0,2))`.\n\n`dfs(1, 1)` is new: `'e'` vs `'a'` mismatch → `min(101 + dfs(2,1), 97 + dfs(1,2))`. The first call is a memo hit - `(2, 1)` was stored on the left branch.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "from dfs(0, 1)", state: "active" },
                { name: "dfs(0, 1)", args: "ord('e') + ...", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Later: (1,2) is a memo hit",
          body:
            "`dfs(1, 2)` is computed inside `dfs(1, 1)`: `'e'` vs `'t'` mismatch → `min(101 + dfs(2,2), 116 + dfs(1,3)) = min(101 + 213, 116 + 198) = 314`.\n\nWhen `dfs(0, 2)` asks for `dfs(1, 2)` again, line 5 finds it and returns 314 immediately - the whole subtree is skipped.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1)", value: "116" },
                { key: "(1, 0)", value: "116" },
                { key: "(2, 2)", value: "213" },
                { key: "(1, 2)", value: "314", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "dfs(1, 2)",
              op: "=",
              right: "memo[(1, 2)]",
              result: "314",
              verdict: "match",
              verdictText: "cache hit - no recursion",
            },
          ],
        },
        {
          title: "Root min = 231",
          body:
            "Every state is solved at most once: `dfs(1,1) = min(101 + 116, 97 + 314) = 217`, `dfs(0,1) = min(115 + 217, 97 + 429) = 332`, and `memo[(0,0)] = min(231, 101 + 332) = 231`.\n\nAt most `(m+1)(n+1)` states, each with O(1) work after its recursive calls.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(2, 1)", value: "116" },
                { key: "(1, 0)", value: "116" },
                { key: "(2, 2)", value: "213" },
                { key: "(1, 2)", value: "314" },
                { key: "(1, 1)", value: "217" },
                { key: "(0, 2)", value: "429" },
                { key: "(0, 1)", value: "332" },
                { key: "(0, 0)", value: "231", state: "found" },
              ],
            },
            { kind: "calc", left: "min(231, 433)", op: "=", right: "231", result: "231" },
            { kind: "answer", label: "return", value: "231", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill every (i, j) once: a match copies the diagonal, a mismatch pays the cheaper of top and left.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(s1), len(s2)",
        "dp = (m + 1) × (n + 1) table of zeros",
        "for i in 0..m-1:",
        "    dp[i+1][0] = dp[i][0] + ord(s1[i])",
        "for j in 0..n-1:",
        "    dp[0][j+1] = dp[0][j] + ord(s2[j])",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        if s1[i] == s2[j]:",
        "            dp[i+1][j+1] = dp[i][j]",
        "        else:",
        "            dp[i+1][j+1] = min(dp[i][j+1] + ord(s1[i]),",
        "                              dp[i+1][j] + ord(s2[j]))",
        "return dp[m][n]",
      ],
      code: `def minimum_delete_sum(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        dp[i + 1][0] = dp[i][0] + ord(s1[i])
    for j in range(n):
        dp[0][j + 1] = dp[0][j] + ord(s2[j])
    for i in range(m):
        for j in range(n):
            if s1[i] == s2[j]:
                dp[i + 1][j + 1] = dp[i][j]
            else:
                dp[i + 1][j + 1] = min(dp[i][j + 1] + ord(s1[i]),
                                      dp[i + 1][j] + ord(s2[j]))
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` = the minimum ASCII delete sum that makes `s1[:i]` and `s2[:j]` equal. Rows are prefixes of `s1` (empty, `s`, `se`, `sea`), columns are prefixes of `s2` (empty, `e`, `ea`, `eat`).\n\nEvery cell is computed once from its top, left and diagonal neighbours.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "·", "·", "·", "·"],
                ["s", "·", "·", "·", "·"],
                ["e", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·"],
              ],
              caption: "dp[3][3] (bottom right) will be the answer",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Column 0: delete all of s1's prefix",
          body:
            "Against the empty string every character must go: `dp[i+1][0] = dp[i][0] + ord(s1[i])`.\n\nThe column fills as 0, then 115 (`s`), 115 + 101 = 216 (`e`), 216 + 97 = 313 (`a`).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "·", "·", "·"],
                ["s", "115", "·", "·", "·"],
                ["e", "216", "·", "·", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "1,1": "found", "2,1": "found", "3,1": "found", "4,1": "found" },
              caption: "dp[i][0] = sum of ord(s1[:i])",
            },
            { kind: "calc", left: "115", op: "+", right: "101", result: "216" },
            { kind: "calc", left: "216", op: "+", right: "97", result: "313" },
          ],
        },
        {
          title: "Row 0: delete all of s2's prefix",
          body:
            "Symmetrically `dp[0][j+1] = dp[0][j] + ord(s2[j])`: 101 (`e`), 101 + 97 = 198 (`a`), 198 + 116 = 314 (`t`).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "·", "·", "·"],
                ["e", "216", "·", "·", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "1,2": "found", "1,3": "found", "1,4": "found" },
              caption: "dp[0][j] = sum of ord(s2[:j])",
            },
            { kind: "calc", left: "101", op: "+", right: "97", result: "198" },
            { kind: "calc", left: "198", op: "+", right: "116", result: "314" },
          ],
        },
        {
          title: "Cell (1,1): s vs e → compute both options",
          body:
            "Now the real cells. `s1[0] = 's'` and `s2[0] = 'e'` differ, so either delete `'s'` (keep the top neighbour) or delete `'e'` (keep the left neighbour).\n\nCompute both candidates before choosing: `dp[0][1] + 115 = 101 + 115 = 216` and `dp[1][0] + 101 = 115 + 101 = 216`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "·", "·", "·"],
                ["e", "216", "·", "·", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "1,2": "compare", "2,1": "compare", "2,2": "active" },
              caption: "top and left are the two candidates for (1, 1)",
            },
            { kind: "calc", left: "101", op: "+", right: "115", result: "216" },
            { kind: "calc", left: "115", op: "+", right: "101", result: "216" },
          ],
        },
        {
          title: "min(216, 216) = 216 → write (1,1)",
          body:
            "Both ways cost the same, so `dp[1][1] = 216`. The rest of the row follows the same recipe: `dp[1][2] = min(198 + 115, 216 + 97) = 313` and `dp[1][3] = min(314 + 115, 313 + 116) = 429`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "216", "313", "429"],
                ["e", "216", "·", "·", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "2,2": "found", "2,3": "found", "2,4": "found" },
            },
            {
              kind: "calc",
              left: "dp[1][1]",
              op: "=",
              right: "min(216, 216)",
              result: "216",
              verdict: "match",
              verdictText: "'s' != 'e' - pay the cheaper delete",
            },
          ],
        },
        {
          title: "Cell (2,1): e == e → copy the diagonal",
          body:
            "`s1[1] = 'e'` equals `s2[0] = 'e'`, so no deletion is needed for these two characters: `dp[2][1] = dp[1][0] = 115` - just copy the diagonal neighbour.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "216", "313", "429"],
                ["e", "216", "115", "·", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "2,1": "compare", "3,2": "found" },
              caption: "dp[2][1] copies dp[1][0]",
            },
            {
              kind: "calc",
              left: "dp[2][1]",
              op: "=",
              right: "dp[1][0]",
              result: "115",
              verdict: "match",
              verdictText: "'e' == 'e'",
            },
          ],
        },
        {
          title: "Cell (2,2): e vs a → min of two sums",
          body:
            "Mismatch: `dp[1][2] + ord('e') = 313 + 101 = 414` versus `dp[2][1] + ord('a') = 115 + 97 = 212`.\n\n`min(414, 212) = 212` goes into `dp[2][2]`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "216", "313", "429"],
                ["e", "216", "115", "212", "·"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "2,3": "compare", "3,2": "compare", "3,3": "found" },
            },
            { kind: "calc", left: "313", op: "+", right: "101", result: "414" },
            { kind: "calc", left: "115", op: "+", right: "97", result: "212" },
            { kind: "calc", left: "dp[2][2]", op: "=", right: "min(414, 212)", result: "212" },
          ],
        },
        {
          title: "Row e completes: dp[2][3] = 328",
          body:
            "`'e'` vs `'t'` differs: `min(dp[1][3] + 101, dp[2][2] + 116) = min(429 + 101, 212 + 116) = min(530, 328) = 328`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "216", "313", "429"],
                ["e", "216", "115", "212", "328"],
                ["a", "313", "·", "·", "·"],
              ],
              states: { "2,4": "compare", "3,3": "compare", "3,4": "found" },
            },
            { kind: "calc", left: "429", op: "+", right: "101", result: "530" },
            { kind: "calc", left: "212", op: "+", right: "116", result: "328" },
            { kind: "calc", left: "dp[2][3]", op: "=", right: "min(530, 328)", result: "328" },
          ],
        },
        {
          title: "Row a: one match, two mins",
          body:
            "`dp[3][1] = min(115 + 97, 313 + 101) = 212`; then `'a' == 'a'` copies the diagonal, `dp[3][2] = dp[2][1] = 115`; the last cell is `min(328 + 97, 115 + 116) = min(425, 231) = 231`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "e", "a", "t"],
                ["∅", "0", "101", "198", "314"],
                ["s", "115", "216", "313", "429"],
                ["e", "216", "115", "212", "328"],
                ["a", "313", "212", "115", "231"],
              ],
              states: { "4,2": "found", "4,3": "found", "3,4": "compare", "4,4": "active" },
              caption: "bottom right = dp[3][3] = 231",
            },
            { kind: "calc", left: "min(425, 231)", op: "=", right: "231", result: "231" },
            { kind: "answer", label: "return", value: "231", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D DP)",
      tagline: "Keep only the current row in one array and save the diagonal in a variable before it is overwritten.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (len(s2) + 1)",
        "for j in 0..n-1:",
        "    dp[j+1] = dp[j] + ord(s2[j])",
        "for i in 0..m-1:",
        "    prev = dp[0]                  # the diagonal dp[i][0]",
        "    dp[0] += ord(s1[i])",
        "    for j in 0..n-1:",
        "        old = dp[j+1]             # dp[i][j+1] before overwrite",
        "        if s1[i] == s2[j]:",
        "            dp[j+1] = prev",
        "        else:",
        "            dp[j+1] = min(old + ord(s1[i]), dp[j] + ord(s2[j]))",
        "        prev = old",
        "return dp[n]",
      ],
      code: `def minimum_delete_sum(s1, s2):
    dp = [0] * (len(s2) + 1)
    for j in range(len(s2)):
        dp[j + 1] = dp[j] + ord(s2[j])
    for i in range(len(s1)):
        prev = dp[0]
        dp[0] += ord(s1[i])
        for j in range(len(s2)):
            old = dp[j + 1]
            if s1[i] == s2[j]:
                dp[j + 1] = prev
            else:
                dp[j + 1] = min(old + ord(s1[i]), dp[j] + ord(s2[j]))
            prev = old
    return dp[-1]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "Each DP cell only reads the cell above, the cell to its left and the diagonal. So keep a single array: `dp[j]` holds `dp[i][j]` for the current row and is overwritten left to right.\n\nStart with row 0: `dp = [0, 101, 198, 314]` - delete prefixes of `s2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 101, 198, 314],
              indexLabels: ["∅", "e", "a", "t"],
              caption: "dp[j] = cost for s2[:j] against an empty s1",
            },
            { kind: "vars", items: [{ name: "s1", value: "sea" }, { name: "s2", value: "eat" }] },
          ],
        },
        {
          title: "i = 0 ('s'): save the diagonal first",
          body:
            "The only value that would be lost is the diagonal `dp[i][0]` - save it in `prev` before `dp[0]` is overwritten: `prev = 0`, then `dp[0] = 0 + 115 = 115`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [115, 101, 198, 314],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "0 · 's'" }, { name: "prev", value: "0", state: "active" }] },
          ],
        },
        {
          title: "j = 0: compute the two options",
          body:
            "`old = dp[1] = 101` is the cell above; `dp[0] = 115` is the cell to the left. `'s' != 'e'`, so compute both deletes: `101 + 115 = 216` and `115 + 101 = 216`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [115, 101, 198, 314],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 1: "active", 0: "compare" },
            },
            { kind: "vars", items: [{ name: "old", value: "101" }, { name: "prev", value: "0" }] },
            { kind: "calc", left: "101", op: "+", right: "115", result: "216" },
            { kind: "calc", left: "115", op: "+", right: "101", result: "216" },
          ],
        },
        {
          title: "Write min = 216, then prev = 101",
          body:
            "`dp[1] = min(216, 216) = 216`, and `prev` becomes the saved `old = 101` - it is the diagonal for `j = 1`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [115, 216, 198, 314],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "prev", value: "101", state: "active" }] },
            { kind: "calc", left: "dp[1]", op: "=", right: "min(216, 216)", result: "216" },
          ],
        },
        {
          title: "Finish row i = 0",
          body:
            "`j = 1`: `min(198 + 115, 216 + 97) = 313`. `j = 2`: `min(314 + 115, 313 + 116) = 429`.\n\nThe array now reads `[115, 216, 313, 429]` - exactly row `s` of the table.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [115, 216, 313, 429],
              indexLabels: ["∅", "e", "a", "t"],
            },
            { kind: "calc", left: "dp[2]", op: "=", right: "min(198 + 115, 216 + 97)", result: "313" },
            { kind: "calc", left: "dp[3]", op: "=", right: "min(314 + 115, 313 + 116)", result: "429" },
          ],
        },
        {
          title: "i = 1 ('e'): a match overwrites the diagonal",
          body:
            "`prev = dp[0] = 115` and `dp[0] = 115 + 101 = 216`. Then `j = 0`: `'e' == 'e'`, so `dp[1] = prev = 115` - the old 216 is replaced by the diagonal value. Afterwards `prev` takes the old 216 so `j = 1` still has its diagonal.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [216, 115, 313, 429],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 0: "active", 1: "found" },
            },
            { kind: "vars", items: [{ name: "prev", value: "115 → 216", state: "active" }] },
            { kind: "calc", left: "dp[1]", op: "=", right: "prev", result: "115", verdict: "match", verdictText: "'e' == 'e'" },
          ],
        },
        {
          title: "j = 1: e vs a",
          body: "`old = dp[2] = 313`, `prev = 216`. Mismatch: `min(313 + 101, 115 + 97) = min(414, 212) = 212`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [216, 115, 212, 429],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 2: "found", 1: "compare" },
            },
            { kind: "calc", left: "313", op: "+", right: "101", result: "414" },
            { kind: "calc", left: "115", op: "+", right: "97", result: "212" },
          ],
        },
        {
          title: "Row e ends: dp[3] = 328",
          body: "`j = 2`: `min(429 + 101, 212 + 116) = min(530, 328) = 328` → `[216, 115, 212, 328]`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [216, 115, 212, 328],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 3: "found" },
            },
            { kind: "calc", left: "dp[3]", op: "=", right: "min(530, 328)", result: "328" },
          ],
        },
        {
          title: "Row a → return dp[3] = 231",
          body:
            "Last row `'a'`: `prev = 216`, `dp[0] = 216 + 97 = 313`. `j = 0`: `min(115 + 97, 313 + 101) = 212`. `j = 1`: match → `dp[2] = prev = 115`. `j = 2`: `min(328 + 97, 115 + 116) = min(425, 231) = 231`.\n\nReturn `dp[-1] = 231` - same answer as the table, but only O(n) memory.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [313, 212, 115, 231],
              indexLabels: ["∅", "e", "a", "t"],
              states: { 3: "found" },
            },
            { kind: "calc", left: "min(425, 231)", op: "=", right: "231", result: "231" },
            { kind: "answer", label: "return", value: "231", sub: "O(m · n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
