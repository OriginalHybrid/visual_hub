import type { Lesson } from "../../lib/types";

export const countSquareSubmatrices: Lesson = {
  question: 1277,
  statement:
    "Given an m×n matrix of 0s and 1s, count how many square submatrices contain only 1s (sizes 1, 2, 3 … all count).",
  example: {
    input: "matrix = [[0,1,1,1],[1,1,1,1],[0,1,1,1]]",
    output: "15",
    explanation: "10 single 1s + 4 squares of size 2 + 1 square of size 3.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every square",
      tagline: "For each top-left corner and each size, check the square is all ones.",
      time: "O(m·n·min(m,n)³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for each cell (i, j):",
        "    for size = 1, 2, … while the square fits:",
        "        if the size×size square is all 1s: count += 1",
        "        else: break",
        "return count",
      ],
      code: `def count_squares(matrix):
    m, n = len(matrix), len(matrix[0])
    count = 0
    for i in range(m):
        for j in range(n):
            size = 1
            while i + size <= m and j + size <= n:
                ok = all(matrix[r][c] == 1 for r in range(i, i + size) for c in range(j, j + size))
                if not ok:
                    break
                count += 1
                size += 1
    return count`,
      steps: [
        {
          title: "Anchor at (1,1)",
          body:
            "For each top-left corner grow the square until a 0 appears. At (1,1) the 1×1 is a 1 → count. The 2×2 [[1,1],[1,1]] → count. The 3×3 fits (rows 1-3? only rows 1-2 exist) → stop at the boundary.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]], states: { "1,1": "active" } },
            { kind: "vars", items: [{ name: "size", value: "1 → 2", state: "active" }] },
          ],
        },
        {
          title: "Recheck the same cells over and over",
          body:
            "The 2×2 at (1,1) rechecks cells already checked for the 1×1. Every anchor repeats this - far too much work.",
          pseudoLine: 5,
          codeLine: 7,
          note: { kind: "warn", title: "Redundant", text: "The DP approach answers the same question in O(m·n)." },
          visual: [
            { kind: "matrix", label: "matrix", rows: [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]], states: { "1,1": "active", "1,2": "active", "2,1": "active", "2,2": "active" } },
          ],
        },
        {
          title: "Total 15",
          body: "Summing over every anchor gives 10 + 4 + 1 = 15 - correct, but slow.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "15" }],
        },
      ],
    },
    {
      id: "dp",
      name: "DP of the largest square",
      tagline: "dp[i][j] = side of the biggest square ending at (i,j); sum it.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "dp = zeros like matrix",
        "for i, j: if matrix[i][j] == 1:",
        "    dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])",
        "return sum(dp)",
      ],
      code: `def count_squares(matrix):
    m, n = len(matrix), len(matrix[0])
    dp = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            if matrix[i][j]:
                top = dp[i - 1][j] if i else 0
                left = dp[i][j - 1] if j else 0
                diag = dp[i - 1][j - 1] if i and j else 0
                dp[i][j] = 1 + min(top, left, diag)
    return sum(map(sum, dp))`,
      steps: [
        {
          title: "What dp[i][j] means",
          body:
            "`dp[i][j]` = side of the largest all-ones square **whose bottom-right corner** is (i,j). A square of side k contains one of side k−1 ending at each of the three neighbours above, left and diagonal - so `1 + min(three neighbours)`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "dp idea", rows: [[0, 0, 0], [0, 1, 1], [0, 1, "?"]], states: { "2,2": "active" } },
            { kind: "vars", items: [{ name: "above", value: "1" }, { name: "left", value: "1" }, { name: "diag", value: "1" }] },
          ],
        },
        {
          title: "Cell (2,2): min(1,1,1) + 1 = 2",
          body:
            "All three neighbours have side 1, so the square ending here has side 2. If any neighbour were 0 the result would be 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "min(1,1,1)", op: "+", right: "1", result: "2", verdictText: "side at (2,2)" },
            { kind: "matrix", label: "dp", rows: [[0, 1, 1], [1, 1, 2], [0, 1, 2]], states: { "2,2": "found" } },
          ],
        },
        {
          title: "Summing dp counts every square",
          body:
            "A cell with dp = 2 stands for squares of side 1 **and** 2 - so the plain sum counts each of them once.\n\nSum = 10·1 + 4·2? no: sum of dp values = 10 + 4 + 1 = 15.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "15" },
          ],
        },
      ],
    },
    {
      id: "rolling",
      name: "Rolling row",
      tagline: "Only the previous row is needed - O(n) space.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "prev = zeros(n + 1)",
        "total = 0",
        "for each row:",
        "    cur = zeros(n + 1)",
        "    for j: cur[j+1] = 1 + min(prev[j+1], cur[j], prev[j]) if cell is 1",
        "    total += sum(cur); prev = cur",
        "return total",
      ],
      code: `def count_squares(matrix):
    n = len(matrix[0])
    prev = [0] * (n + 1)
    total = 0
    for row in matrix:
        cur = [0] * (n + 1)
        for j in range(n):
            if row[j]:
                cur[j + 1] = 1 + min(prev[j + 1], cur[j], prev[j])
        total += sum(cur)
        prev = cur
    return total`,
      steps: [
        {
          title: "Pad by one to drop the bounds checks",
          body: "A zero column at the front means `prev[j]` and `cur[j]` exist for every j - no `if i and j` conditions.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "array", label: "prev (padded)", values: [0, 0, 0, 0, 0], caption: "n + 1 entries" }],
        },
        {
          title: "Row 0 filled",
          body: "Row `[0,1,1,1]` gives `cur = [0,0,1,1,1]` - all squares of side 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "cur", values: [0, 0, 1, 1, 1], states: { 2: "found", 3: "found", 4: "found" } },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Row 1 grows the squares",
          body: "The middle cell becomes `1 + min(1,1,1) = 2` - the 2×2 square appears. Running total after this row: 3 + 7 = 10.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "cur", values: [0, 1, 2, 2, 2], states: { 2: "active", 3: "active", 4: "active" } },
          ],
        },
        {
          title: "Last row → 15",
          body: "Row 2 adds 5 more (1 + 1 + 1 + 2), finishing at 15 - the exact same count with one row of memory.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "15" }],
        },
      ],
    },
  ],
};
