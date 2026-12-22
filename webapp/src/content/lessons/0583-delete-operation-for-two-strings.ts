import type { Lesson } from "../../lib/types";

export const deleteOperationForTwoStrings: Lesson = {
  question: 583,
  statement:
    "Given two strings `word1` and `word2`, return the minimum number of single-character deletions needed to make them equal. In one step you may delete one character from either string.",
  example: {
    input: 'word1 = "sea", word2 = "eat"',
    output: "2",
    explanation: 'Delete "s" from "sea" and "t" from "eat" - both become "ea".',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "At every mismatch, try deleting from each word and take the cheaper branch.",
      time: "Exponential - branches double at every mismatch",
      space: "O(m + n) call stack",
      pseudocode: [
        "dist(i, j):",
        "    if i == m: return n - j",
        "    if j == n: return m - i",
        "    if word1[i] == word2[j]:",
        "        return dist(i + 1, j + 1)",
        "    return 1 + min(dist(i + 1, j), dist(i, j + 1))",
        "return dist(0, 0)",
      ],
      code: `def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    def dist(i, j):
        if i == m:
            return n - j
        if j == n:
            return m - i
        if word1[i] == word2[j]:
            return dist(i + 1, j + 1)
        return 1 + min(dist(i + 1, j), dist(i, j + 1))
    return dist(0, 0)`,
      steps: [
        {
          title: "Start at (0, 0)",
          body:
            "`dist(i, j)` answers one question: how many deletions turn the suffixes `word1[i:]` and `word2[j:]` into the same string? Start with both words whole.\n\nIf the characters under the pointers match, both are kept for free. If they differ, at least one of them has to go - that is the only decision this function ever makes.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dist", args: "i=0, j=0", state: "active" }],
            },
          ],
        },
        {
          title: "Compare s and e",
          body:
            "Look at the characters under the pointers before doing anything: `word1[0] = 's'` and `word2[0] = 'e'`.\n\nThey are not equal, so keeping both is impossible - one of them must be deleted.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i]", value: "s" },
                { name: "word2[j]", value: "e" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Branch: delete s or delete e",
          body:
            "A mismatch forks the recursion. Deleting `word1[0]` advances only `i` → `dist(1, 0)`. Deleting `word2[0]` advances only `j` → `dist(0, 1)`.\n\nEach deletion costs one step, and the cheaper branch wins: `1 + min(...)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "delete word1[0]", value: "dist(1, 0)" },
                { name: "delete word2[0]", value: "dist(0, 1)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dist", args: "i=1, j=0", state: "active" },
                { name: "dist", args: "i=0, j=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Follow dist(1, 0): e == e",
          body:
            "Take the left branch first: `s` was deleted, so `i` moved to 1 while `j` stayed at 0. Now `word1[1] = 'e'` and `word2[0] = 'e'`.\n\nThey match, so neither is deleted and both pointers advance: recurse on `dist(2, 1)`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dist", args: "i=2, j=1", state: "active" },
                { name: "dist", args: "i=1, j=0", state: "waiting" },
                { name: "dist", args: "i=0, j=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dist(2, 1): a == a",
          body:
            "Same story again: `word1[2] = 'a'` equals `word2[1] = 'a'`, so both advance together to `dist(3, 2)`.\n\nEvery match walks diagonally - it costs nothing.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dist", args: "i=3, j=2", state: "active" },
                { name: "dist", args: "i=2, j=1", state: "waiting" },
                { name: "dist", args: "i=1, j=0", state: "waiting" },
                { name: "dist", args: "i=0, j=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i == m: delete the leftover t",
          body:
            "`i = 3 = m`: word1 is used up. Whatever remains of word2 - here just `t` at index 2 - can only be deleted, so the branch returns `n - j = 3 - 2 = 1`.\n\nThat 1 travels back to `dist(1, 0)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "n - j", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dist", args: "i=3, j=2 → 1", state: "returning" },
                { name: "dist", args: "i=2, j=1", state: "waiting" },
                { name: "dist", args: "i=1, j=0", state: "waiting" },
                { name: "dist", args: "i=0, j=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The right branch repeats work",
          body:
            "The other branch `dist(0, 1)` starts at `s` vs `a`, mismatches, and fans out again - and somewhere inside it `dist(2, 1)` is solved a second time from scratch, even though we just did it.\n\nTracing the whole right branch returns 3, so the top call is left holding `1 + min(1, 3)`.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The same call, over and over",
            text:
              "dist(2, 1) is recomputed by every path that reaches it. The number of such repeated calls grows exponentially with the word length.",
          },
          visual: [
            {
              kind: "frames",
              label: "right branch",
              frames: [
                { name: "dist", args: "i=2, j=1 (again!)", state: "active" },
                { name: "dist", args: "i=1, j=1", state: "waiting" },
                { name: "dist", args: "i=0, j=1", state: "waiting" },
                { name: "dist", args: "i=0, j=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left branch", value: "1" },
                { name: "right branch", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 1 + min(1, 3) = 2",
          body:
            "Finally the top call adds its own deletion to the better branch: `1 + min(1, 3) = 2`.\n\nTwo deletions are enough - drop `s` and `t` and both words become `ea`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "min(1, 3)",
              result: "2",
              verdict: "match",
              verdictText: "the two branches cost 1 and 3",
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: 'delete "s" and "t" → both words become "ea"',
            },
          ],
        },
      ],
    },
    {
      id: "prefix-dp",
      name: "Prefix DP table",
      tagline: "dp[i][j] = deletions to equal word1[:i] and word2[:j] - grow the table cell by cell.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp[i][0] = i, dp[0][j] = j",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if word1[i-1] == word2[j-1]:",
        "            dp[i][j] = dp[i-1][j-1]",
        "        else:",
        "            dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1])",
        "return dp[m][n]",
      ],
      code: `def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      steps: [
        {
          title: "Base row and column",
          body:
            "`dp[i][j]` is the minimum deletions to equal the prefixes `word1[:i]` and `word2[:j]`.\n\nAgainst an empty word every character of the other prefix must be deleted, so `dp[i][0] = i` and `dp[0][j] = j` - the first row and column are forced.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 0, 0],
                [2, 0, 0, 0],
                [3, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "2,0": "found",
                "3,0": "found",
              },
              caption: "row i = word1[:i] · column j = word2[:j]",
            },
          ],
        },
        {
          title: "Cell (1,1): s vs e differ",
          body:
            "The characters differ, so one of them must be deleted. The two neighbours hold the cost of deleting from word1 (`dp[0][1] = 1`) or from word2 (`dp[1][0] = 1`).\n\nCompute before writing: `1 + min(1, 1) = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 0, 0, 0],
                [2, 0, 0, 0],
                [3, 0, 0, 0],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare" },
              caption: "dp[1][1] = 1 + min(dp[0][1], dp[1][0])",
            },
            { kind: "calc", left: "1", op: "+", right: "min(1, 1)", result: "2" },
          ],
        },
        {
          title: "Row 1 fills: 2, 3, 4",
          body:
            "Write `dp[1][1] = 2`. The rest of the row uses the same rule: `dp[1][2] = 1 + min(dp[0][2]=2, dp[1][1]=2) = 3` and `dp[1][3] = 1 + min(3, 3) = 4`.\n\nWith only `s` available, every extra character of word2 costs one more deletion.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 0, 0, 0],
                [3, 0, 0, 0],
              ],
              states: { "1,1": "found", "1,2": "found", "1,3": "found" },
            },
            { kind: "calc", label: "(1,2)", left: "1", op: "+", right: "min(2, 2)", result: "3" },
            { kind: "calc", label: "(1,3)", left: "1", op: "+", right: "min(3, 3)", result: "4" },
          ],
        },
        {
          title: "Cell (2,1): e == e",
          body:
            "Now `word1[1] = 'e'` matches `word2[0] = 'e'`. Keeping both is free, so the cell copies the diagonal: `dp[2][1] = dp[1][0] = 1`.\n\nNo arithmetic - a match always looks one row up and one column left.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 0, 0],
                [3, 0, 0, 0],
              ],
              states: { "2,1": "active", "1,0": "found" },
              caption: "match → copy dp[i-1][j-1]",
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i-1]", value: "e" },
                { name: "word2[j-1]", value: "e" },
                { name: "copy", value: "dp[1][0] = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cell (2,2): e vs a differ",
          body:
            "A mismatch again. Read both neighbours first: `dp[1][2] = 3` and `dp[2][1] = 1`.\n\n`1 + min(3, 1) = 2` - deleting the `a` from word2 is much cheaper than deleting the `e`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 0, 0],
                [3, 0, 0, 0],
              ],
              states: { "2,2": "active", "1,2": "compare", "2,1": "found" },
              caption: "dp[2][2] = 1 + min(dp[1][2], dp[2][1])",
            },
            { kind: "calc", left: "1", op: "+", right: "min(3, 1)", result: "2" },
          ],
        },
        {
          title: "Row 2 fills: dp[2][3] = 3",
          body:
            "Write `dp[2][2] = 2`. For `(2,3)`: `1 + min(dp[1][3]=4, dp[2][2]=2) = 3`.\n\nThe row reads `[2, 1, 2, 3]` - matching `e` early made the whole row cheaper.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 2, 3],
                [3, 0, 0, 0],
              ],
              states: { "2,2": "found", "2,3": "found" },
            },
            { kind: "calc", label: "(2,3)", left: "1", op: "+", right: "min(4, 2)", result: "3" },
          ],
        },
        {
          title: "Cell (3,1): a vs e differ",
          body:
            "Last row. `dp[3][1] = 1 + min(dp[2][1]=1, dp[3][0]=3) = 2`.\n\nNotice how the left neighbour is usually the cheap one once a match has happened above it.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 2, 3],
                [3, 2, 0, 0],
              ],
              states: { "3,1": "active", "2,1": "compare", "3,0": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "min(1, 3)", result: "2" },
          ],
        },
        {
          title: "Cell (3,2): a == a",
          body:
            "Another match: `dp[3][2] = dp[2][1] = 1`. Keeping this `a` pair costs nothing, so the diagonal is copied again.\n\nThat leaves only the bottom-right cell.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 2, 3],
                [3, 2, 1, 0],
              ],
              states: { "3,2": "active", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i-1]", value: "a" },
                { name: "word2[j-1]", value: "a" },
                { name: "copy", value: "dp[2][1] = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cell (3,3): a vs t differ",
          body:
            "`dp[3][3] = 1 + min(dp[2][3]=3, dp[3][2]=1) = 2`.\n\nEvery cell only needs its top and left neighbours, which is why the table can be filled in one sweep.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 2, 3],
                [3, 2, 1, 2],
              ],
              states: { "3,3": "active", "2,3": "compare", "3,2": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "min(3, 1)", result: "2" },
          ],
        },
        {
          title: "Return dp[3][3] = 2",
          body:
            "The bottom-right cell answers the full problem: 2 deletions. The table is `(m+1) × (n+1)` cells with O(1) work each - O(m · n) time.\n\nThe next approach notices that most of this table is never needed.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 1, 2, 3],
                [3, 2, 1, 2],
              ],
              states: { "3,3": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "lcs-one-row",
      name: "LCS + length formula",
      tagline: "Keep the longest common subsequence and delete everything else - one rolling row of LCS DP.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "for i in 1..m:",
        "    prev = 0",
        "    for j in 1..n:",
        "        saved = dp[j]",
        "        if word1[i-1] == word2[j-1]:",
        "            dp[j] = prev + 1",
        "        else:",
        "            dp[j] = max(dp[j], dp[j - 1])",
        "        prev = saved",
        "return m + n - 2 * dp[n]",
      ],
      code: `def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [0] * (n + 1)
    for i in range(1, m + 1):
        prev = 0
        for j in range(1, n + 1):
            saved = dp[j]
            if word1[i - 1] == word2[j - 1]:
                dp[j] = prev + 1
            else:
                dp[j] = max(dp[j], dp[j - 1])
            prev = saved
    return m + n - 2 * dp[n]`,
      steps: [
        {
          title: "One row of LCS lengths",
          body:
            "Instead of counting deletions directly, find the longest common subsequence (LCS). Characters inside it are kept; everything else is deleted: `(m - LCS) + (n - LCS) = m + n - 2·LCS`.\n\n`dp[j]` holds the LCS of `word1[:i]` and `word2[:j]` for the current `i` - a single row, updated in place.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["e", "a", "t"],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ['""', "e", "a", "t"],
              caption: "dp index = prefix of word2",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "i=1, j=1: s vs e, no match",
          body:
            "First stash the old cell: `saved = dp[1] = 0` - it will be the diagonal for the next column.\n\nThe characters differ, so the LCS is the best of dropping `s` (`dp[1] = 0`) or dropping `e` (`dp[0] = 0`): max = 0. Nothing changes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ['""', "e", "a", "t"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "saved", value: "0" },
                { name: "dp[j] (skip s)", value: "0" },
                { name: "dp[j-1] (skip e)", value: "0" },
                { name: "max", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i=1 finishes: all zeros",
          body:
            "`s` never equals a character of `eat`, so every cell takes the max of two zeros: `dp` stays `[0,0,0,0]`.\n\nMove to `i = 2`, the character `e`, and reset `prev = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ['""', "e", "a", "t"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["s", "e", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i=2, j=1: e == e → prev + 1",
          body:
            "`saved = dp[1] = 0` is stashed, then `word1[1] = 'e'` matches `word2[0] = 'e'`.\n\nA match extends the diagonal cell of the previous row: `dp[1] = prev + 1 = 0 + 1 = 1`. `prev` is exactly the old `dp[j-1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0, 0],
              indexLabels: ['""', "e", "a", "t"],
              states: { 0: "compare", 1: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i=2, j=2: e vs a → keep the max",
          body:
            "`saved = dp[2] = 0`. No match, so the LCS is the better of skipping `e` (`dp[2] = 0`) or skipping `a` (`dp[1] = 1`).\n\n`dp[2]` becomes 1 - the LCS of `se` and `ea` is `e`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 0],
              indexLabels: ['""', "e", "a", "t"],
              states: { 1: "compare", 2: "found" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[j] (skip e)", value: "0" },
                { name: "dp[j-1] (skip a)", value: "1" },
                { name: "max", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i=2, j=3: e vs t → max again",
          body:
            "`saved = dp[3] = 0`; no match → `max(dp[3]=0, dp[2]=1) = 1`.\n\nAfter row `i = 2`: `dp = [0,1,1,1]` - with `se` available the LCS is 1 for every prefix of `eat`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1],
              indexLabels: ['""', "e", "a", "t"],
              states: { 2: "compare", 3: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
          ],
        },
        {
          title: "i=3, j=1: max, then shift prev",
          body:
            "`saved = dp[1] = 1`. No match (`a` vs `e`) → `max(dp[1]=1, dp[0]=0) = 1`.\n\nThen `prev = saved = 1`: the next cell's diagonal is the value `dp[1]` had before this row overwrote it. Losing that old value is the classic in-place bug.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1],
              indexLabels: ['""', "e", "a", "t"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "saved", value: "1" },
                { name: "prev (next)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i=3, j=2: a == a → 1 + 1",
          body:
            "`saved = dp[2] = 1`, and the characters match this time: `dp[2] = prev + 1 = 1 + 1 = 2`.\n\nThe LCS of `sea` and `ea` is `ea`, length 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 1],
              indexLabels: ['""', "e", "a", "t"],
              states: { 2: "found" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i=3, j=3: a vs t → max(1, 2)",
          body:
            "`saved = dp[3] = 1`; no match → `max(dp[3]=1, dp[2]=2) = 2`.\n\nThe row ends `[0,1,2,2]`: LCS(sea, eat) = 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2],
              indexLabels: ['""', "e", "a", "t"],
              states: { 2: "compare", 3: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
          ],
        },
        {
          title: "Answer: 3 + 3 - 2·2 = 2",
          body:
            "Keep the two shared characters `ea` and delete the rest: 1 from word1 (`s`) and 1 from word2 (`t`).\n\nO(m · n) time with only O(n) memory - the whole table from the previous approach collapsed into one row.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 1, 2, 2],
              indexLabels: ['""', "e", "a", "t"],
              states: { 3: "found" },
            },
            {
              kind: "calc",
              label: "m + n - 2·dp[n]",
              left: "3 + 3",
              op: "−",
              right: "2·2",
              result: "2",
              verdict: "match",
              verdictText: "keep ea, delete s and t",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
