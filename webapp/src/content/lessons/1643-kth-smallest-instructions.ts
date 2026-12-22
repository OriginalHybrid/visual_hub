import type { Lesson } from "../../lib/types";

export const kthSmallestInstructions: Lesson = {
  question: 1643,
  statement:
    "You are given `destination = [rows, cols]` and an integer `k`. Starting at `(0, 0)`, a path to destination is a string of `cols` `'H'` moves (right) and `rows` `'V'` moves (down). Return the `k`-th smallest instruction string in lexicographic order, counting from 1.",
  example: {
    input: "destination = [2,3], k = 1",
    output: '"HHHVV"',
    explanation: "There are C(5,2) = 10 paths; the smallest one spends all 3 H moves first.",
  },
  tags: ["Math", "String", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "generate-all",
      name: "Generate all and sort",
      tagline: "Build every H/V string with the right counts, sort them, and take the k-th.",
      time: "O(C(m+n, m) · (m+n))",
      space: "O(C(m+n, m) · (m+n))",
      pseudocode: [
        "def kth_path(destination, k):",
        "    rows, cols = destination          # V moves, H moves",
        "    paths = []",
        "    def build(h, v, path):",
        "        if h == 0 and v == 0:",
        "            paths.append(path)",
        "            return",
        "        if h > 0: build(h - 1, v, path + 'H')",
        "        if v > 0: build(h, v - 1, path + 'V')",
        "    build(cols, rows, '')",
        "    paths.sort()",
        "    return paths[k - 1]",
      ],
      code: `def kth_path(destination, k):
    rows, cols = destination          # V moves, H moves
    paths = []

    def build(h, v, path):
        if h == 0 and v == 0:
            paths.append(path)
            return
        if h > 0:
            build(h - 1, v, path + "H")
        if v > 0:
            build(h, v - 1, path + "V")

    build(cols, rows, "")
    paths.sort()
    return paths[k - 1]`,
      steps: [
        {
          title: "3 H's and 2 V's: C(5,2) = 10 paths",
          body:
            "`destination = [2, 3]` means 2 down moves (`V`) and 3 right moves (`H`) - every path is exactly 5 characters long. The number of orderings is `C(5, 2) = 10`.\n\nThe brute force literally builds all 10 strings.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "moves needed",
              values: ["H", "H", "H", "V", "V"],
              chars: true,
            },
            { kind: "calc", label: "number of paths", left: "5 × 4", op: "÷", right: "2", result: "10" },
          ],
        },
        {
          title: "Try H first: build(2, 2, 'H')",
          body:
            "`build(h, v, path)` always tries `H` before `V`. Starting from `(h=3, v=2)` it appends H and recurses to `(2, 2)`.\n\nThe path prefix grows on the stack, and the frames show the still-open calls.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "H" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 2, 'H')", args: "h=2, v=2", state: "active" },
                { name: "build(3, 2, '')", args: "h=3, v=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First complete path: HHHVV",
          body:
            "Three H's and two V's later `h = v = 0`: the base case appends the string to `paths` and returns.\n\nThis first leaf is `HHHVV` - the smallest possible string, since H is as far left as it can be.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "H" }, { value: "H" }, { value: "H" }, { value: "V" }, { value: "V" }],
              topLabel: "top",
            },
            { kind: "array", label: "paths", values: ["HHHVV"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 0, 'HHHVV')", args: "leaf → append", state: "returning" },
                { name: "build(0, 1, 'HHHV')", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack → HHVHV",
          body:
            "After the leaf the last V branch unwinds, so the previous level tries `V` instead of the final `H`, and the remaining H completes the string. The second path is `HHVHV`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "H" }, { value: "H" }, { value: "V" }, { value: "H" }], topLabel: "top" },
            { kind: "array", label: "paths", values: ["HHHVV", "HHVHV"], states: { 0: "muted", 1: "found" } },
          ],
        },
        {
          title: "Third path: HHVVH",
          body:
            "The same backtracking continues: every prefix with two H's produces its remaining orderings before the search moves to a prefix with one H.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "H" }, { value: "H" }, { value: "V" }, { value: "V" }, { value: "H" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "paths",
              values: ["HHHVV", "HHVHV", "HHVVH"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
          ],
        },
        {
          title: "All 10 paths, sorted",
          body:
            "The full list in lexicographic order: `HHHVV, HHVHV, HHVVH, HVHHV, HVHVH, HVVHH, VHHHV, VHHVH, VHVHH, VVHHH`.\n\nBecause H is always explored before V, the DFS already produced them in this order - the sort is just an explicit guarantee.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "paths (sorted)",
              values: ["HHHVV", "HHVHV", "HHVVH", "HVHHV", "HVHVH", "HVVHH", "VHHHV", "VHHVH", "VHVHH", "VVHHH"],
              states: { 0: "found" },
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              caption: "index labels are 1-based ranks",
            },
          ],
        },
        {
          title: "k = 1 → paths[0] = HHHVV",
          body:
            "`paths[k - 1]` picks the first string: `HHHVV`.\n\nCorrect but wasteful - with `rows = cols = 10` there are 184,756 paths to generate for one answer. The next approaches count paths instead of listing them.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "paths (sorted)",
              values: ["HHHVV", "HHVHV", "HHVVH", "HVHHV", "HVHVH", "HVVHH", "VHHHV", "VHHVH", "VHVHH", "VVHHH"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out" },
            },
            { kind: "answer", label: "return", value: '"HHHVV"', sub: "the 1st of 10 paths" },
          ],
        },
      ],
    },
    {
      id: "dp-counts",
      name: "DP path counts",
      tagline: "Fill a grid with how many paths leave each cell, then walk down it: the H branch owns the first block.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "def kth_path(destination, k):",
        "    rows, cols = destination",
        "    dp = [[1] * (cols + 1) for _ in range(rows + 1)]",
        "    for r in range(1, rows + 1):",
        "        for c in range(1, cols + 1):",
        "            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]",
        "    path = []",
        "    r, c = rows, cols",
        "    while r + c > 0:",
        "        if c > 0 and k <= dp[r][c - 1]:",
        "            path.append('H')",
        "            c -= 1",
        "        else:",
        "            if c > 0:",
        "                k -= dp[r][c - 1]",
        "            path.append('V')",
        "            r -= 1",
        "    return ''.join(path)",
      ],
      code: `def kth_path(destination, k):
    rows, cols = destination
    dp = [[1] * (cols + 1) for _ in range(rows + 1)]
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    path = []
    r, c = rows, cols
    while r + c > 0:
        if c > 0 and k <= dp[r][c - 1]:
            path.append("H")
            c -= 1
        else:
            if c > 0:
                k -= dp[r][c - 1]
            path.append("V")
            r -= 1
    return "".join(path)`,
      steps: [
        {
          title: "Base row and column are all 1",
          body:
            "`dp[r][c]` = number of paths from `(r, c)` to the destination, i.e. with `r` V's and `c` H's still to play. With only one move type left there is exactly one way, so the whole first row and first column start at 1.\n\nThe rest is filled in next.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, "", "", ""],
                [1, "", "", ""],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found", "1,0": "found", "2,0": "found" },
              caption: "first row/column = only H or only V left",
            },
            { kind: "vars", items: [{ name: "rows", value: "2" }, { name: "cols", value: "3" }] },
          ],
        },
        {
          title: "Fill (1,1): 1 + 1 = 2",
          body:
            "Every inner cell combines its two neighbours: `dp[r][c] = dp[r-1][c] + dp[r][c-1]` - paths that start with V plus paths that start with H.\n\nAt `(1, 1)`: `dp[0][1] + dp[1][0] = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, "", ""],
                [1, "", "", ""],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "The finished table: dp[2][3] = 10",
          body:
            "Row by row the table fills up. The bottom-right cell counts every complete path: `dp[2][3] = dp[1][3] + dp[2][2] = 4 + 6 = 10`.\n\nNow the same table can answer *which* path is the k-th, without listing any of them.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "2,3": "active", "1,3": "compare", "2,2": "compare" },
              caption: "dp[r][c] = paths left from (r, c)",
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "Walk from (2,3) with k = 1",
          body:
            "Start at the bottom-right corner with the rank we want. At each cell the H branch owns the first `dp[r][c-1]` paths, and the V branch owns the rest.\n\nSo compare `k` with `dp[r][c-1]` to know which block contains the answer.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "2,3": "active" },
            },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "3" }, { name: "k", value: "1" }] },
            { kind: "array", label: "path", values: [], chars: true },
          ],
        },
        {
          title: "At (2,3): 6 paths start with H",
          body:
            "The H branch from here has `dp[2][2] = 6` paths. Since `k = 1 ≤ 6`, the answer is inside that first block - take H and move to `(2, 2)`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "2,3": "active", "2,2": "compare" },
            },
            { kind: "calc", label: "k ≤ dp[r][c−1]?", left: "1", op: "≤", right: "6", result: "True", verdict: "match" },
            { kind: "array", label: "path", values: ["H"], chars: true, states: { 0: "found" } },
          ],
        },
        {
          title: "At (2,2): 3 ≤ H branch",
          body:
            "Now `dp[2][1] = 3`: three paths start with H from here, and `k = 1` still fits, so take another H and move to `(2, 1)`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "2,2": "active", "2,1": "compare", "2,3": "visited" },
            },
            { kind: "calc", label: "k ≤ dp[r][c−1]?", left: "1", op: "≤", right: "3", result: "True", verdict: "match" },
            { kind: "array", label: "path", values: ["H", "H"], chars: true, states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "At (2,1): 1 ≤ 1, last H",
          body:
            "`dp[2][0] = 1`: only one path starts with H (namely H followed by nothing but V's). `k = 1 ≤ 1`, so we take it - the H budget `c` is now 0.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "2,1": "active", "2,0": "compare", "2,2": "visited" },
            },
            { kind: "calc", label: "k ≤ dp[r][c−1]?", left: "1", op: "≤", right: "1", result: "True", verdict: "match" },
            {
              kind: "array",
              label: "path",
              values: ["H", "H", "H"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "c = 0 → V, V → answer HHHVV",
          body:
            "With no H moves left the else branch is forced: append V and decrease `r`, twice.\n\nFor `k = 2` the walk would differ: at `(2,1)` we would have `2 > 1`, so `k` becomes `2 - 1 = 1` and we would go V - producing `HHVHV`.",
          pseudoLine: 16,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 3, 4],
                [1, 3, 6, 10],
              ],
              states: { "0,0": "found", "2,0": "visited" },
            },
            {
              kind: "array",
              label: "path",
              values: ["H", "H", "H", "V", "V"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: '"HHHVV"', sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "combinatorial-counting",
      name: "Combinatorial counting",
      tagline: "Count the H-first block with one binomial, then skip it or descend - no table needed.",
      time: "O((m + n)²)",
      space: "O(1)",
      pseudocode: [
        "def nCr(n, r):",
        "    if n < r: return 0",
        "    r = min(r, n - r)",
        "    result = 1",
        "    for i in range(1, r + 1):",
        "        result = result * (n - r + i) // i",
        "    return result",
        "r, c = destination                    # remaining V and H moves",
        "path = []",
        "while r + c > 0:",
        "    count = nCr(r + c - 1, r)          # paths starting with H",
        "    if k <= count:",
        "        path.append('H')",
        "        c -= 1",
        "    else:",
        "        k -= count",
        "        path.append('V')",
        "        r -= 1",
        "return ''.join(path)",
      ],
      code: `def kth_path(destination, k):
    def nCr(n, r):
        if n < r:
            return 0
        r = min(r, n - r)
        result = 1
        for i in range(1, r + 1):
            result = result * (n - r + i) // i
        return result

    r, c = destination              # remaining V and H moves
    path = []
    while r + c > 0:
        count = nCr(r + c - 1, r)    # paths that start with H
        if k <= count:
            path.append("H")
            c -= 1
        else:
            k -= count
            path.append("V")
            r -= 1
    return "".join(path)`,
      steps: [
        {
          title: "State: r = 2, c = 3, k = 1",
          body:
            "Instead of a whole table, remember only what is left: `r` V moves, `c` H moves, and the rank `k` inside the block of paths described by that state.\n\nThe path is still empty.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "r (V left)", value: "2" },
                { name: "c (H left)", value: "3" },
                { name: "k", value: "1" },
              ],
            },
            { kind: "array", label: "path", values: [], chars: true },
          ],
        },
        {
          title: "How many paths start with H? nCr(4, 2)",
          body:
            "After committing to H, 4 moves remain: 2 V's and 2 H's. The number of such suffixes is `nCr(4, 2) = 4·3/2 = 6`.\n\nSo the H block holds 6 paths, and the V block holds the other `10 - 6 = 4`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "nCr(4, 2)", left: "4 × 3", op: "÷", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "count (H block)", value: "6" },
                { name: "V block", value: "10 − 6 = 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 1 ≤ 6 → take H, c = 2",
          body:
            "The wanted rank is inside the H block, so the first character is H. The rank stays 1 - it is now the 1st path of the smaller block `(r=2, c=2)`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "k ≤ count?", left: "1", op: "≤", right: "6", result: "True", verdict: "match" },
            { kind: "array", label: "path", values: ["H"], chars: true, states: { 0: "found" } },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "2" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Next: nCr(3, 2) = 3",
          body:
            "With `(r=2, c=2)` the H block after this H has `nCr(3, 2) = 3` suffixes.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "nCr(3, 2)", left: "3 × 2", op: "÷", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "count (H block)", value: "3" }] },
          ],
        },
        {
          title: "1 ≤ 3 → take H, c = 1",
          body:
            "Again the H block contains rank 1, so append H. Two H's are placed, one remains.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "k ≤ count?", left: "1", op: "≤", right: "3", result: "True", verdict: "match" },
            { kind: "array", label: "path", values: ["H", "H"], chars: true, states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "1" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Next: nCr(2, 2) = 1",
          body:
            "With `(r=2, c=1)` there is exactly `nCr(2, 2) = 1` path that starts with H: H then V, V.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "nCr(2, 2)", left: "2 × 1", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count (H block)", value: "1" }] },
          ],
        },
        {
          title: "1 ≤ 1 → take H, c = 0",
          body:
            "The rank is exactly the last path of the H block, so H is taken. Now `c = 0`: no H moves remain.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "k ≤ count?", left: "1", op: "≤", right: "1", result: "True", verdict: "match" },
            { kind: "array", label: "path", values: ["H", "H", "H"], chars: true, states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "0" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "nCr(1, 2): impossible → 0",
          body:
            "The formula asks for `nCr(r + c - 1, r) = nCr(1, 2)` - choosing 2 H's out of 1 slot. The guard `if n < r: return 0` handles it: there are **0** paths starting with H.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nCr(1, 2)", value: "0 (n < r)", state: "active" },
                { name: "count (H block)", value: "0" },
              ],
            },
            { kind: "array", label: "path", values: ["H", "H", "H"], chars: true, states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "k > 0 → V, twice",
          body:
            "`k = 1 > count = 0`, so the H block is skipped: subtract 0 from k, append V, and decrease `r`. With `r = 1, c = 0` the next count is `nCr(0, 1) = 0` again, so the last move is V too.\n\nThe loop ends when `r + c = 0`.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "k > count?", left: "1", op: ">", right: "0", result: "True" },
            {
              kind: "array",
              label: "path",
              values: ["H", "H", "H", "V", "V"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "r", value: "0" }, { name: "c", value: "0" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Answer: HHHVV",
          body:
            "Joining the pieces gives `HHHVV`.\n\nEach step computes one binomial of at most `m + n` terms, and there are `m + n` steps: **O((m + n)²)** time and O(1) extra space - no grid, no enumeration.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["H", "H", "H", "V", "V"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"HHHVV"', sub: "O((m + n)²) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
