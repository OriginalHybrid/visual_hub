import type { CellState, Lesson } from "../../lib/types";

/** The canonical example grid - one string per row, split into characters. */
const rows: string[][] = [
  ["c", "b", "a"],
  ["d", "a", "f"],
  ["g", "h", "i"],
];

/** The same grid after column 1 has been deleted. */
const afterDelete: string[][] = [
  ["c", "a"],
  ["d", "f"],
  ["h", "i"],
];

/** Column `c` read top to bottom. */
const columnOf = (grid: string[][], c: number): string[] => grid.map((row) => row[c]);

/** Highlight every cell of column `c`. */
const markColumn = (grid: string[][], c: number, state: CellState): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  grid.forEach((_, r) => {
    out[`${r},${c}`] = state;
  });
  return out;
};

export const deleteColumnsToMakeSorted: Lesson = {
  question: 944,
  statement:
    "You are given an array of `n` strings `strs`, all of the same length, lined up one per row as a grid. A column is sorted when its characters never decrease from top to bottom. In one operation you may delete a whole column. Return the minimum number of deletions needed so that every remaining column is sorted.",
  example: {
    input: 'strs = ["cba","daf","ghi"]',
    output: "1",
    explanation:
      "Column 1 reads b, a, h - and b > a - so it must go. Columns 0 (c, d, g) and 2 (a, f, i) are already sorted.",
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "delete-and-retry",
      name: "Delete and retry",
      tagline: "The most literal reading: find a bad column, delete it from every string, restart the scan.",
      time: "O(l² · n)",
      space: "O(n · l)",
      pseudocode: [
        "count = 0",
        "repeat:",
        "    scan columns left to right",
        "    if a column has a descent (top > bottom):",
        "        bad = that column; stop scanning",
        "    if bad == -1: return count",
        "    delete column bad from every string",
        "    count += 1",
      ],
      code: `def min_deletion_size(strs):
    count = 0
    while True:
        bad = -1
        for c in range(len(strs[0])):
            for r in range(1, len(strs)):
                if strs[r - 1][c] > strs[r][c]:
                    bad = c
                    break
            if bad != -1:
                break
        if bad == -1:
            return count
        strs = [s[:bad] + s[bad + 1:] for s in strs]
        count += 1`,
      steps: [
        {
          title: "The grid and the counters",
          body:
            "`strs` is just a grid: three rows of width three. A column is sorted when reading it top to bottom never goes *down* in value.\n\nStart with `count = 0`; the outer `while True` repeats until a pass finds nothing left to delete.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "strs", rows, caption: "one string per row" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Column 0: c → d → g",
          body:
            "The inner loops compare each row with the row above it inside column 0: first `c` vs `d`, then `d` vs `g`.\n\nBoth pairs are non-decreasing, so column 0 is sorted and the scan moves on.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "strs", rows, states: markColumn(rows, 0, "visited") },
            { kind: "array", label: "column 0", chars: true, values: columnOf(rows, 0) },
            { kind: "calc", left: "c", op: "<=", right: "d", result: "True", verdict: "match", verdictText: "in order" },
            { kind: "calc", left: "d", op: "<=", right: "g", result: "True", verdict: "match", verdictText: "in order" },
          ],
        },
        {
          title: "Column 1: b vs a → descent",
          body:
            "Now column 1: `strs[0][1] = 'b'` and `strs[1][1] = 'a'`. Compare them before deciding anything - `b` comes after `a`, so this column is not sorted.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: { ...markColumn(rows, 0, "visited"), ...markColumn(rows, 1, "compare") },
            },
            {
              kind: "array",
              label: "column 1",
              chars: true,
              values: columnOf(rows, 1),
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "b", op: ">", right: "a", result: "True", verdict: "too-big", verdictText: "b > a → column 1 is bad" },
          ],
        },
        {
          title: "bad = 1 · stop scanning",
          body:
            "The descent sets `bad = 1` and breaks out of both loops. There is no point checking column 2 now: deleting a column shifts every index to its right.\n\n`h` is never compared - the column is already condemned.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: { "0,1": "active", "1,1": "active", "2,1": "muted" },
              caption: "h was skipped",
            },
            { kind: "vars", items: [{ name: "bad", value: "1", state: "found" }] },
          ],
        },
        {
          title: "bad = 1 is not -1",
          body:
            "Before deleting, the code checks the sentinel: `bad == -1` would mean the pass found nothing and it is time to return.\n\nHere `1 == -1` is False, so we fall through to the deletion.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "-1", result: "False", verdictText: "no early return" },
            { kind: "vars", items: [{ name: "bad", value: "1" }] },
          ],
        },
        {
          title: "Delete column 1",
          body:
            "Every string loses its character at index 1: `\"cba\" → \"ca\"`, `\"daf\" → \"df\"`, `\"ghi\" → \"hi\"`. The grid is now 3 rows of width 2.\n\nBecause indexes shift, the scan cannot continue where it stopped - it has to start over.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "strs after deletion", rows: afterDelete },
            { kind: "array", label: "strs", values: ["ca", "df", "hi"] },
          ],
        },
        {
          title: "count = 1 · retry",
          body:
            "One deletion done, so `count` becomes 1 - and `while True` loops again, rescanning the new grid from column 0.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "strs", rows: afterDelete },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Rescan: both columns sorted",
          body:
            "Column 0 is `c → d → h` and column 1 is `a → f → i`; every adjacent pair holds, so no descent is found anywhere and `bad` stays -1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: afterDelete,
              states: { ...markColumn(afterDelete, 0, "visited"), ...markColumn(afterDelete, 1, "visited") },
            },
            { kind: "calc", left: "c", op: "<=", right: "d", result: "True" },
            { kind: "calc", left: "d", op: "<=", right: "h", result: "True" },
            { kind: "calc", left: "a", op: "<=", right: "f", result: "True" },
            { kind: "calc", left: "f", op: "<=", right: "i", result: "True" },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "With `bad == -1` the function returns `count`. Only column 1 needed deleting - the answer is 1.",
          pseudoLine: 6,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Every deletion rescans the whole grid from scratch: up to l deletions of O(n · l) each gives O(l² · n). Fine for tiny inputs, wasteful for real ones.",
          },
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: afterDelete,
              states: { ...markColumn(afterDelete, 0, "found"), ...markColumn(afterDelete, 1, "found") },
            },
            { kind: "answer", label: "return", value: "1", sub: "one column deleted" },
          ],
        },
      ],
    },
    {
      id: "column-sort-check",
      name: "Compare each column with its sorted copy",
      tagline: "A column is sorted exactly when it equals its own sorted copy - build the copy and compare.",
      time: "O(l · n log n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for c in range(width):",
        "    col = [row[c] for row in strs]",
        "    if col != sorted(col):",
        "        count += 1",
        "return count",
      ],
      code: `def min_deletion_size(strs):
    count = 0
    for c in range(len(strs[0])):
        col = [row[c] for row in strs]
        if col != sorted(col):
            count += 1
    return count`,
      steps: [
        {
          title: "Columns never interact",
          body:
            "Deleting one column does not change whether another column is sorted - each column can be judged on its own.\n\nFor a column `c`, collect its characters top to bottom into a list `col`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "strs", rows, caption: "column c is read top to bottom" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Column 0: cdg",
          body:
            "`col = ['c','d','g']`. Sort a copy: `sorted(col)` is `['c','d','g']` - the characters were already in order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "strs", rows, states: markColumn(rows, 0, "visited") },
            { kind: "array", label: "col", chars: true, values: ["c", "d", "g"] },
            { kind: "array", label: "sorted(col)", chars: true, values: ["c", "d", "g"] },
          ],
        },
        {
          title: "cdg == cdg → keep",
          body:
            "The list and its sorted copy are identical, so column 0 is sorted and `count` does not change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "col != sorted(col)", left: "cdg", op: "!=", right: "cdg", result: "False", verdict: "match", verdictText: "equal → keep the column" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Column 1: bah",
          body:
            "`col = ['b','a','h']`. Sorting the copy gives `['a','b','h']` - the first two characters swapped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "strs", rows, states: markColumn(rows, 1, "visited") },
            { kind: "array", label: "col", chars: true, values: ["b", "a", "h"] },
            { kind: "array", label: "sorted(col)", chars: true, values: ["a", "b", "h"] },
          ],
        },
        {
          title: "bah != abh → delete",
          body:
            "The two lists differ, which means the column decreases somewhere - `b` sits above `a`. Increment `count`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "col != sorted(col)", left: "bah", op: "!=", right: "abh", result: "True", verdict: "too-big", verdictText: "not sorted → count it" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Column 2 is already sorted",
          body:
            "`col = ['a','f','i']` equals its sorted copy, so column 2 survives. The loop ends with `count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: {
                ...markColumn(rows, 0, "found"),
                ...markColumn(rows, 1, "out"),
                ...markColumn(rows, 2, "found"),
              },
              caption: "column 1 is the only one counted",
            },
            { kind: "calc", left: "afi", op: "!=", right: "afi", result: "False" },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "Every column was checked exactly once - one sort each - and only column 1 failed.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Sorting is the check",
            text: "A list is sorted if and only if it equals its sorted copy, so no manual pair comparison is needed. The price is the O(n log n) sort per column.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(l · n log n) time" }],
        },
      ],
    },
    {
      id: "early-break",
      name: "Adjacent scan with early break",
      tagline: "Walk each column top to bottom and abandon it at the first character that drops.",
      time: "O(n · l)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for c in range(width):",
        "    for r in range(1, height):",
        "        if strs[r-1][c] > strs[r][c]:",
        "            count += 1",
        "            break    # rest of this column is skipped",
        "return count",
      ],
      code: `def min_deletion_size(strs):
    count = 0
    for c in range(len(strs[0])):
        for r in range(1, len(strs)):
            if strs[r - 1][c] > strs[r][c]:
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Column-major, adjacent pairs",
          body:
            "Instead of materialising the column, walk it in place: compare `strs[r-1][c]` with `strs[r][c]`. If every adjacent pair is non-decreasing, the whole column is sorted.\n\nOne descent is enough to condemn a column, so `break` leaves it immediately.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "strs", rows, caption: "c = 0 is checked before c = 1" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Column 0 · c vs d",
          body: "The first adjacent pair of column 0 is `c` above `d`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "strs", rows, states: { "0,0": "compare", "1,0": "compare" } },
            { kind: "calc", left: "c", op: "<=", right: "d", result: "True", verdict: "match", verdictText: "in order" },
          ],
        },
        {
          title: "Column 0 · d vs g",
          body: "The second pair, `d` above `g`, also holds, so column 0 finishes without a break.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "strs", rows, states: markColumn(rows, 0, "visited") },
            { kind: "calc", left: "d", op: "<=", right: "g", result: "True", verdict: "match", verdictText: "column 0 is sorted" },
          ],
        },
        {
          title: "Column 1 · b vs a",
          body: "Now the first pair of column 1: `b` above `a`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "strs", rows, states: { "0,1": "compare", "1,1": "compare" } },
            { kind: "calc", left: "b", op: ">", right: "a", result: "True", verdict: "too-big", verdictText: "descent found" },
          ],
        },
        {
          title: "Descent → count = 1",
          body:
            "`b > a` means column 1 can never be sorted. Increment `count` - the column is deleted conceptually, we just never look at it again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "strs", rows, states: { "0,1": "out", "1,1": "out", "2,1": "muted" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "break: h is skipped",
          body:
            "The `break` leaves the inner loop right away, so `h` at row 2 is never compared - the column is already known to be bad.\n\nThat is the saving over the previous approach: no sorting, and no finishing the column.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "column 1",
              chars: true,
              values: columnOf(rows, 1),
              states: { 0: "out", 1: "out", 2: "muted" },
              caption: "h is never examined",
            },
          ],
        },
        {
          title: "Column 2 · a vs f",
          body: "The last column starts with `a` above `f`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "strs", rows, states: { "0,2": "compare", "1,2": "compare" } },
            { kind: "calc", left: "a", op: "<=", right: "f", result: "True", verdict: "match", verdictText: "in order" },
          ],
        },
        {
          title: "Column 2 · f vs i",
          body: "`f` above `i` holds too - column 2 is sorted and the loops end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "strs", rows, states: markColumn(rows, 2, "visited") },
            { kind: "calc", left: "f", op: "<=", right: "i", result: "True", verdict: "match", verdictText: "column 2 is sorted" },
          ],
        },
        {
          title: "Return count = 1",
          body: "No more columns, so the function returns `count = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why O(n · l)",
            text: "Each cell is compared at most once, and a bad column stops early. No extra memory is used beyond the counter.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n · l) time · O(1) space" }],
        },
      ],
    },
  ],
};
