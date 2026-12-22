import type { Lesson } from "../../lib/types";

export const shift2DGrid: Lesson = {
  question: 1260,
  statement:
    "Given an `m × n` grid and an integer `k`, shift the grid `k` times. One shift moves every element one cell to the right: the last element of a row wraps to the first cell of the next row, and the bottom-right element wraps to the top-left. Return the grid after `k` shifts.",
  example: {
    input: "grid = [[1,2,3],[4,5,6],[7,8,9]], k = 1",
    output: "[[9,1,2],[3,4,5],[6,7,8]]",
    explanation: "9 wraps from the bottom-right corner to the top-left, and every other value moves one cell to the right.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate each shift",
      tagline: "Flatten the grid and do exactly what the statement says: move everything right, wrap the last one, k times.",
      time: "O(m · n · k)",
      space: "O(m · n)",
      pseudocode: [
        "flat = all cells of grid, row by row",
        "N = m * n",
        "repeat k % N times:",
        "    last = flat[N - 1]",
        "    for i from N - 1 down to 1:",
        "        flat[i] = flat[i - 1]",
        "    flat[0] = last",
        "return flat regrouped into m rows of n",
      ],
      code: `def shift_grid(grid, k):
    m, n = len(grid), len(grid[0])
    flat = [v for row in grid for v in row]
    N = m * n
    for _ in range(k % N):
        last = flat[-1]
        for i in range(N - 1, 0, -1):
            flat[i] = flat[i - 1]
        flat[0] = last
    return [flat[r * n:(r + 1) * n] for r in range(m)]`,
      steps: [
        {
          title: "Flatten the grid",
          body:
            "Read row by row and the grid becomes one list of 9 values. A right shift in the grid is exactly a right shift in this list, because `grid[r][c]` lives at `flat[r·n + c]`.\n\nWrapping from the end of a row to the start of the next is just continuing along the list - and the bottom-right cell is the list's last element.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            { kind: "array", label: "flat", values: [1, 2, 3, 4, 5, 6, 7, 8, 9], indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "k % N = 1 shift to do",
          body:
            "`k` can be huge, but `N = 9` shifts bring the grid back to itself, so only `k % N` shifts matter. Here `1 % 9 = 1` - one real shift.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "flat", values: [1, 2, 3, 4, 5, 6, 7, 8, 9], indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
            { kind: "calc", label: "shifts = k % N", left: "1", op: "%", right: "9", result: "1" },
            { kind: "vars", items: [{ name: "N", value: "9" }] },
          ],
        },
        {
          title: "Save the last element: 9",
          body:
            "The element that falls off the end wraps to the front, so remember it **before** anything moves: `last = flat[8] = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 8: "active" },
              pointers: [{ name: "last", index: 8 }],
            },
            { kind: "vars", items: [{ name: "last", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Slide everything right",
          body:
            "Copy from the back so no source is overwritten before it is read: `flat[8] = flat[7] = 8`, `flat[7] = flat[6] = 7`, ... , `flat[2] = flat[1] = 2`, `flat[1] = flat[0] = 1`.\n\nThat is 8 copies - the whole computation. Index 0 is now free for the saved value.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "compare", 8: "active" },
              window: { from: 0, to: 7 },
              caption: "sources 0..7 → destinations 1..8",
            },
            { kind: "vars", items: [{ name: "copies", value: "8" }, { name: "last", value: "9" }] },
          ],
        },
        {
          title: "Place 9 at the front",
          body:
            "`flat[0] = last = 9` finishes the shift: `[9,1,2,3,4,5,6,7,8]`. One more shift would repeat the same moves.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [9, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found" },
              pointers: [{ name: "last", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Regroup into 3 rows",
          body:
            "Slice the list back into rows of `n = 3`: `[9,1,2]`, `[3,4,5]`, `[6,7,8]`. Doing this for every shift is O(m·n) work per shift - correct, but it repeats the whole grid `k` times.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "result", rows: [[9, 1, 2], [3, 4, 5], [6, 7, 8]] },
            { kind: "answer", label: "return", value: "[[9,1,2],[3,4,5],[6,7,8]]", sub: "one shift done · O(m·n·k) time" },
          ],
        },
      ],
    },
    {
      id: "flat-index",
      name: "Flat index shift",
      tagline: "One pass: the element at flat index i belongs at (i + k) % N - compute the destination, then write it.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "N = m * n",
        "new = empty m x n grid",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        idx = r * n + c",
        "        dest = (idx + k) % N",
        "        new[dest // n][dest % n] = grid[r][c]",
        "return new",
      ],
      code: `def shift_grid(grid, k):
    m, n = len(grid), len(grid[0])
    N = m * n
    new = [[0] * n for _ in range(m)]
    for r in range(m):
        for c in range(n):
            idx = r * n + c
            dest = (idx + k) % N
            new[dest // n][dest % n] = grid[r][c]
    return new`,
      steps: [
        {
          title: "Every cell has a flat index",
          body:
            "Instead of shifting values around, give every cell its flat index `idx = r·n + c` and ask: where does it end up? After `k` shifts its index is `(idx + k) % N`.\n\nSo each element can be written **directly** into its final cell - no repeated shifting.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            { kind: "matrix", label: "idx = r·n + c", rows: [[0, 1, 2], [3, 4, 5], [6, 7, 8]] },
            { kind: "vars", items: [{ name: "N", value: "9" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "1 at (0,0): idx 0 → dest 1",
          body:
            "For `grid[0][0] = 1`: `idx = 0·3 + 0 = 0`, then `dest = (0 + 1) % 9 = 1`. Compute both before placing anything.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "idx = r·n + c", left: "0 · 3", op: "+", right: "0", result: "0" },
            { kind: "calc", label: "idx + k", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "dest = (idx + k) % N", left: "1", op: "%", right: "9", result: "1" },
          ],
        },
        {
          title: "Place 1 at new[0][1]",
          body:
            "Turn the destination back into coordinates: `row = 1 // 3 = 0`, `col = 1 % 3 = 1`. Write `new[0][1] = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found" } },
            { kind: "matrix", label: "new", rows: [[0, 1, 0], [0, 0, 0], [0, 0, 0]], states: { "0,1": "found" } },
            { kind: "vars", items: [{ name: "row", value: "1 // 3 = 0" }, { name: "col", value: "1 % 3 = 1" }] },
          ],
        },
        {
          title: "3 at (0,2): idx 2 → dest 3",
          body:
            "Next cell `grid[0][2] = 3`: `idx = 0·3 + 2 = 2`, `dest = (2 + 1) % 9 = 3`. This is the element at the end of row 0 - its destination index 3 starts the next row.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "muted", "0,2": "active" },
            },
            { kind: "calc", label: "idx = r·n + c", left: "0 · 3", op: "+", right: "2", result: "2" },
            { kind: "calc", label: "idx + k", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "dest = (idx + k) % N", left: "3", op: "%", right: "9", result: "3" },
          ],
        },
        {
          title: "Place 3 at new[1][0]",
          body:
            "`row = 3 // 3 = 1`, `col = 3 % 3 = 0` - the value wraps from the end of row 0 to the start of row 1, exactly like the statement says.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,2": "found" } },
            { kind: "matrix", label: "new", rows: [[0, 1, 0], [3, 0, 0], [0, 0, 0]], states: { "1,0": "found" } },
            { kind: "vars", items: [{ name: "row", value: "3 // 3 = 1" }, { name: "col", value: "3 % 3 = 0" }] },
          ],
        },
        {
          title: "9 at (2,2): idx 8 → dest 0",
          body:
            "The last cell `grid[2][2] = 9`: `idx = 2·3 + 2 = 8`, `dest = (8 + 1) % 9 = 0`. The modulo is what makes the bottom-right element wrap all the way to the top-left.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "muted", "0,2": "muted", "2,2": "active" },
            },
            { kind: "calc", label: "idx = r·n + c", left: "2 · 3", op: "+", right: "2", result: "8" },
            { kind: "calc", label: "idx + k", left: "8", op: "+", right: "1", result: "9" },
            { kind: "calc", label: "dest = (idx + k) % N", left: "9", op: "%", right: "9", result: "0" },
          ],
        },
        {
          title: "Place 9 at new[0][0]",
          body: "`row = 0 // 3 = 0`, `col = 0 % 3 = 0`. The wrap-around is complete.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "2,2": "found" } },
            { kind: "matrix", label: "new", rows: [[9, 1, 0], [3, 0, 0], [0, 0, 0]], states: { "0,0": "found" } },
          ],
        },
        {
          title: "Every cell placed exactly once",
          body:
            "The remaining cells follow the same rule, e.g. `5` at (1,1): `idx = 4`, `dest = 5` → `new[1][2]`. Each element is written once, so the whole grid is rebuilt in a single O(m·n) pass.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "new", rows: [[9, 1, 2], [3, 4, 5], [6, 7, 8]] },
            { kind: "answer", label: "return", value: "[[9,1,2],[3,4,5],[6,7,8]]", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "triple-reverse",
      name: "Triple reverse in place",
      tagline: "Reverse the whole list, then reverse each of the two blocks - the rotation appears with O(1) extra space.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "flat = all cells row by row",
        "N = m * n",
        "k %= N",
        "reverse flat[0..N-1]",
        "reverse flat[0..k-1]",
        "reverse flat[k..N-1]",
        "return flat regrouped into rows",
      ],
      code: `def shift_grid(grid, k):
    m, n = len(grid), len(grid[0])
    flat = [v for row in grid for v in row]
    N = m * n
    k %= N

    def reverse(lo, hi):
        while lo < hi:
            flat[lo], flat[hi] = flat[hi], flat[lo]
            lo, hi = lo + 1, hi - 1

    reverse(0, N - 1)
    reverse(0, k - 1)
    reverse(k, N - 1)
    return [flat[r * n:(r + 1) * n] for r in range(m)]`,
      steps: [
        {
          title: "Rotate = reverse, then fix the blocks",
          body:
            "Reversing the whole list brings the last `k` elements - exactly the ones that wrap around - to the front, but in reverse order. Reversing each of the two blocks afterwards restores their internal order.\n\nFor `k = 1`: `[1..9]` → reverse all → `[9,8,...,1]` → reverse `[9]` (no-op) → reverse the rest → `[9,1,2,...,8]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "flat", values: [1, 2, 3, 4, 5, 6, 7, 8, 9], indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
            { kind: "vars", items: [{ name: "N", value: "9" }, { name: "k % N", value: "1" }] },
          ],
        },
        {
          title: "Reverse all 9 positions",
          body:
            "Swap from the ends inward: `0↔8`, `1↔7`, `2↔6`, `3↔5`; the middle `4` stays. That is `⌊9 / 2⌋ = 4` swaps to perform - computed here, applied next.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 8, tone: "mint" }],
              connectors: [{ from: 0, to: 8, label: "swap", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "⌊9/2⌋ = 4" }] },
          ],
        },
        {
          title: "After the full reverse",
          body:
            "The list is now `[9,8,7,6,5,4,3,2,1]`. The `k = 1` element that must move to the front sits at position 0 - but the rest of the wrapped block is also backwards, which is why block 2 needs its own reverse.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [9, 8, 7, 6, 5, 4, 3, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found" },
              window: { from: 1, to: 8 },
              caption: "front block [9] is already final · tail still reversed",
            },
          ],
        },
        {
          title: "Reverse the first k = 1 block",
          body:
            "`reverse(0, 0)`: `lo = hi = 0`, so the `while lo < hi` loop never runs - a single element is already reversed. No-op.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [9, 8, 7, 6, 5, 4, 3, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "0" }, { name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Reverse positions 1..8",
          body:
            "Now the tail: swap `1↔8`, `2↔7`, `3↔6`, `4↔5` - 4 swaps, figured out before doing them. Position 1 holds 8 and position 8 holds 1, position 2 holds 7 and 7 holds 2, and so on, so afterwards the tail reads `1,2,3,4,5,6,7,8`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [9, 8, 7, 6, 5, 4, 3, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 1: "active", 8: "compare" },
              pointers: [{ name: "lo", index: 1 }, { name: "hi", index: 8, tone: "mint" }],
              connectors: [{ from: 1, to: 8, label: "8 ↔ 1", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "swaps left", value: "4" }] },
          ],
        },
        {
          title: "Flat is now [9,1,2,3,4,5,6,7,8]",
          body:
            "Every element sits at `(old index + 1) % 9` - the same rotation the other approaches compute, done here with only a pair of temporary variables.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [9, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Regroup into the grid",
          body:
            "Slice into rows of 3 again: the final grid. Three reverses, no extra list, O(m·n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "result", rows: [[9, 1, 2], [3, 4, 5], [6, 7, 8]] },
            { kind: "answer", label: "return", value: "[[9,1,2],[3,4,5],[6,7,8]]", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
