import type { Lesson } from "../../lib/types";

export const maxSideLength: Lesson = {
  question: 1292,
  statement:
    "Given an `m x n` matrix `mat` of non-negative integers and an integer `threshold`, return the maximum side length of a square sub-matrix whose element sum is less than or equal to `threshold`. If no such square exists, return `0`.",
  example: {
    input:
      "mat = [[1,1,3,2,4,3,2],[1,1,3,2,4,3,2],[1,1,3,2,4,3,2]], threshold = 4",
    output: "2",
    explanation:
      "The 2x2 square at the top-left corner sums to 1+1+1+1 = 4 ≤ 4. Every 3x3 square sums to at least 15.",
  },
  tags: ["Array", "Binary Search", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every side length and every top-left corner, adding the square cell by cell.",
      time: "O(m·n·min(m, n)³)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for s in 1..min(m, n):",
        "    for r in 0..m-s:",
        "        for c in 0..n-s:",
        "            total = sum of mat[r..r+s-1][c..c+s-1]",
        "            if total <= threshold:",
        "                best = s",
        "return best",
      ],
      code: `def max_side_length(mat, threshold):
    m, n = len(mat), len(mat[0])
    best = 0
    for s in range(1, min(m, n) + 1):
        for r in range(m - s + 1):
            for c in range(n - s + 1):
                total = 0
                for i in range(r, r + s):
                    for j in range(c, c + s):
                        total += mat[i][j]
                if total <= threshold:
                    best = s
    return best`,
      steps: [
        {
          title: "Check every side, every corner",
          body:
            "The literal reading: for each side `s`, visit every square of that size and keep `s` whenever its sum fits.\n\nWith a 3×7 matrix there are only 3 side lengths, and `best` remembers the largest that ever fit.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "3 × 7" },
                { name: "max side", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "s = 1: every cell fits",
          body:
            "A 1×1 square is a single cell. The largest value in `mat` is 4 - the cells (0,4), (1,4) and (2,4) - and `4 <= threshold = 4`.\n\nSo all 21 single cells pass and `best` becomes 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,4": "active", "1,4": "active", "2,4": "active" },
              caption: "largest single cell = 4 ≤ threshold",
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "1" },
                { name: "squares checked", value: "21" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 2: add the square at (0,0)",
          body:
            "Now squares of four cells. Take the top-left one and add it row by row: row 0 gives `1 + 1 = 2` and row 1 gives `1 + 1 = 2`.\n\nThe four highlighted cells are exactly the ones being summed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "row 0 + row 1", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 ≤ threshold 4 → fits" },
          ],
        },
        {
          title: "4 ≤ 4 → best = 2",
          body:
            "The square fits exactly at the limit, so `best` jumps to 2. Other 2×2 squares may have larger sums, but they are still side 2 - none of them can raise `best`.\n\nOnly side 3 is left to try.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 3: rows sum to 5 each",
          body:
            "The only 3×3 candidates span all three rows. At (0,0) each row is `1 + 1 + 3 = 5`, so the square is `5 + 5 + 5 = 15`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "compare", "0,1": "compare", "0,2": "compare",
                "1,0": "compare", "1,1": "compare", "1,2": "compare",
                "2,0": "compare", "2,1": "compare", "2,2": "compare",
              },
            },
            { kind: "calc", left: "5 + 5", op: "+", right: "5", result: "15", verdict: "too-big", verdictText: "15 > threshold 4" },
          ],
        },
        {
          title: "All five 3×3 squares are too big",
          body:
            "Sliding the square right gives 18, then 27, 27 and 27 - every 3×3 square exceeds 4.\n\nSo the `if` never fires for `s = 3` and `best` stays 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "out", "0,1": "out", "0,2": "out",
                "1,0": "out", "1,1": "out", "1,2": "out",
                "2,0": "out", "2,1": "out", "2,2": "out",
              },
              caption: "the square at (0,0) is rejected - and so are the other four",
            },
            {
              kind: "vars",
              items: [
                { name: "3×3 sums", value: "15, 18, 27, 27, 27" },
                { name: "threshold", value: "4" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every side has been tried, so return `best = 2`.\n\nThe cost: each side touches up to `m·n` squares and adds `s²` cells per square - far too slow once the matrix is 300×300.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "largest side with sum ≤ 4" },
          ],
        },
      ],
    },
    {
      id: "prefix-scan",
      name: "Prefix sums + scan",
      tagline: "Build a 2D prefix table once, then every square sum is four lookups - scan side lengths from big to small.",
      time: "O(m·n·min(m, n))",
      space: "O(m·n)",
      pseudocode: [
        "pre = 2D prefix sums of mat",
        "for s in min(m, n) down to 1:",
        "    for r in s-1..m-1:",
        "        for c in s-1..n-1:",
        "            total = pre[r+1][c+1] - pre[r+1-s][c+1] - pre[r+1][c+1-s] + pre[r+1-s][c+1-s]",
        "            if total <= threshold:",
        "                return s",
        "return 0",
      ],
      code: `def max_side_length(mat, threshold):
    m, n = len(mat), len(mat[0])
    pre = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + mat[i][j]
    for s in range(min(m, n), 0, -1):
        for r in range(s - 1, m):
            for c in range(s - 1, n):
                total = pre[r + 1][c + 1] - pre[r + 1 - s][c + 1] - pre[r + 1][c + 1 - s] + pre[r + 1 - s][c + 1 - s]
                if total <= threshold:
                    return s
    return 0`,
      steps: [
        {
          title: "Prefix sums: reuse overlapping work",
          body:
            "Brute force re-adds the same cells for every square. A 2D prefix table fixes that: `pre[i][j]` will hold the sum of everything above and left of `(i, j)`.\n\nOne extra row and column of zeros makes the formula work at the borders without special cases.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
            },
            { kind: "vars", label: "pre", items: [{ name: "shape", value: "(m+1) × (n+1) = 4 × 8" }] },
          ],
        },
        {
          title: "Fill the prefix table",
          body:
            "Each entry is built from three neighbours plus the new cell: `pre[i][j] = pre[i-1][j] + pre[i][j-1] - pre[i-1][j-1] + mat[i-1][j-1]`.\n\nThe bottom-right corner `pre[3][7] = 48` is the sum of the whole matrix - a quick sanity check.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pre",
              rows: [
                [0, 0, 0, 0, 0, 0, 0, 0],
                [0, 1, 2, 5, 7, 11, 14, 16],
                [0, 2, 4, 10, 14, 22, 28, 32],
                [0, 3, 6, 15, 21, 33, 42, 48],
              ],
              states: { "1,1": "active", "3,7": "found" },
              caption: "pre[i][j] = sum of mat rows < i and cols < j",
            },
          ],
        },
        {
          title: "Any square in four lookups",
          body:
            "For a square of side `s` with bottom-right corner `(r, c)`: take the big rectangle, subtract the strip above, subtract the strip on the left, and add back the corner that was removed twice.\n\nFor the 2×2 square ending at (2,4): `33 − 11 − 15 + 5 = 12` - and indeed rows 1-2, columns 3-4 hold 2+4+2+4 = 12.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "1,3": "compare", "1,4": "compare", "2,3": "compare", "2,4": "compare" },
            },
            {
              kind: "matrix",
              label: "pre",
              rows: [
                [0, 0, 0, 0, 0, 0, 0, 0],
                [0, 1, 2, 5, 7, 11, 14, 16],
                [0, 2, 4, 10, 14, 22, 28, 32],
                [0, 3, 6, 15, 21, 33, 42, 48],
              ],
              states: { "3,5": "found", "1,5": "compare", "3,3": "compare", "1,3": "active" },
              caption: "pre[3][5] − pre[1][5] − pre[3][3] + pre[1][3]",
            },
            { kind: "calc", left: "33 − 11 − 15", op: "+", right: "5", result: "12" },
          ],
        },
        {
          title: "Scan from the biggest side down",
          body:
            "Now the outer loop runs `s` from `min(m, n) = 3` down to 1. The first side that fits anywhere is immediately the answer - smaller sides cannot beat it.\n\nFor `s = 3` the bottom-right corner must satisfy `r >= 2` and `c >= 2`, so there are five candidate squares.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
            },
            { kind: "vars", items: [{ name: "s", value: "3" }, { name: "r", value: "2" }, { name: "c", value: "2" }] },
          ],
        },
        {
          title: "First 3×3 square: 15",
          body:
            "Bottom-right (2,2): `pre[3][3] − pre[0][3] − pre[3][0] + pre[0][0] = 15 − 0 − 0 + 0 = 15`.\n\nEquivalently, each row sums to 5 and there are three rows.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "compare", "0,1": "compare", "0,2": "compare",
                "1,0": "compare", "1,1": "compare", "1,2": "compare",
                "2,0": "compare", "2,1": "compare", "2,2": "compare",
              },
            },
            { kind: "calc", left: "5 + 5", op: "+", right: "5", result: "15", verdict: "too-big", verdictText: "15 > threshold 4" },
          ],
        },
        {
          title: "All five 3×3 squares fail",
          body:
            "The five totals are 15, 18, 27, 27 and 27 - none is ≤ 4, so `s = 3` is rejected and the loop drops to `s = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "out", "0,1": "out", "0,2": "out",
                "1,0": "out", "1,1": "out", "1,2": "out",
                "2,0": "out", "2,1": "out", "2,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "3×3 sums", value: "15, 18, 27, 27, 27" },
                { name: "s now", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 2: the first square fits",
          body:
            "Bottom-right (1,1): `pre[2][2] − pre[0][2] − pre[2][0] + pre[0][0] = 4 − 0 − 0 + 0 = 4`.\n\n`4 <= 4`, so we return 2 right away without checking any other 2×2 square.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", label: "row 0 + row 1", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 ≤ threshold 4 → fits" },
          ],
        },
        {
          title: "Return s = 2",
          body:
            "The descending scan paid off: the first success is the maximum. Return 2.\n\nWorst case - when the answer is 0 - every side is still tested: `min(m, n)` scans of `m·n` squares each.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "first side that fits while scanning downwards" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Prefix sums + binary search",
      tagline: "Fitting is monotone - if side s fits, every smaller side fits - so binary search the largest fitting side.",
      time: "O(m·n·log(min(m, n)))",
      space: "O(m·n)",
      pseudocode: [
        "pre = 2D prefix sums",
        "lo, hi, best = 1, min(m, n), 0",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if any mid×mid square has sum <= threshold:",
        "        best = mid",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return best",
      ],
      code: `def max_side_length(mat, threshold):
    m, n = len(mat), len(mat[0])
    pre = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + mat[i][j]

    def fits(s):
        for r in range(s - 1, m):
            for c in range(s - 1, n):
                total = pre[r + 1][c + 1] - pre[r + 1 - s][c + 1] - pre[r + 1][c + 1 - s] + pre[r + 1 - s][c + 1 - s]
                if total <= threshold:
                    return True
        return False

    lo, hi, best = 1, min(m, n), 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if fits(mid):
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return best`,
      steps: [
        {
          title: "The answer is monotone",
          body:
            "If a square of side `s` fits, every smaller square inside it also fits - removing cells can only lower the sum, since all values are non-negative.\n\nSo `fits(s)` looks like ✓ ✓ ✓ ✗ ✗: once it fails it never succeeds again. Binary search can find the last ✓ in `log(min(m, n))` probes instead of trying every side.",
          pseudoLine: 2,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body: "Probe side 2 first - the middle of the range.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
            },
          ],
        },
        {
          title: "fits(2): the first 2×2 is 4",
          body:
            "`fits(2)` scans 2×2 squares and returns as soon as one fits. At (0,0): `4 − 0 − 0 + 0 = 4 <= 4` → True.\n\nOne square was enough - no need to look further.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 ≤ threshold 4 → fits(2) is True" },
          ],
        },
        {
          title: "Fits → record best = 2",
          body:
            "A fitting side is a candidate answer, so save it: `best = 2`.\n\nWe keep it even if a larger side later fails - 2 remains the best known.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Search higher: lo = 3",
          body: "Move the lower bound above the fitting side: `lo = mid + 1 = 3`. The range is now `[3, 3]`.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "new" },
                { name: "hi", value: "3" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 3) // 2 = 3",
          body: "Only side 3 is left in the range - probe it.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "fits(3): all five squares fail",
          body:
            "The 3×3 totals are 15, 18, 27, 27 and 27 - every one above 4, so `fits(3)` returns False.\n\nEach square costs four lookups, but there are only five of them.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "out", "0,1": "out", "0,2": "out",
                "1,0": "out", "1,1": "out", "1,2": "out",
                "2,0": "out", "2,1": "out", "2,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "3×3 sums", value: "15, 18, 27, 27, 27" },
                { name: "fits(3)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Too big → hi = 2",
          body: "Shrink the upper bound: `hi = mid − 1 = 2`. Now `lo = 3` is greater than `hi = 2`, so the loop ends.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "2", state: "new" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The range is empty, so return the best fitting side ever recorded: 2.\n\nOnly two probes were needed (sides 2 and 3) instead of three - and with `min(m, n) = 300` it would be 9 probes instead of 300.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m·n·log(min(m, n))) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "incremental",
      name: "Incremental best",
      tagline: "Keep a running best and, at each bottom-right corner, try only side best+1 - it can grow by at most one.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "pre = 2D prefix sums",
        "best = 0",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        while best+1 fits at (r, c) as bottom-right:",
        "            best += 1",
        "return best",
      ],
      code: `def max_side_length(mat, threshold):
    m, n = len(mat), len(mat[0])
    pre = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + mat[i][j]

    def square(r, c, s):
        return pre[r + 1][c + 1] - pre[r + 1 - s][c + 1] - pre[r + 1][c + 1 - s] + pre[r + 1 - s][c + 1 - s]

    best = 0
    for r in range(m):
        for c in range(n):
            while r >= best and c >= best and square(r, c, best + 1) <= threshold:
                best += 1
    return best`,
      steps: [
        {
          title: "best can only grow by one",
          body:
            "Binary search jumps around, but there is a stronger fact we can exploit: at each bottom-right corner `(r, c)` we only need to test side `best + 1`.\n\nIf it fits, `best` becomes `best + 1`; if it does not, no larger square at that corner can fit either, because it would contain the failing one. And a square of side `best + 1` needs `r >= best` and `c >= best` just to exist.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "next side to test", value: "best + 1 = 1" },
              ],
            },
          ],
        },
        {
          title: "(0,0): side 1 fits → best = 1",
          body:
            "Start at the top-left corner. `best + 1 = 1` fits (the cell is 1 ≤ 4), so `best = 1`.\n\nTry again at the same corner: side 2 would need `r >= 1`, but `r = 0` - the bounds check stops the loop.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "new" },
                { name: "r, c", value: "0, 0" },
              ],
            },
          ],
        },
        {
          title: "Row 0 is skipped by the bounds check",
          body:
            "For every remaining cell of row 0, `r = 0 < best = 1` - no square of side 2 can end there.\n\nSo six cells cost one comparison each and zero prefix lookups.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,1": "muted", "0,2": "muted", "0,3": "muted", "0,4": "muted", "0,5": "muted", "0,6": "muted" },
              caption: "r < best → no side-2 square can end in row 0",
            },
            { kind: "vars", items: [{ name: "skipped", value: "6 cells" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "(1,1): side 2 fits → best = 2",
          body:
            "At (1,1) the bounds hold and the 2×2 square sums to `2 + 2 = 4 <= 4` - so `best` becomes 2.\n\nImmediately after, side 3 needs `r >= 2`; (1,1) cannot host it.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 ≤ 4 → best = 2" },
          ],
        },
        {
          title: "(2,2): side 3 is 15 → stop",
          body:
            "Now the first corner that can host side 3: (2,2). Its 3×3 sum is `5 + 5 + 5 = 15`, which is above 4.\n\nNo square of side 3 ends at (2,2) - and no side-4 square can either, since it would contain this one.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
                [1, 1, 3, 2, 4, 3, 2],
              ],
              states: {
                "0,0": "out", "0,1": "out", "0,2": "out",
                "1,0": "out", "1,1": "out", "1,2": "out",
                "2,0": "out", "2,1": "out", "2,2": "out",
              },
            },
            { kind: "calc", left: "5 + 5", op: "+", right: "5", result: "15", verdict: "too-big", verdictText: "15 > 4 → best stays 2" },
          ],
        },
        {
          title: "Every later corner fails too",
          body:
            "Sliding along row 2: (2,3) gives 18, and (2,4), (2,5), (2,6) all give 27. None fits, so `best` never moves again.\n\nEach cell did at most one failing check.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(2,3)", value: "18 > 4" },
                { name: "(2,4)", value: "27 > 4" },
                { name: "(2,5)", value: "27 > 4" },
                { name: "(2,6)", value: "27 > 4" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Total work: one failed check per cell, plus at most `min(m, n)` successful checks - because `best` only ever increases. That is O(m·n), better than binary search's extra log factor.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
