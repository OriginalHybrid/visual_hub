import type { Lesson } from "../../lib/types";

export const diagonalTraverseII: Lesson = {
  question: 1424,
  statement:
    "Given a 2D integer array `nums` whose rows may have different lengths, return all of its elements in diagonal order: diagonals run from bottom-left to top-right and are visited starting at the top-left cell, moving down-right.",
  example: {
    input: "nums = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "[1,4,2,7,5,3,8,6,9]",
    explanation:
      "Diagonal 0: 1 · diagonal 1: 4, 2 · diagonal 2: 7, 5, 3 · diagonal 3: 8, 6 · diagonal 4: 9.",
  },
  tags: ["Array", "Matrix", "Sorting"],
  approaches: [
    {
      id: "sort-by-diagonal",
      name: "Sort every cell",
      tagline: "Give each cell a key (diagonal, row descending), sort all of them, then read the values off.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "cells = []",
        "for r, row in enumerate(nums):",
        "    for c, val in enumerate(row):",
        "        cells.append((r + c, -r, val))",
        "cells.sort()",
        "return [val for _, _, val in cells]",
      ],
      code: `def find_diagonal_order(nums):
    cells = []
    for r, row in enumerate(nums):
        for c, val in enumerate(row):
            cells.append((r + c, -r, val))
    cells.sort()
    return [val for _, _, val in cells]`,
      steps: [
        {
          title: "Diagonal id = r + c",
          body:
            "Every cell belongs to exactly one diagonal, and its id is just `r + c`: the top-left cell is diagonal 0, its down and right neighbours are both diagonal 1, and so on.\n\nWithin one diagonal we must read **bottom-left first**, which means **largest row first** - so the sort key is `(r + c, -r, val)`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why −r?",
            text: "Sorting by −r puts the biggest row first inside each diagonal - exactly the bottom-left → top-right order the problem asks for.",
          },
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "active",
                "1,0": "active",
                "0,2": "compare",
                "1,1": "compare",
                "2,0": "compare",
                "1,2": "visited",
                "2,1": "visited",
                "2,2": "muted",
              },
              caption: "same state = same diagonal · 0 → 4",
            },
            {
              kind: "vars",
              items: [
                { name: "r + c", value: "diagonal id" },
                { name: "key", value: "(r + c, −r, val)" },
              ],
            },
          ],
        },
        {
          title: "Row 0 → three tuples",
          body:
            "Scan the first row left to right and turn each cell into a tuple: `(0, 0, 1)`, `(1, 0, 2)`, `(2, 0, 3)`.\n\nThe middle number is `-r`, and r is 0 here, so it stays 0 for the whole row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "array",
              label: "cells",
              values: ["(0,0,1)", "(1,0,2)", "(2,0,3)"],
            },
          ],
        },
        {
          title: "Row 1 → middle value −1",
          body:
            "Next row: `(1, -1, 4)`, `(2, -1, 5)`, `(3, -1, 6)`.\n\nBecause −1 < 0, these tuples sort **before** row 0's tuples whenever they share a diagonal - the lower cell wins, as required.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "active", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "array",
              label: "cells",
              values: ["(0,0,1)", "(1,0,2)", "(2,0,3)", "(1,-1,4)", "(2,-1,5)", "(3,-1,6)"],
              caption: "the middle slot is −r",
            },
          ],
        },
        {
          title: "Row 2 → all nine cells",
          body:
            "The last row adds `(2, -2, 7)`, `(3, -2, 8)`, `(4, -2, 9)`. Nine tuples for nine cells.\n\nThe third slot is the actual value; the first two slots exist only to be sorted by.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "active" },
            },
            {
              kind: "array",
              label: "cells",
              values: ["(0,0,1)", "(1,0,2)", "(2,0,3)", "(1,-1,4)", "(2,-1,5)", "(3,-1,6)", "(2,-2,7)", "(3,-2,8)", "(4,-2,9)"],
            },
          ],
        },
        {
          title: "Sort: diagonal, then row",
          body:
            "Tuple comparison is lexicographic: first by `r + c`, then by `-r`. All of diagonal 1 comes before diagonal 2, and inside a diagonal −1 beats 0, so `(1,-1,4)` lands before `(1,0,2)`.\n\nThe sorted list is already the output order, with the values still attached.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted cells",
              values: ["(0,0,1)", "(1,-1,4)", "(1,0,2)", "(2,-2,7)", "(2,-1,5)", "(2,0,3)", "(3,-2,8)", "(3,-1,6)", "(4,-2,9)"],
              states: { 0: "found", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare", 6: "visited", 7: "visited", 8: "muted" },
              caption: "diagonals 0 · 1 · 2 · 3 · 4",
            },
            {
              kind: "vars",
              items: [
                { name: "diagonals", value: "5" },
                { name: "cells", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Read off the values",
          body:
            "Keep only the third element of each tuple: `[1, 4, 2, 7, 5, 3, 8, 6, 9]`.\n\nCorrect - but we sorted everything: O(N log N) time and O(N) extra space, where N is the number of cells.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "0,2": "found", "1,1": "found", "2,0": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
              caption: "read diagonals 0 → 4, bottom-left first",
            },
            { kind: "answer", label: "return", value: "[1, 4, 2, 7, 5, 3, 8, 6, 9]" },
          ],
        },
      ],
    },
    {
      id: "bucket-by-diagonal",
      name: "Bucket by diagonal",
      tagline: "Drop each value straight into its diagonal's bucket while scanning, then reverse each bucket.",
      time: "O(N)",
      space: "O(N)",
      pseudocode: [
        "groups = []                  # groups[d] = diagonal d, in row order",
        "for r, row in enumerate(nums):",
        "    for c, val in enumerate(row):",
        "        if len(groups) <= r + c:",
        "            groups.append([])",
        "        groups[r + c].append(val)",
        "return [v for g in groups for v in reversed(g)]",
      ],
      code: `def find_diagonal_order(nums):
    groups = []
    for r, row in enumerate(nums):
        for c, val in enumerate(row):
            if len(groups) <= r + c:
                groups.append([])
            groups[r + c].append(val)
    return [v for group in groups for v in reversed(group)]`,
      steps: [
        {
          title: "One bucket per diagonal",
          body:
            "Instead of sorting, place each value directly into its diagonal's bucket: `groups[r + c].append(val)`.\n\nRows are scanned top to bottom, so every bucket fills in **top-right → bottom-left** order - the exact reverse of what we need. That is why the final flatten reverses each bucket.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "no buckets yet" },
          ],
        },
        {
          title: "First cell needs bucket 0",
          body:
            "`r + c = 0`, but nothing exists yet: `len(groups) = 0`, and `0 <= 0` is true, so the `if` creates an empty bucket. Only then does `groups[0].append(1)` run.\n\nEvery time a cell lands on a diagonal we have never seen, the list grows by exactly one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "hash", label: "groups", entries: [{ key: "0", value: "[1]", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "r + c", value: "0" },
                { name: "len(groups)", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "Row 0 fills buckets 0, 1, 2",
          body:
            "`(0,1)` needs bucket 1 and `(0,2)` needs bucket 2 - each is created on demand, then the value is appended.\n\nAfter row 0 there are three buckets of one value each.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "[1]", state: "new" },
                { key: "1", value: "[2]", state: "new" },
                { key: "2", value: "[3]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "3" }] },
          ],
        },
        {
          title: "(1,0): 4 joins bucket 1",
          body:
            "The new cell `(1,0)` has `r + c = 1`. Bucket 1 already exists (`len(groups) = 3 > 1`), so nothing is created - just `groups[1].append(4)`.\n\nBucket 1 now reads `[2, 4]`: the upper cell first, the lower cell second.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "active", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "[1]", state: "muted" },
                { key: "1", value: "[2, 4]", state: "active" },
                { key: "2", value: "[3]", state: "muted" },
              ],
            },
            { kind: "calc", label: "diagonal", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Finish row 1: buckets 2 and 3",
          body:
            "`(1,1)` appends 5 to bucket 2 → `[3, 5]`. `(1,2)` has key 3, which does not exist yet, so bucket 3 is created → `[6]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "visited", "1,1": "visited", "1,2": "active", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "[1]", state: "muted" },
                { key: "1", value: "[2, 4]", state: "muted" },
                { key: "2", value: "[3, 5]", state: "active" },
                { key: "3", value: "[6]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "4" }] },
          ],
        },
        {
          title: "Row 2 completes all buckets",
          body:
            "`(2,0)` → bucket 2 becomes `[3, 5, 7]`; `(2,1)` → bucket 3 becomes `[6, 8]`; `(2,2)` has key 4, a brand-new bucket → `[9]`.\n\nEvery cell now lives in exactly one bucket, each in top-right → bottom-left order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "visited", "2,1": "visited", "2,2": "active" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "[1]", state: "muted" },
                { key: "1", value: "[2, 4]", state: "muted" },
                { key: "2", value: "[3, 5, 7]", state: "active" },
                { key: "3", value: "[6, 8]", state: "active" },
                { key: "4", value: "[9]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "5" }] },
          ],
        },
        {
          title: "Reverse each bucket, then flatten",
          body:
            "Each bucket was filled from the top-right corner downwards, so reversing gives bottom-left → top-right. Concatenating the reversed buckets in diagonal order produces the answer.\n\nNo sorting: every value was placed once, so this is O(N) time and O(N) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "reversed buckets",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "4, 2", state: "found" },
                { key: "2", value: "7, 5, 3", state: "found" },
                { key: "3", value: "8, 6", state: "found" },
                { key: "4", value: "9", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [1, 4, 2, 7, 5, 3, 8, 6, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 4, 2, 7, 5, 3, 8, 6, 9]" },
          ],
        },
      ],
    },
    {
      id: "bfs-wavefront",
      name: "BFS wavefront",
      tagline: "Walk the diagonals as a moving frontier: each cell's right neighbour is the next cell up on the next diagonal.",
      time: "O(m·n)",
      space: "O(m)",
      pseudocode: [
        "result, queue = [], deque()",
        "for d in range(len(nums) + max(map(len, nums)) - 1):",
        "    next_queue = deque()",
        "    if d < len(nums):",
        "        queue.appendleft((d, 0))          # bottom cell of the new diagonal",
        "    for r, c in queue:                    # bottom-left → top-right",
        "        result.append(nums[r][c])",
        "        if c + 1 < len(nums[r]):",
        "            next_queue.append((r, c + 1))",
        "    queue = next_queue",
        "return result",
      ],
      code: `from collections import deque
def find_diagonal_order(nums):
    result, queue = [], deque()
    for d in range(len(nums) + max(map(len, nums)) - 1):
        next_queue = deque()
        if d < len(nums):
            queue.appendleft((d, 0))
        for r, c in queue:
            result.append(nums[r][c])
            if c + 1 < len(nums[r]):
                next_queue.append((r, c + 1))
        queue = next_queue
    return result`,
      steps: [
        {
          title: "A moving wavefront of diagonals",
          body:
            "Process one diagonal at a time. The queue holds the current diagonal in bottom-left → top-right order; walking it, each cell's right neighbour `(r, c + 1)` belongs to the **next** diagonal, so it is queued.\n\nWhen a new diagonal starts, its bottom cell `(d, 0)` is pushed on the **front** - it has the largest row and must be read first.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "diagonals", value: "3 + 3 − 1 = 5" },
                { name: "queue", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "d = 0: push (0,0) on the front",
          body:
            "`d = 0 < 3`, so the cell `(0, 0)` enters. The queue was empty, so front and back are the same cell.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "array", label: "queue (front → back)", values: ["(0,0)"] },
          ],
        },
        {
          title: "d = 0 emits 1, queues (0,1)",
          body:
            "Take the cell: `nums[0][0] = 1`. Its right neighbour `(0, 1)` exists, so it is appended to the next queue.\n\nThe queue for `d = 1` now holds just `(0,1)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "active", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "array", label: "queue", values: ["(0,0)"], caption: "processed; (0,1) was queued for d = 1" },
            { kind: "array", label: "result", values: [1] },
          ],
        },
        {
          title: "d = 1: prepend (1,0) at the bottom",
          body:
            "Now `d = 1 < 3`: push `(1, 0)` on the **front**. It is the bottom cell of diagonal 1, so it must be read before the already-queued `(0,1)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "active", "0,2": "muted", "1,0": "active", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "array", label: "queue (front → back)", values: ["(1,0)", "(0,1)"], caption: "front → back = bottom → top" },
          ],
        },
        {
          title: "d = 1 emits 4, then 2",
          body:
            "Pop from the front: `nums[1][0] = 4`, then `nums[0][1] = 2`. The right neighbours `(1,1)` and `(0,2)` are queued for `d = 2`, in that order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active", "1,0": "visited", "1,1": "active", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            { kind: "array", label: "queue", values: ["(1,0)", "(0,1)"], caption: "processed; next holds (1,1), (0,2)" },
            { kind: "array", label: "result", values: [1, 4, 2] },
          ],
        },
        {
          title: "d = 2: prepend (2,0), emit 7, 5, 3",
          body:
            "`(2,0)` joins the front → queue `[(2,0), (1,1), (0,2)]`. Emit 7, 5, 3; the right neighbours `(2,1)` and `(1,2)` form the next diagonal.\n\nNotice the pattern: every cell is queued exactly once and emitted exactly once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "active", "2,0": "visited", "2,1": "active", "2,2": "muted" },
            },
            { kind: "array", label: "queue (front → back)", values: ["(2,0)", "(1,1)", "(0,2)"] },
            { kind: "array", label: "result", values: [1, 4, 2, 7, 5, 3] },
          ],
        },
        {
          title: "d = 3: nothing to prepend",
          body:
            "`d = 3` is not `< len(nums)`, so no new bottom cell exists - the queue already holds the whole diagonal: `(2,1)` and `(1,2)`. Emit 8 and 6.\n\nOnly `(2,2)` is queued for the last diagonal.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "active" },
            },
            { kind: "array", label: "queue (front → back)", values: ["(2,1)", "(1,2)"] },
            { kind: "array", label: "result", values: [1, 4, 2, 7, 5, 3, 8, 6] },
          ],
        },
        {
          title: "d = 4: emit 9 - done",
          body:
            "The final diagonal is the single cell `(2,2)`: emit 9, and it has no right neighbour, so the next queue stays empty and the loop ends.\n\nEach cell entered one queue and left it once: O(m·n) time, and at most m cells are queued at a time - O(m) space, better than the buckets.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "found" },
            },
            { kind: "array", label: "queue (front → back)", values: ["(2,2)"] },
            { kind: "array", label: "result", values: [1, 4, 2, 7, 5, 3, 8, 6, 9] },
            { kind: "answer", label: "return", value: "[1, 4, 2, 7, 5, 3, 8, 6, 9]", sub: "O(m·n) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
