import type { Lesson } from "../../lib/types";

export const knightProbability: Lesson = {
  question: 688,
  statement:
    "On an n × n chessboard a knight starts at cell (`row`, `column`) and makes exactly `k` moves. At every move it picks one of the 8 possible knight moves uniformly at random. Return the probability that the knight is still on the board after `k` moves.",
  example: {
    input: "n = 3, k = 2, row = 0, column = 0",
    output: "0.0625",
    explanation: "Only 4 of the 8² = 64 equally likely two-move sequences stay on the 3 × 3 board: 4 / 64 = 0.0625.",
  },
  tags: ["Dynamic Programming", "Probability and Statistics", "Matrix"],
  approaches: [
    {
      id: "brute-force-paths",
      name: "Enumerate every path",
      tagline: "Recurse over all 8 moves and average the branches that stay on the board.",
      time: "O(8^k)",
      space: "O(k)",
      pseudocode: [
        "def walk(r, c, left):",
        "    if left == 0: return 1.0      # no moves left: survived",
        "    total = 0.0",
        "    for (dr, dc) in the 8 knight moves:",
        "        nr, nc = r + dr, c + dc",
        "        if 0 <= nr < n and 0 <= nc < n:",
        "            total += walk(nr, nc, left - 1)",
        "    return total / 8",
        "return walk(row, column, k)",
      ],
      code: `def knight_probability(n, k, row, column):
    moves = [(2, 1), (2, -1), (-2, 1), (-2, -1),
             (1, 2), (1, -2), (-1, 2), (-1, -2)]

    def walk(r, c, left):
        if left == 0:
            return 1.0
        total = 0.0
        for dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n:
                total += walk(nr, nc, left - 1)
        return total / 8

    return walk(row, column, k)`,
      steps: [
        {
          title: "8 branches per move",
          body:
            "Every move is equally likely among 8 directions, so k moves produce 8^k equally likely sequences. With k = 2 that is 8² = 64 paths - count how many stay on the board and divide by 64.\n\n`walk(r, c, left)` returns the fraction of sequences that survive from `(r, c)` with `left` moves to go.",
          pseudoLine: 1,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "knight starts at (0, 0), k = 2 moves",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "sequences", value: "8² = 64" },
              ],
            },
          ],
        },
        {
          title: "Move (2,1): 0 + 2 = 2, 0 + 1 = 1",
          body:
            "Take the first of the 8 moves: `dr = 2, dc = 1`. The target row is `0 + 2 = 2` and the target column is `0 + 1 = 1`.\n\nThe arithmetic comes first; only then do we check whether (2, 1) is inside the 3 × 3 board.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active", "2,1": "compare" },
              caption: "target of the move (2, 1) from (0, 0)",
            },
            { kind: "calc", label: "row", left: "0 + 2", op: "=", right: "2", result: "2" },
            {
              kind: "calc",
              label: "column",
              left: "0 + 1",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "2 < 3 and 1 < 3 → inside the board",
            },
          ],
        },
        {
          title: "From (2,1): two moves stay",
          body:
            "The recursion continues at (2, 1) with one move left. Of its 8 targets only (0, 0) and (0, 2) are on the board - the other six leave it.\n\nEach on-board child is a full surviving sequence, so the total is `1.0 + 1.0 = 2.0`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "2,1": "active", "0,0": "compare", "0,2": "compare" },
              caption: "from (2, 1) the knight can reach (0, 0) and (0, 2)",
            },
            { kind: "calc", left: "1.0", op: "+", right: "1.0", result: "2.0" },
          ],
        },
        {
          title: "Return 2.0 / 8 = 0.25",
          body:
            "`walk` divides by 8 because this branch was reached after one specific move: `2.0 / 8 = 0.25`. That is the chance of surviving the second move, given we are at (2, 1).",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2.0", op: "/", right: "8", result: "0.25" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 1, 1)", args: "returns 0.25", state: "returning" },
                { name: "walk(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The other first move: (1,2)",
          body:
            "The second on-board first move is `(0 + 1, 0 + 2) = (1, 2)`. From there the continuations (0, 0) and (2, 0) stay: `1.0 + 1.0 = 2.0`, then `2.0 / 8 = 0.25`.\n\nThe six remaining first moves land outside the board and contribute 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,2": "active", "0,0": "compare", "2,0": "compare" },
              caption: "from (1, 2) the knight can reach (0, 0) and (2, 0)",
            },
            { kind: "calc", left: "1.0", op: "+", right: "1.0", result: "2.0" },
            { kind: "calc", left: "2.0", op: "/", right: "8", result: "0.25" },
          ],
        },
        {
          title: "Root: (0.25 + 0.25) / 8",
          body:
            "Back at the start, the two surviving branches contribute 0.25 each: `0.25 + 0.25 = 0.5`. Divide by 8 for the first move: `0.5 / 8 = 0.0625`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active", "1,2": "visited", "2,1": "visited" },
            },
            { kind: "calc", left: "0.25", op: "+", right: "0.25", result: "0.5" },
            { kind: "calc", left: "0.5", op: "/", right: "8", result: "0.0625" },
          ],
        },
        {
          title: "64 sequences, 4 survive",
          body:
            "Same answer by counting leaves: 4 complete two-move paths stay on the board out of 8² = 64, and `4 / 64 = 0.0625`.\n\nThe cost is exponential, though: every extra move multiplies the work by 8.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "/", right: "64", result: "0.0625" },
            { kind: "answer", label: "return", value: "0.0625", sub: "4 of 64 sequences survive" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "The same recursion, but every (row, col, moves left) is computed once and cached.",
      time: "O(k · n²)",
      space: "O(k · n²)",
      pseudocode: [
        "memo = {}",
        "def walk(r, c, left):",
        "    if (r, c) is off the board: return 0.0",
        "    if left == 0: return 1.0",
        "    if (r, c, left) in memo: return memo[(r, c, left)]",
        "    total = 0.0",
        "    for (dr, dc) in the 8 knight moves:",
        "        total += walk(r + dr, c + dc, left - 1)",
        "    memo[(r, c, left)] = total / 8",
        "    return memo[(r, c, left)]",
        "return walk(row, column, k)",
      ],
      code: `def knight_probability(n, k, row, column):
    moves = [(2, 1), (2, -1), (-2, 1), (-2, -1),
             (1, 2), (1, -2), (-1, 2), (-1, -2)]
    memo = {}

    def walk(r, c, left):
        if not (0 <= r < n and 0 <= c < n):
            return 0.0
        if left == 0:
            return 1.0
        if (r, c, left) in memo:
            return memo[(r, c, left)]
        total = 0.0
        for dr, dc in moves:
            total += walk(r + dr, c + dc, left - 1)
        memo[(r, c, left)] = total / 8
        return memo[(r, c, left)]

    return walk(row, column, k)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "The brute force recomputes identical situations: what matters at a call is only `(r, c, left)`. Store each answer in `memo` and the number of states drops from 8^k paths to at most (k + 1) · n².",
          pseudoLine: 2,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(0, 0, 2)", state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "key = (row, col, moves left)" },
          ],
        },
        {
          title: "Bounds first: 0 ≤ 2 < 3 and 0 ≤ 1 < 3",
          body:
            "Entry check: a call that is off the board returns 0.0 immediately - no move can be made from outside. For the first move target (2, 1) both inequalities hold.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active", "2,1": "compare" },
            },
            {
              kind: "calc",
              left: "0 ≤ 2 < 3",
              op: "and",
              right: "0 ≤ 1 < 3",
              result: "True",
              verdict: "match",
              verdictText: "inside the board → continue",
            },
          ],
        },
        {
          title: "walk(2,1,1): two children return 1.0",
          body:
            "At (2, 1) with one move left, two of the eight targets are on the board. With `left - 1 = 0` both children hit the base case and return 1.0 each: `1.0 + 1.0 = 2.0`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "2,1": "active", "0,0": "compare", "0,2": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 1, 1)", state: "active" },
                { name: "walk(0, 0, 2)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1.0", op: "+", right: "1.0", result: "2.0" },
          ],
        },
        {
          title: "memo[(2,1,1)] = 2.0 / 8 = 0.25",
          body:
            "Before returning, store the result: `2.0 / 8 = 0.25` is written under the key `(2, 1, 1)`. Any later call with the same key is a single dictionary lookup.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "2.0", op: "/", right: "8", result: "0.25" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 1, 1)", value: "0.25", state: "new" }] },
          ],
        },
        {
          title: "walk(1,2,1) = 0.25 as well",
          body:
            "The other on-board first move (1, 2) behaves identically: `1.0 + 1.0 = 2.0` and `2.0 / 8 = 0.25`. Its entry is added too.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,2": "active", "0,0": "compare", "2,0": "compare" },
            },
            { kind: "calc", left: "1.0", op: "+", right: "1.0", result: "2.0" },
            { kind: "calc", left: "2.0", op: "/", right: "8", result: "0.25" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1, 1)", value: "0.25" },
                { key: "(1, 2, 1)", value: "0.25", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Base case returns 1.0 before the memo",
          body:
            "`left == 0` is checked before the cache: with no moves left the knight has survived, so the answer is 1.0 and there is nothing worth storing.\n\nThat is why the leaves never appear in `memo`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(0, 0, 0)", args: "returns 1.0", state: "returning" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "leaf calls are not cached" },
            { kind: "vars", items: [{ name: "left", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Root: (0.25 + 0.25) / 8 = 0.0625",
          body:
            "The remaining six first moves are off the board and return 0.0 on entry. So `walk(0, 0, 2)` sums `0.25 + 0.25 = 0.5`, divides by 8, and stores `memo[(0, 0, 2)] = 0.0625`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "0.25", op: "+", right: "0.25", result: "0.5" },
            { kind: "calc", left: "0.5", op: "/", right: "8", result: "0.0625" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1, 1)", value: "0.25" },
                { key: "(1, 2, 1)", value: "0.25" },
                { key: "(0, 0, 2)", value: "0.0625", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 0.0625",
          body:
            "The answer is 0.0625. The cache turns exponential time into O(k · n²) states, each doing 8 constant-time moves.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board (3 × 3)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "answer", label: "return", value: "0.0625", sub: "O(k · n²) time · O(k · n²) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table of survival probabilities layer by layer - one 2D array per move.",
      time: "O(k · n²)",
      space: "O(n²)",
      pseudocode: [
        "dp[r][c] = 1.0 for every cell        # 0 moves left: always survives",
        "for step in 1..k:",
        "    prev = dp; dp = zeros",
        "    for each cell (r, c):",
        "        for each move (dr, dc):",
        "            nr, nc = r + dr, c + dc",
        "            if (nr, nc) is on the board:",
        "                dp[r][c] += prev[nr][nc] / 8",
        "return dp[row][column]",
      ],
      code: `def knight_probability(n, k, row, column):
    moves = [(2, 1), (2, -1), (-2, 1), (-2, -1),
             (1, 2), (1, -2), (-1, 2), (-1, -2)]
    dp = [[1.0] * n for _ in range(n)]
    for step in range(1, k + 1):
        prev = dp
        dp = [[0.0] * n for _ in range(n)]
        for r in range(n):
            for c in range(n):
                for dr, dc in moves:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < n:
                        dp[r][c] += prev[nr][nc] / 8
    return dp[row][column]`,
      steps: [
        {
          title: "dp = chance of surviving `step` more moves",
          body:
            "Fill a table bottom-up instead of recursing. `dp[r][c]` is the probability of staying on the board for `step` more moves starting at (r, c).\n\nWith 0 moves left the knight is already on the board, so every cell starts at 1.0.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 0",
              rows: [
                ["1.0", "1.0", "1.0"],
                ["1.0", "1.0", "1.0"],
                ["1.0", "1.0", "1.0"],
              ],
              caption: "0 moves left: every cell survives with probability 1",
            },
            { kind: "vars", items: [{ name: "step", value: "0" }] },
          ],
        },
        {
          title: "step 1 at (0,0): two knight neighbours",
          body:
            "For step = 1 each cell averages its on-board neighbours from the previous layer. Cell (0, 0) has exactly two knight neighbours on a 3 × 3 board: (1, 2) and (2, 1).\n\n`prev[1][2] / 8 + prev[2][1] / 8 = 1/8 + 1/8`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 0",
              rows: [
                ["1.0", "1.0", "1.0"],
                ["1.0", "1.0", "1.0"],
                ["1.0", "1.0", "1.0"],
              ],
              states: { "0,0": "active", "1,2": "compare", "2,1": "compare" },
              caption: "only these two cells can jump into (0, 0)",
            },
            { kind: "calc", left: "1/8", op: "+", right: "1/8", result: "0.25" },
          ],
        },
        {
          title: "step 1: fill the whole layer",
          body:
            "Every corner and edge cell has two knight neighbours → 0.25. The center (1, 1) has none → `0 / 8 = 0`.\n\nThis layer becomes the `prev` for step 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 1",
              rows: [
                ["0.25", "0.25", "0.25"],
                ["0.25", "0", "0.25"],
                ["0.25", "0.25", "0.25"],
              ],
              states: { "1,1": "compare" },
              caption: "center has no knight move that stays on a 3 × 3 board",
            },
            { kind: "calc", left: "0", op: "/", right: "8", result: "0" },
          ],
        },
        {
          title: "step 2 at (0,0): read the neighbours",
          body:
            "Now (0, 0) reads the previous layer at its two neighbours: `prev[1][2] = 0.25` and `prev[2][1] = 0.25`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 1",
              rows: [
                ["0.25", "0.25", "0.25"],
                ["0.25", "0", "0.25"],
                ["0.25", "0.25", "0.25"],
              ],
              states: { "0,0": "active", "1,2": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev[1][2]", value: "0.25", state: "found" },
                { name: "prev[2][1]", value: "0.25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute: 0.25/8 + 0.25/8",
          body:
            "Each neighbour is reached with probability 1/8 from (0, 0): `0.25 / 8 = 0.03125` twice, and `0.03125 + 0.03125 = 0.0625`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0.25", op: "/", right: "8", result: "0.03125" },
            { kind: "calc", left: "0.03125", op: "+", right: "0.03125", result: "0.0625" },
          ],
        },
        {
          title: "step 2: the whole layer",
          body:
            "Every cell except the center again gets 0.0625, and the center stays 0 - it has no knight neighbours at all.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 2",
              rows: [
                ["0.0625", "0.0625", "0.0625"],
                ["0.0625", "0", "0.0625"],
                ["0.0625", "0.0625", "0.0625"],
              ],
              states: { "0,0": "active" },
            },
          ],
        },
        {
          title: "Return dp[0][0] = 0.0625",
          body:
            "After k layers the answer sits exactly at the starting cell: `dp[row][column] = 0.0625`. Time is O(k · n²) and only two layers are ever needed, so space can be O(n²).",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp · step = 2",
              rows: [
                ["0.0625", "0.0625", "0.0625"],
                ["0.0625", "0", "0.0625"],
                ["0.0625", "0.0625", "0.0625"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "answer", label: "return", value: "0.0625", sub: "O(k · n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
