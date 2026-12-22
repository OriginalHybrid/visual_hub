import type { Lesson } from "../../lib/types";

export const matrixObtainedByRotation: Lesson = {
  question: 1886,
  statement:
    "Given two n x n binary matrices `mat` and `target`, return `true` if it is possible to make `mat` equal to `target` by rotating `mat` in 90-degree increments, or `false` otherwise.",
  example: {
    input: "mat = [[0,1],[1,0]], target = [[1,0],[0,1]]",
    output: "true",
    explanation: "Rotate mat 90° clockwise once: [[1,0],[0,1]] = target.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "rotate-copy",
      name: "Rotate a copy",
      tagline: "Build each of the four rotations and compare it with target.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "repeat 4 times:",
        "    if mat == target: return True",
        "    mat = rotate90(mat)   # reverse row order, then transpose",
        "return False",
      ],
      code: `def find_rotation(mat, target):
    for _ in range(4):
        if mat == target:
            return True
        mat = [list(row) for row in zip(*mat[::-1])]
    return False`,
      steps: [
        {
          title: "Four rotations cover every orientation",
          body:
            "A 90° turn has order 4: after four of them the matrix is back where it started. So it is enough to check 0°, 90°, 180° and 270°.\n\nWe trace `mat = [[0,1],[1,0]]` against `target = [[1,0],[0,1]]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 1], [1, 0]] },
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]] },
            { kind: "vars", items: [{ name: "rotation", value: "0" }] },
          ],
        },
        {
          title: "Rotation 0: compare mat with target",
          body:
            "The first check happens without rotating. `mat[0][0] = 0` but `target[0][0] = 1` - already a mismatch.\n\nIn this example every cell differs, so the comparison fails immediately.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 1], [1, 0]],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
              caption: "0≠1 · 1≠0 · 1≠0 · 0≠1",
            },
            {
              kind: "matrix",
              label: "target",
              rows: [[1, 0], [0, 1]],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
          ],
        },
        {
          title: "Rotate 90° clockwise",
          body:
            "One clockwise turn sends the cell at `(i, j)` to `(j, n-1-i)`: the top row becomes the right column, read bottom to top.\n\nIn Python, `zip(*mat[::-1])` does exactly that - reverse the row order, then transpose.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 1], [1, 0]],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "every cell moves: (0,0)→(0,1) · (0,1)→(1,1) · (1,0)→(0,0) · (1,1)→(1,0)",
            },
          ],
        },
        {
          title: "The rotated matrix",
          body:
            "Applying the move gives `[[1,0],[0,1]]`. For instance `(1,0)` held 1 and lands on `(0,0)` - which is 1 in the result.\n\nThis is now rotation number 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat after 1 rotation",
              rows: [[1, 0], [0, 1]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "rotation", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Rotation 1: compare → equal",
          body:
            "The rotated matrix is exactly `target` - every cell matches.\n\nSo the loop stops at the second check and the function can return `true`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat after 1 rotation",
              rows: [[1, 0], [0, 1]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "matrix",
              label: "target",
              rows: [[1, 0], [0, 1]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The `if` fires and returns immediately - no more rotations are needed.\n\nIf all four checks failed, the loop would end and the last line would return `false`. At most 4 rotations are ever built.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "mat equals target after one 90° rotation" }],
        },
      ],
    },
    {
      id: "rotate-in-place",
      name: "Rotate in place",
      tagline: "Transpose and reverse every row - a 90° turn with no extra matrix.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(mat)",
        "repeat 4 times:",
        "    if mat == target: return True",
        "    transpose mat        # swap (i, j) with (j, i) for i < j",
        "    reverse every row",
        "return False",
      ],
      code: `def find_rotation(mat, target):
    n = len(mat)
    for _ in range(4):
        if mat == target:
            return True
        for i in range(n):
            for j in range(i + 1, n):
                mat[i][j], mat[j][i] = mat[j][i], mat[i][j]
        for row in mat:
            row.reverse()
    return False`,
      steps: [
        {
          title: "Transpose, then reverse - in place",
          body:
            "A 90° clockwise turn equals two mirror operations: transpose across the main diagonal, then reverse every row.\n\nBoth are swaps, so nothing extra is allocated. Trace with `mat = [[0,0,0],[0,1,0],[1,1,1]]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0, 0], [0, 1, 0], [1, 1, 1]],
              states: { "0,0": "active", "1,1": "active", "2,2": "active" },
              caption: "the diagonal stays put",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "rotation", value: "0" }] },
          ],
        },
        {
          title: "Swap (0,1) ↔ (1,0): 0 and 0",
          body:
            "Transposing swaps each off-diagonal pair `(i, j)` with `(j, i)`. This pair is 0 and 0, so nothing visibly changes - but the swap is done.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0, 0], [0, 1, 0], [1, 1, 1]],
              states: { "0,1": "compare", "1,0": "compare" },
            },
          ],
        },
        {
          title: "Swap (0,2) ↔ (2,0): 0 ↔ 1",
          body:
            "Now the values differ: `mat[0][2] = 0` and `mat[2][0] = 1` trade places.\n\nRow 0 gains a 1 and row 2 loses one.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0, 1], [0, 1, 0], [0, 1, 1]],
              states: { "0,2": "found", "2,0": "found" },
            },
          ],
        },
        {
          title: "Swap (1,2) ↔ (2,1): 0 ↔ 1",
          body:
            "The last mirrored pair of the 3×3 grid: `mat[1][2] = 0` and `mat[2][1] = 1`.\n\nThe transpose is complete.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0, 1], [0, 1, 1], [0, 0, 1]],
              states: { "1,2": "found", "2,1": "found" },
            },
          ],
        },
        {
          title: "Reverse each row → 90° clockwise",
          body:
            "Every row flips left-to-right: `[0,0,1] → [1,0,0]`, `[0,1,1] → [1,1,0]`, `[0,0,1] → [1,0,0]`.\n\nThat is exactly one clockwise rotation.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat after 1 rotation",
              rows: [[1, 0, 0], [1, 1, 0], [1, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
          ],
        },
        {
          title: "Compare with target → not equal",
          body:
            "Target is `[[1,1,1],[0,1,0],[0,0,0]]`. Several cells differ - for example `(0,1)` is 0 here but 1 there - so the loop rotates again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat after 1 rotation",
              rows: [[1, 0, 0], [1, 1, 0], [1, 0, 0]],
              states: { "0,0": "found", "0,1": "compare", "0,2": "compare", "1,0": "compare", "1,1": "found", "1,2": "found", "2,0": "compare", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "matrix",
              label: "target",
              rows: [[1, 1, 1], [0, 1, 0], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "compare", "0,2": "compare", "1,0": "compare", "1,1": "found", "1,2": "found", "2,0": "compare", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Second rotation: same two moves",
          body:
            "Transpose the rotated matrix and reverse its rows again. This time the result is `[[1,1,1],[0,1,0],[0,0,0]]` - the target.\n\nEvery row is a palindrome here, so the reversal happens to change nothing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat after 2 rotations",
              rows: [[1, 1, 1], [0, 1, 0], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "transpose + reverse again",
            },
            { kind: "vars", items: [{ name: "rotation", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Now mat equals target → return True",
          body:
            "The comparison at the top of the loop succeeds and `true` is returned.\n\nExtra space is just `n` and a couple of loop counters - `O(1)` beyond the input.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat after 2 rotations",
              rows: [[1, 1, 1], [0, 1, 0], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "matrix",
              label: "target",
              rows: [[1, 1, 1], [0, 1, 0], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "equal after two in-place rotations" },
          ],
        },
      ],
    },
    {
      id: "four-flags",
      name: "Four flags",
      tagline: "Track all four rotations at once - one pass, no rotation, O(1) extra space.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(mat)",
        "ok = [True, True, True, True]",
        "for every cell (i, j):",
        "    v = mat[i][j]",
        "    r, c = i, j",
        "    for k in 0..3:",
        "        ok[k] = ok[k] and v == target[r][c]",
        "        r, c = c, n-1-r",
        "return any(ok)",
      ],
      code: `def find_rotation(mat, target):
    n = len(mat)
    ok = [True] * 4
    for i in range(n):
        for j in range(n):
            v = mat[i][j]
            r, c = i, j
            for k in range(4):
                ok[k] &= v == target[r][c]
                r, c = c, n - 1 - r
    return any(ok)`,
      steps: [
        {
          title: "Four flags, one pass",
          body:
            "Instead of building rotated matrices, keep four booleans `ok[0..3]`: `ok[k]` stays true while every cell checked so far is consistent with `target` being `mat` rotated k times.\n\nFor a cell `(i, j)`, its image under k rotations is found by repeating `(r, c) → (c, n-1-r)`, starting at `(i, j)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]] },
            {
              kind: "vars",
              label: "ok[k] = mat still matches rotation k",
              items: [
                { name: "ok[0]", value: "True" },
                { name: "ok[1]", value: "True" },
                { name: "ok[2]", value: "True" },
                { name: "ok[3]", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,0), k = 0: 0 vs 1",
          body:
            "Start each cell at `(r, c) = (0, 0)`. For `k = 0` no rotation is applied, so compare with `target[0][0] = 1`: `0 == 1` fails.\n\n`ok[0]` becomes false - rotation 0 is dead.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]], states: { "0,0": "active" } },
            { kind: "calc", label: "mat[0][0] == target[0][0]", left: "0", op: "==", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "ok[0]", value: "False", state: "muted" },
                { name: "ok[1]", value: "True", state: "found" },
                { name: "ok[2]", value: "True" },
                { name: "ok[3]", value: "True" },
              ],
            },
          ],
        },
        {
          title: "k = 1: (r, c) becomes (0, 1) = 0",
          body:
            "Advance the index once: `(0,0) → (0,1)`. `target[0][1] = 0` equals our 0, so `ok[1]` survives.\n\nThis is exactly the cell that `mat[0][0]` would occupy after one rotation.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]], states: { "0,1": "active" } },
            { kind: "calc", label: "mat[0][0] == target[0][1]", left: "0", op: "==", right: "0", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "ok[0]", value: "False", state: "muted" },
                { name: "ok[1]", value: "True", state: "found" },
                { name: "ok[2]", value: "True" },
                { name: "ok[3]", value: "True" },
              ],
            },
          ],
        },
        {
          title: "k = 2: (1, 1) = 1 → fails",
          body:
            "Another turn: `(0,1) → (1,1)`. `target[1][1] = 1` is not 0, so `ok[2]` dies.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]], states: { "1,1": "active" } },
            { kind: "calc", label: "mat[0][0] == target[1][1]", left: "0", op: "==", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "ok[0]", value: "False", state: "muted" },
                { name: "ok[1]", value: "True", state: "found" },
                { name: "ok[2]", value: "False", state: "muted" },
                { name: "ok[3]", value: "True" },
              ],
            },
          ],
        },
        {
          title: "k = 3: (1, 0) = 0 → survives",
          body:
            "Last turn: `(1,1) → (1,0)`, and `target[1][0] = 0` matches.\n\nAfter cell (0,0) the flags are `[False, True, False, True]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "target", rows: [[1, 0], [0, 1]], states: { "1,0": "active" } },
            { kind: "calc", label: "mat[0][0] == target[1][0]", left: "0", op: "==", right: "0", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "ok[0]", value: "False", state: "muted" },
                { name: "ok[1]", value: "True", state: "found" },
                { name: "ok[2]", value: "False", state: "muted" },
                { name: "ok[3]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other three cells keep the pattern",
          body:
            "Cell (0,1) = 1 checks `target[0][1] = 0` (k=0, already dead), `target[1][1] = 1` (k=1, ok), `target[1][0] = 0` (k=2, dead) and `target[0][0] = 1` (k=3, ok) - the same flags.\n\nThe remaining cells (1,0) and (1,1) repeat it, so at the end `ok = [False, True, False, True]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "target",
              rows: [[1, 0], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "ok[0]", value: "False", state: "muted" },
                { name: "ok[1]", value: "True", state: "found" },
                { name: "ok[2]", value: "False", state: "muted" },
                { name: "ok[3]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "any(ok) → True",
          body:
            "At least one flag survived all cells, so `any(ok)` is `true`: rotation 1 matches every cell.\n\n(`ok[3]` also survived - this matrix looks identical after 180°, so two rotations work. Either would be a valid answer.)",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "any(ok) - rotation 1 (and 3) match" }],
        },
      ],
    },
  ],
};
