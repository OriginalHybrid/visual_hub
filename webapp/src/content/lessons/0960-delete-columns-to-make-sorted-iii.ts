import type { CellState, Lesson } from "../../lib/types";

/** Canonical example: two strings, five columns. */
const rows: string[][] = [
  ["b", "a", "b", "c", "a"],
  ["b", "b", "a", "z", "b"],
];

/** Paint every cell of the given columns; columns not listed are left untouched. */
const columns = (states: Record<number, CellState>): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (const [col, state] of Object.entries(states)) {
    for (let r = 0; r < rows.length; r++) out[`${r},${col}`] = state;
  }
  return out;
};

export const deleteColumnsToMakeSortedIII: Lesson = {
  question: 960,
  statement:
    "You are given an array of `n` strings `strs`, all of the same length. You may pick any set of column indices and delete those columns from every string. Return the minimum number of columns to delete so that every remaining string (row) is sorted in non-decreasing order.",
  example: {
    input: 'strs = ["babca", "bbazb"]',
    output: "3",
    explanation:
      'Deleting columns 0, 1 and 4 leaves ["bc", "az"] - both rows sorted. No set of 3 kept columns is valid, so at least 3 deletions are needed.',
  },
  tags: ["Array", "String", "Dynamic Programming"],
  approaches: [
    {
      id: "all-subsets",
      name: "Try every subset",
      tagline: "Enumerate all 2^m choices of columns to keep, validate each, remember the largest.",
      time: "O(2^m · n · m)",
      space: "O(m)",
      pseudocode: [
        "best = 0",
        "for mask in 0 .. 2^m - 1:            # mask = columns to keep",
        "    kept = [c for c in 0..m-1 if bit c of mask is set]",
        "    if every row is non-decreasing on kept:",
        "        best = max(best, len(kept))",
        "return m - best",
      ],
      code: `def min_deletion_size(strs):
    m, best = len(strs[0]), 0
    for mask in range(1 << m):
        kept = [c for c in range(m) if mask >> c & 1]
        if all(strs[r][kept[t]] <= strs[r][kept[t + 1]]
               for r in range(len(strs)) for t in range(len(kept) - 1)):
            best = max(best, len(kept))
    return m - best`,
      steps: [
        {
          title: "32 masks for 5 columns",
          body:
            "Every column is either kept or deleted, so with `m = 5` there are `2^5 = 32` candidate kept-sets. Bit `c` of `mask` says whether column `c` survives.\n\nWe test all of them, keep the largest valid set, and the answer is what is left over: `m - best`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              caption: "row 0 = 'babca', row 1 = 'bbazb' · columns 0..4 left to right",
            },
            {
              kind: "vars",
              label: "brute force",
              items: [
                { name: "m", value: "5" },
                { name: "masks", value: "32" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Mask keeps only column 0",
          body:
            "The first non-empty mask keeps just column 0: `kept = [0]`, so columns 1-4 would be deleted.\n\nA single kept column has no neighbouring pair to compare - the validity check has nothing to reject.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" }),
              caption: "kept = [0]",
            },
          ],
        },
        {
          title: "Single column is valid → best = 1",
          body:
            "`all(...)` over zero pairs is true, so this mask is accepted and `best` becomes `max(0, 1) = 1`.\n\nNow try to keep more columns at once.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" }),
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Mask keeps columns 1 and 2",
          body:
            "Next interesting mask: `kept = [1, 2]`. Now there is one neighbouring pair, so every row is checked: `strs[r][1] <= strs[r][2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "active", 2: "active", 3: "muted", 4: "muted" }),
              caption: "kept = [1, 2]",
            },
          ],
        },
        {
          title: "Compare columns 1 → 2 row by row",
          body:
            "Compute both comparisons before deciding anything. Row 0 gives `'a' <= 'b'` - true. Row 1 gives `'b' <= 'a'` - false.\n\n`all(...)` needs every one of them to be true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "active", 2: "compare", 3: "muted", 4: "muted" }),
            },
            {
              kind: "calc",
              label: "row 0",
              left: "'a'",
              op: "<=",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "row 0 is fine",
            },
            {
              kind: "calc",
              label: "row 1",
              left: "'b'",
              op: "<=",
              right: "'a'",
              result: "False",
              verdict: "too-big",
              verdictText: "'b' comes after 'a'",
            },
          ],
        },
        {
          title: "Row 1 fails → mask rejected",
          body:
            "One false is enough: this mask is invalid, so `best` stays 1. Most of the 32 masks die exactly here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "out", 2: "out", 3: "muted", 4: "muted" }),
              caption: "rejected: row 1 would read 'ba'",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Mask keeps columns 2 and 3",
          body:
            "Try `kept = [2, 3]`: compare `'b'` with `'c'` in row 0, and `'a'` with `'z'` in row 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "muted" }),
              caption: "kept = [2, 3]",
            },
          ],
        },
        {
          title: "Both rows pass the check",
          body:
            "`'b' <= 'c'` is true and `'a' <= 'z'` is true - every comparison holds, so this mask is valid with `len(kept) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "muted", 2: "active", 3: "compare", 4: "muted" }),
            },
            { kind: "calc", label: "row 0", left: "'b'", op: "<=", right: "'c'", result: "True", verdict: "match" },
            { kind: "calc", label: "row 1", left: "'a'", op: "<=", right: "'z'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "best = 2 → return 5 − 2 = 3",
          body:
            "After all 32 masks, the largest valid kept-set has 2 columns (for example 2 and 3). Deleting the other 3 leaves `[\"bc\", \"az\"]`, every row sorted.\n\nBut 32 masks for 5 columns becomes 2^100 for 100 columns - the next approach stops re-checking the same prefixes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "out", 1: "out", 2: "found", 3: "found", 4: "out" }),
              caption: "kept columns 2 and 3",
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "columns to delete",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: 'delete columns 0, 1, 4 → ["bc", "az"]',
            },
          ],
        },
      ],
    },
    {
      id: "memoized-run",
      name: "Memoized longest run",
      tagline: "longest(j) = best kept run ending at column j; reuse results instead of rescanning.",
      time: "O(n · m²)",
      space: "O(m)",
      pseudocode: [
        "memo = {}",
        "def longest(j):              # best kept run ending at column j",
        "    if j in memo: return memo[j]",
        "    best = 1",
        "    for i in 0 .. j-1:",
        "        if column i ≤ column j in every row:",
        "            best = max(best, 1 + longest(i))",
        "    memo[j] = best",
        "    return best",
        "return m - max(longest(j) for j in 0..m-1)",
      ],
      code: `def min_deletion_size(strs):
    m = len(strs[0])
    memo = {}
    def longest(j):
        if j in memo:
            return memo[j]
        best = 1
        for i in range(j):
            if all(strs[r][i] <= strs[r][j] for r in range(len(strs))):
                best = max(best, 1 + longest(i))
        memo[j] = best
        return best
    return m - max(longest(j) for j in range(m))`,
      steps: [
        {
          title: "longest(j): best run ending at j",
          body:
            "`longest(j)` answers one question: what is the largest set of valid columns whose **last** column is `j`? Any earlier column `i` may sit in front of it - but only if every row agrees that column `i` ≤ column `j`.\n\nThe `memo` dictionary makes sure each `j` is solved once, even when several later columns ask for it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "strs", rows, caption: "the example: 2 rows, 5 columns" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "longest(0)", args: "j = 0", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "j = 0: the loop is empty",
          body:
            "For `j = 0`, `range(0)` has nothing in it, so `best` keeps its initial value 1 and `memo[0] = 1`.\n\nA column on its own is always a valid run.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "found" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "longest(0)", args: "returns 1", state: "returning" }],
            },
            { kind: "hash", label: "memo", entries: [{ key: "0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 1: compare column 0 → 1",
          body:
            "Now there is one earlier column. Check every row: `'b' <= 'a'` in row 0, and `'b' <= 'a'` in row 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "active", 1: "compare" }) },
            { kind: "calc", label: "row 0", left: "'b'", op: "<=", right: "'a'", result: "False", verdict: "too-big" },
            { kind: "calc", label: "row 1", left: "'b'", op: "<=", right: "'a'", result: "False", verdict: "too-big" },
          ],
        },
        {
          title: "No fit → longest(1) = longest(2) = 1",
          body:
            "Both rows fail, so column 0 cannot precede column 1 and `best` stays 1: `memo[1] = 1`.\n\nColumn 2 is just as unlucky - column 0 fails on row 1 (`'b' <= 'a'`) and column 1 fails on row 1 too - so `memo[2] = 1` as well.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "muted", 1: "found", 2: "found" }) },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 3: column 0 fits",
          body:
            "`longest(3)` starts at `best = 1` and tries `i = 0`: is column 0 ≤ column 3 in every row?",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "active", 3: "compare" }) },
            { kind: "calc", label: "row 0", left: "'b'", op: "<=", right: "'c'", result: "True", verdict: "match" },
            { kind: "calc", label: "row 1", left: "'b'", op: "<=", right: "'z'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Candidate 1 + longest(0) = 2",
          body:
            "Since column 0 fits, the candidate run is `1 + longest(0)`. `memo[0] = 1`, so the candidate is 2 - bigger than `best = 1`, and `best` becomes 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "longest(0)",
              result: "2",
              verdict: "match",
              verdictText: "best becomes 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "longest(0)", args: "memo hit → 1", state: "returning" },
                { name: "longest(3)", args: "j = 3", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, 2 also fit → memo[3] = 2",
          body:
            "Column 1 ≤ column 3 (`'a' <= 'c'`, `'b' <= 'z'`) and column 2 ≤ column 3 (`'b' <= 'c'`, `'a' <= 'z'`), so both give `1 + longest(i) = 2`. No candidate exceeds 2, so `memo[3] = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "active", 2: "active", 3: "found" }),
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 4: only column 1 fits",
          body:
            "`longest(4)`: column 0 fails on row 0 (`'b' <= 'a'` is false); column 1 fits (`'a' <= 'a'`, `'b' <= 'b'`) giving `1 + longest(1) = 2`; column 2 fails on row 0 (`'b' <= 'a'`); column 3 fails on row 0 (`'c' <= 'a'`). So `memo[4] = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "out", 1: "active", 2: "out", 3: "out", 4: "found" }),
            },
            { kind: "calc", left: "1", op: "+", right: "longest(1)", result: "2", verdict: "match" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "max = 2 → return 5 − 2 = 3",
          body:
            "Every column was solved exactly once: `max(longest(j)) = 2` is the longest valid kept run, so delete the other `5 - 2 = 3` columns.\n\nEach of the `m` columns compares against at most `m` earlier ones, scanning `n` rows per comparison - `O(n · m²)`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "columns to delete",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m²) time · O(m) space" },
          ],
        },
      ],
    },
    {
      id: "lis-columns",
      name: "LIS over columns",
      tagline: "Treat each column as an element and run longest increasing subsequence with a column-compatibility check.",
      time: "O(n · m²)",
      space: "O(m)",
      pseudocode: [
        "dp = [1] * m                 # longest kept run ending at each column",
        "for j in 1 .. m-1:",
        "    for i in 0 .. j-1:",
        "        if column i ≤ column j in every row:",
        "            dp[j] = max(dp[j], dp[i] + 1)",
        "return m - max(dp)",
      ],
      code: `def min_deletion_size(strs):
    m = len(strs[0])
    dp = [1] * m
    for j in range(1, m):
        for i in range(j):
            if all(strs[r][i] <= strs[r][j] for r in range(len(strs))):
                dp[j] = max(dp[j], dp[i] + 1)
    return m - max(dp)`,
      steps: [
        {
          title: "dp[c] = best run ending at c",
          body:
            "Same recurrence as the memo version, but filled bottom-up: `dp[j]` starts at 1 (the column alone) and every earlier compatible column `i` can extend it to `dp[i] + 1`.\n\nProcessing `j` left to right guarantees `dp[i]` is already final when we need it - no recursion, one array.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1],
              caption: "one entry per column - all start alone",
            },
            { kind: "matrix", label: "strs", rows },
          ],
        },
        {
          title: "j = 1: compare columns 0 and 1",
          body:
            "For `j = 1` the only earlier column is 0. Check every row: row 0 asks `'b' <= 'a'`, row 1 asks `'b' <= 'a'`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "active", 1: "compare" }) },
            { kind: "calc", label: "row 0", left: "'b'", op: "<=", right: "'a'", result: "False", verdict: "too-big" },
            { kind: "calc", label: "row 1", left: "'b'", op: "<=", right: "'a'", result: "False", verdict: "too-big" },
          ],
        },
        {
          title: "Not compatible → dp[1] stays 1",
          body:
            "The `if` fails, so the update line is skipped and `dp[1]` remains 1.\n\n`j = 2` fails too: column 0 gives `'b' <= 'b'` (true) but `'b' <= 'a'` (false), and column 1 gives `'a' <= 'b'` (true) but `'b' <= 'a'` (false).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 1, 1, 1], states: { 1: "muted", 2: "muted" } },
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "muted", 1: "found", 2: "found" }) },
          ],
        },
        {
          title: "j = 3: column 0 is compatible",
          body:
            "Now the first real extension. Column 0 vs column 3: row 0 `'b' <= 'c'` true, row 1 `'b' <= 'z'` true.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "strs", rows, states: columns({ 0: "active", 3: "compare" }) },
            { kind: "calc", label: "row 0", left: "'b'", op: "<=", right: "'c'", result: "True", verdict: "match" },
            { kind: "calc", label: "row 1", left: "'b'", op: "<=", right: "'z'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Extend: dp[3] = max(1, 1 + 1)",
          body:
            "Column 0 fits, so `dp[3] = max(dp[3], dp[0] + 1) = max(1, 2) = 2`.\n\nThe run `0 → 3` keeps two columns.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 1], states: { 3: "found" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "dp[0] + 1" },
          ],
        },
        {
          title: "Columns 1 and 2 also fit",
          body:
            "Column 1 vs 3: `'a' <= 'c'`, `'b' <= 'z'` - both true. Column 2 vs 3: `'b' <= 'c'`, `'a' <= 'z'` - both true.\n\nBoth candidates are `dp[i] + 1 = 2`, so `dp[3]` stays 2 - the max of equals.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "muted", 1: "active", 2: "active", 3: "found" }),
            },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "j = 4: only column 1 fits",
          body:
            "Column 0 vs 4 fails on row 0 (`'b' <= 'a'` false). Column 1 vs 4 passes (`'a' <= 'a'`, `'b' <= 'b'`), giving `dp[4] = 1 + dp[1] = 2`. Columns 2 and 3 fail on row 0 (`'b' <= 'a'`, `'c' <= 'a'`).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows,
              states: columns({ 0: "out", 1: "active", 2: "out", 3: "out", 4: "compare" }),
            },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2], states: { 1: "active", 4: "found" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "dp[1] + 1" },
          ],
        },
        {
          title: "max(dp) = 2 → return 3",
          body:
            "`dp = [1, 1, 1, 2, 2]`, so the longest valid kept run has 2 columns. Deleting the remaining `5 - 2 = 3` columns makes every row sorted - and it is the minimum, because a valid run of 3 would have shown up as `max(dp) = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 2, 2],
              states: { 3: "found", 4: "found" },
              caption: "max = 2",
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "columns to delete",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m²) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
