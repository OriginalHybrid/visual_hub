import type { Lesson } from "../../lib/types";

export const numberOfWaysToFormTargetString: Lesson = {
  question: 1639,
  statement:
    "You are given a list of equal-length strings `words` and a string `target`. Form `target` one character at a time: to place `target[i]`, pick a column `c` of `words` that contains that character, and every next pick must use a column strictly to the right of the previous one. Return the number of ways to form `target`, modulo `10^9 + 7`.",
  example: {
    input: 'words = ["acca","bbbb","caca"], target = "aba"',
    output: "6",
    explanation:
      "The column triples (0,1,3), (0,2,3) and (1,2,3) all spell 'aba', and each contributes 1 × 1 × 2 = 2 ways.",
  },
  tags: ["Array", "String", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-column-choices",
      name: "Enumerate column choices",
      tagline: "For each target character, try every column to its right and recurse.",
      time: "O(mⁿ) worst case",
      space: "O(n) call stack",
      pseudocode: [
        "def ways(i, col):            # place target[i:] using columns >= col",
        "    if i == n: return 1      # target complete",
        "    total = 0",
        "    for c in range(col, m):",
        "        matches = words with target[i] at column c",
        "        total += matches * ways(i + 1, c + 1)",
        "    return total",
        "return ways(0, 0) % MOD",
      ],
      code: `def num_ways(words, target):
    m, n = len(words[0]), len(target)
    def ways(i, col):
        if i == n:
            return 1
        total = 0
        for c in range(col, m):
            matches = sum(w[c] == target[i] for w in words)
            total += matches * ways(i + 1, c + 1)
        return total
    return ways(0, 0) % (10**9 + 7)`,
      steps: [
        {
          title: "Columns, not words",
          body:
            "Each character of `target` must come from a different column, and the columns must increase: `a` from column 2 can only be followed by `b` from column 3. So a solution is really a choice of increasing column indices.\n\n`ways(i, col)` counts the completions of `target[i:]` when only columns `col` and later are allowed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: [
                ["a", "c", "c", "a"],
                ["b", "b", "b", "b"],
                ["c", "a", "c", "a"],
              ],
              caption: "row 0 = acca · row 1 = bbbb · row 2 = caca · columns 0-3",
            },
            { kind: "array", label: "target", values: ["a", "b", "a"], chars: true },
            { kind: "vars", items: [{ name: "m", value: "4 columns" }, { name: "n", value: "3 characters" }] },
          ],
        },
        {
          title: "First 'a': count it per column",
          body:
            "For `target[0] = 'a'`, column `c` offers one column choice per word containing `a` there: columns 0 and 1 have 1 each, column 2 has 0, column 3 has 2.\n\nThose counts are the `matches` value computed on line 8 - no decision yet, just numbers.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "counts",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              states: { "1,1": "active", "1,2": "active", "1,3": "muted", "1,4": "active" },
              caption: "row 'a' = words containing 'a' in each column",
            },
            { kind: "bars", label: "matches for 'a'", values: [1, 1, 0, 2], caption: "columns 0..3" },
          ],
        },
        {
          title: "Choose column 0 → recurse for 'b'",
          body:
            "The loop takes `c = 0` first: one word has `a` in column 0, so `total += 1 × ways(1, 1)`. The next character may only use columns 1, 2 or 3.\n\nColumn 0 is now used up for this branch.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "counts",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0 · target[i] = a" },
                { name: "c", value: "0", state: "active" },
                { name: "matches", value: "1" },
                { name: "call", value: "ways(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "'b' at column 1 → two 'a' columns",
          body:
            "Inside `ways(1, 1)`, `b` appears once in column 1. After it, the only column with an `a` is column 3, which has 2.\n\nThat branch therefore contributes `1 × 1 × 2 = 2` complete target strings.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "counts",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              states: { "1,1": "found", "2,2": "found", "1,4": "active" },
              caption: "first a at 0 · b at 1 · final a at 3",
            },
            { kind: "calc", label: "a × b × a", left: "1", op: "×", right: "2", result: "2", verdictText: "1 × 1 × 2" },
          ],
        },
        {
          title: "'b' at column 2 → two more",
          body:
            "Back at `c = 0`, the `b` in column 2 also leaves only column 3 for the final `a`: another `1 × 1 × 2 = 2`.\n\nThe `b` in column 3 has no `a` after it, so it adds 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "counts",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              states: { "1,1": "found", "2,3": "found", "1,4": "active" },
            },
            { kind: "calc", label: "a × b × a", left: "1", op: "×", right: "2", result: "2", verdictText: "1 × 1 × 2" },
          ],
        },
        {
          title: "Column 0 total: 2 + 2 = 4",
          body:
            "Summing the three `b` positions for the first `a` at column 0: `2 + 2 + 0 = 4`.\n\nThis 4 is `ways(1, 1)` - the value multiplied by `matches = 1` at the root.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "ways(1, 1)", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "root total so far", value: "1 × 4 = 4" }] },
          ],
        },
        {
          title: "Next first-'a' column: 1",
          body:
            "Now `c = 1` at the root: one word has `a` there, so `total += 1 × ways(1, 2)`. From column 2 the only useful `b` is in column 2, followed by the two `a`s in column 3: `1 × 2 = 2`.\n\nColumns 2 and 3 as the first pick contribute 0 - column 2 has no `a`, and column 3 leaves no column for `b`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "counts",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              states: { "1,2": "found", "2,3": "found", "1,4": "active" },
            },
            { kind: "calc", label: "ways(1, 2)", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Total: 4 + 2 = 6",
          body:
            "The root adds every branch: `4 + 2 + 0 + 0 = 6`.\n\nThis recursion re-derives the same suffix counts many times - which is exactly what the next approach fixes with a memo.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "total", left: "4", op: "+", right: "2", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "ways(0, 0) mod 10⁹+7" },
          ],
        },
      ],
    },
    {
      id: "memoized-suffixes",
      name: "Memoized recursion",
      tagline: "The same suffix state (i, col) is reached many times - compute it once and cache it.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "count[i][c] = words having c in column i",
        "memo = {}",
        "def ways(i, col):          # form target[i:] from columns >= col",
        "    if i == n: return 1    # target complete",
        "    if col == m: return 0  # no columns left",
        "    if (i, col) in memo: return memo[(i, col)]",
        "    take = count[col][target[i]] * ways(i + 1, col + 1)",
        "    skip = ways(i, col + 1)",
        "    memo[(i, col)] = (take + skip) % MOD",
        "    return memo[(i, col)]",
        "return ways(0, 0)",
      ],
      code: `def num_ways(words, target):
    m, n = len(words[0]), len(target)
    count = [{} for _ in range(m)]
    for i in range(m):
        for w in words:
            count[i][w[i]] = count[i].get(w[i], 0) + 1
    memo = {}
    def ways(i, col):
        if i == n:
            return 1
        if col == m:
            return 0
        if (i, col) in memo:
            return memo[(i, col)]
        take = count[col].get(target[i], 0) * ways(i + 1, col + 1)
        skip = ways(i, col + 1)
        memo[(i, col)] = (take + skip) % (10**9 + 7)
        return memo[(i, col)]
    return ways(0, 0)`,
      steps: [
        {
          title: "Count columns once, start with an empty memo",
          body:
            "Instead of recomputing `sum(w[c] == target[i])` at every call, build the full count table once: `count[i][c]` is how many words have `c` in column `i`.\n\n`memo` starts empty; it will map each `(i, col)` state to its already-known answer.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              caption: "count[i][c] - built once",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no state solved yet" },
          ],
        },
        {
          title: "The take-chain bottoms out",
          body:
            "Following `take` from (0,0): (1,1) → (2,2) → (3,3). At `i = 3 = n` the target is complete, so the innermost call returns 1 immediately - that is the empty suffix's single way.\n\nNow the frames unwind, each filling its memo entry.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: "i=3 · col=3", state: "returning" },
                { name: "ways", args: "i=2 · col=2", state: "waiting" },
                { name: "ways", args: "i=1 · col=1", state: "waiting" },
                { name: "ways", args: "i=0 · col=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "ways(3, 3)", value: "1", state: "found" }, { name: "reason", value: "i == n" }] },
          ],
        },
        {
          title: "(2, 3): 2 'a's × 1 = 2",
          body:
            "State (2, 3) needs `target[2] = 'a'` from column 3. Column 3 holds two `a`s, so `take = 2 × ways(3, 4) = 2 × 1 = 2`.\n\n`skip = ways(2, 4)` is 0 (no columns left), so the state is 2.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "take", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2, 3)", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "(2, 2): take 0, skip hits the memo",
          body:
            "Column 2 has no `a`, so `take = 0 × ways(3, 3) = 0`. The `skip` branch calls `ways(2, 3)` - already cached as 2.\n\n`0 + 2 = 2` is stored for (2, 2). This cache hit is the whole point of the memo.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "take + skip", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 3)", value: "2", state: "found" },
                { key: "(2, 2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1, 2): 1 × memo(2, 3) = 2",
          body:
            "For `target[1] = 'b'` at column 2 there is one `b`: `take = 1 × memo[(2, 3)] = 2`.\n\nThe `skip` path goes through (1, 3), where no `b` can be followed by an `a`, so it returns 0. The state is stored as 2.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "take", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 3)", value: "2", state: "found" },
                { key: "(2, 2)", value: "2" },
                { key: "(1, 3)", value: "0", state: "muted" },
                { key: "(1, 2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1, 1): 2 + 2 = 4",
          body:
            "`take = count[b][1] × memo[(2, 2)] = 1 × 2 = 2`, and `skip = memo[(1, 2)] = 2` - both children are already solved.\n\nSo `ways(1, 1) = 4`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "take + skip", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "2", state: "found" },
                { key: "(2, 2)", value: "2", state: "found" },
                { key: "(1, 1)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 1): 1 × memo(1, 2) = 2",
          body:
            "One `a` in column 1 times `memo[(1, 2)] = 2` gives `take = 2`. The skip branch (0, 2) works out to 0: column 2 has no `a`, and column 3 has no `b` after it.\n\nState (0, 1) is stored as 2.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "take", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "2", state: "found" },
                { key: "(0, 2)", value: "0", state: "muted" },
                { key: "(0, 1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 0): 4 + 2 = 6",
          body:
            "Finally the root: `take = 1 × memo[(1, 1)] = 4` and `skip = memo[(0, 1)] = 2`.\n\n`memo[(0, 0)] = 6`, and that is exactly `ways(0, 0)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "take + skip", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1)", value: "4", state: "found" },
                { key: "(0, 1)", value: "2", state: "found" },
                { key: "(0, 0)", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Every one of the `m × n` states is solved at most once, so the exponential branching collapses to `O(m · n)` work.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "memoized · O(m·n) time" }],
        },
      ],
    },
    {
      id: "column-counts-1d-dp",
      name: "Column counts + 1D DP",
      tagline: "Sweep columns left to right and update one dp row in place, right to left.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0]*(n+1); dp[0] = 1    # dp[j] = ways to form target[:j]",
        "for i in range(m):           # process one column of words",
        "    count = character counts of column i",
        "    for j in reversed(range(n)):   # right to left",
        "        dp[j+1] += dp[j] * count[target[j]]",
        "return dp[n]",
      ],
      code: `def num_ways(words, target):
    MOD = 10**9 + 7
    m, n = len(words[0]), len(target)
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(m):
        count = {}
        for w in words:
            count[w[i]] = count.get(w[i], 0) + 1
        for j in reversed(range(n)):
            dp[j + 1] = (dp[j + 1] + dp[j] * count.get(target[j], 0)) % MOD
    return dp[n]`,
      steps: [
        {
          title: "dp[j] = ways to spell target[:j]",
          body:
            "One number per target prefix: `dp[0] = 1` (the empty prefix, always one way) and the rest start at 0.\n\nAs columns are processed left to right, `dp[j]` always uses only columns already seen.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 0: "found" },
              caption: "index j = length of the target prefix",
            },
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["", "0", "1", "2", "3"],
                ["a", 1, 1, 0, 2],
                ["b", 1, 1, 1, 1],
                ["c", 1, 1, 2, 0],
              ],
              caption: "precomputed column counts (or computed per column)",
            },
          ],
        },
        {
          title: "Column 0: counts a 1 · b 1 · c 1",
          body:
            "For each column, count its characters: column 0 has one `a`, one `b` and one `c`.\n\nThen walk `j` from `n-1` down to 0. Going backwards matters: `dp[j+1]` reads `dp[j]`, and `dp[j]` must still be the value from **before** this column - a column can be used at most once.",
          pseudoLine: 3,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why right to left",
            text: "Left to right, the update of dp[j] would feed straight into dp[j+1] of the same column, reusing one column twice. Reversed order prevents that.",
          },
          visual: [
            {
              kind: "hash",
              label: "count · column 0",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: ['""', "a", "ab", "aba"],
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Column 0: dp[1] += 1 × 1",
          body:
            "`j = 2`: `dp[3] += dp[2] × count[a] = 0`. `j = 1`: `dp[2] += dp[1] × count[b] = 0`.\n\n`j = 0`: `dp[1] += dp[0] × count[a] = 1 × 1 = 1`. Now `[1, 1, 0, 0]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "dp[1] += dp[0] × count[a]", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Column 1: dp[2] = 1, then dp[1] = 2",
          body:
            "Column 1 also has one of each letter. `j = 1`: `dp[2] += dp[1] × count[b] = 1 × 1 = 1`.\n\n`j = 0`: `dp[1] += dp[0] × count[a] = 1 × 1`, so `dp[1]` becomes 2. Result `[1, 2, 1, 0]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count · column 1",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 0],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "dp[2] += dp[1] × count[b]", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Column 2: dp[2] += 2 × 1",
          body:
            "Column 2 counts are `a 0 · b 1 · c 2`. `j = 1`: `dp[2] += dp[1] × count[b] = 2 × 1 = 2`, so `dp[2]` becomes 3.\n\n`j = 0`: count of `a` is 0, so `dp[1]` stays 2. Result `[1, 2, 3, 0]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count · column 2",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
                { key: "c", value: "2" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 0],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 2: "active", 1: "muted" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "dp[2] += dp[1] × count[b]", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "Column 3: dp[3] += 3 × 2",
          body:
            "Column 3 is the last one, with `a 2 · b 1 · c 0`. The most important update is `j = 2`: `dp[3] += dp[2] × count[a] = 3 × 2 = 6` - six ways to complete the whole target.\n\nThen `j = 1` adds `2 × 1` to `dp[2]` (→ 5), and `j = 0` adds `1 × 2` to `dp[1]` (→ 4).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count · column 3",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 5, 6],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 2: "active", 3: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "dp[3] += dp[2] × count[a]", left: "3", op: "×", right: "2", result: "6", verdict: "match", verdictText: "full target" },
          ],
        },
        {
          title: "Return dp[3] = 6",
          body:
            "After the last column, `dp[3]` holds every way to spell `aba` using increasing columns - the same 6 the recursion found, in `O(m · n)` time and `O(n)` space.\n\nThe 1D array is enough because each column only reads the values left by the previous column.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 5, 6],
              indexLabels: ['""', "a", "ab", "aba"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return dp[n]", value: "6", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
