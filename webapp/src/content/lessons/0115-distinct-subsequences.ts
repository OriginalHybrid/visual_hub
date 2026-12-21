import type { Lesson } from "../../lib/types";

export const distinctSubsequences: Lesson = {
  question: 115,
  statement:
    "Given two strings `s` and `t`, return the number of distinct subsequences of `s` that equal `t`. A subsequence is any string formed by deleting some (possibly none) of the characters of `s` without reordering the rest. The answer fits in a 32-bit signed integer.",
  example: {
    input: 's = "rabbbit", t = "rabbit"',
    output: "3",
    explanation: "s contains three b's and t needs two of them, so deleting any one of the three b's still spells rabbit.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "At every character decide: skip it, or take it when it matches t - then add both branches.",
      time: "O(2^m) worst case",
      space: "O(m + n)",
      pseudocode: [
        "dfs(i, j):",
        "    if j == len(t): return 1",
        "    if i == len(s): return 0",
        "    skip = dfs(i+1, j)",
        "    take = 0",
        "    if s[i] == t[j]:",
        "        take = dfs(i+1, j+1)",
        "    return skip + take",
        "return dfs(0, 0)",
      ],
      code: `def num_distinct(s, t):
    def dfs(i, j):
        if j == len(t):
            return 1
        if i == len(s):
            return 0
        skip = dfs(i + 1, j)
        take = 0
        if s[i] == t[j]:
            take = dfs(i + 1, j + 1)
        return skip + take
    return dfs(0, 0)`,
      steps: [
        {
          title: "dfs(0, 0): r vs r",
          body:
            "Match `t` against `s` left to right. At each pair there are two choices: **skip** `s[i]` (it is not part of this subsequence) or **take** it (advance both strings).\n\nFirst pair: `s[0] = 'r'` and `t[0] = 'r'` - equal, so both branches exist.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'r'", op: "==", right: "'r'", result: "True", verdict: "match", verdictText: "match → try skip and take" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Take r → dfs(1, 1)",
          body:
            "Follow the take branch: `dfs(i + 1, j + 1)` becomes `dfs(1, 1)`. The next pair is `'a'` and `'a'` - equal again, so both pointers can advance again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "match → take is allowed" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "i = 1 · j = 1", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for both branches", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take a → dfs(2, 2)",
          body:
            "`dfs(2, 2)`: `s[2] = 'b'` equals `t[2] = 'b'` - the third pair matches too.\n\nEvery match multiplies the paths: the recursion explores both branches and adds their results.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "match → two branches again" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take b → dfs(3, 3)",
          body:
            "Take again: `dfs(3, 3)` compares `s[3] = 'b'` with `t[3] = 'b'` - a match. So far this path has consumed `rabb` from `s` and `rabb` from `t`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "match → take is allowed" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 3)", args: "i = 3 · j = 3", state: "active" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next pair b vs i → mismatch",
          body:
            "`dfs(4, 4)`: `s[4] = 'b'` but `t[4] = 'i'`. A mismatch leaves only one branch - skip `s[4]` and call `dfs(5, 4)`.\n\nThis is why the third b cannot be taken on this path.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'i'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 4)", args: "mismatch · skip only", state: "active" },
                { name: "dfs(3, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip b → dfs(5, 4): i vs i",
          body:
            "After the skip, `s[5] = 'i'` faces `t[4] = 'i'` - equal, so take it and call `dfs(6, 5)`.\n\nSkipping is free: it does not consume any character of `t`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "'i'", op: "==", right: "'i'", result: "True", verdict: "match", verdictText: "match → take" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 4)", args: "i = 5 · j = 4", state: "active" },
                { name: "dfs(4, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "t vs t → dfs(6, 5)",
          body:
            "`dfs(6, 5)`: `s[6] = 't'` equals `t[5] = 't'` - the last character of `t` matches, so take it and call `dfs(7, 6)`.\n\nOne more frame and the base case is in sight.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "j", index: 5 }],
            },
            { kind: "calc", left: "'t'", op: "==", right: "'t'", result: "True", verdict: "match", verdictText: "match → take" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 5)", args: "i = 6 · j = 5", state: "active" },
                { name: "dfs(5, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(4, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: j reached len(t)",
          body:
            "`dfs(7, 6)`: `j == len(t)` - all of `t` has been matched, so this path counts as **one** valid subsequence and returns 1.\n\nNote the order of the base cases: `j == len(t)` is checked before `i == len(s)`, because matching all of `t` is success even when `s` is exhausted too.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "a", "b", "b", "b", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["r", "a", "b", "b", "i", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "6 = len(t)" }, { name: "returns", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7, 6)", args: "return 1", state: "returning" },
                { name: "dfs(6, 5)", args: "waiting", state: "waiting" },
                { name: "dfs(5, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(4, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All paths add up to 3",
          body:
            "Every path that reaches `j == len(t)` contributes 1, and the recursion adds them: 1 + 1 + 1 = 3. Equivalently, after matching `ra`, `t` needs two more b's while `s` offers three - choose 2 of 3 = 3.\n\nThe same subproblem is solved over and over, though - exponential time. The next approach fixes exactly that.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "path 1", value: "1" },
                { name: "path 2", value: "1" },
                { name: "path 3", value: "1" },
                { name: "total", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "three ways to choose two b's from three" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "dp[i][j] = ways to spell t[:j] with s[:i]: copy the cell above, plus the diagonal when the characters match.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(s), len(t)",
        "dp = (m+1) x (n+1) table of zeros",
        "dp[i][0] = 1 for all i          # empty target: one way",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        dp[i][j] = dp[i-1][j]        # skip s[i-1]",
        "        if s[i-1] == t[j-1]:",
        "            dp[i][j] += dp[i-1][j-1] # take s[i-1]",
        "return dp[m][n]",
      ],
      code: `def num_distinct(s, t):
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = 1
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i - 1][j]
            if s[i - 1] == t[j - 1]:
                dp[i][j] += dp[i - 1][j - 1]
    return dp[m][n]`,
      steps: [
        {
          title: "Set up the table",
          body:
            "`dp[i][j]` = number of ways to spell `t[:j]` using `s[:i]`. Every cell starts at 0 except column 0: an empty target can always be spelled in exactly one way - delete everything.\n\nThe row and column borders are the base cases; the interior is filled row by row.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp · row i = s[:i] · column j = t[:j]",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found", "5,0": "found", "6,0": "found", "7,0": "found" },
              caption: "s = \"rabbbit\" (rows 1..7) · t = \"rabbit\" (columns 1..6)",
            },
          ],
        },
        {
          title: "Compute dp[1][1]: r vs r",
          body:
            "First the characters: `s[0] = 'r'` equals `t[0] = 'r'`. The skip part copies the cell above, `dp[0][1] = 0`; the take part adds the diagonal, `dp[0][0] = 1`.\n\nSo `dp[1][1] = 0 + 1 = 1`. Both source cells are highlighted before anything is written.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "'r'", op: "==", right: "'r'", result: "True", verdict: "match", verdictText: "characters match → diagonal counts" },
            { kind: "calc", label: "dp[1][1] = dp[0][1] + dp[0][0]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "compare", "0,0": "found", "1,1": "active" },
              caption: "above = skip · diagonal = take · the cell itself is still 0",
            },
          ],
        },
        {
          title: "Write dp[1][1] = 1",
          body:
            "Store the sum. With `s[:1] = 'r'` there is exactly one way to spell `t[:1] = 'r'`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "Compute dp[4][3]: b vs b",
          body:
            "The rows fill left to right. At `i = 4`, `j = 3` the characters are `s[3] = 'b'` and `t[2] = 'b'` - a match. Skip b copies `dp[3][3] = 1`; take b adds `dp[3][2] = 1`.\n\n`dp[4][3] = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "characters match → diagonal counts" },
            { kind: "calc", label: "dp[4][3] = dp[3][3] + dp[3][2]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "3,3": "compare", "3,2": "compare", "4,3": "active" },
              caption: "row 4 is mid-fill · rows 5..7 have not started",
            },
          ],
        },
        {
          title: "Write dp[4][3] = 2",
          body:
            "`rab` can be spelled from `rabb` in two ways: skip the last b, or take it after spelling `ra` with the first b.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 2, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "4,3": "found" },
            },
          ],
        },
        {
          title: "Compute dp[5][3]: b vs b again",
          body:
            "One row down, same column: `s[4] = 'b'` matches `t[2] = 'b'`. Now the sources are the freshly written `dp[4][3] = 2` (skip) and `dp[4][2] = 1` (take).\n\n`dp[5][3] = 2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "characters match → diagonal counts" },
            { kind: "calc", label: "dp[5][3] = dp[4][3] + dp[4][2]", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 2, 1, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "4,3": "found", "4,2": "compare", "5,3": "active" },
              caption: "the row above is complete · row 5 is mid-fill",
            },
          ],
        },
        {
          title: "Write dp[5][3] = 3",
          body:
            "Three ways to spell `rab` from `rabbb` - this is the choose-2-of-3 count appearing inside the table.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 2, 1, 0, 0],
                [1, 1, 1, 3, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "5,3": "found" },
            },
          ],
        },
        {
          title: "Compute the last cell dp[7][6]: t vs t",
          body:
            "The loop finishes the remaining cells; jump to the bottom-right corner. `s[6] = 't'` equals `t[5] = 't'`, so `dp[7][6] = dp[6][6] + dp[6][5] = 0 + 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "'t'", op: "==", right: "'t'", result: "True", verdict: "match", verdictText: "last characters match" },
            { kind: "calc", label: "dp[7][6] = dp[6][6] + dp[6][5]", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 2, 1, 0, 0],
                [1, 1, 1, 3, 3, 0, 0],
                [1, 1, 1, 3, 3, 3, 0],
                [1, 1, 1, 3, 3, 3, 0],
              ],
              states: { "6,6": "compare", "6,5": "compare", "7,6": "active" },
              caption: "everything above and left of the corner is already filled",
            },
          ],
        },
        {
          title: "Write dp[7][6] = 3 → answer",
          body:
            "The bottom-right cell is the full problem: `s = \"rabbbit\"`, `t = \"rabbit\"` → 3 distinct subsequences.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0, 0],
                [1, 1, 1, 0, 0, 0, 0],
                [1, 1, 1, 1, 0, 0, 0],
                [1, 1, 1, 2, 1, 0, 0],
                [1, 1, 1, 3, 3, 0, 0],
                [1, 1, 1, 3, 3, 3, 0],
                [1, 1, 1, 3, 3, 3, 3],
              ],
              states: { "7,6": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "dp[7][6] · O(m · n) time and space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling 1D row",
      tagline: "Keep only one row of the table and update it right to left so each character of s is used at most once.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "ways = [0] * (len(t) + 1)",
        "ways[0] = 1",
        "for ch in s:",
        "    for j from len(t)-1 down to 0:",
        "        if ch == t[j]:",
        "            ways[j+1] += ways[j]",
        "return ways[len(t)]",
      ],
      code: `def num_distinct(s, t):
    ways = [0] * (len(t) + 1)
    ways[0] = 1
    for ch in s:
        for j in range(len(t) - 1, -1, -1):
            if ch == t[j]:
                ways[j + 1] += ways[j]
    return ways[len(t)]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "`dp[i][j]` only ever reads `dp[i-1][...]`, so the previous row can be overwritten in place: `ways[j]` = ways to spell `t[:j]` with the characters of `s` processed so far.\n\nBefore reading any character: `ways[0] = 1` (the empty target needs nothing), everything else is 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 0, 0, 0, 0, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "ch", value: "-" }, { name: "processed", value: "(none)" }] },
          ],
        },
        {
          title: "ch = r: ways[1] += ways[0]",
          body:
            "For each `ch` of `s`, walk `j` from the end down to 0 and update only where `ch == t[j]`. `'r'` matches `t[0]`, so `ways[1] += ways[0]`: 0 + 1 = 1.\n\nDescending matters: when `ways[j]` is read it must still hold the value from before this character.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 0 · ways[1] += ways[0]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 0, 0, 0, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "vars", items: [{ name: "ch", value: "'r'" }] },
          ],
        },
        {
          title: "ch = a: ways[2] += ways[1]",
          body:
            "`'a'` matches `t[1]`: `ways[2] += ways[1]` = 0 + 1 = 1. The first two prefixes `r`, `ra` are now spellable in exactly one way.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 1 · ways[2] += ways[1]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 1, 0, 0, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 1: "visited", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ch", value: "'a'" }] },
          ],
        },
        {
          title: "First b: j = 3 then j = 2",
          body:
            "`'b'` matches both `t[3]` and `t[2]`, and `j` visits 3 first. At `j = 3`: `ways[4] += ways[3]` = 0 + 0 = 0 (no visible change). Then at `j = 2`: `ways[3] += ways[2]` = 0 + 1 = 1.\n\nThe second update reads `ways[2]`, which the first update did not touch - that is the point of going right to left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 3 · ways[4] += ways[3]", left: "0", op: "+", right: "0", result: "0" },
            { kind: "calc", label: "j = 2 · ways[3] += ways[2]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 1, 1, 0, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Second b: j = 3 then j = 2",
          body:
            "At `j = 3`: `ways[4] += ways[3]` = 0 + 1 = 1. At `j = 2`: `ways[3] += ways[2]` = 1 + 1 = 2.\n\nIf the loop ran left to right, `j = 2` would write `ways[3] = 2` first and `j = 3` would then read that 2 - using the same b twice.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why descending",
            text: "ways[j] must be the value from the previous row. Right-to-left guarantees j+1 is written before j is read.",
          },
          visual: [
            { kind: "calc", label: "j = 3 · ways[4] += ways[3]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "j = 2 · ways[3] += ways[2]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 1, 2, 1, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Third b: ways[4] reaches 3",
          body:
            "At `j = 3`: `ways[4] += ways[3]` = 1 + 2 = 3. At `j = 2`: `ways[3] += ways[2]` = 2 + 1 = 3.\n\n`ways[4] = 3` is already the number of ways to spell `rabb` - the answer for the full target appears in the next two characters.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 3 · ways[4] += ways[3]", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "j = 2 · ways[3] += ways[2]", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 1, 3, 3, 0, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "ch = i: ways[5] += ways[4]",
          body:
            "`'i'` matches `t[4]`: `ways[5] += ways[4]` = 0 + 3 = 3. Three ways to spell `rabbi` now.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 4 · ways[5] += ways[4]", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "array",
              label: "ways · index j ↔ t[:j]",
              values: [1, 1, 1, 3, 3, 3, 0],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 4: "visited", 5: "found" },
            },
          ],
        },
        {
          title: "ch = t: ways[6] = 3 → answer",
          body:
            "Last character: `'t'` matches `t[5]`, so `ways[6] += ways[5]` = 0 + 3 = 3. The whole target is spellable in 3 ways.\n\nAll of `s` was scanned once, with one row of `len(t) + 1` cells.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "j = 5 · ways[6] += ways[5]", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "array",
              label: "ways · final",
              values: [1, 1, 1, 3, 3, 3, 3],
              indexLabels: ["ε", "r", "ra", "rab", "rabb", "rabbi", "rabbit"],
              states: { 6: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "ways[6] · O(m · n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
