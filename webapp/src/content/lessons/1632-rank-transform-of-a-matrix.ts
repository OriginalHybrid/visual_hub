import type { CellState, Lesson, Widget } from "../../lib/types";

/** Canonical LeetCode example. */
const input: number[][] = [
  [20, -21, 14],
  [-19, 4, 19],
  [22, -47, 24],
  [-19, 4, 19],
];

const finalRanks: number[][] = [
  [4, 2, 3],
  [1, 3, 4],
  [5, 1, 6],
  [1, 3, 4],
];

const nodeLabels = ["r0", "r1", "r2", "r3", "c0", "c1", "c2"];

const activeStates = (active: number[]): Record<number, CellState> => {
  const out: Record<number, CellState> = {};
  for (const i of active) out[i] = "active";
  return out;
};

/** The rank matrix widget used throughout: `states` keys are "row,col". */
const rankGrid = (rows: (string | number)[][], states?: Record<string, CellState>, caption?: string): Widget => ({
  kind: "matrix",
  label: "rank",
  rows,
  states,
  caption,
});

/** A compact row / column best-rank strip with the touched indexes highlighted. */
const bestRank = (label: string, values: number[], active: number[] = []): Widget => ({
  kind: "array",
  label,
  values,
  states: activeStates(active),
});

export const rankTransformOfAMatrix: Lesson = {
  question: 1632,
  statement:
    "Given an `m × n` integer matrix, return its rank transform: every cell is replaced by its rank. A cell's rank is `1` if nothing in its row or column is smaller, otherwise `1 +` the largest rank among the smaller values in its row or column - and equal values that share a row or column must end up with the same rank.",
  example: {
    input: "matrix = [[20,-21,14],[-19,4,19],[22,-47,24],[-19,4,19]]",
    output: "[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]",
    explanation:
      "-47 is the global minimum, so (2,1) is rank 1, and the two -19s share column 0 so both are 1. 24 at (2,2) is rank 6: the largest rank below it in row 2 or column 2 is 22's 5.",
  },
  tags: ["Array", "Sorting", "Union Find", "Matrix"],
  approaches: [
    {
      id: "relax-until-stable",
      name: "Relax until stable",
      tagline: "Guess every rank, then keep recomputing each cell from its row and column until a whole pass changes nothing.",
      time: "O((m·n)² · (m + n))",
      space: "O(m·n)",
      pseudocode: [
        "rank = m x n zeros",
        "changed = True",
        "while changed:",
        "    changed = False",
        "    for each cell (i, j):",
        "        best = max rank of smaller cells in row i or col j",
        "        same = max rank of equal cells in row i or col j",
        "        if rank[i][j] != max(best + 1, same):",
        "            rank[i][j] = max(best + 1, same)",
        "            changed = True",
        "return rank",
      ],
      code: `def matrix_rank_transform(matrix):
    m, n = len(matrix), len(matrix[0])
    rank = [[0] * n for _ in range(m)]
    changed = True
    while changed:
        changed = False
        for i in range(m):
            for j in range(n):
                v, best, same = matrix[i][j], 0, 0
                for r in range(m):
                    if matrix[r][j] < v: best = max(best, rank[r][j])
                    if matrix[r][j] == v: same = max(same, rank[r][j])
                for c in range(n):
                    if matrix[i][c] < v: best = max(best, rank[i][c])
                    if matrix[i][c] == v: same = max(same, rank[i][c])
                if rank[i][j] != max(best + 1, same):
                    rank[i][j] = max(best + 1, same)
                    changed = True
    return rank`,
      steps: [
        {
          title: "Start with a blank guess",
          body:
            "A cell's rank is defined through the ranks of smaller cells, so begin with every rank at 0 and let the definition improve the guesses.\n\nOne pass recomputes every cell; `changed` remembers whether anything moved, so the outer loop keeps going while progress happens.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "matrix", rows: input },
            rankGrid(
              [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              undefined,
              "every rank starts at 0",
            ),
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "Pass 1: ranks appear",
          body:
            "All ranks were 0, so the first cell computes `max(0 + 1, 0) = 1`. The scan writes in place, so later cells already see fresh values: 14 at (0,2) finds 20 and -21 at rank 1 and jumps to `1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            rankGrid(
              [
                [1, 1, 2],
                [1, 2, 3],
                [2, 1, 4],
                [1, 2, 3],
              ],
              { "0,1": "compare", "0,2": "active" },
              "after pass 1",
            ),
            { kind: "calc", label: "rank of 14 = max(smaller ranks) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pass 2: 20 climbs to 3",
          body:
            "Now the ranks carry information. For 20 at (0,0), row 0 holds -21 = 1 and 14 = 2, and column 0 holds -19 = 1 twice. The biggest smaller rank is 2, so 20 becomes `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: input,
              states: { "0,0": "active", "0,1": "compare", "0,2": "compare", "1,0": "compare", "3,0": "compare" },
            },
            rankGrid(
              [
                [3, 2, 3],
                [1, 3, 4],
                [4, 1, 5],
                [1, 3, 4],
              ],
              { "0,0": "active" },
              "after pass 2",
            ),
            { kind: "calc", label: "rank of 20 = max(smaller ranks) + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Pass 2: the twins agree",
          body:
            "Equal values sharing a row or column must get the same rank. When (3,1) is scanned, its 4 equals the 4 at (1,1) already ranked 3, so `same = 3` and the cell keeps `max(best + 1, same) = 3`.\n\nWithout the `same` term a tie can split: in `[[1,9],[9,9]]` the corner 9 has no smaller neighbour in its row or column and would wrongly stay at 1 while its neighbours become 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: input,
              states: { "1,1": "compare", "3,1": "active" },
            },
            rankGrid(
              [
                [3, 2, 3],
                [1, 3, 4],
                [4, 1, 5],
                [1, 3, 4],
              ],
              { "1,1": "found", "3,1": "found" },
              "the twins both hold 3",
            ),
            { kind: "vars", items: [{ name: "same", value: "3" }, { name: "max(best + 1, same)", value: "3" }] },
          ],
        },
        {
          title: "Pass 3: 20 climbs again",
          body:
            "Ranks from pass 2 feed pass 3. Row 0 now holds 2 (-21) and 3 (14), so 20 computes `max(2, 3, 1) + 1 = 4`.\n\nThis pass already produces the final board - but the algorithm does not know that yet.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "matrix", rows: input, states: { "0,0": "active" } },
            rankGrid(finalRanks, { "0,0": "active" }, "after pass 3 - already the final board"),
            { kind: "calc", label: "rank of 20 = max(smaller ranks) + 1", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Pass 4: nothing moves → return",
          body:
            "Every cell already satisfies `rank = max(best + 1, same)`, so the pass flips nothing, `changed` stays False and the loop exits with the answer.\n\nCorrect, but slow: each pass only pushes ranks one level deeper, so a long increasing chain needs many passes.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            rankGrid(finalRanks, undefined, "a full pass changed nothing"),
            {
              kind: "answer",
              label: "return",
              value: "[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]",
              sub: "the rank transform",
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-merge-ties",
      name: "Sort values, merge ties",
      tagline: "Rank values smallest first, remembering the best rank per row and column; equal cells that touch first agree on one rank.",
      time: "O(m·n·log(m·n) + (m·n)²)",
      space: "O(m·n)",
      pseudocode: [
        "cells = all (value, i, j), sorted by value",
        "row = m zeros; col = n zeros    # best rank per row / column",
        "k = 0",
        "while k < len(cells):",
        "    group = cells with the same value; advance k",
        "    repeat len(group) times:    # equal cells must share a rank",
        "        for (i, j) in group:",
        "            row[i] = col[j] = max(row[i], col[j])",
        "    ranks = [max(row[i], col[j]) + 1 for (i, j) in group]",
        "    for (i, j), r in zip(group, ranks):",
        "        matrix[i][j] = row[i] = col[j] = r",
        "return matrix",
      ],
      code: `def matrix_rank_transform(matrix):
    m, n = len(matrix), len(matrix[0])
    cells = sorted((matrix[i][j], i, j) for i in range(m) for j in range(n))
    row, col = [0] * m, [0] * n
    k = 0
    while k < len(cells):
        value, group = cells[k][0], []
        while k < len(cells) and cells[k][0] == value:
            group.append(cells[k][1:])
            k += 1
        for _ in range(len(group)):   # spread each component's max
            for i, j in group:
                row[i] = col[j] = max(row[i], col[j])
        ranks = [max(row[i], col[j]) + 1 for i, j in group]
        for (i, j), r in zip(group, ranks):
            matrix[i][j] = row[i] = col[j] = r
    return matrix`,
      steps: [
        {
          title: "Sort the cells by value",
          body:
            "Process values from smallest to largest: by the time a value is ranked, every smaller value in its row or column already has a rank. `row[i]` and `col[j]` remember the best rank seen so far in each row and column.\n\nThe 12 cells sorted: -47, -21, -19, -19, 4, 4, 14, 19, 19, 20, 22, 24.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cells (sorted by value)",
              values: [-47, -21, -19, -19, 4, 4, 14, 19, 19, 20, 22, 24],
              indexLabels: ["(2,1)", "(0,1)", "(1,0)", "(3,0)", "(1,1)", "(3,1)", "(0,2)", "(1,2)", "(3,2)", "(0,0)", "(2,0)", "(2,2)"],
              caption: "the small label under each cell is its (row, col)",
            },
            bestRank("row", [0, 0, 0, 0]),
            bestRank("col", [0, 0, 0]),
          ],
        },
        {
          title: "-47 is alone → rank 1",
          body:
            "The -47 at (2,1) shares no row or column with another -47, so its group is a single cell. Its best neighbours are `row[2] = 0` and `col[1] = 0`, so it gets rank `max(0, 0) + 1 = 1`.\n\nBoth counters are raised to 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [20, -21, 14],
                [-19, 4, 19],
                [22, 1, 24],
                [-19, 4, 19],
              ],
              { "2,1": "found" },
              "ranks written so far",
            ),
            bestRank("row", [0, 0, 1, 0], [2]),
            bestRank("col", [0, 1, 0], [1]),
            { kind: "calc", label: "rank of -47", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "-21 joins column 1 → rank 2",
          body:
            "Next value -21 at (0,1). Column 1 already contains rank 1 (from -47) while row 0 is still 0, so the rank is `max(0, 1) + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [-19, 4, 19],
                [22, 1, 24],
                [-19, 4, 19],
              ],
              { "0,1": "found", "2,1": "muted" },
              "ranks written so far",
            ),
            bestRank("row", [2, 0, 1, 0], [0]),
            bestRank("col", [0, 2, 0], [1]),
            { kind: "calc", label: "rank of -21", left: "max(0, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "The two -19s must agree",
          body:
            "The -19s at (1,0) and (3,0) share column 0, so they are one component and cannot get different ranks. Before ranking, the group spreads its maximum: `row[1] = row[3] = col[0] = max(0, 0, 0) = 0`.\n\nWith one shared maximum both cells get `0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [1, 4, 19],
                [22, 1, 24],
                [1, 4, 19],
              ],
              { "1,0": "found", "3,0": "found" },
              "ranks written so far",
            ),
            bestRank("row", [2, 1, 1, 1], [1, 3]),
            bestRank("col", [1, 2, 0], [0]),
            { kind: "calc", label: "rank of both -19s", left: "max(0, 0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "The two 4s: spread max 2 → rank 3",
          body:
            "The 4s at (1,1) and (3,1) share column 1. Their component touches row 1 and row 3 (both 1) and column 1, which already holds 2 from -21. Spreading the maximum gives 2 everywhere in the component.\n\nSo both 4s get `2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [1, 3, 19],
                [22, 1, 24],
                [1, 3, 19],
              ],
              { "1,1": "found", "3,1": "found" },
              "ranks written so far",
            ),
            bestRank("row", [2, 3, 1, 3], [1, 3]),
            bestRank("col", [1, 3, 0], [1]),
            { kind: "calc", label: "rank of both 4s", left: "max(1, 1, 2)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "14 → rank 3",
          body:
            "14 at (0,2): `row[0] = 2` (from -21) and `col[2] = 0`, so the rank is `max(2, 0) + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [20, 2, 3],
                [1, 3, 19],
                [22, 1, 24],
                [1, 3, 19],
              ],
              { "0,2": "found" },
              "ranks written so far",
            ),
            bestRank("row", [3, 3, 1, 3], [0]),
            bestRank("col", [1, 3, 3], [2]),
            { kind: "calc", label: "rank of 14", left: "max(2, 0)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "The two 19s → rank 4",
          body:
            "The 19s at (1,2) and (3,2) share column 2. Their component sees row 1 = 3, row 3 = 3 and column 2 = 3, so both get `3 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [20, 2, 3],
                [1, 3, 4],
                [22, 1, 24],
                [1, 3, 4],
              ],
              { "1,2": "found", "3,2": "found" },
              "ranks written so far",
            ),
            bestRank("row", [3, 4, 1, 4], [1, 3]),
            bestRank("col", [1, 3, 4], [2]),
            { kind: "calc", label: "rank of both 19s", left: "max(3, 3, 3)", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "20 → rank 4",
          body:
            "20 at (0,0): row 0 is 3 (14) and column 0 is 1 (-19), so `max(3, 1) + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [4, 2, 3],
                [1, 3, 4],
                [22, 1, 24],
                [1, 3, 4],
              ],
              { "0,0": "found" },
              "ranks written so far",
            ),
            bestRank("row", [4, 4, 1, 4], [0]),
            bestRank("col", [4, 3, 4], [0]),
            { kind: "calc", label: "rank of 20", left: "max(3, 1)", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "22 → rank 5",
          body:
            "22 at (2,0): row 2 has 1 (-47), column 0 now has 4 (20), so `max(1, 4) + 1 = 5`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            rankGrid(
              [
                [4, 2, 3],
                [1, 3, 4],
                [5, 1, 24],
                [1, 3, 4],
              ],
              { "2,0": "found" },
              "ranks written so far",
            ),
            bestRank("row", [4, 4, 5, 4], [2]),
            bestRank("col", [5, 3, 4], [0]),
            { kind: "calc", label: "rank of 22", left: "max(1, 4)", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "24 → rank 6, done",
          body:
            "24 at (2,2): row 2 is 5 (22) and column 2 is 4 (19), so `max(5, 4) + 1 = 6`. Every cell is ranked and the matrix is returned.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            rankGrid(finalRanks, { "2,2": "found" }, "every cell ranked"),
            { kind: "calc", label: "rank of 24", left: "max(5, 4)", op: "+", right: "1", result: "6" },
            {
              kind: "answer",
              label: "return",
              value: "[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]",
              sub: "O(m·n·log(m·n) + (m·n)²) time",
            },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-find of equal cells",
      tagline: "Each row and column is a node; equal cells union their row with their column, then the component gets 1 + its best rank.",
      time: "O(m·n·log(m·n) + m·n·α(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "bucket every cell by its value",
        "rank = [0] * (m + n)        # best rank per row / column",
        "for value in sorted(buckets):",
        "    parent = m + n singletons; best = rank copy",
        "    for (i, j) in bucket:",
        "        union(row i, col m + j)",
        "    for (i, j) in bucket:",
        "        r = best[find(i)] + 1",
        "        matrix[i][j] = rank[i] = rank[m + j] = r",
        "return matrix",
      ],
      code: `def matrix_rank_transform(matrix):
    m, n = len(matrix), len(matrix[0])
    buckets = collections.defaultdict(list)
    for i, row in enumerate(matrix):
        for j, v in enumerate(row):
            buckets[v].append((i, j))
    rank = [0] * (m + n)
    for v in sorted(buckets):
        parent = list(range(m + n))
        best = rank[:]
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        for i, j in buckets[v]:
            a, b = find(i), find(m + j)
            if a != b:
                parent[b] = a
                best[a] = max(best[a], best[b])
        for i, j in buckets[v]:
            r = best[find(i)] + 1
            matrix[i][j] = rank[i] = rank[m + j] = r
    return matrix`,
      steps: [
        {
          title: "Bucket the cells, zero the ranks",
          body:
            "Group cells by value - each group is processed as one unit. There are `m + n = 7` nodes: rows 0-3 and columns 0-2 (column j is node `m + j`). `rank[k]` stores the best rank known for that row or column.\n\nEqual values are exactly the cells that may need to share a rank, so they are bucketed together.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "matrix", rows: input },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "-47", value: "(2,1)" },
                { key: "-21", value: "(0,1)" },
                { key: "-19", value: "(1,0), (3,0)" },
                { key: "4", value: "(1,1), (3,1)" },
                { key: "14", value: "(0,2)" },
                { key: "19", value: "(1,2), (3,2)" },
                { key: "20", value: "(0,0)" },
                { key: "22", value: "(2,0)" },
                { key: "24", value: "(2,2)" },
              ],
            },
            { kind: "array", label: "rank", values: [0, 0, 0, 0, 0, 0, 0], indexLabels: nodeLabels },
          ],
        },
        {
          title: "-47: union row 2 with col 1",
          body:
            "For the cell (2,1) merge row 2 and column 1. Both were singletons with rank 0, so the component's best is `max(0, 0) = 0` and the cell gets `0 + 1 = 1`.\n\n`rank` is written for both nodes of the component.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            rankGrid(
              [
                [20, -21, 14],
                [-19, 4, 19],
                [22, 1, 24],
                [-19, 4, 19],
              ],
              { "2,1": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 2", value: "row 2 (root)", state: "found" },
                { key: "col 1", value: "row 2", state: "new" },
              ],
            },
            bestRank("rank", [0, 0, 1, 0, 0, 1, 0], [2, 5]),
            { kind: "calc", label: "rank of -47 = best[root] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "-21: col 1 leads to rank 1",
          body:
            "Cell (0,1) unions row 0 with column 1. Column 1 already carries rank 1 (from -47) and row 0 carries 0, so the component's best is `max(0, 1) = 1`.\n\nThe cell gets `1 + 1 = 2`, and both nodes are written with 2.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [-19, 4, 19],
                [22, 1, 24],
                [-19, 4, 19],
              ],
              { "0,1": "found", "2,1": "muted" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 0", value: "row 0 (root)", state: "found" },
                { key: "col 1", value: "row 0", state: "new" },
              ],
            },
            bestRank("rank", [2, 0, 1, 0, 0, 2, 0], [0, 5]),
            { kind: "calc", label: "rank of -21 = best[root] + 1", left: "max(0, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Two -19s: one component, rank 1",
          body:
            "The -19s at (1,0) and (3,0) share column 0, so the unions row 1-col 0 and row 3-col 0 put all three nodes together. Nothing smaller touches them: the component's best is `max(0, 0, 0) = 0`, so both cells become 1.\n\nThis is the tie rule from the definition, done by merging.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [1, 4, 19],
                [22, 1, 24],
                [1, 4, 19],
              ],
              { "1,0": "found", "3,0": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 3", value: "row 3 (root)", state: "found" },
                { key: "row 1", value: "row 3" },
                { key: "col 0", value: "row 3", state: "new" },
              ],
            },
            bestRank("rank", [2, 1, 1, 1, 1, 2, 0], [1, 3, 4]),
            { kind: "calc", label: "rank of both -19s = best[root] + 1", left: "max(0, 0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Two 4s: the best rank wins",
          body:
            "The 4s at (1,1) and (3,1) share column 1. A fresh union-find is built for every value, so this component is only row 1, row 3 and column 1 - but `rank` remembers the history of smaller values: 1, 1 and 2. The frozen `best` copy keeps those maxima: `max(1, 1, 2) = 2`.\n\nBoth 4s get `2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [20, 2, 14],
                [1, 3, 19],
                [22, 1, 24],
                [1, 3, 19],
              ],
              { "1,1": "found", "3,1": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 3", value: "row 3 (root)", state: "found" },
                { key: "row 1", value: "row 3" },
                { key: "col 1", value: "row 3", state: "new" },
              ],
            },
            bestRank("rank", [2, 3, 1, 3, 1, 3, 0], [1, 3, 5]),
            { kind: "calc", label: "rank of both 4s = best[root] + 1", left: "max(1, 1, 2)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "14 → rank 3",
          body:
            "Cell (0,2) unions row 0 with column 2. The frozen best sees `rank[row 0] = 2` and `rank[col 2] = 0`, so the component gets `max(2, 0) = 2` and the cell gets 3.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [20, 2, 3],
                [1, 3, 19],
                [22, 1, 24],
                [1, 3, 19],
              ],
              { "0,2": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 0", value: "row 0 (root)", state: "found" },
                { key: "col 2", value: "row 0", state: "new" },
              ],
            },
            bestRank("rank", [3, 3, 1, 3, 1, 3, 3], [0, 6]),
            { kind: "calc", label: "rank of 14 = best[root] + 1", left: "max(2, 0)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Two 19s → rank 4",
          body:
            "The 19s at (1,2) and (3,2) share column 2. After the unions one component holds row 1, row 3 and column 2, whose best ranks are 3, 3 and 3 - so both cells get `3 + 1 = 4`.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [20, 2, 3],
                [1, 3, 4],
                [22, 1, 24],
                [1, 3, 4],
              ],
              { "1,2": "found", "3,2": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 3", value: "row 3 (root)", state: "found" },
                { key: "row 1", value: "row 3" },
                { key: "col 2", value: "row 3", state: "new" },
              ],
            },
            bestRank("rank", [3, 4, 1, 4, 1, 3, 4], [1, 3, 6]),
            { kind: "calc", label: "rank of both 19s = best[root] + 1", left: "max(3, 3, 3)", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "20 → rank 4",
          body:
            "Cell (0,0) unions row 0 with column 0: `max(rank[row 0] = 3, rank[col 0] = 1) = 3`, so 20 gets 4.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [4, 2, 3],
                [1, 3, 4],
                [22, 1, 24],
                [1, 3, 4],
              ],
              { "0,0": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 0", value: "row 0 (root)", state: "found" },
                { key: "col 0", value: "row 0", state: "new" },
              ],
            },
            bestRank("rank", [4, 4, 1, 4, 4, 3, 4], [0, 4]),
            { kind: "calc", label: "rank of 20 = best[root] + 1", left: "max(3, 1)", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "22 → rank 5",
          body:
            "Cell (2,0) unions row 2 with column 0: `max(rank[row 2] = 1, rank[col 0] = 4) = 4`, so 22 gets 5.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            rankGrid(
              [
                [4, 2, 3],
                [1, 3, 4],
                [5, 1, 24],
                [1, 3, 4],
              ],
              { "2,0": "found" },
              "ranks written so far",
            ),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 2", value: "row 2 (root)", state: "found" },
                { key: "col 0", value: "row 2", state: "new" },
              ],
            },
            bestRank("rank", [4, 4, 5, 4, 5, 3, 4], [2, 4]),
            { kind: "calc", label: "rank of 22 = best[root] + 1", left: "max(1, 4)", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "24 → rank 6, done",
          body:
            "Cell (2,2) unions row 2 with column 2: `max(rank[row 2] = 5, rank[col 2] = 4) = 5`, so 24 gets 6 - the largest rank.\n\nEvery value group has been processed, and each union only touched rows and columns, never individual cells.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            rankGrid(finalRanks, { "2,2": "found" }, "every cell ranked"),
            {
              kind: "hash",
              label: "find(node)",
              entries: [
                { key: "row 2", value: "row 2 (root)", state: "found" },
                { key: "col 2", value: "row 2", state: "new" },
              ],
            },
            bestRank("rank", [4, 4, 6, 4, 5, 3, 6], [2, 6]),
            { kind: "calc", label: "rank of 24 = best[root] + 1", left: "max(5, 4)", op: "+", right: "1", result: "6" },
            {
              kind: "answer",
              label: "return",
              value: "[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]",
              sub: "O(m·n·log(m·n) + m·n·α(m·n)) time",
            },
          ],
        },
      ],
    },
  ],
};
