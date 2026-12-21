import type { Lesson } from "../../lib/types";

export const onesAndZeroes: Lesson = {
  question: 474,
  statement:
    "You are given an array of binary strings `strs` and two integers `m` and `n`. Return the size of the largest subset of `strs` that contains at most `m` zeros and at most `n` ones.",
  example: {
    input: 'strs = ["10","0001","111001","1","0"], m = 5, n = 3',
    output: "4",
    explanation: 'One maximal subset is {"10","0001","1","0"}: it uses 5 zeros and 3 ones.',
  },
  tags: ["Array", "String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force-recursion",
      name: "Brute force recursion",
      tagline: "For every string decide take or skip, and keep the best count that stays within budget.",
      time: "O(2ˢ)",
      space: "O(s)",
      pseudocode: [
        "def dfs(i, zeros_left, ones_left):",
        "    if i == len(strs): return 0",
        "    z, o = zeros and ones in strs[i]",
        "    best = dfs(i + 1, zeros_left, ones_left)",
        "    if z <= zeros_left and o <= ones_left:",
        "        best = max(best, 1 + dfs(i + 1, zeros_left - z, ones_left - o))",
        "    return best",
        "return dfs(0, m, n)",
      ],
      code: `def find_max_form(strs, m, n):
    def dfs(i, zeros_left, ones_left):
        if i == len(strs):
            return 0
        z = strs[i].count("0")
        o = strs[i].count("1")
        best = dfs(i + 1, zeros_left, ones_left)
        if z <= zeros_left and o <= ones_left:
            best = max(best, 1 + dfs(i + 1, zeros_left - z, ones_left - o))
        return best

    return dfs(0, m, n)`,
      steps: [
        {
          title: "Start with 5 zeros and 3 ones",
          body:
            "The recursion `dfs(i, zeros_left, ones_left)` answers: *from string `i` on, how many strings can I still pick with this budget?*\n\nCall it with `m = 5` zeros and `n = 3` ones. Each string costs its own count of zeros and ones - for example `\"0001\"` costs 3 zeros and 1 one.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "m (zeros)", value: "5" },
                { name: "n (ones)", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "cost of each string",
              entries: [
                { key: "10", value: "1 zero · 1 one" },
                { key: "0001", value: "3 zeros · 1 one" },
                { key: "111001", value: "2 zeros · 4 ones" },
                { key: "1", value: "0 zeros · 1 one" },
                { key: "0", value: "1 zero · 0 ones" },
              ],
            },
          ],
        },
        {
          title: 'Take "10" → 4 zeros, 2 ones left',
          body:
            "String 0 is `\"10\"`: `z = 1 <= 5` and `o = 1 <= 3`, so the take-branch is allowed. Compute the remaining budget first: `5 - 1 = 4` zeros and `3 - 1 = 2` ones.\n\nThe call descends to `dfs(1, 4, 2)`; the parent frame waits for its result.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "zeros left", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "ones left", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 4, 2)", args: 'took "10"', state: "active" },
                { name: "dfs(0, 5, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Take "0001" → 1 zero, 1 one left',
          body:
            "String 1 is `\"0001\"`: `z = 3 <= 4` and `o = 1 <= 2`. Remaining budget: `4 - 3 = 1` zero and `2 - 1 = 1` one.\n\nThe call becomes `dfs(2, 1, 1)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "zeros left", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "ones left", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1, 1)", args: 'took "0001"', state: "active" },
                { name: "dfs(1, 4, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 5, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: '"111001" does not fit',
          body:
            "String 2 is `\"111001\"`, costing 2 zeros and 4 ones. The zeros check alone fails: `1 - 2 = -1`, we only have 1 zero - and we have 1 one, not 4.\n\nThe condition is false, so this branch is skipped: `dfs(2, 1, 1)` simply moves on to `dfs(3, 1, 1)` without taking the string.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "zeros check",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
              verdict: "too-big",
              verdictText: "needs 2 zeros, only 1 left → skip",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1, 1)", args: 'skipped "111001"', state: "active" },
                { name: "dfs(2, 1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Take "1" → 0 ones left',
          body:
            "String 3 is `\"1\"`: `z = 0 <= 1` and `o = 1 <= 1`. Remainder: `1 - 1 = 0` ones.\n\nCall `dfs(4, 1, 0)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "ones left", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 1, 0)", args: 'took "1"', state: "active" },
                { name: "dfs(3, 1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Take "0" → 0 zeros left',
          body:
            "String 4 is `\"0\"`: `z = 1 <= 1`, `o = 0 <= 0`. Remainder `(0, 0)` and the next call is the base case `dfs(5, 0, 0) = 0`.\n\nSo this call returns `1 + 0 = 1`: one string taken from here.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "0001", "111001", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "zeros left", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 0, 0)", args: "base case → 0", state: "returning" },
                { name: "dfs(4, 1, 0)", args: "returns 1 + 0 = 1", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 4 strings chosen",
          body:
            "Each waiting frame adds its own 1: `dfs(4) = 1`, `dfs(3) = 1 + 1 = 2`, `dfs(2) = 2`, `dfs(1) = 1 + 2 = 3`, `dfs(0) = 1 + 3 = 4`.\n\nThe skip branches are also explored - for example skipping `\"10\"` gives `dfs(1, 5, 3) = 3` - but `max` keeps the better 4. Every subset is tried, hence the exponential time.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Exponential",
            text: "With s strings the recursion has up to 2ˢ leaves. The next approaches cache or rearrange this exact work.",
          },
          visual: [
            {
              kind: "frames",
              label: "unwinding",
              frames: [
                { name: "dfs(0, 5, 3)", args: "max(4, 3) = 4", state: "returning" },
                { name: "dfs(1, 4, 2)", args: "max(3, 2) = 3", state: "done" },
                { name: "dfs(2, 1, 1)", args: "= 2", state: "done" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: '{"10","0001","1","0"} · O(2ˢ) time · O(s) space' },
          ],
        },
      ],
    },
    {
      id: "dp-3d",
      name: "3D DP table",
      tagline: "One layer per string: dp[i][j][k] = best count using the first i strings with j zeros and k ones.",
      time: "O(s · m · n)",
      space: "O(s · m · n)",
      pseudocode: [
        "dp = (s+1) × (m+1) × (n+1) table of 0",
        "for i in 1..s:",
        "    z, o = zeros and ones in strs[i-1]",
        "    for j in 0..m:",
        "        for k in 0..n:",
        "            dp[i][j][k] = dp[i-1][j][k]",
        "            if j >= z and k >= o:",
        "                dp[i][j][k] = max(dp[i][j][k], dp[i-1][j-z][k-o] + 1)",
        "return dp[s][m][n]",
      ],
      code: `def find_max_form(strs, m, n):
    s = len(strs)
    dp = [[[0] * (n + 1) for _ in range(m + 1)] for _ in range(s + 1)]
    for i in range(1, s + 1):
        z = strs[i - 1].count("0")
        o = strs[i - 1].count("1")
        for j in range(m + 1):
            for k in range(n + 1):
                dp[i][j][k] = dp[i - 1][j][k]
                if j >= z and k >= o:
                    dp[i][j][k] = max(dp[i][j][k], dp[i - 1][j - z][k - o] + 1)
    return dp[s][m][n]`,
      steps: [
        {
          title: "One layer per string",
          body:
            "`dp[i][j][k]` = the largest subset of the first `i` strings using at most `j` zeros and `k` ones. Layer 0 uses no strings, so it is all zeros.\n\nThe example table has `s + 1 = 6` layers of `6 × 4` cells (rows = zeros 0-5, columns = ones 0-3). Every layer is built only from the one before it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp[0] (no strings)",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "rows = zeros allowed 0-5 · columns = ones allowed 0-3",
            },
          ],
        },
        {
          title: 'i = 1 ("10"): dp[1][1] = 1',
          body:
            "For `\"10\"`: `z = 1`, `o = 1`. In every cell with `j >= 1` and `k >= 1` the take-branch wins: `dp[0][j-1][k-1] + 1 = 0 + 1 = 1`.\n\nLook at cell `[1][1]`: skip gives `dp[0][1][1] = 0`, take gives `dp[0][0][0] + 1 = 1` → the cell becomes 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[1] (after \"10\")",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
              ],
              states: { "0,0": "compare", "1,1": "active" },
              caption: "cell [1][1] = skip 0, take 0 + 1 = 1",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: 'i = 2 ("0001"): dp[2][5][3] = 2',
          body:
            "`\"0001\"` costs `z = 3`, `o = 1`. The interesting cell is `[5][3]`: skip keeps `dp[1][5][3] = 1`; take reads `dp[1][5-3][3-1] = dp[1][2][2] = 1` and adds 1.\n\n`max(1, 1 + 1) = 2`. The source cell and the target cell are both highlighted.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[2] (after \"0001\")",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
              ],
              states: { "2,2": "compare", "5,3": "active" },
              caption: "dp[1][2][2] = 1 → dp[2][5][3] = max(1, 1 + 1) = 2",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: 'i = 3 ("111001"): layer copied',
          body:
            "`\"111001\"` needs 4 ones, but `n = 3` - no cell in the layer can satisfy `k >= o`, so the take-branch never runs and `dp[3]` is a copy of `dp[2]`.\n\nThat is exactly what the `if` gate prevents: `k >= o` is never true.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp[3] = dp[2]",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
              ],
              states: { "5,3": "active" },
              caption: "2 zeros would fit, but 4 ones > 3 → skip every cell",
            },
            {
              kind: "vars",
              items: [
                { name: "z", value: "2" },
                { name: "o", value: "4" },
                { name: "o ≤ n", value: "4 ≤ 3 → false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'i = 4 ("1"): dp[4][5][3] = 3',
          body:
            "`\"1\"` costs `z = 0`, `o = 1`. At `[5][3]`: skip keeps 2, take reads `dp[3][5][2] = 2` and adds 1.\n\n`max(2, 2 + 1) = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[4] (after \"1\")",
              rows: [
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
                [0, 1, 2, 3],
                [0, 1, 2, 3],
              ],
              states: { "5,2": "compare", "5,3": "active" },
              caption: "dp[3][5][2] = 2 → dp[4][5][3] = max(2, 2 + 1) = 3",
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: 'i = 5 ("0"): dp[5][5][3] = 4',
          body:
            "`\"0\"` costs `z = 1`, `o = 0`. At `[5][3]`: skip keeps 3, take reads `dp[4][4][3] = 3` and adds 1.\n\n`max(3, 3 + 1) = 4` - the best subset now uses `\"10\", \"0001\", \"1\", \"0\"`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[5] (final)",
              rows: [
                [0, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 4],
              ],
              states: { "4,3": "compare", "5,3": "active" },
              caption: "dp[4][4][3] = 3 → dp[5][5][3] = max(3, 3 + 1) = 4",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return dp[5][3] = 4",
          body:
            "The answer sits in the corner of the last layer: with 5 zeros and 3 ones we can keep 4 strings.\n\nEvery one of the `(s+1)(m+1)(n+1)` cells is computed once, so the exponential recursion became polynomial.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp[5] (final)",
              rows: [
                [0, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 4],
              ],
              states: { "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(s·m·n) time · O(s·m·n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-2d-knapsack",
      name: "2D knapsack",
      tagline: "The same recurrence rolled into one m × n table, updated in place with both loops running backwards.",
      time: "O(s · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp = (m+1) × (n+1) table of 0",
        "for s in strs:",
        "    z, o = zeros and ones in s",
        "    for i in m down to z:",
        "        for j in n down to o:",
        "            dp[i][j] = max(dp[i][j], dp[i-z][j-o] + 1)",
        "return dp[m][n]",
      ],
      code: `def find_max_form(strs, m, n):
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for s in strs:
        zeros = s.count("0")
        ones = s.count("1")
        for i in range(m, zeros - 1, -1):
            for j in range(n, ones - 1, -1):
                dp[i][j] = max(dp[i][j], dp[i - zeros][j - ones] + 1)
    return dp[m][n]`,
      steps: [
        {
          title: "Drop the string dimension",
          body:
            "Each layer of the 3D table depends only on the previous one, so one `6 × 4` table is enough: `dp[i][j]` = best count using at most `i` zeros and `j` ones.\n\nEach string updates the table in place - the trick is the direction of the loops.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              caption: "rows = zeros 0-5 · columns = ones 0-3",
            },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: '"10": dp[5][3] = 1',
          body:
            "Descending loops touch `[5][3]` first. `\"10\"` costs 1 zero, 1 one: `dp[5][3] = max(0, dp[4][2] + 1) = max(0, 0 + 1) = 1`.\n\nEvery cell with `i >= 1` and `j >= 1` becomes 1 the same way.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp (after \"10\")",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
              ],
              states: { "4,2": "compare", "5,3": "active" },
              caption: "dp[4][2] = 0 → dp[5][3] = max(0, 0 + 1) = 1",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: '"0001": dp[5][3] = 2',
          body:
            "Now `\"0001\"` costs 3 zeros, 1 one. At `[5][3]`: `dp[5][3] = max(1, dp[2][2] + 1)` and `dp[2][2] = 1` from the previous string.\n\n`max(1, 1 + 1) = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp (after \"0001\")",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
              ],
              states: { "2,2": "compare", "5,3": "active" },
              caption: "dp[2][2] = 1 → dp[5][3] = max(1, 1 + 1) = 2",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Why backwards?",
          body:
            "If the loops ran upward, `dp[2][2]` would be written *during* the `\"10\"` pass and then read by `dp[3][3]`, and so on - the same string would be counted again and again: `dp[5][3]` would end at 3 from a single `\"10\"`.\n\nGoing from high to low means `dp[i-z][j-o]` still holds the value from *before* this string, so each string is used at most once.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The same string twice",
            text: "Descending indices are the whole difference between 0/1 knapsack and unbounded knapsack.",
          },
          visual: [
            {
              kind: "matrix",
              label: "hypothetical: upward loops after \"10\"",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 3],
                [0, 1, 2, 3],
                [0, 1, 2, 3],
              ],
              states: { "1,1": "muted", "2,2": "active", "5,3": "compare" },
              caption: "one \"10\" would claim dp[5][3] = 3",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "counts \"10\" twice" },
          ],
        },
        {
          title: '"111001": nothing changes',
          body:
            "`\"111001\"` needs 4 ones but `n = 3`: `range(3, 4 - 1, -1)` is empty, so the inner loop never runs.\n\nThe table stays exactly as it was.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp (unchanged)",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
              ],
              states: { "5,3": "active" },
              caption: "ones = 4 > 3 → skip this string entirely",
            },
          ],
        },
        {
          title: '"1": dp[5][3] = 3',
          body:
            "`\"1\"` costs 0 zeros, 1 one. At `[5][3]`: `max(dp[5][3] = 2, dp[5][2] + 1)` and `dp[5][2] = 2`.\n\n`max(2, 2 + 1) = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp (after \"1\")",
              rows: [
                [0, 1, 1, 1],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
                [0, 1, 2, 2],
                [0, 1, 2, 3],
                [0, 1, 2, 3],
              ],
              states: { "5,2": "compare", "5,3": "active" },
              caption: "dp[5][2] = 2 → dp[5][3] = max(2, 2 + 1) = 3",
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: '"0": dp[5][3] = 4',
          body:
            "`\"0\"` costs 1 zero, 0 ones. At `[5][3]`: `max(dp[5][3] = 3, dp[4][3] + 1)` and `dp[4][3] = 3`.\n\n`max(3, 3 + 1) = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 4],
              ],
              states: { "4,3": "compare", "5,3": "active" },
              caption: "dp[4][3] = 3 → dp[5][3] = max(3, 3 + 1) = 4",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return dp[5][3] = 4",
          body:
            "Four strings fit in 5 zeros and 3 ones. The time is the same `O(s · m · n)` as the 3D table, but the space dropped from all layers to a single `6 × 4` grid.\n\nThis is the classic 0/1 knapsack with two weight dimensions.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 3],
                [1, 2, 3, 4],
              ],
              states: { "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(s·m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
