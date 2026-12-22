import type { Lesson } from "../../lib/types";

export const uncrossedLines: Lesson = {
  question: 1035,
  statement:
    "You are given two integer arrays `nums1` and `nums2`. Draw straight lines between equal numbers - `nums1[i]` to `nums2[j]` - so that no two lines cross and no number is used twice. Return the maximum number of lines you can draw. Choosing matched numbers left to right is exactly a common subsequence, so the answer is the length of the longest common subsequence of the two arrays.",
  example: {
    input: "nums1 = [1,4,2], nums2 = [1,2,4]",
    output: "2",
    explanation:
      "Draw 1-1 and 4-4 (or 1-1 and 2-2). Any third line would have to cross one of them.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "recursive-search",
      name: "Brute force recursion",
      tagline: "At every pair either draw a line or skip one number - take the best branch.",
      time: "O(2^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "solve(i, j):                   # best lines using nums1[i:], nums2[j:]",
        "    if i == m or j == n: return 0",
        "    if nums1[i] == nums2[j]:",
        "        return 1 + solve(i + 1, j + 1)",
        "    return max(solve(i + 1, j), solve(i, j + 1))",
        "return solve(0, 0)",
      ],
      code: `def max_uncrossed_lines(nums1, nums2):
    def solve(i, j):
        if i == len(nums1) or j == len(nums2):
            return 0
        if nums1[i] == nums2[j]:
            return 1 + solve(i + 1, j + 1)
        return max(solve(i + 1, j), solve(i, j + 1))
    return solve(0, 0)`,
      steps: [
        {
          title: "solve(0,0): compare 1 and 1",
          body:
            "A line can only join equal numbers, so the first question at every pair is: are they equal?\n\nHere `nums1[0] = 1` and `nums2[0] = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(0, 0)", args: "compare nums1[0] with nums2[0]", state: "active" }] },
          ],
        },
        {
          title: "Equal → draw a line, move both",
          body:
            "The line 1-1 is always safe: using these two numbers cannot cross anything drawn later inside the remaining ranges.\n\nSo the answer is `1 + solve(1, 1)` - both pointers advance.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 1)", args: "after matching 1-1", state: "active" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve(1,1): 4 vs 2 → not equal",
          body:
            "Now `nums1[1] = 4` and `nums2[1] = 2`. No line can join them, so we must skip a number - but which one? Try both: `solve(2, 1)` and `solve(1, 2)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 1)", args: "compare 4 with 2", state: "active" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Branch A: solve(2,1) → 2 == 2",
          body:
            "First branch: skip 4 in nums1. Then `nums1[2] = 2` meets `nums2[1] = 2` - equal again - so draw it and recurse to `(3, 2)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "found", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 1)", args: "2 == 2 → 1 + solve(3, 2)", state: "active" },
                { name: "solve(1, 1)", args: "max(···, ···)", state: "waiting" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case → branch A returns 1",
          body:
            "`i == 3` is past the end of nums1, so there is nothing left to match: return 0.\n\nUnwinding, branch A is `1 + 0 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "found", 1: "visited", 2: "muted" },
              pointers: [{ name: "i", index: 2, tone: "muted" }],
              caption: "i == 3: past the last cell",
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "solve(3, 2)", args: "i == m → 0", state: "returning" },
                { name: "solve(2, 1)", args: "1 + 0 = 1", state: "returning" },
                { name: "solve(1, 1)", args: "max(1, ···)", state: "waiting" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Branch B: solve(1,2) → 4 == 4",
          body:
            "Second branch: skip 2 instead. Now `nums1[1] = 4` meets `nums2[2] = 4`, so draw and recurse to `(2, 3)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "found", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2)", args: "4 == 4 → 1 + solve(2, 3)", state: "active" },
                { name: "solve(1, 1)", args: "max(1, ···)", state: "waiting" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case → branch B returns 1",
          body:
            "`j == 3` - no numbers left in nums2 - returns 0, so branch B is `1 + 0 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "found", 1: "visited", 2: "muted" },
              pointers: [{ name: "j", index: 2, tone: "muted" }],
              caption: "j == 3: past the last cell",
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "solve(2, 3)", args: "j == n → 0", state: "returning" },
                { name: "solve(1, 2)", args: "1 + 0 = 1", state: "returning" },
                { name: "solve(1, 1)", args: "max(1, 1)", state: "waiting" },
                { name: "solve(0, 0)", args: "1 + ···", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (1,1): max(1, 1) = 1",
          body:
            "Both branches returned 1, so skipping either number gives the same result: `solve(1, 1) = 1`.\n\nThis repeats the same subproblem over and over - the reason the DP table exists.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "branch A (skip 4)", value: "1" },
                { name: "branch B (skip 2)", value: "1" },
                { name: "max", value: "1", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 1)", args: "max(1, 1) = 1", state: "returning" },
                { name: "solve(0, 0)", args: "1 + 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 1 + 1 = 2",
          body:
            "Finally `solve(0, 0) = 1 + solve(1, 1) = 1 + 1 = 2`. Correct, but the same `(i, j)` pairs are recomputed exponentially often - memoising or tabulating them is the next approach.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "lines drawn",
              values: ["1-1", "4-4"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "exponential without memory" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "dp[i][j] = best lines using the first i and first j numbers; fill it row by row.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(nums1), len(nums2)",
        "dp = (m + 1) × (n + 1) table of zeros",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if nums1[i - 1] == nums2[j - 1]:",
        "            dp[i][j] = dp[i - 1][j - 1] + 1",
        "        else:",
        "            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])",
        "return dp[m][n]",
      ],
      code: `def max_uncrossed_lines(nums1, nums2):
    m, n = len(nums1), len(nums2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if nums1[i - 1] == nums2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` answers one precise question: the most lines using only the first `i` numbers of nums1 and the first `j` of nums2. The zero row and column mean 'one side is empty → no lines'.\n\nEvery inner cell looks at three neighbours: diagonal, above and left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", "·", "·", "·"],
                ["4", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·"],
              ],
              caption: "dp[3][3] (bottom right) will be the answer",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "dp[1][1]: 1 matches 1",
          body:
            "Compare the numbers this cell stands for: `nums1[0] = 1` and `nums2[0] = 1` - equal.\n\nA match extends the diagonal: `dp[1][1] = dp[0][0] + 1 = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "equal → a line can end here" },
            { kind: "calc", left: "dp[0][0]", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, "·", "·"],
                ["4", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "2,2": "found", "1,1": "compare" },
            },
          ],
        },
        {
          title: "dp[1][2]: 1 vs 2 - no match",
          body:
            "`nums1[0] = 1` differs from `nums2[1] = 2`, so no line can end here. Take the best of skipping one number: above `dp[0][2] = 0`, left `dp[1][1] = 1`.\n\n`max(0, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            { kind: "calc", left: "max(dp[0][2], dp[1][1])", op: "=", right: "max(0, 1)", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, "·"],
                ["4", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "2,3": "found", "1,3": "compare", "2,2": "compare" },
            },
          ],
        },
        {
          title: "dp[1][3]: 1 vs 4 - no match",
          body:
            "1 differs from 4 as well. Above `dp[0][3] = 0`, left `dp[1][2] = 1` → `max(0, 1) = 1`.\n\nRow 1 is complete: `[0, 1, 1, 1]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "1", op: "==", right: "4", result: "False" },
            { kind: "calc", left: "max(dp[0][3], dp[1][2])", op: "=", right: "max(0, 1)", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "2,4": "found", "1,4": "compare", "2,3": "compare" },
            },
          ],
        },
        {
          title: "dp[2][1]: 4 vs 1 - no match",
          body:
            "New row: `nums1[1] = 4` against `nums2[0] = 1`. Above `dp[1][1] = 1`, left `dp[2][0] = 0` → `max(1, 0) = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False" },
            { kind: "calc", left: "max(dp[1][1], dp[2][0])", op: "=", right: "max(1, 0)", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, "·", "·"],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "3,2": "found", "2,2": "compare", "3,1": "compare" },
            },
          ],
        },
        {
          title: "dp[2][2]: 4 vs 2 - no match",
          body:
            "4 differs from 2. Above `dp[1][2] = 1`, left `dp[2][1] = 1` → `max(1, 1) = 1`.\n\nBoth ways of skipping give the same count here.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "4", op: "==", right: "2", result: "False" },
            { kind: "calc", left: "max(dp[1][2], dp[2][1])", op: "=", right: "max(1, 1)", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, 1, "·"],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "3,3": "found", "2,3": "compare", "3,2": "compare" },
            },
          ],
        },
        {
          title: "dp[2][3]: 4 matches 4",
          body:
            "`nums1[1] = 4` equals `nums2[2] = 4` - a line can end here. Extend the diagonal: `dp[1][2] + 1 = 1 + 1 = 2`.\n\nThis is the 4-4 line from the example.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "equal → extend the diagonal" },
            { kind: "calc", left: "dp[1][2]", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, 1, 2],
                ["2", "·", "·", "·", "·"],
              ],
              states: { "3,4": "found", "2,3": "compare" },
            },
          ],
        },
        {
          title: "dp[3][1]: 2 vs 1 - no match",
          body:
            "Last row: `nums1[2] = 2` against `nums2[0] = 1`. Above `dp[2][1] = 1`, left `dp[3][0] = 0` → `max(1, 0) = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            { kind: "calc", left: "max(dp[2][1], dp[3][0])", op: "=", right: "max(1, 0)", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, 1, 2],
                ["2", "·", 1, "·", "·"],
              ],
              states: { "4,2": "found", "3,2": "compare", "4,1": "compare" },
            },
          ],
        },
        {
          title: "dp[3][2]: 2 matches 2",
          body:
            "`nums1[2] = 2` equals `nums2[1] = 2`. The diagonal is `dp[2][1] = 1`, so `dp[3][2] = 1 + 1 = 2`.\n\nThis is the 2-2 line.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "equal → extend the diagonal" },
            { kind: "calc", left: "dp[2][1]", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, 1, 2],
                ["2", "·", 1, 2, "·"],
              ],
              states: { "4,3": "found", "3,2": "compare" },
            },
          ],
        },
        {
          title: "dp[3][3]: 2 vs 4 - no match",
          body:
            "2 differs from 4. Above `dp[2][3] = 2`, left `dp[3][2] = 2` → `max(2, 2) = 2`.\n\nThe bottom-right cell is the answer: 2 lines.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "2", op: "==", right: "4", result: "False" },
            { kind: "calc", left: "max(dp[2][3], dp[3][2])", op: "=", right: "max(2, 2)", result: "2" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["nums1 \\ nums2", "∅", "1", "2", "4"],
                ["∅", 0, 0, 0, 0],
                ["1", "·", 1, 1, 1],
                ["4", "·", 1, 1, 2],
                ["2", "·", 1, 2, 2],
              ],
              states: { "4,4": "found", "3,4": "compare", "4,3": "compare" },
            },
            { kind: "answer", label: "return", value: "2", sub: "dp[3][3]" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row",
      tagline: "Only the previous row and the cell to the left matter - one row of memory is enough.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if len(nums1) < len(nums2): swap them",
        "dp = [0] * (len(nums2) + 1)",
        "for x in nums1:",
        "    prev = 0                   # dp[i-1][j-1] of the previous row",
        "    for j, y in enumerate(nums2, 1):",
        "        temp = dp[j]           # save dp[i-1][j] before overwriting",
        "        if x == y:",
        "            dp[j] = prev + 1",
        "        else:",
        "            dp[j] = max(dp[j], dp[j - 1])",
        "        prev = temp",
        "return dp[-1]",
      ],
      code: `def max_uncrossed_lines(nums1, nums2):
    if len(nums1) < len(nums2):
        nums1, nums2 = nums2, nums1
    dp = [0] * (len(nums2) + 1)
    for x in nums1:
        prev = 0
        for j, y in enumerate(nums2, 1):
            temp = dp[j]
            if x == y:
                dp[j] = prev + 1
            else:
                dp[j] = max(dp[j], dp[j - 1])
            prev = temp
    return dp[-1]`,
      steps: [
        {
          title: "One row carries the whole table",
          body:
            "Cell `(i, j)` needs three values: the diagonal `(i-1, j-1)`, the cell above `(i-1, j)` and the cell to the left `(i, j-1)`.\n\nWhile scanning left to right, `dp[j]` still holds the value above, `dp[j-1]` already holds the left value, and one variable `prev` preserves the diagonal. Start with `dp = [0, 0, 0, 0]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              caption: "dp[j] = best answer for the current row and j numbers of nums2",
            },
            {
              kind: "vars",
              items: [
                { name: "nums1", value: "[1, 4, 2]" },
                { name: "nums2", value: "[1, 2, 4]" },
              ],
            },
          ],
        },
        {
          title: "x = 1, j = 1: y = 1 → match",
          body:
            "Before overwriting, save `temp = dp[1] = 0`. The numbers are equal, so `dp[1] = prev + 1 = 0 + 1 = 1`.\n\nThen shift `prev = temp = 0` for the next column.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0, 0],
              states: { 1: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "1" },
                { name: "prev", value: "0" },
                { name: "temp", value: "0" },
              ],
            },
            { kind: "calc", left: "prev", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 1, j = 2: 1 vs 2 - no match",
          body:
            "Compare 1 with 2 - not equal, so no line: `dp[2] = max(above, left) = max(0, 1) = 1`. The left value came from the previous column, already updated.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 0],
              states: { 2: "found", 1: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            { kind: "calc", left: "max(dp[2], dp[1])", op: "=", right: "max(0, 1)", result: "1" },
          ],
        },
        {
          title: "x = 1, j = 3: dp = [0, 1, 1, 1]",
          body:
            "4 differs from 1 as well: `max(dp[3] = 0, dp[2] = 1) = 1`.\n\nAfter `x = 1` the row is `[0, 1, 1, 1]` - exactly row 1 of the full table.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1],
              states: { 3: "found", 2: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "max(dp[3], dp[2])", op: "=", right: "max(0, 1)", result: "1" },
          ],
        },
        {
          title: "x = 4, j = 1: prev saves the diagonal",
          body:
            "A new row starts, so `prev` resets to 0. At `j = 1`: `temp = dp[1] = 1`, and 4 ≠ 1 → `dp[1] = max(1, dp[0] = 0) = 1`.\n\nThen `prev = temp = 1` - that saved value is the diagonal for `j = 2`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "y", value: "1" },
                { name: "temp", value: "1" },
                { name: "prev", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "x = 4, j = 3: 4 == 4 → dp[3] = 2",
          body:
            "By `j = 3`, `prev` holds the old `dp[2] = 1`. The numbers match, so `dp[3] = prev + 1 = 2`.\n\nThis is the 4-4 line from the example.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2],
              states: { 3: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "y", value: "4" },
                { name: "prev", value: "1" },
                { name: "temp", value: "1" },
              ],
            },
            { kind: "calc", left: "prev", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "x = 2, j = 2: 2 == 2 → dp[2] = 2",
          body:
            "Last row: at `j = 2` the values match and `prev` is the old `dp[1] = 1`, so `dp[2] = 2`.\n\nAt `j = 3` nothing matches and `dp[3] = max(2, 2) = 2` stays.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2],
              states: { 2: "found", 1: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "prev", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Return dp[-1] = 2",
          body:
            "The last cell of the row is the answer: 2 lines. Time is still O(m · n), but memory dropped from a full table to a single row.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 1, 2, 2],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(min(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
