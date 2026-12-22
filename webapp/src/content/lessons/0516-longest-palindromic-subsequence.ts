import type { Lesson } from "../../lib/types";

export const longestPalindromicSubsequence: Lesson = {
  question: 516,
  statement:
    "Given a string `s`, return the length of the longest palindromic subsequence in `s`. A subsequence keeps the original order but may skip characters - it does not have to be contiguous.",
  example: {
    input: 's = "bbbab"',
    output: "4",
    explanation: 'The longest palindromic subsequence is "bbbb" - take s[0], s[1], s[2] and s[4].',
  },
  tags: ["String", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Compare the two ends: if they match, peel both; otherwise try skipping either end and keep the best.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def lps(i, j):",
        "    if i > j: return 0",
        "    if i == j: return 1",
        "    if s[i] == s[j]:",
        "        return 2 + lps(i + 1, j - 1)",
        "    return max(lps(i + 1, j), lps(i, j - 1))",
        "return lps(0, len(s) - 1)",
      ],
      code: `def longest_palindrome_subseq(s):
    def lps(i, j):
        if i > j:
            return 0
        if i == j:
            return 1
        if s[i] == s[j]:
            return 2 + lps(i + 1, j - 1)
        return max(lps(i + 1, j), lps(i, j - 1))
    return lps(0, len(s) - 1)`,
      steps: [
        {
          title: "Start lps(0, 4)",
          body:
            "The longest palindromic subsequence of `s[i..j]` can only start at its two ends. If `s[i] == s[j]`, both characters join the palindrome and we recurse inward; otherwise one of the ends must be dropped, so we take the better of the two smaller ranges.\n\nStart on the whole string: `s = \"bbbab\"`, `i = 0`, `j = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              window: { from: 0, to: 4 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lps(0, 4)", args: "s[0..4] = bbbab", state: "active" }],
            },
          ],
        },
        {
          title: "Compare the ends: 'b' == 'b'",
          body:
            "Look at the two boundary characters - nothing is decided before they are compared: `s[0] = 'b'` and `s[4] = 'b'`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 4: "compare" },
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "s[0] = 'b'", op: "==", right: "s[4] = 'b'", result: "True" },
          ],
        },
        {
          title: "Match → peel both ends: 2 + lps(1, 3)",
          body:
            "They are equal, so both ends can belong to the same palindrome: 2 characters banked, plus whatever the inside `s[1..3] = \"bba\"` can give.\n\nThe current frame waits while `lps(1, 3)` runs.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "out", 4: "out" },
              window: { from: 1, to: 3 },
              connectors: [{ from: 0, to: 4, label: "matched pair", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(1, 3)", args: "s[1..3] = bba", state: "active" },
                { name: "lps(0, 4)", args: "waiting for 2 + ...", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(1, 3): 'b' vs 'a' → mismatch",
          body:
            "Inside the new range the ends are `s[1] = 'b'` and `s[3] = 'a'` - compare them first.\n\nThey differ, so `lps(1, 3)` must compute `max(lps(2, 3), lps(1, 2))`: drop the left end, or drop the right end. Python evaluates the left call first, so `lps(2, 3)` runs now and `lps(1, 2)` waits its turn.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "s[1] = 'b'", op: "==", right: "s[3] = 'a'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(1, 3)", args: "max(lps(2, 3), lps(1, 2))", state: "active" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(2, 3): compare 'b' vs 'a'",
          body: "Again the ends differ: `s[2] = 'b'`, `s[3] = 'a'`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare", 3: "compare" },
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "s[2] = 'b'", op: "==", right: "s[3] = 'a'", result: "False" },
          ],
        },
        {
          title: "lps(3, 3): i == j → return 1",
          body:
            "The left branch shrinks to a single character, `s[3..3] = \"a\"` - the base case `i == j` returns 1 immediately.\n\nThe right branch `lps(2, 2)` is another single character (the 'b' at index 2) and also returns 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "found" },
              window: { from: 3, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(3, 3)", args: "single character → 1", state: "returning" },
                { name: "lps(2, 3)", state: "waiting" },
                { name: "lps(1, 3)", state: "waiting" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "max(1, 1) = 1 → lps(2, 3) returns 1",
          body:
            "Both branches of `lps(2, 3)` returned 1, so the frame computes `max(1, 1) = 1` and returns it. The range \"ba\" has no palindromic pair.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "max", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(2, 3)", args: "returns 1", state: "returning" },
                { name: "lps(1, 3)", state: "waiting" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(1, 2): 'b' == 'b' → 2 + lps(2, 1)",
          body:
            "Now the right branch of `lps(1, 3)`: range `s[1..2] = \"bb\"`. The ends match, so it banks 2 and asks for the inside `lps(2, 1)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "s[1] = 'b'", op: "==", right: "s[2] = 'b'", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(1, 2)", state: "active" },
                { name: "lps(1, 3)", state: "waiting" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(2, 1): i > j → 0",
          body:
            "The inside range is empty (`i = 2` is past `j = 1`), which is the other base case: return 0 without looking at any character.\n\nThe frame pops immediately.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
              caption: "inside range is empty",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(2, 1)", args: "i > j → 0", state: "returning" },
                { name: "lps(1, 2)", state: "waiting" },
                { name: "lps(1, 3)", state: "waiting" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(1, 2) = 2 + 0 = 2",
          body:
            "With the empty inside contributing 0, the matched pair from before gives `2 + 0 = 2` - the palindrome \"bb\". The frame returns 2 to `lps(1, 3)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "lps(2, 1) = 0", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(1, 2)", args: "returns 2", state: "returning" },
                { name: "lps(1, 3)", state: "waiting" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(1, 3) = max(1, 2) = 2",
          body:
            "Both branches of `lps(1, 3)` are back: left gave 1, right gave 2. Compute `max(1, 2) = 2` and return it to `lps(0, 4)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "max", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lps(1, 3)", args: "returns 2", state: "returning" },
                { name: "lps(0, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "lps(0, 4) = 2 + 2 = 4",
          body:
            "The outermost frame finally adds its matched pair: `2 + 2 = 4`. The answer is the palindrome \"bbbb\".\n\nThe recursion is correct but re-explores the same ranges many times - the next approach stores each range's answer once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "longest palindromic subsequence" },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: '"bbbb" · exponential without memoization',
            },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP (2D table)",
      tagline: "Fill a table where dp[i][j] is the answer for s[i..j], growing the interval from single characters outward.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = [[0] * n for _ in range(n)]",
        "for i from n-1 down to 0:",
        "    dp[i][i] = 1",
        "    for j from i+1 to n-1:",
        "        if s[i] == s[j]:",
        "            dp[i][j] = dp[i + 1][j - 1] + 2",
        "        else:",
        "            dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])",
        "return dp[0][n - 1]",
      ],
      code: `def longest_palindrome_subseq(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = 2 + dp[i + 1][j - 1]
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table for every substring",
          body:
            "`dp[i][j]` will hold the longest palindromic subsequence of `s[i..j]`. The recurrence only ever needs shorter intervals, so fill the table with `i` decreasing and `j` increasing - every dependency is already computed.\n\nCells below the diagonal stand for empty ranges and stay 0 forever; `·` marks an upper-triangle cell that is not filled yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, "·", "·", "·"],
                ["a", 0, 0, 0, "·", "·"],
                ["b", 0, 0, 0, 0, "·"],
              ],
              states: { "1,1": "active" },
              caption: "row i, column j · below the diagonal = empty range (0)",
            },
          ],
        },
        {
          title: "Base case: dp[4][4] = 1",
          body:
            "The outer loop starts at `i = 4`. A single character is a palindrome of length 1, so the diagonal cell is set before the inner loop: `dp[4][4] = 1`.\n\nEvery later `i` does the same for its own diagonal cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, "·", "·", "·"],
                ["a", 0, 0, 0, "·", "·"],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "5,5": "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "j range", value: "5..4 (none)" }] },
          ],
        },
        {
          title: "i=3, j=4: compare 'a' vs 'b'",
          body:
            "Move to `i = 3`: `dp[3][3] = 1`, then `j = 4`. First compare the characters that bound the interval - `s[3] = 'a'` against `s[4] = 'b'` - before choosing a formula.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, "·", "·", "·"],
                ["a", 0, 0, 0, 1, "·"],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "4,4": "found", "4,5": "active", "5,5": "compare" },
              caption: "target dp[3][4] · the two characters differ",
            },
            { kind: "calc", left: "s[3] = 'a'", op: "==", right: "s[4] = 'b'", result: "False" },
          ],
        },
        {
          title: "Mismatch → max(1, 1) = 1",
          body:
            "The ends differ, so `dp[3][4] = max(dp[4][4], dp[3][3])`. Compute it first: `max(1, 1) = 1`.\n\nDrop the left end or the right end - take whichever interval does better, here they tie.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, "·", "·", "·"],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "4,5": "found", "4,4": "compare", "5,5": "compare" },
            },
            { kind: "calc", left: "1", op: "max", right: "1", result: "1" },
          ],
        },
        {
          title: "i=2, j=4: compare 'b' == 'b'",
          body:
            "`i = 2`: `dp[2][2] = 1`, then `j = 3` (mismatch, `max(1, 1) = 1` → `dp[2][3] = 1`) and now `j = 4`. Compare `s[2] = 'b'` with `s[4] = 'b'`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, 1, 1, "·"],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "3,3": "found", "3,5": "active", "4,4": "compare" },
              caption: "target dp[2][4] · inside interval is s[3..3]",
            },
            { kind: "calc", left: "s[2] = 'b'", op: "==", right: "s[4] = 'b'", result: "True" },
          ],
        },
        {
          title: "Match → 2 + dp[3][3] = 3",
          body:
            "The ends match, so the formula is `dp[i][j] = 2 + dp[i + 1][j - 1]`: the two matching characters wrap whatever palindrome lives inside. Compute the inside value first: `dp[3][3] = 1`, so `2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, 1, 1, "·"],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "3,5": "active", "4,4": "compare", "5,5": "muted" },
              caption: "dp[i+1][j-1] = dp[3][3] sits diagonally inside",
            },
            { kind: "calc", left: "2", op: "+", right: "dp[3][3] = 1", result: "3" },
          ],
        },
        {
          title: "Write dp[2][4] = 3",
          body:
            "Only after the arithmetic is shown is the cell written: `dp[2][4] = 3`. The interval \"bbab\" has palindrome \"bab\" (or \"bbb\") of length 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, "·", "·", "·", "·"],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "3,5": "found" },
            },
          ],
        },
        {
          title: "i=1, j=2: adjacent 'b' == 'b' → 2 + 0",
          body:
            "Now `i = 1`, `j = 2`: the characters match, and the inside interval `s[2..1]` is empty. Its value `dp[2][1]` is below the diagonal - always 0 - so `dp[1][2] = 2 + 0 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, 1, 2, "·", "·"],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "2,2": "found", "2,3": "found", "3,2": "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "dp[2][1] = 0", result: "2" },
          ],
        },
        {
          title: "i=1, j=4: 2 + dp[2][3] = 3",
          body:
            "`j = 3` was a mismatch first: `max(dp[2][3], dp[1][2]) = max(1, 2) = 2`, so `dp[1][3] = 2`. At `j = 4` the ends are both 'b' again: `2 + dp[2][3] = 2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", "·", "·", "·", "·", "·"],
                ["b", 0, 1, 2, 2, 3],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "2,5": "found", "3,4": "compare" },
              caption: "dp[2][3] = 1 is read from the row below",
            },
            { kind: "calc", left: "2", op: "+", right: "dp[2][3] = 1", result: "3" },
          ],
        },
        {
          title: "i=0, j=3: max(dp[1][3], dp[0][2])",
          body:
            "Last row. `j = 1` gives `2 + 0 = 2` and `j = 2` gives `2 + dp[1][1] = 3`. At `j = 3` the ends are 'b' and 'a' - a mismatch - so `dp[0][3] = max(dp[1][3], dp[0][2])`. Compute: `max(2, 3) = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", 1, 2, 3, 3, "·"],
                ["b", 0, 1, 2, 2, 3],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "1,2": "compare", "1,4": "active", "2,4": "compare" },
            },
            { kind: "calc", left: "dp[1][3] = 2", op: "max", right: "dp[0][2] = 3", result: "3" },
          ],
        },
        {
          title: "i=0, j=4: 2 + dp[1][3] = 4",
          body:
            "The final cell: `s[0] == s[4] = 'b'`, so compute `2 + dp[1][3] = 2 + 2 = 4` before writing anything.\n\nThis is the palindrome \"bbbb\": the two end b's plus the best inside \"bbb\".",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", 1, 2, 3, 3, "·"],
                ["b", 0, 1, 2, 2, 3],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "1,5": "active", "2,4": "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "dp[1][3] = 2", result: "4" },
          ],
        },
        {
          title: "Answer dp[0][4] = 4",
          body:
            "Write the last cell and return it. Every cell was computed once from two or three already-known cells: O(n²) time and O(n²) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (complete)",
              rows: [
                ["i \\ j", "b", "b", "b", "a", "b"],
                ["b", 1, 2, 3, 3, 4],
                ["b", 0, 1, 2, 2, 3],
                ["b", 0, 0, 1, 1, 3],
                ["a", 0, 0, 0, 1, 1],
                ["b", 0, 0, 0, 0, 1],
              ],
              states: { "1,5": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-1d",
      name: "1D rolling array",
      tagline: "Keep only one row: dp[j] holds the row below until it is overwritten, and prev saves the diagonal.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "dp = [0] * n            # one row, reused",
        "for i from n-1 down to 0:",
        "    dp[i] = 1",
        "    prev = 0             # dp[i+1][j-1]",
        "    for j from i+1 to n-1:",
        "        old = dp[j]      # dp[i+1][j] before overwrite",
        "        if s[i] == s[j]:",
        "            dp[j] = prev + 2",
        "        else:",
        "            dp[j] = max(dp[j], dp[j - 1])",
        "        prev = old",
        "return dp[n - 1]",
      ],
      code: `def longest_palindrome_subseq(s):
    n = len(s)
    dp = [0] * n
    for i in range(n - 1, -1, -1):
        dp[i] = 1
        prev = 0
        for j in range(i + 1, n):
            old = dp[j]
            if s[i] == s[j]:
                dp[j] = 2 + prev
            else:
                dp[j] = max(dp[j], dp[j - 1])
            prev = old
    return dp[n - 1]`,
      steps: [
        {
          title: "One row instead of a table",
          body:
            "Filling row `i` only reads row `i + 1` (above) and the cell `dp[i][j - 1]` (left, already overwritten in this same row). So a single array is enough: before row `i` starts, `dp[j]` means `dp[i + 1][j]`.\n\nThe small labels under the cells are the column indexes `j` - the character positions.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "a", "b"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "array",
              label: "dp (row i+1)",
              values: [0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "before any row: all zeros",
            },
            { kind: "vars", items: [{ name: "prev", value: "0" }] },
          ],
        },
        {
          title: "i=4: dp[4] = 1",
          body:
            "The last row has one cell: `dp[4] = 1` (single character). `prev` starts at 0 - there is no `dp[i + 1][j - 1]` yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "prev", value: "0" }] },
          ],
        },
        {
          title: "i=3, j=4: save old = 1, compare 'a' vs 'b'",
          body:
            "Row `i = 3` begins: `dp[3] = 1`, `prev = 0`. At `j = 4`, `dp[4]` still holds the row below, so save it first: `old = dp[4] = 1`.\n\nThen compare the characters: `s[3] = 'a'` vs `s[4] = 'b'`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "found", 4: "active" },
            },
            { kind: "calc", left: "s[3] = 'a'", op: "==", right: "s[4] = 'b'", result: "False" },
            { kind: "vars", items: [{ name: "old", value: "1", state: "active" }, { name: "prev", value: "0" }] },
          ],
        },
        {
          title: "Mismatch → max(1, 1) = 1, prev = 1",
          body:
            "The else branch uses `dp[j]` (row below) and `dp[j - 1]` (this row): `max(1, 1) = 1`, so `dp[4]` stays 1. Then `prev = old = 1` so the next `j` can read the diagonal.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "compare", 4: "active" },
            },
            { kind: "calc", left: "1", op: "max", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "prev ← old", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i=2, j=3: mismatch → max(1, 1) = 1",
          body:
            "Row `i = 2`: `dp[2] = 1`, `prev = 0`. At `j = 3`: `old = dp[3] = 1`, `'b' != 'a'`, so `max(dp[3], dp[2]) = max(1, 1) = 1` and `prev` becomes 1.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 1, 1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare", 3: "active" },
            },
            { kind: "calc", left: "s[2] = 'b'", op: "==", right: "s[3] = 'a'", result: "False" },
            { kind: "calc", left: "1", op: "max", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "prev", value: "1" }] },
          ],
        },
        {
          title: "i=2, j=4: 'b' == 'b' → 2 + prev = 3",
          body:
            "At `j = 4` the characters match. `prev` still holds `dp[i + 1][j - 1] = dp[3][3] = 1`, so `dp[4] = 2 + 1 = 3`.\n\nThe old value 1 is saved as `old` and becomes the next `prev`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 1, 1, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found", 3: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "prev = 1", result: "3" },
          ],
        },
        {
          title: "i=1, j=2: 'b' == 'b' → 2 + 0 = 2",
          body:
            "Row `i = 1`: `dp[1] = 1`, `prev = 0`. At `j = 2` the characters match and the inside range is empty, so `dp[2] = 2 + prev = 2 + 0 = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 1, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found", 1: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "prev = 0", result: "2" },
          ],
        },
        {
          title: "i=1, j=3: mismatch → max(1, 2) = 2",
          body:
            "`'b' != 'a'` at `j = 3`: `dp[3]` (row below) is 1, `dp[2]` (this row) is 2, so `max(1, 2) = 2`. `prev` becomes the saved `old = dp[3] = 1`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare", 3: "active" },
            },
            { kind: "calc", left: "1", op: "max", right: "2", result: "2" },
          ],
        },
        {
          title: "i=1, j=4: 'b' == 'b' → 2 + 1 = 3",
          body:
            "`prev` is `dp[2][3] = 1`, so `dp[4] = 2 + 1 = 3`. Note `dp[4]` already held 3 from row `i = 2` - the coincidence is harmless, the new value is the correct row-1 value.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found", 3: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "prev = 1", result: "3" },
          ],
        },
        {
          title: "i=0, j=2: 'b' == 'b' → 2 + 1 = 3",
          body:
            "Last row: `dp[0] = 1`, `prev = 0`. At `j = 1`: `dp[1] = 2 + 0 = 2`, `prev = 1`. At `j = 2`: `prev` now holds `dp[1][1] = 1`, so `dp[2] = 2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found", 1: "visited" },
            },
            { kind: "calc", left: "2", op: "+", right: "prev = 1", result: "3" },
          ],
        },
        {
          title: "i=0, j=3 → 3, then j=4: 2 + 2 = 4",
          body:
            "At `j = 3`: mismatch, `max(dp[3], dp[2]) = max(2, 3) = 3`, and `prev` becomes the saved `old = dp[3] = 2`.\n\nAt `j = 4`: match, so `dp[4] = 2 + prev = 2 + 2 = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found", 3: "visited" },
            },
            { kind: "calc", left: "2", op: "max", right: "dp[2] = 3", result: "3" },
            { kind: "calc", left: "2", op: "+", right: "prev = 2", result: "4", verdict: "match" },
          ],
        },
        {
          title: "Return dp[4] = 4",
          body:
            "The last element of the array is `dp[0][n - 1]` - the answer for the whole string. Same O(n²) time as the table, but only O(n) memory.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "array", label: "dp (final)", values: [1, 2, 3, 3, 4], indexLabels: [0, 1, 2, 3, 4], states: { 4: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
