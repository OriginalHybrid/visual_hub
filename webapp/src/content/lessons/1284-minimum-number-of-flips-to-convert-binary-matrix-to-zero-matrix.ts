import type { Lesson } from "../../lib/types";

export const minFlipsToZeroMatrix: Lesson = {
  question: 1284,
  statement:
    "You are given an `m x n` binary matrix `mat`. In one step you may choose any cell and flip it together with all of its 4-directionally adjacent neighbours (`0` becomes `1`, `1` becomes `0`). Return the minimum number of steps needed to turn `mat` into the zero matrix, or `-1` if it is impossible.",
  example: {
    input: "mat = [[0,0],[0,1]]",
    output: "3",
    explanation:
      "Press (0,1), then (1,0), then (1,1): [[0,0],[0,1]] → [[1,1],[0,0]] → [[0,1],[1,1]] → [[0,0],[0,0]]. No 1- or 2-press sequence works.",
  },
  tags: ["Matrix", "Breadth-First Search", "Bit Manipulation"],
  approaches: [
    {
      id: "enumerate-flip-sets",
      name: "Enumerate every flip set",
      tagline: "A cell flipped twice cancels, so there are only 2^(m·n) move sets - try each and keep the smallest that clears the matrix.",
      time: "O(2^(m·n) · m·n)",
      space: "O(m·n)",
      pseudocode: [
        "best = -1",
        "for mask in 0 .. 2^(m*n) - 1:",
        "    flips = popcount(mask)",
        "    if best is set and flips >= best: skip",
        "    grid = apply every flip in mask to mat",
        "    if grid is all zeros: best = flips",
        "return best",
      ],
      code: `def min_flips(mat):
    rows, cols = len(mat), len(mat[0])
    best = -1
    for mask in range(1 << (rows * cols)):
        flips = bin(mask).count("1")
        if best != -1 and flips >= best:
            continue
        grid = [row[:] for row in mat]
        for i in range(rows * cols):
            if mask >> i & 1:
                r, c = divmod(i, cols)
                for dr, dc in ((0, 0), (0, 1), (1, 0), (0, -1), (-1, 0)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols:
                        grid[nr][nc] ^= 1
        if all(v == 0 for row in grid for v in row):
            best = flips
    return best`,
      steps: [
        {
          title: "Only 2^(m·n) flip sets matter",
          body:
            "Flipping the same cell twice undoes itself, and the order of presses does not matter - what counts is **which** cells are pressed an odd number of times. So a 2x2 matrix has just `2^4 = 16` candidate flip sets.\n\nNumber the cells row-major: `(0,0)=0`, `(0,1)=1`, `(1,0)=2`, `(1,1)=3`, and let `mask` count from `0000` to `1111`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0],
                [0, 1],
              ],
              states: { "1,1": "active" },
              caption: "cells numbered row-major: 0 1 / 2 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "masks to try", value: "16" },
              ],
            },
          ],
        },
        {
          title: "mask 0000: no flips",
          body:
            "No bit is set, so nothing changes: the grid is still `[[0,0],[0,1]]`. Check whether every cell is zero - the `1` at (1,1) says no.\n\nThis mask is rejected.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid after mask 0000",
              rows: [
                [0, 0],
                [0, 1],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0000" },
                { name: "flips", value: "0" },
                { name: "best", value: "-1" },
                { name: "verdict", value: "not zero", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 0001: flip cell 0",
          body:
            "Bit 0 is set, so press `(0,0)`: it toggles itself, `(0,1)` and `(1,0)` - the cross shape. `[[0,0],[0,1]]` becomes `[[1,1],[1,1]]`.\n\nStill not zero, so reject.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid after mask 0001",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
              caption: "pressed (0,0) · cross toggled",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0001" },
                { name: "flips", value: "1" },
                { name: "best", value: "-1" },
                { name: "verdict", value: "not zero", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 0010: flip cell 1",
          body:
            "Press `(0,1)`: it toggles `(0,1)`, `(0,0)` and `(1,1)`, giving `[[1,1],[0,0]]`.\n\nRejected again - a `1` survives at (0,0) and (0,1).",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid after mask 0010",
              rows: [
                [1, 1],
                [0, 0],
              ],
              states: { "0,1": "active", "0,0": "compare", "1,1": "compare" },
              caption: "pressed (0,1) · cross toggled",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0010" },
                { name: "flips", value: "1" },
                { name: "best", value: "-1" },
                { name: "verdict", value: "not zero", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 0110: two flips",
          body:
            "Press cells 1 and 2: `(0,1)` and `(1,0)`. A cell touched by both crosses is toggled twice and keeps its value; the result is `[[0,1],[1,1]]`. Not zero.\n\nThe scan keeps sweeping - every mask up to `1101` leaves at least one `1` - until the next step.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid after mask 0110",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,1": "active", "1,0": "active", "0,0": "compare", "1,1": "compare" },
              caption: "pressed (0,1) and (1,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0110" },
                { name: "flips", value: "2" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "mask 1110: three flips clear it",
          body:
            "Press cells 1, 2 and 3: `(0,1)`, `(1,0)`, `(1,1)`. Step by step: `[[0,0],[0,1]]` → `[[1,1],[0,0]]` → `[[0,1],[1,1]]` → `[[0,0],[0,0]]`.\n\nEvery cell is zero, so `best = 3`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid after mask 1110",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "all zeros - a valid flip set",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1110" },
                { name: "flips", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 1111: pruned",
          body:
            "Four flips is already more than `best = 3`, so this mask is skipped without even building its grid: `flips >= best`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0],
                [0, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "never applied - pruned",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1111" },
                { name: "flips", value: "4" },
                { name: "best", value: "3" },
                { name: "verdict", value: "4 ≥ 3 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All masks tried → return 3",
          body:
            "The loop ends. The smallest successful flip count seen was 3, so return 3.\n\nCorrect but costly: up to `2^(m·n)` flip sets are inspected, and for a 3x3 matrix that is 512 grids.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "minimum flips to reach the zero matrix" },
          ],
        },
      ],
    },
    {
      id: "bfs-states",
      name: "BFS over matrix states",
      tagline: "Treat each matrix as a node and each press as an edge - BFS finds the shortest path to the zero matrix.",
      time: "O(m·n · 2^(m·n))",
      space: "O(2^(m·n))",
      pseudocode: [
        "start = encode(mat)              # (r,c) → bit r*cols + c",
        "queue, seen = [(start, 0)], {start}",
        "while queue:",
        "    state, steps = queue.popleft()",
        "    if state == 0: return steps",
        "    for every cell (r, c):",
        "        nxt = state with the cross around (r, c) toggled",
        "        if nxt in seen: continue",
        "        seen.add(nxt); queue.append((nxt, steps + 1))",
        "return -1",
      ],
      code: `from collections import deque

def min_flips(mat):
    rows, cols = len(mat), len(mat[0])
    start = sum(v << (r * cols + c) for r, row in enumerate(mat) for c, v in enumerate(row))
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        state, steps = queue.popleft()
        if state == 0:
            return steps
        for r in range(rows):
            for c in range(cols):
                nxt = state
                for dr, dc in ((0, 0), (0, 1), (1, 0), (0, -1), (-1, 0)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols:
                        nxt ^= 1 << (nr * cols + nc)
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, steps + 1))
    return -1`,
      steps: [
        {
          title: "Encode the matrix as one integer",
          body:
            "A matrix state is just `m·n` bits: cell `(r,c)` becomes bit `r·cols + c`. For `[[0,0],[0,1]]` only bit 3 is set, so `start = 1000₂ = 8`.\n\nEncode once and a whole grid is a single number - cheap to store in a visited set.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0],
                [0, 1],
              ],
              states: { "1,1": "active" },
              caption: "bit = row * 2 + col → bit 3 is the only 1",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "8" },
                { name: "binary", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "Queue = [(8, 0)], seen = {8}",
          body:
            "BFS starts from the encoded matrix at distance 0. The queue holds `(state, steps)` pairs and is processed oldest-first; `seen` blocks states already reached, so the first time a state appears it is via a shortest path.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "[[0,0],[0,1]]", value: "8 · distance 0" }],
            },
            { kind: "vars", items: [{ name: "queue", value: "[(8, 0)]" }] },
          ],
        },
        {
          title: "Expand 8: all four presses",
          body:
            "Pop `(8, 0)` - not zero - and press each cell once. Flipping `(0,0)` gives 15, `(0,1)` gives 3, `(1,0)` gives 5, `(1,1)` gives 6 (the grid shown is the press on `(0,1)`).\n\nNone of the four is in `seen`, so all are enqueued at distance 1.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "8 → press (0,1) → 3",
              rows: [
                [1, 1],
                [0, 0],
              ],
              states: { "0,1": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "new states at distance 1",
              entries: [
                { key: "[[1,1],[1,1]]", value: "15", state: "new" },
                { key: "[[1,1],[0,0]]", value: "3", state: "new" },
                { key: "[[1,0],[1,0]]", value: "5", state: "new" },
                { key: "[[0,1],[1,0]]", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 15: press (0,0) returns 8",
          body:
            "Next out of the queue is `15 = [[1,1],[1,1]]` at distance 1. Pressing `(0,0)` toggles bits 0, 1 and 2: `1111 XOR 0111 = 1000 = 8`.\n\nBut 8 is already in `seen` - it is the start - so this duplicate is skipped and never re-queued.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "15 → press (0,0) → 8",
              rows: [
                [0, 0],
                [0, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
              caption: "result 8 was seen before",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "[[0,0],[0,1]]", value: "8 · distance 0", state: "muted" },
                { key: "[[1,1],[1,1]]", value: "15 · distance 1", state: "active" },
                { key: "[[1,1],[0,0]]", value: "3 · distance 1" },
                { key: "[[1,0],[1,0]]", value: "5 · distance 1" },
                { key: "[[0,1],[1,0]]", value: "6 · distance 1" },
              ],
            },
          ],
        },
        {
          title: "Distance 2: 3 → 14",
          body:
            "The queue drains one full layer at a time, so states discovered while processing distance-1 states sit at distance 2. From `3 = [[1,1],[0,0]]`, pressing `(1,0)` toggles bits 2, 0 and 3:\n\n`0011 XOR 1101 = 1110 = 14` - the matrix `[[0,1],[1,1]]`. It is new, so it is enqueued at distance 2.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "3 → press (1,0) → 14",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "1,0": "active", "0,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "bit flip", left: "0011", op: "XOR", right: "1101", result: "1110" },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "[[0,1],[1,1]]", value: "14 · distance 2", state: "new" }],
            },
          ],
        },
        {
          title: "Pop 14: press (1,1) → 0",
          body:
            "Pop `14 = [[0,1],[1,1]]` at distance 2. Pressing `(1,1)` toggles bits 3, 1 and 2: `1110 XOR 1110 = 0000`.\n\nThe zero matrix is discovered! It enters the queue at distance 3.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "14 → press (1,1) → 0",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "bit flip",
              left: "1110",
              op: "XOR",
              right: "1110",
              result: "0000",
              verdict: "match",
              verdictText: "all bits cleared",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "[[0,0],[0,0]]", value: "0 · distance 3", state: "found" }],
            },
          ],
        },
        {
          title: "Pop 0 → return 3",
          body:
            "When `(0, 3)` reaches the front of the queue, `state == 0` - all zeros. Because BFS explores layer by layer, no shorter press sequence can exist: return 3.\n\nThe search visits each reachable state at most once, which is why it beats re-checking flip sets.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "BFS guarantees the first popped 0 is the closest" },
          ],
        },
      ],
    },
  ],
};
