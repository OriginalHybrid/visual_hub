import type { Lesson } from "../../lib/types";

export const numberOfPathsWithMaxScore: Lesson = {
  question: 1301,
  statement:
    "You are given a square `board` of characters. Start at the bottom-right cell `S` and reach the top-left cell `E` moving only up, left or up-left, never stepping on an `X`. Each digit cell `1`-`9` you enter adds its value to your score. Return `[max score, number of paths with that score]` (paths modulo `10^9 + 7`), or `[0, 0]` when `E` is unreachable.",
  example: {
    input: `board = ["E12", "1X1", "21S"]`,
    output: "[4, 2]",
    explanation:
      "Two paths collect the maximum score 4: S→(2,1)→(2,0)→(1,0)→E and S→(1,2)→(0,2)→(0,1)→E, each 1 + 2 + 1.",
  },
  tags: ["Dynamic Programming", "Matrix", "Memoization"],
  approaches: [
    {
      id: "brute-dfs",
      name: "Brute force DFS",
      tagline: "Try every path from S to E, keeping only the best score and how many paths reached it.",
      time: "O(3^(2n))",
      space: "O(n)",
      pseudocode: [
        "best, ways = 0, 0",
        "dfs(r, c, score):",
        "    if board[r][c] == 'E':",
        "        if score > best: best, ways = score, 1",
        "        elif score == best: ways += 1",
        "        return",
        "    for each of up, left, up-left:",
        "        if neighbor inside board and not 'X':",
        "            dfs(neighbor, score + neighbor digit)",
        "dfs(bottom-right, 0)",
        "return [best, ways]",
      ],
      code: `def paths_with_max_score(board):
    n = len(board)
    best, ways = 0, 0

    def dfs(r, c, score):
        nonlocal best, ways
        if board[r][c] == 'E':
            if score > best:
                best, ways = score, 1
            elif score == best:
                ways += 1
            return
        for dr, dc in ((-1, 0), (0, -1), (-1, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and board[nr][nc] != 'X':
                gain = 0 if board[nr][nc] == 'E' else int(board[nr][nc])
                dfs(nr, nc, score + gain)

    dfs(n - 1, n - 1, 0)
    return [best, ways % (10**9 + 7)]`,
      steps: [
        {
          title: "Start at S with score 0",
          body:
            "Every path begins at the bottom-right corner. `S` has no digit, so the search starts with `dfs(2, 2, 0)`.\n\nFrom any cell there are only three moves: up, left or up-left. The search tries them in that order and backtracks when a branch is exhausted.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "active" },
              caption: "S = start (bottom-right) · E = end (top-left)",
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "0", state: "active" },
                { name: "best", value: "0" },
                { name: "ways", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Climb to 1: 0 + 1 = 1",
          body:
            "The first move tried is up, onto the `1` above `S`. The neighbor's digit is the gain, added to the running score before recursing.\n\n`score = 0 + 1 = 1` - only now does the search continue from that cell.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "1,2": "active" },
            },
            { kind: "calc", label: "score", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Up again: 1 + 2 = 3",
          body:
            "From `(1, 2)` the search keeps going up, onto `2`. The path so far is S → 1 → 2.\n\n`score = 1 + 2 = 3`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "1,2": "visited", "0,2": "active" },
            },
            { kind: "calc", label: "score", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Left: 3 + 1 = 4",
          body:
            "Up is off the board now, so the next move is left onto `1`. The path is S → 1 → 2 → 1.\n\n`score = 3 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "1,2": "visited", "0,2": "visited", "0,1": "active" },
            },
            { kind: "calc", label: "score", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Reach E: record 4 with 1 path",
          body:
            "One more left enters `E`. The end cell adds nothing; instead the finished score is compared with the record: `4 > 0`, so `best` becomes 4 and the path counter restarts at 1.\n\nThe branch is done - the search backtracks to try alternatives.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "4" },
                { name: "best", value: "4", state: "found" },
                { name: "ways", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Another path scores only 2",
          body:
            "After backtracking, the search tries S → (1, 2) → (0, 1) → E, collecting `1 + 1 = 2`.\n\nCompare with the record: `2 > 4` is false, so neither `best` nor `ways` changes.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "1,2": "visited", "0,1": "active", "0,0": "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "best = 4",
              result: "False",
              verdict: "too-small",
              verdictText: "not a new best",
            },
          ],
        },
        {
          title: "A tie: ways becomes 2",
          body:
            "The remaining branch S → (2, 1) → (2, 0) → (1, 0) → E also collects `1 + 2 + 1 = 4`.\n\nNow `score == best`, so the path counter increments: `ways = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "ways",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "two paths share the best score",
            },
          ],
        },
        {
          title: "Return [4, 2]",
          body:
            "Every path was enumerated: the best score is 4 and exactly 2 paths achieve it, so the answer is `[4, 2]` (taken modulo `10^9 + 7`).\n\nCorrect, but the number of paths explodes exponentially with the board - which is why the next approach caches results.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "[4, 2]", sub: "max score 4 · 2 paths" }],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but every cell is solved once and cached - the score from a cell never depends on how you got there.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "dfs(r, c):",
        "    if (r, c) in memo: return memo[(r, c)]",
        "    if board[r][c] == 'E': return (0, 1)",
        "    cell = 0 if board[r][c] == 'S' else int(board[r][c])",
        "    best, ways = -1, 0",
        "    for each of up, left, up-left:",
        "        if neighbor inside board and not 'X':",
        "            score, count = dfs(neighbor)",
        "            if score >= 0:",
        "                score += cell",
        "                if score > best: best, ways = score, count",
        "                elif score == best: ways += count",
        "    memo[(r, c)] = (best, ways)",
        "    return best, ways",
        "best, ways = dfs(bottom-right)",
        "return [best, ways] if best >= 0 else [0, 0]",
      ],
      code: `def paths_with_max_score(board):
    MOD, n = 10**9 + 7, len(board)
    memo = {}

    def dfs(r, c):
        if (r, c) in memo:
            return memo[(r, c)]
        if board[r][c] == 'E':
            return (0, 1)
        cell = 0 if board[r][c] == 'S' else int(board[r][c])
        best, ways = -1, 0
        for dr, dc in ((-1, 0), (0, -1), (-1, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and board[nr][nc] != 'X':
                score, count = dfs(nr, nc)
                if score >= 0:
                    score += cell
                    if score > best:
                        best, ways = score, count
                    elif score == best:
                        ways = (ways + count) % MOD
        memo[(r, c)] = (best, ways)
        return best, ways

    best, ways = dfs(n - 1, n - 1)
    return [best, ways] if best >= 0 else [0, 0]`,
      steps: [
        {
          title: "Call dfs(S): memo is empty",
          body:
            "Each cell will be solved **once** and cached in `memo`. `dfs` returns a pair `(best, ways)`: the best score collectable from that cell to `E`, and how many routes achieve it.\n\nStart the call at `S`.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(2, 2)", state: "active" }] },
          ],
        },
        {
          title: "Dive toward E before computing",
          body:
            "At `S` the first neighbor tried is up: `dfs(1, 2)`. It tries up too, `dfs(0, 2)`, which then tries left, `dfs(0, 1)`.\n\nNothing is known yet - the recursion must reach `E` before any score can flow back.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", state: "active" },
                { name: "dfs(0, 2)", state: "waiting" },
                { name: "dfs(1, 2)", state: "waiting" },
                { name: "dfs(2, 2)", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "1,2": "visited", "0,2": "visited", "0,1": "active" },
            },
          ],
        },
        {
          title: "E returns (0, 1)",
          body:
            "Base case: at `E` there is nothing left to collect, and exactly one way to be there - `(0, 1)`.\n\nThat pair is the first value to flow back up the call stack.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "0,0": "found", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "dfs(0, 0) returns", value: "(0, 1)", state: "found" }] },
          ],
        },
        {
          title: "(0, 1) adds its 1 → (1, 1)",
          body:
            "Back inside `dfs(0, 1)`: the best child result is `(0, 1)`. This cell is a digit, so `cell = 1` is added to the score: `0 + 1 = 1`.\n\nThe pair `(1, 1)` is stored in `memo` for `(0, 1)`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(0, 1)", value: "(1, 1)", state: "new" }] },
          ],
        },
        {
          title: "(0, 2): 1 + 2 = 3 → (3, 1)",
          body:
            "`dfs(0, 2)` receives `(1, 1)` from its only useful neighbor and adds its own `2`: `1 + 2 = 3`.\n\nThe result `(3, 1)` is cached.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "(1, 1)" },
                { key: "(0, 2)", value: "(3, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1, 2): up 3+1 beats up-left 1+1",
          body:
            "`dfs(1, 2)` has two usable neighbors: up is `(0, 2) = (3, 1)` and up-left is `(0, 1) = (1, 1)` (left is the obstacle).\n\nAdding its own `1`: `3 + 1 = 4` against `1 + 1 = 2`. The larger wins, so `(4, 1)` is cached.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "up", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "best so far" },
            { kind: "calc", label: "up-left", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "(1, 1)" },
                { key: "(0, 2)", value: "(3, 1)" },
                { key: "(1, 2)", value: "(4, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "S: up gave 4, now try left",
          body:
            "Back at `S`, the up neighbor returned `(4, 1)`. The loop moves on to the left neighbor, `dfs(2, 1)` - not cached yet, so it must be solved.\n\n`S` is not a digit, so it will add 0 at the end.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", state: "active" },
                { name: "dfs(2, 2)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "(1, 1)" },
                { key: "(0, 2)", value: "(3, 1)" },
                { key: "(1, 2)", value: "(4, 1)" },
              ],
            },
          ],
        },
        {
          title: "(2, 1) recurses into (2, 0)",
          body:
            "`dfs(2, 1)` tries up first - that is the obstacle `X`, skipped - then left, `dfs(2, 0)`. Its only forward neighbor is up, `dfs(1, 0)`, whose only move is up to `E`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", state: "active" },
                { name: "dfs(2, 0)", state: "waiting" },
                { name: "dfs(2, 1)", state: "waiting" },
                { name: "dfs(2, 2)", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "visited", "2,1": "visited", "2,0": "visited", "1,0": "active" },
            },
          ],
        },
        {
          title: "(1, 0) = (1, 1), so (2, 0) = 3",
          body:
            "`dfs(1, 0)` reaches `E` and caches `(0 + 1, 1) = (1, 1)`. Then `dfs(2, 0)` takes `(1, 1)` from above and adds its `2`: `1 + 2 = 3`, cached as `(3, 1)`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "(1, 1)" },
                { key: "(0, 2)", value: "(3, 1)" },
                { key: "(1, 2)", value: "(4, 1)" },
                { key: "(1, 0)", value: "(1, 1)", state: "new" },
                { key: "(2, 0)", value: "(3, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(2, 1): 3 + 1 = 4 beats 1 + 1 = 2",
          body:
            "`dfs(2, 1)` compares its two usable neighbors: left is `(2, 0) = (3, 1)` and up-left is `(1, 0) = (1, 1)`.\n\nWith its own `1`: `3 + 1 = 4` against `1 + 1 = 2` - cache `(4, 1)`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "left", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "best so far" },
            { kind: "calc", label: "up-left", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "(1, 1)" },
                { key: "(0, 2)", value: "(3, 1)" },
                { key: "(1, 2)", value: "(4, 1)" },
                { key: "(1, 0)", value: "(1, 1)" },
                { key: "(2, 0)", value: "(3, 1)" },
                { key: "(2, 1)", value: "(4, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "S: 4 ties 4 → ways = 2",
          body:
            "Back at `S`: up returned `(4, 1)` and left returned `(4, 1)`. The scores tie, so the path counts are added: `ways = 1 + 1 = 2`. With `cell = 0`, the cached answer is `(4, 2)`.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "ways",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "two optimal routes",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "(4, 1)" },
                { key: "(2, 1)", value: "(4, 1)" },
                { key: "(2, 2)", value: "(4, 2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 2]",
          body:
            "`dfs(S)` returns `(4, 2)`, so the answer is `[4, 2]`.\n\nEach cell was solved at most once - the exponential re-walk of the brute force is gone.",
          pseudoLine: 17,
          codeLine: 26,
          visual: [{ kind: "answer", label: "return", value: "[4, 2]", sub: "O(n²) time · O(n²) memo" }],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table backwards from S: each cell keeps the best score to E and how many routes reach it.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "dp = grid of (0, 0)",
        "dp[bottom-right] = (0, 1)        # at S",
        "for r from bottom to top:",
        "    for c from right to left:",
        "        if board[r][c] is 'X' or 'S': continue",
        "        best, ways = 0, 0",
        "        for each neighbor down, right, down-right:",
        "            if inside:",
        "                if score > best: best, ways = score, count",
        "                elif score == best: ways += count",
        "        if ways and board[r][c] != 'E':",
        "            best += int(board[r][c])",
        "        dp[r][c] = (best, ways)",
        "return dp[top-left]",
      ],
      code: `def paths_with_max_score(board):
    MOD, n = 10**9 + 7, len(board)
    dp = [[(0, 0)] * n for _ in range(n)]
    dp[n - 1][n - 1] = (0, 1)          # S: score 0, one way in
    for r in range(n - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            if board[r][c] in 'XS':
                continue
            best, ways = 0, 0
            for dr, dc in ((1, 0), (0, 1), (1, 1)):
                nr, nc = r + dr, c + dc
                if nr < n and nc < n:
                    score, count = dp[nr][nc]
                    if score > best:
                        best, ways = score, count
                    elif score == best:
                        ways = (ways + count) % MOD
            if ways and board[r][c] != 'E':
                best += int(board[r][c])
            dp[r][c] = (best, ways)
    return list(dp[0][0])`,
      steps: [
        {
          title: "Seed the table at S",
          body:
            "The table answers, for every cell, the same question `dfs` asked: `(best score from here to E, how many routes)`. Seed the start - at `S` the score is 0 and there is 1 way to stand there: `(0, 1)`.\n\nThe loops will fill the rest from bottom-right to top-left, so every needed neighbor is ready before it is read.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "active" },
            },
            {
              kind: "matrix",
              label: "dp (score, ways)",
              rows: [
                ["·", "·", "·"],
                ["·", "X", "·"],
                ["·", "·", "(0, 1)"],
              ],
              states: { "2,2": "found" },
            },
          ],
        },
        {
          title: "(2, 1): only S is reachable → (1, 1)",
          body:
            "Process `(2, 1)`: its only in-board neighbor is `S` with `(0, 1)`. Take score 0 and count 1, then add this cell's digit: `0 + 1 = 1`.\n\n`dp[2][1] = (1, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "2,1": "active" },
            },
            { kind: "calc", label: "score", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "X", "·"],
                ["·", "(1, 1)", "(0, 1)"],
              ],
              states: { "2,1": "found" },
            },
          ],
        },
        {
          title: "(2, 0): 1 + 2 = 3",
          body:
            "Process `(2, 0)`: the best neighbor is `(2, 1) = (1, 1)`. Add its digit `2`: `1 + 2 = 3` → `(3, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "2,1": "compare", "2,0": "active" },
            },
            { kind: "calc", label: "score", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "X", "·"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "(1, 2): S below → (1, 1)",
          body:
            "Process `(1, 2)`: the only useful neighbor is `S` again (down is `(2, 2) = (0, 1)`). Add its digit `1`: `0 + 1 = 1` → `(1, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "1,2": "active" },
            },
            { kind: "calc", label: "score", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "X", "(1, 1)"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "1,2": "found" },
            },
          ],
        },
        {
          title: "(1, 1) is an obstacle → skip",
          body:
            "The cell `(1, 1)` holds `X`, so there is no `dp` value to compute - it keeps `(0, 0)` and every neighbor that looks at it simply sees nothing.\n\nNo path may pass through it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [{ name: "dp[1][1]", value: "skipped - obstacle", state: "muted" }],
            },
          ],
        },
        {
          title: "(1, 0): 3 + 1 = 4",
          body:
            "Process `(1, 0)`: two neighbors are reachable - down `(2, 0) = (3, 1)` and down-right `(2, 1) = (1, 1)`. The larger score wins: 3, with count 1.\n\nAdd its digit `1`: `3 + 1 = 4` → `(4, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "2,0": "compare", "2,1": "compare", "1,0": "active" },
            },
            { kind: "calc", label: "score", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["(4, 1)", "X", "(1, 1)"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "1,0": "found" },
            },
          ],
        },
        {
          title: "(0, 2): 1 + 2 = 3",
          body:
            "Process `(0, 2)`: only `(1, 2) = (1, 1)` can reach it. Add its digit `2`: `1 + 2 = 3` → `(3, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "1,2": "compare", "0,2": "active" },
            },
            { kind: "calc", label: "score", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "(3, 1)"],
                ["(4, 1)", "X", "(1, 1)"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "0,2": "found" },
            },
          ],
        },
        {
          title: "(0, 1): right 3 beats down 1 → 4",
          body:
            "Process `(0, 1)`: right is `(0, 2) = (3, 1)`, down is `(1, 2) = (1, 1)`. The best is 3 with count 1.\n\nAdd its digit `1`: `3 + 1 = 4` → `(4, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "2,2": "found", "0,2": "compare", "1,2": "compare", "0,1": "active" },
            },
            { kind: "calc", label: "score", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "(4, 1)", "(3, 1)"],
                ["(4, 1)", "X", "(1, 1)"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "0,1": "found" },
            },
          ],
        },
        {
          title: "(0, 0): two neighbors tie at 4",
          body:
            "Finally `E`: down is `(1, 0) = (4, 1)` and right is `(0, 1) = (4, 1)`. Equal scores mean equal-quality paths, so the counts add: `ways = 1 + 1 = 2`.\n\n`E` has no digit, so the score stays 4: `dp[0][0] = (4, 2)`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "1", "2"],
                ["1", "X", "1"],
                ["2", "1", "S"],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "ways",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "two routes share score 4",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["(4, 2)", "(4, 1)", "(3, 1)"],
                ["(4, 1)", "X", "(1, 1)"],
                ["(3, 1)", "(1, 1)", "(0, 1)"],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Return [4, 2]",
          body:
            "The top-left entry holds the answer: `[4, 2]`.\n\nEvery cell was computed once from three neighbors: O(n²) time. Only the two rows below are ever needed, so the table could even be shrunk to O(n) space.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "[4, 2]", sub: "O(n²) time · O(n²) space, reducible to O(n)" }],
        },
      ],
    },
  ],
};
