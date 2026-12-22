import type { Lesson } from "../../lib/types";

export const validSquare: Lesson = {
  question: 593,
  statement:
    "Given four points `p1, p2, p3, p4` in the plane as `[x, y]` pairs, return `true` if they are the corners of a square with non-zero area, and `false` otherwise. The points are not given in any particular order.",
  example: {
    input: "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]",
    output: "true",
    explanation:
      "The points are the corners of a unit square: four sides of squared length 1 and two diagonals of squared length 2.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "all-orderings",
      name: "Try every ordering",
      tagline:
        "A square read around its edge has four equal sides and two equal diagonals - so test all 24 orderings.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "for every ordering (a, b, c, d) of the 4 points:",
        "    side = dist(a, b)",
        "    if side == 0: skip",
        "    if dist(b, c) == dist(c, d) == dist(d, a) == side:",
        "        if dist(a, c) == dist(b, d) == 2 * side:",
        "            return True",
        "return False",
      ],
      code: `from itertools import permutations

def valid_square(p1, p2, p3, p4):
    def dist(a, b):
        return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

    for a, b, c, d in permutations([p1, p2, p3, p4]):
        side = dist(a, b)
        if side == 0:
            continue
        if dist(b, c) == dist(c, d) == dist(d, a) == side and dist(a, c) == dist(b, d) == 2 * side:
            return True
    return False`,
      steps: [
        {
          title: "Try all 24 orderings",
          body:
            "If four points form a square, walking around its edge gives a quadrilateral with **four equal sides** `s` and **two equal diagonals**. By Pythagoras the squared diagonal is `s + s = 2s`.\n\nSo the most literal solution: try every ordering of the points as `(a, b, c, d)` - 4! = 24 of them - and check that definition. All distances stay squared, so no square roots are needed.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
              caption: "first ordering: (p1, p2, p3, p4)",
            },
            {
              kind: "vars",
              items: [
                { name: "orderings", value: "24" },
                { name: "side", value: "?" },
              ],
            },
          ],
        },
        {
          title: "First side: dist(a, b)",
          body:
            "Start with `a = (0,0)` and `b = (1,1)`. The squared distance is `(0-1)² + (0-1)² = 1 + 1 = 2`.\n\nNo comparison yet - we only measured the first side.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ordering (a, b, c, d)",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "a", index: 0 }, { name: "b", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "side", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "side = dist(a, b)",
              left: "(0−1)²",
              op: "+",
              right: "(0−1)²",
              result: "2",
            },
          ],
        },
        {
          title: "Next side: 1 ≠ 2 → reject",
          body:
            "Now `b = (1,1)` and `c = (1,0)`: `(1-1)² + (1-0)² = 0 + 1 = 1`.\n\nCompare with `side = 2`: not equal, so this ordering cannot be a square. The loop moves on and the diagonals are never even computed.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ordering (a, b, c, d)",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "b", index: 1 }, { name: "c", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "dist(b, c)", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "dist(b, c)",
              left: "(1−1)²",
              op: "+",
              right: "(1−0)²",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "2" },
                { name: "dist(b, c)", value: "1 ≠ 2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Third ordering: walking order",
          body:
            "The first two orderings both begin with the diagonal `p1-p2`, so both die on the very next side. The third permutation happens to walk around the square: `a = (0,0)`, `b = (1,0)`, `c = (1,1)`, `d = (0,1)`.\n\nMeasure the first side: `(0-1)² + (0-0)² = 1 + 0 = 1`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ordering (a, b, c, d)",
              values: ["(0,0)", "(1,0)", "(1,1)", "(0,1)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
              connectors: [{ from: 0, to: 1, label: "side", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "side = dist(a, b)",
              left: "(0−1)²",
              op: "+",
              right: "(0−0)²",
              result: "1",
            },
          ],
        },
        {
          title: "The other three sides also 1",
          body:
            "`dist(b, c) = (1-1)² + (0-1)² = 1`, `dist(c, d) = (1-0)² + (1-1)² = 1`, `dist(d, a) = (0-0)² + (1-0)² = 1`.\n\nEvery side equals `side = 1` - the shape is at least a rhombus, so the first `if` passes.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ordering (a, b, c, d)",
              values: ["(0,0)", "(1,0)", "(1,1)", "(0,1)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
            },
            {
              kind: "calc",
              label: "dist(b, c)",
              left: "(1−1)²",
              op: "+",
              right: "(0−1)²",
              result: "1",
            },
            {
              kind: "calc",
              label: "dist(c, d)",
              left: "(1−0)²",
              op: "+",
              right: "(1−1)²",
              result: "1",
            },
            {
              kind: "calc",
              label: "dist(d, a)",
              left: "(0−0)²",
              op: "+",
              right: "(1−0)²",
              result: "1",
            },
          ],
        },
        {
          title: "Diagonals: 2 and 2",
          body:
            "The diagonals skip a corner: `a-c` and `b-d`. Compute `dist(a, c) = (0-1)² + (0-1)² = 2` and `dist(b, d) = (1-0)² + (0-1)² = 1 + 1 = 2`.\n\nBoth equal `2 * side = 2` - the Pythagoras condition holds, and a rhombus with equal diagonals is exactly a square.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ordering (a, b, c, d)",
              values: ["(0,0)", "(1,0)", "(1,1)", "(0,1)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
              connectors: [
                { from: 0, to: 2, label: "diagonal", tone: "amber" },
                { from: 1, to: 3, label: "diagonal", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              label: "dist(a, c)",
              left: "(0−1)²",
              op: "+",
              right: "(0−1)²",
              result: "2",
            },
            {
              kind: "calc",
              label: "dist(b, d)",
              left: "(1−0)²",
              op: "+",
              right: "(0−1)²",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "1" },
                { name: "2 × side", value: "2" },
                { name: "diagonals", value: "2, 2 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "This ordering passed every check: non-zero side, four equal sides, two equal diagonals of twice the side. Return `True`.\n\nFor `[0,0], [1,1], [1,0], [0,12]` no ordering ever passes - the loop falls through to `False`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "24 orderings tried · O(1)" },
          ],
        },
      ],
    },
    {
      id: "distance-set",
      name: "Six distances in a set",
      tagline:
        "Four points give exactly six pairwise distances - a square's set of them has two values and no zero.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "pairs = (p1,p2), (p1,p3), (p1,p4), (p2,p3), (p2,p4), (p3,p4)",
        "distances = set()",
        "for a, b in pairs:",
        "    distances.add(dist(a, b))",
        "return 0 not in distances and len(distances) == 2",
      ],
      code: `def valid_square(p1, p2, p3, p4):
    def dist(a, b):
        return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

    pairs = [(p1, p2), (p1, p3), (p1, p4),
             (p2, p3), (p2, p4), (p3, p4)]
    distances = set()
    for a, b in pairs:
        distances.add(dist(a, b))
    return 0 not in distances and len(distances) == 2`,
      steps: [
        {
          title: "Six pairs, one set",
          body:
            "Four points make exactly 4·3/2 = **6 pairs**. For a square those six squared distances are only two distinct numbers: `s` four times (the sides) and `2s` twice (the diagonals).\n\nSo collect them all in a set and inspect what is left. A zero would mean two points coincide.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
            },
            { kind: "hash", label: "distances", entries: [], emptyHint: "no distances yet" },
          ],
        },
        {
          title: "dist(p1, p2) = 2",
          body:
            "`(0-1)² + (0-1)² = 1 + 1 = 2`. Add it - the set is `{2}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "p1-p2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "(0−1)²",
              op: "+",
              right: "(0−1)²",
              result: "2",
            },
            { kind: "hash", label: "distances", entries: [{ key: "2", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "dist(p1, p3) = 1",
          body:
            "`(0-1)² + (0-0)² = 1 + 0 = 1`. A new value, so the set grows: `{1, 2}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "active", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "p1-p3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "(0−1)²",
              op: "+",
              right: "(0−0)²",
              result: "1",
            },
            {
              kind: "hash",
              label: "distances",
              entries: [
                { key: "2", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dist(p1, p4) = 1 - duplicate",
          body:
            "`(0-0)² + (0-1)² = 0 + 1 = 1`. The set already contains 1, so adding it changes nothing: still `{1, 2}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "p1-p4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "(0−0)²",
              op: "+",
              right: "(0−1)²",
              result: "1",
            },
            {
              kind: "hash",
              label: "distances",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "dist(p2, p3) and dist(p2, p4)",
          body:
            "`(1-1)² + (1-0)² = 1` and `(1-0)² + (1-1)² = 1`. Both are already in the set - no new values.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 1, to: 2, label: "p2-p3", tone: "amber" },
                { from: 1, to: 3, label: "p2-p4", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "(1−1)²",
              op: "+",
              right: "(1−0)²",
              result: "1",
            },
            {
              kind: "calc",
              left: "(1−0)²",
              op: "+",
              right: "(1−1)²",
              result: "1",
            },
            {
              kind: "hash",
              label: "distances",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "dist(p3, p4) = 2",
          body:
            "Last pair: `(1-0)² + (0-1)² = 1 + 1 = 2`. Also a repeat.\n\nThe final set is `{1, 2}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(1,1)", "(1,0)", "(0,1)"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "p3-p4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "(1−0)²",
              op: "+",
              right: "(0−1)²",
              result: "2",
            },
            {
              kind: "hash",
              label: "distances",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Two values, no zero → True",
          body:
            "Inspect the set: `0` is not in it (no two points coincide) and it holds exactly 2 values (the sides and the diagonals) → return `True`.\n\nFor `[0,0], [1,1], [1,0], [0,12]` the set would be `{1, 2, 122, 144, 145}` - five values, so `False`.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "What the set forgets",
            text: "It checks which distances appear, not how often. The next approach checks the multiplicities too.",
          },
          visual: [
            {
              kind: "hash",
              label: "distances (final)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "0 in distances", value: "no" },
                { name: "len(distances)", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "two values, no zero" },
          ],
        },
      ],
    },
    {
      id: "sorted-distances",
      name: "Sorted distances",
      tagline:
        "Sort the six squared distances - a square reads s, s, s, s, 2s, 2s with s > 0.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "d = sorted([dist(p1,p2), dist(p1,p3), dist(p1,p4),",
        "            dist(p2,p3), dist(p2,p4), dist(p3,p4)])",
        "if d[0] == 0:",
        "    return False",
        "return d[0] == d[1] == d[2] == d[3] and d[4] == d[5] == 2 * d[0]",
      ],
      code: `def valid_square(p1, p2, p3, p4):
    def dist(a, b):
        return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

    d = sorted([dist(p1, p2), dist(p1, p3), dist(p1, p4),
                dist(p2, p3), dist(p2, p4), dist(p3, p4)])
    if d[0] == 0:
        return False
    return d[0] == d[1] == d[2] == d[3] and d[4] == d[5] == 2 * d[0]`,
      steps: [
        {
          title: "Collect the six distances in a list",
          body:
            "Same six squared distances as before - `dist(p1,p2) = 2`, `dist(p1,p3) = 1`, ... - but kept in a list instead of a set, so they can be sorted.\n\nEach cell is one pair of points.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "d (unsorted)",
              values: [2, 1, 1, 1, 1, 2],
              indexLabels: ["p1p2", "p1p3", "p1p4", "p2p3", "p2p4", "p3p4"],
            },
            { kind: "vars", items: [{ name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "Sort: 1 1 1 1 2 2",
          body:
            "Sorting puts the four sides first and the two diagonals last: `[1, 1, 1, 1, 2, 2]`.\n\nNow every property is a positional check - no counting needed.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "d (sorted)",
              values: [1, 1, 1, 1, 2, 2],
              indexLabels: ["d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
            },
          ],
        },
        {
          title: "Smallest distance is not 0",
          body:
            "If `d[0]` were 0, two points would coincide and the area would be zero - return `False` immediately. Here `d[0] = 1`, so we continue.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "d (sorted)",
              values: [1, 1, 1, 1, 2, 2],
              indexLabels: ["d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "d[0]", value: "1" },
                { name: "is zero?", value: "no → continue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Four equal sides",
          body:
            "Compare the first four: `d[0] = d[1] = d[2] = d[3] = 1`. All four sides are equal - the rhombus condition.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "d (sorted)",
              values: [1, 1, 1, 1, 2, 2],
              indexLabels: ["d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "d[0..3]", value: "1, 1, 1, 1 ✓", state: "found" }],
            },
          ],
        },
        {
          title: "Two diagonals = 2 × side",
          body:
            "`2 × side = 2 × 1 = 2`, and the last two entries are `d[4] = 2` and `d[5] = 2`.\n\nAll three numbers agree - the diagonals are exactly twice the side squared, as in a square.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "d (sorted)",
              values: [1, 1, 1, 1, 2, 2],
              indexLabels: ["d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
              states: { 0: "found", 4: "compare", 5: "compare" },
            },
            {
              kind: "calc",
              label: "2 × side",
              left: "2",
              op: "×",
              right: "1",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "d[4]", value: "2" },
                { name: "d[5]", value: "2" },
                { name: "all equal?", value: "2 = 2 = 2 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every check passed, so the four points are a square: `True`.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why sorting is stricter",
            text:
              "The set version only checks which values appear, not how often. An equilateral triangle plus its centre also yields exactly two squared distances (three of each), which the set accepts - but the sorted pattern 4 + 2 rejects it.",
          },
          visual: [
            {
              kind: "array",
              label: "d (sorted)",
              values: [1, 1, 1, 1, 2, 2],
              indexLabels: ["d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "sides 1 · diagonals 2 = 2·1" },
          ],
        },
      ],
    },
  ],
};
