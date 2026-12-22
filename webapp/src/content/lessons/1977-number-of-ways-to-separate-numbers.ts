import type { Lesson } from "../../lib/types";

const DIGITS = ["3", "2", "7"];

export const numberOfWaysToSeparateNumbers: Lesson = {
  question: 1977,
  statement:
    "You wrote down positive integers without commas in a string `num`. The list was non-decreasing and no integer had a leading zero. Return the number of possible lists you could have written, modulo `10^9 + 7`.",
  example: {
    input: 'num = "327"',
    output: "2",
    explanation: "The only valid lists are 3, 27 and 327 - 3, 2, 7 is not non-decreasing.",
  },
  tags: ["String", "Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "backtracking",
      name: "Try every split",
      tagline: "Place a cut after every position or not, keeping only non-decreasing, zero-free lists.",
      time: "O(2^(n-1) · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "dfs(start, prev):",
        "    if start == len(num):",
        "        count += 1; return",
        "    for end in start+1 .. len(num):",
        "        part = num[start:end]",
        "        if part starts with '0': break",
        "        if int(part) >= prev:",
        "            dfs(end, int(part))",
        "dfs(0, 0)",
        "return count % MOD",
      ],
      code: `def count_ways(num):
    MOD = 10**9 + 7
    count = 0

    def dfs(start, prev):
        nonlocal count
        if start == len(num):
            count += 1
            return
        for end in range(start + 1, len(num) + 1):
            part = num[start:end]
            if part[0] == "0":
                break
            if int(part) < prev:
                continue
            dfs(end, int(part))

    dfs(0, 0)
    return count % MOD`,
      steps: [
        {
          title: "Start with no previous number",
          body:
            "A split is a choice of where each number ends. `dfs(start, prev)` says: the next number begins at `start`, and the previous number was `prev`.\n\nAt the root nothing came before, so `prev = 0` and every positive part is allowed.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 0, to: 2 },
              caption: "the whole string is still unsplit",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "prev", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First part '3' ≥ 0 → go",
          body:
            "The first candidate is the single digit `3`: `3 ≥ 0`, so it is a legal first number.\n\nRecurse with `start = 1` and `prev = 3` - the next number must now be at least 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "legal first number",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "prev", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Next part '2' < 3 → reject",
          body:
            "From `start = 1` the first candidate is `2`. But `2 < prev = 3`, and the list must be non-decreasing - a shorter part here is simply too small.\n\nThe loop `continue`s and tries the longer part `27`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 1 },
              states: { 0: "visited", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "true",
              verdict: "too-small",
              verdictText: "2 < 3 → skip",
            },
          ],
        },
        {
          title: "Part '27' ≥ 3 → end reached",
          body:
            "The longer part `27` satisfies `27 ≥ 3`, so recurse with `start = 3`. That equals `len(num)` - the whole string is used up - so this list is complete: `count = 1`.\n\nThe accepted list is `3, 27`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 2 },
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "27",
              op: "≥",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "complete list: 3, 27",
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Backtrack: first part '32'",
          body:
            "After the `3` branch returns, the root tries the two-digit part `32`: `32 ≥ 0`, so recurse with `prev = 32`.\n\nFrom `start = 2` only the part `7` remains - and it must beat 32.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            {
              kind: "calc",
              left: "32",
              op: "≥",
              right: "0",
              result: "true",
              verdict: "match",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "prev", value: "32" },
              ],
            },
          ],
        },
        {
          title: "Part '7' < 32 → dead end",
          body:
            "`7 < 32`, so the last part is rejected and this branch returns without counting anything.\n\nThat is the non-decreasing rule doing its job: `32, 7` is not a valid list.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              window: { from: 2, to: 2 },
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "32",
              result: "true",
              verdict: "too-small",
              verdictText: "7 < 32 → branch dies",
            },
          ],
        },
        {
          title: "First part '327' → count = 2",
          body:
            "The final candidate is the whole string, `327 ≥ 0`, and it reaches the end immediately: `count = 2`.\n\nAll splits were tried: `3, 27` and `327` survive. Exponential work for a tiny answer - the DP approaches remember results instead of re-walking the suffix.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              values: DIGITS,
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "one number: 327",
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "3,27 and 327",
            },
          ],
        },
      ],
    },
    {
      id: "dp-compare",
      name: "DP on the last number",
      tagline: "dp[i][l] counts splits of the first i digits whose last number is num[i-l:i] - compare it with every possible predecessor.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dp[i][l] = ways to split first i digits with last number num[i-l:i]",
        "dp[i][i] = 1 for every i        # the whole prefix is one number",
        "for i in 2..n:",
        "    for l in 1..i-1:",
        "        if num[i-l] == '0': continue",
        "        cur = num[i-l:i]",
        "        for k in 1..min(l, i-l):",
        "            if num[i-l-k] == '0': continue",
        "            prev = num[i-l-k:i-l]",
        "            if k < l or prev <= cur:",
        "                dp[i][l] += dp[i-l][k]",
        "return sum(dp[n][1:]) % MOD",
      ],
      code: `def count_ways(num):
    n, MOD = len(num), 10**9 + 7
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    if num[0] != "0":
        for i in range(1, n + 1):
            dp[i][i] = 1
    for i in range(2, n + 1):
        for l in range(1, i):
            if num[i - l] == "0":
                continue
            cur = num[i - l:i]
            for k in range(1, min(l, i - l) + 1):
                if num[i - l - k] != "0" and dp[i - l][k]:
                    prev = num[i - l - k:i - l]
                    if k < l or prev <= cur:
                        dp[i][l] = (dp[i][l] + dp[i - l][k]) % MOD
    return sum(dp[n][1:]) % MOD`,
      steps: [
        {
          title: "Set up the table",
          body:
            "`dp[i][l]` answers: how many valid lists use exactly the first `i` digits, with the last number being `num[i-l:i]` (length `l`)?\n\nEvery entry starts at 0. Rows are `i` (prefix length), columns are `l` (last-number length).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp · rows i, columns l",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              caption: "4×4 for n = 3 - index 0 is the empty prefix",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "MOD", value: "10^9 + 7" },
              ],
            },
          ],
        },
        {
          title: "Base case: whole prefix, one number",
          body:
            "Any prefix `num[0:i]` can be the single number `i` digits long, so `dp[i][i] = 1` - provided the string does not start with 0.\n\nThe diagonal is the seed every other cell builds on.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "3, 32 and 327 each as a single number",
            },
          ],
        },
        {
          title: "i = 2, l = 1: last number '2'",
          body:
            "Take the prefix `32` (`i = 2`) and suppose the last number has one digit, `2`. It does not start with 0, so the cell is worth filling.\n\nThe only possible predecessor has length `k = 1`: the number `3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num · last number is num[1:2]",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 1 },
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,1": "active", "1,1": "compare" },
              caption: "row i = 2, column l = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: '"2"' },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare '3' with '2' → no transition",
          body:
            "`k == l`, so the two numbers have the same length and must be compared as strings: `3 <= 2` is false.\n\nThe transition `dp[2][1] += dp[1][1]` does not run, so `dp[2][1]` stays 0 - there is no non-decreasing split of `32` ending in `2`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<=",
              right: "2",
              result: "false",
              verdict: "too-big",
              verdictText: "previous 3 > current 2 → no transition",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,1": "muted", "1,1": "active" },
              caption: "dp[2][1] remains 0",
            },
          ],
        },
        {
          title: "i = 3, l = 2: last number '27'",
          body:
            "Now the prefix `327` with last number `27` (length 2). The predecessor can have length `k = 1`, which is shorter than 2.\n\nA shorter previous number is automatically smaller (no leading zeros), so no digit comparison is needed: `dp[3][2] += dp[1][1] = 1`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "num · last number is num[1:3]",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 1],
              ],
              states: { "3,2": "found", "1,1": "active" },
              caption: "dp[3][2] = dp[1][1] = 1",
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "27",
              result: "true",
              verdict: "match",
              verdictText: "shorter predecessor is always smaller",
            },
          ],
        },
        {
          title: "Sum the last row",
          body:
            "Every valid list of the whole string ends with some last number, so the answer is `dp[3][1] + dp[3][2] + dp[3][3]`.\n\n`dp[3][1]` is 0 (ending in `7` after a too-large part), `dp[3][2] = 1` (`3, 27`) and `dp[3][3] = 1` (`327`): the total is 2.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp · final row",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 1],
              ],
              states: { "3,1": "muted", "3,2": "found", "3,3": "found" },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "2", sub: "3,27 and 327" },
          ],
        },
      ],
    },
    {
      id: "dp-lcp-prefix",
      name: "DP with LCP and prefix sums",
      tagline: "Precompute longest common prefixes so same-length comparisons are O(1), and running sums so transitions are O(1) too.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "lcp[i][j] = longest common prefix of suffixes num[i:] and num[j:]",
        "dp[i][l] = ways to split first i digits with last number of length l",
        "pre[i][l] = dp[i][1] + ... + dp[i][l]",
        "dp[i][i] = 1 for every i        # the whole prefix is one number",
        "for i in 1..n:",
        "    for l in 1..i:",
        "        if l < i and num[i-l] != '0':",
        "            dp[i][l] = pre[i-l][min(l, i-l)]",
        "            if i-l >= l and num[i-2l:i-l] > num[i-l:i]:",
        "                dp[i][l] -= dp[i-l][l]",
        "        pre[i][l] = pre[i][l-1] + dp[i][l]",
        "return pre[n][n]",
      ],
      code: `def count_ways(num):
    n, MOD = len(num), 10**9 + 7
    lcp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if num[i] == num[j]:
                lcp[i][j] = lcp[i + 1][j + 1] + 1
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    pre = [[0] * (n + 1) for _ in range(n + 1)]
    if num[0] != "0":
        for i in range(1, n + 1):
            dp[i][i] = 1
    for i in range(1, n + 1):
        for l in range(1, i + 1):
            if l < i and num[i - l] != "0":
                dp[i][l] = pre[i - l][min(l, i - l)]
                a, b = i - 2 * l, i - l
                if b >= l and lcp[a][b] < l and num[a + lcp[a][b]] > num[b + lcp[a][b]]:
                    dp[i][l] -= dp[b][l]
            pre[i][l] = (pre[i][l - 1] + dp[i][l]) % MOD
    return pre[n][n]`,
      steps: [
        {
          title: "Precompute the LCP table",
          body:
            "`lcp[i][j]` is the length of the longest common prefix of the suffixes starting at `i` and `j`. Fill it from the bottom right: if `num[i] == num[j]`, it is `1 + lcp[i+1][j+1]`.\n\nFor `327`: `lcp[0][0] = 3`, `lcp[1][1] = 2`, `lcp[2][2] = 1`, and the diagonal is the only non-zero region.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lcp",
              rows: [
                [3, 0, 0, 0],
                [0, 2, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "rows i, columns j · lcp of suffixes i and j",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "MOD", value: "10^9 + 7" },
              ],
            },
          ],
        },
        {
          title: "Seed dp and pre",
          body:
            "`dp[i][l]` counts splits of the first `i` digits with last number of length `l`, and `pre[i][l]` is the running sum `dp[i][1] + … + dp[i][l]`.\n\nThe whole prefix as one number gives `dp[i][i] = 1`, exactly like the previous approach.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "pre is built row by row right after dp",
            },
          ],
        },
        {
          title: "i = 2, l = 1: dp = pre[1][1]",
          body:
            "Last number `2` (prefix `32`). Any predecessor of length `k ≤ min(1, 1) = 1` is allowed, and `pre[1][1] = dp[1][1] = 1` gives their total in one lookup.\n\nSo the candidate value is 1 - but a same-length predecessor still has to pass the comparison.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,1": "active", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "num · last number num[1:2]",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 1 },
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "pre[1][1]", value: "1" },
                { name: "dp[2][1]", value: "1 (before check)" },
              ],
            },
          ],
        },
        {
          title: "Same length: '3' vs '2' → subtract",
          body:
            "Because `i - l = 1 ≥ l = 1`, the `k = l` term is inside that prefix sum. Compare the two one-digit numbers using the LCP: `lcp[0][1] = 0 < 1`, so look at the first digits: `3 > 2`.\n\nThe predecessor is larger, so remove its contribution: `dp[2][1] = 1 - dp[1][1] = 0`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "lcp",
              rows: [
                [3, 0, 0, 0],
                [0, 2, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,1": "active" },
              caption: "lcp[0][1] = 0 → fall back to comparing num[0] and num[1]",
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "'3' > '2' → dp[2][1] -= dp[1][1]",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,1": "muted" },
              caption: "dp[2][1] is back to 0",
            },
          ],
        },
        {
          title: "i = 3, l = 2: shorter predecessor",
          body:
            "Last number `27` (prefix `327`). Now `min(l, i-l) = min(2, 1) = 1`, so `dp[3][2] = pre[1][1] = 1`.\n\nHere `i - l = 1 < l = 2`: no predecessor of the same length exists, so no correction is needed at all.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "num · last number num[1:3]",
              values: DIGITS,
              chars: true,
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 1],
              ],
              states: { "3,2": "found", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i - l", value: "1" },
                { name: "l", value: "2" },
                { name: "dp[3][2]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read pre[3][3]",
          body:
            "After the row is filled, `pre[3][3] = dp[3][1] + dp[3][2] + dp[3][3] = 0 + 1 + 1 = 2`.\n\nEvery transition was a constant-time prefix-sum lookup plus an O(1) LCP comparison, so the whole algorithm is O(n²) - fast enough for 3500 digits.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dp · final row",
              rows: [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 1],
              ],
              states: { "3,1": "muted", "3,2": "found", "3,3": "found" },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
