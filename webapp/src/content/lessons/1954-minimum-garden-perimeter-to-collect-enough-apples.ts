import type { Lesson } from "../../lib/types";

export const minimumGardenPerimeter: Lesson = {
  question: 1954,
  statement:
    "An infinite 2D grid has an apple tree at every integer coordinate `(i, j)`, and the tree at `(i, j)` grows `|i| + |j|` apples. You buy an axis-aligned square plot centered at `(0, 0)`. Return the minimum perimeter of a plot that contains at least `neededApples` apples.",
  example: {
    input: "neededApples = 13",
    output: "16",
    explanation:
      "A square of radius 1 holds 3×3 trees worth 12 apples - not enough. Radius 2 holds 5×5 trees worth 60 apples, so the perimeter is 8·2 = 16.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Grow the square one ring at a time and literally add |i| + |j| for every tree inside it.",
      time: "O(r³) per answer",
      space: "O(1)",
      pseudocode: [
        "r = 1",
        "while True:",
        "    total = 0",
        "    for i in -r..r:",
        "        for j in -r..r:",
        "            total += abs(i) + abs(j)",
        "    if total >= neededApples:",
        "        return 8 * r",
        "    r += 1",
      ],
      code: `def minimum_perimeter(neededApples):
    r = 1
    while True:
        total = 0
        for i in range(-r, r + 1):
            for j in range(-r, r + 1):
                total += abs(i) + abs(j)
        if total >= neededApples:
            return 8 * r
        r += 1`,
      steps: [
        {
          title: "r = 1: buy the 3×3 centre",
          body:
            "A plot of radius `r` spans every coordinate from `-r` to `r` on both axes, so it holds `(2r + 1)²` trees and has perimeter `8r`. Start with the smallest useful square, `r = 1`.\n\nThe 3×3 centre is highlighted - the outer ring is not bought yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "apples per tree, |i| + |j|",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              states: {
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "0,4": "muted",
                "1,0": "muted",
                "1,4": "muted",
                "2,0": "muted",
                "2,4": "muted",
                "3,0": "muted",
                "3,4": "muted",
                "4,0": "muted",
                "4,1": "muted",
                "4,2": "muted",
                "4,3": "muted",
                "4,4": "muted",
              },
              caption: "the r = 1 plot is the 3×3 centre",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "neededApples", value: "13" },
              ],
            },
          ],
        },
        {
          title: "Add every tree: 5 + 2 + 5",
          body:
            "The double loop literally visits every tree in the plot and adds `|i| + |j|`. Row by row the 3×3 square gives 5, 2 and 5.\n\n`total = 5 + 2 + 5 = 12` apples.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "the apples just added",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              states: {
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
                "2,1": "compare",
                "2,2": "compare",
                "2,3": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
              },
              caption: "row sums: 5 + 2 + 5 = 12",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "12", state: "active" },
                { name: "neededApples", value: "13" },
              ],
            },
          ],
        },
        {
          title: "12 < 13: not enough",
          body:
            "Compare the collected total with `neededApples = 13`: 12 is smaller, so the `if` does not return.\n\nThe plot must grow.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "total >= neededApples",
              left: "12",
              op: "≥",
              right: "13",
              result: "False",
              verdict: "too-small",
              verdictText: "12 apples is short of 13",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "12" },
                { name: "neededApples", value: "13" },
                { name: "r", value: "1 → 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Grow to r = 2",
          body:
            "`r += 1` makes the plot one ring bigger: 5×5 trees, perimeter `8·2 = 16`. The loops start over and sum this larger square.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "apples per tree, r = 2",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "0,4": "active",
                "1,0": "active",
                "1,4": "active",
                "2,0": "active",
                "2,4": "active",
                "3,0": "active",
                "3,4": "active",
                "4,0": "active",
                "4,1": "active",
                "4,2": "active",
                "4,3": "active",
                "4,4": "active",
              },
              caption: "the new outer ring is now included",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2", state: "new" },
                { name: "perimeter", value: "8 · 2 = 16" },
              ],
            },
          ],
        },
        {
          title: "Add every tree: 16 + 11 + 6 + 11 + 16",
          body:
            "The five rows of the 5×5 square sum to 16, 11, 6, 11 and 16.\n\n`total = 16 + 11 + 6 + 11 + 16 = 60` apples.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "row sums",
              values: [16, 11, 6, 11, 16],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "16 + 11 + 6 + 11 + 16 = 60",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "60", state: "active" },
                { name: "neededApples", value: "13" },
              ],
            },
          ],
        },
        {
          title: "60 ≥ 13 → return 16",
          body:
            "This time the `if` succeeds, so the function returns `8 * r = 8 * 2 = 16`.\n\nCorrect - but notice how many trees were re-added just to reach a square that already fit.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "total >= neededApples",
              left: "60",
              op: "≥",
              right: "13",
              result: "True",
              verdict: "match",
              verdictText: "enough apples",
            },
            { kind: "answer", label: "return", value: "16", sub: "8 · r = 8 · 2" },
          ],
        },
      ],
    },
    {
      id: "row-sum-formula",
      name: "Row sums + linear scan",
      tagline: "Sum a whole row in one shot, turn the square into a cubic, then walk r upward until it is enough.",
      time: "O(∛neededApples)",
      space: "O(1)",
      pseudocode: [
        "r = 1",
        "while r * (2*r + 1) * (2*r + 2) < neededApples:",
        "    r += 1",
        "return 8 * r",
      ],
      code: `def minimum_perimeter(neededApples):
    r = 1
    while r * (2 * r + 1) * (2 * r + 2) < neededApples:
        r += 1
    return 8 * r`,
      steps: [
        {
          title: "Same square, smarter sum",
          body:
            "Instead of visiting trees one by one, sum a whole row at a time and get a closed formula. For `r = 1` we already know the answer: `1·3·4 = 12`.\n\nDerive the formula on the `r = 2` square.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "r = 1 square",
              rows: [
                [2, 1, 2],
                [1, 0, 1],
                [2, 1, 2],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "r = 1 → 12 apples",
            },
            {
              kind: "vars",
              items: [
                { name: "apples(1)", value: "12" },
                { name: "apples(2)", value: "60" },
              ],
            },
          ],
        },
        {
          title: "One row at distance i",
          body:
            "Look at the top row `i = 2` of the `r = 2` square: 4, 3, 2, 3, 4. Each of its `2r + 1 = 5` trees contributes `|i| = 2` from the row offset, and the `|j|` parts add up to `2·(1 + ... + r) = r(r+1) = 6`.\n\nSo a row sums to `(2r+1)·|i| + r(r+1) = 5·2 + 6 = 16`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "top row of r = 2",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active", "0,4": "active" },
              caption: "4 + 3 + 2 + 3 + 4 = 16",
            },
            {
              kind: "calc",
              label: "row i",
              left: "(2r+1)·|i| + r(r+1)",
              op: "=",
              right: "5·2 + 6",
              result: "16",
            },
          ],
        },
        {
          title: "All rows: r(2r+1)(2r+2)",
          body:
            "Rows mirror around the centre, so adding them is an arithmetic series: `2·(16 + 11) + 6 = 60`. In general the total collapses to `r(2r+1)(2r+2)`.\n\nThat one cubic replaces the whole double loop.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "row sums for r = 2",
              values: [16, 11, 6, 11, 16],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "compare", 4: "compare" },
              caption: "2·(16 + 11) + 6 = 60",
            },
            {
              kind: "calc",
              label: "total apples",
              left: "r(2r+1)(2r+2)",
              op: "=",
              right: "2·5·6",
              result: "60",
            },
          ],
        },
        {
          title: "r = 1: 12 < 13",
          body:
            "Walk `r` upward and evaluate the cubic. At `r = 1`: `1·3·4 = 12`, still short of 13, so the loop continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "r = 1 square",
              rows: [
                [2, 1, 2],
                [1, 0, 1],
                [2, 1, 2],
              ],
              caption: "only the centre 3×3 counts",
            },
            {
              kind: "calc",
              label: "apples(1)",
              left: "r(2r+1)(2r+2)",
              op: "=",
              right: "1·3·4",
              result: "12",
              verdict: "too-small",
              verdictText: "12 < 13 → r = 2",
            },
          ],
        },
        {
          title: "r = 2: 60 ≥ 13 → stop",
          body:
            "At `r = 2`: `2·5·6 = 60`, which is at least 13, so the loop ends with `r = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "r = 2 square",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "0,4": "found",
                "1,0": "found",
                "1,4": "found",
                "2,0": "found",
                "2,4": "found",
                "3,0": "found",
                "3,4": "found",
                "4,0": "found",
                "4,1": "found",
                "4,2": "found",
                "4,3": "found",
                "4,4": "found",
              },
              caption: "60 apples is plenty",
            },
            {
              kind: "calc",
              label: "apples(2)",
              left: "r(2r+1)(2r+2)",
              op: "=",
              right: "2·5·6",
              result: "60",
              verdict: "match",
              verdictText: "60 ≥ 13 → loop ends",
            },
          ],
        },
        {
          title: "Return 8r = 16",
          body:
            "The plot radius is 2, so the perimeter is `8 * 2 = 16`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "16", sub: "O(∛neededApples) time · O(1) space" }],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on r",
      tagline: "The apple count only grows with r, so double an upper bound and binary-search the first r that is enough.",
      time: "O(log neededApples)",
      space: "O(1)",
      pseudocode: [
        "def apples(r):",
        "    return r * (2*r + 1) * (2*r + 2)",
        "lo, hi = 1, 1",
        "while apples(hi) < neededApples:",
        "    hi *= 2",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if apples(mid) >= neededApples:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return 8 * lo",
      ],
      code: `def minimum_perimeter(neededApples):
    def apples(r):
        return r * (2 * r + 1) * (2 * r + 2)
    lo, hi = 1, 1
    while apples(hi) < neededApples:
        hi *= 2
    while lo < hi:
        mid = (lo + hi) // 2
        if apples(mid) >= neededApples:
            hi = mid
        else:
            lo = mid + 1
    return 8 * lo`,
      steps: [
        {
          title: "apples(r) in one line",
          body:
            "Binary search needs one monotone function. `apples(r) = r(2r+1)(2r+2)` counts the apples in a plot of radius `r`, and it only ever grows: 12, 60, 168 for r = 1, 2, 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "r = 1 square",
              rows: [
                [2, 1, 2],
                [1, 0, 1],
                [2, 1, 2],
              ],
              caption: "r = 1 → 12 apples",
            },
            {
              kind: "vars",
              items: [
                { name: "apples(1)", value: "12" },
                { name: "apples(2)", value: "60" },
                { name: "apples(3)", value: "168" },
              ],
            },
          ],
        },
        {
          title: "Bracket: lo = hi = 1",
          body:
            "Start with the smallest candidate on both ends of the range. The doubling loop will push `hi` up until it is a valid upper bound.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "apples(1) = 12 < 13",
          body:
            "Evaluate the bound: `1·3·4 = 12`, not enough, so `hi` must grow.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "apples(hi) at hi = 1",
              left: "apples(1)",
              op: "=",
              right: "1·3·4",
              result: "12",
              verdict: "too-small",
              verdictText: "12 < 13 → double hi",
            },
          ],
        },
        {
          title: "hi doubles to 2",
          body:
            "`hi *= 2` gives `hi = 2`. The candidate square doubles its radius, and the bracket is now `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "apples(2) = 60 ≥ 13: bracket [1, 2]",
          body:
            "`2·5·6 = 60` is enough, so the doubling loop stops. The answer is somewhere in `[1, 2]` - the search now narrows that bracket.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "r = 2 square",
              rows: [
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ],
              caption: "r = 2 → 60 apples",
            },
            {
              kind: "calc",
              label: "apples(hi) at hi = 2",
              left: "apples(2)",
              op: "=",
              right: "2·5·6",
              result: "60",
              verdict: "match",
              verdictText: "60 ≥ 13 → stop doubling",
            },
          ],
        },
        {
          title: "mid = (1 + 2) // 2 = 1",
          body:
            "Binary search probes the middle of the bracket. With `lo = 1` and `hi = 2`, `mid` is 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2" },
                { name: "mid", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "12 < 13 → lo = mid + 1 = 2",
          body:
            "`apples(1) = 12` is too few, so no radius ≤ 1 can be the answer: move `lo` past `mid`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "apples(mid) at mid = 1",
              left: "apples(1)",
              op: "=",
              right: "1·3·4",
              result: "12",
              verdict: "too-small",
              verdictText: "12 < 13 → go right",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1 → 2", state: "new" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "lo == hi → return 8·2 = 16",
          body:
            "The bracket collapsed to `r = 2`, the first radius with enough apples. Only a logarithmic number of probes was needed.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "16", sub: "O(log neededApples) time · O(1) space" }],
        },
      ],
    },
  ],
};
