import type { Lesson } from "../../lib/types";

export const minimizeTheDifference: Lesson = {
  question: 1981,
  statement:
    "You are given an `m x n` matrix `mat` and an integer `target`. Choose exactly one element from each row and add them. Return the minimum possible absolute difference between `target` and the sum of the chosen elements.",
  example: {
    input: "mat = [[1,2,3],[4,5,6],[7,8,9]], target = 13",
    output: "0",
    explanation: "One possible choice is 1 + 5 + 7 = 13, so |13 − 13| = 0.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "all-combinations",
      name: "All combinations",
      tagline: "Build every possible pick - one element per row - and keep the closest sum.",
      time: "O(m · nᵐ)",
      space: "O(m)",
      pseudocode: [
        "best = infinity",
        "for combo in product(*mat):        # one element from each row",
        "    total = sum(combo)",
        "    best = min(best, abs(target - total))",
        "return best",
      ],
      code: `from itertools import product

def minimize_the_difference(mat, target):
    best = float('inf')
    for combo in product(*mat):
        total = sum(combo)
        best = min(best, abs(target - total))
    return best`,
      steps: [
        {
          title: "27 combinations to check",
          body:
            "`product(*mat)` yields every way to pick one element from each row: 3 rows × 3 choices each = 27 combinations.\n\nThe loop computes each sum and keeps the smallest difference found so far, starting from infinity.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "3" },
                { name: "choices per row", value: "3" },
                { name: "combinations", value: "3 × 3 × 3 = 27" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First combo: 1 + 4 + 7 = 12",
          body:
            "The iterator varies the last row fastest, so the first combination takes column 0 from every row: `(1, 4, 7)`.\n\nAdd exactly those three cells: `1 + 4 + 7 = 12`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "combo", value: "(1, 4, 7)" },
                { name: "total", value: "12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "|13 − 12| = 1 → best = 1",
          body:
            "The difference is `13 − 12 = 1`, so `best` drops from infinity to 1.\n\nEvery later combination must be closer than 1 to matter.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "12",
              result: "1",
              verdict: "too-small",
              verdictText: "sum 12 is below target 13",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Third combo: 1 + 4 + 8 = 13",
          body:
            "The last column advances first, so after `(1, 4, 7)` comes `(1, 4, 8)` - still exactly one element per row.\n\n`1 + 4 + 8 = 13`, exactly the target.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "1,0": "active", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "combo", value: "(1, 4, 8)" },
                { name: "total", value: "13", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Difference 0 → best = 0",
          body:
            "`|13 − 13| = 0`. An absolute difference is never negative, so `best = 0` is final - even though the loop keeps enumerating.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "13",
              result: "0",
              verdict: "match",
              verdictText: "sum equals target",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "0", state: "found" }],
            },
          ],
        },
        {
          title: "Return best = 0",
          body:
            "All remaining combinations cannot beat 0. Return it.\n\n27 is tiny, but the count is `n^m`: a 10 × 10 matrix already has 10 billion combinations - that is why the DP approaches exist.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "1,0": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "0", sub: "1 + 4 + 8 = 13" },
          ],
        },
      ],
    },
    {
      id: "reachable-sums",
      name: "Reachable sums",
      tagline: "Track every sum reachable after each row; duplicates collapse into one set.",
      time: "O(m · n · S)",
      space: "O(S)",
      pseudocode: [
        "sums = {0}",
        "for row in mat:",
        "    sums = {s + x for s in sums for x in row}",
        "return min(abs(target - s) for s in sums)",
      ],
      code: `def minimize_the_difference(mat, target):
    sums = {0}
    for row in mat:
        sums = {s + x for s in sums for x in row}
    return min(abs(target - s) for s in sums)`,
      steps: [
        {
          title: "Start with sums = {0}",
          body:
            "Instead of remembering whole combinations, remember only the sums they produce. Before any row the only sum is 0.\n\nEach row will add one chosen value to every sum in the set.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sums", values: [0] },
            {
              kind: "vars",
              items: [{ name: "rows left", value: "3" }],
            },
          ],
        },
        {
          title: "Row 1 adds 1, 2, 3",
          body:
            "For each existing sum (just 0) and each value in row 1, add: `0+1`, `0+2`, `0+3` → `{1, 2, 3}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "sums", values: [1, 2, 3] },
          ],
        },
        {
          title: "Row 2: 9 sums collapse to 5",
          body:
            "Each of `{1,2,3}` pairs with each of `{4,5,6}`: 9 additions. But 6, 7 and 8 are produced more than once, so the set keeps only `{5,6,7,8,9}`.\n\nCollapsing duplicates is the whole advantage over enumerating combinations.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            { kind: "array", label: "sums", values: [5, 6, 7, 8, 9] },
          ],
        },
        {
          title: "Row 3: sums span 12 to 18",
          body:
            "Adding `{7,8,9}` to `{5,...,9}` covers every value from 12 to 18 - 7 sums instead of 27 combinations.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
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
            },
            { kind: "array", label: "sums", values: [12, 13, 14, 15, 16, 17, 18] },
          ],
        },
        {
          title: "Closest sum: 13 → 0",
          body:
            "Scan the final set for the smallest `|13 − s|`. The sum 13 is present (`1 + 5 + 7`), so the answer is 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sums",
              values: [12, 13, 14, 15, 16, 17, 18],
              states: { 1: "found" },
            },
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "13",
              result: "0",
              verdict: "match",
              verdictText: "closest reachable sum",
            },
            { kind: "answer", label: "return", value: "0", sub: "1 + 5 + 7 = 13" },
          ],
        },
      ],
    },
    {
      id: "pruned-subset-dp",
      name: "Pruned subset DP",
      tagline: "Taking every row minimum already guarantees a difference - never keep a sum that cannot beat it.",
      time: "O(m · n · target)",
      space: "O(target)",
      pseudocode: [
        "chosen_min = sum(min(row) for row in mat)",
        "if chosen_min >= target:",
        "    return chosen_min - target",
        "limit = 2 * target - chosen_min",
        "sums = {0}",
        "for row in mat:",
        "    sums = {s + x for s in sums for x in row if s + x < limit}",
        "return min(abs(target - s) for s in sums)",
      ],
      code: `def minimize_the_difference(mat, target):
    chosen_min = sum(min(row) for row in mat)
    if chosen_min >= target:
        return chosen_min - target
    limit = 2 * target - chosen_min
    sums = {0}
    for row in mat:
        sums = {s + x for s in sums for x in row if s + x < limit}
    return min(abs(target - s) for s in sums)`,
      steps: [
        {
          title: "Free bound: take every row minimum",
          body:
            "Choosing the smallest value in each row is always allowed: here `1 + 4 + 7 = 12`. That single choice already guarantees a difference of `13 − 12 = 1`.\n\nThe optimal answer can only be better than 1 or equal to it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [{ name: "chosen_min", value: "1 + 4 + 7 = 12", state: "new" }],
            },
          ],
        },
        {
          title: "12 < 13 → keep searching",
          body:
            "Compare the bound with the target: `12 < 13`, so the shortcut `return chosen_min - target` does not apply. We must search sums - but only sums that can beat 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "12",
              result: "1",
              verdict: "too-small",
              verdictText: "12 is below target → no early return",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "13" },
                { name: "chosen_min", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Prune at limit = 14",
          body:
            "The best guaranteed difference is 1. A sum `s ≥ 14` has `|13 − s| ≥ 1`, so it can at best tie - never improve. Keep only `s < 14`.\n\n`limit = 2 × target − chosen_min = 26 − 12 = 14`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "26",
              op: "−",
              right: "12",
              result: "14",
              verdictText: "drop every sum ≥ 14",
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "14", state: "new" },
                { name: "keep", value: "s < 14" },
              ],
            },
          ],
        },
        {
          title: "Row 1 → {1, 2, 3}",
          body: "Same expansion as before, now filtered by `< 14`: all of `1, 2, 3` pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "sums", values: [1, 2, 3] },
          ],
        },
        {
          title: "Row 2 → {5, ..., 9}",
          body:
            "`{1,2,3} + {4,5,6}` gives `5..9`; the largest is 9, still under the limit. Nothing is pruned yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            { kind: "array", label: "sums", values: [5, 6, 7, 8, 9] },
          ],
        },
        {
          title: "Row 3 → only {12, 13}",
          body:
            "Expanding gives 12 through 18, but the filter drops everything from 14 up. What survives is `{12, 13}`: 12 from `5+7`, 13 from `5+8` or `6+7`.\n\n14 would exactly tie the all-minimum pick, so pruning it costs nothing.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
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
            },
            {
              kind: "array",
              label: "sums",
              values: [12, 13],
              states: { 1: "found" },
              caption: "14 through 18 were filtered out by s < limit",
            },
          ],
        },
        {
          title: "Closest is 13 → return 0",
          body:
            "`min(|13 − 12|, |13 − 13|) = 0`. The search stayed inside a window of size 14 instead of exploring 27 combinations - and that window is bounded by the target, not by the number of combinations.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "13",
              result: "0",
              verdict: "match",
              verdictText: "13 is in the pruned set",
            },
            { kind: "answer", label: "return", value: "0", sub: "1 + 5 + 7 = 13" },
          ],
        },
      ],
    },
  ],
};
