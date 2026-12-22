import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example matrix. */
const MATRIX: number[][] = [
  [1, 2, 3, 4, 5],
  [2, 4, 5, 8, 10],
  [3, 5, 7, 9, 11],
  [1, 3, 5, 7, 9],
];

export const findSmallestCommonElement: Lesson = {
  question: 1198,
  statement:
    "Given an `m x n` matrix `mat` where every row is sorted in non-decreasing order, return the smallest element that appears in every row. If no value is common to all rows, return `-1`.",
  example: {
    input: "mat = [[1,2,3,4,5],[2,4,5,8,10],[3,5,7,9,11],[1,3,5,7,9]]",
    output: "5",
    explanation: "5 appears in all four rows, and no smaller value does.",
  },
  tags: ["Array", "Hash Table", "Binary Search", "Matrix"],
  approaches: [
    {
      id: "set-intersection",
      name: "Set intersection",
      tagline: "Keep the candidates in a set; after each row only the values that row also contains survive.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "common = set(mat[0])",
        "for row in mat[1:]:",
        "    common = common & set(row)",
        "    if not common:",
        "        return -1",
        "return min(common)",
      ],
      code: `def smallest_common(mat):
    common = set(mat[0])
    for row in mat[1:]:
        common &= set(row)
        if not common:
            return -1
    return min(common)`,
      steps: [
        {
          title: "Seed with row 0",
          body:
            "Any common element must appear in row 0, so the candidate set starts as exactly row 0: `{1, 2, 3, 4, 5}`.\n\nEvery following row can only shrink it - a value survives only if that row contains it too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active", "0,4": "active" },
              caption: "row 0 is the starting candidate set",
            },
            {
              kind: "hash",
              label: "common",
              entries: [
                { key: "1", value: "candidate" },
                { key: "2", value: "candidate" },
                { key: "3", value: "candidate" },
                { key: "4", value: "candidate" },
                { key: "5", value: "candidate" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "5" },
                { name: "|common|", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Row 1: which values are in both?",
          body:
            "Row 1 is `{2, 4, 5, 8, 10}`. Test each value against `common`: 2, 4 and 5 are in both; 8 and 10 exist only in row 1; 1 and 3 are in `common` but not in row 1.\n\nOnly the overlap can possibly be common to all rows, so everything else is marked for removal.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "1,4": "active",
              },
              caption: "comparing common with row 1",
            },
            {
              kind: "hash",
              label: "row 1 vs common",
              entries: [
                { key: "2", value: "in both", state: "found" },
                { key: "4", value: "in both", state: "found" },
                { key: "5", value: "in both", state: "found" },
                { key: "8", value: "row 1 only", state: "muted" },
                { key: "10", value: "row 1 only", state: "muted" },
                { key: "1", value: "common only", state: "muted" },
                { key: "3", value: "common only", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "common = {2, 4, 5}",
          body:
            "Keep only the overlap: `common` becomes `{2, 4, 5}`. It is not empty, so the early exit `return -1` is skipped and the loop continues.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
              },
              caption: "rows 0 and 1 are done",
            },
            {
              kind: "hash",
              label: "common",
              entries: [
                { key: "2", value: "survives", state: "new" },
                { key: "4", value: "survives", state: "new" },
                { key: "5", value: "survives", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|common|", value: "3" }] },
          ],
        },
        {
          title: "Row 2: 5 is the only overlap",
          body:
            "Row 2 is `{3, 5, 7, 9, 11}`. Against `{2, 4, 5}` only 5 appears in both: 3, 7, 9 and 11 are row-2 only, while 2 and 4 are now in `common` only.\n\nEvery row so far has contained 5 - the other candidates are dropping out one by one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "2,4": "active",
              },
              caption: "comparing common with row 2",
            },
            {
              kind: "hash",
              label: "row 2 vs common",
              entries: [
                { key: "3", value: "row 2 only", state: "muted" },
                { key: "5", value: "in both", state: "found" },
                { key: "7", value: "row 2 only", state: "muted" },
                { key: "9", value: "row 2 only", state: "muted" },
                { key: "11", value: "row 2 only", state: "muted" },
                { key: "2", value: "common only", state: "muted" },
                { key: "4", value: "common only", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "common = {5}",
          body: "One survivor left: `common` = `{5}`. Still non-empty, so the loop keeps going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
              },
              caption: "rows 0 to 2 are done",
            },
            {
              kind: "hash",
              label: "common",
              entries: [{ key: "5", value: "survives", state: "new" }],
            },
            { kind: "vars", items: [{ name: "|common|", value: "1" }] },
          ],
        },
        {
          title: "Row 3: does it contain 5?",
          body:
            "Row 3 is `{1, 3, 5, 7, 9}`. It does contain 5, so the last candidate survives. The other row-3 values are irrelevant - they were never candidates.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
                "3,4": "active",
              },
              caption: "comparing common with row 3",
            },
            {
              kind: "hash",
              label: "row 3 vs common",
              entries: [
                { key: "1", value: "row 3 only", state: "muted" },
                { key: "3", value: "row 3 only", state: "muted" },
                { key: "5", value: "in both", state: "found" },
                { key: "7", value: "row 3 only", state: "muted" },
                { key: "9", value: "row 3 only", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "common = {5} after the last row",
          body: "The intersection is unchanged: `{5}`. Every row has now been processed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            {
              kind: "hash",
              label: "common",
              entries: [{ key: "5", value: "survives", state: "new" }],
            },
          ],
        },
        {
          title: "Return min(common) = 5",
          body:
            "The remaining set has one value, so `min({5}) = 5` is the answer.\n\nIf any intersection had come out empty, the function would have returned -1 right there - no later row could ever bring a value back.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: { "0,4": "found", "1,2": "found", "2,1": "found", "3,2": "found" },
              caption: "5 is present in every row",
            },
            { kind: "answer", label: "return", value: "5", sub: "the only value common to all 4 rows" },
          ],
        },
      ],
    },
    {
      id: "count-per-row",
      name: "Count appearances",
      tagline: "Tally each value once per row - the first value whose tally reaches m is the smallest common element.",
      time: "O(m·n)",
      space: "O(m·n) worst case",
      pseudocode: [
        "count = {}                    # value -> rows seen",
        "for row in mat:",
        "    for x in row:",
        "        count[x] += 1",
        "        if count[x] == number of rows:",
        "            return x",
        "return -1",
      ],
      code: `def smallest_common(mat):
    count = {}
    for row in mat:
        for x in row:
            count[x] = count.get(x, 0) + 1
            if count[x] == len(mat):
                return x
    return -1`,
      steps: [
        {
          title: "One tally per value",
          body:
            "Instead of sets, count how many **rows** each value has appeared in. A value common to all rows reaches a count of `m = 4`.\n\nRows are scanned in order and each row is sorted, so the first value that hits 4 is also the smallest one. The dictionary starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "warn",
            title: "Assumes each row has distinct values",
            text: "If a row repeated a value, one row alone could push a count to m. The example rows are strictly increasing, so each value is counted at most once per row.",
          },
          visual: [
            { kind: "matrix", label: "mat", rows: MATRIX, caption: "4 rows, 5 columns" },
            { kind: "hash", label: "count", entries: [], emptyHint: "nothing counted yet" },
            { kind: "vars", items: [{ name: "rows needed", value: "4" }] },
          ],
        },
        {
          title: "Row 0: every count becomes 1",
          body:
            "Each value of row 0 is seen for the first time, so every tally is `0 + 1 = 1`. None of them equals 4 yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited" },
              caption: "row 0 counted",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", label: "count[5]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Row 1: 2, 4 and 5 reach 2",
          body:
            "Row 1 shares 2, 4 and 5 with row 0, so those tallies become 2. The new values 8 and 10 start at 1.\n\n`2 < 4`, so the check `count[x] == 4` fails and the scan continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
              },
              caption: "rows 0 and 1 counted",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "active" },
                { key: "5", value: "2", state: "active" },
                { key: "8", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            { kind: "calc", label: "count[2]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Row 2: 5 reaches 3",
          body:
            "Row 2 adds a second row for 3 and a third row for 5. Values 7, 9 and 11 appear for the first time.\n\n`count[5] = 3`, still one short of 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
              },
              caption: "rows 0 to 2 counted",
            },
            {
              kind: "hash",
              label: "count (values seen 2+ times)",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "3", state: "active" },
              ],
            },
            { kind: "calc", label: "count[5]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Row 3: 1 and 3 reach 2",
          body:
            "In the last row, 1 and 3 are the second appearances of those values: `1 + 1 = 2` each. Still below 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
                "3,4": "active",
              },
              caption: "scanning row 3 left to right",
            },
            {
              kind: "hash",
              label: "count at 1 and 3",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "3", value: "2", state: "active" },
                { key: "5", value: "3" },
              ],
            },
            { kind: "calc", label: "count[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "5 reaches 4 → the answer",
          body:
            "The next value in row 3 is 5: `count[5] = 3 + 1 = 4`, which equals the number of rows.\n\nThat means 5 has now appeared in every row - return it immediately. Any smaller common value would sit before 5 in every sorted row, so it would have reached 4 earlier.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "found",
                "3,3": "visited",
                "3,4": "visited",
              },
              caption: "the fourth 5 is at row 3, column 2",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2" },
                { key: "3", value: "2" },
                { key: "5", value: "4", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "count[5]",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "4 == 4 rows → return 5",
            },
          ],
        },
        {
          title: "Return 5",
          body: "The first tally to reach `m` was 5, so the function returns 5. If the matrix ended with no tally at 4, it would return -1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: { "0,4": "found", "1,2": "found", "2,1": "found", "3,2": "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "first value counted in all 4 rows" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-intersection",
      name: "Two-pointer intersection",
      tagline: "Rows are sorted, so intersect two sorted lists in one linear merge - no sets, no hashing.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "common = mat[0]",
        "for row in mat[1:]:",
        "    merged, i, j = [], 0, 0",
        "    while i < len(common) and j < len(row):",
        "        if common[i] < row[j]: i += 1",
        "        elif common[i] > row[j]: j += 1",
        "        else: merged.append(common[i]); i += 1; j += 1",
        "    common = merged",
        "    if not common: return -1",
        "return common[0]",
      ],
      code: `def smallest_common(mat):
    common = mat[0]
    for row in mat[1:]:
        merged, i, j = [], 0, 0
        while i < len(common) and j < len(row):
            if common[i] < row[j]:
                i += 1
            elif common[i] > row[j]:
                j += 1
            else:
                merged.append(common[i])
                i += 1
                j += 1
        common = merged
        if not common:
            return -1
    return common[0]`,
      steps: [
        {
          title: "Intersect row 0 with row 1",
          body:
            "Both lists are sorted, so their intersection can be built with two pointers in one pass - like merging, but keeping only equal values.\n\n`common` starts as row 0, `row` as row 1, and `i`, `j` both point at 0. At most `len(common) + n` comparisons handle one row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "common (row 0)",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "row (row 1)",
              values: [2, 4, 5, 8, 10],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "merged", value: "[]" },
                { name: "i, j", value: "0, 0" },
              ],
            },
          ],
        },
        {
          title: "1 < 2 → advance i",
          body:
            "Compare the two front values: `1 < 2`. Since the row is sorted, 1 can never match anything later in it - discard 1 and move `i` right.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "advance i" },
            {
              kind: "array",
              label: "common",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "row",
              values: [2, 4, 5, 8, 10],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "2 == 2 → keep 2",
          body:
            "Now both fronts are 2: `2 < 2` is False and `2 > 2` is False, so the else branch runs - append 2 to `merged` and advance both pointers.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "append 2",
            },
            {
              kind: "array",
              label: "common",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "row",
              values: [2, 4, 5, 8, 10],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "array", label: "merged", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "3 < 4 → advance i",
          body: "The fronts are 3 and 4: `3 < 4`, so 3 is discarded and `i` moves on.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdictText: "advance i" },
            {
              kind: "array",
              label: "common",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "row",
              values: [2, 4, 5, 8, 10],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
          ],
        },
        {
          title: "4 == 4 → keep 4",
          body: "Equal fronts again: append 4 and advance both pointers.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "append 4",
            },
            {
              kind: "array",
              label: "common",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found", 2: "out", 3: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "row",
              values: [2, 4, 5, 8, 10],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "merged", values: [2, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "5 == 5 → keep 5, i runs out",
          body:
            "The last pair is 5 and 5: append 5, and `i` becomes 5 = `len(common)`. The while condition `i < len(common)` fails, so the merge for row 1 is complete: `common = [2, 4, 5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "append 5 · i = 5 ends the loop",
            },
            {
              kind: "array",
              label: "common",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found", 2: "out", 3: "found", 4: "found" },
              caption: "i = 5 = len(common) - loop ends",
            },
            {
              kind: "array",
              label: "row",
              values: [2, 4, 5, 8, 10],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "array", label: "merged", values: [2, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "common = [2, 4, 5] · next row",
          body:
            "The merged list becomes the new `common`. It is non-empty, so row 2 is next and the pointers reset to 0.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "2,4": "active",
              },
              caption: "rows 0 and 1 are merged",
            },
            { kind: "array", label: "common", values: [2, 4, 5], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "row (row 2)", values: [3, 5, 7, 9, 11], pointers: [{ name: "j", index: 0 }] },
          ],
        },
        {
          title: "Row 2: 2 < 3 and 4 > 3",
          body:
            "First comparison: `2 < 3` → `i` moves to 1. Now `common[i] = 4` against `row[j] = 3`: `4 > 3` → `j` moves to 1.\n\nTwo comparisons, two different branches of the same while loop.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "advance i" },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdictText: "advance j" },
            {
              kind: "array",
              label: "common",
              values: [2, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "row",
              values: [3, 5, 7, 9, 11],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
          ],
        },
        {
          title: "4 < 5 → i = 2, then 5 == 5",
          body:
            "`4 < 5` moves `i` to 2. Then `5 == 5`: append 5, and `i` becomes 3 = `len(common)`, ending the loop. `common` is now `[5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdictText: "advance i" },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "append 5" },
            {
              kind: "array",
              label: "common",
              values: [2, 4, 5],
              states: { 0: "out", 1: "out", 2: "found" },
              caption: "i = 3 = len(common) - loop ends",
            },
            {
              kind: "array",
              label: "row",
              values: [3, 5, 7, 9, 11],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "merged", values: [5], states: { 0: "found" } },
          ],
        },
        {
          title: "Row 3: 5 > 1, 5 > 3 → j = 2",
          body:
            "`common = [5]` and row 3 is `[1, 3, 5, 7, 9]`. The front of `common` is larger than 1 and then 3, so `j` advances twice before anything can match.\n\nBoth comparisons are the `elif common[i] > row[j]` branch.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "1", result: "True", verdictText: "advance j" },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdictText: "advance j again" },
            {
              kind: "array",
              label: "common",
              values: [5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "row",
              values: [1, 3, 5, 7, 9],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
          ],
        },
        {
          title: "5 == 5 → keep it",
          body:
            "Now the fronts match: append 5 to `merged`. `i` becomes 1 and the loop ends with `common = [5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "append 5",
            },
            { kind: "array", label: "merged", values: [5], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "common", value: "[5] (after line 8)" }] },
          ],
        },
        {
          title: "Return common[0] = 5",
          body:
            "All rows have been intersected. The final `common` is `[5]`, so the first element - the smallest common value - is 5.\n\nIf any merge had produced an empty list, `common` would be empty and the function would return -1.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MATRIX,
              states: { "0,4": "found", "1,2": "found", "2,1": "found", "3,2": "found" },
              caption: "5 is present in every row",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
