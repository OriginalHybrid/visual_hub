import type { Lesson } from "../../lib/types";

export const numberOfBoomerangs: Lesson = {
  question: 447,
  statement:
    "You are given `n` points in the plane, all distinct. A boomerang is an ordered triple `(i, j, k)` where the distance from `i` to `j` equals the distance from `i` to `k`. Order matters, so `(i, j, k)` and `(i, k, j)` count separately. Return the number of boomerangs.",
  example: {
    input: "points = [[0,0],[1,0],[2,0]]",
    output: "2",
    explanation:
      "Point 1 is the pivot: (1, 0, 2) and (1, 2, 0) - both (0,0) and (2,0) are at distance 1 from (1,0).",
  },
  tags: ["Array", "Hash Table", "Math"],
  approaches: [
    {
      id: "brute-triples",
      name: "Brute force triples",
      tagline: "Fix a pivot, then try every ordered pair of other points and compare the two distances.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for i in range(n):",
        "    for j in range(n), j != i:",
        "        for k in range(n), k != i and k != j:",
        "            if dist(i, j) == dist(i, k):",
        "                result += 1",
        "return result",
      ],
      code: `def dist(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

def number_of_boomerangs(points):
    n = len(points)
    result = 0
    for i in range(n):
        for j in range(n):
            if j == i:
                continue
            for k in range(n):
                if k == i or k == j:
                    continue
                if dist(points[i], points[j]) == dist(points[i], points[k]):
                    result += 1
    return result`,
      steps: [
        {
          title: "Try every ordered triple",
          body:
            "A boomerang fixes a pivot `i`, then picks two **different** other points in order: `j` first, `k` second. Swapping them gives a different boomerang.\n\nWith `n = 3` points that is 3 choices for `i`, 2 for `j` and 1 for `k` - just **6 triples** to check by hand.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "triples", value: "3 · 2 · 1 = 6" }] },
          ],
        },
        {
          title: "i = 1: compute both distances",
          body:
            "Take pivot `i = 1` - the point `(1,0)` - with `j = 0` and `k = 2`. First just compute the two squared distances, nothing is compared yet.\n\nTo `(0,0)`: `dx = 1 - 0 = 1`, `dy = 0`, so `1² + 0² = 1`. To `(2,0)`: `dx = 1 - 2 = -1`, but squaring drops the sign: `(-1)² + 0² = 1`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "dist to j = 0", left: "1²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "dist to k = 2", left: "(−1)²", op: "+", right: "0²", result: "1" },
          ],
        },
        {
          title: "1 == 1 → one boomerang",
          body:
            "Now compare: both distances are 1, so `(i, j, k) = (1, 0, 2)` is a boomerang and `result` becomes 1.\n\nThe comparison only uses values computed in the previous step - compute first, decide second.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "found", 1: "active", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 1, to: 0, label: "1", tone: "mint" },
                { from: 1, to: 2, label: "1", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dist(i, j)", value: "1" },
                { name: "dist(i, k)", value: "1" },
                { name: "equal?", value: "True", state: "found" },
                { name: "result", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap j and k: compute again",
          body:
            "The loops also visit the mirrored triple `j = 2, k = 0`. Same two points, swapped roles - it is counted separately.\n\nCompute the distances again: to `(2,0)` → `(-1)² + 0² = 1`, to `(0,0)` → `1² + 0² = 1`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "dist to j = 2", left: "(−1)²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "dist to k = 0", left: "1²", op: "+", right: "0²", result: "1" },
          ],
        },
        {
          title: "1 == 1 again → result = 2",
          body:
            "Equal again, so `(1, 2, 0)` is the second boomerang: `result = 2`.\n\nBoth triples share the pivot - the equidistant pair is what counts, and its order doubles it.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "found", 1: "active", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "equal?", value: "True", state: "found" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Other pivots find nothing",
          body:
            "For `i = 0` the distances are `1` and `4`; for `i = 2` they are `4` and `1`. `1 ≠ 4`, so no count is added - the points are collinear and only the middle one is equidistant from the other two.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i = 0, to j = 1", left: "1²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "i = 0, to k = 2", left: "2²", op: "+", right: "0²", result: "4" },
          ],
        },
        {
          title: "Return 2",
          body:
            "All 6 triples checked, `result = 2`. Correct but expensive: each pivot scans n² ordered pairs, so the three nested loops do O(n³) work.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n³) triples checked" }],
        },
      ],
    },
    {
      id: "sort-distances",
      name: "Sort distances per point",
      tagline: "For each pivot, sort all distances; equal values form runs and a run of length r holds r·(r−1) boomerangs.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "result = 0",
        "for i in range(n):",
        "    dists = sorted(dist(i, j) for j != i)",
        "    run = 1",
        "    for t in range(1, len(dists)):",
        "        if dists[t] == dists[t - 1]:",
        "            run += 1",
        "        else:",
        "            result += run * (run - 1)",
        "            run = 1",
        "    result += run * (run - 1)",
        "return result",
      ],
      code: `def number_of_boomerangs(points):
    result = 0
    for i, p in enumerate(points):
        dists = sorted((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
                       for t, q in enumerate(points) if t != i)
        run = 1
        for t in range(1, len(dists)):
            if dists[t] == dists[t - 1]:
                run += 1
            else:
                result += run * (run - 1)
                run = 1
        result += run * (run - 1)
    return result`,
      steps: [
        {
          title: "i = 0: sort its distances",
          body:
            "Same pivot idea, but instead of comparing every pair, collect all distances from the pivot and sort them - equal distances end up next to each other.\n\nFrom `(0,0)` the distances are `1` (to `(1,0)`) and `4` (to `(2,0)`), sorted `[1, 4]`. Start a run counter at 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "dists (sorted)", values: [1, 4], caption: "distance from (0,0) to each other point" },
            { kind: "vars", items: [{ name: "run", value: "1" }, { name: "result", value: "0" }] },
          ],
        },
        {
          title: "4 ≠ 1 → close the run",
          body:
            "Walk the sorted list: `dists[1] = 4` differs from `dists[0] = 1`, so the run of length 1 ends. Flush it: `run·(run−1) = 1·0 = 0` boomerangs, then reset `run = 1`.\n\nWhy the formula? A run of length r is r points all at the same distance - pick `j` in r ways and `k` in r−1 ways.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dists (sorted)",
              values: [1, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "calc", label: "flush run", left: "1", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "run", value: "1" }] },
          ],
        },
        {
          title: "i = 1: both distances are 1",
          body:
            "From `(1,0)` both other points are exactly 1 away: to `(0,0)` → `1² + 0² = 1`, to `(2,0)` → `(-1)² + 0² = 1`. Sorted: `[1, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "to (0,0)", left: "1²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "to (2,0)", left: "(−1)²", op: "+", right: "0²", result: "1" },
            { kind: "array", label: "dists (sorted)", values: [1, 1] },
          ],
        },
        {
          title: "1 == 1 → run grows to 2",
          body:
            "The second distance equals the first, so the run continues: `run = 2`.\n\nAfter the loop the still-open run must be flushed - that is the extra line after the `for`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dists (sorted)",
              values: [1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "vars", items: [{ name: "run", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Flush the last run: 2·1 = 2",
          body:
            "After the inner loop ends, flush whatever run is open: `run·(run−1) = 2·1 = 2`. Those are the ordered pairs `(1, 0, 2)` and `(1, 2, 0)`.\n\n`result` becomes `0 + 2 = 2`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "flush run", left: "2", op: "×", right: "1", result: "2", verdict: "match", verdictText: "two ordered pairs" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: runs of 1 → nothing",
          body:
            "From `(2,0)` the distances are `4` and `1` - sorted `[1, 4]`: two runs of length 1, each adding `1·0 = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "dists (sorted)", values: [1, 4] },
            { kind: "calc", left: "1", op: "×", right: "0", result: "0" },
          ],
        },
        {
          title: "Return 2",
          body:
            "Each pivot is processed once and its list sorted, so the total is O(n² log n) - better than O(n³), but the counting still throws work away.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n² log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "distance-hash",
      name: "Distance hash per point",
      tagline: "For each pivot count how many points share each distance - a count c contributes c·(c−1) ordered pairs.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result = 0",
        "for i, p in enumerate(points):",
        "    group = {}                    # distance -> count",
        "    for j, q in enumerate(points):",
        "        if j == i: continue",
        "        d = (p.x - q.x)² + (p.y - q.y)²",
        "        group[d] += 1",
        "    for count in group.values():",
        "        result += count * (count - 1)",
        "return result",
      ],
      code: `def number_of_boomerangs(points):
    result = 0
    for i, p in enumerate(points):
        group = {}
        for j, q in enumerate(points):
            if j == i:
                continue
            d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
            group[d] = group.get(d, 0) + 1
        for count in group.values():
            result += count * (count - 1)
    return result`,
      steps: [
        {
          title: "i = 0: start an empty group",
          body:
            "The brute force recomputed the same pair distances over and over. Instead, for one pivot count how many points sit at each distance in a dictionary: `group[d] = how many`.\n\nA distance with count `c` gives `c·(c−1)` ordered boomerangs: pick `j` in c ways, then `k` in c−1 ways.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "group", entries: [], emptyHint: "no distances yet" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Distances from (0,0): 1 and 4",
          body:
            "Compute each squared distance exactly like before: to `(1,0)` → `1² + 0² = 1`, to `(2,0)` → `2² + 0² = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "to (1,0)", left: "1²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "to (2,0)", left: "2²", op: "+", right: "0²", result: "4" },
          ],
        },
        {
          title: "group = {1: 1, 4: 1}",
          body:
            "Each distance is seen once, so both counts are 1: `group[1] = 1` and `group[4] = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "group",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count pairs: 1·0 + 1·0 = 0",
          body:
            "Now convert counts into boomerangs. For count 1: `1·(1−1) = 0`; same for the other. `result` stays 0.\n\nNo distance is shared, so no boomerang has pivot `(0,0)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "group",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "count · (count − 1)", left: "1", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "i = 1: distances are both 1",
          body:
            "Move the pivot to `(1,0)`: to `(0,0)` → `1² + 0² = 1`, to `(2,0)` → `(-1)² + 0² = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,0)", "(2,0)"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "to (0,0)", left: "1²", op: "+", right: "0²", result: "1" },
            { kind: "calc", label: "to (2,0)", left: "(−1)²", op: "+", right: "0²", result: "1" },
          ],
        },
        {
          title: "group = {1: 2}",
          body:
            "The same key 1 is hit twice, so its count grows: `group[1] = group.get(1, 0) + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "hash", label: "group", entries: [{ key: "1", value: "2", state: "new" }] }],
        },
        {
          title: "Count pairs: 2·1 = 2",
          body:
            "For count 2: `2·(2−1) = 2` ordered pairs - one of the two points as `j`, the other as `k`. `result = 0 + 2 = 2`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "group", entries: [{ key: "1", value: "2", state: "found" }] },
            { kind: "calc", label: "count · (count − 1)", left: "2", op: "×", right: "1", result: "2", verdict: "match", verdictText: "two ordered pairs" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2 adds 0 → return 2",
          body:
            "From `(2,0)` the distances are `4` and `1` - again two counts of 1, contributing 0. Final answer: **2**.\n\nEach pivot scans all points once: O(n²) time, O(n) space for one dictionary.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
  ],
};
