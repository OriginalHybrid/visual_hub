import type { Lesson } from "../../lib/types";

export const transformToChessboard: Lesson = {
  question: 782,
  statement:
    "You are given an `n × n` binary matrix `board`. In one move you may swap any two rows or any two columns. Return the minimum number of moves to transform `board` into a chessboard - a matrix where every two 4-directionally adjacent cells have different values - or `-1` if it is impossible.",
  example: {
    input: "board = [[0,1,1,0],[0,1,1,0],[1,0,0,1],[1,0,0,1]]",
    output: "2",
    explanation: "Swap rows 1 and 2, then columns 2 and 3, and the board alternates everywhere.",
  },
  tags: ["Array", "Math", "Bit Manipulation", "Matrix"],
  approaches: [
    {
      id: "bfs-swaps",
      name: "BFS over swaps",
      tagline: "Treat every board as a state and search swaps breadth-first - the first chessboard is the closest.",
      time: "exponential",
      space: "exponential",
      pseudocode: [
        "queue = [(board, 0)], seen = {board}",
        "while queue:",
        "    b, d = pop the shallowest board",
        "    if b is a chessboard: return d",
        "    for each pair of rows: enqueue b with them swapped",
        "    for each pair of columns: enqueue b with them swapped",
        "return -1",
      ],
      code: `from collections import deque

def moves_to_chessboard(board):
    n = len(board)
    start = tuple(map(tuple, board))
    seen, queue = {start}, deque([(start, 0)])
    while queue:
        b, d = queue.popleft()
        if (all(b[i][j] != b[i][j + 1] for i in range(n) for j in range(n - 1))
                and all(b[i][j] != b[i + 1][j] for i in range(n - 1) for j in range(n))):
            return d
        for i in range(n):
            for j in range(i + 1, n):
                rows = list(b)
                rows[i], rows[j] = rows[j], rows[i]
                cols = [r[:i] + (r[j],) + r[i + 1:j] + (r[i],) + r[j + 1:] for r in b]
                for nb in (tuple(rows), tuple(cols)):
                    if nb not in seen:
                        seen.add(nb)
                        queue.append((nb, d + 1))
    return -1`,
      steps: [
        {
          title: "Start from the given board",
          body:
            "BFS explores boards in order of the number of moves used, so the first chessboard it pops is reached with the minimum. The queue starts with the input board at depth 0.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
              ],
            },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "seen", value: "1 board" }] },
          ],
        },
        {
          title: "Depth 0 is not a chessboard",
          body:
            "Check adjacent cells: rows 0 and 1 are identical, so every vertical neighbour pair between them is equal - the board fails immediately. (A row like `0 1 1 0` also has equal horizontal neighbours.)",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "0,3": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
              },
              caption: "rows 0 and 1 are equal → not a chessboard",
            },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "chessboard", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Enqueue all one-swap boards",
          body:
            "From the start board, swapping any two of the 4 rows gives 4·3/2 = 6 boards and swapping any two columns gives 6 more - 12 neighbours, all at depth 1. The `seen` set stops a board from being enqueued twice.\n\nBFS finishes every depth-1 board before touching a depth-2 board, which is why the first chessboard found is optimal.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "depth", value: "1" },
                { name: "new boards", value: "6 + 6 = 12" },
                { name: "seen", value: "13 boards" },
              ],
            },
          ],
        },
        {
          title: "Depth 1: swap rows 1 ↔ 2",
          body:
            "Every one-move board is enqueued. Here is one of them: rows 1 and 2 swapped. Columns now alternate, but row 0 = `0 1 1 0` still has equal neighbours - no chessboard at depth 1.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "after row swap",
              rows: [
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
              ],
              states: { "0,1": "compare", "0,2": "compare" },
              caption: "0 1 1 0 - the middle pair is equal",
            },
            { kind: "vars", items: [{ name: "depth", value: "1" }, { name: "chessboard", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Depth 1: swap columns 2 ↔ 3",
          body:
            "Another one-move board: columns 2 and 3 swapped. Now every row alternates, but rows 0 and 1 are still identical, so vertical neighbours are equal - still no chessboard.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "after column swap",
              rows: [
                [0, 1, 0, 1],
                [0, 1, 0, 1],
                [1, 0, 1, 0],
                [1, 0, 1, 0],
              ],
              states: { "0,0": "compare", "1,0": "compare" },
              caption: "row 0 = row 1 → equal vertical neighbours",
            },
            { kind: "vars", items: [{ name: "depth", value: "1" }, { name: "chessboard", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Depth 2: both swaps → chessboard",
          body:
            "Combine the two moves: swap rows 1 ↔ 2, then columns 2 ↔ 3. Every adjacent pair now differs, so BFS returns `d = 2`.\n\nAll depth-1 boards were checked first and none was a chessboard, so 2 is minimal.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "chessboard",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 0],
                [0, 1, 0, 1],
                [1, 0, 1, 0],
              ],
              states: {
                "0,0": "found",
                "1,1": "found",
                "2,2": "found",
                "3,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "2", sub: "1 row swap + 1 column swap" },
          ],
        },
      ],
    },
    {
      id: "pattern-counts",
      name: "Match row / column patterns",
      tagline: "A chessboard has only two row patterns and two column patterns - check the counts and the parity.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "rows = tuple of each row",
        "cols = tuple of each column",
        "total = 0",
        "for lines in (rows, cols):",
        "    count = pattern frequencies",
        "    must be 2 patterns, complements, balanced counts",
        "    starts = valid parities for position 0",
        "    total += min over starts of mismatches / 2",
        "return total",
      ],
      code: `from collections import Counter

def moves_to_chessboard(board):
    n = len(board)
    rows = [tuple(r) for r in board]
    cols = [tuple(board[i][j] for i in range(n)) for j in range(n)]
    total = 0
    for lines in (rows, cols):
        count = Counter(lines)
        if len(count) != 2:
            return -1
        a, b = count
        if any(x == y for x, y in zip(a, b)):
            return -1
        if abs(count[a] - count[b]) > n % 2:
            return -1
        starts = (0, 1) if n % 2 == 0 else (1 if sum(a) * 2 > n else 0,)
        total += min(sum(v != (i + s) % 2 for i, v in enumerate(a)) // 2
                     for s in starts)
    return total`,
      steps: [
        {
          title: "Rows as tuples, then count",
          body:
            "A chessboard row alternates, so there can be at most two different row patterns - and if there are two, one is the complement of the other.\n\nCount how often each row appears: `0110` twice, `1001` twice.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
              ],
              caption: "row 0 = row 1, row 2 = row 3",
            },
            {
              kind: "hash",
              label: "row patterns",
              entries: [
                { key: "0 1 1 0", value: "2 rows", state: "new" },
                { key: "1 0 0 1", value: "2 rows", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Columns as tuples too",
          body:
            "The same must hold for columns, because column swaps are the other half of the moves. The column patterns here are `0011` twice and `1100` twice.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "column patterns",
              entries: [
                { key: "0 0 1 1", value: "2 columns", state: "new" },
                { key: "1 1 0 0", value: "2 columns", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two patterns? They must be complements",
          body:
            "Compare `0110` with `1001` position by position: every pair differs. That is required - a chessboard row and its neighbour are exact complements.\n\nIf any position were equal, no amount of swapping could alternate the board, so the code returns `-1`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "the two row patterns",
              rows: [
                [0, 1, 1, 0],
                [1, 0, 0, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
              },
              caption: "every column differs: 0/1, 1/0, 1/0, 0/1",
            },
            { kind: "vars", items: [{ name: "complement check", value: "passes", state: "found" }] },
          ],
        },
        {
          title: "Counts must be balanced",
          body:
            "A chessboard of even size uses each row pattern exactly `n / 2` times, so 2 and 2 is fine for `n = 4`. For odd `n` the counts must be `(n - 1) / 2` and `(n + 1) / 2` - a difference of at most 1.\n\nThe check `abs(count[a] - count[b]) > n % 2` enforces exactly that.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "rows 0110", value: "2" },
                { name: "rows 1001", value: "2" },
                { name: "balanced", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare 0110 with both parities",
          body:
            "Now find how many columns are out of place. The target row is alternating, either `0101` (start 0) or `1010` (start 1).\n\n`0110` vs `0101`: columns 2 and 3 differ → 2 off. `0110` vs `1010`: columns 0 and 1 differ → 2 off. For odd `n` only one start is possible, so `starts` holds one value.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start 0", value: "0110 vs 0101 → 2 off" },
                { name: "start 1", value: "0110 vs 1010 → 2 off" },
              ],
            },
          ],
        },
        {
          title: "Each swap fixes two cells: 2 ÷ 2 = 1",
          body:
            "Swapping two columns exchanges two cells of the row pattern, so it repairs one mismatched 0 and one mismatched 1. Mismatches always come in pairs (the ones count is balanced), so the cost is `mismatches / 2`.\n\nFor the row patterns: `2 ÷ 2 = 1` column swap.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "rows of pattern 0110",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,2": "compare", "0,3": "compare", "1,2": "compare", "1,3": "compare" },
              caption: "cells that disagree with 0101",
            },
            { kind: "calc", left: "2", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "column swaps", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Columns repeat the check",
          body:
            "The loop now runs over the columns: `0011` vs `0101` → 2 off, vs `1010` → 2 off, so again `2 ÷ 2 = 1` - this time row swaps, since swapping rows fixes column patterns.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "column patterns",
              entries: [
                { key: "0 0 1 1", value: "2 columns", state: "active" },
                { key: "1 1 0 0", value: "2 columns" },
              ],
            },
            { kind: "vars", items: [{ name: "row swaps", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Total = 1 + 1 = 2",
          body:
            "Row swaps and column swaps are independent and both necessary, so add them: `1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "parity-analysis",
      name: "Parity analysis",
      tagline: "One XOR invariant decides if the board is fixable; then count cells off each alternating parity.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for every cell (i, j):",
        "    if board[i][j] ^ board[i][0] ^ board[0][j] ^ board[0][0]: return -1",
        "row, col = first row, first column",
        "if ones(row) or ones(col) is not balanced: return -1",
        "cost(seq) = min over valid starts of mismatches / 2",
        "return cost(row) + cost(col)",
      ],
      code: `def moves_to_chessboard(board):
    n = len(board)
    for i in range(n):
        for j in range(n):
            if board[i][j] ^ board[i][0] ^ board[0][j] ^ board[0][0]:
                return -1

    def cost(seq):
        best = n
        starts = (0, 1) if n % 2 == 0 else (1 if sum(seq) * 2 > n else 0,)
        for s in starts:
            bad = sum(v != (j + s) % 2 for j, v in enumerate(seq))
            best = min(best, bad // 2)
        return best

    row, col = board[0], [board[i][0] for i in range(n)]
    if abs(sum(row) * 2 - n) > n % 2 or abs(sum(col) * 2 - n) > n % 2:
        return -1
    return cost(row) + cost(col)`,
      steps: [
        {
          title: "XOR: a cell is fixed by its row and column",
          body:
            "In a board reachable from a chessboard, every row is either the first row or its complement. That is exactly the invariant `board[i][j] = board[i][0] ^ board[0][j] ^ board[0][0]`.\n\nHere for `(1, 2)`: `1 ^ 0 ^ 1 ^ 0 = 0`, consistent. A single `1` from this XOR means row `i` is neither row 0 nor its complement, so return `-1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
              ],
              states: { "0,0": "active", "1,0": "active", "0,2": "active", "1,2": "compare" },
              caption: "corners of the rectangle for (i, j) = (1, 2)",
            },
            {
              kind: "vars",
              items: [
                { name: "board[1][2]", value: "1" },
                { name: "board[1][0]", value: "0" },
                { name: "board[0][2]", value: "1" },
                { name: "board[0][0]", value: "0" },
                { name: "XOR", value: "0 → consistent", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Balance the ones in row 0 and column 0",
          body:
            "The first row must be permutable into an alternating row, so it needs `n / 2` ones (even `n`) or `(n ± 1) / 2` ones (odd `n`) - here 2 ones for `n = 4`. The same applies to the first column, which must be permutable into an alternating column.\n\n`abs(sum × 2 - n) > n % 2` rejects anything unbalanced.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "compare",
                "2,0": "compare",
                "3,0": "compare",
              },
              caption: "row 0 and column 0 must each hold 2 ones",
            },
            {
              kind: "vars",
              items: [
                { name: "ones(row 0)", value: "2" },
                { name: "ones(col 0)", value: "2" },
                { name: "needed", value: "n / 2 = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Which parity can the first row take?",
          body:
            "For even `n` both alternating patterns are possible: `0101` (start 0) and `1010` (start 1). For odd `n` only one works: the parity with more slots must receive the more frequent value, so `starts` has a single entry.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [0, 1, 1, 0],
              caption: "two ones → both parities fit for n = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "start 0", value: "0 1 0 1" },
                { name: "start 1", value: "1 0 1 0" },
              ],
            },
          ],
        },
        {
          title: "Row cost: 0110 vs each parity",
          body:
            "Count mismatches: `0110` vs `0101` → 2 off; `0110` vs `1010` → 2 off. Each column swap fixes one mismatched pair, so `mismatches / 2` swaps - 1 for either start.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "start 0", value: "2 off" }, { name: "start 1", value: "2 off" }] },
            { kind: "calc", label: "best", left: "2", op: "÷", right: "2", result: "1" },
          ],
        },
        {
          title: "Column cost: 0011 → also 1",
          body:
            "The first column is `0 0 1 1`: 2 off from `0101` and 2 off from `1010`, so row swaps cost 1 as well. `best` keeps the smaller value for each sequence.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "column 0",
              values: [0, 0, 1, 1],
              caption: "2 off from either alternating pattern",
            },
            { kind: "vars", items: [{ name: "best row cost", value: "1" }, { name: "best col cost", value: "1" }] },
          ],
        },
        {
          title: "Total = 1 + 1 = 2",
          body:
            "Row-pattern cost counts column swaps, column-pattern cost counts row swaps, and they are independent: `1 + 1 = 2`.\n\nEverything runs in O(n²) time with O(n) extra space - just the first row and column.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
