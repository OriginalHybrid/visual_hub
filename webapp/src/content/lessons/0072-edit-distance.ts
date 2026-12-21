import type { Lesson } from "../../lib/types";

export const editDistance: Lesson = {
  question: 72,
  statement:
    "Given two strings `word1` and `word2`, return the minimum number of operations needed to convert `word1` into `word2`. Each operation may insert a character, delete a character, or replace a character.",
  example: {
    input: 'word1 = "horse", word2 = "ros"',
    output: "3",
    explanation: "horse → rorse (replace 'h' with 'r') → rose (delete 'r') → ros (delete 'e').",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "At every mismatch try insert, delete and replace and keep the cheapest - with no memory at all.",
      time: "O(3^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "def dfs(i, j):",
        "    if i == len(word1): return len(word2) - j",
        "    if j == len(word2): return len(word1) - i",
        "    if word1[i] == word2[j]:",
        "        return dfs(i + 1, j + 1)",
        "    insert = 1 + dfs(i, j + 1)",
        "    delete = 1 + dfs(i + 1, j)",
        "    replace = 1 + dfs(i + 1, j + 1)",
        "    return min(insert, delete, replace)",
        "return dfs(0, 0)",
      ],
      code: `def min_distance(word1, word2):
    def dfs(i, j):
        if i == len(word1):
            return len(word2) - j
        if j == len(word2):
            return len(word1) - i
        if word1[i] == word2[j]:
            return dfs(i + 1, j + 1)
        insert = 1 + dfs(i, j + 1)
        delete = 1 + dfs(i + 1, j)
        replace = 1 + dfs(i + 1, j + 1)
        return min(insert, delete, replace)
    return dfs(0, 0)`,
      steps: [
        {
          title: "Start: h vs r",
          body:
            "`dfs(i, j)` answers a smaller question: how many edits turn the suffix `word1[i:]` into `word2[j:]`? At the root both pointers sit at 0, so the characters in question are `word1[0] = 'h'` and `word2[0] = 'r'`.\n\nBefore spending any operation, the code checks whether the two characters are equal.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'h'", op: "==", right: "'r'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Mismatch → replace branch",
          body:
            "A mismatch forces at least one operation. The three candidates are insert (`dfs(i, j + 1)`), delete (`dfs(i + 1, j)`) and replace (`dfs(i + 1, j + 1)`) - each costs 1 plus its subproblem.\n\nFollow the replace branch: overwrite `h` with `r` and advance both pointers to `dfs(1, 1)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "replace 'h' → 'r'", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for the min of three", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "o == o → free diagonal",
          body:
            "At `(1, 1)` the characters are `'o'` and `'o'` - equal. Equal characters cost nothing, so both pointers advance: `dfs(2, 2)`.\n\nOnly mismatches open the expensive three-way branch.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'o'", op: "==", right: "'o'", result: "True", verdict: "match", verdictText: "advance both for free" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "dfs(1, 1)", args: "free match", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2): r vs s",
          body:
            "Now `word1[2] = 'r'` faces `word2[2] = 's'`. They differ, so the function must try insert, delete and replace again and keep the cheapest.\n\nEvery mismatch triples the work - this is where the call tree starts to explode.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'r'", op: "==", right: "'s'", result: "False" },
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
          title: "Delete branch: dfs(3, 2)",
          body:
            "One candidate is delete: drop `word1[2] = 'r'` and move `i` on, giving `dfs(3, 2)`. The `r` cell is greyed out - it is being removed.\n\nThis is the second of the three branches; the other two are still pending.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "delete 'r'", state: "active" },
                { name: "dfs(2, 2)", args: "waiting for the min of three", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside dfs(3, 2): s == s",
          body:
            "At `(3, 2)` the characters are `'s'` and `'s'` - equal again, so no operation is spent and the call moves to `dfs(4, 3)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'s'", op: "==", right: "'s'", result: "True", verdict: "match", verdictText: "free move to dfs(4, 3)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "'s' == 's' → call dfs(4, 3)", state: "active" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: j ran out",
          body:
            "At `(4, 3)`, `j == len(word2)` - there is nothing left to match against. The only way out is to delete the remaining characters of `word1`: `len(word1) - i = 5 - 4 = 1` (the leftover `e`).\n\nThat 1 travels back up, so `dfs(3, 2)` returns 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "delete the rest", left: "len(word1) − i", op: "=", right: "5 − 4", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 3)", args: "j == len(word2) → return 1", state: "active" },
                { name: "dfs(3, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "min(4, 2, 3) = 2 at dfs(2, 2)",
          body:
            "All three branches from `(2, 2)` have returned: insert = `1 + dfs(2, 3)` = 1 + 3 = 4, delete = `1 + dfs(3, 2)` = 1 + 1 = 2, replace = `1 + dfs(3, 3)` = 1 + 2 = 3.\n\nThe minimum is 2, so `dfs(2, 2)` returns 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "candidates at (2, 2)",
              items: [
                { name: "insert", value: "1 + 3 = 4" },
                { name: "delete", value: "1 + 1 = 2", state: "found" },
                { name: "replace", value: "1 + 2 = 3" },
              ],
            },
            { kind: "calc", label: "dfs(2, 2)", left: "dfs(2, 2)", op: "=", right: "min(4, 2, 3)", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "returning 2", state: "returning" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: min(4, 4, 3) = 3",
          body:
            "Back at the root: insert = `1 + dfs(0, 1)` = 1 + 3 = 4, delete = `1 + dfs(1, 0)` = 1 + 3 = 4, replace = `1 + dfs(1, 1)` = 1 + 2 = 3. The minimum is 3.\n\nNotice `dfs(1, 1)` was already solved inside the insert branch and is solved again here - the plain call tree never remembers. The next approach fixes exactly that.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              label: "candidates at (0, 0)",
              items: [
                { name: "insert", value: "1 + 3 = 4" },
                { name: "delete", value: "1 + 3 = 4" },
                { name: "replace", value: "1 + 2 = 3", state: "found" },
              ],
            },
            { kind: "calc", label: "dfs(0, 0)", left: "dfs(0, 0)", op: "=", right: "min(4, 4, 3)", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "horse → ros in 3 edits" },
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
        "    if i == len(word1): return len(word2) - j",
        "    if j == len(word2): return len(word1) - i",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if word1[i] == word2[j]:",
        "        memo[(i, j)] = dfs(i + 1, j + 1)",
        "    else:",
        "        memo[(i, j)] = 1 + min(dfs(i, j + 1),",
        "                              dfs(i + 1, j),",
        "                              dfs(i + 1, j + 1))",
        "    return memo[(i, j)]",
        "return dfs(0, 0)",
      ],
      code: `def min_distance(word1, word2):
    memo = {}
    def dfs(i, j):
        if i == len(word1):
            return len(word2) - j
        if j == len(word2):
            return len(word1) - i
        if (i, j) in memo:
            return memo[(i, j)]
        if word1[i] == word2[j]:
            memo[(i, j)] = dfs(i + 1, j + 1)
        else:
            memo[(i, j)] = 1 + min(dfs(i, j + 1),
                                  dfs(i + 1, j),
                                  dfs(i + 1, j + 1))
        return memo[(i, j)]
    return dfs(0, 0)`,
      steps: [
        {
          title: "A notebook for repeated states",
          body:
            "The call tree solves the same `(i, j)` many times. Add a dictionary: look a state up before computing it, store it right after.\n\n`memo` starts empty and `dfs(0, 0)` is called.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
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
          title: "dfs(0, 0): three calls queued",
          body:
            "`'h'` vs `'r'` is a mismatch, so `dfs(0, 0)` needs `dfs(0, 1)`, `dfs(1, 0)` and `dfs(1, 1)`. Python evaluates them left to right - the insert branch runs first.\n\nNothing is stored yet: `(0, 0)` is written only after all three return.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "'h'", op: "==", right: "'r'", result: "False" },
            { kind: "vars", items: [{ name: "next calls", value: "dfs(0, 1) → dfs(1, 0) → dfs(1, 1)" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Inside dfs(0, 1)",
          body:
            "`'h'` vs `'o'` is another mismatch, so this call also queues three subproblems - and its second one is `dfs(1, 1)`, the exact state the replace branch of the root will ask for later.\n\nAssume `dfs(0, 2)` returns first; then `dfs(1, 1)` runs for the first time.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", args: "i = 0 · j = 1", state: "active" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First solve of dfs(1, 1)",
          body:
            "At `(1, 1)`: `'o' == 'o'`, so the answer is just `dfs(2, 2)` - and `dfs(2, 2)` works out to `min(4, 2, 3) = 2`, the same subproblem traced before.\n\nStore it: `memo[(1, 1)] = 2`. The next time this state is requested it will be free.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "dfs(2, 2)", left: "dfs(2, 2)", op: "=", right: "min(4, 2, 3)", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2", state: "muted" },
                { key: "(1, 1)", value: "2", state: "new" },
              ],
            },
            { kind: "calc", label: "store the result", left: "memo[(1, 1)]", op: "=", right: "dfs(2, 2)", result: "2" },
          ],
        },
        {
          title: "Later: dfs(1, 1) again → memo hit",
          body:
            "Back at the root, the replace branch now asks for `dfs(1, 1)` - a state that was already solved. Line 5 finds `(1, 1)` in the dictionary and returns 2 immediately.\n\nOne lookup replaces an entire subtree. That is the whole memo idea.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["h", "o", "r", "s", "e"],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["r", "o", "s"],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "cache hit - no recursion", left: "dfs(1, 1)", op: "=", right: "memo[(1, 1)]", result: "2", verdict: "match", verdictText: "return 2 instantly" },
          ],
        },
        {
          title: "Root min = 3",
          body:
            "With the cache, the root evaluates `min(4, 4, 3) = 3` and stores `memo[(0, 0)] = 3`.\n\nEach distinct `(i, j)` is computed at most once - at most (m+1)(n+1) states instead of an exponential tree.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "2" },
                { key: "(0, 1)", value: "3" },
                { key: "(1, 0)", value: "3" },
                { key: "(0, 0)", value: "3", state: "found" },
              ],
            },
            { kind: "calc", label: "dfs(0, 0)", left: "dfs(0, 0)", op: "=", right: "min(4, 4, 3)", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill every (i, j) once: a match copies the diagonal, a mismatch adds 1 to the best neighbour.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(word1), len(word2)",
        "dp = (m + 1) × (n + 1) table of zeros",
        "for i in 0..m:",
        "    dp[i][0] = i",
        "for j in 0..n:",
        "    dp[0][j] = j",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if word1[i-1] == word2[j-1]:",
        "            dp[i][j] = dp[i-1][j-1]",
        "        else:",
        "            dp[i][j] = 1 + min(dp[i][j-1],",
        "                              dp[i-1][j],",
        "                              dp[i-1][j-1])",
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
                dp[i][j] = 1 + min(dp[i][j - 1],
                                  dp[i - 1][j],
                                  dp[i - 1][j - 1])
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` = edit distance between the first `i` characters of `word1` and the first `j` of `word2`. Every cell is computed once from its neighbours - no call tree.\n\nRows are prefixes of `word1` (empty, `h`, `ho`, ...), columns are prefixes of `word2` (empty, `r`, `ro`, `ros`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "·", "·", "·", "·"],
                ["h", "·", "·", "·", "·"],
                ["o", "·", "·", "·", "·"],
                ["r", "·", "·", "·", "·"],
                ["s", "·", "·", "·", "·"],
                ["e", "·", "·", "·", "·"],
              ],
              caption: "dp[5][3] (bottom right) will be the final answer",
            },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Column 0: deleting",
          body:
            "Turning a prefix into the empty string means deleting every character: `dp[i][0] = i`.\n\nThe first column fills for free: 0, 1, 2, 3, 4, 5 - one deletion per row.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "·", "·", "·"],
                ["h", "1", "·", "·", "·"],
                ["o", "2", "·", "·", "·"],
                ["r", "3", "·", "·", "·"],
                ["s", "4", "·", "·", "·"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found", "5,0": "found", "6,0": "found" },
              caption: "dp[i][0] = i",
            },
            { kind: "calc", label: "for example", left: "dp[3][0]", op: "=", right: "3", result: "3" },
          ],
        },
        {
          title: "Row 0: inserting",
          body:
            "An empty prefix becomes a prefix of `word2` by inserting every character: `dp[0][j] = j` - here 0, 1, 2, 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "·", "·", "·"],
                ["o", "2", "·", "·", "·"],
                ["r", "3", "·", "·", "·"],
                ["s", "4", "·", "·", "·"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "1,1": "found", "1,2": "found", "1,3": "found" },
              caption: "dp[0][j] = j",
            },
            { kind: "calc", label: "for example", left: "dp[0][2]", op: "=", right: "2", result: "2" },
          ],
        },
        {
          title: "Row h: three mismatch cells",
          body:
            "For `dp[1][1]`, `'h'` vs `'r'` differs: `min(dp[1][0], dp[0][1], dp[0][0]) + 1 = min(1, 1, 0) + 1 = 1` - take the cheapest of insert, delete, replace and pay 1.\n\nThe rest of the row repeats it: `dp[1][2] = min(1, 2, 1) + 1 = 2` and `dp[1][3] = min(2, 3, 2) + 1 = 3`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "1", "2", "3"],
                ["o", "2", "·", "·", "·"],
                ["r", "3", "·", "·", "·"],
                ["s", "4", "·", "·", "·"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "2,2": "active", "2,1": "compare", "1,2": "compare", "1,1": "compare" },
              caption: "'h' never matches r, o or s, so every cell pays +1",
            },
            { kind: "calc", label: "dp[1][1]", left: "dp[1][1]", op: "=", right: "min(1, 1, 0) + 1", result: "1" },
            { kind: "calc", label: "dp[1][2]", left: "dp[1][2]", op: "=", right: "min(1, 2, 1) + 1", result: "2" },
            { kind: "calc", label: "dp[1][3]", left: "dp[1][3]", op: "=", right: "min(2, 3, 2) + 1", result: "3" },
          ],
        },
        {
          title: "Row o: a free diagonal",
          body:
            "`dp[2][1] = min(2, 1, 1) + 1 = 2`. Then `word1[1] = 'o'` equals `word2[1] = 'o'`: a match costs nothing, so `dp[2][2]` simply copies its diagonal, `dp[1][1] = 1`.\n\n`dp[2][3] = min(1, 3, 2) + 1 = 2` closes the row: 2, 2, 1, 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "1", "2", "3"],
                ["o", "2", "2", "1", "2"],
                ["r", "3", "·", "·", "·"],
                ["s", "4", "·", "·", "·"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "3,3": "active", "2,2": "compare" },
              caption: "dp[2][2] copies dp[1][1] - the 'o' == 'o' match",
            },
            { kind: "calc", label: "dp[2][1]", left: "dp[2][1]", op: "=", right: "min(2, 1, 1) + 1", result: "2" },
            { kind: "calc", label: "dp[2][2] (match)", left: "dp[2][2]", op: "=", right: "dp[1][1]", result: "1", verdict: "match", verdictText: "'o' == 'o'" },
            { kind: "calc", label: "dp[2][3]", left: "dp[2][3]", op: "=", right: "min(1, 3, 2) + 1", result: "2" },
          ],
        },
        {
          title: "Row r: match at dp[3][1]",
          body:
            "`'r' == 'r'`, so `dp[3][1] = dp[2][0] = 2`. The rest of the row: `dp[3][2] = min(2, 1, 2) + 1 = 2` and `dp[3][3] = min(2, 2, 1) + 1 = 2`.\n\nRow: 3, 2, 2, 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "1", "2", "3"],
                ["o", "2", "2", "1", "2"],
                ["r", "3", "2", "2", "2"],
                ["s", "4", "·", "·", "·"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "4,2": "active", "3,1": "compare" },
              caption: "dp[3][1] copies dp[2][0] - the 'r' == 'r' match",
            },
            { kind: "calc", label: "dp[3][1] (match)", left: "dp[3][1]", op: "=", right: "dp[2][0]", result: "2", verdict: "match", verdictText: "'r' == 'r'" },
            { kind: "calc", label: "dp[3][2]", left: "dp[3][2]", op: "=", right: "min(2, 1, 2) + 1", result: "2" },
            { kind: "calc", label: "dp[3][3]", left: "dp[3][3]", op: "=", right: "min(2, 2, 1) + 1", result: "2" },
          ],
        },
        {
          title: "Row s: the last match",
          body:
            "`dp[4][1] = min(4, 2, 3) + 1 = 3` and `dp[4][2] = min(3, 2, 2) + 1 = 3`. Then `'s' == 's'` copies the diagonal: `dp[4][3] = dp[3][2] = 2`.\n\nRow: 4, 3, 3, 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "1", "2", "3"],
                ["o", "2", "2", "1", "2"],
                ["r", "3", "2", "2", "2"],
                ["s", "4", "3", "3", "2"],
                ["e", "5", "·", "·", "·"],
              ],
              states: { "5,4": "active", "4,3": "compare" },
              caption: "dp[4][3] copies dp[3][2] - the 's' == 's' match",
            },
            { kind: "calc", label: "dp[4][1]", left: "dp[4][1]", op: "=", right: "min(4, 2, 3) + 1", result: "3" },
            { kind: "calc", label: "dp[4][2]", left: "dp[4][2]", op: "=", right: "min(3, 2, 2) + 1", result: "3" },
            { kind: "calc", label: "dp[4][3] (match)", left: "dp[4][3]", op: "=", right: "dp[3][2]", result: "2", verdict: "match", verdictText: "'s' == 's'" },
          ],
        },
        {
          title: "dp[5][3]: the last cell",
          body:
            "Last row: `dp[5][1] = min(5, 3, 4) + 1 = 4`, `dp[5][2] = min(4, 3, 3) + 1 = 4`, and the final cell compares `'e'` with `'s'`: `min(dp[5][2], dp[4][3], dp[4][2]) + 1 = min(4, 2, 3) + 1 = 3`.\n\nEvery cell was computed exactly once - O(m·n) time.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "r", "o", "s"],
                ["∅", "0", "1", "2", "3"],
                ["h", "1", "1", "2", "3"],
                ["o", "2", "2", "1", "2"],
                ["r", "3", "2", "2", "2"],
                ["s", "4", "3", "3", "2"],
                ["e", "5", "4", "4", "3"],
              ],
              states: { "6,4": "active", "6,3": "compare", "5,4": "compare", "5,3": "compare" },
              caption: "bottom right = dp[5][3] = 3",
            },
            { kind: "calc", label: "dp[5][1]", left: "dp[5][1]", op: "=", right: "min(5, 3, 4) + 1", result: "4" },
            { kind: "calc", label: "dp[5][2]", left: "dp[5][2]", op: "=", right: "min(4, 3, 3) + 1", result: "4" },
            { kind: "calc", label: "dp[5][3]", left: "dp[5][3]", op: "=", right: "min(4, 2, 3) + 1", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D DP)",
      tagline: "Keep only the previous row in one array, saving the diagonal in a variable before it is overwritten.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if len(word1) < len(word2): swap",
        "dp = [0, 1, ..., n]        # row 0",
        "for i in 1..m:",
        "    prev_diag = dp[0]",
        "    dp[0] = i",
        "    for j in 1..n:",
        "        old = dp[j]        # dp[i-1][j]",
        "        if word1[i-1] == word2[j-1]:",
        "            dp[j] = prev_diag",
        "        else:",
        "            dp[j] = 1 + min(dp[j-1], old, prev_diag)",
        "        prev_diag = old",
        "return dp[n]",
      ],
      code: `def min_distance(word1, word2):
    if len(word1) < len(word2):
        word1, word2 = word2, word1
    m, n = len(word1), len(word2)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev_diag = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            old = dp[j]
            if word1[i - 1] == word2[j - 1]:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j - 1], old, prev_diag)
            prev_diag = old
    return dp[n]`,
      steps: [
        {
          title: "One row instead of a table",
          body:
            "Each DP row only needs the row above it: `dp[i][j]` reads `dp[i-1][j-1]`, `dp[i-1][j]` and `dp[i][j-1]`. So keep a single array and overwrite it in place.\n\nThe one cell that would be lost is the diagonal `dp[i-1][j-1]` - save it in `prev_diag` before it gets overwritten.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp (row 0)",
              values: [0, 1, 2, 3],
              indexLabels: ["∅", "r", "o", "s"],
              caption: "dp[j] = edit distance for word2[:j]",
            },
            { kind: "vars", items: [{ name: "word1", value: "horse" }, { name: "word2", value: "ros" }] },
          ],
        },
        {
          title: "Row o: save the diagonal first",
          body:
            "Take row `i = 2` (`'o'`) whose input row is `[1, 1, 2, 3]`. Before touching anything, `prev_diag = dp[0] = 1`, then `dp[0] = i = 2`.\n\nNow `j = 1` can start overwriting without losing `dp[1][0]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [2, 1, 2, 3],
              indexLabels: ["∅", "r", "o", "s"],
              states: { 0: "active" },
              caption: "dp[0] already holds the new row's first column",
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "prev_diag", value: "1", state: "active" }] },
          ],
        },
        {
          title: "j = 1: min(2, 1, 1) + 1",
          body:
            "`old = dp[1] = 1` is saved before the write - it is the delete candidate `dp[i-1][j]`. The three candidates are insert `dp[0] = 2`, delete `old = 1` and replace `prev_diag = 1`.\n\n`'o' != 'r'`, so `dp[1] = 1 + min(2, 1, 1) = 2`, then `prev_diag` becomes the saved 1.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [2, 2, 2, 3],
              indexLabels: ["∅", "r", "o", "s"],
              states: { 1: "active", 0: "compare" },
            },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "old", value: "1" }, { name: "prev_diag", value: "1" }] },
            { kind: "calc", left: "dp[1]", op: "=", right: "1 + min(2, 1, 1)", result: "2" },
          ],
        },
        {
          title: "j = 2: o == o copies the diagonal",
          body:
            "`old = dp[2] = 2` and `prev_diag = 1`. This time `'o' == 'o'`, so there is no `+1`: `dp[2] = prev_diag = 1`.\n\nAfterwards `prev_diag` takes the old value 2 - it must be ready for `j = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [2, 2, 1, 3],
              indexLabels: ["∅", "r", "o", "s"],
              states: { 2: "active", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "old", value: "2" }, { name: "prev_diag", value: "1 → 2", state: "active" }] },
            { kind: "calc", left: "dp[2]", op: "=", right: "prev_diag", result: "1", verdict: "match", verdictText: "'o' == 'o'" },
          ],
        },
        {
          title: "j = 3: min(1, 3, 2) + 1",
          body:
            "`old = dp[3] = 3` and `prev_diag = 2`. `'o' != 's'`, so `dp[3] = 1 + min(dp[2], old, prev_diag) = 1 + min(1, 3, 2) = 2`.\n\nThe array now reads `[2, 2, 1, 2]` - exactly row `o` of the table.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [2, 2, 1, 2],
              indexLabels: ["∅", "r", "o", "s"],
              states: { 3: "active", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "old", value: "3" }, { name: "prev_diag", value: "2" }] },
            { kind: "calc", left: "dp[3]", op: "=", right: "1 + min(1, 3, 2)", result: "2" },
          ],
        },
        {
          title: "Return dp[3] = 3",
          body:
            "The same four lines repeat for rows `r`, `s` and `e`, ending with `dp = [5, 4, 4, 3]`. The answer is the last cell: `dp[3] = 3`.\n\nSame O(m·n) time as the table, but only O(n) memory - and the swap keeps `n` the shorter string.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [5, 4, 4, 3],
              indexLabels: ["∅", "r", "o", "s"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(min(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
