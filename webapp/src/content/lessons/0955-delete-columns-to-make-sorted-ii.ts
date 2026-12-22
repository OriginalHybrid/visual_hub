import type { Lesson } from "../../lib/types";

export const deleteColumnsToMakeSortedII: Lesson = {
  question: 955,
  statement:
    "Given `strs`, an array of equal-length strings, you may delete any columns (the same index in every string). After deleting, the remaining strings must be lexicographically non-decreasing: `strs[0] <= strs[1] <= ... <= strs[n-1]`. Return the minimum number of columns to delete.",
  example: {
    input: 'strs = ["ca", "bb", "ac"]',
    output: "1",
    explanation:
      'Delete column 0: the rows become "a", "b", "c", which is sorted. Keeping both columns gives "ca" > "bb", so at least one deletion is needed.',
  },
  tags: ["Array", "String", "Greedy", "Matrix"],
  approaches: [
    {
      id: "all-subsets",
      name: "Try every subset of columns",
      tagline:
        "For k = 0, 1, 2, ... try every way to delete k columns and stop at the first k that leaves the rows sorted.",
      time: "O(2^m · n · m)",
      space: "O(n · m)",
      pseudocode: [
        "m = number of columns",
        "for k in 0..m:                      # fewest deletions first",
        "    for deleted in combinations(range(m), k):",
        "        rows = each string without the deleted columns",
        "        if rows is non-decreasing: return k",
        "return m",
      ],
      code: `from itertools import combinations

def min_deletion_size(strs):
    m = len(strs[0])
    for k in range(m + 1):
        for deleted in combinations(range(m), k):
            kept = [j for j in range(m) if j not in deleted]
            rows = ["".join(s[j] for j in kept) for s in strs]
            if all(rows[i] <= rows[i + 1] for i in range(len(rows) - 1)):
                return k
    return m`,
      steps: [
        {
          title: "k = 0: build the rows",
          body:
            "The brute force tries every number of deletions, smallest first, and every subset of that size. The first subset that leaves the rows sorted gives the minimum.\n\nWith k = 0 nothing is deleted, so the rows are still `ca`, `bb`, `ac`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["ca", "bb", "ac"],
            },
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              caption: "rows are the strings, columns are the indices we can delete",
            },
          ],
        },
        {
          title: 'Compare "ca" with "bb"',
          body:
            "Adjacent rows must satisfy `rows[i] <= rows[i+1]`. For the first pair, the first characters already differ: `'c'` vs `'b'` - and `'c'` is larger.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "compare", "1,0": "compare" },
            },
            { kind: "calc", left: '"ca"', op: "<=", right: '"bb"', result: "False", verdict: "too-big", verdictText: "ca comes after bb" },
          ],
        },
        {
          title: "k = 0 fails → next k = 1",
          body:
            "Since `ca > bb`, the rows are not sorted and this candidate is rejected. The loops move to k = 1; the first one-column subset is `(0,)` - delete column 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out" },
              caption: "column 0 is deleted",
            },
            { kind: "vars", items: [{ name: "deleted", value: "(0,)" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: 'Rows become "a", "b", "c"',
          body: "Only column 1 survives, so each row shrinks to a single character: `a`, `b`, `c`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: ["a", "b", "c"],
            },
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out", "0,1": "active", "1,1": "active", "2,1": "active" },
            },
          ],
        },
        {
          title: "Both comparisons hold",
          body:
            "Check the two adjacent pairs: `'a' <= 'b'` and `'b' <= 'c'` - both True, so the rows are non-decreasing.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: '"a"', op: "<=", right: '"b"', result: "True", verdict: "match" },
            { kind: "calc", left: '"b"', op: "<=", right: '"c"', result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return k = 1",
          body:
            "The first successful k is the minimum number of deletions: 1. Deleting column 1 instead would give `c`, `b`, `a` - not sorted - so the other subset of size 1 fails.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "delete column 0" }],
        },
      ],
    },
    {
      id: "greedy-recheck",
      name: "Greedy keep, recheck rows",
      tagline:
        "Walk the columns left to right, tentatively keep each one, and delete it only if the rows built so far stop being sorted.",
      time: "O(n · m²)",
      space: "O(n · m)",
      pseudocode: [
        "kept, deleted = [], 0",
        "for j in 0..m-1:",
        "    trial = kept + [j]",
        "    rows = each string restricted to trial",
        "    if rows is non-decreasing: kept = trial",
        "    else: deleted += 1",
        "return deleted",
      ],
      code: `def min_deletion_size(strs):
    kept = []
    deleted = 0
    for j in range(len(strs[0])):
        trial = kept + [j]
        rows = ["".join(s[k] for k in trial) for s in strs]
        if all(rows[i] <= rows[i + 1] for i in range(len(rows) - 1)):
            kept = trial
        else:
            deleted += 1
    return deleted`,
      steps: [
        {
          title: "No columns kept yet",
          body:
            "The greedy idea: leftmost columns matter most. A pair of rows is decided by the first kept column where they differ - once row i is strictly smaller there, no later column can break it.\n\nSo add columns one at a time and reject a column only when it actually breaks a still-undecided pair.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "kept", value: "[]" },
                { name: "deleted", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Trial: keep column 0",
          body: "`trial = [] + [0] = [0]`. Restrict every string to it: the rows are `c`, `b`, `a`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            { kind: "array", label: "rows", values: ["c", "b", "a"] },
          ],
        },
        {
          title: '"c" <= "b"? No',
          body: "Check adjacent rows: `'c' <= 'b'` is False. Keeping column 0 would leave the rows out of order.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "compare", "1,0": "compare" },
            },
            { kind: "calc", left: '"c"', op: "<=", right: '"b"', result: "False", verdict: "too-big", verdictText: "rows would be unsorted" },
          ],
        },
        {
          title: "Delete column 0 → deleted = 1",
          body: "The trial fails, so column 0 is discarded and `deleted` becomes 1. `kept` stays empty.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "kept", value: "[]" },
                { name: "deleted", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Trial: keep column 1",
          body: "Next column: `trial = [1]`. Restricted to it, the rows become `a`, `b`, `c`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out", "0,1": "active", "1,1": "active", "2,1": "active" },
            },
            { kind: "array", label: "rows", values: ["a", "b", "c"] },
          ],
        },
        {
          title: "Both pairs hold → keep it",
          body: "`'a' <= 'b'` and `'b' <= 'c'` are both True, so column 1 joins `kept`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: '"a"', op: "<=", right: '"b"', result: "True", verdict: "match" },
            { kind: "calc", left: '"b"', op: "<=", right: '"c"', result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "kept", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body: "No columns remain. One was deleted, so the answer is 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n · m²) time · O(n · m) space" }],
        },
      ],
    },
    {
      id: "greedy-unresolved",
      name: "Greedy with unresolved pairs",
      tagline:
        "Track the adjacent pairs still equal on every kept column; delete a column only when one of them descends there.",
      time: "O(n · m)",
      space: "O(n)",
      pseudocode: [
        "deleted = 0",
        "unresolved = {0, 1, ..., n-2}          # adjacent pairs",
        "for j in 0..m-1:",
        "    if any descends in column j for i in unresolved:",
        "        deleted += 1                  # drop the column",
        "    else:",
        "        unresolved -= {i that ascend in column j}",
        "return deleted",
      ],
      code: `def min_deletion_size(strs):
    deleted = 0
    unresolved = set(range(len(strs) - 1))
    for j in range(len(strs[0])):
        if any(strs[i][j] > strs[i + 1][j] for i in unresolved):
            deleted += 1
        else:
            unresolved -= {i for i in unresolved if strs[i][j] < strs[i + 1][j]}
    return deleted`,
      steps: [
        {
          title: "Pairs that are still undecided",
          body:
            "For an adjacent pair (i, i+1), the first kept column where the rows differ decides everything. If row i is smaller there, the pair is safe forever; until then the pair is unresolved and every new column must not descend on it.\n\nStart with both pairs unresolved: `{0, 1}`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
            },
            {
              kind: "hash",
              label: "unresolved",
              entries: [
                { key: "(0, 1)", value: "pair" },
                { key: "(1, 2)", value: "pair" },
              ],
            },
          ],
        },
        {
          title: "Column 0: c vs b",
          body:
            "For column 0 compare the rows of each unresolved pair. Pair (0, 1): `strs[0][0] = 'c'` vs `strs[1][0] = 'b'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "active", "1,0": "compare" },
            },
            { kind: "calc", left: "c", op: ">", right: "b", result: "True" },
          ],
        },
        {
          title: "A descent → delete column 0",
          body:
            "`c > b` means keeping this column would already put `ca` after `bb` - no later column can fix a pair that descends at its first difference. So column 0 is deleted and `deleted` becomes 1.\n\nThe unresolved set does not change: the pair was never resolved.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out" },
            },
            { kind: "vars", items: [{ name: "deleted", value: "1", state: "active" }] },
            {
              kind: "hash",
              label: "unresolved",
              entries: [
                { key: "(0, 1)", value: "pair" },
                { key: "(1, 2)", value: "pair" },
              ],
            },
          ],
        },
        {
          title: "Column 1: a vs b, b vs c",
          body: "Now column 1. Pair (0, 1): `'a'` vs `'b'`; pair (1, 2): `'b'` vs `'c'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out", "0,1": "active", "1,1": "compare", "2,1": "compare" },
            },
            { kind: "calc", left: "a", op: ">", right: "b", result: "False" },
            { kind: "calc", left: "b", op: ">", right: "c", result: "False" },
          ],
        },
        {
          title: "No descent → keep, and resolve",
          body:
            "Nobody descends, so column 1 is kept. Then every pair that strictly ascends leaves the unresolved set: `a < b` and `b < c` - both do.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "strs as a grid",
              rows: [
                ["c", "a"],
                ["b", "b"],
                ["a", "c"],
              ],
              states: { "0,0": "out", "1,0": "out", "2,0": "out", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "hash",
              label: "unresolved (resolved)",
              entries: [
                { key: "(0, 1)", value: "a < b", state: "found" },
                { key: "(1, 2)", value: "b < c", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "deleted", value: "1" },
                { name: "unresolved", value: "0 left", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "With no unresolved pairs left, every later column would be kept automatically (`any` over an empty set is False) - and no columns remain anyway. The minimum number of deletions is 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n · m) time · O(n) space" }],
        },
      ],
    },
  ],
};
