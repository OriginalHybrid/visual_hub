import type { Lesson } from "../../lib/types";

export const convert1DArrayInto2DArray: Lesson = {
  question: 2022,
  statement:
    "You are given a 0-indexed 1D integer array `original`, plus two integers `m` and `n`. Cut `original` into `m` rows of `n` consecutive elements: indices `0..n-1` become the first row, `n..2n-1` the second, and so on. Return the resulting `m × n` 2D array, or `[]` if `len(original) != m * n`.",
  example: {
    input: "original = [1, 2, 3, 4], m = 2, n = 2",
    output: "[[1, 2], [3, 4]]",
    explanation: "The first n = 2 elements form row 0, the next 2 form row 1.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "nested-loops",
      name: "Nested loops",
      tagline: "Allocate an m × n grid, then copy each element into its exact cell.",
      time: "O(m·n)",
      space: "O(m·n) output",
      pseudocode: [
        "if len(original) != m * n:",
        "    return []",
        "grid = [[0] * n for _ in range(m)]",
        "for r in range(m):",
        "    for c in range(n):",
        "        grid[r][c] = original[r * n + c]",
        "return grid",
      ],
      code: `def construct_2d_array(original, m, n):
    if len(original) != m * n:
        return []
    grid = [[0] * n for _ in range(m)]
    for r in range(m):
        for c in range(n):
            grid[r][c] = original[r * n + c]
    return grid`,
      steps: [
        {
          title: "Does 4 fit in a 2 × 2 grid?",
          body:
            "The grid has `m * n` cells, so `original` must hold exactly that many elements. Compute the product first: `2 × 2 = 4`, and `len(original) = 4` - they agree.\n\nIf they disagreed we would return `[]` on line 3 and stop: a 3-element array simply cannot fill a 2 × 2 grid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "cells in the grid",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "equals len(original) = 4",
            },
            { kind: "array", label: "original", values: [1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "2" },
                { name: "len(original)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Allocate a 2 × 2 grid of zeros",
          body:
            "`[[0] * n for _ in range(m)]` builds `m` separate rows, each holding `n` zeros. Nothing has been copied yet - this is just the empty canvas.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0],
                [0, 0],
              ],
              caption: "2 rows × 2 columns, all zeros",
            },
          ],
        },
        {
          title: "r = 0, c = 0 → copy original[0]",
          body:
            "The flat index of cell `(r, c)` is `r * n + c`. For `(0, 0)` that is `0 * 2 + 0 = 0`, so `grid[0][0] = original[0] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "index", index: 0 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
                { name: "r * n + c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "c = 1 → copy original[1]",
          body:
            "Same row, next column: `0 * 2 + 1 = 1`, so `grid[0][1] = original[1] = 2`.\n\nRow 0 is now complete.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [0, 0],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "1" },
                { name: "r * n + c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 1, c = 0 → copy original[2]",
          body:
            "The inner loop finished, so `r` advances to 1. The flat index starts a new block: `1 * 2 + 0 = 2`, copying `original[2] = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "c", value: "0" },
                { name: "r * n + c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last cell: original[3] = 4",
          body:
            "`1 * 2 + 1 = 3`, so `grid[1][1] = 4`. Every element has been placed exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "index", index: 3 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "c", value: "1" },
                { name: "r * n + c", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "Both loops are done, so return `grid`. Each element was visited once: `O(m * n)` time.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "[[1, 2], [3, 4]]", sub: "m × n = 2 × 2" },
          ],
        },
      ],
    },
    {
      id: "slice-loop",
      name: "Slice in a loop",
      tagline: "Take n elements at a time with a moving index - no per-cell indexing.",
      time: "O(m·n)",
      space: "O(m·n) output",
      pseudocode: [
        "if len(original) != m * n:",
        "    return []",
        "grid = []",
        "i = 0",
        "while i < len(original):",
        "    grid.append(original[i:i + n])",
        "    i += n",
        "return grid",
      ],
      code: `def construct_2d_array(original, m, n):
    if len(original) != m * n:
        return []
    grid = []
    i = 0
    while i < len(original):
        grid.append(original[i:i + n])
        i += n
    return grid`,
      steps: [
        {
          title: "Same guard: 4 == 2 × 2",
          body:
            "The length check comes first here too. `2 × 2 = 4` matches `len(original)`, so the slices will line up perfectly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "len(original) = 4",
            },
            { kind: "array", label: "original", values: [1, 2, 3, 4] },
          ],
        },
        {
          title: "Start: empty grid, cursor at 0",
          body:
            "`grid` collects the rows and `i` marks where the next row begins. Initially both are empty/zero.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "grid", value: "[]" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 → slice original[0:2]",
          body:
            "One slice grabs a whole row: `original[0:2] = [1, 2]`. The highlighted pair on the array is exactly what the slice will contain.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "i + n", value: "2" },
                { name: "slice", value: "[1, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append → grid = [[1, 2]]",
          body:
            "The slice is appended as one row. Notice we never touched `original[0]` or `original[1]` individually.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2]],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "rows", value: "1" }] },
          ],
        },
        {
          title: "Advance: i = 0 + 2 = 2",
          body:
            "Move the cursor by `n` so the next slice starts right after this row: `0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 2 → slice original[2:4]",
          body:
            "The while condition `2 < 4` holds, so take the next chunk: `original[2:4] = [3, 4]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "i + n", value: "4" },
                { name: "slice", value: "[3, 4]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append → grid = [[1, 2], [3, 4]]",
          body: "Second row stored. The grid now holds all four elements.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "i = 2 + 2 = 4 → loop ends",
          body:
            "The cursor reaches the end of the array, so `4 < 4` is false and the while loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "while condition",
              left: "4",
              op: "<",
              right: "4",
              result: "false",
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "len(original)", value: "4" }] },
          ],
        },
        {
          title: "Return grid",
          body: "Return the collected rows: `[[1, 2], [3, 4]]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
            },
            { kind: "answer", label: "return", value: "[[1, 2], [3, 4]]", sub: "two slices of length n" },
          ],
        },
      ],
    },
    {
      id: "slice-comprehension",
      name: "Slice comprehension",
      tagline: "One expression: a slice for every start in range(0, len, n).",
      time: "O(m·n)",
      space: "O(m·n) output",
      pseudocode: [
        "if len(original) != m * n:",
        "    return []",
        "return [original[i:i + n] for i in range(0, len(original), n)]",
      ],
      code: `def construct_2d_array(original, m, n):
    if len(original) != m * n:
        return []
    return [original[i:i + n] for i in range(0, len(original), n)]`,
      steps: [
        {
          title: "Guard first: 2 × 2 = 4",
          body:
            "If the element count does not match the grid size, the comprehension would produce the wrong shape - so the check returns `[]` before any slicing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "len(original) = 4",
            },
            { kind: "array", label: "original", values: [1, 2, 3, 4] },
          ],
        },
        {
          title: "The range visits 0 and 2",
          body:
            "`range(0, 4, 2)` starts at 0, steps by `n = 2`, and stops before 4: it yields `0` and `2`. Exactly `m = 2` starts, one per row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "range(0, 4, 2)", value: "0, 2" }, { name: "rows", value: "2" }] },
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              caption: "each start i covers the next n = 2 cells",
            },
          ],
        },
        {
          title: "i = 0 → [1, 2]",
          body:
            "The first slice `original[0:2]` becomes row 0. The comprehension evaluates it immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2]],
              states: { "0,0": "active", "0,1": "active" },
            },
          ],
        },
        {
          title: "i = 2 → [3, 4]",
          body:
            "The next start is 2, so `original[2:4] = [3, 4]` becomes row 1. The earlier row stays in the result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "original",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
          ],
        },
        {
          title: "Two slices → the full grid",
          body:
            "The comprehension collects both slices: `[[1, 2], [3, 4]]`. This is the same work as the loop version, just expressed in one line.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "The optimal approach: `m` slices, each `O(n)` - `O(m * n)` time, and the only extra memory is the output itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "[[1, 2], [3, 4]]", sub: "O(m·n) time · O(1) extra" },
          ],
        },
      ],
    },
  ],
};
