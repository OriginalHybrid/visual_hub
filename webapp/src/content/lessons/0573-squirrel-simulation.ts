import type { Lesson } from "../../lib/types";

const FIELD: (string | number)[][] = [
  [".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", "."],
  [".", ".", "T", ".", ".", "N2", "."],
  ["N1", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", "S", ".", "."],
];

export const squirrelSimulation: Lesson = {
  question: 573,
  statement:
    "A squirrel lives in a forest of `height` × `width` cells. Given the positions of the tree, the squirrel and every nut, return the minimum number of moves needed to carry all the nuts to the tree. One move goes to an adjacent cell - up, down, left or right.",
  example: {
    input: "height = 5, width = 7, tree = [2, 2], squirrel = [4, 4], nuts = [[3, 0], [2, 5]]",
    output: "12",
    explanation:
      "Fetch the nut at [2, 5] first (3 + 3 moves), then the nut at [3, 0] as a round trip (2 × 3 moves).",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "try-every-first-nut",
      name: "Try every first nut",
      tagline: "The only real choice is which nut is fetched first - simulate each option completely.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = infinity",
        "for first in nuts:",
        "    cost = dist(squirrel, first) + dist(first, tree)",
        "    for nut in nuts:",
        "        if nut != first:",
        "            cost += 2 * dist(nut, tree)",
        "    best = min(best, cost)",
        "return best",
      ],
      code: `def min_distance(height, width, tree, squirrel, nuts):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    best = float("inf")
    for first in nuts:
        cost = dist(squirrel, first) + dist(first, tree)
        for nut in nuts:
            if nut != first:
                cost += 2 * dist(nut, tree)
        best = min(best, cost)
    return best`,
      steps: [
        {
          title: "Two nuts, one squirrel",
          body:
            "After the first delivery the squirrel always starts from the tree, so every trip except the first is a round trip tree → nut → tree. The only decision is **which nut is fetched first**.\n\nSo the literal solution tries each nut as the first one, prices the whole plan, and keeps the cheapest.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,2": "found", "3,0": "visited", "2,5": "visited" },
              caption: "S = squirrel · T = tree · N1, N2 = nuts at [3, 0] and [2, 5]",
            },
            {
              kind: "vars",
              items: [
                { name: "squirrel", value: "[4, 4]" },
                { name: "tree", value: "[2, 2]" },
                { name: "nuts", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First nut N1: squirrel → N1",
          body:
            "Fix N1 as the first nut. The squirrel starts at (4, 4) and N1 sits at (3, 0): `|4 − 3| + |4 − 0| = 1 + 4 = 5`.\n\nThis first leg is one-way - the squirrel is not at the tree yet, so it cannot skip it.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "3,0": "compare", "2,2": "found", "2,5": "visited" },
            },
            {
              kind: "calc",
              label: "first leg",
              left: "d(S, N1)",
              op: "=",
              right: "|4 − 3| + |4 − 0|",
              result: "5",
            },
          ],
        },
        {
          title: "Then N1 → tree = 3",
          body:
            "From N1 the squirrel must reach the tree at (2, 2): `|3 − 2| + |0 − 2| = 1 + 2 = 3`.\n\nFetching N1 first therefore costs `5 + 3 = 8` for that nut.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "3,0": "compare", "2,2": "active", "2,5": "visited" },
            },
            {
              kind: "calc",
              label: "delivery leg",
              left: "d(N1, T)",
              op: "=",
              right: "|3 − 2| + |0 − 2|",
              result: "3",
            },
            { kind: "vars", items: [{ name: "cost", value: "5 + 3 = 8" }] },
          ],
        },
        {
          title: "N2 still needs a round trip",
          body:
            "The other nut N2 is delivered on a normal round trip: tree → N2 → tree, which is **twice** its distance to the tree: `2 × 3 = 6`.\n\nWhy twice? The squirrel must leave the tree, grab the nut, and come back.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "2,5": "compare", "2,2": "active", "3,0": "found" },
            },
            {
              kind: "calc",
              label: "round trip",
              left: "2 × d(N2, T)",
              op: "=",
              right: "2 × 3",
              result: "6",
            },
            { kind: "vars", items: [{ name: "cost", value: "8 + 6 = 14" }] },
          ],
        },
        {
          title: "best = min(∞, 14) = 14",
          body:
            "The first candidate is finished: 14. `best` was infinity, so it becomes 14.\n\nThe outer loop moves on - maybe starting with N2 is cheaper.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "3,0": "found", "2,2": "found", "2,5": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "N1" },
                { name: "best", value: "14", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First nut N2: squirrel → N2",
          body:
            "Now try N2 = (2, 5) as the first nut. Squirrel (4, 4) → N2: `|4 − 2| + |4 − 5| = 2 + 1 = 3`.\n\nThat is already 2 moves cheaper than reaching N1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,5": "compare", "2,2": "found", "3,0": "visited" },
            },
            {
              kind: "calc",
              label: "first leg",
              left: "d(S, N2)",
              op: "=",
              right: "|4 − 2| + |4 − 5|",
              result: "3",
            },
          ],
        },
        {
          title: "N2 → tree = 3, N1 round trip = 6",
          body:
            "N2 → tree: `|2 − 2| + |5 − 2| = 0 + 3 = 3`. And N1 is now the round trip: `2 × 3 = 6`.\n\nTotal for this candidate: `3 + 3 + 6 = 12`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "2,5": "compare", "3,0": "compare", "2,2": "active" },
            },
            {
              kind: "calc",
              label: "candidate cost",
              left: "cost",
              op: "=",
              right: "3 + 3 + 6",
              result: "12",
            },
          ],
        },
        {
          title: "best = min(14, 12) = 12",
          body:
            "The second candidate beats the first: `best` drops to 12. No nuts are left to try, so the outer loop ends.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,5": "found", "3,0": "visited", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "N2" },
                { name: "best", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 12",
          body:
            "The cheapest plan is: fetch N2 first (3 + 3 moves), then N1 as a round trip (6 moves) = **12**.\n\nWith n nuts the outer loop runs n times and the inner loop n times → O(n²).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,2": "found", "2,5": "found", "3,0": "found" },
            },
            { kind: "answer", label: "return", value: "12", sub: "N2 first, then N1 round trip" },
          ],
        },
      ],
    },
    {
      id: "round-trips-plus-extra",
      name: "Round trips + best extra",
      tagline: "Price every nut as a round trip, then add the best first-trip correction.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for nut in nuts:",
        "    total += 2 * dist(nut, tree)",
        "best_extra = infinity",
        "for nut in nuts:",
        "    extra = dist(squirrel, nut) - dist(nut, tree)",
        "    best_extra = min(best_extra, extra)",
        "return total + best_extra",
      ],
      code: `def min_distance(height, width, tree, squirrel, nuts):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    total = 0
    for nut in nuts:
        total += 2 * dist(nut, tree)
    best_extra = float("inf")
    for nut in nuts:
        extra = dist(squirrel, nut) - dist(nut, tree)
        best_extra = min(best_extra, extra)
    return total + best_extra`,
      steps: [
        {
          title: "Start from all round trips",
          body:
            "Pretend the squirrel begins at the tree: every nut then costs tree → nut → tree = `2 × d(nut, tree)`. Sum those to get a baseline.\n\nThe only correction is the first trip, which starts at the squirrel instead - we will price that separately.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "2,2": "active", "3,0": "visited", "2,5": "visited", "4,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best_extra", value: "-" },
              ],
            },
          ],
        },
        {
          title: "N1 round trip: 2 × 3 = 6",
          body:
            "`d(N1, tree) = |3 − 2| + |0 − 2| = 3`, so N1 contributes `2 × 3 = 6`. `total` becomes 6.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "3,0": "compare", "2,2": "active", "2,5": "visited" },
            },
            { kind: "calc", label: "N1", left: "2 × 3", op: "=", right: "round trip", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "N2 round trip: 2 × 3 = 6",
          body:
            "`d(N2, tree) = |2 − 2| + |5 − 2| = 3` → another 6. `total` = 12.\n\nIf the squirrel were already at the tree, 12 would be the answer.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "2,5": "compare", "2,2": "active", "3,0": "visited" },
            },
            { kind: "calc", label: "N2", left: "2 × 3", op: "=", right: "round trip", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "12", state: "new" }] },
          ],
        },
        {
          title: "best_extra = ∞",
          body:
            "Choosing nut X as the first one replaces its round trip `2 × d(X, tree)` with `d(squirrel, X) + d(X, tree)`. The difference is an **extra** cost of `d(squirrel, X) − d(X, tree)`.\n\nWe want the smallest extra, so start with infinity.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "12" },
                { name: "best_extra", value: "∞", state: "new" },
              ],
            },
          ],
        },
        {
          title: "N1 extra: 5 − 3 = 2",
          body:
            "`d(squirrel, N1) = 5` and `d(N1, tree) = 3`, so starting with N1 adds `5 − 3 = 2` to the baseline. `best_extra` becomes 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "3,0": "compare", "2,2": "active" },
            },
            { kind: "calc", label: "extra for N1", left: "extra", op: "=", right: "5 − 3", result: "2" },
            { kind: "vars", items: [{ name: "best_extra", value: "2", state: "new" }] },
          ],
        },
        {
          title: "N2 extra: 3 − 3 = 0",
          body:
            "`d(squirrel, N2) = 3` and `d(N2, tree) = 3` → extra 0. Starting with N2 costs nothing beyond the baseline, so `best_extra = min(2, 0) = 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,5": "compare", "2,2": "active" },
            },
            { kind: "calc", label: "extra for N2", left: "extra", op: "=", right: "3 − 3", result: "0" },
            { kind: "vars", items: [{ name: "best_extra", value: "min(2, 0) = 0", state: "found" }] },
          ],
        },
        {
          title: "Return 12 + 0 = 12",
          body:
            "Baseline 12 plus the best correction 0 gives **12** - the same plan the brute force found, but with no n² inner loop. Two linear passes → O(n).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,2": "found", "3,0": "found", "2,5": "found" },
            },
            { kind: "calc", label: "total + best_extra", left: "12 + 0", op: "=", right: "answer", result: "12", verdict: "match" },
            { kind: "answer", label: "return", value: "12", sub: "all round trips · best first nut = N2" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass",
      tagline: "Fuse both passes: add round trips and track the best correction at the same time.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, best = 0, infinity",
        "for nut in nuts:",
        "    to_tree = dist(nut, tree)",
        "    result += 2 * to_tree",
        "    best = min(best, dist(nut, squirrel) - to_tree)",
        "return result + best",
      ],
      code: `def min_distance(height, width, tree, squirrel, nuts):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    result, best = 0, float("inf")
    for nut in nuts:
        to_tree = dist(nut, tree)
        result += 2 * to_tree
        best = min(best, dist(nut, squirrel) - to_tree)
    return result + best`,
      steps: [
        {
          title: "Carry both totals in one pass",
          body:
            "The two-pass version can be fused: while adding each nut's round trip to `result`, also compute that nut's extra cost and keep the minimum in `best`.\n\nOne loop, two running values, nothing stored.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,2": "found", "3,0": "visited", "2,5": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "N1: to_tree = 3",
          body:
            "First compute the nut's distance to the tree, once, and keep it in `to_tree`: `|3 − 2| + |0 − 2| = 1 + 2 = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "3,0": "compare", "2,2": "active" },
            },
            {
              kind: "calc",
              label: "N1",
              left: "to_tree",
              op: "=",
              right: "|3 − 2| + |0 − 2|",
              result: "3",
            },
          ],
        },
        {
          title: "Add its round trip: result = 6",
          body: "Every nut contributes at least `2 × 3 = 6`. `result` becomes 6.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2 × 3", op: "=", right: "round trip", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "6", state: "new" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "N1 extra: best = 5 − 3 = 2",
          body:
            "The correction for making N1 first is `d(squirrel, N1) − to_tree = 5 − 3 = 2`, so `best = min(∞, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "3,0": "compare", "2,2": "active" },
            },
            { kind: "calc", left: "extra", op: "=", right: "5 − 3", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "N2: to_tree = 3",
          body: "Next nut: `|2 − 2| + |5 − 2| = 0 + 3 = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "2,5": "compare", "2,2": "active", "3,0": "visited" },
            },
            {
              kind: "calc",
              label: "N2",
              left: "to_tree",
              op: "=",
              right: "|2 − 2| + |5 − 2|",
              result: "3",
            },
          ],
        },
        {
          title: "result = 6 + 6 = 12",
          body: "Add N2's round trip: `result` = 12 - every nut is now covered at least once in each direction.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "result", op: "=", right: "6 + 2 × 3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "12", state: "new" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "N2 extra: best = min(2, 0) = 0",
          body:
            "`d(squirrel, N2) − to_tree = 3 − 3 = 0`, which beats 2. `best` becomes 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,5": "compare", "2,2": "active" },
            },
            { kind: "calc", left: "extra", op: "=", right: "3 − 3", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "min(2, 0) = 0", state: "found" }] },
          ],
        },
        {
          title: "Return 12 + 0 = 12",
          body:
            "All nuts visited: `result = 12` covers every round trip and `best = 0` upgrades N2's round trip into a one-way first trip. Return **12** in O(n) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: FIELD,
              states: { "4,4": "active", "2,2": "found", "3,0": "found", "2,5": "found" },
            },
            { kind: "calc", left: "12 + 0", op: "=", right: "answer", result: "12", verdict: "match" },
            { kind: "answer", label: "return", value: "12", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
