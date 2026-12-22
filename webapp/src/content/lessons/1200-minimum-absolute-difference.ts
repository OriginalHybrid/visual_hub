import type { Lesson } from "../../lib/types";

export const minimumAbsoluteDifference: Lesson = {
  question: 1200,
  statement:
    "Given an array of distinct integers `arr`, find every pair of elements whose absolute difference equals the minimum absolute difference of any two elements. Each pair is returned as `[a, b]` with `a < b`, and the list of pairs is sorted ascending.",
  example: {
    input: "arr = [4, 2, 1, 3]",
    output: "[[1, 2], [2, 3], [3, 4]]",
    explanation:
      "The six pair differences are 2, 3, 1, 1, 1 and 2 - the minimum is 1, reached by three pairs.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force (all pairs)",
      tagline: "Compare every pair, keep the smallest difference seen, collect every tie.",
      time: "O(n²)",
      space: "O(1) extra (output aside)",
      pseudocode: [
        "best = inf; pairs = []",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        d = abs(arr[i] - arr[j])",
        "        if d < best:",
        "            best, pairs = d, [sorted pair]",
        "        elif d == best:",
        "            pairs.append(sorted pair)",
        "return sorted(pairs)",
      ],
      code: `def minimum_abs_difference(arr):
    best = float("inf")
    pairs = []
    for i in range(len(arr)):
        for j in range(i + 1, len(arr)):
            d = abs(arr[i] - arr[j])
            if d < best:
                best, pairs = d, [sorted([arr[i], arr[j]])]
            elif d == best:
                pairs.append(sorted([arr[i], arr[j]]))
    return sorted(pairs)`,
      steps: [
        {
          title: "Start with best = ∞",
          body:
            "We want every pair whose difference equals the global minimum, so first we need that minimum. `best` starts at infinity - any first difference beats it - and `pairs` collects the winners.\n\nWith `n = 4` there are 4·3/2 = 6 pairs to test.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [4, 2, 1, 3] },
            { kind: "vars", items: [{ name: "best", value: "∞" }, { name: "pairs", value: "[]" }] },
          ],
        },
        {
          title: "First pair: |4 − 2|",
          body:
            "Pin `i = 0` (value 4) and let `j` walk right: the first pair is `(4, 2)`.\n\nCompute the difference before deciding anything: `|4 − 2| = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "|4 − 2|", tone: "amber" }],
            },
            { kind: "calc", label: "d = |arr[i] − arr[j]|", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "2 < ∞ → record it",
          body:
            "The first difference always wins: `2 < ∞`, so `best = 2` and the pair is stored as `[2, 4]` - sorted, because the answer wants `a < b`.\n\n`pairs` now holds one entry.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "active" },
                { name: "pairs", value: "[[2, 4]]" },
              ],
            },
          ],
        },
        {
          title: "Next pair: |4 − 1| = 3",
          body:
            "`j` advances to index 2. Compute `|4 − 1| = 3`.\n\n3 is larger than `best = 2`, so nothing is recorded - while a difference of 2 exists, 3 can never be minimal.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "|4 − 1|", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2 → ignored",
            },
          ],
        },
        {
          title: "Next pair: |4 − 3| = 1",
          body:
            "`j` advances to index 3 - the last partner for `i = 0`. Compute `|4 − 3| = 1`.\n\nThis is smaller than the current best 2, so it is about to replace it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 3, label: "|4 − 3|", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "1 < 2 → new best",
          body:
            "A smaller difference was found, so the old collection is thrown away: `best = 1` and `pairs = [[3, 4]]`.\n\nThe pair `[2, 4]` disappears - it was only minimal while no smaller difference existed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "active" },
                { name: "pairs", value: "[[3, 4]]" },
              ],
            },
          ],
        },
        {
          title: "i = 1: |2 − 1| = 1",
          body:
            "The outer loop moves to `i = 1` (value 2) and `j` restarts at index 2 (value 1). Compute `|2 − 1| = 1`.\n\nIt equals `best` - and equal differences are the ones we keep, not the ones we drop.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "|2 − 1|", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "equals best 1 → collect",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Ties append to pairs",
          body:
            "The `elif` branch appends `[1, 2]`, giving `[[3, 4], [1, 2]]`.\n\nThe last two pairs follow the same rule: `|2 − 3| = 1` appends `[2, 3]`, while `|1 − 3| = 2` is ignored. Final collection: `[[3, 4], [1, 2], [2, 3]]` - in discovery order, not sorted.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 1, 3],
              states: { 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "pairs (discovery order)",
              entries: [
                { key: "[3, 4]", value: "diff 1" },
                { key: "[1, 2]", value: "diff 1", state: "found" },
                { key: "[2, 3]", value: "diff 1" },
              ],
            },
          ],
        },
        {
          title: "Sort → [[1, 2], [2, 3], [3, 4]]",
          body:
            "The result must be ascending, but brute force finds pairs in index order - so the last line sorts them.\n\nAll 6 pairs were compared. For `n = 10⁵` that is about 5·10⁹ checks - the reason the next approach sorts first.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1, 2], [2, 3], [3, 4]]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-adjacent",
      name: "Sort + adjacent pairs",
      tagline: "After sorting, the minimum difference can only sit between neighbours - one pass finds them all.",
      time: "O(n log n)",
      space: "O(n) (sorting + output)",
      pseudocode: [
        "arr.sort()",
        "best = inf; pairs = []",
        "for i in 0..n-2:",
        "    d = arr[i+1] - arr[i]",
        "    if d < best:",
        "        best, pairs = d, [[arr[i], arr[i+1]]]",
        "    elif d == best:",
        "        pairs.append([arr[i], arr[i+1]])",
        "return pairs",
      ],
      code: `def minimum_abs_difference(arr):
    arr.sort()
    best = float("inf")
    pairs = []
    for i in range(len(arr) - 1):
        d = arr[i + 1] - arr[i]
        if d < best:
            best, pairs = d, [[arr[i], arr[i + 1]]]
        elif d == best:
            pairs.append([arr[i], arr[i + 1]])
    return pairs`,
      steps: [
        {
          title: "Sort the array first",
          body:
            "After sorting, only neighbours can have the minimum difference. For any `x < y < z`, `z − x` is the sum of the two positive gaps `z − y` and `y − x`, so it is larger than both - a non-adjacent pair can never beat every adjacent pair.\n\nSo one pass over adjacent pairs is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr (input)", values: [4, 2, 1, 3] },
            { kind: "array", label: "arr (sorted)", values: [1, 2, 3, 4] },
          ],
        },
        {
          title: "First gap: 2 − 1 = 1",
          body:
            "Walk the sorted array with `i` on the left cell of each adjacent pair. The first gap is `arr[1] − arr[0] = 2 − 1 = 1`.\n\nNo absolute value is needed anymore - sorted order guarantees the right cell is the larger one.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "i+1", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "2 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 < ∞ → best = 1",
          body: "The first gap beats infinity, so `best = 1` and `pairs = [[1, 2]]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "active" },
                { name: "pairs", value: "[[1, 2]]" },
              ],
            },
          ],
        },
        {
          title: "Next gap: 3 − 2 = 1",
          body:
            "Move `i` to 1: `arr[2] − arr[1] = 3 − 2 = 1`.\n\nCompute it first - the comparison with `best` comes next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "i+1", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "3 − 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "1 == best → append [2, 3]",
          body:
            "Equal to the minimum, so the pair joins the collection: `pairs = [[1, 2], [2, 3]]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "[1, 2]", value: "diff 1" },
                { key: "[2, 3]", value: "diff 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last gap: 4 − 3 = 1",
          body: "`i = 2`: `4 − 3 = 1` - again equal to the minimum.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "i+1", index: 3, tone: "mint" }],
              connectors: [{ from: 2, to: 3, label: "4 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "Append [3, 4]",
          body:
            "The third tie gives `pairs = [[1, 2], [2, 3], [3, 4]]`.\n\nNo pair was ever discarded after a tie - the `elif` keeps them all.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "[1, 2]", value: "diff 1" },
                { key: "[2, 3]", value: "diff 1" },
                { key: "[3, 4]", value: "diff 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the pairs",
          body:
            "Because the array is sorted and we only pair neighbours, the collected pairs are already ascending - no final sort needed.\n\nOne sort dominates: `O(n log n)` beats the brute force's `O(n²)` for any large input.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1, 2], [2, 3], [3, 4]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
